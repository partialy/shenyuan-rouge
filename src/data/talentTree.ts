import { TalentPath, TalentNode } from '../types';

export const MAX_TALENT_POINTS = 20;

export const TALENT_PATHS: TalentPath[] = [
  // 1. 生存路线 (Survival)
  {
    id: 'survival',
    name: '生存',
    themeColor: '#10b981', // Emerald / Green
    icon: '💚',
    description: '强化生命体魄与自然治愈！大幅度提升最大生命上限与每秒生命再生。',
    nodes: [
      {
        id: 'survival_1',
        pathId: 'survival',
        tier: 1,
        name: '生存Ⅰ',
        icon: '🌱',
        maxLevel: 2,
        requiresId: null,
        levels: [
          {
            level: 1,
            cost: 1,
            description: '最大生命值 +4 点',
            stats: { maxHp: 4 }
          },
          {
            level: 2,
            cost: 1,
            description: '最大生命值 +8 点',
            stats: { maxHp: 8 }
          }
        ]
      },
      {
        id: 'survival_2',
        pathId: 'survival',
        tier: 2,
        name: '生存Ⅱ',
        icon: '🌿',
        maxLevel: 2,
        requiresId: 'survival_1',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '最大生命值 +6 点',
            stats: { maxHp: 6 }
          },
          {
            level: 2,
            cost: 1,
            description: '最大生命值 +10 点',
            stats: { maxHp: 10 }
          }
        ]
      },
      {
        id: 'survival_3',
        pathId: 'survival',
        tier: 3,
        name: '生存Ⅲ',
        icon: '🌳',
        maxLevel: 3,
        requiresId: 'survival_2',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '最大生命值 +8 点',
            stats: { maxHp: 8 }
          },
          {
            level: 2,
            cost: 1,
            description: '最大生命值 +12 点',
            stats: { maxHp: 12 }
          },
          {
            level: 3,
            cost: 1,
            description: '最大生命值 +16 点',
            stats: { maxHp: 16 }
          }
        ]
      },
      {
        id: 'survival_4',
        pathId: 'survival',
        tier: 4,
        name: '再生',
        icon: '💖',
        maxLevel: 3,
        requiresId: 'survival_3',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '每秒自动恢复 +0.3 点生命值 (0.3 HP/s)',
            stats: { regen: 0.3 }
          },
          {
            level: 2,
            cost: 1,
            description: '每秒自动恢复 +0.6 点生命值 (0.6 HP/s)',
            stats: { regen: 0.6 }
          },
          {
            level: 3,
            cost: 1,
            description: '每秒自动恢复 +1.0 点生命值 (1.0 HP/s)',
            stats: { regen: 1.0 }
          }
        ]
      }
    ]
  },

  // 2. 防御路线 (Defense)
  {
    id: 'defense',
    name: '防御',
    themeColor: '#3b82f6', // Azure / Blue
    icon: '🛡️',
    description: '坚不可摧的壁垒护甲与绝对韧性！提供固定免伤格挡与百分比伤害减免。',
    nodes: [
      {
        id: 'defense_1',
        pathId: 'defense',
        tier: 1,
        name: '防御Ⅰ',
        icon: '🪨',
        maxLevel: 2,
        requiresId: null,
        levels: [
          {
            level: 1,
            cost: 1,
            description: '受到伤害减免 +0.3 点',
            stats: { armor: 0.3 }
          },
          {
            level: 2,
            cost: 1,
            description: '受到伤害减免 +0.6 点',
            stats: { armor: 0.6 }
          }
        ]
      },
      {
        id: 'defense_2',
        pathId: 'defense',
        tier: 2,
        name: '防御Ⅱ',
        icon: '🛡️',
        maxLevel: 2,
        requiresId: 'defense_1',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '受到伤害减免 +0.5 点',
            stats: { armor: 0.5 }
          },
          {
            level: 2,
            cost: 1,
            description: '受到伤害减免 +1.0 点',
            stats: { armor: 1.0 }
          }
        ]
      },
      {
        id: 'defense_3',
        pathId: 'defense',
        tier: 3,
        name: '防御Ⅲ',
        icon: '🏰',
        maxLevel: 3,
        requiresId: 'defense_2',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '受到伤害减免 +0.6 点',
            stats: { armor: 0.6 }
          },
          {
            level: 2,
            cost: 1,
            description: '受到伤害减免 +1.0 点',
            stats: { armor: 1.0 }
          },
          {
            level: 3,
            cost: 1,
            description: '受到伤害减免 +1.4 点',
            stats: { armor: 1.4 }
          }
        ]
      },
      {
        id: 'defense_4',
        pathId: 'defense',
        tier: 4,
        name: '韧性',
        icon: '🔰',
        maxLevel: 3,
        requiresId: 'defense_3',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '受到伤害减少 +5%',
            stats: { damageReductionPct: 0.05 }
          },
          {
            level: 2,
            cost: 1,
            description: '受到伤害减少 +10%',
            stats: { damageReductionPct: 0.10 }
          },
          {
            level: 3,
            cost: 1,
            description: '受到伤害减少 +15%',
            stats: { damageReductionPct: 0.15 }
          }
        ]
      }
    ]
  },

  // 3. 攻击路线 (Attack)
  {
    id: 'attack',
    name: '攻击',
    themeColor: '#ef4444', // Red / Crimson
    icon: '⚔️',
    description: '极致毁灭的锋刃武力！提升全武器基础攻击力并附加造成伤害吸血回复。',
    nodes: [
      {
        id: 'attack_1',
        pathId: 'attack',
        tier: 1,
        name: '攻击Ⅰ',
        icon: '🗡️',
        maxLevel: 2,
        requiresId: null,
        levels: [
          {
            level: 1,
            cost: 1,
            description: '基础攻击力 +2 点',
            stats: { flatAttack: 2 }
          },
          {
            level: 2,
            cost: 1,
            description: '基础攻击力 +3 点',
            stats: { flatAttack: 3 }
          }
        ]
      },
      {
        id: 'attack_2',
        pathId: 'attack',
        tier: 2,
        name: '攻击Ⅱ',
        icon: '💥',
        maxLevel: 2,
        requiresId: 'attack_1',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '基础攻击力 +2 点',
            stats: { flatAttack: 2 }
          },
          {
            level: 2,
            cost: 1,
            description: '基础攻击力 +4 点',
            stats: { flatAttack: 4 }
          }
        ]
      },
      {
        id: 'attack_3',
        pathId: 'attack',
        tier: 3,
        name: '攻击Ⅲ',
        icon: '🔥',
        maxLevel: 3,
        requiresId: 'attack_2',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '基础攻击力 +1 点',
            stats: { flatAttack: 1 }
          },
          {
            level: 2,
            cost: 1,
            description: '基础攻击力 +3 点',
            stats: { flatAttack: 3 }
          },
          {
            level: 3,
            cost: 1,
            description: '基础攻击力 +5 点',
            stats: { flatAttack: 5 }
          }
        ]
      },
      {
        id: 'attack_4',
        pathId: 'attack',
        tier: 4,
        name: '吸血',
        icon: '🩸',
        maxLevel: 3,
        requiresId: 'attack_3',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '造成伤害吸血 +3%',
            stats: { lifesteal: 0.03 }
          },
          {
            level: 2,
            cost: 1,
            description: '造成伤害吸血 +5%',
            stats: { lifesteal: 0.05 }
          },
          {
            level: 3,
            cost: 1,
            description: '造成伤害吸血 +7%',
            stats: { lifesteal: 0.07 }
          }
        ]
      }
    ]
  },

  // 4. 敏捷路线 (Agility)
  {
    id: 'agility',
    name: '敏捷',
    themeColor: '#f59e0b', // Amber / Gold
    icon: '⚡',
    description: '迅捷如风的极限身法与致命暴击！提供全方位移速提升与致命暴击几率。',
    nodes: [
      {
        id: 'agility_1',
        pathId: 'agility',
        tier: 1,
        name: '移速Ⅰ',
        icon: '👟',
        maxLevel: 2,
        requiresId: null,
        levels: [
          {
            level: 1,
            cost: 1,
            description: '角色移动速度提升 +4%',
            stats: { moveSpeed: 0.04 }
          },
          {
            level: 2,
            cost: 1,
            description: '角色移动速度提升 +6%',
            stats: { moveSpeed: 0.06 }
          }
        ]
      },
      {
        id: 'agility_2',
        pathId: 'agility',
        tier: 2,
        name: '移速Ⅱ',
        icon: '🥾',
        maxLevel: 2,
        requiresId: 'agility_1',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '角色移动速度提升 +4%',
            stats: { moveSpeed: 0.04 }
          },
          {
            level: 2,
            cost: 1,
            description: '角色移动速度提升 +6%',
            stats: { moveSpeed: 0.06 }
          }
        ]
      },
      {
        id: 'agility_3',
        pathId: 'agility',
        tier: 3,
        name: '移速Ⅲ',
        icon: '🏃',
        maxLevel: 2,
        requiresId: 'agility_2',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '角色移动速度提升 +4%',
            stats: { moveSpeed: 0.04 }
          },
          {
            level: 2,
            cost: 1,
            description: '角色移动速度提升 +8%',
            stats: { moveSpeed: 0.08 }
          }
        ]
      },
      {
        id: 'agility_4',
        pathId: 'agility',
        tier: 4,
        name: '暴击',
        icon: '🎯',
        maxLevel: 3,
        requiresId: 'agility_3',
        levels: [
          {
            level: 1,
            cost: 1,
            description: '全武器攻击暴击率 +5%',
            stats: { critRate: 0.05 }
          },
          {
            level: 2,
            cost: 1,
            description: '全武器攻击暴击率 +10%',
            stats: { critRate: 0.10 }
          },
          {
            level: 3,
            cost: 1,
            description: '全武器攻击暴击率 +15%',
            stats: { critRate: 0.15 }
          }
        ]
      }
    ]
  }
];

