import React from 'react';
import { motion } from 'motion/react';
import { Lock, Play, Skull, Compass, Trophy, Flame } from 'lucide-react';
import { STAGES } from '../data/stages';
import { MetaPlayerState } from '../types';
import { soundManager } from '../utils/audio';

interface StageSelectProps {
  selectedStageId: string;
  metaState: MetaPlayerState;
  onSelectStage: (stageId: string) => void;
  onStartGame: () => void;
  onBack?: () => void;
}

export const StageSelect: React.FC<StageSelectProps> = ({
  selectedStageId,
  metaState,
  onSelectStage,
  onStartGame
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto px-3 py-2 pb-6 flex flex-col gap-4 text-white">
      {/* Header Info */}
      <div className="flex flex-col gap-0.5">
        <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-500 flex items-center gap-2">
          <Compass className="w-5 h-5 text-emerald-400" />
          <span>选择出战地图 (CHOOSE MAP)</span>
        </h2>
        <p className="text-slate-400 text-xs">
          选择想要征服的战场！每个关卡包含专属地貌、怪物大军与史诗级首领 BOSS！
        </p>
      </div>

      {/* Stage Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {STAGES.map((stg) => {
          const isSelected = selectedStageId === stg.id;
          const isUnlocked = metaState.unlockedStages?.includes(stg.id) || stg.unlocked;

          return (
            <motion.div
              key={stg.id}
              whileHover={isUnlocked ? { scale: 1.01 } : undefined}
              onClick={() => {
                if (isUnlocked) {
                  onSelectStage(stg.id);
                  soundManager.playButtonClick();
                } else {
                  soundManager.playHit();
                }
              }}
              className={`p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 relative ${
                isSelected
                  ? 'bg-slate-900 border-emerald-400 shadow-xl shadow-emerald-500/10'
                  : isUnlocked
                  ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700 cursor-pointer'
                  : 'bg-slate-950/90 border-slate-900 opacity-75'
              }`}
            >
              {/* Theme Preview Box */}
              <div
                className="w-full h-24 rounded-xl border border-slate-700/60 p-3.5 flex flex-col justify-between relative overflow-hidden shadow-inner"
                style={{ backgroundColor: stg.bgTileColor }}
              >
                <div className="flex justify-between items-start z-10">
                  <div className="flex flex-col">
                    <span className="font-black text-base text-slate-100 flex items-center gap-1.5 drop-shadow">
                      {stg.name}
                      {stg.isEndless && (
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-500/40 text-amber-200 border border-amber-500/60 font-bold">
                          无尽打金
                        </span>
                      )}
                    </span>
                  </div>
                  {isUnlocked ? (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-bold shrink-0">
                      已解锁
                    </span>
                  ) : (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 flex items-center gap-1 font-bold shrink-0">
                      <Lock className="w-3 h-3" /> 未解锁
                    </span>
                  )}
                </div>

                <div className="z-10 flex items-center justify-between text-[11px] text-slate-200 drop-shadow">
                  <div className="flex items-center gap-1">
                    <Skull className="w-3.5 h-3.5 text-rose-400" />
                    <span>{stg.bosses.length > 0 ? `${stg.bosses.length} 位首领 BOSS` : '无尽金币狂潮'}</span>
                  </div>
                  {metaState.highScores?.[stg.id] > 0 && (
                    <span className="text-amber-300 font-mono font-bold flex items-center gap-1">
                      <Trophy className="w-3 h-3 text-amber-400" />
                      <span>{Math.floor(metaState.highScores[stg.id] / 60)}分{(metaState.highScores[stg.id] % 60).toString().padStart(2, '0')}秒</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 leading-snug">
                {stg.description}
              </p>

              {/* Special Mode Info or Boss List */}
              {stg.isEndless ? (
                <div className="bg-amber-950/40 border border-amber-800/60 p-2.5 rounded-xl text-xs flex flex-col gap-1 text-amber-200">
                  <div className="flex justify-between items-center font-bold">
                    <span>💰 金币掉落倍率:</span>
                    <span className="text-amber-400 font-mono text-xs">3.0x 超高爆率</span>
                  </div>
                  <div className="flex justify-between items-center font-bold">
                    <span>🏆 模式特性:</span>
                    <span className="text-emerald-400 font-mono text-xs">小怪密集，极速刷金</span>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 text-xs flex flex-col gap-1">
                  <span className="text-[10px] text-slate-500 font-bold uppercase">首领刷新时间点:</span>
                  {stg.bosses.map((b, i) => (
                    <div key={i} className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-300 font-medium">· {b.name}</span>
                      <span className="text-amber-400 font-mono">{Math.floor(b.spawnTime / 60)} 分钟</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Action */}
              {isUnlocked ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectStage(stg.id);
                    soundManager.playSlash();
                    onStartGame();
                  }}
                  className={`w-full py-2.5 sm:py-3 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95 shadow-md ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-emerald-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>{isSelected ? '立即出战 (START)' : '选择并出战'}</span>
                </button>
              ) : (
                <div className="w-full py-2 px-3 rounded-xl bg-rose-950/40 border border-rose-900/60 text-[11px] text-rose-300 font-bold flex items-center justify-center gap-1.5 text-center">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span>{stg.unlockCondition}</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
