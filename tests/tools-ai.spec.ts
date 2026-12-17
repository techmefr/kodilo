import { expect, test, type Page } from '@playwright/test';

const stat = (page: Page, id: string, label: string) => page.locator(`#${id} .stat`, { hasText: label }).locator('b');

test('token counter gives the known o200k count of hello world', async ({ page }) => {
	await page.goto('tools/token-counter/');
	await page.locator('#tok-in').fill('hello world');
	await expect(stat(page, 'tok-stats', 'Tokens per word')).toHaveText('1.00', { timeout: 20_000 });
	await expect(page.locator('#tok-pieces .tok-piece')).toHaveCount(2);
	await expect(page.locator('#tok-pieces .tok-piece').nth(1)).toHaveText(' world');
});

test('llm cost simulator prices a request from the list prices', async ({ page }) => {
	await page.goto('tools/llm-cost-simulator/');
	await page.locator('#cost-in').fill('1000000');
	await page.locator('#cost-out').fill('1000000');
	await page.locator('#cost-reasoning').fill('0');
	await page.locator('#cost-requests').fill('10');
	const row = page.locator('#cost-rows tr', { hasText: 'Claude Sonnet 5.5' });
	await expect(row.locator('td').nth(0)).toHaveText('$12.00');
	await expect(row.locator('td').nth(1)).toHaveText('$120');
	await expect(page.locator('#cost-rows tr')).toHaveCount(20);
	await page.locator('#cost-batch').check();
	await expect(row.locator('td').nth(0)).toHaveText('$6.00');
	await page.locator('#cost-effort button[data-value="5"]').click();
	await expect(page.locator('#cost-reasoning')).toHaveValue('5000000');
	await expect(row.locator('td').nth(0)).toHaveText('$31.00');
});

test('llm cost simulator applies the cache read price', async ({ page }) => {
	await page.goto('tools/llm-cost-simulator/');
	await page.locator('#cost-in').fill('1000000');
	await page.locator('#cost-out').fill('0');
	await page.locator('#cost-reasoning').fill('0');
	await page.locator('#cost-cached').fill('100');
	await expect(page.locator('#cost-rows tr', { hasText: 'Claude Sonnet 5.5' }).locator('td').nth(0)).toHaveText('$0.10');
});

test('context window checker flags a prompt that is too large', async ({ page }) => {
	await page.goto('tools/context-window-checker/');
	await page.locator('#ctx-in').fill('hello world');
	await page.locator('#ctx-extra').fill('600000');
	await page.locator('#ctx-reserve').fill('0');
	await expect(stat(page, 'ctx-stats', 'Tokens needed')).toHaveText('600,002', { timeout: 20_000 });
	await expect(page.locator('#ctx-list li', { hasText: 'Grok 4.7' })).toContainText('Too large');
	await expect(page.locator('#ctx-list li', { hasText: 'Claude Opus 5.5' })).toContainText('Fits');
});

test('prompt cache calculator computes the saving and the payback', async ({ page }) => {
	await page.goto('tools/prompt-cache-calculator/');
	await page.locator('#pc-model').selectOption('claude-sonnet-5-5');
	await page.locator('#pc-prefix').fill('1000000');
	await page.locator('#pc-fresh').fill('0');
	await page.locator('#pc-out').fill('0');
	await page.locator('#pc-requests').fill('10');
	await page.locator('#pc-hit').fill('90');
	await expect(stat(page, 'pc-stats', 'Without cache')).toHaveText('$20.00');
	await expect(stat(page, 'pc-stats', 'With cache')).toHaveText('$3.40');
	await expect(stat(page, 'pc-stats', 'Reads to pay back one write')).toHaveText('1');
});

test('prompt template tester fills variables and reports the empty ones', async ({ page }) => {
	await page.goto('tools/prompt-template-tester/');
	await page.locator('#pt-in').fill('Hello {{name}}, welcome to {{ place }}.');
	await page.locator('#pt-var-name').fill('Ada');
	await expect(page.locator('#pt-out')).toHaveText('Hello Ada, welcome to {{ place }}.');
	await expect(stat(page, 'pt-stats', 'Variables left empty')).toHaveText('1', { timeout: 20_000 });
	await page.locator('#pt-var-place').fill('Lyon');
	await expect(page.locator('#pt-out')).toHaveText('Hello Ada, welcome to Lyon.');
});

test('chat messages converter moves the system prompt for each format', async ({ page }) => {
	await page.goto('tools/chat-messages-converter/');
	await page
		.locator('#chat-in')
		.fill('{"messages":[{"role":"system","content":"Be brief."},{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}]}');
	await expect(page.locator('#chat-detected')).toHaveText('OpenAI');
	expect(JSON.parse((await page.locator('#chat-out').textContent()) ?? '')).toEqual({
		system: 'Be brief.',
		messages: [
			{ role: 'user', content: 'Hi' },
			{ role: 'assistant', content: 'Hello' },
		],
	});
	await page.locator('#chat-target button[data-value="gemini"]').click();
	expect(JSON.parse((await page.locator('#chat-out').textContent()) ?? '')).toEqual({
		systemInstruction: { parts: [{ text: 'Be brief.' }] },
		contents: [
			{ role: 'user', parts: [{ text: 'Hi' }] },
			{ role: 'model', parts: [{ text: 'Hello' }] },
		],
	});
	await page.locator('#chat-in').fill('{"messages":');
	await expect(page.locator('#chat-error')).toBeVisible();
});

