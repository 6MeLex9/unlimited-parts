# Тема 4.0 — пошаговое соответствие Azure Pipelines → GitHub Actions

Отчёт: [`topic4-report.md`](topic4-report.md).

## Задача 1: создание базового конвейера

| Шаг методички | Реализация |
| --- | --- |
| 1–3. Pipelines → New pipeline | файл `.github/workflows/ci.yml` |
| 4. Классический редактор | в GitHub только YAML — конвейер описан в YAML |
| 5. Исходный репозиторий, основная ветка | `main` |
| 6. Шаблон ASP.NET | заменён шагами Node.js: генерация → валидация → панель |
| 7. Сборка, тесты, публикация | шаги `Generate test data`, `Validate test data`, `Build monitoring dashboard` |
| 8. Variables | `env: CI: true` |
| 9. Triggers → Enable continuous integration | `on: push: branches: [main]` |
| 10. Options | не требуются |
| 11–12. Retention | артефакты хранятся 90 дней (по умолчанию) |
| 13. History | вкладка **Actions** → история запусков |
| 14–15. Save & Queue | конвейер запущен, сборка `#50707066462` |

## Задача 2: отслеживание и проверка сборки

| Шаг | Реализация |
| --- | --- |
| 1–3. Очередь и журнал | Actions → запуск → шаги |
| 4. Успешное завершение | `conclusion=success` |
| 5. Сводное представление | шаг **Publish summary** → `$GITHUB_STEP_SUMMARY` |
| 6. Тесты | шаг **Validate test data** |

## Задача 3: вызов сборки непрерывной интеграции

| Шаг | Реализация |
| --- | --- |
| 1–2. Repos → Files → `Index.cshtml` | любой файл репозитория, например `data/Product.json` |
| 3–5. Изменить и закоммитить | коммит в `main` |
| 6–7. Сборка запускается автоматически | триггер `push` |
| 8. Сборка успешна | `conclusion=success` |

## Как проверить

```powershell
# локально
node tools/generate_seed_data.js
node tools/validate_data.js
node tools/lab22/generate_dashboard.js
./scripts/check_wip.ps1

# на GitHub
# Actions → Unlimited Parts CI → последний запуск
```

## Ссылки

- Конвейер: https://github.com/6MeLex9/unlimited-parts/actions
- Файл: `.github/workflows/ci.yml`
