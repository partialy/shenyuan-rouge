import { PassiveSkill } from '../types';

export const PASSIVES: Record<string, PassiveSkill> = {
  maxHp: {
    id: 'maxHp',
    name: '生命巨像',
    icon: '❤️',
    description: '提升玩家最大生命值上限 +20%',
    maxLevel: 5,
    statKey: 'maxHp',
    bonusPerLevel: 0.20
  },
  damageMult: {
    id: 'damageMult',
    name: '力量药水',
    icon: '⚔️',
    description: '提升所有武器伤害 +15%',
    maxLevel: 5,
    statKey: 'damageMult',
    bonusPerLevel: 0.15
  },
  cooldownMult: {
    id: 'cooldownMult',
    name: '疾风沙漏',
    icon: '⏳',
    description: '缩短所有技能与攻击冷却 -10%',
    maxLevel: 5,
    statKey: 'cooldownMult',
    bonusPerLevel: 0.10
  },
  moveSpeed: {
    id: 'moveSpeed',
    name: '神行轻靴',
    icon: '👟',
    description: '提升玩家移动速度 +12%',
    maxLevel: 5,
    statKey: 'moveSpeed',
    bonusPerLevel: 0.12
  },
  magnetRange: {
    id: 'magnetRange',
    name: '吸铁石指环',
    icon: '🧲',
    description: '扩大掉落经验与金币吸收半径 +35%',
    maxLevel: 5,
    statKey: 'magnetRange',
    bonusPerLevel: 0.35
  },
  goldMult: {
    id: 'goldMult',
    name: '贪婪金币',
    icon: '💰',
    description: '局内获取金币数量提升 +25%',
    maxLevel: 5,
    statKey: 'goldMult',
    bonusPerLevel: 0.25
  },
  armor: {
    id: 'armor',
    name: '重型铠甲',
    icon: '🛡️',
    description: '减少每次受到的伤害 2 点',
    maxLevel: 5,
    statKey: 'armor',
    bonusPerLevel: 2
  },
  regen: {
    id: 'regen',
    name: '再生血瓶',
    icon: '🧪',
    description: '每秒自动回复 1.5 点生命值',
    maxLevel: 5,
    statKey: 'regen',
    bonusPerLevel: 1.5
  }
};
