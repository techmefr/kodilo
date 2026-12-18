type Encoding = typeof import('gpt-tokenizer/encoding/o200k_base');

let encoding: Promise<Encoding> | null = null;

export const loadTokenizer = () => (encoding ??= import('gpt-tokenizer/encoding/o200k_base'));

export async function encodeText(text: string): Promise<number[]> {
	return (await loadTokenizer()).encode(text);
}

export async function countTokens(text: string): Promise<number> {
	return text ? (await encodeText(text)).length : 0;
}

export async function decodeTokens(tokens: number[]): Promise<string> {
	return (await loadTokenizer()).decode(tokens);
}

export async function tokenPieces(tokens: number[]): Promise<string[]> {
	return Array.from((await loadTokenizer()).decodeGenerator(tokens));
}

export function renderStats(target: HTMLElement, stats: [label: string, value: string | number][]) {
	target.replaceChildren(
		...stats.map(([label, value]) => {
			const el = document.createElement('div');
			el.className = 'stat';
			el.innerHTML = '<b translate="no"></b><span></span>';
			el.querySelector('b')!.textContent = typeof value === 'number' ? value.toLocaleString('en') : value;
			el.querySelector('span')!.textContent = label;
			return el;
		}),
	);
}

export function sequence() {
	let run = 0;
	return () => {
		const mine = ++run;
		return () => mine === run;
	};
}
