import { MetaUpgrade } from '../types';

export const META_UPGRADES: MetaUpgrade[] = [
  {
    id: 'meta_maxHp',
    name: '生命强化',
    icon: '❤️',
    description: '永久提升出场基础最大生命值 (+2 HP / 级)',
    maxLevel: 5,
    baseCost: 100,
    costMultiplier: 1.5,
    statKey: 'maxHp',
    bonusPerLevel: 2
  },
  {
    id: 'meta_damageMult',
    name: '攻击强化',
    icon: '⚔️',
    description: '永久提升全武器伤害输出 (+2% / 级)',
    maxLevel: 5,
    baseCost: 150,
    costMultiplier: 1.6,
    statKey: 'damageMult',
    bonusPerLevel: 0.02
  },
  {
    id: 'meta_cooldownMult',
    name: '极速敏捷',
    icon: '⏳',
    description: '永久缩短全武器技能攻击间隔 (-1.5% / 级)',
    maxLevel: 5,
    baseCost: 150,
    costMultiplier: 1.6,
    statKey: 'cooldownMult',
    bonusPerLevel: 0.015
  },
  {
    id: 'meta_moveSpeed',
    name: '移速强化',
    icon: '👟',
    description: '永久提升角色移动速度 (+2% / 级)',
    maxLevel: 5,
    baseCost: 120,
    costMultiplier: 1.5,
    statKey: 'moveSpeed',
    bonusPerLevel: 0.02
  },
  {
    id: 'meta_magnetRange',
    name: '磁铁强化',
    icon: '🧲',
    description: '永久扩大宝石与金币拾取吸引半径 (+6% / 级)',
    maxLevel: 5,
    baseCost: 100,
    costMultiplier: 1.4,
    statKey: 'magnetRange',
    bonusPerLevel: 0.06
  },
  {
    id: 'meta_goldMult',
    name: '贪婪金矿',
    icon: '💰',
    description: '局内获取金币数量永久加成 (+4% / 级)',
    maxLevel: 5,
    baseCost: 120,
    costMultiplier: 1.5,
    statKey: 'goldMult',
    bonusPerLevel: 0.04
  },
  {
    id: 'meta_armor',
    name: '御甲防具',
    icon: '🛡️',
    description: '永久减少受到的伤害 (+0.2 点减伤 / 级)',
    maxLevel: 5,
    baseCost: 160,
    costMultiplier: 1.7,
    statKey: 'armor',
    bonusPerLevel: 0.2
  },
  {
    id: 'meta_revives',
    name: '复活十字架',
    icon: '☦️',
    description: '阵亡时可原地满血复活 1 次（上限 1 次）',
    maxLevel: 1,
    baseCost: 1200,
    costMultiplier: 1.0,
    statKey: 'revives',
    bonusPerLevel: 1
  }
];
