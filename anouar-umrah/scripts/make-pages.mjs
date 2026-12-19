// بعد البناء: ينسخ index.html إلى dist/<صفحة>/index.html لكل صفحة، مع عنوان ووصف خاصين بها،
// فتعمل روابط الصفحات (مثل /ramadan) على أي استضافة ثابتة حتى بدون إعدادات إعادة التوجيه.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { pages, drawPage } from '../src/data/pages.js';

const html = readFileSync('dist/index.html', 'utf8');
for (const p of [...pages.flatMap((x) => [x, ...(x.aliases || []).map((a) => ({ ...x, path: a }))]), drawPage]) {
  const out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${p.metaTitle}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${p.metaDescription}$2`);
  mkdirSync(`dist${p.path}`, { recursive: true });
  writeFileSync(`dist${p.path}/index.html`, out);
  console.log('page', p.path);
}
