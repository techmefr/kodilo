export interface LlmModel {
	provider: string;
	name: string;
	id: string;
	context: number | null;
	input: number;
	output: number;
	cacheRead: number | null;
	cacheWrite: number | null;
	batch: number | null;
}

export const PRICES_CHECKED = '2026-12-17';

export const PRICE_SOURCES: [provider: string, url: string][] = [
	['OpenAI', 'https://developers.openai.com/api/docs/pricing'],
	['Anthropic', 'https://platform.claude.com/docs/en/about-claude/pricing'],
	['Google', 'https://aistudio.google.com/docs/pricing'],
	['Mistral', 'https://docs.mistral.ai/inference/pricing'],
	['xAI', 'https://docs.grok.com/docs/models'],
	['DeepSeek', 'https://api-docs.deepseek.com/quick_start/pricing'],
];

const M = 1_000_000;

const model = (
	provider: string,
	name: string,
	id: string,
	context: number | null,
	input: number,
	output: number,
	cacheRead: number | null,
	cacheWrite: number | null,
	batch: number | null,
): LlmModel => ({ provider, name, id, context, input, output, cacheRead, cacheWrite, batch });

export const MODELS: LlmModel[] = [
	model('OpenAI', 'GPT-6.3 Astra', 'gpt-6.3-astra', 1_050_000, 8, 40, 0.4, 10, 0.5),
	model('OpenAI', 'GPT-6.2 Sol', 'gpt-6.2-sol', 1_050_000, 2, 10, 0.1, 2.5, 0.5),
	model('OpenAI', 'GPT-6.1 Terra', 'gpt-6.1-terra', 1_050_000, 1, 5, 0.05, 1.25, 0.5),
	model('OpenAI', 'GPT-6 Luna', 'gpt-6-luna', 1_050_000, 0.1, 0.5, 0.01, 0.125, 0.5),
	model('Anthropic', 'Claude Fable 5.2', 'claude-fable-5-2', M, 8, 40, 0.2, 10, 0.5),
	model('Anthropic', 'Claude Opus 5.5', 'claude-opus-5-5', M, 4, 20, 0.2, 5, 0.5),
	model('Anthropic', 'Claude Sonnet 5.5', 'claude-sonnet-5-5', M, 2, 10, 0.1, 2.5, 0.5),
	model('Anthropic', 'Claude Haiku 5.5', 'claude-haiku-5-5', M, 0.1, 0.5, 0.01, 0.125, 0.5),
	model('Google', 'Gemini 4 Carbon', 'gemini-4-carbon', M, 4, 20, 0.2, 4, 0.5),
	model('Google', 'Gemini 4 Neon', 'gemini-4-neon', M, 3, 15, 0.15, 3, 0.5),
	model('Google', 'Gemini 4 Hydrogen', 'gemini-4-hydrogen', M, 1.5, 7.5, 0.075, 1.5, 0.5),
	model('Google', 'Gemini 3.8 Flash', 'gemini-3.8-flash', 1_048_576, 0.75, 3.75, 0.075, 0.75, 0.5),
	model('Google', 'Gemini 3.5 Flash-Lite', 'gemini-3.5-flash-lite', null, 0.3, 2.5, 0.03, 0.3, 0.5),
	model('Mistral', 'Mistral Large 4', 'mistral-large-4-0', M, 0.7, 2.1, 0.07, 0.7, 0.5),
	model('Mistral', 'Mistral Small 4', 'mistral-small-4', null, 0.15, 0.6, null, null, 0.5),
	model('Mistral', 'Magistral Medium', 'magistral-medium', null, 2, 5, null, null, 0.5),
	model('xAI', 'Grok 4.7', 'grok-4.7', 500_000, 2, 6, 0.5, 2, 0.8),
	model('xAI', 'Grok 4.3', 'grok-4.3', M, 1.25, 2.5, 0.2, 1.25, null),
	model('DeepSeek', 'DeepSeek V4 Pro', 'deepseek-v4-pro', M, 1.32, 3.96, 0.044, 1.32, null),
	model('DeepSeek', 'DeepSeek V4.1 Flash', 'deepseek-flash', M, 0.3, 1.2, 0.006, 0.3, null),
];

export interface Usage {
	freshInput: number;
	cachedInput: number;
	writtenInput: number;
	output: number;
	batch: boolean;
}

export function requestCost(m: LlmModel, usage: Usage): number {
	const read = m.cacheRead ?? m.input;
	const write = m.cacheWrite ?? m.input;
	const total = usage.freshInput * m.input + usage.cachedInput * read + usage.writtenInput * write + usage.output * m.output;
	return (total / M) * (usage.batch && m.batch ? m.batch : 1);
}

export function money(value: number): string {
	if (value === 0) return '$0';
	const digits = value >= 100 ? 0 : value >= 1 ? 2 : value >= 0.01 ? 4 : 6;
	return `$${value.toLocaleString('en', { minimumFractionDigits: Math.min(digits, 2), maximumFractionDigits: digits })}`;
}

export const compact = (value: number) => value.toLocaleString('en', { notation: 'compact', maximumFractionDigits: 2 });

export const numberOf = (input: HTMLInputElement, fallback = 0) => {
	const value = Number(input.value.replace(/[\s,_]/g, ''));
	return Number.isFinite(value) && value >= 0 ? value : fallback;
};
