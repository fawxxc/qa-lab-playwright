# QA Lab — Playwright, API & Load Testing

Навчальний проєкт автоматизованого тестування вебінтерфейсу, локального API й навантаження.

**Стек:** JavaScript · Node.js · Playwright · Swagger UI · Artillery · GitHub Actions

## Сценарії

- UI-тести навчального сайту AcademyBugs.
- API-тест CRUD ресурсу Pet із перевіркою даних у Swagger UI.
- Навантажувальні сценарії Artillery проти локального сервера.
- Дошка завдань і підготовлений workflow CI.

**Підтвердження:** [успішний запуск GitHub Actions](https://github.com/fawxxc/qa-lab-playwright/actions/runs/51836916683).

[UI tests](tests/academybugs.spec.js) · [API tests](tests/api_pet.spec.js) · [Load test](load-test.yml) · [CI workflow](.github/workflows/playwright.yml)

Нижче — команди запуску та обмеження середовища.

<details>
<summary>Детальний навчальний звіт та матеріали</summary>

# Практичні роботи 13–20 • ІПЗ-4.01
Варіант 14. Самостійний навчальний проєкт. UI, API та навантажувальні тести.

## Підготовка
Потрібні Node.js, npm та Google Chrome. Виконувати команди з цієї папки. Встановити залежності командою `npm ci --ignore-scripts`. Тести інтерфейсу відкривають навчальний сайт AcademyBugs, тому потрібен інтернет. Для локального API, Swagger UI й Artillery після встановлення залежностей мережевий доступ не потрібен.

## Перевірки
1. Відкрити board.html. Картка розгортається за назвою, стан змінюється через список і зберігається у браузері.
2. Для кросбраузерного запуску встановити рушії через `npx playwright install firefox webkit`, далі `npx playwright test --config ui.config.js`. Середовище безперервної інтеграції використовує окремий Chromium для API. Команда `npm test` запускає Playwright. Звіт доступний через `npx playwright show-report`. Команда `npm run api` виконує лише локальний тест API.
3. `npm run checks` відкриває Swagger UI у Chrome, проходить сценарії та записує swagger-results.json. Для ручного перегляду окремо запустити `npm start` та відкрити http://127.0.0.1:43114/ . Зупинити сервер через Ctrl+C перед наступним запуском.
4. `npm run measure` запускає власний сервер на 127.0.0.1 та два сценарії Artillery. Файли warm.json і stress.json містять метрики. Дані існують лише у пам’яті процесу.
5. Робочий процес .github/workflows/playwright.yml підготовлено для GitHub Actions. Усі зафіксовані результати отримано локально.

## Відтворення
Виконувати команди послідовно. Сценарій перевірки через Swagger UI використовує порт 43115, окремий сервер та автотест — 43114. Порти 43114 і 43115 мають бути вільні.  Показники локальної швидкодії залежать від середовища.

</details>

---
[Усі проєкти / Developer Portfolio](https://github.com/fawxxc/l5-6/blob/main/PORTFOLIO.md)
