export type ChatFormat = 'openai' | 'anthropic' | 'gemini';
export type ToolFormat = 'openai' | 'responses' | 'anthropic' | 'mcp' | 'gemini';

export interface Chat {
	system: string;
	turns: { role: 'user' | 'assistant'; text: string }[];
	skipped: number;
}

export interface ToolSpec {
	name: string;
	description: string;
	schema: Record<string, unknown>;
}

type Dict = Record<string, unknown>;

const isDict = (value: unknown): value is Dict => typeof value === 'object' && value !== null && !Array.isArray(value);

function textOf(content: unknown, chat: Chat): string {
	if (typeof content === 'string') return content;
	if (!Array.isArray(content)) return '';
	return content
		.map((part) => {
			if (typeof part === 'string') return part;
			if (isDict(part) && typeof part.text === 'string') return part.text;
			chat.skipped++;
			return '';
		})
		.filter(Boolean)
		.join('\n');
}

export function detectChatFormat(doc: unknown): ChatFormat | null {
	if (isDict(doc) && Array.isArray(doc.contents)) return 'gemini';
	const messages = Array.isArray(doc) ? doc : isDict(doc) ? doc.messages : null;
	if (!Array.isArray(messages)) return null;
	return isDict(doc) && 'system' in doc ? 'anthropic' : 'openai';
}

export function parseChat(doc: unknown): Chat {
	const chat: Chat = { system: '', turns: [], skipped: 0 };
	const format = detectChatFormat(doc);
	if (!format) throw new Error('Expected a messages array or a Gemini contents array.');
	const systems: string[] = [];
	if (format === 'gemini') {
		const root = doc as Dict;
		const instruction = root.systemInstruction ?? root.system_instruction;
		if (isDict(instruction)) systems.push(textOf(instruction.parts, chat));
		(root.contents as unknown[])
			.filter(isDict)
			.forEach((item) => chat.turns.push({ role: item.role === 'model' ? 'assistant' : 'user', text: textOf(item.parts, chat) }));
	} else {
		if (isDict(doc) && doc.system !== undefined) systems.push(textOf(doc.system, chat));
		const messages = (Array.isArray(doc) ? doc : (doc as Dict).messages) as unknown[];
		messages.filter(isDict).forEach((message) => {
			const text = textOf(message.content, chat);
			if (message.role === 'system' || message.role === 'developer') systems.push(text);
			else if (message.role === 'user' || message.role === 'assistant') chat.turns.push({ role: message.role, text });
			else chat.skipped++;
		});
	}
	chat.system = systems.filter(Boolean).join('\n\n');
	return chat;
}

export function renderChat(chat: Chat, format: ChatFormat): Dict {
	if (format === 'gemini') {
		return {
			...(chat.system ? { systemInstruction: { parts: [{ text: chat.system }] } } : {}),
			contents: chat.turns.map((turn) => ({ role: turn.role === 'assistant' ? 'model' : 'user', parts: [{ text: turn.text }] })),
		};
	}
	const messages = chat.turns.map((turn) => ({ role: turn.role, content: turn.text }));
	if (format === 'anthropic') return { ...(chat.system ? { system: chat.system } : {}), messages };
	return { messages: [...(chat.system ? [{ role: 'system', content: chat.system }] : []), ...messages] };
}

function toolList(doc: unknown): unknown[] {
	if (Array.isArray(doc)) return doc.flatMap(toolList);
	if (!isDict(doc)) return [];
	if (Array.isArray(doc.tools)) return doc.tools.flatMap(toolList);
	const declarations = doc.functionDeclarations ?? doc.function_declarations;
	if (Array.isArray(declarations)) return declarations;
	return [doc];
}

export function parseTools(doc: unknown): ToolSpec[] {
	const tools = toolList(doc)
		.filter(isDict)
		.map((raw) => {
			const tool = isDict(raw.function) ? raw.function : raw;
			const schema = tool.parameters ?? tool.input_schema ?? tool.inputSchema;
			return {
				name: typeof tool.name === 'string' ? tool.name : '',
				description: typeof tool.description === 'string' ? tool.description : '',
				schema: isDict(schema) ? schema : { type: 'object', properties: {} },
			};
		});
	if (!tools.length) throw new Error('No tool definition found.');
	return tools;
}

export function renderTools(tools: ToolSpec[], format: ToolFormat): unknown {
	if (format === 'gemini') return [{ functionDeclarations: tools.map((t) => ({ name: t.name, description: t.description, parameters: t.schema })) }];
	return tools.map((t) => {
		if (format === 'openai') return { type: 'function', function: { name: t.name, description: t.description, parameters: t.schema } };
		if (format === 'responses') return { type: 'function', name: t.name, description: t.description, parameters: t.schema };
		if (format === 'anthropic') return { name: t.name, description: t.description, input_schema: t.schema };
		return { name: t.name, description: t.description, inputSchema: t.schema };
	});
}

export function toolIssues(tool: ToolSpec): string[] {
	const issues: string[] = [];
	if (!tool.name) issues.push('The tool has no name.');
	else if (!/^[a-zA-Z0-9_-]{1,64}$/.test(tool.name)) issues.push('The name must be 1 to 64 letters, digits, underscores or hyphens.');
	if (!tool.description.trim()) issues.push('The description is empty, so the model cannot tell when to call the tool.');
	if (tool.schema.type !== 'object') issues.push('The parameters schema must have type object.');
	const properties = isDict(tool.schema.properties) ? tool.schema.properties : {};
	const required = Array.isArray(tool.schema.required) ? tool.schema.required : [];
	if (required.some((key) => typeof key !== 'string' || !(key in properties))) issues.push('A required parameter is missing from properties.');
	if (Object.values(properties).some((property) => !isDict(property) || !String(property.description ?? '').trim()))
		issues.push('A parameter has no description.');
	return issues;
}
