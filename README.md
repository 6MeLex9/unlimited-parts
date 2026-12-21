

## Лабораторные работы

| ЛР | Тема | Отчёт |
| --- | --- | --- |
| **2.0** | Подготовка тестовых данных (Demo Generator) | [`docs/report.md`](docs/report.md) |
| **2.1** | Планирование: команда, области, итерации, рабочие элементы, спринт и ёмкость (Задачи 1–3) | [`отчёт`](docs/lab2.1-report.md) · [`пошагово`](docs/lab2.1-guide.md) |
| **2.2** | Канбан-доска, панели мониторинга, процесс (Задачи 4–6) | [`отчёт`](docs/lab2.2-report.md) · [`пошагово`](docs/lab2.2-guide.md) · [`канбан`](docs/lab2.2-kanban.md) · [`панель`](docs/lab2.2-dashboard.md) · [`запросы`](docs/lab2.2-queries.md) · [`процесс`](docs/lab2.2-process.md) |
| **3** | Управление календарём и графиками поставок (Delivery Plans) | [`отчёт`](docs/topic3-report.md) · [`пошагово`](docs/topic3-guide.md) |
| **4.0** | Настройка обработчика для сборочной линии (Azure Pipelines → GitHub Actions) | [`отчёт`](docs/topic4-report.md) · [`пошагово`](docs/topic4-guide.md) |
| **4.1** | Непрерывная интеграция со службами Azure (CI/CD) | [`отчёт`](docs/topic4.1-report.md) · [`пошагово`](docs/topic4.1-guide.md) |


## Рабочая область планирования

| Что | Где |
| --- | --- |
| Доска | Tab **Projects** → [`Unlimited Parts Board`](https://github.com/users/6MeLex9/projects/2) |
| Спринты | **Milestones**: `Sprint 1`, `Sprint 2`, `Sprint 3` |
| Область (аналог Area Path) | Label `area: PUL-Web` |
| Типы рабочих элементов | Labels `type: epic`, `type: feature`, `type: pbi`, `type: task`, `type: bug` |
| Теги доски | Labels `данные` (жёлтый), `ux` (синий) |
| Иерархия | **Sub-issues** эпик → feature → PBI → task |
| Поля доски | `Board Column`, `Swimlane`, `Activity`, `Remaining Work`, `Story Points`, `PUL Ticket ID`, `Iteration` |
| **План поставки** (тема 3) | Projects → вид [`«План поставки»`](https://github.com/users/6MeLex9/projects/2/views/3) — интерактивный Roadmap |

Колонки доски: `New → Approved → Committed → Approved QA (WIP = 1) → Done`.

## Конвейеры (тема 4)

| Конвейер | Файл | Что делает |
| --- | --- | --- |
| **Unlimited Parts CI** | `.github/workflows/ci.yml` | генерация данных → валидация → панель → WIP → артефакты |
| **Azure Services CI** | `.github/workflows/ci-azure-services.yml` | сборка, тесты, упаковка → (опционально) деплой в Azure Web App |

Запуски: https://github.com/6MeLex9/unlimited-parts/actions
