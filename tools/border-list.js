// パチンコのボーダー（data/borders.json）を borders.js にする
// 使い方: node tools/border-list.js > borders.js
const j = JSON.parse(require('fs').readFileSync('data/borders.json', 'utf8'));
const key = s => s.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const out = {};
for (const b of j.borders) {
  const v = {};
  for (const k of ['eq', '28', '30', '33']) if (typeof b[k] === 'number' && b[k] > 0) v[k] = b[k];
  if (!Object.keys(v).length) continue;
  out[key(b.name)] = { ...v, src: b.src || '' };
}
console.error(`${Object.keys(out).length}機種のボーダー`);
process.stdout.write(`// 自動生成（tools/border-list.js）。250玉（4円で1000円）あたりの回転数。${j.updated}\nwindow.BORDERS = ${JSON.stringify(out)};\n`);
