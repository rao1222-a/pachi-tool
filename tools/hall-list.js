// 店の設置機種JSON（data/hall_*.json、P-WORLDより）を収支表の候補リスト halls.js にする
// 使い方: node tools/hall-list.js data/hall_*.json > halls.js
const fs = require('fs');
const out = [];
for (const f of process.argv.slice(2)) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  const rates = {};
  for (const m of j.machines) (rates[m.rate] ||= []).push([m.name.normalize('NFKC').replace(/\s+/g, ' ').trim(), m.units]);
  for (const r in rates) rates[r].sort((a, b) => b[1] - a[1]);
  out.push({ store: j.store, source: j.source, updated: j.updated, live: j.live, labels: j.rates || {}, rates });
  console.error(`${j.store}: ` + Object.entries(rates).map(([r, l]) => `${r} ${l.length}機種`).join(' / '));
}
process.stdout.write('// 自動生成（tools/hall-list.js）。店ごとの設置機種（P-WORLDより）\nwindow.HALLS = ' + JSON.stringify(out) + ';\n');