// Helper to compute total spent points across all paths and multi-level nodes
export function calculateSpentTalentPoints(talentTree: Record<string, number | boolean>): number {
  let spent = 0;
  if (!talentTree) return 0;

  for (const path of TALENT_PATHS) {
    for (const node of path.nodes) {
      const rawVal = talentTree[node.id];
      const currentLevel = typeof rawVal === 'boolean' ? (rawVal ? 1 : 0) : (Number(rawVal) || 0);
      for (let l = 0; l < currentLevel && l < node.levels.length; l++) {
        spent += node.levels[l].cost;
      }
    }
  }
  return spent;
}

// Helper to calculate aggregated total talent stats based on each node's level
export function calculateAggregatedTalentStats(talentTree: Record<string, number | boolean>) {
  const aggregated = {
    maxHp: 0,
    flatAttack: 0,
    damageMult: 0,
    damageReductionPct: 0,
    lifesteal: 0,
    cooldownMult: 0,
    moveSpeed: 0,
    magnetRange: 0,
    armor: 0,
    regen: 0,
    goldMult: 0,
    expMult: 0,
    revives: 0,
    areaMult: 0,
    projectileCount: 0,
    critRate: 0,
    critDamage: 0
  };

  if (!talentTree) return aggregated;

  for (const path of TALENT_PATHS) {
    for (const node of path.nodes) {
      const rawVal = talentTree[node.id];
      const currentLevel = typeof rawVal === 'boolean' ? (rawVal ? 1 : 0) : (Number(rawVal) || 0);
      if (currentLevel > 0) {
        const activeLevelIndex = Math.min(currentLevel, node.levels.length) - 1;
        const levelStats = node.levels[activeLevelIndex]?.stats;
        if (levelStats) {
          if (levelStats.maxHp) aggregated.maxHp += levelStats.maxHp;
          if (levelStats.flatAttack) aggregated.flatAttack += levelStats.flatAttack;
          if (levelStats.damageMult) aggregated.damageMult += levelStats.damageMult;
          if (levelStats.damageReductionPct) aggregated.damageReductionPct += levelStats.damageReductionPct;
          if (levelStats.lifesteal) aggregated.lifesteal += levelStats.lifesteal;
          if (levelStats.cooldownMult) aggregated.cooldownMult += levelStats.cooldownMult;
          if (levelStats.moveSpeed) aggregated.moveSpeed += levelStats.moveSpeed;
          if (levelStats.magnetRange) aggregated.magnetRange += levelStats.magnetRange;
          if (levelStats.armor) aggregated.armor += levelStats.armor;
          if (levelStats.regen) aggregated.regen += levelStats.regen;
          if (levelStats.goldMult) aggregated.goldMult += levelStats.goldMult;
          if (levelStats.expMult) aggregated.expMult += levelStats.expMult;
          if (levelStats.revives) aggregated.revives += levelStats.revives;
          if (levelStats.areaMult) aggregated.areaMult += levelStats.areaMult;
          if (levelStats.projectileCount) aggregated.projectileCount += levelStats.projectileCount;
          if (levelStats.critRate) aggregated.critRate += levelStats.critRate;
          if (levelStats.critDamage) aggregated.critDamage += levelStats.critDamage;
        }
      }
    }
  }

  return aggregated;
}
