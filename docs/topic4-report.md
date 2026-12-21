# Отчёт: Тема 4.0 — Настройка обработчика для сборочной линии

> Исходная методичка — **Azure Pipelines**: установка и настройка
> **self-hosted агента** (agent pool, PAT, run.cmd, capabilities).
> По разрешению преподавателя работа выполнена в **GitHub**: роль Azure
> Pipelines играет **GitHub Actions**, роль агента — **GitHub-hosted runner**.

## Где смотреть результат

| Объект | Ссылка |
| --- | --- |
| Конвейер (workflow) | [`.github/workflows/ci.yml`](../.github/workflows/ci.yml) |
| Запуски конвейера | https://github.com/6MeLex9/unlimited-parts/actions |
| Описание шагов | [topic4-guide.md](topic4-guide.md) |

## Соответствие Azure → GitHub

| Azure Pipelines | GitHub Actions | Реализация |
| --- | --- | --- |
| Agent pool | Runner (hosted) | `runs-on: ubuntu-latest` |
| Self-hosted agent (run.cmd, PAT) | не требуется | GitHub-hosted runner |
| Pipeline (classic editor) | Workflow YAML | `.github/workflows/ci.yml` |
| Build steps | `steps:` | генерация данных → валидация → панель → WIP |
| Artifacts | `actions/upload-artifact` | `unlimited-parts-artifacts` |
| Build summary | `$GITHUB_STEP_SUMMARY` | шаг «Publish summary» |
| Variables | `env:` | `CI: true` |

## Задачи методички

| Задача | Шаг методички | Что сделано |
| --- | --- | --- |
| 1. Создание базового конвейера | 1–6. Pipelines → New pipeline → репозиторий → шаблон ASP.NET | `.github/workflows/ci.yml` — 5 шагов сборки |
| | 8–9. Variables, Triggers → CI | `env: CI`, триггеры `push`/`pull_request` |
| | 10–12. Options, Retention | retention не нужен — артефакты 90 дней по умолчанию |
| | 13–15. Save & Queue | конвейер запущен, сборка `#50707066462` |
| 2. Отслеживание сборки | 1–6. журнал, тесты, артефакты | шаги видны в Actions → run |
| 3. Вызов сборки по коммиту | 1–8. изменить файл → автоматическая сборка | триггер `push` — сборка запускается автоматически |

## Фактический результат

Первый запуск конвейера:

```
#50707066462  Unlimited Parts CI  conclusion=success
  ✓ Set up job
  ✓ Checkout
  ✓ Setup Node.js
  ✓ Generate test data
  ✓ Validate test data
  ✓ Build monitoring dashboard
  ✓ Check WIP and sprint capacity
  ✓ Upload build artifacts
  ✓ Publish summary
```

## Итоги сборки

Последний запуск — **#50708425952**, `conclusion=success`:

| Шаг | Команда | Результат |
| --- | --- | --- |
| Generate test data | `node tools/generate_seed_data.js` | ✓ 43 товара, 120 заказов |
| Validate test data | `node tools/validate_data.js` | ✓ `OK: seed data is consistent` |
| **Run tests** | `node tools/run_tests.js` | **✓ 19 из 19 тестов пройдено** |
| Build monitoring dashboard | `node tools/lab22/generate_dashboard.js` | ✓ SVG + markdown |
| Check WIP and sprint capacity | `./scripts/check_wip.ps1` | ✓ 2/1 WIP, превышение 3 ч |
| Upload build artifacts | `actions/upload-artifact@v4` | ✓ `unlimited-parts-artifacts` |
| Publish build summary | `$GITHUB_STEP_SUMMARY` | ✓ сводка в Summary |

### Результаты тестов (19 из 19)

| № | Тест | Результат |
| --- | --- | --- |
| 1 | Категории: 20 записей | ✅ пройден |
| 2 | Категории: уникальные Id | ✅ пройден |
| 3 | Категории: иерархия не глубже 2 уровней | ✅ пройден |
| 4 | Товары: 43 записи | ✅ пройден |
| 5 | Товары: уникальные SKU | ✅ пройден |
| 6 | Товары: цена = ListPrice × (1 − Discount) | ✅ пройден |
| 7 | Товары: остаток не отрицательный | ✅ пройден |
| 8 | Заказы: 120 записей | ✅ пройден |
| 9 | Позиции заказов: 301 запись | ✅ пройден |
| 10 | Заказы: сумма = сумма позиций | ✅ пройден |
| 11 | Позиции: LineTotal = UnitPrice × Quantity | ✅ пройден |
| 12 | Ссылочная целостность: товары → категории | ✅ пройден |
| 13 | Ссылочная целостность: заказы → клиенты | ✅ пройден |
| 14 | Ссылочная целостность: позиции → заказы и товары | ✅ пройден |
| 15 | Ссылочная целостность: корзина → товары | ✅ пройден |
| 16 | Сводка: количества совпадают с манифестом | ✅ пройден |
| 17 | Доска: колонка Approved QA имеет WIP-лимит 1 | ✅ пройден |
| 18 | Доска: Definition of Done задан для Approved QA | ✅ пройден |
| 19 | Доска: ёмкость спринта = 8 ч (1 ч × 8 дн) | ✅ пройден |

Отчёт тестов сохраняется в артефакт **`build/test-results.json`** и в **Summary** запуска.

## Что делает конвейер

1. **Генерация данных** — `node tools/generate_seed_data.js` (43 товара, 120 заказов).
2. **Валидация** — `node tools/validate_data.js` → `OK: seed data is consistent`.
3. **Тесты** — `node tools/run_tests.js` → 19 из 19, вывод таблицей и в Summary.
4. **Панель мониторинга** — `node tools/lab22/generate_dashboard.js`.
5. **WIP и ёмкость** — `./scripts/check_wip.ps1`.
6. **Артефакты** — JSON-данные, SQL-скрипты, SVG-диаграммы, `build/test-results.json`.

## Где смотреть итоги

| Что | Где |
| --- | --- |
| Сводка сборки | Actions → запуск → **Summary** (внизу) |
| Результаты тестов | Actions → запуск → шаг **Run tests** → таблица `✓`/`✗` |
| JSON-отчёт тестов | артефакт `unlimited-parts-artifacts` → `build/test-results.json` |
| Статус шагов | Actions → запуск → список шагов |

## Триггеры (аналог CI-триггера Azure)

```yaml
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
  workflow_dispatch:
```

## Как показать преподавателю

1. Открыть https://github.com/6MeLex9/unlimited-parts/actions
2. Нажать на запуск **Unlimited Parts CI** → зелёная галочка.
3. Показать шаги: «Generate test data» → «Validate test data» → «Run tests (19 проверок)».
4. Внизу — **Summary** с итогами сборки и таблицей тестов.
5. Скачать артефакт `unlimited-parts-artifacts` → `build/test-results.json`.
6. Сделать коммит в main — сборка запустится автоматически (шаг 3 методички).

## Ограничения GitHub

| Функция Azure | В GitHub |
| --- | --- |
| Self-hosted agent, установка run.cmd, PAT | не требуется — hosted runner |
| Agent pools, capabilities | нет аналога |
| Classic editor | только YAML |
| Retention policy | 90 дней по умолчанию |

> Установка собственного агента (Задачи 2–3 методички) в GitHub не нужна:
> runner предоставляется GitHub. Шаги 4 «Задача 4» (capabilities агента)
> заменены на `runs-on: ubuntu-latest`.
