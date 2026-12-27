import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// For local MCP demonstrations only. This creates artificial rows and never
// copies or transforms the source archive's name-and-score history.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const names = Array.from({ length: 20 }, (_, index) => `DemoSpeler${String(index + 1).padStart(2, '0')}`);
const rows = ['date,name,r1,r2'];
const start = new Date('2017-01-01T00:00:00Z');
for (let index = 0; index < 2001; index += 1) {
  const date = new Date(start.getTime() + index * 3 * 86400000).toISOString().slice(0, 10);
  rows.push(`${date},${names[index % names.length]},${(index * 7) % 21},${(index * 11) % 21}`);
}
const output = path.join(root, 'data', 'uitslagen-large-demo.csv');
fs.writeFileSync(output, `${rows.join('\n')}\n`, 'utf8');
console.log(`Created ${rows.length - 1} synthetic rows at ${output}`);

