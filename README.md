# Bobo Clicker

Кликер в стиле Hamster Kombat, но со кроликом Бобо.
Стек: Vite + React 18, Tailwind CSS 3, DaisyUI 4, react-icons, react-router-dom 6.30.

## Запуск
```bash
npm install
npm run dev
```
Открыть http://localhost:5173

## Структура
- `src/router.jsx` — роутер (createBrowserRouter, v6.30)
- `src/context/GameContext.jsx` — вся логика игры (клик, энергия, тик, покупка, сохранение)
- `src/data/upgrades.js` — апгрейды, уровни, формулы
- `src/pages/` — Home, Upgrades, Stats, NotFound
- `src/components/` — Navbar, MascotButton, EnergyBar, UpgradeCard
