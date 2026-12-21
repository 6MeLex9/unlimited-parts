# Отчёт: Тема 4.1 — Включение непрерывной интеграции со службами Azure

> Исходная методичка — **Azure Pipelines** с деплоем в **Azure Web App**
> (CI/CD). По разрешению преподавателя работа выполнена в **GitHub**:
> сборка и тесты — GitHub Actions, деплой — опциональный шаг с секретами Azure.

## Где смотреть результат

| Объект | Ссылка |
| --- | --- |
| Конвейер CI/CD | [`.github/workflows/ci-azure-services.yml`](../.github/workflows/ci-azure-services.yml) |
| Запуски | https://github.com/6MeLex9/unlimited-parts/actions |
| Описание | [topic4.1-guide.md](topic4.1-guide.md) |

## Соответствие Azure → GitHub

| Azure Pipelines | GitHub Actions | Реализация |
| --- | --- | --- |
| Build pipeline (CI) | job `build-and-test` | сборка, тесты, упаковка |
| Release pipeline (CD) | job `deploy-to-azure` | деплой в Azure Web App |
| Service connection (Azure) | `secrets.AZURE_CREDENTIALS` | сервисный принципал |
| Azure Web App | `azure/webapps-deploy@v3` | деплой `unlimited-parts.zip` |
| Environment | GitHub **Environments** (`test`) | ручное подтверждение |
| Artifacts | `actions/upload-artifact` | `unlimited-parts-drop` |

## Задачи методички

| Задача | Что сделано |
| --- | --- |
| 1. Создать конвейер сборки | job `build-and-test`: checkout → Node → npm → генерация → тесты → zip → artifact |
| 2. Настроить CI-триггер | `on: push` (main), `pull_request`, `workflow_dispatch` |
| 3. Добавить деплой | job `deploy-to-azure` с `azure/login@v2` и `azure/webapps-deploy@v3` |
| 4. Проверить прохождение | сборка и тесты — **success**; деплой пропускается без секретов Azure |

## Фактический результат

```
#50707346506  Azure Services CI
  job build-and-test          conclusion=success
    ✓ Set up job
    ✓ Checkout
    ✓ Setup Node.js
    ✓ Install dependencies
    ✓ Generate test data
    ✓ Run tests
    ✓ Package application artifact
    ✓ Upload artifact for deployment
  job deploy-to-azure         conclusion=skipped  (нет секретов Azure)
```

> Сборка, тесты и упаковка артефакта проходят успешно. Деплой в Azure
> настроен, но не выполняется, потому что в репозитории нет секретов
> `AZURE_CREDENTIALS` и `AZURE_WEBAPP_NAME` — это ожидаемо, Azure недоступен.

## Чтобы включить реальный деплой

1. Создать Azure Web App и сервисный принципал.
2. Добавить в GitHub → Settings → Secrets → Actions:
   - `AZURE_CREDENTIALS` — JSON сервисного принципала;
   - `AZURE_WEBAPP_NAME` — имя веб-приложения.
3. Запустить workflow — job `deploy-to-azure` выполнится.

## Ограничения

- Azure недоступен по условиям задания — деплой не проверен вживую.
- Аналог «Service connection» — секреты репозитория.
