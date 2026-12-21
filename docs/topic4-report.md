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

## Что делает конвейер

1. **Генерация данных** — `node tools/generate_seed_data.js` (43 товара, 120 заказов).
2. **Валидация** — `node tools/validate_data.js` → `OK: seed data is consistent`.
3. **Панель мониторинга** — `node tools/lab22/generate_dashboard.js`.
4. **WIP и ёмкость** — `./scripts/check_wip.ps1`.
5. **Артефакты** — JSON-данные, SQL-скрипты, SVG-диаграммы.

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
3. Показать шаги: «Generate test data» → «Validate test data» → «Upload build artifacts».
4. Внизу — Summary сборки.
5. Сделать коммит в main — сборка запустится автоматически (шаг 3 методички).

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
