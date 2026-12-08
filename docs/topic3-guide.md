# Тема 3 — пошаговое соответствие Azure Delivery Plans → GitHub

Отчёт: [`topic3-report.md`](topic3-report.md).

## Задача 1: установка расширения

| Шаг методички | Реализация |
| --- | --- |
| 1. Перейти к проекту в Azure DevOps | репозиторий `6MeLex9/unlimited-parts` |
| 2. Marketplace → Browse marketplace | — (аналога нет) |
| 3. Найти расширение «delivery plans» | функция реализована генератором |
| 4–8. Get it free → Install → Proceed to organization | не требуется |

## Задача 2: создание плана доставки

| Шаг | Реализация | Проверка |
| --- | --- | --- |
| 1–2. Boards → Plans → новый план | `data/demo-generator/delivery-plan.json` | файл в репозитории |
| 3. Название «Поставка Веб-приложения», элементы беклога | `plan.name`, `workItemLevel: "PBI"` | `delivery-plan.json` |
| 4. Маркер «Сегодня» в середине спринта 3 | красная линия | `docs/img/delivery-plan.svg` |
| 5–6. Кнопка настройки плана → Field Criteria → Добавить | `fieldCriteria` | `delivery-plan.json` |
| 7. Критерий: state <> Done | фильтр в генераторе | 5 элементов скрыто |
| 8–9. Маркеры → добавить → «Команда в отпуске», пурпурный | `markers` | пурпурный треугольник |
| 10. Закрытые истории исчезли, маркер виден | см. таблицу «Отфильтровано» | `topic3-delivery-plan.md` |
| 11–12. Ползунок масштаба | `monthWindow`, `scaleDefault` | `delivery-plan.json` |

## Задача 3: внешняя команда

| Шаг | Реализация |
| --- | --- |
| 1. Настройки проекта → «Команды» | метка `area: External integrations` |
| 2. «Новая команда» | метка создана |
| 3. Имя «External integrations» | `teams[].name` |
| 4–5. Даты спринтов 2/3/4 | Milestones Sprint 2/3/**4** |
| 6. Новый дочерний элемент итерации | Milestone Iteration 50 |
| 7. «Итерация 50»: старт сегодня, конец — третья пятница | due_on = третья пятница |
| 8. «Итерация 51»: следующий понедельник → третья пятница | due_on |
| 9–12. Команда использует итерации 50/51 | `teams[].iterations` |

## Задача 4: принятие решений о доставке

| Шаг | Реализация |
| --- | --- |
| 1–2. Boards → Plans → настройки | `delivery-plan.json` |
| 3–4. Вкладка «Команды» → добавить External integrations | `teams[]` |
| 5. Масштаб: Итерации 50 и 51 | окно календаря |
| 6–7. New item → «Интеграция с метеорологической службой» | Issue **#19** |
| 8. «Интеграция с данными доставок» → Итерация 51 | Issue **#20** |
| 9. Видна зависимость | блок «Зависимости» в #21 |
| 10. Перетаскивание: доставки → 50, погода → 51 | `topic3-board-state-after.json` |
| 11. «Отслеживание посылок» → Sprint 4 | Issue **#21** |
| 12–14. Пересмотр, `t`, свёртывание | [план после](topic3-delivery-plan-after.md) |

## Ссылки

- Issues: [#19](https://github.com/6MeLex9/unlimited-parts/issues/19) ·
  [#20](https://github.com/6MeLex9/unlimited-parts/issues/20) ·
  [#21](https://github.com/6MeLex9/unlimited-parts/issues/21)
- Milestones: https://github.com/6MeLex9/unlimited-parts/milestones
- План: [до](topic3-delivery-plan.md) · [после](topic3-delivery-plan-after.md)

## Воспроизводимость

```powershell
node tools/topic3/generate_delivery_plan.js
$env:T3_STATE="topic3-board-state-after.json"; $env:T3_SUFFIX="-after"
node tools/topic3/generate_delivery_plan.js
```
