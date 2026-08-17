import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, Skull, RotateCcw, Home, Coins, Swords, Clock, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface GameOverModalProps {
  isVictory: boolean;
  timeSec: number;
  kills: number;
  goldEarned: number;
  level: number;
  stageName: string;
  onRestart: () => void;
  onHome: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  isVictory,
  timeSec,
  kills,
  goldEarned,
  level,
  stageName,
  onRestart,
  onHome
}) => {
  useEffect(() => {
    if (isVictory) {
      soundManager.playChest();
    } else {
      soundManager.playHit();
    }
  }, [isVictory]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-slate-900 border-2 rounded-3xl p-6 shadow-2xl text-white text-center flex flex-col items-center gap-6 overflow-hidden relative"
        style={{ borderColor: isVictory ? '#f59e0b' : '#ef4444' }}
      >
        {/* Banner */}
        <div className="flex flex-col items-center gap-2">
          <div className="p-4 rounded-full bg-slate-800/80 border border-slate-700/80 shadow-inner">
            {isVictory ? (
              <Trophy className="w-12 h-12 text-amber-400 animate-bounce" />
            ) : (
              <Skull className="w-12 h-12 text-rose-500" />
            )}
          </div>

          <h2 className={`text-3xl font-black ${isVictory ? 'text-amber-300' : 'text-rose-400'}`}>
            {isVictory ? '通关胜利 VICTORY!' : '战斗失败 GAME OVER'}
          </h2>
          <p className="text-xs text-slate-400">关卡: {stageName}</p>
        </div>

        {/* Stats Grid */}
        <div className="w-full grid grid-cols-2 gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
          <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-900/80 border border-slate-800">
            <Clock className="w-4 h-4 text-sky-400" />
            <span className="text-[10px] text-slate-400">存活时长</span>
            <span className="font-mono font-bold text-slate-100">{formatTime(timeSec)}</span>
          </div>

          <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-900/80 border border-slate-800">
            <Swords className="w-4 h-4 text-rose-400" />
            <span className="text-[10px] text-slate-400">击杀敌方</span>
            <span className="font-mono font-bold text-rose-300">{kills}</span>
          </div>

          <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-900/80 border border-slate-800">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-[10px] text-slate-400">达到等级</span>
            <span className="font-mono font-bold text-purple-300">LV. {level}</span>
          </div>

          <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-slate-900/80 border border-slate-800">
            <Coins className="w-4 h-4 text-amber-400" />
            <span className="text-[10px] text-slate-400">收获金币</span>
            <span className="font-mono font-bold text-amber-300">+{goldEarned}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="w-full grid grid-cols-2 gap-3">
          <button
            onClick={onRestart}
            className="py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 transition active:scale-95 shadow-xl"
          >
            <RotateCcw className="w-4 h-4" />
            <span>再次挑战</span>
          </button>

          <button
            onClick={onHome}
            className="py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-sm flex items-center justify-center gap-2 transition active:scale-95"
          >
            <Home className="w-4 h-4" />
            <span>主菜单</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
