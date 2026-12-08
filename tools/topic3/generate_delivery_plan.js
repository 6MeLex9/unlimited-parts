// Тема 3: генератор «плана поставки» — аналог Azure Delivery Plans.
// Строит SVG-календарь: строки = итерации (по командам), карточки = рабочие элементы,
// маркеры = вехи проекта, фильтр Field Criteria (state <> Done).
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const PLAN = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'demo-generator', 'delivery-plan.json'), 'utf8'));
const STATE_FILE = process.env.T3_STATE || 'topic3-board-state.json';
const STATE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', STATE_FILE), 'utf8'));
const SUFFIX = process.env.T3_SUFFIX || '';
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'demo-generator', 'board-config.json'), 'utf8'));

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------- фильтр Field Criteria ----------
function passesCriteria(item) {
  for (const c of PLAN.fieldCriteria) {
    if (c.field === 'state' && c.operator === '<>' && String(item.state).toLowerCase() === String(c.value).toLowerCase()) return false;
  }
  return true;
}

const items = STATE.items.filter(passesCriteria);

// ---------- календарь ----------
// Определяем окно: от минимальной даты итерации до максимальной + запас
const iterations = [];
for (const team of PLAN.teams) {
  for (const name of team.iterations) {
    const it = STATE.iterations.find((x) => x.name === name);
    if (!it) continue;
    iterations.push({ team: team.name, name, start: new Date(it.start), end: new Date(it.end) });
  }
}
iterations.sort((a, b) => a.start - b.start);

const minDate = new Date(Math.min(...iterations.map((i) => i.start.getTime())));
const maxDate = new Date(Math.max(...iterations.map((i) => i.end.getTime())));
// расширяем до границ месяцев
const windowStart = new Date(Date.UTC(minDate.getUTCFullYear(), minDate.getUTCMonth(), 1));
const windowEnd = new Date(Date.UTC(maxDate.getUTCFullYear(), maxDate.getUTCMonth() + 1, 0));

const DAY = 86400000;
const days = Math.round((windowEnd - windowStart) / DAY) + 1;

const W = 1240, LEFT = 250, RIGHT = 40;
const plotW = W - LEFT - RIGHT;
const pxPerDay = plotW / days;
const ROW_H = 46, HEADER_H = 96, LANE_GAP = 26;

const rows = [];
let y = HEADER_H;
for (const team of PLAN.teams) {
  const teamIters = iterations.filter((i) => i.team === team.name);
  rows.push({ type: 'team', team: team.name, y, isPrimary: team.isPrimary });
  y += 30;
  for (const it of teamIters) {
    rows.push({ type: 'iter', team: team.name, iter: it, y });
    y += ROW_H;
  }
  y += LANE_GAP;
}
const H = y + 40;

const xOf = (d) => LEFT + ((d - windowStart) / DAY) * pxPerDay;
const W2 = (a, b) => Math.max(6, ((b - a) / DAY) * pxPerDay);

const parts = [];
const push = (s) => parts.push(s);

push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Segoe UI, Arial, sans-serif">`);
push(`<rect width="${W}" height="${H}" fill="#ffffff"/>`);
push(`<text x="24" y="34" font-size="22" font-weight="600" fill="#24292f">${esc(PLAN.plan.name)}</text>`);
push(`<text x="24" y="56" font-size="12" fill="#57606a">Проект ${esc(PLAN.plan.project)} · аналог Azure Delivery Plans · критерий: ${esc(PLAN.fieldCriteria.map((c) => `${c.field} ${c.operator} ${c.value}`).join('; '))}</text>`);

// --- шапка: месяцы и недели
let cursor = new Date(windowStart);
let monthSpans = [];
while (cursor <= windowEnd) {
  const next = new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 1));
  const spanEnd = new Date(Math.min(next.getTime(), windowEnd.getTime() + DAY));
  monthSpans.push({ start: new Date(cursor), end: spanEnd });
  cursor = next;
}
const MONTHS = ['Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн', 'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек'];
const monthY = 70;
for (const m of monthSpans) {
  const x1 = xOf(m.start), x2 = xOf(m.end);
  push(`<rect x="${x1}" y="${monthY}" width="${Math.max(0, x2 - x1)}" height="20" fill="#eaeef2" stroke="#d0d7de"/>`);
  push(`<text x="${x1 + 6}" y="${monthY + 15}" font-size="12" font-weight="600" fill="#24292f">${MONTHS[m.start.getUTCMonth()]} ${m.start.getUTCFullYear()}</text>`);
}

