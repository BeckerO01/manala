// Deixa o dist/ com caminhos relativos (para a prévia hospedada numa subpasta).
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
const root = process.argv[2];
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const file of walk(root).filter((f) => f.endsWith('.html'))) {
  let pre = relative(dirname(file), root); pre = pre ? pre + '/' : './';
  let h = readFileSync(file, 'utf8');
  const fix = (u) => {
    if (!u.startsWith('/') || u.startsWith('//')) return u;
    let [path, hash] = u.split('#');
    if (path === '/' || path === '') path = 'index.html';
    else { path = path.slice(1); if (path.endsWith('/')) path += 'index.html'; }
    return pre + path + (hash !== undefined ? '#' + hash : '');
  };
  h = h.replace(/(href|src)="([^"]*)"/g, (m, a, u) => `${a}="${fix(u)}"`);
  h = h.replace(/(srcset|imagesrcset)="([^"]*)"/g, (m, a, v) => `${a}="${v.split(',').map((s) => { const [u, ...r] = s.trim().split(/\s+/); return [fix(u), ...r].join(' '); }).join(', ')}"`);
  h = h.replace(/l\.href = innerWidth <= 760 \? '\/img\/hero\/corpo-m\.webp' : '\/img\/hero\/corpo\.webp'/, `l.href = innerWidth <= 760 ? '${pre}img/hero/corpo-m.webp' : '${pre}img/hero/corpo.webp'`);
  writeFileSync(file, h);
}
console.log('ok');
