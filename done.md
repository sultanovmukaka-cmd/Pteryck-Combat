# Выполненные задачи: Petryck Combat

## Этап 1: Подготовка проекта и зависимости
- Создан поэтапный план в `task.md` и журнал в `done.md`.
- Установлены npm-зависимости (`npm.cmd install`).
- Обновлены `index.html` (`Petryck Combat`), `package.json` (`petryck-combat`), `tailwind.config.js` и `src/index.css` под тёмную палитру в стиле Hamster Kombat.

## Этап 2: Визуальный стиль и маскот
- Сгенерирован арт маскота Петрика (кролик в деловом костюме, жующий капусту) и сохранён в `public/petryck.jpg`.
- Настроено сине-фиолетовое радиальное свечение и анимация нажатия/всплывающих цифр `+N`.

## Этап 3: Игровая логика и экономика
- В `src/data/upgrades.js` и `src/context/GameContext.jsx` реализованы:
  - баланс монет, счётчик тапов, ранги (`LEVELS`), автосохранение в `localStorage`;
  - `TAP_TIERS` для прокачки `Earn per tap`;
  - `PROFIT_CARDS` для пассивного дохода `Profit per hour`;
  - энергия (`6500 / 6500`), регенерация и `Boost` (`Full Energy` с кулдауном 60с и `Energy Limit`);
  - задания (`EARN_TASKS`) и приглашение друзей.

## Этап 4: Интерфейс по референсу Hamster Kombat
- Главный экран `src/pages/Home.jsx` с заголовком `Petryck Combat`, 3 верхними карточками (`Earn per tap`, `Coins to level up`, `Profit per hour`), крупным балансом, маскотом `MascotButton` и строкой `Energy / Boost`.
- Модальные окна в `src/components/Modals.jsx`: `ProfitPerHourModal`, `EarnPerTapModal`, `BoostModal`.
- Нижняя навигация `src/components/Navbar.jsx` и вкладки: `Exchange` (`Home.jsx`), `Mine` (`Mine.jsx`), `Friends` (`Friends.jsx`), `Earn` (`Earn.jsx`), `Airdrop` (`Airdrop.jsx`).

## Этап 5: Проверка
- Production-сборка `npm.cmd run build` прошла успешно без ошибок.
