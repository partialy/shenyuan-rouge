import React from 'react';
import { motion } from 'motion/react';
import { Lock, Unlock, Shield, Zap, Sparkles, Check, Coins, Heart, Crosshair } from 'lucide-react';
import { CHARACTERS } from '../data/characters';
import { Character, MetaPlayerState } from '../types';
import { WEAPONS } from '../data/weapons';
import { soundManager } from '../utils/audio';
import { GAME_ASSETS } from '../utils/gameAssets';

interface HeroSelectProps {
  selectedHeroId: string;
  metaState: MetaPlayerState;
  onSelectHero: (heroId: string) => void;
  onUnlockHero: (heroId: string) => void;
  onBack?: () => void;
}

export const HeroSelect: React.FC<HeroSelectProps> = ({
  selectedHeroId,
  metaState,
  onSelectHero,
  onUnlockHero
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-2 pb-6 flex flex-col gap-4 text-white">
      {/* Header Banner */}
      <div className="flex flex-col gap-0.5">
        <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-200 via-sky-400 to-blue-500 flex items-center gap-2">
          <span>英雄名册 (HEROES)</span>
          <span className="text-xs px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/40 font-mono font-bold">
            {metaState.unlockedCharacters.length} / {CHARACTERS.length} 解锁
          </span>
        </h2>
        <p className="text-slate-400 text-xs">
          每位英雄拥有专属基础属性、专属初始武器与独特大招！
        </p>
      </div>

      {/* Hero Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {CHARACTERS.map((hero) => {
          const isUnlocked = hero.unlocked || metaState.unlockedCharacters.includes(hero.id);
          const isSelected = selectedHeroId === hero.id;
          const starterWeapon = WEAPONS[hero.startingWeaponId];

          return (
            <motion.div
              key={hero.id}
              whileHover={isUnlocked ? { scale: 1.01 } : undefined}
              onClick={() => {
                if (isUnlocked) {
                  onSelectHero(hero.id);
                  soundManager.playButtonClick();
                } else {
                  soundManager.playHit();
                }
              }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 relative ${
                isSelected
                  ? 'bg-slate-900 border-amber-400 shadow-xl shadow-amber-500/10'
                  : isUnlocked
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700 cursor-pointer'
                  : 'bg-slate-950/90 border-slate-900 opacity-80'
              }`}
            >
              {/* Hero Header */}
              <div className="flex items-start gap-3.5">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center p-1 shrink-0 border-2 shadow-inner overflow-hidden"
                  style={{ backgroundColor: `${hero.avatarColor}20`, borderColor: hero.avatarColor }}
                >
                  <img
                    src={GAME_ASSETS[hero.spriteType || hero.id]}
                    alt={hero.name}
                    className="w-full h-full object-contain filter drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-black text-base text-slate-100 truncate">{hero.name}</span>
                    {isSelected && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black flex items-center gap-1 shrink-0">
                        <Check className="w-3 h-3" /> 出战中
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-amber-400 font-medium">{hero.title}</span>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-0.5 leading-snug">{hero.description}</p>
                </div>
              </div>

              {/* Stats & Starting Loadout */}
              <div className="grid grid-cols-2 gap-2 text-xs bg-slate-950/70 p-2.5 rounded-xl border border-slate-800/80">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Heart className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                  <span>生命: <strong className="text-slate-100">{hero.baseStats.maxHp}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Zap className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>移速: <strong className="text-slate-100">{hero.baseStats.moveSpeed}</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Crosshair className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span>伤害: <strong className="text-slate-100">{Math.round(hero.baseStats.damageMult * 100)}%</strong></span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Shield className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                  <span>护甲: <strong className="text-slate-100">{hero.baseStats.armor}</strong></span>
                </div>
              </div>

              {/* Skills and Weapon Ribbon */}
              <div className="flex flex-col gap-1.5 text-xs bg-slate-950/50 p-2.5 rounded-xl border border-slate-800/60">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 font-bold text-[10px] uppercase shrink-0">初始武器:</span>
                  <span className="text-slate-200 font-bold flex items-center gap-1 truncate text-[11px]">
                    <span>{starterWeapon ? starterWeapon.icon : '⚔️'}</span>
                    <span>{starterWeapon ? starterWeapon.name : '未知'}</span>
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-purple-400 font-bold text-[10px] uppercase shrink-0 mt-0.5">必杀大招:</span>
                  <span className="text-purple-300 text-[11px] leading-tight">
                    <strong>{hero.ultimate.icon} {hero.ultimate.name}</strong> - {hero.ultimate.description}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              {isUnlocked ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHero(hero.id);
                    soundManager.playButtonClick();
                  }}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  {isSelected ? '✓ 当前选定' : '选择出战'}
                </button>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (metaState.gold >= hero.unlockCost) {
                      soundManager.playLevelUp();
                      onUnlockHero(hero.id);
                    } else {
                      soundManager.playHit();
                    }
                  }}
                  disabled={metaState.gold < hero.unlockCost}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 ${
                    metaState.gold >= hero.unlockCost
                      ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 shadow-lg cursor-pointer hover:from-amber-400 hover:to-yellow-400'
                      : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-700/50'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>解锁 ({hero.unlockCost} 金币)</span>
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
