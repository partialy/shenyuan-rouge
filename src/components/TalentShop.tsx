import React from 'react';
import { ArrowUpCircle, ShieldCheck } from 'lucide-react';
import { META_UPGRADES } from '../data/metaUpgrades';
import { MetaPlayerState } from '../types';
import { soundManager } from '../utils/audio';

interface TalentShopProps {
  metaState: MetaPlayerState;
  onUpgrade: (upgradeId: string) => void;
  onSwitchToAttributes?: () => void;
  onBack?: () => void;
}

const toRomanLevel = (num: number): string => {
  const romanMap = ['', 'Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ', 'Ⅵ', 'Ⅶ', 'Ⅷ', 'Ⅸ', 'Ⅹ'];
  if (num <= 0) return 'Lv 0';
  return `Lv ${romanMap[num] || num}`;
};

export const TalentShop: React.FC<TalentShopProps> = ({
  metaState,
  onUpgrade
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-2 pb-6 flex flex-col gap-2.5 text-white">
      {/* Upgrades List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {META_UPGRADES.map((upg) => {
          const currentLevel = metaState.upgrades[upg.id] || 0;
          const isMax = currentLevel >= upg.maxLevel;
          const cost = Math.floor(upg.baseCost * Math.pow(upg.costMultiplier, currentLevel));
          const canAfford = metaState.gold >= cost;

          return (
            <div
              key={upg.id}
              className={`p-2.5 sm:p-3 rounded-2xl border transition-all flex items-center justify-between gap-2.5 ${
                isMax
                  ? 'bg-slate-900/40 border-slate-800/70'
                  : canAfford
                  ? 'bg-slate-900/90 border-amber-500/40 shadow-md'
                  : 'bg-slate-900/70 border-slate-800/80'
              }`}
            >
              {/* Left: Icon */}
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-xl shrink-0 shadow-inner">
                {upg.icon}
              </div>

              {/* Center: Info & Progress Bar */}
              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs sm:text-sm text-slate-100 truncate">{upg.name}</span>
                  <span className="text-[11px] font-mono font-bold text-amber-400">
                    {toRomanLevel(currentLevel)}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 leading-tight truncate">{upg.description}</p>

                {/* Compact Progress Pips */}
                <div className="flex gap-1 w-full max-w-[130px] sm:max-w-[150px] bg-slate-950 p-0.5 rounded border border-slate-800/80 mt-0.5">
                  {Array.from({ length: upg.maxLevel }).map((_, idx) => (
                    <div
                      key={idx}
                      className={`h-1.5 flex-1 rounded-xs transition-all ${
                        idx < currentLevel
                          ? 'bg-gradient-to-r from-amber-500 to-yellow-400 shadow-xs'
                          : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Right: Upgrade / Max Action Button */}
              <div className="shrink-0">
                {isMax ? (
                  <div className="px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] font-bold text-slate-500 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>已满级</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      if (canAfford) {
                        soundManager.playLevelUp();
                        onUpgrade(upg.id);
                      } else {
                        soundManager.playHit();
                      }
                    }}
                    disabled={!canAfford}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition active:scale-95 whitespace-nowrap ${
                      canAfford
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 shadow-md cursor-pointer'
                        : 'bg-slate-800/60 text-slate-500 cursor-not-allowed border border-slate-700/40'
                    }`}
                  >
                    <ArrowUpCircle className="w-3.5 h-3.5" />
                    <span>{cost.toLocaleString()} 金币</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
