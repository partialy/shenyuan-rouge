import { Character } from '../types';

export const CHARACTERS: Character[] = [
  {
    id: 'knight',
    name: '亚瑟',
    title: '圣殿骑士',
    description: '身披重甲的皇家骑士，高生命与防御力，善于近身冲锋厮杀。',
    avatarColor: '#3b82f6',
    spriteType: 'knight',
    startingWeaponId: 'bible',
    unlocked: true,
    unlockCost: 0,
    baseStats: {
      maxHp: 100,
      moveSpeed: 180,
      damageMult: 1.0,
      cooldownMult: 1.0,
      magnetRange: 100,
      armor: 0,
      regen: 0,
      flatAttack: 5
    },
    ultimate: {
      name: '天罡剑阵',
      description: '召唤旋风剑阵环绕自身狂暴切割全屏敌方，持续 3.5 秒并处于无敌状态！',
      cooldown: 25000,
      duration: 3500,
      icon: '⚔️'
    }
  },
  {
    id: 'wizard',
    name: '埃琳娜',
    title: '烈焰大魔导师',
    description: '掌控毁灭性元素烈焰的法师，爆发极高，所到之处化为焦土。',
    avatarColor: '#ef4444',
    spriteType: 'wizard',
    startingWeaponId: 'aura',
    unlocked: true,
    unlockCost: 0,
    baseStats: {
      maxHp: 100,
      moveSpeed: 180,
      damageMult: 1.0,
      cooldownMult: 1.0,
      magnetRange: 100,
      armor: 0,
      regen: 0,
      flatAttack: 5
    },
    ultimate: {
      name: '陨石天降',
      description: '向战场轰下 10 颗巨型灭世流星，引发全屏毁灭级巨浪爆裂击退敌人！',
      cooldown: 28000,
      duration: 2000,
      icon: '☄️'
    }
  },
  {
    id: 'ninja',
    name: '隼',
    title: '暗影流光斩',
    description: '极速敏捷的暗夜刺客，拥有极高的移动速度与强力连击能力。',
    avatarColor: '#10b981',
    spriteType: 'ninja',
    startingWeaponId: 'boomerang',
    unlocked: false,
    unlockCost: 500,
    baseStats: {
      maxHp: 100,
      moveSpeed: 180,
      damageMult: 1.0,
      cooldownMult: 1.0,
      magnetRange: 100,
      armor: 0,
      regen: 0,
      flatAttack: 5
    },
    ultimate: {
      name: '万剑归宗',
      description: '化为无视碰撞的暗影光束在全场间急速穿梭斩杀，对敌人造成毁灭爆击！',
      cooldown: 22000,
      duration: 2500,
      icon: '🗡️'
    }
  },
  {
    id: 'paladin',
    name: '塞拉菲娜',
    title: '圣光领主',
    description: '受到天堂祝福的圣光信徒，拥有极高自愈力与超大捡拾磁场。',
    avatarColor: '#f59e0b',
    spriteType: 'paladin',
    startingWeaponId: 'orb',
    unlocked: false,
    unlockCost: 1200,
    baseStats: {
      maxHp: 100,
      moveSpeed: 180,
      damageMult: 1.0,
      cooldownMult: 1.0,
      magnetRange: 100,
      armor: 0,
      regen: 0,
      flatAttack: 5
    },
    ultimate: {
      name: '圣光守护神',
      description: '瞬间将生命值回满，并爆发无敌神圣光环将全屏敌人冻结并化为金币！',
      cooldown: 30000,
      duration: 4000,
      icon: '✨'
    }
  },
  {
    id: 'necro',
    name: '莉莉丝',
    title: '深渊死灵女皇',
    description: '掌控暗黑法术的收割者，技能冷却极短，收割无尽怪潮。',
    avatarColor: '#a855f7',
    spriteType: 'necro',
    startingWeaponId: 'beam',
    unlocked: false,
    unlockCost: 2500,
    baseStats: {
      maxHp: 100,
      moveSpeed: 180,
      damageMult: 1.0,
      cooldownMult: 1.0,
      magnetRange: 100,
      armor: 0,
      regen: 0,
      flatAttack: 5
    },
    ultimate: {
      name: '灵魂风暴收割',
      description: '在战场中央制造持续吸卷全屏怪物的黑洞旋风，疯狂绞杀一切怪物！',
      cooldown: 26000,
      duration: 4500,
      icon: '🔮'
    }
  }
];
