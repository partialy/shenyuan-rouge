import { Stage } from '../types';

export const STAGES: Stage[] = [
  {
    id: 'forest',
    name: '幽暗森林',
    description: '诅咒树林，徘徊着骷髅兵、狂暴蝙蝠与狂战士兽人。适合新手试炼！',
    theme: 'forest',
    bgTileColor: '#1a2e1a',
    gridColor: '#264226',
    durationSeconds: 600, // 10 minutes total
    unlocked: true,
    unlockCondition: '默认解锁',
    bosses: [
      { spawnTime: 120, bossType: 'vampire_lord', name: '血族伯爵 · 德古拉' },
      { spawnTime: 300, bossType: 'abyssal_dragon', name: '灭世黑龙 · 尼德霍格' },
      { spawnTime: 600, bossType: 'lich_king', name: '死灵巫王 · 克尔苏加德' }
    ]
  },
  {
    id: 'lava',
    name: '炽热熔岩地窟',
    description: '滚烫的熔岩绝地，怪物拥有更高生命值与强力突进攻击！',
    theme: 'lava',
    bgTileColor: '#2d1414',
    gridColor: '#451f1f',
    durationSeconds: 600,
    unlocked: false,
    unlockCondition: '在【幽暗森林】存活超过 5 分钟',
    bosses: [
      { spawnTime: 120, bossType: 'abyssal_dragon', name: '地狱熔岩巨龙' },
      { spawnTime: 300, bossType: 'vampire_lord', name: '狂暴恶魔领主' },
      { spawnTime: 600, bossType: 'lich_king', name: '末日阿波菲斯' }
    ]
  },
  {
    id: 'necropolis',
    name: '深渊死灵墓园',
    description: '终极绝地！怪潮如海，远程死灵法师与高防战术骨王成群冲锋。',
    theme: 'necropolis',
    bgTileColor: '#17162b',
    gridColor: '#262445',
    durationSeconds: 600,
    unlocked: false,
    unlockCondition: '通关【炽热熔岩地窟】',
    bosses: [
      { spawnTime: 120, bossType: 'lich_king', name: '巫妖祭司' },
      { spawnTime: 300, bossType: 'vampire_lord', name: '夜色噩梦君王' },
      { spawnTime: 600, bossType: 'lich_king', name: '深渊终极主宰' }
    ]
  },
  {
    id: 'endless_gold',
    name: '黄金宝库 · 无尽打金',
    description: '专为打金设计的无尽挑战模式！怪物超高概率掉落金币，单局收益上限为 3000 金币。用于积累金币强化局外属性！',
    theme: 'gold',
    bgTileColor: '#2b210a',
    gridColor: '#45350f',
    durationSeconds: 999999, // Endless
    unlocked: true,
    unlockCondition: '默认解锁 · 打金专属',
    isEndless: true,
    maxGoldLimit: 3000,
    goldRateMult: 3.0,
    bosses: [
      { spawnTime: 120, bossType: 'vampire_lord', name: '金库领主 · 试炼影魔' },
      { spawnTime: 300, bossType: 'abyssal_dragon', name: '黄金巨龙 · 宝藏守护者' },
      { spawnTime: 600, bossType: 'lich_king', name: '贪婪巫王 · 黄金主宰' }
    ]
  }
];
