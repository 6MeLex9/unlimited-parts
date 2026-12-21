// Тест-раннер: прогоняет набор проверок над тестовыми данными и выводит
// итоговый отчёт (сколько тестов, сколько пройдено/упало) в формате, понятном
// GitHub Actions (annotations + step summary) и человеку (таблица в консоли).
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA = path.join(ROOT, 'data');

const tests = [];
const test = (name, fn) => tests.push({ name, fn });

function readJson(name) {
  return JSON.parse(fs.readFileSync(path.join(DATA, name), 'utf8'));
}

const categories = readJson('Category.json');
const products = readJson('Product.json');
const customers = readJson('Customer.json');
const orders = readJson('Order.json');
const orderItems = readJson('OrderItem.json');
const cart = readJson('Cart.json');
const manifest = readJson('demo-generator/parts-unlimited.json');
const board = readJson('demo-generator/board-config.json');
const summary = readJson('seed_summary.json');

const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

// ---------------------------------------------------------------- категории
test('Категории: 20 записей', () => assert(categories.length === 20, `ожидалось 20, получено ${categories.length}`));
test('Категории: уникальные Id', () => {
  const ids = new Set(categories.map((c) => c.Id));
  assert(ids.size === categories.length, 'есть дубликаты Id');
});
test('Категории: иерархия не глубже 2 уровней', () => {
  for (const c of categories) {
    if (c.ParentCategoryId === null) continue;
    const parent = categories.find((x) => x.Id === c.ParentCategoryId);
    assert(parent, `родитель ${c.ParentCategoryId} не найден`);
    assert(parent.ParentCategoryId === null, `категория ${c.Name} вложена глубже 2 уровней`);
  }
});

// ---------------------------------------------------------------- товары
test('Товары: 43 записи', () => assert(products.length === 43, `ожидалось 43, получено ${products.length}`));
test('Товары: уникальные SKU', () => {
  const skus = new Set(products.map((p) => p.Sku));
  assert(skus.size === products.length, 'есть дубликаты SKU');
});
test('Товары: цена = ListPrice × (1 − Discount)', () => {
  for (const p of products) {
    const expected = +(p.ListPrice * (1 - p.Discount)).toFixed(2);
    assert(p.Price === expected, `${p.Sku}: цена ${p.Price}, ожидалось ${expected}`);
  }
});
test('Товары: остаток не отрицательный', () => {
  for (const p of products) assert(p.Stock >= 0, `${p.Sku}: остаток ${p.Stock}`);
});

// ---------------------------------------------------------------- заказы
test('Заказы: 120 записей', () => assert(orders.length === 120, `ожидалось 120, получено ${orders.length}`));
test('Позиции заказов: 301 запись', () => assert(orderItems.length === 301, `ожидалось 301, получено ${orderItems.length}`));
test('Заказы: сумма = сумма позиций', () => {
  for (const o of orders) {
    const sum = +orderItems.filter((i) => i.OrderId === o.Id).reduce((s, i) => s + i.LineTotal, 0).toFixed(2);
    assert(sum === o.TotalAmount, `${o.OrderNumber}: ${o.TotalAmount} ≠ ${sum}`);
  }
});
test('Позиции: LineTotal = UnitPrice × Quantity', () => {
  for (const i of orderItems) {
    const expected = +(i.UnitPrice * i.Quantity).toFixed(2);
    assert(i.LineTotal === expected, `OrderItem ${i.Id}: ${i.LineTotal} ≠ ${expected}`);
  }
});

