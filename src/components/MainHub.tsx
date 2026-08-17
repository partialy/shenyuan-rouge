import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Sparkles,
  Swords,
  BookOpen,
  Coins,
  Volume2,
  VolumeX,
  Music,
  Settings,
  X,
  Flame,
  ChevronLeft,
  ChevronRight,
  Shield,
  Zap,
  Heart,
  Crosshair,
  MapPin,
  Gift,
  Trophy,
  Lock,
  Compass
} from 'lucide-react';
import { MetaPlayerState } from '../types';
import { CHARACTERS } from '../data/characters';
import { STAGES } from '../data/stages';
import { WEAPONS } from '../data/weapons';
import { calculateSpentTalentPoints, MAX_TALENT_POINTS } from '../data/talentTree';
import { soundManager } from '../utils/audio';
import { GAME_ASSETS } from '../utils/gameAssets';
import { HeroSelect } from './HeroSelect';
import { TalentShop } from './TalentShop';
import { StageSelect } from './StageSelect';
import { BestiaryModal } from './BestiaryModal';

export type MainHubTab = 'heroes' | 'talents' | 'battle' | 'stages' | 'bestiary';

interface MainHubProps {
  metaState: MetaPlayerState;
  selectedHeroId: string;
  selectedStageId: string;
  onSelectHero: (heroId: string) => void;
  onSelectStage: (stageId: string) => void;
  onUnlockHero: (heroId: string) => void;
  onUpgradeTalent: (upgradeId: string) => void;
  onOpenAttributes: () => void;
  onOpenProfile?: () => void;
  onStartGame: () => void;
  onAddGold?: (amt: number) => void;
}

