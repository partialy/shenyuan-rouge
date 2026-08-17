import React from 'react';
import { motion } from 'motion/react';
import { ActiveUpgradeOption } from '../types';
import { Sparkles, ArrowUpRight, RotateCcw } from 'lucide-react';

interface LevelUpModalProps {
  options: ActiveUpgradeOption[];
  onSelect: (option: ActiveUpgradeOption) => void;
  onReroll?: () => void;
  hasRerolled?: boolean;
  playerLevel: number;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  options,
  onSelect,
  onReroll,
  hasRerolled = false,
  playerLevel
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md bg-slate-900 border border-amber-500/40 rounded-3xl p-4 sm:p-5 shadow-2xl shadow-amber-500/10 flex flex-col gap-3.5 text-white"
      >
        {/* Header */}
        <div className="text-center relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold text-[11px] uppercase tracking-wider mb-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>等级突破 LEVEL UP</span>
          </div>
          <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500 drop-shadow-sm">
            提升至 LV. {playerLevel}
          </h2>
          <p className="text-slate-400 text-xs mt-0.5">请选择一项技能或属性强化</p>
        </div>

        {/* Upgrade Cards */}
        <div className="flex flex-col gap-2.5">
          {options.map((opt) => (
            <motion.button
              key={opt.id + opt.type}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(opt)}
              className="w-full group text-left p-2.5 sm:p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-400/80 transition-all flex items-center justify-between gap-3 shadow-md cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Icon box */}
                <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-700/90 flex items-center justify-center text-2xl shrink-0 group-hover:border-amber-400/60 transition-colors shadow-inner">
                  {opt.icon}
                </div>

                {/* Info */}
                <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm sm:text-base text-slate-100 group-hover:text-amber-300 transition-colors truncate">
                      {opt.name}
                    </span>

                    {/* Badge: 新 or Level */}
                    {opt.isNew ? (
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shrink-0">
                        新
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.2 rounded text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                        LV. {opt.currentLevel + 1}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 line-clamp-1 leading-snug">
                    {opt.description}
                  </p>
                </div>
              </div>

              <div className="w-7 h-7 rounded-full bg-slate-950/80 group-hover:bg-amber-500 group-hover:text-slate-950 text-slate-400 flex items-center justify-center shrink-0 transition-colors border border-slate-800 group-hover:border-amber-400">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Footer Reroll Action Button Row */}
        {onReroll && (
          <div className="pt-1">
            <button
              onClick={() => {
                if (!hasRerolled) {
                  onReroll();
                }
              }}
              disabled={hasRerolled}
              className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition ${
                !hasRerolled
                  ? 'bg-amber-500/15 hover:bg-amber-500/25 border-amber-500/40 text-amber-300 cursor-pointer active:scale-98 shadow-sm'
                  : 'bg-slate-800/40 border-slate-800 text-slate-500 cursor-not-allowed opacity-60'
              }`}
            >
              <RotateCcw className={`w-3.5 h-3.5 ${hasRerolled ? 'text-slate-500' : 'text-amber-400'}`} />
              <span>{hasRerolled ? '已刷新 (0/1)' : '刷新选项 (1/1)'}</span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
