# План поставки «Поставка Веб-приложения»

Сгенерирован из состояния проекта скриптом `tools/topic3/generate_delivery_plan.js`.
Аналог Azure **Delivery Plans** (Boards → Plans).

![План поставки](img/delivery-plan-after.svg)

## Параметры плана

| Параметр | Значение |
| --- | --- |
| Проект | Unlimited Parts |
| Уровень элементов | PBI (элементы беклога, не Feature) |
| Критерий фильтра | `state <> Done` |
| Маркер | «Команда в отпуске» (purple) |

## Команды и итерации

| Команда | Итерации | Период |
| --- | --- | --- |
| PUL-Web | Sprint 2, Sprint 3, Sprint 4 | 2026-11-09 — 2026-12-20 |
| External integrations | Iteration 50, Iteration 51 | 2026-12-08 — 2027-01-15 |

## Элементы в плане (после фильтра `state <> Done`)

| # | Элемент | Команда | Итерация | Состояние |
| --- | --- | --- | --- | --- |
| [#2](https://github.com/6MeLex9/unlimited-parts/issues/2) | Осваиваем дашборды | PUL-Web | Sprint 2 | Active |
| [#3](https://github.com/6MeLex9/unlimited-parts/issues/3) | Как клиент, я хочу просмотреть новые учебники | PUL-Web | Sprint 2 | Active |
| [#4](https://github.com/6MeLex9/unlimited-parts/issues/4) | Как клиент, я хочу видеть новинки на главной странице | PUL-Web | Sprint 2 | Active |
| [#5](https://github.com/6MeLex9/unlimited-parts/issues/5) | Как клиент, я хочу добавить товар в корзину | PUL-Web | Sprint 2 | Active |
| [#6](https://github.com/6MeLex9/unlimited-parts/issues/6) | Карточка товара не отображает скидку | PUL-Web | Sprint 2 | Active |
| [#7](https://github.com/6MeLex9/unlimited-parts/issues/7) | Оформление заказа | PUL-Web | Sprint 3 | Active |
| [#8](https://github.com/6MeLex9/unlimited-parts/issues/8) | Как клиент, я хочу оформить заказ | PUL-Web | Sprint 3 | Active |
| [#9](https://github.com/6MeLex9/unlimited-parts/issues/9) | Как клиент, я хочу оплатить заказ картой | PUL-Web | Sprint 3 | Active |
| [#10](https://github.com/6MeLex9/unlimited-parts/issues/10) | Как клиент, я хочу отслеживать статус заказа | PUL-Web | Sprint 3 | Active |
| [#15](https://github.com/6MeLex9/unlimited-parts/issues/15) | Добавить страницу для самых последних учебников | PUL-Web | Sprint 2 | Active |
| [#16](https://github.com/6MeLex9/unlimited-parts/issues/16) | Оптимизация запроса к данным для последних учебников | PUL-Web | Sprint 2 | Active |
| [#17](https://github.com/6MeLex9/unlimited-parts/issues/17) | Как клиент, я хочу видеть недавно просмотренные учебники | PUL-Web | Sprint 2 | Active |
| [#19](https://github.com/6MeLex9/unlimited-parts/issues/19) | Интеграция с метеорологической службой | External integrations | Iteration 51 | Active |
| [#20](https://github.com/6MeLex9/unlimited-parts/issues/20) | Интеграция с корпоративными данными доставок | External integrations | Iteration 50 | Active |
| [#21](https://github.com/6MeLex9/unlimited-parts/issues/21) | Отслеживание посылок | PUL-Web | Sprint 4 | Active |

## Отфильтровано по критерию

Эти элементы не показаны, потому что их состояние = `Done`:

- #18 Как клиент, я хочу запросить новые материалы
- #14 Как администратор, я хочу управлять категориями каталога
- #13 Как администратор, я хочу скрыть снятый с продажи товар
- #12 Как администратор, я хочу добавить товар в каталог
- #11 Администрирование каталога

## Зависимости

- PBI «Отслеживание посылок» в Sprint 2 (PUL-Web) → PBI «Интеграция с корпоративными данными доставок» в Iteration 51 (External integrations)

## Ожидаемый результат (Задача 4)

После перетаскивания: интеграция с данными доставок → Iteration 50, интеграция с погодой → Iteration 51, отслеживание посылок → Sprint 4