test('tool schema converter renames the schema key and reports problems', async ({ page }) => {
	await page.goto('tools/tool-schema-converter/');
	await expect(page.locator('#ts-issues')).toContainText('A parameter has no description.');
	await page
		.locator('#ts-in')
		.fill(
			'{"name":"search","description":"Search the docs.","input_schema":{"type":"object","properties":{"q":{"type":"string","description":"Query"}},"required":["q"]}}',
		);
	await expect(page.locator('#ts-issues')).toContainText('No problem found.');
	await page.locator('#ts-target button[data-value="mcp"]').click();
	const mcp = JSON.parse((await page.locator('#ts-out').textContent()) ?? '');
	expect(mcp[0].inputSchema.required).toEqual(['q']);
	await page.locator('#ts-target button[data-value="openai"]').click();
	const openai = JSON.parse((await page.locator('#ts-out').textContent()) ?? '');
	expect(openai[0]).toMatchObject({ type: 'function', function: { name: 'search' } });
});

test('llm stream parser assembles the text of each provider', async ({ page }) => {
	await page.goto('tools/sse-stream-parser/');
	await expect(page.locator('#sse-out')).toHaveText('Hello, world!');
	await expect(stat(page, 'sse-stats', 'Output tokens')).toHaveText('12');
	await page
		.locator('#sse-in')
		.fill(
			'data: {"choices":[{"delta":{"content":"Bon"}}]}\n\ndata: {"choices":[{"delta":{"content":"jour"},"finish_reason":"stop"}],"usage":{"prompt_tokens":7,"completion_tokens":2}}\n\ndata: [DONE]\n',
		);
	await expect(page.locator('#sse-out')).toHaveText('Bonjour');
	await expect(stat(page, 'sse-stats', 'Stop reason')).toHaveText('stop');
	await expect(stat(page, 'sse-stats', 'Input tokens')).toHaveText('7');
});

test('jsonl dataset validator reports each bad line', async ({ page }) => {
	await page.goto('tools/jsonl-dataset-validator/');
	await expect(stat(page, 'jl-stats', 'Lines with problems')).toHaveText('2', { timeout: 20_000 });
	await expect(page.locator('#jl-issues li', { hasText: 'L2' })).toContainText('must end with an assistant message');
	await expect(page.locator('#jl-issues li', { hasText: 'L4' })).toContainText('not valid JSON');
	await page.locator('#jl-in').fill('{"messages":[{"role":"user","content":"Hi"},{"role":"assistant","content":"Hello"}]}');
	await expect(page.locator('#jl-issues')).toContainText('Every line is valid.');
});

test('text chunker overlaps neighbouring chunks', async ({ page }) => {
	await page.goto('tools/text-chunker/');
	await page.locator('#chunk-unit button[data-value="words"]').click();
	await page.locator('#chunk-in').fill('a b c d e f g h');
	await page.locator('#chunk-size').fill('4');
	await page.locator('#chunk-overlap').fill('2');
	await expect(page.locator('#chunk-list li')).toHaveText(['a b c d', 'c d e f', 'e f g h']);
	await page.locator('#chunk-unit button[data-value="tokens"]').click();
	await page.locator('#chunk-in').fill('hello world');
	await page.locator('#chunk-size').fill('1');
	await page.locator('#chunk-overlap').fill('0');
	await expect(page.locator('#chunk-list li')).toHaveText(['hello', ' world'], { useInnerText: false });
});

test('embedding similarity matches hand-computed values', async ({ page }) => {
	await page.goto('tools/embedding-similarity/');
	await page.locator('#emb-a').fill('[1, 2, 3]');
	await page.locator('#emb-b').fill('[2, 4, 6]');
	await expect(stat(page, 'emb-stats', 'Cosine similarity')).toHaveText('1');
	await expect(stat(page, 'emb-stats', 'Dot product')).toHaveText('28');
	await page.locator('#emb-b').fill('[-2, 1, 0]');
	await expect(stat(page, 'emb-stats', 'Cosine similarity')).toHaveText('0');
	await page.locator('#emb-b').fill('[1, 2]');
	await expect(page.locator('#emb-error')).toBeVisible();
});

test('llms.txt generator writes both files', async ({ page }) => {
	await page.goto('tools/llms-txt-generator/');
	await expect(page.locator('#lt-out')).toContainText('# kodilo');
	await expect(page.locator('#lt-out')).toContainText('- [All tools](https://techmefr.github.io/kodilo/): Searchable list of every tool');
	await page.locator('#lt-mode button[data-value="agents"]').click();
	await expect(page.locator('#lt-file')).toHaveText('AGENTS.md');
	await expect(page.locator('#lt-out')).toContainText('- `npm ci`');
	await expect(page.locator('#lt-docs')).toBeHidden();
});