// --- сетка недель
for (let d = new Date(windowStart); d <= windowEnd; d = new Date(d.getTime() + DAY)) {
  if (d.getUTCDay() === 1) {
    const x = xOf(d);
    push(`<line x1="${x}" y1="${monthY + 20}" x2="${x}" y2="${H - 24}" stroke="#eaeef2"/>`);
  }
}

// --- строки команд и итераций
for (const row of rows) {
  if (row.type === 'team') {
    push(`<text x="16" y="${row.y + 18}" font-size="14" font-weight="600" fill="${row.isPrimary ? '#0969da' : '#8250df'}">${esc(row.team)}</text>`);
    push(`<line x1="16" y1="${row.y + 24}" x2="${W - 16}" y2="${row.y + 24}" stroke="#d0d7de" stroke-dasharray="4 3"/>`);
    continue;
  }
  push(`<text x="28" y="${row.y + 18}" font-size="12" fill="#24292f">${esc(row.iter.name)}</text>`);
  push(`<text x="28" y="${row.y + 32}" font-size="10" fill="#57606a">${row.iter.start.toISOString().slice(5, 10)} — ${row.iter.end.toISOString().slice(5, 10)}</text>`);
  const x1 = xOf(row.iter.start), x2 = xOf(new Date(row.iter.end.getTime() + DAY));
  push(`<rect x="${x1}" y="${row.y + 4}" width="${x2 - x1}" height="${ROW_H - 8}" rx="4" fill="#f6f8fa" stroke="#d0d7de"/>`);
}

// --- карточки элементов внутри строк
const rowOf = (iterName) => rows.find((r) => r.type === 'iter' && r.iter.name === iterName);
const byIter = new Map();
for (const it of items) {
  const r = rowOf(it.milestone);
  if (!r) continue;
  if (!byIter.has(it.milestone)) byIter.set(it.milestone, []);
  byIter.get(it.milestone).push(it);
}
for (const [iterName, list] of byIter) {
  const r = rowOf(iterName);
  list.forEach((it, idx) => {
    const x1 = xOf(r.iter.start) + 6;
    const x2 = xOf(new Date(r.iter.end.getTime() + DAY)) - 6;
    const width = Math.max(80, Math.min(x2 - x1, 150));
    const yy = r.y + 8 + (idx % 1) * 0;
    const shift = (idx * 16) % Math.max(16, (x2 - x1 - width));
    const color = it.labels.includes('type: bug') ? '#cf222e' : '#0969da';
    push(`<rect x="${x1 + shift}" y="${yy}" width="${width}" height="${ROW_H - 16}" rx="4" fill="${color}" opacity="0.12" stroke="${color}"/>`);
    push(`<text x="${x1 + shift + 6}" y="${yy + 13}" font-size="10" fill="${color}">#${it.number}</text>`);
    const label = it.title.length > 26 ? it.title.slice(0, 25) + '…' : it.title;
    push(`<text x="${x1 + shift + 6}" y="${yy + 24}" font-size="9.5" fill="#24292f">${esc(label)}</text>`);
  });
}

// --- маркер «Сегодня»
const today = new Date();
const todayX = xOf(today);
if (todayX >= LEFT && todayX <= W - RIGHT) {
  push(`<line x1="${todayX}" y1="${monthY + 20}" x2="${todayX}" y2="${H - 24}" stroke="#cf222e" stroke-width="2"/>`);
  push(`<text x="${todayX + 4}" y="${monthY + 18}" font-size="11" font-weight="600" fill="#cf222e">Сегодня</text>`);
}

// --- пользовательский маркер «Команда в отпуске»
for (const m of PLAN.markers) {
  const row = rows.find((r) => r.type === 'iter' && PLAN.teams.find((t) => t.name === m.team).iterations.includes(r.iter.name) && r.iter.name === 'Sprint 3');
  if (!row) continue;
  // третья пятница от начала итерации
  const start = row.iter.start;
  const dow = start.getUTCDay();
  const toFri = (5 - dow + 7) % 7 || 7;
  const thirdFri = new Date(start.getTime() + (dow === 5 ? 14 : toFri + 7) * DAY);
  const mx = xOf(thirdFri) + pxPerDay / 2;
  push(`<polygon points="${mx},${row.y + 2} ${mx - 7},${row.y + 14} ${mx + 7},${row.y + 14}" fill="#8250df"/>`);
  push(`<text x="${mx - 40}" y="${row.y + 30}" font-size="9" fill="#8250df">${esc(m.label)}</text>`);
}

