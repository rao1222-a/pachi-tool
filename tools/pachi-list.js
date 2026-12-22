// パチンコ設置機種のJSON（data/pachinko_*.json）を収支表の候補リスト pachinko.js にする
// 使い方: node tools/pachi-list.js data/pachinko_jumbo888.json > pachinko.js
const fs = require('fs');
const out = [];
for (const f of process.argv.slice(2)) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const by = {};
  for (const m of j.machines) (by[m.rate] ||= []).push([m.name.normalize('NFKC').replace(/\s+/g, ' ').trim(), m.units]);
  for (const r in by) by[r].sort((a, b) => b[1] - a[1]);
  out.push({ store: j.store, source: j.source, updated: j.updated, rates: by });
}
process.stdout.write('// 自動生成（tools/pachi-list.js）。店のパチンコ設置機種（P-WORLDより）\nwindow.PACHI_LISTS = ' + JSON.stringify(out) + ';\n');
