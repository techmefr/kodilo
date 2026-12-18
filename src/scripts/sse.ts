export interface SseEvent {
	event: string;
	data: string;
}

export interface SseSummary {
	provider: string;
	text: string;
	thinking: string;
	finish: string;
	inputTokens: number | null;
	outputTokens: number | null;
	events: number;
	invalid: number;
}

type Dict = Record<string, unknown>;

const isDict = (value: unknown): value is Dict => typeof value === 'object' && value !== null && !Array.isArray(value);
const dict = (value: unknown): Dict => (isDict(value) ? value : {});
const first = (value: unknown): Dict => (Array.isArray(value) ? dict(value[0]) : {});
const text = (value: unknown) => (typeof value === 'string' ? value : '');
const count = (value: unknown) => (typeof value === 'number' ? value : null);

export function parseSse(raw: string): SseEvent[] {
	return raw
		.replace(/\r\n?/g, '\n')
		.split(/\n{2,}/)
		.map((block) => {
			const lines = block.split('\n').filter((line) => line && !line.startsWith(':'));
			const field = (name: string) => lines.filter((line) => line.startsWith(`${name}:`)).map((line) => line.slice(name.length + 1).replace(/^ /, ''));
			return { event: field('event')[0] ?? '', data: field('data').join('\n') };
		})
		.filter((event) => event.event || event.data);
}

export function summariseSse(events: SseEvent[]): SseSummary {
	const summary: SseSummary = { provider: '', text: '', thinking: '', finish: '', inputTokens: null, outputTokens: null, events: events.length, invalid: 0 };
	for (const event of events) {
		if (!event.data || event.data.trim() === '[DONE]') continue;
		let json: Dict;
		try {
			json = dict(JSON.parse(event.data));
		} catch {
			summary.invalid++;
			continue;
		}
		const type = text(json.type);
		if (Array.isArray(json.choices) || json.object === 'chat.completion.chunk') {
			summary.provider ||= 'OpenAI Chat Completions';
			const choice = first(json.choices);
			summary.text += text(dict(choice.delta).content);
			summary.thinking += text(dict(choice.delta).reasoning_content);
			summary.finish = text(choice.finish_reason) || summary.finish;
			summary.inputTokens = count(dict(json.usage).prompt_tokens) ?? summary.inputTokens;
			summary.outputTokens = count(dict(json.usage).completion_tokens) ?? summary.outputTokens;
		} else if (type.startsWith('response.')) {
			summary.provider ||= 'OpenAI Responses';
			if (type === 'response.output_text.delta') summary.text += text(json.delta);
			if (type === 'response.reasoning_summary_text.delta') summary.thinking += text(json.delta);
			if (type === 'response.completed' || type === 'response.incomplete') {
				const response = dict(json.response);
				summary.finish = text(response.status) || summary.finish;
				summary.inputTokens = count(dict(response.usage).input_tokens) ?? summary.inputTokens;
				summary.outputTokens = count(dict(response.usage).output_tokens) ?? summary.outputTokens;
			}
		} else if (Array.isArray(json.candidates) || isDict(json.usageMetadata)) {
			summary.provider ||= 'Gemini';
			const candidate = first(json.candidates);
			const parts = dict(candidate.content).parts;
			(Array.isArray(parts) ? parts : [])
				.map(dict)
				.forEach((part) => (part.thought ? (summary.thinking += text(part.text)) : (summary.text += text(part.text))));
			summary.finish = text(candidate.finishReason) || summary.finish;
			summary.inputTokens = count(dict(json.usageMetadata).promptTokenCount) ?? summary.inputTokens;
			summary.outputTokens = count(dict(json.usageMetadata).candidatesTokenCount) ?? summary.outputTokens;
		} else if (type) {
			summary.provider ||= 'Anthropic Messages';
			const delta = dict(json.delta);
			if (type === 'message_start') summary.inputTokens = count(dict(dict(json.message).usage).input_tokens) ?? summary.inputTokens;
			if (type === 'content_block_delta') {
				summary.text += text(delta.text);
				summary.thinking += text(delta.thinking);
			}
			if (type === 'message_delta') {
				summary.finish = text(delta.stop_reason) || summary.finish;
				summary.outputTokens = count(dict(json.usage).output_tokens) ?? summary.outputTokens;
			}
		}
	}
	return summary;
}
