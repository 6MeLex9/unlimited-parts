# Тема 4.1 — пошаговое соответствие Azure CI/CD → GitHub Actions

Отчёт: [`topic4.1-report.md`](topic4.1-report.md).

## Задача 1: конвейер сборки (CI)

| Шаг методички | Реализация |
| --- | --- |
| Создать pipeline сборки | job `build-and-test` |
| Выбрать репозиторий и ветку | `main` |
| Установить зависимости | `npm ci` / `npm install` |
| Сгенерировать и проверить данные | `npm run data:generate`, `npm test` |
| Опубликовать артефакт | `actions/upload-artifact` → `unlimited-parts-drop` |

## Задача 2: непрерывная интеграция

| Шаг | Реализация |
| --- | --- |
| Включить CI | `on: push: branches: [main]` |
| Проверка на pull request | `on: pull_request: branches: [main]` |
| Ручной запуск | `on: workflow_dispatch` |

## Задача 3: деплой в Azure

| Шаг | Реализация |
| --- | --- |
| Release pipeline | job `deploy-to-azure` |
| Service connection | секрет `AZURE_CREDENTIALS` |
| Целевое приложение | секрет `AZURE_WEBAPP_NAME` |
| Деплой | `azure/webapps-deploy@v3` |
| Проверка | шаг `Smoke test` (curl → HTTP 200) |

## Проверка

```powershell
# локально
npm install
npm run build
npm test
```

На GitHub: Actions → **Azure Services CI** → job `build-and-test` — success.

## Ссылки

- https://github.com/6MeLex9/unlimited-parts/actions
- `.github/workflows/ci-azure-services.yml`
