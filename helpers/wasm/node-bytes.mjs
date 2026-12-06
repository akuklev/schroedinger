import { readFileSync } from 'node:fs';

export default readFileSync(new URL('./quantum.wasm', import.meta.url));
