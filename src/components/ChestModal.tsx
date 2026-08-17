import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ActiveUpgradeOption } from '../types';
import { Gift, Sparkles, Coins, Check } from 'lucide-react';
import { soundManager } from '../utils/audio';
import { GAME_ASSETS } from '../utils/gameAssets';

interface ChestModalProps {
  upgrades: ActiveUpgradeOption[];
  goldReward: number;
  onClose: () => void;
}

export const ChestModal: React.FC<ChestModalProps> = ({
  upgrades,
  goldReward,
  onClose
}) => {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpened(true);
      soundManager.playChest();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full max-w-md bg-slate-900 border-2 border-amber-500 rounded-3xl p-6 shadow-2xl text-white text-center flex flex-col items-center gap-6"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 animate-spin" /> BOSS 宝藏箱 TREASURE CHEST
          </span>
          <h2 className="text-2xl font-black text-amber-200">获得神秘宝藏奖励！</h2>
        </div>

        {/* Chest Animation Box */}
        <div className="relative my-2">
          <motion.div
            animate={opened ? { scale: [1, 1.15, 1], rotate: [0, -4, 4, 0] } : { scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: opened ? 0 : Infinity, duration: 1 }}
            className="w-24 h-24 filter drop-shadow-2xl flex items-center justify-center"
          >
            <img
              src={GAME_ASSETS.chest}
              alt="Treasure Chest"
              className="w-full h-full object-contain filter drop-shadow-lg"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {opened && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute -top-3 -right-3 px-3 py-1 bg-amber-500 text-slate-950 font-black rounded-full text-xs shadow-lg"
            >
              +{upgrades.length} 技能!
            </motion.div>
          )}
        </div>

        {/* Revealed Rewards */}
        {opened && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full flex flex-col gap-3"
          >
            {/* Skills */}
            {upgrades.map((upg, idx) => (
              <div
                key={upg.id + idx}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-800 border border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{upg.icon}</span>
                  <div className="text-left">
                    <div className="font-bold text-sm text-amber-300">{upg.name}</div>
                    <div className="text-xs text-slate-400">{upg.description}</div>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40 shrink-0">
                  LV. {upg.currentLevel + 1}
                </span>
              </div>
            ))}

            {/* Gold */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 font-bold">
              <div className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-amber-400" />
                <span>金币奖励</span>
              </div>
              <span className="text-lg">+{goldReward}</span>
            </div>

            <button
              onClick={onClose}
              className="mt-3 w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black text-base transition active:scale-95 shadow-xl flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              <span>收取奖励并继续</span>
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
