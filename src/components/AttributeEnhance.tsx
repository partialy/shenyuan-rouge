import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  RotateCcw,
  Lock,
  Check,
  Zap,
  ChevronRight,
  Layers,
  ArrowUp,
  AlertCircle,
  TrendingUp
} from 'lucide-react';
import { TalentPath, TalentNode, MetaPlayerState } from '../types';
import {
  TALENT_PATHS,
  MAX_TALENT_POINTS,
  calculateSpentTalentPoints,
  calculateAggregatedTalentStats
} from '../data/talentTree';
import { soundManager } from '../utils/audio';

interface AttributeEnhanceProps {
  metaState: MetaPlayerState;
  onUnlockTalentNode: (nodeId: string) => void;
  onResetTalentTree: () => void;
  onBack: () => void;
}

export const AttributeEnhance: React.FC<AttributeEnhanceProps> = ({
  metaState,
  onUnlockTalentNode,
  onResetTalentTree,
  onBack
}) => {
  const [selectedPathId, setSelectedPathId] = useState<string>('survival');
  const [selectedNodeModal, setSelectedNodeModal] = useState<TalentNode | null>(null);
  const [showStatsOverview, setShowStatsOverview] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Safe fallback for talentTree
  const talentTree = metaState.talentTree || {};
  const totalTalentPoints = metaState.totalTalentPoints || MAX_TALENT_POINTS;
  const spentPoints = calculateSpentTalentPoints(talentTree);
  const availablePoints = Math.max(0, totalTalentPoints - spentPoints);

  const currentPath = TALENT_PATHS.find((p) => p.id === selectedPathId) || TALENT_PATHS[0];
  const aggregatedStats = calculateAggregatedTalentStats(talentTree);

  // Get level of a node
  const getNodeLevel = (nodeId: string): number => {
    const raw = talentTree[nodeId];
    if (typeof raw === 'boolean') return raw ? 1 : 0;
    return Number(raw) || 0;
  };

  // Node position coordinates on the canvas (percentages for Z-curve upward tree for 4 tiers)
  // Tier 1 at bottom, Tier 4 at apex top
  const nodePositions: Record<number, { x: number; y: number }> = {
    1: { x: 32, y: 78 }, // Tier 1: Bottom-left
    2: { x: 68, y: 56 }, // Tier 2: Mid-right
    3: { x: 32, y: 34 }, // Tier 3: Mid-left
    4: { x: 50, y: 12 }  // Tier 4: Apex top-center
  };

  // Check if a node is fully maxed
  const isNodeMaxed = (node: TalentNode) => {
    const level = getNodeLevel(node.id);
    return level >= node.maxLevel;
  };

  // Check if a node is unlocked (level >= 1)
  const isNodeUnlocked = (node: TalentNode) => {
    return getNodeLevel(node.id) > 0;
  };

  // Check if prerequisite is met
  const isPrerequisiteMet = (node: TalentNode) => {
    if (!node.requiresId) return true; // Tier 1 has no prerequisite
    return getNodeLevel(node.requiresId) > 0;
  };

  // Check if a node can be upgraded (prereq met & not yet at max level)
  const isNodeAvailableToUpgrade = (node: TalentNode) => {
    if (isNodeMaxed(node)) return false;
    return isPrerequisiteMet(node);
  };

  // Next level cost
  const getNextLevelCost = (node: TalentNode): number => {
    const currentLevel = getNodeLevel(node.id);
    if (currentLevel >= node.maxLevel) return 0;
    return node.levels[currentLevel]?.cost ?? 1;
  };

  // Check if player has enough points to upgrade
  const canAffordUpgrade = (node: TalentNode) => {
    const cost = getNextLevelCost(node);
    return availablePoints >= cost;
  };

  // Handle upgrade action
  const handleUpgrade = (node: TalentNode) => {
    if (!isNodeAvailableToUpgrade(node) || !canAffordUpgrade(node)) {
      soundManager.playHit();
      return;
    }
    soundManager.playLevelUp();
    onUnlockTalentNode(node.id);
  };

  // Count allocated points and max points in a path
  const getPathProgress = (path: TalentPath) => {
    let currentAllocated = 0;
    let maxAllocated = 0;
    for (const node of path.nodes) {
      const lvl = getNodeLevel(node.id);
      currentAllocated += lvl;
      maxAllocated += node.maxLevel;
    }
    return { count: currentAllocated, total: maxAllocated };
  };

  return (
    <div className="w-full h-full bg-slate-950 text-white flex flex-col relative select-none overflow-hidden">
      {/* 1. TOP ACTIVITY APP BAR (固定顶部导航栏) */}
      <header className="w-full bg-slate-900/95 backdrop-blur-xl border-b border-slate-800/90 shrink-0 z-30 px-3 sm:px-6 py-2.5 shadow-xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
          {/* Back Button: Single Chevron icon without background or border */}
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

          {/* Top Right Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundManager.playButtonClick();
                setShowStatsOverview(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-800/50 text-purple-200 text-xs font-bold transition active:scale-95 shadow-md cursor-pointer"
              title="查看已激活总属性"
            >
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              <span className="hidden sm:inline">总属性</span>
            </button>

            <button
              onClick={() => {
                soundManager.playButtonClick();
                setConfirmReset(true);
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 border border-rose-800/60 text-rose-300 hover:text-rose-100 text-xs font-bold transition active:scale-95 shadow-md cursor-pointer"
              title="重置所有点数"
            >
              <RotateCcw className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden xs:inline">重置</span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. ACTIVITY MAIN BODY CONTAINER (中间独立滚动区域) */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-3 sm:px-4 py-3 overflow-y-auto flex flex-col gap-3 min-h-0">
        {/* POINTS METER BAR */}
        <div className="w-full bg-slate-900/90 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-slate-800 shadow-xl flex items-center justify-between gap-3 z-20 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-yellow-600 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20 shrink-0">
              <Zap className="w-5 h-5 fill-slate-950" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold">可用天赋点:</span>
                <span className="text-base sm:text-lg font-black font-mono text-amber-300">
                  {availablePoints} <span className="text-xs text-slate-500">/ {totalTalentPoints}</span>
                </span>
              </div>
              <div className="text-[10px] text-slate-400 font-medium">
                已消耗: <strong className="text-purple-300 font-mono">{spentPoints}</strong> 点 (单路满级 10 点)
              </div>
            </div>
          </div>

          {/* Visual Point Indicator Dots */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800/80">
            {Array.from({ length: 10 }).map((_, i) => {
              const isFilled = i < spentPoints;
              return (
                <div
                  key={i}
                  className={`w-2.5 h-3.5 rounded-xs transition-all ${
                    isFilled ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'bg-slate-800'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* 3. ASCENDING TREE STAGE (往上延伸的 Z 字形天赋树舞台) */}
        <div className="w-full flex-1 min-h-[460px] sm:min-h-[520px] rounded-3xl bg-slate-950/90 border border-slate-800/90 relative overflow-hidden flex flex-col justify-between p-3 shadow-2xl">
          {/* Dynamic Glowing Aurora Background */}
          <div
            className="absolute inset-0 opacity-15 pointer-events-none transition-colors duration-700"
            style={{
              background: `radial-gradient(circle at 50% 50%, ${currentPath.themeColor} 0%, transparent 70%)`
            }}
          />

          {/* SVG CONNECTING PATHS (Z字形连接导轨) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
              <linearGradient id={`grad-${currentPath.id}`} x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor={currentPath.themeColor} stopOpacity="0.4" />
                <stop offset="100%" stopColor={currentPath.themeColor} stopOpacity="1" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Draw connecting lines between consecutive nodes */}
            {currentPath.nodes.slice(0, -1).map((node, idx) => {
              const nextNode = currentPath.nodes[idx + 1];
              const p1 = nodePositions[node.tier] || { x: 50, y: 80 };
              const p2 = nodePositions[nextNode.tier] || { x: 50, y: 20 };
              const isNode1Unlocked = isNodeUnlocked(node);
              const isNode2Unlocked = isNodeUnlocked(nextNode);
              const isConnectionUnlocked = isNode1Unlocked && isNode2Unlocked;
              const isConnectionNext = isNode1Unlocked && isNodeAvailableToUpgrade(nextNode);

              return (
                <g key={`line-${node.id}-${nextNode.id}`}>
                  {/* Background Track */}
                  <line
                    x1={`${p1.x}%`}
                    y1={`${p1.y}%`}
                    x2={`${p2.x}%`}
                    y2={`${p2.y}%`}
                    stroke={isConnectionUnlocked ? currentPath.themeColor : '#334155'}
                    strokeWidth={isConnectionUnlocked ? 4 : 2}
                    strokeDasharray={isConnectionUnlocked ? undefined : '5,5'}
                    strokeOpacity={isConnectionUnlocked ? 0.9 : 0.4}
                    filter={isConnectionUnlocked ? 'url(#glow)' : undefined}
                  />

                  {/* Animated energy pulse when available to next */}
                  {isConnectionNext && (
                    <line
                      x1={`${p1.x}%`}
                      y1={`${p1.y}%`}
                      x2={`${p2.x}%`}
                      y2={`${p2.y}%`}
                      stroke="#fbbf24"
                      strokeWidth={3}
                      strokeDasharray="4,6"
                      className="animate-pulse"
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* NODES (从下往上分布在 Z 字形曲线上) */}
          <div className="absolute inset-0 z-10 pointer-events-auto">
            {currentPath.nodes.map((node) => {
              const pos = nodePositions[node.tier] || { x: 50, y: 50 };
              const currentLevel = getNodeLevel(node.id);
              const isUnlocked = currentLevel > 0;
              const isMaxed = currentLevel >= node.maxLevel;
              const isAvailable = isNodeAvailableToUpgrade(node);
              const canAfford = canAffordUpgrade(node);
              const isApex = node.tier === currentPath.nodes.length;

              return (
                <div
                  key={node.id}
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  className="absolute flex flex-col items-center group cursor-pointer"
                  onClick={() => {
                    soundManager.playButtonClick();
                    setSelectedNodeModal(node);
                  }}
                >
                  {/* Node Main Orb */}
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    className={`relative rounded-2xl flex items-center justify-center transition-all ${
                      isApex ? 'w-14 h-14 sm:w-16 sm:h-16' : 'w-12 h-12 sm:w-14 sm:h-14'
                    } ${
                      isMaxed
                        ? 'shadow-lg shadow-emerald-500/20'
                        : isUnlocked
                        ? 'shadow-lg shadow-purple-500/20'
                        : isAvailable && canAfford
                        ? 'shadow-lg shadow-amber-500/40 animate-pulse'
                        : 'opacity-70'
                    }`}
                    style={{
                      backgroundColor: isUnlocked
                        ? '#0f172a'
                        : isAvailable
                        ? '#1e293b'
                        : '#090d16',
                      border: `2.5px solid ${
                        isMaxed
                          ? '#10b981'
                          : isUnlocked
                          ? currentPath.themeColor
                          : isAvailable && canAfford
                          ? '#fbbf24'
                          : isAvailable
                          ? '#64748b'
                          : '#334155'
                      }`
                    }}
                  >
                    {/* Glowing Ring when unlocked */}
                    {isUnlocked && (
                      <div
                        className="absolute -inset-1 rounded-2xl opacity-60 blur-[3px]"
                        style={{ backgroundColor: isMaxed ? '#10b981' : currentPath.themeColor }}
                      />
                    )}

                    {/* Icon */}
                    <span className={`relative z-10 ${isApex ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'}`}>
                      {node.icon}
                    </span>

                    {/* Top Badge: Level Progress (e.g. 1/2 or MAX) */}
                    <div
                      className="absolute -top-2 -left-2 text-[9px] font-mono font-black px-1.5 py-0.2 rounded-md border z-20 shadow"
                      style={{
                        backgroundColor: isMaxed ? '#10b981' : isUnlocked ? currentPath.themeColor : '#1e293b',
                        color: isUnlocked ? '#0f172a' : '#94a3b8',
                        borderColor: isMaxed ? '#10b981' : isUnlocked ? currentPath.themeColor : '#475569'
                      }}
                    >
                      {isMaxed ? 'MAX' : `${currentLevel}/${node.maxLevel}`}
                    </div>

                    {/* Bottom Status Badge */}
                    <div className="absolute -bottom-2 -right-2 z-20">
                      {isMaxed ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-md border border-white">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : isAvailable ? (
                        <div
                          className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono font-black border shadow-md flex items-center gap-0.5 ${
                            canAfford
                              ? 'bg-amber-400 text-slate-950 border-white animate-bounce'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          <TrendingUp className="w-2.5 h-2.5" />
                          <span>Lv.{currentLevel + 1}</span>
                        </div>
                      ) : isUnlocked ? (
                        <div className="w-5 h-5 rounded-full bg-slate-800 text-purple-300 flex items-center justify-center border border-purple-500/50">
                          <Check className="w-3 h-3" />
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full bg-slate-900 text-slate-500 flex items-center justify-center border border-slate-700">
                          <Lock className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  </motion.div>

                  {/* Floating Node Label */}
                  <div className="mt-1.5 flex flex-col items-center text-center pointer-events-none">
                    <span
                      className={`text-[11px] font-black tracking-tight whitespace-nowrap drop-shadow px-1.5 py-0.2 rounded ${
                        isUnlocked
                          ? 'text-white'
                          : isAvailable
                          ? 'text-amber-200'
                          : 'text-slate-500'
                      }`}
                    >
                      {node.name}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium line-clamp-1 max-w-[100px]">
                      {currentLevel > 0
                        ? node.levels[currentLevel - 1]?.description
                        : node.levels[0]?.description}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* 4. FIXED BOTTOM 4 PATH TABS (固定底部 4 种可选专精路线切换卡) */}
      <footer className="w-full bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/90 shrink-0 z-30 px-3 sm:px-6 py-2 shadow-2xl">
        <div className="max-w-4xl mx-auto grid grid-cols-4 gap-1.5 sm:gap-2">
          {TALENT_PATHS.map((path) => {
            const isSelected = selectedPathId === path.id;
            const progress = getPathProgress(path);
            const isMaxed = progress.count === progress.total;

            return (
              <motion.button
                key={path.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  soundManager.playButtonClick();
                  setSelectedPathId(path.id);
                }}
                className={`p-2 sm:p-2.5 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-slate-900 shadow-xl'
                    : 'bg-slate-950/80 hover:bg-slate-900/60 border-slate-800/80 opacity-80'
                }`}
                style={{
                  borderColor: isSelected ? path.themeColor : undefined,
                  boxShadow: isSelected ? `0 0 15px ${path.themeColor}30` : undefined
                }}
              >
                <div className="flex items-center gap-1">
                  <span className="text-base sm:text-lg">{path.icon}</span>
                  <span
                    className={`text-[11px] sm:text-xs font-black truncate ${
                      isSelected ? 'text-white' : 'text-slate-300'
                    }`}
                  >
                    {path.name}
                  </span>
                </div>

                {/* Progress pill */}
                <div
                  className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded-full flex items-center gap-0.5"
                  style={{
                    backgroundColor: isMaxed
                      ? '#10b98125'
                      : isSelected
                      ? `${path.themeColor}20`
                      : '#1e293b',
                    color: isMaxed
                      ? '#34d399'
                      : isSelected
                      ? path.themeColor
                      : '#94a3b8',
                    border: `1px solid ${isMaxed ? '#05966950' : 'transparent'}`
                  }}
                >
                  {isMaxed ? <Check className="w-2.5 h-2.5" /> : null}
                  <span>
                    {progress.count}/{progress.total}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </footer>

      {/* ================= MODAL 1: NODE DETAIL & UPGRADE SHEET ================= */}
      <AnimatePresence>
        {selectedNodeModal && (() => {
          const currentLevel = getNodeLevel(selectedNodeModal.id);
          const isMaxed = currentLevel >= selectedNodeModal.maxLevel;
          const isAvailable = isNodeAvailableToUpgrade(selectedNodeModal);
          const canAfford = canAffordUpgrade(selectedNodeModal);
          const nextCost = getNextLevelCost(selectedNodeModal);

          // Find prerequisite node name if any
          const prereqNode = selectedNodeModal.requiresId
            ? currentPath.nodes.find((n) => n.id === selectedNodeModal.requiresId)
            : null;
          const prereqSatisfied = isPrerequisiteMet(selectedNodeModal);

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 15 }}
                className="w-full max-w-sm bg-slate-900 border-2 border-slate-700 p-5 rounded-3xl text-white shadow-2xl flex flex-col gap-4 relative"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedNodeModal(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white text-sm font-bold w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>

                {/* Node Header */}
                <div className="flex items-center gap-3.5 pt-1">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0 border-2 shadow-inner"
                    style={{
                      backgroundColor: '#090d16',
                      borderColor: isMaxed ? '#10b981' : currentPath.themeColor
                    }}
                  >
                    {selectedNodeModal.icon}
                  </div>
                  <div className="flex flex-col min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-base text-white truncate">
                        {selectedNodeModal.name}
                      </span>
                      <span
                        className="text-[10px] px-1.5 py-0.2 rounded font-mono font-bold border"
                        style={{
                          backgroundColor: isMaxed ? '#10b98120' : '#1e293b',
                          color: isMaxed ? '#34d399' : '#cbd5e1',
                          borderColor: isMaxed ? '#10b98150' : '#475569'
                        }}
                      >
                        {isMaxed ? '已满级' : `等级 ${currentLevel}/${selectedNodeModal.maxLevel}`}
                      </span>
                    </div>
                    <span
                      className="text-xs font-bold mt-0.5"
                      style={{ color: currentPath.themeColor }}
                    >
                      {currentPath.name}路线 · 阶位 T{selectedNodeModal.tier}
                    </span>
                  </div>
                </div>

                {/* Multi-Level Upgrades Breakdown List */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs flex flex-col gap-2">
                  <span className="text-[11px] font-bold text-slate-400">等级加成一览:</span>
                  <div className="flex flex-col gap-1.5">
                    {selectedNodeModal.levels.map((lvlCfg) => {
                      const isActive = lvlCfg.level <= currentLevel;
                      const isNext = lvlCfg.level === currentLevel + 1;

                      return (
                        <div
                          key={lvlCfg.level}
                          className={`flex items-center justify-between p-2 rounded-xl border transition-all ${
                            isActive
                              ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                              : isNext
                              ? 'bg-amber-950/30 border-amber-500/50 text-amber-200 font-bold'
                              : 'bg-slate-900/60 border-slate-800 text-slate-500'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-black text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                              Lv.{lvlCfg.level}
                            </span>
                            <span className="text-xs">{lvlCfg.description}</span>
                          </div>

                          <div className="text-[10px] font-mono shrink-0 ml-2">
                            {isActive ? (
                              <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                                <Check className="w-3 h-3" /> 生效中
                              </span>
                            ) : isNext ? (
                              <span className="text-amber-400 font-bold">下一级</span>
                            ) : (
                              <span className="text-slate-600">未解锁</span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Unlock Requirement Info */}
                {!prereqSatisfied && prereqNode && (
                  <div className="flex items-center gap-1.5 text-xs text-rose-400 bg-rose-950/40 p-2.5 rounded-xl border border-rose-900/60 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>需先激活前置节点 【{prereqNode.name}】 至少 1 级！</span>
                  </div>
                )}

                {/* Action Button */}
                {isMaxed ? (
                  <div className="w-full py-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-black text-sm flex items-center justify-center gap-2">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>已达成最高等级 (MAX)</span>
                  </div>
                ) : isAvailable ? (
                  <button
                    onClick={() => handleUpgrade(selectedNodeModal)}
                    disabled={!canAfford}
                    className={`w-full py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 transition active:scale-95 cursor-pointer shadow-lg ${
                      canAfford
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    <span>
                      {canAfford
                        ? `升级至 Lv.${currentLevel + 1} (消耗 ${nextCost} 点数)`
                        : `点数不足 (还需 ${nextCost - availablePoints} 点)`}
                    </span>
                  </button>
                ) : (
                  <div className="w-full py-3 rounded-xl bg-slate-800/80 border border-slate-700/60 text-slate-400 text-xs font-bold flex items-center justify-center gap-1.5">
                    <Lock className="w-4 h-4" />
                    <span>未满足前置解锁条件</span>
                  </div>
                )}
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* ================= MODAL 2: COMBINED STATS OVERVIEW ================= */}
      <AnimatePresence>
        {showStatsOverview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-slate-900 border-2 border-purple-500/40 p-5 rounded-3xl text-white shadow-2xl flex flex-col gap-4 relative"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="w-5 h-5 text-purple-400" />
                  <span className="font-black text-base text-slate-100">已激活属性总览</span>
                </div>
                <button
                  onClick={() => setShowStatsOverview(false)}
                  className="text-slate-400 hover:text-white text-sm font-bold w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col gap-1.5 text-xs bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">生命上限:</span>
                  <span className="text-emerald-400 font-bold font-mono">+{aggregatedStats.maxHp} HP</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">每秒生命恢复:</span>
                  <span className="text-emerald-400 font-bold font-mono">+{aggregatedStats.regen.toFixed(1)} HP/s</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">固定伤害减免:</span>
                  <span className="text-sky-400 font-bold font-mono">+{aggregatedStats.armor.toFixed(1)} 点</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">韧性减伤:</span>
                  <span className="text-sky-400 font-bold font-mono">+{Math.round(aggregatedStats.damageReductionPct * 100)}%</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">基础攻击力:</span>
                  <span className="text-rose-400 font-bold font-mono">+{aggregatedStats.flatAttack} 点</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">造成伤害吸血:</span>
                  <span className="text-rose-400 font-bold font-mono">+{Math.round(aggregatedStats.lifesteal * 100)}%</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">角色移速提升:</span>
                  <span className="text-amber-400 font-bold font-mono">+{Math.round(aggregatedStats.moveSpeed * 100)}%</span>
                </div>
                <div className="flex justify-between items-center py-1.5 px-2 rounded-lg bg-slate-900/50 border border-slate-800/40">
                  <span className="text-slate-300 font-medium">武器暴击几率:</span>
                  <span className="text-amber-400 font-bold font-mono">+{Math.round(aggregatedStats.critRate * 100)}%</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= MODAL 3: CONFIRM RESET ================= */}
      <AnimatePresence>
        {confirmReset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xs bg-slate-900 border-2 border-rose-600/50 p-5 rounded-3xl text-white shadow-2xl flex flex-col gap-4 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/40">
                <RotateCcw className="w-6 h-6 animate-spin-reverse" />
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-black text-base">重置所有天赋点数？</span>
                <span className="text-xs text-slate-400">
                  将重置所有 4 条路线的属性加成，并全额退还已消耗的{' '}
                  <strong className="text-amber-400 font-mono">{spentPoints}</strong> 点天赋点！
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-1">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs cursor-pointer"
                >
                  取消
                </button>
                <button
                  onClick={() => {
                    soundManager.playLevelUp();
                    onResetTalentTree();
                    setConfirmReset(false);
                  }}
                  className="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-lg cursor-pointer"
                >
                  确认重置
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
