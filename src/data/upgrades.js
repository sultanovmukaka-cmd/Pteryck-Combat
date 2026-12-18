export const LEVELS = [
  { name: 'Новичок', from: 0 },
  { name: 'Грызун капусты', from: 500 },
  { name: 'Хрустящий барон', from: 2500 },
  { name: 'Крипто-кролик', from: 10000 },
  { name: 'Магистр Бобо', from: 50000 },
  { name: 'Легенда грядки', from: 250000 },
]

export const UPGRADES = [
  {
    id: 'tap',
    name: 'Сила лапки',
    desc: '+1 монета за клик',
    baseCost: 25,
    costMult: 1.6,
    type: 'tap',
    power: 1,
  },
  {
    id: 'passive',
    name: 'Капустная грядка',
    desc: '+2 монеты в секунду',
    baseCost: 50,
    costMult: 1.65,
    type: 'passive',
    power: 2,
  },
  {
    id: 'energy',
    name: 'Запас морковки',
    desc: '+50 к макс. энергии',
    baseCost: 75,
    costMult: 1.7,
    type: 'energy',
    power: 50,
  },
  {
    id: 'regen',
    name: 'Быстрый хруст',
    desc: '+1 восстановление энергии/с',
    baseCost: 120,
    costMult: 1.75,
    type: 'regen',
    power: 1,
  },
]

export function getCost(upgrade, level) {
  return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMult, level))
}

export function computeStats(levels = {}, total = 0) {
  const tapPower = 1 + (levels.tap || 0) * 1
  const passive = (levels.passive || 0) * 2
  const maxEnergy = 100 + (levels.energy || 0) * 50
  const regen = 1 + (levels.regen || 0) * 1

  let levelIndex = 0
  for (let i = 0; i < LEVELS.length; i++) {
    if (total >= LEVELS[i].from) levelIndex = i
  }

  return {
    tapPower,
    passive,
    maxEnergy,
    regen,
    level: LEVELS[levelIndex],
    nextLevel: LEVELS[levelIndex + 1] || null,
  }
}

export function formatNumber(n) {
  return Math.floor(n).toLocaleString('en-US')
}
