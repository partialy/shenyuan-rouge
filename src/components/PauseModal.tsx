import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Home, Volume2, VolumeX, Music } from 'lucide-react';
import { PlayerWeaponState, PlayerPassiveState } from '../types';
import { WEAPONS } from '../data/weapons';
import { PASSIVES } from '../data/passives';
import { soundManager } from '../utils/audio';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
  timeSec: number;
  kills: number;
  gold: number;
  weapons: PlayerWeaponState[];
  passives: PlayerPassiveState[];
  characterName?: string;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  onResume,
  onRestart,
  onHome,
  timeSec,
  kills,
  gold,
  weapons,
  passives
}) => {
  const [isMuted, setIsMuted] = useState(soundManager.isMuted());
  const [isBgmMuted, setIsBgmMuted] = useState(soundManager.isBgmMuted());

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
    if (!muted) soundManager.playButtonClick();
  };

  const toggleBgmMute = () => {
    const bgmMuted = soundManager.toggleBgmMute();
    setIsBgmMuted(bgmMuted);
    soundManager.playButtonClick();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md h-[80vh] max-h-[80vh] bg-slate-900 border border-slate-700/90 rounded-3xl p-4 sm:p-5 shadow-2xl text-white flex flex-col gap-3"
      >
        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-800 pb-2.5 shrink-0">
          <div>
            <h2 className="text-xl font-black text-amber-400">暂停</h2>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Music Toggle (Icon only, Colored when active, Gray when muted) */}
            <button
              onClick={toggleBgmMute}
              title={isBgmMuted ? "开启背景音乐" : "关闭背景音乐"}
              className={`p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
                !isBgmMuted
                  ? 'bg-sky-500/20 border-sky-500/50 text-sky-400 shadow-sm'
                  : 'bg-slate-800/60 border-slate-700/60 text-slate-500'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            {/* SFX Toggle (Icon only, Colored when active, Gray when muted) */}
            <button
              onClick={toggleMute}
              title={isMuted ? "开启音效" : "关闭音效"}
              className={`p-2 rounded-xl border transition cursor-pointer flex items-center justify-center ${
                !isMuted
                  ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400 shadow-sm'
                  : 'bg-slate-800/60 border-slate-700/60 text-slate-500'
              }`}
            >
              {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Current Run Stats (Compact) */}
        <div className="grid grid-cols-3 gap-2 bg-slate-950/70 p-2 sm:p-2.5 rounded-2xl border border-slate-800 text-center shrink-0">
          <div>
            <div className="text-[10px] text-slate-400">存活时间</div>
            <div className="text-sm sm:text-base font-black text-slate-100 font-mono">{formatTime(timeSec)}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">击杀怪物</div>
            <div className="text-sm sm:text-base font-black text-rose-400 font-mono">{kills}</div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400">赚取金币</div>
            <div className="text-sm sm:text-base font-black text-amber-400 font-mono">+{gold}</div>
          </div>
        </div>

        {/* Middle Scrollable Section for Skills & Passives */}
        <div className="flex-1 overflow-y-auto min-h-0 pr-1 flex flex-col gap-3 custom-scrollbar">
          {/* Equipped Weapons / Skills */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-xs font-bold text-slate-300">技能 ({weapons.length})</h3>
            </div>
            {weapons.length === 0 ? (
              <div className="text-center py-2 text-[11px] text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800/60">
                暂无技能
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {weapons.map((pw) => {
                  const def = WEAPONS[pw.id];
                  if (!def) return null;
                  const currentDesc = def.levels[Math.min(Math.max(0, pw.level - 1), def.levels.length - 1)]?.description || '';
                  return (
                    <div
                      key={pw.id}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="text-lg shrink-0">{def.icon}</span>
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <span className="font-bold text-slate-200 truncate">{def.name}</span>
                          {currentDesc && (
                            <span className="text-[10px] text-slate-400 truncate hidden xs:inline">{currentDesc}</span>
                          )}
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                        LV.{pw.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Equipped Passives / Attributes */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-xs font-bold text-slate-300">属性 ({passives.length})</h3>
            </div>
            {passives.length === 0 ? (
              <div className="text-center py-2 text-[11px] text-slate-500 bg-slate-950/40 rounded-xl border border-slate-800/60">
                暂无强化属性
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {passives.map((ps) => {
                  const def = PASSIVES[ps.id];
                  if (!def) return null;
                  return (
                    <div
                      key={ps.id}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="text-lg shrink-0">{def.icon}</span>
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <span className="font-bold text-slate-200 truncate">{def.name}</span>
                          <span className="text-[10px] text-slate-400 truncate hidden xs:inline">{def.description}</span>
                        </div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shrink-0">
                        LV.{ps.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons (Icons Only, No Text) */}
        <div className="grid grid-cols-3 gap-2.5 pt-1 shrink-0 border-t border-slate-800">
          <button
            onClick={() => {
              soundManager.playButtonClick();
              onResume();
            }}
            title="继续游戏"
            className="py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black flex items-center justify-center transition active:scale-95 shadow-lg cursor-pointer"
          >
            <Play className="w-5 h-5 fill-slate-950" />
          </button>

          <button
            onClick={() => {
              soundManager.playButtonClick();
              onRestart();
            }}
            title="重新开始"
            className="py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 flex items-center justify-center transition active:scale-95 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              soundManager.playButtonClick();
              onHome();
            }}
            title="返回主页"
            className="py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-rose-400 hover:text-rose-300 flex items-center justify-center transition active:scale-95 cursor-pointer"
          >
            <Home className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