export const MainHub: React.FC<MainHubProps> = ({
  metaState,
  selectedHeroId,
  selectedStageId,
  onSelectHero,
  onSelectStage,
  onUnlockHero,
  onUpgradeTalent,
  onOpenAttributes,
  onOpenProfile,
  onStartGame,
  onAddGold
}) => {
  const [activeTab, setActiveTab] = useState<MainHubTab>('battle');
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [isMuted, setIsMuted] = useState(soundManager.isMuted());
  const [isBgmMuted, setIsBgmMuted] = useState(soundManager.isBgmMuted());
  const [dailyClaimed, setDailyClaimed] = useState(false);
  const [claimRewardText, setClaimRewardText] = useState<string | null>(null);

  const totalPoints = metaState.totalTalentPoints || MAX_TALENT_POINTS;
  const spentPoints = calculateSpentTalentPoints(metaState.talentTree || {});
  const availableTalentPoints = Math.max(0, totalPoints - spentPoints);

  // Find selected hero or fallback
  const heroIndex = CHARACTERS.findIndex((c) => c.id === selectedHeroId);
  const hero = CHARACTERS[heroIndex !== -1 ? heroIndex : 0];
  const isHeroUnlocked = metaState.unlockedCharacters.includes(hero.id);

  // Find selected stage
  const stage = STAGES.find((s) => s.id === selectedStageId) || STAGES[0];
  const starterWeapon = WEAPONS[hero.startingWeaponId];

  // Calculate meta talent total investment
  const totalTalentLevels: number = Object.values(metaState.upgrades).reduce<number>(
    (acc, lvl) => acc + (Number(lvl) || 0),
    0
  );
  const playerLevel = 1 + Math.floor(metaState.totalKills / 120) + totalTalentLevels;

  // Sound toggle
  const toggleMute = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  // Switch hero in center carousel
  const handlePrevHero = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playButtonClick();
    const prevIdx = (heroIndex - 1 + CHARACTERS.length) % CHARACTERS.length;
    onSelectHero(CHARACTERS[prevIdx].id);
  };

  const handleNextHero = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playButtonClick();
    const nextIdx = (heroIndex + 1) % CHARACTERS.length;
    onSelectHero(CHARACTERS[nextIdx].id);
  };

  // Claim lucky daily supply box
  const handleClaimDailyChest = () => {
    if (dailyClaimed) return;
    soundManager.playLevelUp();
    const reward = Math.floor(Math.random() * 150) + 100;
    if (onAddGold) {
      onAddGold(reward);
    }
    setDailyClaimed(true);
    setClaimRewardText(`+${reward} 金币 补给到账！`);
    setTimeout(() => {
      setClaimRewardText(null);
    }, 2800);
  };

  // Handle Tab Switch
  const handleTabChange = (tab: MainHubTab) => {
    if (tab === activeTab) return;
    soundManager.playButtonClick();
    setActiveTab(tab);
  };

  return (
    <div className="w-full h-[100dvh] max-h-[100dvh] bg-slate-950 text-white flex flex-col justify-between relative overflow-hidden select-none">
      {/* Dynamic Background Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,_var(--tw-gradient-stops))] from-indigo-950/40 via-slate-950 to-black pointer-events-none" />

      {/* Spotlight Beam onto Hero (when on battle tab) */}
      {activeTab === 'battle' && (
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[340px] sm:w-[500px] h-[480px] blur-[100px] rounded-full pointer-events-none opacity-40 transition-all duration-700"
          style={{ backgroundColor: hero.avatarColor }}
        />
      )}

      {/* Grid Pattern Floor */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_bottom,transparent_0%,rgba(15,23,42,0.8)_100%)] pointer-events-none" />

      {/* ================= 1. PERSISTENT TOP STATUS BAR (全局常驻顶栏) ================= */}
      <header className="w-full max-w-2xl mx-auto px-3.5 pt-3 sm:pt-4 z-30 shrink-0">
        <div className="flex items-center justify-between gap-2">
          {/* Player Profile & Level (tap -> opens full hero attributes overview) */}
          <div
            onClick={() => {
              soundManager.playButtonClick();
              if (onOpenProfile) {
                onOpenProfile();
              } else {
                handleTabChange('heroes');
              }
            }}
            className="flex items-center gap-2.5 bg-slate-900/90 backdrop-blur-md border border-slate-800/90 rounded-2xl px-2.5 sm:px-3 py-1.5 shadow-lg cursor-pointer hover:border-slate-700 active:scale-95 transition"
            title="查看当前全部属性"
          >
            <div
              className="w-9 h-9 rounded-xl border flex items-center justify-center p-0.5 shrink-0 overflow-hidden shadow-inner"
              style={{ backgroundColor: `${hero.avatarColor}25`, borderColor: hero.avatarColor }}
            >
              <img
                src={GAME_ASSETS[hero.spriteType || hero.id]}
                alt={hero.name}
                className="w-full h-full object-contain filter drop-shadow-sm"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-black text-slate-100 tracking-wide">
                  勇者 Lv.{playerLevel}
                </span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  深渊先锋
                </span>
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                战力: {(playerLevel * 35 + totalTalentLevels * 50).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Right Counters: Gold & Kills & Settings */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Gold Counter (tap -> switches to talents tab) */}
            <div
              onClick={() => handleTabChange('talents')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-slate-900/90 backdrop-blur-md border border-amber-500/30 text-amber-300 font-bold font-mono text-xs shadow-md cursor-pointer hover:border-amber-400 active:scale-95 transition"
              title="金币天赋"
            >
              <Coins className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>{metaState.gold.toLocaleString()}</span>
            </div>

            {/* Total Kills Pill (tap -> switches to bestiary) */}
            <div
              onClick={() => handleTabChange('bestiary')}
              className="hidden xs:flex items-center gap-1.5 px-2 py-1 rounded-xl bg-slate-900/90 backdrop-blur-md border border-rose-500/30 text-rose-300 font-bold font-mono text-xs shadow-md cursor-pointer hover:border-rose-400 active:scale-95 transition"
              title="查看怪物图鉴"
            >
              <Trophy className="w-3.5 h-3.5 text-rose-400 shrink-0" />
              <span>{metaState.totalKills.toLocaleString()}</span>
            </div>

            {/* Settings Button */}
            <button
              onClick={() => {
                soundManager.playButtonClick();
                setShowSettingsModal(true);
              }}
              className="p-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-slate-300 hover:text-white transition active:scale-95 shadow-md cursor-pointer flex items-center justify-center"
              title="系统设置"
            >
              <Settings className="w-4 h-4 text-slate-300 hover:text-white" />
            </button>
          </div>
        </div>
      </header>

      {/* ================= 2. MAIN ACTIVE TAB CONTAINER (内容展示区域) ================= */}
      <div className="w-full flex-1 overflow-y-auto overflow-x-hidden min-h-0 z-10 relative flex flex-col">
        <AnimatePresence mode="wait">
          {/* TAB 1: HEROES (英雄名册) */}
          {activeTab === 'heroes' && (
            <motion.div
              key="heroes"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full h-full"
            >
              <HeroSelect
                selectedHeroId={selectedHeroId}
                metaState={metaState}
                onSelectHero={onSelectHero}
                onUnlockHero={onUnlockHero}
              />
            </motion.div>
          )}

          {/* TAB 2: TALENTS (金币永久天赋) */}
          {activeTab === 'talents' && (
            <motion.div
              key="talents"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.18 }}
              className="w-full h-full"
            >
              <TalentShop
                metaState={metaState}
                onUpgrade={onUpgradeTalent}
                onSwitchToAttributes={onOpenAttributes}
              />
            </motion.div>
          )}

          {/* TAB 3: BATTLE / MAIN LOBBY (大厅出战核心) */}
          {activeTab === 'battle' && (
            <motion.div
              key="battle"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-2xl mx-auto flex-1 flex flex-col justify-between px-3 py-2 min-h-0 relative"
            >
              {/* Floating Side Action Badges */}
              <div className="w-full flex items-start justify-between gap-2 pt-1">
                {/* Left Side: Current Map Entrance Card -> Click opens Stage Selection */}
                <motion.div
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleTabChange('stages')}
                  className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-800 hover:border-emerald-400/60 cursor-pointer shadow-xl group transition-all"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0 border border-slate-700 shadow-inner"
                    style={{ backgroundColor: stage.bgTileColor }}
                  >
                    {stage.isEndless ? '💰' : stage.theme === 'lava' ? '🌋' : stage.theme === 'necropolis' ? '☠️' : '🌲'}
                  </div>
                  <div className="flex flex-col text-left">
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-emerald-400 font-bold">出战关卡</span>
                      <Compass className="w-2.5 h-2.5 text-emerald-400" />
                    </div>
                    <div className="text-xs font-black text-slate-100 group-hover:text-emerald-300 transition-colors truncate max-w-[90px] sm:max-w-[120px]">
                      {stage.name}
                    </div>
                  </div>
                </motion.div>

                {/* Right Side: Daily Supply Chest */}
                <motion.div
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClaimDailyChest}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl backdrop-blur-md border shadow-xl cursor-pointer transition-all ${
                    dailyClaimed
                      ? 'bg-slate-900/70 border-slate-800 text-slate-400'
                      : 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border-amber-500/50 text-amber-300 animate-pulse'
                  }`}
                >
                  <Gift className={`w-4 h-4 ${dailyClaimed ? 'text-slate-500' : 'text-amber-400'}`} />
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-bold uppercase tracking-wider">
                      {dailyClaimed ? '已领取' : '每日补给'}
                    </span>
                    <span className="text-[11px] font-black">{dailyClaimed ? '明日再来' : '免费金币'}</span>
                  </div>
                </motion.div>
              </div>

              {/* Claim Text Toast Alert */}
              <AnimatePresence>
                {claimRewardText && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                    className="absolute top-12 left-1/2 -translate-x-1/2 z-30 px-4 py-2 rounded-2xl bg-amber-500 text-slate-950 font-black text-xs shadow-2xl flex items-center gap-1.5 border-2 border-white"
                  >
                    <Coins className="w-4 h-4" />
                    <span>{claimRewardText}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* --- CENTER HERO PEDESTAL & SPOTLIGHT (人物居中展示台) --- */}
              <div className="flex-1 flex flex-col items-center justify-center relative my-auto">
                {/* Left / Right Carousel Arrow Switchers */}
                <button
                  onClick={handlePrevHero}
                  className="absolute left-0 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white flex items-center justify-center shadow-2xl z-20 active:scale-90 transition backdrop-blur-sm cursor-pointer"
                  title="上一个英雄"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={handleNextHero}
                  className="absolute right-0 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white flex items-center justify-center shadow-2xl z-20 active:scale-90 transition backdrop-blur-sm cursor-pointer"
                  title="下一个英雄"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>

                {/* Hero Figure Container */}
                <div
                  onClick={() => handleTabChange('heroes')}
                  className="relative flex flex-col items-center cursor-pointer group"
                >
                  {/* Pedestal Base Ring */}
                  <div className="absolute -bottom-4 w-44 sm:w-56 h-14 rounded-[100%] border-2 border-slate-700/60 bg-gradient-to-t from-slate-900 via-slate-800/60 to-transparent shadow-[0_0_30px_rgba(0,0,0,0.8)] pointer-events-none flex items-center justify-center">
                    <div
                      className="w-36 sm:w-48 h-8 rounded-[100%] border opacity-50 animate-pulse"
                      style={{ borderColor: hero.avatarColor, boxShadow: `0 0 20px ${hero.avatarColor}40` }}
                    />
                  </div>

                  {/* Character Graphic with Float */}
                  <motion.div
                    key={hero.id}
                    initial={{ scale: 0.85, opacity: 0, y: 10 }}
                    animate={{
                      scale: 1,
                      opacity: 1,
                      y: [0, -8, 0]
                    }}
                    transition={{
                      y: { repeat: Infinity, duration: 3, ease: 'easeInOut' },
                      scale: { duration: 0.25 },
                      opacity: { duration: 0.25 }
                    }}
                    className="w-36 h-36 sm:w-44 sm:h-44 relative flex items-center justify-center z-10 drop-shadow-[0_15px_25px_rgba(0,0,0,0.7)]"
                  >
                    <img
                      src={GAME_ASSETS[hero.spriteType || hero.id]}
                      alt={hero.name}
                      className="w-full h-full object-contain filter drop-shadow-2xl"
                      referrerPolicy="no-referrer"
                    />

                    {/* Lock state badge if not unlocked */}
                    {!isHeroUnlocked && (
                      <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs rounded-full flex flex-col items-center justify-center text-amber-300 font-bold gap-1 border-2 border-amber-500/50">
                        <Lock className="w-7 h-7 text-amber-400" />
                        <span className="text-xs font-mono">{hero.unlockCost} 金币解锁</span>
                      </div>
                    )}
                  </motion.div>

                  {/* Hero Info Plaque */}
                  <div className="flex flex-col items-center gap-1 mt-2 z-10 text-center">
                    <div className="flex items-center gap-2">
                      <span className="text-lg sm:text-xl font-black tracking-wide text-white drop-shadow-md">
                        {hero.name}
                      </span>
                      <span
                        className="px-2 py-0.5 text-[10px] font-extrabold rounded-full border"
                        style={{
                          backgroundColor: `${hero.avatarColor}20`,
                          borderColor: `${hero.avatarColor}60`,
                          color: hero.avatarColor
                        }}
                      >
                        {hero.title}
                      </span>
                    </div>

                    {/* Starter Weapon & Skill Badges */}
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] text-slate-300">
                        <span>{starterWeapon ? starterWeapon.icon : '⚔️'}</span>
                        <span className="font-bold">{starterWeapon ? starterWeapon.name : '初始武器'}</span>
                      </div>

                      <div className="flex items-center gap-1 px-2 py-0.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[10px] text-purple-300">
                        <span>{hero.ultimate.icon}</span>
                        <span className="font-bold">{hero.ultimate.name}</span>
                      </div>
                    </div>

                    {/* Hero Stats Mini Ribbon */}
                    <div className="flex items-center gap-3 mt-1.5 px-3 py-1 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[10px] text-slate-400">
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3 text-rose-400" />
                        <span className="font-bold text-slate-200">{hero.baseStats.maxHp}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-3 h-3 text-emerald-400" />
                        <span className="font-bold text-slate-200">{hero.baseStats.moveSpeed}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Crosshair className="w-3 h-3 text-amber-400" />
                        <span className="font-bold text-slate-200">{Math.round(hero.baseStats.damageMult * 100)}%</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="w-3 h-3 text-sky-400" />
                        <span className="font-bold text-slate-200">{hero.baseStats.armor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* --- CENTER-BOTTOM BATTLE LAUNCH HUB --- */}
              <div className="w-full flex flex-col items-center gap-2 pb-2 z-20">
                {/* Attributes Enhancement Fast Jump Card */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundManager.playButtonClick();
                    onOpenAttributes();
                  }}
                  className="flex items-center justify-between w-full max-w-sm px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-950/80 via-slate-900 to-slate-900/90 hover:from-purple-900/80 hover:to-slate-800 border border-purple-500/40 text-xs text-purple-200 transition shadow-lg cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                      <Zap className="w-3.5 h-3.5 fill-purple-400 text-purple-300" />
                    </div>
                    <div className="flex flex-col items-start text-left">
                      <span className="font-black text-slate-100 text-[11px] flex items-center gap-1">
                        属性强化天赋
                        <span className="text-[9px] px-1 py-0.2 rounded bg-purple-500/30 text-purple-300 font-mono">
                          {availableTalentPoints} 点可用
                        </span>
                      </span>
                      <span className="text-[10px] text-slate-400">4 条专精路线 · 随时免费重置</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-purple-300 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    进入强化 &gt;
                  </span>
                </motion.button>

                {/* Stage Info Line -> Clicking opens map select */}
                <div
                  onClick={() => handleTabChange('stages')}
                  className="flex items-center justify-between w-full max-w-sm px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs cursor-pointer transition shadow-md"
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[11px] text-slate-400">当前战役:</span>
                    <span className="font-bold text-slate-100">{stage.name}</span>
                  </div>
                  <span className="text-[10px] text-amber-400 font-bold hover:underline">选择地图 &gt;</span>
                </div>

                {/* Mega Battle Button -> Directly goes to map selection to choose and launch */}
                <div className="relative w-full max-w-sm">
                  {/* Pulsing Backlight Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 rounded-3xl blur-md opacity-60 animate-pulse pointer-events-none" />

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      soundManager.playSlash();
                      // Requirement 1: 点击出战后进入地图选择
                      handleTabChange('stages');
                    }}
                    className="relative w-full py-3.5 sm:py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-black text-xl sm:text-2xl tracking-wider shadow-2xl flex items-center justify-center gap-3 cursor-pointer border border-yellow-200/80"
                  >
                    <div className="p-1 rounded-lg bg-slate-950/10">
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-slate-950" />
                    </div>
                    <span>出 战 (BATTLE)</span>
                    <Flame className="w-5 h-5 text-amber-950 animate-bounce" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: STAGES (关卡地图选择) */}
          {activeTab === 'stages' && (
            <motion.div
              key="stages"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.18 }}
              className="w-full h-full"
            >
              <StageSelect
                selectedStageId={selectedStageId}
                metaState={metaState}
                onSelectStage={onSelectStage}
                onStartGame={onStartGame}
              />
            </motion.div>
          )}

          {/* TAB 5: BESTIARY (怪物图鉴) */}
          {activeTab === 'bestiary' && (
            <motion.div
              key="bestiary"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.18 }}
              className="w-full h-full"
            >
              <BestiaryModal
                totalKills={metaState.totalKills}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ================= 3. PERSISTENT MOBILE BOTTOM NAVIGATION DOCK (全局常驻底栏) ================= */}
      <nav className="w-full bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 px-2 sm:px-3 py-1.5 z-40 shrink-0">
        <div className="max-w-lg mx-auto grid grid-cols-5 gap-1">
          {/* 1. 英雄 (Heroes) */}
          <button
            onClick={() => handleTabChange('heroes')}
            className={`flex flex-col items-center justify-center py-1 rounded-xl active:scale-90 transition group cursor-pointer ${
              activeTab === 'heroes' ? 'text-sky-400' : 'text-slate-400 hover:text-sky-300'
            }`}
          >
            <div
              className={`relative p-1 rounded-lg transition ${
                activeTab === 'heroes' ? 'bg-sky-500/15 border border-sky-500/40 shadow-inner' : 'group-hover:bg-slate-900'
              }`}
            >
              <Swords className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-tight mt-0.5">英雄</span>
            {activeTab === 'heroes' && <div className="w-1 h-1 rounded-full bg-sky-400 mt-0.5" />}
          </button>

          {/* 2. 金币天赋 (Gold Talents) */}
          <button
            onClick={() => handleTabChange('talents')}
            className={`flex flex-col items-center justify-center py-1 rounded-xl active:scale-90 transition group cursor-pointer relative ${
              activeTab === 'talents' ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'
            }`}
          >
            <div
              className={`relative p-1 rounded-lg transition ${
                activeTab === 'talents' ? 'bg-amber-500/15 border border-amber-500/40 shadow-inner' : 'group-hover:bg-slate-900'
              }`}
            >
              <Coins className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-tight mt-0.5">金币天赋</span>
            {activeTab === 'talents' && <div className="w-1 h-1 rounded-full bg-amber-400 mt-0.5" />}
          </button>

          {/* 3. 出战大厅 (Battle / Home Tab) */}
          <button
            onClick={() => handleTabChange('battle')}
            className={`flex flex-col items-center justify-center py-1 rounded-xl active:scale-90 transition group cursor-pointer relative ${
              activeTab === 'battle' ? 'text-amber-400' : 'text-slate-400 hover:text-amber-300'
            }`}
          >
            <div
              className={`relative p-1 rounded-xl transition ${
                activeTab === 'battle'
                  ? 'bg-amber-500/20 border border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.3)]'
                  : 'group-hover:bg-slate-900'
              }`}
            >
              <Flame className={`w-4 h-4 sm:w-5 sm:h-5 ${activeTab === 'battle' ? 'text-amber-400 animate-pulse' : ''}`} />
            </div>
            <span className="text-[9px] sm:text-[10px] font-extrabold tracking-tight mt-0.5">出战</span>
            {activeTab === 'battle' && <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-0.5" />}
          </button>

          {/* 4. 属性强化 (Attribute Strengthening - Standalone Activity Page) */}
          <button
            onClick={() => {
              soundManager.playButtonClick();
              onOpenAttributes();
            }}
            className="flex flex-col items-center justify-center py-1 rounded-xl active:scale-90 transition group cursor-pointer relative text-slate-400 hover:text-purple-300"
          >
            <div className="relative p-1 rounded-lg transition group-hover:bg-slate-900">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400 group-hover:text-purple-300 transition" />
              {/* Highlight dot if unused talent points */}
              {availableTalentPoints > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-purple-400" />
              )}
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-tight mt-0.5 text-slate-400 group-hover:text-purple-300 transition">
              属性强化
            </span>
          </button>

          {/* 5. 图鉴 (Bestiary) */}
          <button
            onClick={() => handleTabChange('bestiary')}
            className={`flex flex-col items-center justify-center py-1 rounded-xl active:scale-90 transition group cursor-pointer ${
              activeTab === 'bestiary' ? 'text-indigo-400' : 'text-slate-400 hover:text-indigo-300'
            }`}
          >
            <div
              className={`relative p-1 rounded-lg transition ${
                activeTab === 'bestiary' ? 'bg-indigo-500/15 border border-indigo-500/40 shadow-inner' : 'group-hover:bg-slate-900'
              }`}
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-tight mt-0.5">图鉴</span>
            {activeTab === 'bestiary' && <div className="w-1 h-1 rounded-full bg-indigo-400 mt-0.5" />}
          </button>
        </div>
      </nav>

      {/* ================= 4. SETTINGS MODAL (系统设置弹窗) ================= */}
      <AnimatePresence>
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-700/80 rounded-3xl p-5 shadow-2xl text-white flex flex-col gap-4"
            >
              {/* Modal Header */}
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-300">
                    <Settings className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-slate-100">游戏设置</h3>
                    <p className="text-[11px] text-slate-400">音频与系统选项</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    soundManager.playButtonClick();
                    setShowSettingsModal(false);
                  }}
                  className="p-1.5 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sound & Music Controls */}
              <div className="flex flex-col gap-2.5">
                {/* SFX Toggle */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border ${!isMuted ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                      {!isMuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">音效 (SFX)</div>
                      <div className="text-[10px] text-slate-400">攻击、受击及拾取音效</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const muted = soundManager.toggleMute();
                      setIsMuted(muted);
                      if (!muted) soundManager.playButtonClick();
                    }}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                      !isMuted
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-md'
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {!isMuted ? '已开启' : '已静音'}
                  </button>
                </div>

                {/* BGM Toggle */}
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className={`p-2 rounded-xl border ${!isBgmMuted ? 'bg-sky-500/20 text-sky-400 border-sky-500/40' : 'bg-slate-800 text-slate-500 border-slate-700'}`}>
                      <Music className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-200">背景音乐 (BGM)</div>
                      <div className="text-[10px] text-slate-400">复古8-Bit局内战斗音乐</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const bgmMuted = soundManager.toggleBgmMute();
                      setIsBgmMuted(bgmMuted);
                      soundManager.playButtonClick();
                    }}
                    className={`px-3 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer ${
                      !isBgmMuted
                        ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md'
                        : 'bg-slate-800 text-slate-400 border border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {!isBgmMuted ? '已开启' : '已静音'}
                  </button>
                </div>
              </div>

              {/* Game Version Info */}
              <div className="p-3 rounded-2xl bg-slate-950/40 border border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                <span>当前版本</span>
                <span className="font-mono font-bold text-slate-300">v1.3.0 · 深渊幸存者</span>
              </div>

              {/* Close Button */}
              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  setShowSettingsModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition active:scale-98 cursor-pointer"
              >
                确定
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
