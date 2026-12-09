import { defineConfig } from 'vite';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const pecas = existsSync('peca') ? readdirSync('peca') : [];
const input = { main: resolve('index.html') };
pecas.forEach((s) => { input[`peca-${s}`] = resolve(`peca/${s}/index.html`); });

export default defineConfig({
  build: { rolldownOptions: { input }, rollupOptions: { input } },
});
