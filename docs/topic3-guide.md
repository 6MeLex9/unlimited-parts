# Тема 3 — пошаговое соответствие Azure Delivery Plans → GitHub Roadmap

Отчёт: [`topic3-report.md`](topic3-report.md).

**Главное:** план поставки — это **интерактивный вид Roadmap** в разделе
Projects, а не картинка.

Открыть: https://github.com/users/6MeLex9/projects/2/views/3

## Задача 1: установка расширения

| Шаг методички | Реализация |
| --- | --- |
| 1. Перейти к проекту | https://github.com/6MeLex9/unlimited-parts |
| 2–4. Marketplace → найти delivery plans | не требуется — Roadmap встроен |
| 5–8. Get it free → Install → Proceed to organization | не требуется |

## Задача 2: создание плана доставки

| Шаг | Реализация | Где смотреть |
| --- | --- | --- |
| 1–2. Boards → Plans → новый план | вид **«План поставки»** (`ROADMAP_LAYOUT`) | вкладка в проекте |
| 3. Название, элементы беклога | «План поставки», PBI/задачи/дефекты | вид |
| 4. Маркер «Сегодня» | красная линия | вид Roadmap |
| 5–7. Field Criteria → state <> Done | фильтр `-status:done` | поле Filter вида |
| 8–9. Маркер «Команда в отпуске» | дата окончания Sprint 3 | Milestones |
| 11–12. Масштаб | ползунок масштаба | вид Roadmap |

## Задача 3: внешняя команда

| Шаг | Реализация |
| --- | --- |
| 1–3. Команда «External integrations» | метка `area: External integrations` |
| 4–5. Спринты 2/3/4 | итерации в поле `Iteration` |
| 6–7. Итерация 50 | `Iteration 50`: 2026-12-08, 18 дн |
| 8. Итерация 51 | `Iteration 51`: 2026-12-28, 19 дн |
| 9–12. Использование итераций | #19 → Iteration 50, #20 → Iteration 51 |

## Задача 4: принятие решений о доставке

| Шаг | Реализация |
| --- | --- |
| 1–4. Добавить External integrations в план | элементы с меткой области |
| 5. Показать Итерации 50 и 51 | обе итерации в календаре |
| 6–7. «Интеграция с метеослужбой» | Issue **#19** → Iteration 50 |
| 8. «Интеграция с данными доставок» | Issue **#20** → Iteration 51 |
| 9. Видна зависимость | блок «Зависимости» в #21 |
| 10. Перетащить доставки → 50, погода → 51 | **в Roadmap мышью** |
| 11. «Отслеживание посылок» → Sprint 4 | Issue **#21** → Sprint 4 |
| 12–14. Пересмотр | Roadmap: масштаб, карточки, группировка |

## Демонстрация интерактивности

1. Откройте https://github.com/users/6MeLex9/projects/2/views/3
2. Увидите две группы: **PUL-Web** и **External integrations**.
3. Перетащите карточку **#20** из Iteration 51 в Iteration 50 — план
   перестроится, Issue обновится автоматически.
4. В поле Filter введите `-status:done` — завершённые элементы скрываются.
5. Ползунком масштаба переключите недели ↔ месяцы.
6. Клик по карточке открывает Issue с зависимостями.

## Ссылки

- Проект: https://github.com/users/6MeLex9/projects/2
- План поставки: https://github.com/users/6MeLex9/projects/2/views/3
- Issues: [#19](https://github.com/6MeLex9/unlimited-parts/issues/19) ·
  [#20](https://github.com/6MeLex9/unlimited-parts/issues/20) ·
  [#21](https://github.com/6MeLex9/unlimited-parts/issues/21)
