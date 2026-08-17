import React from 'react';
import { motion } from 'motion/react';
import { Skull, Shield, Zap, Sparkles, BookOpen } from 'lucide-react';
import { GAME_ASSETS } from '../utils/gameAssets';

interface BestiaryProps {
  totalKills: number;
  onBack?: () => void;
}

export const BestiaryModal: React.FC<BestiaryProps> = ({ totalKills }) => {
  const monsters = [
    {
      id: 'bat',
      name: '疾风狂蝠 (Bat)',
      type: '小怪',
      hp: '基础 HP: 15',
      speed: '移动速度: 极快',
      desc: '成群结队出没的低阶小怪，虽然脆弱但数量庞大。'
    },
    {
      id: 'skeleton',
      name: '白骨步兵 (Skeleton)',
      type: '精英怪',
      hp: '基础 HP: 35',
      speed: '移动速度: 中等',
      desc: '由死灵法术唤醒的骨兵，具备较高的物理抗性。'
    },
    {
      id: 'zombie',
      name: '腐烂丧尸 (Zombie)',
      type: '高防怪',
      hp: '基础 HP: 80',
      speed: '移动速度: 较慢',
      desc: '行动缓慢但肉度极高的僵尸，撞击伤害不容小觑。'
    },
    {
      id: 'orc',
      name: '狂暴兽人 (Orc)',
      type: '重甲怪',
      hp: '基础 HP: 180',
      speed: '移动速度: 快',
      desc: '手持重棒的兽人战士，生命值与移动冲击力极高。'
    },
    {
      id: 'necromancer',
      name: '暗黑死灵师 (Necromancer)',
      type: '远程怪',
      hp: '基础 HP: 120',
      speed: '移动速度: 中等',
      desc: '会向玩家方向投掷暗黑法术光球的远距离施法者。'
    },
    {
      id: 'vampire_lord',
      name: '血族伯爵 · 德古拉 (Vampire Lord)',
      type: '关卡 BOSS',
      hp: '基础 HP: 2,500',
      speed: '技能: 蓄力冲锋 + 环形血弹',
      desc: '暗夜主宰！会向玩家显示预警红线进行急速突刺，并释放血弹狂暴弹幕！击败掉落金宝箱！'
    },
    {
      id: 'abyssal_dragon',
      name: '灭世黑龙 · 尼德霍格 (Abyssal Dragon)',
      type: '关卡 BOSS',
      hp: '基础 HP: 5,500',
      speed: '技能: 巨型 AOE 龙息 + 追踪龙卷',
      desc: '远古巨龙！拥有大范围地面预警圈，喷吐高能地狱之火，带来灭世震慑！'
    },
    {
      id: 'lich_king',
      name: '死灵巫王 · 克尔苏加德 (Lich King)',
      type: '关卡 BOSS',
      hp: '基础 HP: 12,000',
      speed: '技能: 全屏冰霜结界 + 灵魂漩涡',
      desc: '终极深渊主宰！高频召唤死灵与全屏毁灭爆破，只有战术与顶配技能才能制服！'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-2 pb-6 flex flex-col gap-4 text-white">
      {/* Header Info */}
      <div className="flex flex-col gap-0.5">
        <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-purple-400 to-pink-500 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-purple-400" />
          <span>怪物与首领图鉴 (BESTIARY)</span>
        </h2>
        <div className="flex items-center gap-2 text-slate-400 text-xs">
          <span>击杀统计: <strong className="text-amber-400 font-mono">{totalKills.toLocaleString()}</strong> 击杀</span>
          <span>·</span>
          <span>收录怪物: {monsters.length} 种</span>
        </div>
      </div>

      {/* Grid of Monsters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {monsters.map((m, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-start gap-3 shadow-lg"
          >
            <div className="w-14 h-14 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center p-1 shrink-0 overflow-hidden shadow-inner">
              <img
                src={GAME_ASSETS[m.id]}
                alt={m.name}
                className="w-full h-full object-contain filter drop-shadow-md"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="font-bold text-slate-200 text-sm truncate">{m.name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-bold shrink-0 ${
                    m.type.includes('BOSS')
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {m.type}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                <span>{m.hp}</span>
                <span>·</span>
                <span className="truncate">{m.speed}</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 leading-snug">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
