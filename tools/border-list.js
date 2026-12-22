// パチンコのボーダー（data/borders.json と data/borders_extra.json）を borders.js にする
// 使い方: node tools/border-list.js > borders.js
const fs = require('fs');
const key = s => s.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const out = {};
for (const f of ['data/borders.json', 'data/borders_extra.json']) {
  if (!fs.existsSync(f)) continue;
  for (const b of JSON.parse(fs.readFileSync(f, 'utf8')).borders) {
    const v = {};
    for (const k of ['eq', '28', '30', '33']) if (typeof b[k] === 'number' && b[k] > 0) v[k] = b[k];
    if (b.eq_by_setting) v.set = b.eq_by_setting; // 設定付き機種（eq は設定1）
    if (b.hane_eq) { v.hane = b.hane_eq; v.unit = b.unit || ''; } // 羽根物は回転数ではない
    if (!Object.keys(v).length) continue;
    out[key(b.name)] = { ...v, src: b.src || '' }; // 後のファイルで上書き
  }
}
console.error(`${Object.keys(out).length}機種のボーダー`);
process.stdout.write(`// 自動生成（tools/border-list.js）。250玉（4円で1000円）あたりの回転数\nwindow.BORDERS = ${JSON.stringify(out)};\n`);
