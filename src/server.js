import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { average, getTotal, hasPassed, medal, winner } from './quiz.js';
import { findPlayers, readArchive } from './archive.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const scoresFile = path.join(root, 'data', 'scores.json');
const archiveFile = path.join(root, 'data', 'uitslagen.csv');

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function page(title, body) {
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><link rel="stylesheet" href="/style.css"></head><body><nav><a href="/">Laatste quizavond</a><a href="/archief">Archief</a><a href="/spel">Quizspel</a></nav><main>${body}</main><footer>Quizclub-website · MIT License · Copyright (c) 2026 Dimatri Godunov</footer></body></html>`;
}

function homeHtml(players) {
  const rows = players.map((player) => {
    const total = getTotal(player);
    const status = hasPassed(player) ? 'groen' : 'rood';
    return `<tr class="${status}"><td>${escapeHtml(player.naam)}</td><td>${Number(player.r1 ?? 0)}</td><td>${Number(player.r2 ?? 0)}</td><td>${total}</td><td>${medal(total)}</td></tr>`;
  }).join('');
  const first = winner(players);
  return page('Quizavond december', `<h1>Quizavond december</h1><table><thead><tr><th>Naam</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th><th>Medaille</th></tr></thead><tbody>${rows}</tbody></table><p class="winnaar">${first ? `Winnaar: ${escapeHtml(first.naam)} (${getTotal(first)})` : 'Nog geen uitslag.'}</p><p>Geslaagd: ${players.filter(hasPassed).length} van ${players.length}</p><p>Gemiddelde: ${average(players)}</p>`);
}

function archiveHtml(rows, query) {
  const names = findPlayers(rows, query);
  const bodyRows = names.map((name) => {
    const sessions = rows.filter((row) => row.name === name);
    const gold = sessions.filter((row) => medal(getTotal(row)) === 'goud').length;
    return `<tr><td><a href="/speler?naam=${encodeURIComponent(name)}">${escapeHtml(name)}</a></td><td>${sessions.length}</td><td>${gold}</td></tr>`;
  }).join('');
  return page('Archief', `<h1>Archief sinds 2017</h1><form action="/archief" method="get"><label for="zoek">Zoek speler</label><input id="zoek" name="q" type="search" value="${escapeHtml(query)}"><button type="submit">Zoeken</button></form><table><thead><tr><th>Speler</th><th>Quizavonden</th><th>Goud</th></tr></thead><tbody>${bodyRows || '<tr><td colspan="3">Geen spelers gevonden.</td></tr>'}</tbody></table>`);
}

function playerHtml(rows, name) {
  const matches = rows.filter((row) => row.name.toLocaleLowerCase('nl') === name.toLocaleLowerCase('nl'));
  const bodyRows = matches.map((row) => `<tr><td>${escapeHtml(row.date)}</td><td>${row.r1}</td><td>${row.r2}</td><td>${getTotal(row)}</td></tr>`).join('');
  return page(`Resultaten van ${name}`, `<h1>Resultaten van ${escapeHtml(name)}</h1><table><thead><tr><th>Datum</th><th>Ronde 1</th><th>Ronde 2</th><th>Totaal</th></tr></thead><tbody>${bodyRows || '<tr><td colspan="4">Geen resultaten gevonden.</td></tr>'}</tbody></table>`);
}

export function createServer() {
  return http.createServer((request, response) => {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname === '/') {
      const players = JSON.parse(fs.readFileSync(scoresFile, 'utf8'));
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(homeHtml(players));
      return;
    }
    if (url.pathname === '/archief') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(archiveHtml(readArchive(archiveFile), url.searchParams.get('q') ?? ''));
      return;
    }
    if (url.pathname === '/speler') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(playerHtml(readArchive(archiveFile), url.searchParams.get('naam') ?? ''));
      return;
    }
    if (url.pathname === '/spel') {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      response.end(fs.readFileSync(path.join(root, 'public', 'game.html'), 'utf8'));
      return;
    }
    if (url.pathname === '/style.css' || url.pathname === '/quiz.js') {
      const file = path.join(root, 'public', path.basename(url.pathname));
      response.writeHead(200, { 'content-type': url.pathname.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/javascript; charset=utf-8' });
      response.end(fs.readFileSync(file));
      return;
    }
    response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    response.end('Niet gevonden');
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT ?? 8080);
  createServer().listen(port, () => console.log(`Quizclub draait op http://localhost:${port}`));
}

