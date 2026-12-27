import fs from 'node:fs';

export function parseArchive(text) {
  const lines = text.trim().split(/\r?\n/);
  if (lines.length < 2) return [];
  return lines.slice(1).flatMap((line) => {
    if (!line.trim()) return [];
    const [date, name, r1, r2] = line.split(',');
    if (!date || !name || r1 === undefined || r2 === undefined) return [];
    return [{ date, name, r1: Number(r1) || 0, r2: Number(r2) || 0 }];
  });
}

export function readArchive(file) {
  return parseArchive(fs.readFileSync(file, 'utf8'));
}

export function findPlayers(rows, query = '') {
  const needle = query.trim().toLocaleLowerCase('nl');
  const names = [...new Set(rows.map((row) => row.name))].sort((a, b) => a.localeCompare(b, 'nl'));
  return needle ? names.filter((name) => name.toLocaleLowerCase('nl').includes(needle)) : names;
}