// ---------------------------------------------------------------- ссылки
test('Ссылочная целостность: товары → категории', () => {
  const ids = new Set(categories.map((c) => c.Id));
  for (const p of products) assert(ids.has(p.CategoryId), `${p.Sku}: нет категории ${p.CategoryId}`);
});
test('Ссылочная целостность: заказы → клиенты', () => {
  const ids = new Set(customers.map((c) => c.Id));
  for (const o of orders) assert(ids.has(o.CustomerId), `${o.OrderNumber}: нет клиента ${o.CustomerId}`);
});
test('Ссылочная целостность: позиции → заказы и товары', () => {
  const oIds = new Set(orders.map((o) => o.Id));
  const pIds = new Set(products.map((p) => p.Id));
  for (const i of orderItems) {
    assert(oIds.has(i.OrderId), `OrderItem ${i.Id}: нет заказа ${i.OrderId}`);
    assert(pIds.has(i.ProductId), `OrderItem ${i.Id}: нет товара ${i.ProductId}`);
  }
});
test('Ссылочная целостность: корзина → товары', () => {
  const pIds = new Set(products.map((p) => p.Id));
  for (const c of cart) assert(pIds.has(c.ProductId), `Cart ${c.Id}: нет товара ${c.ProductId}`);
});

// ---------------------------------------------------------------- сводка
test('Сводка: количества совпадают с манифестом', () => {
  const expected = manifest.seedData.expectedCounts;
  assert(summary.categories === expected.categories, 'categories');
  assert(summary.products === expected.products, 'products');
  assert(summary.customers === expected.customers, 'customers');
  assert(summary.orders === expected.orders, 'orders');
  assert(summary.orderItems === expected.orderItems, 'orderItems');
  assert(summary.cartLines === expected.cartLines, 'cartLines');
});

// ---------------------------------------------------------------- доска
test('Доска: колонка Approved QA имеет WIP-лимит 1', () => {
  const col = board.boardRules.columns.find((c) => c.name === 'Approved QA');
  assert(col, 'нет колонки Approved QA');
  assert(col.wipLimit === 1, `wipLimit=${col.wipLimit}`);
});
test('Доска: Definition of Done задан для Approved QA', () => {
  const col = board.boardRules.columns.find((c) => c.name === 'Approved QA');
  assert(col && col.definitionOfDone, 'нет definitionOfDone');
});
test('Доска: ёмкость спринта = 8 ч (1 ч × 8 дн)', () => {
  const cap = board.boardRules.capacity;
  assert(cap.perDayHours * cap.sprintDays === 8, `${cap.perDayHours} × ${cap.sprintDays}`);
});

// ---------------------------------------------------------------- прогон
let passed = 0;
const failures = [];
const results = [];
for (const t of tests) {
  try {
    t.fn();
    passed++;
    results.push({ name: t.name, ok: true });
  } catch (e) {
    failures.push({ name: t.name, error: e.message });
    results.push({ name: t.name, ok: false, error: e.message });
  }
}

// --- консоль
console.log('\nТесты Unlimited Parts');
console.log('─────────────────────────────────────────────────────────────');
for (const r of results) {
  console.log(`  ${r.ok ? '✓' : '✗'}  ${r.name}${r.ok ? '' : ' — ' + r.error}`);
}
console.log('─────────────────────────────────────────────────────────────');
console.log(`Итого: ${passed} из ${tests.length} тестов пройдено, ${failures.length} упало\n`);

// --- GitHub Actions annotations
for (const f of failures) console.log(`::error title=Test failed::${f.name} — ${f.error}`);

// --- step summary
const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) {
  const lines = [];
  lines.push('## Результаты тестов');
  lines.push('');
  lines.push(`**Пройдено: ${passed} из ${tests.length}**${failures.length ? `, упало: ${failures.length}` : ' — все тесты зелёные ✅'}`);
  lines.push('');
  lines.push('| № | Тест | Результат |');
  lines.push('| --- | --- | --- |');
  results.forEach((r, i) => {
    lines.push(`| ${i + 1} | ${r.name} | ${r.ok ? '✅ пройден' : '❌ ' + r.error} |`);
  });
  lines.push('');
  fs.appendFileSync(summaryPath, lines.join('\n') + '\n', 'utf8');
}

// --- JSON-отчёт (для артефакта)
const report = {
  generatedAt: new Date().toISOString(),
  total: tests.length,
  passed,
  failed: failures.length,
  tests: results
};
fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'build', 'test-results.json'), JSON.stringify(report, null, 2) + '\n', 'utf8');

if (failures.length) {
  process.exit(1);
}
console.log('OK: все тесты пройдены');
