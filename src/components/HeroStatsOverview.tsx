import React from 'react';
import { motion } from 'motion/react';
import {
  ChevronRight,
  Shield,
  Heart,
  Zap,
  Crosshair,
  Sparkles,
  Coins,
  Activity,
  Swords,
  Timer,
  Compass,
  Magnet,
  Flame,
  Plus
} from 'lucide-react';
import { Character, MetaPlayerState } from '../types';
import { META_UPGRADES } from '../data/metaUpgrades';
import { calculateAggregatedTalentStats } from '../data/talentTree';
import { soundManager } from '../utils/audio';

interface HeroStatsOverviewProps {
  character: Character;
  metaState: MetaPlayerState;
  onBack: () => void;
}

interface StatItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  category: 'survival' | 'combat' | 'utility';
  baseStr: string;
  bonusStr: string;
  description: string;
}

export const HeroStatsOverview: React.FC<HeroStatsOverviewProps> = ({
  character,
  metaState,
  onBack
}) => {
  // 1. Calculate Meta Upgrades (Gold) & Talent Tree (Points) Bonuses
  const treeStats = calculateAggregatedTalentStats(metaState.talentTree || {});
  
  const getGoldBonus = (statKey: string) => {
    const upg = META_UPGRADES.find((u) => u.statKey === statKey);
    const lvl = metaState.upgrades[`meta_${statKey}`] || 0;
    return upg ? lvl * upg.bonusPerLevel : 0;
  };

  // Calculations for all stats
  // Max HP (base is 100)
  const baseHp = character.baseStats.maxHp ?? 100;
  const bonusHp = Math.round(getGoldBonus('maxHp') + (treeStats.maxHp || 0));

  // Armor
  const baseArmor = character.baseStats.armor ?? 0;
  const bonusArmor = Number((getGoldBonus('armor') + (treeStats.armor || 0)).toFixed(1));

  // Regen
  const baseRegen = character.baseStats.regen ?? 0;
  const bonusRegen = Number((treeStats.regen || 0).toFixed(1));

  // Damage Mult
  const baseDmgPct = Math.round((character.baseStats.damageMult ?? 1.0) * 100);
  const bonusDmgPct = Math.round((getGoldBonus('damageMult') + (treeStats.damageMult || 0)) * 100);

  // Flat Attack (base 5)
  const baseFlatAtk = character.baseStats.flatAttack ?? 5;
  const bonusFlatAtk = treeStats.flatAttack || 0;

  // Cooldown Reduction
  const baseCdPct = Math.round((1 - (character.baseStats.cooldownMult ?? 1.0)) * 100);
  const bonusCdPct = Math.round((getGoldBonus('cooldownMult') + (treeStats.cooldownMult || 0)) * 100);

  // Move Speed (base 180)
  const baseSpd = character.baseStats.moveSpeed ?? 180;
  const bonusSpdPct = Math.round((getGoldBonus('moveSpeed') + (treeStats.moveSpeed || 0)) * 100);

  // Magnet Range (100% base)
  const bonusMagPct = Math.round((getGoldBonus('magnetRange') + (treeStats.magnetRange || 0)) * 100);

  // Crit Rate (base 5%)
  const baseCritRate = 5;
  const bonusCritRate = Math.round((treeStats.critRate || 0) * 100);

  // Crit Damage (base 150%)
  const baseCritDmg = 150;
  const bonusCritDmg = Math.round((treeStats.critDamage || 0) * 100);

  // Damage Reduction Pct
  const baseDmgRed = 0;
  const bonusDmgRed = Math.round((treeStats.damageReductionPct || 0) * 100);

  // Lifesteal
  const baseLifesteal = 0;
  const bonusLifesteal = Math.round((treeStats.lifesteal || 0) * 100);

  // Area Mult
  const baseAreaPct = 100;
  const bonusAreaPct = Math.round((treeStats.areaMult || 0) * 100);

  // Projectile Count
  const baseProj = 0;
  const bonusProj = treeStats.projectileCount || 0;

  // Gold Mult
  const baseGoldPct = 100;
  const bonusGoldPct = Math.round((getGoldBonus('goldMult') + (treeStats.goldMult || 0)) * 100);

  // Exp Mult
  const baseExpPct = 100;
  const bonusExpPct = Math.round((treeStats.expMult || 0) * 100);

  // Revives
  const baseRevives = 0;
  const bonusRevives = Math.round(getGoldBonus('revives') + (treeStats.revives || 0));

  // Build complete attributes list
  const statList: StatItem[] = [
    // 1. 生存属性
    {
      id: 'maxHp',
      name: '生命',
      icon: <Heart className="w-4 h-4 text-emerald-400" />,
      category: 'survival',
      baseStr: `${baseHp}`,
      bonusStr: `${bonusHp}`,
      description: '角色出场时的基础最大生命值'
    },
    {
      id: 'armor',
      name: '护甲',
      icon: <Shield className="w-4 h-4 text-blue-400" />,
      category: 'survival',
      baseStr: `${baseArmor}`,
      bonusStr: `${bonusArmor}`,
      description: '固定抵扣每次受到的单次伤害'
    },
    {
      id: 'regen',
      name: '生命恢复',
      icon: <Activity className="w-4 h-4 text-teal-400" />,
      category: 'survival',
      baseStr: `${baseRegen}/秒`,
      bonusStr: `${bonusRegen}/秒`,
      description: '每秒自然恢复的生命值'
    },
    {
      id: 'damageReduction',
      name: '伤害减免',
      icon: <Shield className="w-4 h-4 text-indigo-400" />,
      category: 'survival',
      baseStr: `${baseDmgRed}%`,
      bonusStr: `${bonusDmgRed}%`,
      description: '受击时额外按百分比减免伤害'
    },
    {
      id: 'revives',
      name: '复活次数',
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      category: 'survival',
      baseStr: `${baseRevives}`,
      bonusStr: `${bonusRevives}`,
      description: '阵亡后立即原地满血重生的次数'
    },

    // 2. 战斗属性
    {
      id: 'damageMult',
      name: '伤害倍率',
      icon: <Swords className="w-4 h-4 text-rose-400" />,
      category: 'combat',
      baseStr: `${baseDmgPct}%`,
      bonusStr: `${bonusDmgPct}%`,
      description: '所有武器与技能的基础输出威力倍率'
    },
    {
      id: 'flatAttack',
      name: '基础攻击',
      icon: <Flame className="w-4 h-4 text-orange-400" />,
      category: 'combat',
      baseStr: `${baseFlatAtk}`,
      bonusStr: `${bonusFlatAtk}`,
      description: '全武器命中时直接附加的额外伤害数值'
    },
    {
      id: 'cooldownMult',
      name: '冷却缩减',
      icon: <Timer className="w-4 h-4 text-cyan-400" />,
      category: 'combat',
      baseStr: `${baseCdPct}%`,
      bonusStr: `${bonusCdPct}%`,
      description: '缩短所有主动武器技能的攻击间隔时间'
    },
    {
      id: 'critRate',
      name: '暴击几率',
      icon: <Crosshair className="w-4 h-4 text-amber-400" />,
      category: 'combat',
      baseStr: `${baseCritRate}%`,
      bonusStr: `${bonusCritRate}%`,
      description: '攻击造成暴击判定的基础概率'
    },
    {
      id: 'critDamage',
      name: '暴击伤害',
      icon: <Zap className="w-4 h-4 text-yellow-400" />,
      category: 'combat',
      baseStr: `${baseCritDmg}%`,
      bonusStr: `${bonusCritDmg}%`,
      description: '触发暴击时造成的伤害倍率'
    },
    {
      id: 'areaMult',
      name: '技能范围',
      icon: <Compass className="w-4 h-4 text-purple-400" />,
      category: 'combat',
      baseStr: `${baseAreaPct}%`,
      bonusStr: `${bonusAreaPct}%`,
      description: '武器攻击判定与领域爆炸的范围尺寸'
    },
    {
      id: 'projectiles',
      name: '额外弹道',
      icon: <Plus className="w-4 h-4 text-sky-400" />,
      category: 'combat',
      baseStr: `${baseProj}`,
      bonusStr: `${bonusProj}`,
      description: '弹道类与环绕类武器额外生成的投射物数量'
    },
    {
      id: 'lifesteal',
      name: '攻击吸血',
      icon: <Heart className="w-4 h-4 text-rose-500" />,
      category: 'combat',
      baseStr: `${baseLifesteal}%`,
      bonusStr: `${bonusLifesteal}%`,
      description: '武器造成伤害时按比例汲取回复生命'
    },

    // 3. 辅助机动属性
    {
      id: 'moveSpeed',
      name: '移动速度',
      icon: <Zap className="w-4 h-4 text-lime-400" />,
      category: 'utility',
      baseStr: `${baseSpd}`,
      bonusStr: `${bonusSpdPct}%`,
      description: '战场中英雄移动与走位躲避的速度'
    },
    {
      id: 'magnetRange',
      name: '拾取范围',
      icon: <Magnet className="w-4 h-4 text-pink-400" />,
      category: 'utility',
      baseStr: '100%',
      bonusStr: `${bonusMagPct}%`,
      description: '自动吸附经验宝石与掉落金币的磁场半径（100% = 100px）'
    },
    {
      id: 'goldMult',
      name: '金币获取',
      icon: <Coins className="w-4 h-4 text-yellow-400" />,
      category: 'utility',
      baseStr: `${baseGoldPct}%`,
      bonusStr: `${bonusGoldPct}%`,
      description: '局内掉落金币数量的额外倍率加成'
    },
    {
      id: 'expMult',
      name: '经验获取',
      icon: <Sparkles className="w-4 h-4 text-blue-400" />,
      category: 'utility',
      baseStr: `${baseExpPct}%`,
      bonusStr: `${bonusExpPct}%`,
      description: '拾取经验宝石时获取 EXP 的倍率加成'
    }
  ];

  return (
    <div className="w-full h-full bg-slate-950 text-white flex flex-col relative select-none overflow-hidden">
      {/* 1. TOP APP BAR (固定顶部导航栏，风格与属性强化一致) */}
      <header className="w-full bg-slate-900/95 backdrop-blur-xl border-b border-slate-800/90 shrink-0 z-30 px-3 sm:px-6 py-2.5 shadow-xl">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          {/* Back Button */}
          <motion.button
            whileHover={{ scale: 1.15, x: -2 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => {
              soundManager.playButtonClick();
              onBack();
            }}
            className="p-1 text-slate-400 hover:text-white transition cursor-pointer flex items-center justify-center"
            title="返回大厅"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </motion.button>

          {/* Title */}
          <h1 className="text-base sm:text-lg font-black tracking-wide text-slate-100">
            当前属性
          </h1>

          {/* Right Placeholder to balance center title */}
          <div className="w-6" />
        </div>
      </header>

      {/* 2. SCROLLABLE CONTENT BODY (仅展示纯粹属性列表) */}
      <main className="flex-1 w-full max-w-3xl mx-auto px-3 sm:px-4 py-3 overflow-y-auto flex flex-col gap-3 min-h-0">
        {/* ATTRIBUTES LIST CARD (一行一个，初始白色 + 加成绿色，无需计算后数值) */}
        <div className="w-full bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl p-3 sm:p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs text-slate-400 font-bold px-1">
            <span>属性名称</span>
            <div className="flex items-center font-mono text-[11px]">
              <span className="text-slate-300">初始</span>
              <span className="text-emerald-400 ml-1">+ 加成</span>
            </div>
          </div>

          <div className="flex flex-col divide-y divide-slate-800/60">
            {statList.map((stat) => (
              <div
                key={stat.id}
                className="flex items-center justify-between py-2 px-1 hover:bg-slate-800/30 rounded-lg transition"
              >
                {/* Left: Icon & Stat Name */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-center shrink-0 shadow-inner">
                    {stat.icon}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs sm:text-sm font-bold text-slate-200">
                      {stat.name}
                    </span>
                    <span className="text-[10px] text-slate-400 hidden xs:inline truncate">
                      {stat.description}
                    </span>
                  </div>
                </div>

                {/* Right: Initial (White) + Extra Bonus (Green) */}
                <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold shrink-0">
                  {/* Initial Value (White) */}
                  <span className="text-slate-100">
                    {stat.baseStr}
                  </span>

                  {/* Extra Bonus Value (Green) */}
                  <span className="text-emerald-400 flex items-center">
                    + {stat.bonusStr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER TIP */}
        <div className="text-center text-[11px] text-slate-400 py-1">
          提示：加成由【金币天赋】与【属性强化】共同提供，随升级与节点激活实时更新。
        </div>
      </main>
    </div>
  );
};