// --- легенда
const ly = H - 16;
push(`<rect x="24" y="${ly - 10}" width="12" height="10" fill="#0969da" opacity="0.25" stroke="#0969da"/>`);
push(`<text x="42" y="${ly}" font-size="11" fill="#24292f">PBI в работе</text>`);
push(`<polygon points="${230},${ly - 10} ${223},${ly} ${237},${ly}" fill="#8250df"/>`);
push(`<text x="244" y="${ly}" font-size="11" fill="#24292f">маркер проекта</text>`);
push(`<line x1="380" y1="${ly - 8}" x2="380" y2="${ly}" stroke="#cf222e" stroke-width="2"/>`);
push(`<text x="388" y="${ly}" font-size="11" fill="#24292f">сегодня</text>`);
push(`</svg>`);

const outDir = path.join(ROOT, 'docs', 'img');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'delivery-plan' + SUFFIX + '.svg'), parts.join('\n'), 'utf8');

// ---------- Markdown ----------
const md = [];
md.push(`# План поставки «${PLAN.plan.name}»`);
md.push('');
md.push('Сгенерирован из состояния проекта скриптом `tools/topic3/generate_delivery_plan.js`.');
md.push('Аналог Azure **Delivery Plans** (Boards → Plans).');
md.push('');
md.push('![План поставки](img/delivery-plan' + SUFFIX + '.svg)');
md.push('');
md.push('## Параметры плана');
md.push('');
md.push('| Параметр | Значение |');
md.push('| --- | --- |');
md.push(`| Проект | ${PLAN.plan.project} |`);
md.push(`| Уровень элементов | ${PLAN.workItemLevel} (элементы беклога, не Feature) |`);
md.push(`| Критерий фильтра | ${PLAN.fieldCriteria.map((c) => `\`${c.field} ${c.operator} ${c.value}\``).join(', ')} |`);
md.push(`| Маркер | «${PLAN.markers[0].label}» (${PLAN.markers[0].color}) |`);
md.push('');
md.push('## Команды и итерации');
md.push('');
md.push('| Команда | Итерации | Период |');
md.push('| --- | --- | --- |');
for (const team of PLAN.teams) {
  const it = iterations.filter((i) => i.team === team.name);
  md.push(`| ${team.name} | ${it.map((i) => i.name).join(', ')} | ${it[0].start.toISOString().slice(0, 10)} — ${it[it.length - 1].end.toISOString().slice(0, 10)} |`);
}
md.push('');
md.push('## Элементы в плане (после фильтра `state <> Done`)');
md.push('');
md.push('| # | Элемент | Команда | Итерация | Состояние |');
md.push('| --- | --- | --- | --- | --- |');
for (const it of items.sort((a, b) => a.number - b.number)) {
  md.push(`| [#${it.number}](https://github.com/6MeLex9/unlimited-parts/issues/${it.number}) | ${it.title} | ${it.team} | ${it.milestone} | ${it.state} |`);
}
md.push('');
md.push('## Отфильтровано по критерию');
md.push('');
const hidden = STATE.items.filter((i) => !passesCriteria(i));
if (hidden.length) {
  md.push('Эти элементы не показаны, потому что их состояние = `Done`:');
  md.push('');
  for (const h of hidden) md.push(`- #${h.number} ${h.title}`);
} else {
  md.push('Нет элементов со состоянием `Done` в Sprint 2–4 и Iteration 50–51.');
}
md.push('');
md.push('## Зависимости');
md.push('');
for (const d of PLAN.dependencies) md.push(`- ${d.from} → ${d.to}`);
md.push('');
md.push('## Ожидаемый результат (Задача 4)');
md.push('');
md.push(PLAN.expectedOutcome.story);
md.push('');

fs.writeFileSync(path.join(ROOT, 'docs', 'topic3-delivery-plan' + SUFFIX + '.md'), md.join('\n'), 'utf8');

console.log(JSON.stringify({
  items: items.length,
  hidden: STATE.items.length - items.length,
  iterations: iterations.map((i) => `${i.team}/${i.name}`),
  window: `${windowStart.toISOString().slice(0, 10)} — ${windowEnd.toISOString().slice(0, 10)}`
}, null, 2));
