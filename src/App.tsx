import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MetaPlayerState } from './types';
import { CHARACTERS } from './data/characters';
import { STAGES } from './data/stages';
import { META_UPGRADES } from './data/metaUpgrades';
import { MAX_TALENT_POINTS, TALENT_PATHS, calculateSpentTalentPoints } from './data/talentTree';
import { MainHub } from './components/MainHub';
import { AttributeEnhance } from './components/AttributeEnhance';
import { HeroStatsOverview } from './components/HeroStatsOverview';
import { GameScreen } from './components/GameScreen';

const LOCAL_STORAGE_KEY = 'vampire_survivor_roguelike_save_v1';

const defaultMetaState: MetaPlayerState = {
  gold: 300, // Starter bonus gold to try meta upgrades!
  unlockedCharacters: ['knight', 'wizard'],
  unlockedStages: ['forest', 'endless_gold'],
  upgrades: {}, // Permanent Gold Upgrades
  talentTree: {}, // Attribute Strengthening Tree (Resettable)
  totalTalentPoints: MAX_TALENT_POINTS, // 20 points
  highScores: {},
  totalKills: 0
};

export default function App() {
  const [view, setView] = useState<'hub' | 'attributes' | 'profile' | 'game'>('hub');
  const [metaState, setMetaState] = useState<MetaPlayerState>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const unlocked = Array.isArray(parsed.unlockedStages) && parsed.unlockedStages.length > 0
          ? parsed.unlockedStages
          : ['forest'];
        if (!unlocked.includes('endless_gold')) {
          unlocked.push('endless_gold');
        }
        return {
          ...defaultMetaState,
          ...parsed,
          talentTree: parsed.talentTree || {},
          totalTalentPoints: MAX_TALENT_POINTS,
          unlockedStages: unlocked
        };
      }
    } catch {}
    return defaultMetaState;
  });

  const [selectedHeroId, setSelectedHeroId] = useState<string>('knight');
  const [selectedStageId, setSelectedStageId] = useState<string>('forest');

  // Persist Save State
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(metaState));
    } catch {}
  }, [metaState]);

  // Handle Meta Talent Upgrade Purchase (Permanent Gold-based)
  const handleUpgradeTalent = (upgradeId: string) => {
    const upg = META_UPGRADES.find((u) => u.id === upgradeId);
    if (!upg) return;

    const currentLevel = metaState.upgrades[upgradeId] || 0;
    if (currentLevel >= upg.maxLevel) return;

    const cost = Math.floor(upg.baseCost * Math.pow(upg.costMultiplier, currentLevel));
    if (metaState.gold < cost) return;

    setMetaState((prev) => ({
      ...prev,
      gold: prev.gold - cost,
      upgrades: {
        ...prev.upgrades,
        [upgradeId]: currentLevel + 1
      }
    }));
  };

  // Handle Unlocking a Node in the Attribute Strengthening Talent Tree (Point-based)
  const handleUnlockTalentNode = (nodeId: string) => {
    // Find node across paths
    let targetNode = null;
    for (const path of TALENT_PATHS) {
      const found = path.nodes.find((n) => n.id === nodeId);
      if (found) {
        targetNode = found;
        break;
      }
    }
    if (!targetNode) return;

    const rawVal = metaState.talentTree?.[nodeId];
    const currentLevel = typeof rawVal === 'boolean' ? (rawVal ? 1 : 0) : (Number(rawVal) || 0);

    // Check if maximum level is reached
    if (currentLevel >= targetNode.maxLevel) return;

    // Check prerequisite: must have prerequisite node at level >= 1
    if (targetNode.requiresId) {
      const prevVal = metaState.talentTree?.[targetNode.requiresId];
      const prevLevel = typeof prevVal === 'boolean' ? (prevVal ? 1 : 0) : (Number(prevVal) || 0);
      if (prevLevel <= 0) return;
    }

    // Cost for next level
    const nextLevelConfig = targetNode.levels[currentLevel];
    const cost = nextLevelConfig?.cost ?? 1;

    // Check available talent points
    const currentSpent = calculateSpentTalentPoints(metaState.talentTree || {});
    const totalPoints = metaState.totalTalentPoints || MAX_TALENT_POINTS;
    if (totalPoints - currentSpent < cost) {
      return;
    }

    setMetaState((prev) => ({
      ...prev,
      talentTree: {
        ...(prev.talentTree || {}),
        [nodeId]: currentLevel + 1
      }
    }));
  };

  // Handle Resetting Attribute Strengthening Talent Tree (100% Points Refund)
  const handleResetTalentTree = () => {
    setMetaState((prev) => ({
      ...prev,
      talentTree: {}
    }));
  };

  // Handle Character Unlock
  const handleUnlockHero = (heroId: string) => {
    const hero = CHARACTERS.find((c) => c.id === heroId);
    if (!hero || metaState.gold < hero.unlockCost) return;

    setMetaState((prev) => ({
      ...prev,
      gold: prev.gold - hero.unlockCost,
      unlockedCharacters: [...prev.unlockedCharacters, heroId]
    }));
    setSelectedHeroId(heroId);
  };

  // Handle Finishing Game Run
  const handleFinishGame = (
    goldEarned: number,
    kills: number,
    isVictory: boolean,
    stageId: string,
    survivalTimeSec: number
  ) => {
    setMetaState((prev) => {
      const currentUnlocked = prev.unlockedStages || ['forest'];
      const nextUnlockedSet = new Set<string>(currentUnlocked);

      // Stage progression rule: Pass a stage (isVictory) or survive 300 seconds (5 minutes) -> unlock next stage
      if (isVictory || survivalTimeSec >= 300) {
        const stageIndex = STAGES.findIndex((s) => s.id === stageId);
        if (stageIndex !== -1 && stageIndex + 1 < STAGES.length) {
          const nextStage = STAGES[stageIndex + 1];
          nextUnlockedSet.add(nextStage.id);
        }
      }

      return {
        ...prev,
        gold: prev.gold + goldEarned,
        totalKills: prev.totalKills + kills,
        highScores: {
          ...prev.highScores,
          [stageId]: Math.max(prev.highScores[stageId] || 0, Math.floor(survivalTimeSec))
        },
        unlockedStages: Array.from(nextUnlockedSet)
      };
    });
  };

  const currentHero = CHARACTERS.find((c) => c.id === selectedHeroId) || CHARACTERS[0];
  const currentStage = STAGES.find((s) => s.id === selectedStageId) || STAGES[0];

  return (
    <div className="w-full min-h-screen bg-slate-950 font-sans text-slate-100 antialiased overflow-x-hidden relative">
      {view === 'game' ? (
        <GameScreen
          character={currentHero}
          stage={currentStage}
          metaState={metaState}
          onFinishGame={handleFinishGame}
          onHome={() => setView('hub')}
        />
      ) : (
        <>
          {/* Main Hub & Battle Lobby */}
          <MainHub
            metaState={metaState}
            selectedHeroId={selectedHeroId}
            selectedStageId={selectedStageId}
            onSelectHero={(hId) => setSelectedHeroId(hId)}
            onSelectStage={(sId) => setSelectedStageId(sId)}
            onUnlockHero={handleUnlockHero}
            onUpgradeTalent={handleUpgradeTalent}
            onOpenAttributes={() => setView('attributes')}
            onOpenProfile={() => setView('profile')}
            onStartGame={() => setView('game')}
            onAddGold={(amt) => setMetaState((prev) => ({ ...prev, gold: prev.gold + amt }))}
          />

          {/* Standalone Activity Page: 属性强化 (Attribute Enhancement) with Native Side-Slide Animation */}
          <AnimatePresence>
            {view === 'attributes' && (
              <motion.div
                key="attribute-enhance-activity"
                initial={{ x: '100%', opacity: 0.95 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0.95 }}
                transition={{
                  type: 'spring',
                  damping: 28,
                  stiffness: 260,
                  mass: 0.8
                }}
                className="fixed inset-0 z-50 bg-slate-950 flex flex-col overflow-hidden shadow-2xl"
              >
                <AttributeEnhance
                  metaState={metaState}
                  onUnlockTalentNode={handleUnlockTalentNode}
                  onResetTalentTree={handleResetTalentTree}
                  onBack={() => setView('hub')}
                />
              </motion.div>
            )}

            {/* Standalone Activity Page: 角色当前属性总览 (Hero Stats Overview) with Native Side-Slide Animation */}
            {view === 'profile' && (
              <motion.div
                key="hero-profile-stats-activity"
                initial={{ x: '100%', opacity: 0.95 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: '100%', opacity: 0.95 }}
                transition={{
                  type: 'spring',
                  damping: 28,
                  stiffness: 260,
                  mass: 0.8
                }}
                className="fixed inset-0 z-50 bg-slate-950 flex flex-col overflow-hidden shadow-2xl"
              >
                <HeroStatsOverview
                  character={currentHero}
                  metaState={metaState}
                  onBack={() => setView('hub')}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}
