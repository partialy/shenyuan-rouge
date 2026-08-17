import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, Music, Pause } from 'lucide-react';
import { Character, Stage, PlayerWeaponState, PlayerPassiveState, Enemy, Projectile, DropItem, Particle, FloatingText, ActiveUpgradeOption, MetaPlayerState, WeatherEffect, WeatherType } from '../types';

import { WEAPONS } from '../data/weapons';
import { PASSIVES } from '../data/passives';
import { META_UPGRADES } from '../data/metaUpgrades';
import { WEATHERS, STAGE_WEATHER_POOLS } from '../data/weather';
import { calculateAggregatedTalentStats } from '../data/talentTree';
import { drawPixelPlayer, drawPixelEnemy, drawPixelProjectile, drawPixelDropItem } from '../utils/pixelSprites';
import { soundManager } from '../utils/audio';
import { VirtualJoystick } from './VirtualJoystick';
import { LevelUpModal } from './LevelUpModal';
import { ChestModal } from './ChestModal';
import { PauseModal } from './PauseModal';
import { GameOverModal } from './GameOverModal';
import { ScreenEdgeWarning, WarningTarget, OffscreenBoss } from './ScreenEdgeWarning';

interface GameScreenProps {
  character: Character;
  stage: Stage;
  metaState: MetaPlayerState;
  onFinishGame: (goldEarned: number, kills: number, isVictory: boolean, stageId: string, survivalTimeSec: number) => void;
  onHome: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({
  character,
  stage,
  metaState,
  onFinishGame,
  onHome
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Apply Meta Upgrade Bonuses to Player Base Stats (Both Gold Upgrades & Talent Tree)
  const getMetaBonus = useCallback((statKey: string) => {
    const lvl = metaState.upgrades[`meta_${statKey}`] || 0;
    const treeStats = calculateAggregatedTalentStats(metaState.talentTree || {});

    const upgradeDef = META_UPGRADES.find((u) => u.statKey === statKey);
    const goldBonus = upgradeDef ? lvl * upgradeDef.bonusPerLevel : 0;

    const treeBonus = (treeStats as Record<string, number>)[statKey] || 0;
    return goldBonus + treeBonus;
  }, [metaState.upgrades, metaState.talentTree]);

  // Player Stats State
  const baseHp = character.baseStats.maxHp + getMetaBonus('maxHp');
  const [hp, setHp] = useState(baseHp);
  const [maxHp, setMaxHp] = useState(baseHp);
  const [level, setLevel] = useState(1);
  const [exp, setExp] = useState(0);
  const [maxExp, setMaxExp] = useState(20);
  const maxExpRef = useRef(20);
  const [pendingLevelUps, setPendingLevelUps] = useState(0);
  const [kills, setKills] = useState(0);
  const [goldEarned, setGoldEarned] = useState(0);
  const [gameTimeSec, setGameTimeSec] = useState(0);
  const [revivesLeft, setRevivesLeft] = useState(getMetaBonus('revives'));

  // Weapons & Passives State
  const [equippedWeapons, setEquippedWeapons] = useState<PlayerWeaponState[]>([
    { id: character.startingWeaponId, level: 1, lastFired: 0 }
  ]);
  const [equippedPassives, setEquippedPassives] = useState<PlayerPassiveState[]>([]);

  // Modals & Pause States
  const [isPaused, setIsPaused] = useState(false);
  const [levelUpOptions, setLevelUpOptions] = useState<ActiveUpgradeOption[] | null>(null);
  const [hasRerolled, setHasRerolled] = useState(false);
  const [chestReward, setChestReward] = useState<{ upgrades: ActiveUpgradeOption[]; gold: number } | null>(null);
  const [gameState, setGameState] = useState<'playing' | 'paused' | 'victory' | 'gameover'>('playing');
  const [isMuted, setIsMuted] = useState(soundManager.isMuted());
  const [isBgmMuted, setIsBgmMuted] = useState(soundManager.isBgmMuted());
  const [activeBoss, setActiveBoss] = useState<{ name: string; hp: number; maxHp: number } | null>(null);
  const [activeWarning, setActiveWarning] = useState<WarningTarget | null>(null);
  const [offscreenBosses, setOffscreenBosses] = useState<OffscreenBoss[]>([]);
  const [canvasSize, setCanvasSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 720
  });

  // Warning & Wave Spawn Tracking Refs
  const bossSpawnLocations = useRef<Map<string, { x: number; y: number }>>(new Map());
  const hordeSpawnLocations = useRef<Map<number, { x: number; y: number }>>(new Map());
  const spawnedHordes = useRef<Set<number>>(new Set());
  const lastPlayedWarningSound = useRef<string | null>(null);


  // Ultimate Skill State (Charge with 1000 EXP, reset on release)
  const [ultEnergy, setUltEnergy] = useState(0);
  const [isUltActive, setIsUltActive] = useState(false);

  // Movement Direction Ref from Joystick / Keyboard
  const moveDir = useRef({ x: 0, y: 0 });

  // Game Engine Entities (Ref-based for 60fps performance)
  const playerRef = useRef({
    x: 0,
    y: 0,
    facingRight: true,
    isMoving: false,
    hitFlashTimer: 0,
    iFrameTimer: 0
  });

  const enemiesRef = useRef<Enemy[]>([]);
  const projectilesRef = useRef<Projectile[]>([]);
  const dropItemsRef = useRef<DropItem[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const floatingTextsRef = useRef<FloatingText[]>([]);

  // Loop State Synchronization Refs (Prevents loop recreation and canvas flashing)
  const hpRef = useRef(baseHp);
  const maxHpRef = useRef(baseHp);
  const killsRef = useRef(0);
  const goldEarnedRef = useRef(0);
  const revivesLeftRef = useRef(getMetaBonus('revives'));
  const equippedWeaponsRef = useRef<PlayerWeaponState[]>(equippedWeapons);
  const equippedPassivesRef = useRef<PlayerPassiveState[]>(equippedPassives);
  const characterRef = useRef(character);
  const stageRef = useRef(stage);
  const metaStateRef = useRef(metaState);
  const onFinishGameRef = useRef(onFinishGame);

  useEffect(() => { hpRef.current = hp; }, [hp]);
  useEffect(() => { maxHpRef.current = maxHp; }, [maxHp]);
  useEffect(() => { killsRef.current = kills; }, [kills]);
  useEffect(() => { goldEarnedRef.current = goldEarned; }, [goldEarned]);
  useEffect(() => { revivesLeftRef.current = revivesLeft; }, [revivesLeft]);
  useEffect(() => { equippedWeaponsRef.current = equippedWeapons; }, [equippedWeapons]);
  useEffect(() => { equippedPassivesRef.current = equippedPassives; }, [equippedPassives]);
  useEffect(() => { characterRef.current = character; }, [character]);
  useEffect(() => { stageRef.current = stage; }, [stage]);
  useEffect(() => { metaStateRef.current = metaState; }, [metaState]);
  useEffect(() => { onFinishGameRef.current = onFinishGame; }, [onFinishGame]);

  // Spawn timers
  const lastSpawnTime = useRef(0);
  const screenShake = useRef(0);
  const startTimeRef = useRef(Date.now());
  const spawnedBosses = useRef<Set<string>>(new Set());

  // Data Panel Background Toggle State (default transparent)
  const [isDataPanelSolid, setIsDataPanelSolid] = useState(false);

  // Dynamic Weather System State
  const initialWeatherPool = STAGE_WEATHER_POOLS[stage.id] || STAGE_WEATHER_POOLS[stage.theme] || ['clear', 'rain', 'snow', 'fog', 'ash'];
  const initialWeatherType = initialWeatherPool[0] || 'clear';
  const [currentWeather, setCurrentWeather] = useState<WeatherEffect>(WEATHERS[initialWeatherType] || WEATHERS.clear);
  const weatherRef = useRef<WeatherEffect>(WEATHERS[initialWeatherType] || WEATHERS.clear);
  const weatherPoolIndex = useRef<number>(0);
  const lastWeatherChangeTime = useRef<number>(Date.now());
  const [weatherBanner, setWeatherBanner] = useState<WeatherEffect | null>(null);
  const weatherParticlesRef = useRef<{
    x: number;
    y: number;
    speedX: number;
    speedY: number;
    size: number;
    alpha: number;
    extra?: number;
  }[]>([]);

  const initWeatherParticles = useCallback((wType: WeatherType, width: number, height: number) => {
    const particles = [];
    const count = wType === 'rain' ? 90 : wType === 'snow' ? 70 : wType === 'ash' ? 60 : wType === 'fog' ? 10 : 30;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speedX: wType === 'rain' ? -3 - Math.random() * 2 : wType === 'snow' ? -1 + Math.random() * 2 : wType === 'ash' ? -1 + Math.random() * 2 : wType === 'fog' ? 0.3 + Math.random() * 0.4 : 0.2,
        speedY: wType === 'rain' ? 14 + Math.random() * 8 : wType === 'snow' ? 1.5 + Math.random() * 2 : wType === 'ash' ? -1.5 - Math.random() * 2 : 0,
        size: wType === 'rain' ? 18 : wType === 'snow' ? 2 + Math.random() * 3 : wType === 'ash' ? 2.5 + Math.random() * 3 : wType === 'fog' ? 140 + Math.random() * 100 : 2,
        alpha: wType === 'rain' ? 0.4 + Math.random() * 0.4 : wType === 'snow' ? 0.6 + Math.random() * 0.3 : wType === 'ash' ? 0.7 + Math.random() * 0.3 : wType === 'fog' ? 0.08 + Math.random() * 0.08 : 0.4,
        extra: Math.random() * Math.PI * 2
      });
    }
    weatherParticlesRef.current = particles;
  }, []);

  // Kill Enemy Helper
  const killEnemy = useCallback((enemy: Enemy) => {
    if (enemy.isDead) return;
    enemy.isDead = true;
    killsRef.current += 1;
    setKills((k) => k + 1);
    soundManager.playEnemyKill();

    const now = Date.now();
    const curStage = stageRef.current;

    if (enemy.isBoss) {
      dropItemsRef.current.push({
        id: Math.random().toString(),
        x: enemy.x,
        y: enemy.y,
        type: 'chest',
        value: 100,
        spawnTime: now
      });
    } else {
      const gemType = enemy.expValue > 50 ? 'exp_red' : enemy.expValue > 20 ? 'exp_green' : 'exp_blue';
      dropItemsRef.current.push({
        id: Math.random().toString(),
        x: enemy.x,
        y: enemy.y,
        type: gemType,
        value: enemy.expValue || 10,
        spawnTime: now
      });

      const goldChance = curStage.isEndless ? 0.70 : 0.25;
      if (Math.random() < goldChance) {
        const baseGoldVal = curStage.isEndless
          ? Math.floor((Math.random() * 10 + 5) * (curStage.goldRateMult || 1))
          : Math.floor(Math.random() * 5 + 1);
        dropItemsRef.current.push({
          id: Math.random().toString(),
          x: enemy.x + (Math.random() - 0.5) * 16,
          y: enemy.y + (Math.random() - 0.5) * 16,
          type: 'gold',
          value: baseGoldVal,
          spawnTime: now
        });
      }

      if (Math.random() < 0.05) {
        dropItemsRef.current.push({
          id: Math.random().toString(),
          x: enemy.x + (Math.random() - 0.5) * 16,
          y: enemy.y + (Math.random() - 0.5) * 16,
          type: 'health',
          value: 25,
          spawnTime: now
        });
      }
    }
  }, []);

  // Helper to check if an enemy is inside visible screen bounds (屏幕内)
  const isEnemyOnScreen = useCallback(
    (enemy: { x: number; y: number; size?: number }, px: number, py: number) => {
      const cWidth = canvasRef.current?.width || window.innerWidth;
      const cHeight = canvasRef.current?.height || window.innerHeight;
      const screenX = enemy.x - px + cWidth / 2;
      const screenY = enemy.y - py + cHeight / 2;
      const margin = 20;
      const size = enemy.size || 15;
      return (
        screenX + size >= -margin &&
        screenX - size <= cWidth + margin &&
        screenY + size >= -margin &&
        screenY - size <= cHeight + margin
      );
    },
    []
  );

  // Trigger Ultimate Skill (Requires 1000 EXP Energy)
  const triggerUltimate = useCallback(() => {
    if (ultEnergy < 1000) return;

    setUltEnergy(0);
    setIsUltActive(true);
    soundManager.playUltimate();
    screenShake.current = 15;

    // Spawn Ultimate Screen-wide Attack Effect
    setTimeout(() => {
      setIsUltActive(false);
    }, character.ultimate.duration);

    const px = playerRef.current.x;
    const py = playerRef.current.y;

    // Deal big damage to current on-screen enemies ONLY
    enemiesRef.current.forEach((e) => {
      if (!isEnemyOnScreen(e, px, py)) return;

      const ultDmg = 250 * (character.baseStats.damageMult + getMetaBonus('damageMult'));
      e.hp -= ultDmg;
      floatingTextsRef.current.push({
        id: Math.random().toString(),
        x: e.x,
        y: e.y,
        text: `ULT ${Math.round(ultDmg)}!`,
        color: '#f59e0b',
        life: 0,
        maxLife: 40,
        isCrit: true
      });

      if (e.hp <= 0 && !e.isDead) {
        killEnemy(e);
      }
    });
    enemiesRef.current = enemiesRef.current.filter((e) => e.hp > 0);
  }, [character, ultEnergy, getMetaBonus, killEnemy, isEnemyOnScreen]);

  // Generate Available Upgrade Options
  const getAvailableOptions = useCallback(() => {
    const availableOptions: ActiveUpgradeOption[] = [];

    // Check Weapon upgrades
    Object.values(WEAPONS).forEach((w) => {
      const eq = equippedWeapons.find((ew) => ew.id === w.id);
      if (eq) {
        if (eq.level < w.maxLevel) {
          const nextLvl = w.levels[eq.level];
          availableOptions.push({
            type: 'weapon',
            id: w.id,
            name: w.name,
            icon: w.icon,
            description: nextLvl.description,
            currentLevel: eq.level,
            isNew: false
          });
        }
      } else if (equippedWeapons.length < 6) {
        availableOptions.push({
          type: 'weapon',
          id: w.id,
          name: w.name,
          icon: w.icon,
          description: w.levels[0].description,
          currentLevel: 0,
          isNew: true
        });
      }
    });

    // Check Passive upgrades
    Object.values(PASSIVES).forEach((p) => {
      const eq = equippedPassives.find((ep) => ep.id === p.id);
      if (eq) {
        if (eq.level < p.maxLevel) {
          availableOptions.push({
            type: 'passive',
            id: p.id,
            name: p.name,
            icon: p.icon,
            description: p.description,
            currentLevel: eq.level,
            isNew: false
          });
        }
      } else if (equippedPassives.length < 6) {
        availableOptions.push({
          type: 'passive',
          id: p.id,
          name: p.name,
          icon: p.icon,
          description: p.description,
          currentLevel: 0,
          isNew: true
        });
      }
    });

    // Fallback options if all items maxed out
    if (availableOptions.length === 0) {
      availableOptions.push({
        type: 'passive',
        id: 'heal_reward',
        name: '战地医疗包',
        icon: '💚',
        description: '立即恢复 50% 最大生命值',
        currentLevel: 1,
        isNew: false
      });
      availableOptions.push({
        type: 'passive',
        id: 'gold_reward',
        name: '暴发户金袋',
        icon: '💰',
        description: '立即获得 +200 局内金币',
        currentLevel: 1,
        isNew: false
      });
    }

    return availableOptions;
  }, [equippedWeapons, equippedPassives]);

  // Roll 3 Random Upgrades for Level Up Modal
  const triggerLevelUp = useCallback(() => {
    soundManager.playLevelUp();
    setIsPaused(true);
    setHasRerolled(false);

    const availableOptions = getAvailableOptions();
    const shuffled = availableOptions.sort(() => Math.random() - 0.5);
    setLevelUpOptions(shuffled.slice(0, 3));
  }, [getAvailableOptions]);

  // Reroll Upgrades Once
  const handleRerollUpgrades = useCallback(() => {
    soundManager.playButtonClick();
    setHasRerolled(true);

    const availableOptions = getAvailableOptions();
    // Exclude currently displayed options if there are enough alternatives
    const currentOptionKeys = new Set((levelUpOptions || []).map((o) => `${o.id}_${o.type}`));
    const unusedOptions = availableOptions.filter((o) => !currentOptionKeys.has(`${o.id}_${o.type}`));

    let newChoices: ActiveUpgradeOption[] = [];
    if (unusedOptions.length >= 3) {
      const shuffled = unusedOptions.sort(() => Math.random() - 0.5);
      newChoices = shuffled.slice(0, 3);
    } else {
      // If not enough alternative options, reshuffle all available options
      const shuffled = availableOptions.sort(() => Math.random() - 0.5);
      newChoices = shuffled.slice(0, 3);
    }

    setLevelUpOptions(newChoices);
  }, [getAvailableOptions, levelUpOptions]);

  // BGM Background Music Lifecycle Management
  useEffect(() => {
    if (gameState === 'playing' && !isPaused && !levelUpOptions && !chestReward) {
      soundManager.startBgm();
    } else {
      soundManager.stopBgm();
    }
    return () => {
      soundManager.stopBgm();
    };
  }, [gameState, isPaused, levelUpOptions, chestReward]);

  // Trigger queued level ups automatically when ready
  useEffect(() => {
    if (pendingLevelUps > 0 && !levelUpOptions && !chestReward && gameState === 'playing') {
      triggerLevelUp();
    }
  }, [pendingLevelUps, levelUpOptions, chestReward, gameState, triggerLevelUp]);

  // Apply Selected Level Up Option
  const handleSelectUpgrade = (option: ActiveUpgradeOption) => {
    soundManager.playButtonClick();
    if (option.type === 'weapon') {

      setEquippedWeapons((prev) => {
        const existing = prev.find((w) => w.id === option.id);
        if (existing) {
          return prev.map((w) => (w.id === option.id ? { ...w, level: w.level + 1 } : w));
        }
        return [...prev, { id: option.id, level: 1, lastFired: 0 }];
      });
    } else if (option.type === 'passive') {
      setEquippedPassives((prev) => {
        const existing = prev.find((p) => p.id === option.id);
        if (existing) {
          return prev.map((p) => (p.id === option.id ? { ...p, level: p.level + 1 } : p));
        }
        return [...prev, { id: option.id, level: 1 }];
      });
    } else if (option.id === 'heal_reward') {
      const healAmt = Math.floor(maxHp * 0.5);
      setHp((prev) => Math.min(maxHp, prev + healAmt));
      floatingTextsRef.current.push({
        id: Math.random().toString(),
        x: playerRef.current.x,
        y: playerRef.current.y - 36,
        text: `+${healAmt}HP`,
        color: '#22c55e',
        life: 0,
        maxLife: 40,
        isCrit: true
      });
    } else if (option.id === 'gold_reward') {
      setGoldEarned((g) => {
        const nextG = g + 200;
        if (stage.maxGoldLimit && nextG > stage.maxGoldLimit) {
          return stage.maxGoldLimit;
        }
        return nextG;
      });
    }

    setLevelUpOptions(null);
    setPendingLevelUps((prev) => {
      const next = prev - 1;
      if (next <= 0) {
        setIsPaused(false);
      }
      return Math.max(0, next);
    });
  };

  const handleRestartGame = () => {
    setGameState('playing');
    setIsPaused(false);
    const startHp = character.baseStats.maxHp + getMetaBonus('maxHp');
    setHp(startHp);
    setMaxHp(startHp);
    setLevel(1);
    setExp(0);
    setMaxExp(20);
    maxExpRef.current = 20;
    setPendingLevelUps(0);
    setLevelUpOptions(null);
    setChestReward(null);
    setKills(0);
    setGoldEarned(0);
    setGameTimeSec(0);
    setActiveBoss(null);
    setActiveWarning(null);
    setOffscreenBosses([]);
    spawnedBosses.current.clear();
    spawnedHordes.current.clear();
    bossSpawnLocations.current.clear();
    hordeSpawnLocations.current.clear();
    lastPlayedWarningSound.current = null;
    startTimeRef.current = Date.now();
    setEquippedWeapons([{ id: character.startingWeaponId, level: 1, lastFired: 0 }]);
    setEquippedPassives([]);
    enemiesRef.current = [];
    projectilesRef.current = [];
    dropItemsRef.current = [];
    floatingTextsRef.current = [];
  };

  // Synchronize player's Max HP when equippedPassives or character/meta stats change
  useEffect(() => {
    let passiveMaxHpBonus = 0;
    const hpPass = equippedPassives.find((p) => PASSIVES[p.id]?.statKey === 'maxHp');
    if (hpPass) {
      passiveMaxHpBonus = hpPass.level * PASSIVES[hpPass.id].bonusPerLevel;
    }
    const baseMaxHp = character.baseStats.maxHp + getMetaBonus('maxHp');
    const newMaxHp = Math.round(baseMaxHp * (1 + passiveMaxHpBonus));

    if (newMaxHp !== maxHp) {
      const diff = newMaxHp - maxHp;
      setMaxHp(newMaxHp);
      if (diff > 0) {
        setHp((prev) => Math.min(newMaxHp, prev + diff));
      } else {
        setHp((prev) => Math.min(newMaxHp, prev));
      }
    }
  }, [equippedPassives, character, getMetaBonus, maxHp]);

  // Main Game Loop Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        setCanvasSize({ width: w, height: h });
        if (weatherParticlesRef.current.length === 0) {
          initWeatherParticles(weatherRef.current.type, w, h);
        }
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Engine Frame Update Loop
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min(0.1, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      if (!isPaused && gameState === 'playing') {
        const now = Date.now();
        const elapsedSec = Math.floor((now - startTimeRef.current) / 1000);
        setGameTimeSec(elapsedSec);

        const curChar = characterRef.current;
        const curStage = stageRef.current;
        const curMeta = metaStateRef.current;
        const curEquippedPassives = equippedPassivesRef.current;
        const curEquippedWeapons = equippedWeaponsRef.current;

        // Calculate Computed Stats Per Frame
        const getStatMult = (statKey: string) => {
          let passiveBonus = 0;
          const pass = curEquippedPassives.find((p) => PASSIVES[p.id]?.statKey === statKey);
          if (pass) {
            passiveBonus = pass.level * PASSIVES[pass.id].bonusPerLevel;
          }
          return 1 + passiveBonus + getMetaBonus(statKey);
        };

        const calculatedSpeed = curChar.baseStats.moveSpeed * getStatMult('moveSpeed');
        const calculatedDamageMult = curChar.baseStats.damageMult * getStatMult('damageMult');
        const calculatedCooldownMult = Math.max(0.2, curChar.baseStats.cooldownMult * (1 - (getStatMult('cooldownMult') - 1)));
        const calculatedMagnet = curChar.baseStats.magnetRange * getStatMult('magnetRange');

        let passiveArmor = 0;
        const armorPass = curEquippedPassives.find((p) => PASSIVES[p.id]?.statKey === 'armor');
        if (armorPass) {
          passiveArmor = armorPass.level * PASSIVES[armorPass.id].bonusPerLevel;
        }
        const calculatedArmor = curChar.baseStats.armor + passiveArmor + getMetaBonus('armor');

        let passiveRegen = 0;
        const regenPass = curEquippedPassives.find((p) => PASSIVES[p.id]?.statKey === 'regen');
        if (regenPass) {
          passiveRegen = regenPass.level * PASSIVES[regenPass.id].bonusPerLevel;
        }
        const calculatedRegen = curChar.baseStats.regen + passiveRegen + getMetaBonus('regen');

        const treeStats = calculateAggregatedTalentStats(curMeta.talentTree || {});
        const calculatedFlatAttack = (curChar.baseStats.flatAttack ?? 5) + (treeStats.flatAttack || 0);
        const calculatedDamageReductionPct = treeStats.damageReductionPct || 0;
        const calculatedLifesteal = treeStats.lifesteal || 0;
        const calculatedCritRate = (curChar.baseStats.critRate || 0.05) + (treeStats.critRate || 0);

        let passiveGoldMult = 0;
        const goldPass = curEquippedPassives.find((p) => PASSIVES[p.id]?.statKey === 'goldMult');
        if (goldPass) {
          passiveGoldMult = goldPass.level * PASSIVES[goldPass.id].bonusPerLevel;
        }
        const calculatedGoldMult = 1 + passiveGoldMult + getMetaBonus('goldMult');

        // Dynamic Weather Transition Cycle (Every 30s)
        if (now - lastWeatherChangeTime.current > 30000) {
          lastWeatherChangeTime.current = now;
          const pool = STAGE_WEATHER_POOLS[curStage.id] || STAGE_WEATHER_POOLS[curStage.theme] || ['clear', 'rain', 'snow', 'fog', 'ash'];
          weatherPoolIndex.current = (weatherPoolIndex.current + 1) % pool.length;
          const nextType = pool[weatherPoolIndex.current];
          const nextWeather = WEATHERS[nextType] || WEATHERS.clear;

          weatherRef.current = nextWeather;
          setCurrentWeather(nextWeather);
          setWeatherBanner(nextWeather);

          soundManager.playLevelUp();
          if (canvasRef.current) {
            initWeatherParticles(nextType, canvasRef.current.width, canvasRef.current.height);
          }

          setTimeout(() => {
            setWeatherBanner(null);
          }, 4500);
        }

        // Check Stage Victory Condition
        if (!curStage.isEndless && elapsedSec >= curStage.durationSeconds) {
          const allBossesSpawned = curStage.bosses.every((b) => spawnedBosses.current.has(b.name));
          const hasAliveBoss = enemiesRef.current.some((e) => e.isBoss && e.hp > 0 && !e.isDead);

          if (allBossesSpawned && !hasAliveBoss) {
            setGameState('victory');
            soundManager.stopBgm();
            soundManager.playVictory();
            onFinishGameRef.current(goldEarnedRef.current, killsRef.current, true, curStage.id, elapsedSec);
            return;
          }
        }


        // 1. Player Movement & Position
        const dx = moveDir.current.x;
        const dy = moveDir.current.y;
        if (dx !== 0 || dy !== 0) {
          playerRef.current.x += dx * calculatedSpeed * dt;
          playerRef.current.y += dy * calculatedSpeed * dt;
          playerRef.current.isMoving = true;
          if (dx > 0) playerRef.current.facingRight = true;
          if (dx < 0) playerRef.current.facingRight = false;
        } else {
          playerRef.current.isMoving = false;
        }

        const px = playerRef.current.x;
        const py = playerRef.current.y;

        // Player Passive Regen
        if (dt > 0 && calculatedRegen > 0) {
          setHp((prev) => Math.min(maxHpRef.current, prev + calculatedRegen * dt));
        }

        // 2. Weapon Auto-Firing System
        const wRangeMult = weatherRef.current.attackRangeMult;

        curEquippedWeapons.forEach((pw) => {
          const wDef = WEAPONS[pw.id];
          if (!wDef) return;
          const levelInfo = wDef.levels[pw.level - 1];
          const weaponBaseDmg = (levelInfo.damage + calculatedFlatAttack) * calculatedDamageMult;

          if (wDef.type === 'orbit') {
            // Orbiting weapons maintain continuous projectiles
            const existing = projectilesRef.current.filter((p) => p.weaponId === pw.id);
            if (existing.length !== levelInfo.amount) {
              // Clear old orbit projectiles for this weapon to prevent duplicate stacking
              projectilesRef.current = projectilesRef.current.filter((p) => p.weaponId !== pw.id);
              for (let i = 0; i < levelInfo.amount; i++) {
                projectilesRef.current.push({
                  id: Math.random().toString(),
                  x: px,
                  y: py,
                  vx: 0,
                  vy: 0,
                  damage: weaponBaseDmg,
                  radius: 10 * levelInfo.area * wRangeMult,
                  color: wDef.color,
                  pierce: 99,
                  hitEnemies: new Set(),
                  duration: 999999,
                  spawnTime: now,
                  weaponType: 'orbit',
                  weaponId: pw.id,
                  orbitAngle: (i * Math.PI * 2) / levelInfo.amount,
                  orbitRadius: 75 * levelInfo.area * wRangeMult
                });
              }
            } else {
              existing.forEach((p) => {
                p.damage = weaponBaseDmg;
                p.radius = 10 * levelInfo.area * wRangeMult;
                p.orbitRadius = 75 * levelInfo.area * wRangeMult;
              });
            }
          } else if (now - pw.lastFired >= levelInfo.cooldown * calculatedCooldownMult) {
            pw.lastFired = now;

            // Find nearest enemies (ON-SCREEN ONLY)
            const onScreenEnemies = enemiesRef.current.filter((e) => isEnemyOnScreen(e, px, py));
            const sortedEnemies = [...onScreenEnemies].sort((a, b) => {
              const distA = Math.hypot(a.x - px, a.y - py);
              const distB = Math.hypot(b.x - px, b.y - py);
              return distA - distB;
            });

            const target = sortedEnemies[0];

            if (wDef.type === 'projectile') {
              soundManager.playShoot();
              for (let i = 0; i < levelInfo.amount; i++) {
                let targetAngle = playerRef.current.facingRight ? 0 : Math.PI;
                if (target) {
                  targetAngle = Math.atan2(target.y - py, target.x - px);
                }
                const spread = (i - (levelInfo.amount - 1) / 2) * 0.15;
                const angle = targetAngle + spread;

                projectilesRef.current.push({
                  id: Math.random().toString(),
                  x: px,
                  y: py,
                  vx: Math.cos(angle) * levelInfo.speed * 40,
                  vy: Math.sin(angle) * levelInfo.speed * 40,
                  damage: weaponBaseDmg,
                  radius: 8 * levelInfo.area * wRangeMult,
                  color: wDef.color,
                  pierce: levelInfo.pierce,
                  hitEnemies: new Set(),
                  duration: 2500,
                  spawnTime: now,
                  weaponType: 'projectile',
                  weaponId: pw.id
                });
              }
            } else if (wDef.type === 'aura') {
              soundManager.playSlash();
              projectilesRef.current.push({
                id: Math.random().toString(),
                x: px,
                y: py,
                vx: 0,
                vy: 0,
                damage: weaponBaseDmg,
                radius: 60 * levelInfo.area * wRangeMult,
                color: wDef.color,
                pierce: 99,
                hitEnemies: new Set(),
                duration: 250,
                spawnTime: now,
                weaponType: 'aura',
                weaponId: pw.id
              });
            } else if (wDef.type === 'lightning') {
              soundManager.playExplosion();
              for (let i = 0; i < Math.min(levelInfo.amount, sortedEnemies.length); i++) {
                const en = sortedEnemies[i];
                if (en) {
                  projectilesRef.current.push({
                    id: Math.random().toString(),
                    x: en.x,
                    y: en.y,
                    vx: 0,
                    vy: 0,
                    damage: weaponBaseDmg,
                    radius: 30 * levelInfo.area * wRangeMult,
                    color: wDef.color,
                    pierce: 99,
                    hitEnemies: new Set(),
                    duration: 200,
                    spawnTime: now,
                    weaponType: 'lightning',
                    weaponId: pw.id
                  });
                }
              }
            } else if (wDef.type === 'boomerang') {
              soundManager.playSlash();
              for (let i = 0; i < levelInfo.amount; i++) {
                const angle = (i * Math.PI * 2) / levelInfo.amount + (now / 500);
                projectilesRef.current.push({
                  id: Math.random().toString(),
                  x: px,
                  y: py,
                  vx: Math.cos(angle) * levelInfo.speed * 30,
                  vy: Math.sin(angle) * levelInfo.speed * 30,
                  damage: weaponBaseDmg,
                  radius: 12 * levelInfo.area * wRangeMult,
                  color: wDef.color,
                  pierce: levelInfo.pierce,
                  hitEnemies: new Set(),
                  duration: 2000,
                  spawnTime: now,
                  weaponType: 'boomerang',
                  weaponId: pw.id
                });
              }
            } else if (wDef.type === 'scatter') {
              soundManager.playExplosion();
              for (let i = 0; i < levelInfo.amount; i++) {
                const rx = (Math.random() - 0.5) * 300 * wRangeMult;
                const ry = (Math.random() - 0.5) * 300 * wRangeMult;
                projectilesRef.current.push({
                  id: Math.random().toString(),
                  x: px + rx,
                  y: py + ry,
                  vx: 0,
                  vy: 0,
                  damage: weaponBaseDmg,
                  radius: 40 * levelInfo.area * wRangeMult,
                  color: wDef.color,
                  pierce: 99,
                  hitEnemies: new Set(),
                  duration: 300,
                  spawnTime: now,
                  weaponType: 'scatter',
                  weaponId: pw.id
                });
              }
            } else if (wDef.type === 'beam') {
              soundManager.playShoot();
              let targetAngle = playerRef.current.facingRight ? 0 : Math.PI;
              if (target) {
                targetAngle = Math.atan2(target.y - py, target.x - px);
              }
              projectilesRef.current.push({
                id: Math.random().toString(),
                x: px,
                y: py,
                vx: Math.cos(targetAngle),
                vy: Math.sin(targetAngle),
                damage: weaponBaseDmg,
                radius: 16 * levelInfo.area * wRangeMult,
                color: wDef.color,
                pierce: 99,
                hitEnemies: new Set(),
                duration: 350,
                spawnTime: now,
                weaponType: 'beam',
                weaponId: pw.id
              });
            }
          }
        });

        // 3. Enemy Spawner Engine
        if (now - lastSpawnTime.current > Math.max(250, 1200 - elapsedSec * 2)) {
          lastSpawnTime.current = now;

          // Spawn in ring outside view
          const spawnAngle = Math.random() * Math.PI * 2;
          const spawnDist = Math.max(canvas.width, canvas.height) * 0.6 + 50;
          const sx = px + Math.cos(spawnAngle) * spawnDist;
          const sy = py + Math.sin(spawnAngle) * spawnDist;

          // Select enemy type based on elapsed time
          let eType: Enemy['type'] = 'bat';
          let eHp = 15 + elapsedSec * 1.2;
          let eSpeed = 80 + Math.random() * 20;
          let eColor = '#38bdf8';
          let expVal = 10;

          const rand = Math.random();
          if (elapsedSec > 60 && rand < 0.4) {
            eType = 'skeleton';
            eHp = 45 + elapsedSec * 2;
            eColor = '#f8fafc';
            expVal = 25;
          } else if (elapsedSec > 120 && rand < 0.25) {
            eType = 'zombie';
            eHp = 90 + elapsedSec * 3;
            eSpeed = 50;
            eColor = '#22c55e';
            expVal = 40;
          } else if (elapsedSec > 180 && rand < 0.2) {
            eType = 'orc';
            eHp = 180 + elapsedSec * 4;
            eSpeed = 70;
            eColor = '#dc2626';
            expVal = 80;
          }

          enemiesRef.current.push({
            id: Math.random().toString(),
            type: eType,
            name: eType,
            x: sx,
            y: sy,
            hp: eHp,
            maxHp: eHp,
            speed: eSpeed,
            damage: Math.min(30, 8 + elapsedSec * 0.05),
            size: eType === 'orc' ? 20 : 12,
            expValue: expVal,
            goldChance: 0.25,
            color: eColor
          });
        }

        // --- High-Pressure Combat Warnings (BOSS & Monster Horde Waves) ---
        let currentLoopWarning: WarningTarget | null = null;

        // 1. Stage Boss Spawn Pre-Warning & Spawn Engine
        stage.bosses.forEach((b) => {
          // Pre-Warning Phase (10s before spawn)
          if (!spawnedBosses.current.has(b.name) && elapsedSec >= b.spawnTime - 10 && elapsedSec < b.spawnTime) {
            if (!bossSpawnLocations.current.has(b.name)) {
              const spawnAngle = Math.random() * Math.PI * 2;
              const sx = px + Math.cos(spawnAngle) * 450;
              const sy = py + Math.sin(spawnAngle) * 450;
              bossSpawnLocations.current.set(b.name, { x: sx, y: sy });
            }
            const loc = bossSpawnLocations.current.get(b.name)!;

            if (lastPlayedWarningSound.current !== 'boss_' + b.name) {
              soundManager.playBossWarning();
              lastPlayedWarningSound.current = 'boss_' + b.name;
            }

            currentLoopWarning = {
              id: 'boss_' + b.name,
              type: 'boss',
              title: `⚠️ 警告：BOSS【${b.name}】即将来袭！`,
              subtitle: '强大兽王即将撕裂空间，准备应对高压战斗！',
              remainingSeconds: Math.max(1, b.spawnTime - elapsedSec),
              worldX: loc.x,
              worldY: loc.y
            };
          }

          // Spawn Boss at spawn time
          if (elapsedSec >= b.spawnTime && !spawnedBosses.current.has(b.name)) {
            spawnedBosses.current.add(b.name);
            soundManager.playBossWarning();
            screenShake.current = 25;

            const loc = bossSpawnLocations.current.get(b.name) || {
              x: px + 400,
              y: py + 400
            };

            let bossHp = 2500;
            let size = 32;
            if (b.bossType === 'abyssal_dragon') { bossHp = 5500; size = 42; }
            if (b.bossType === 'lich_king') { bossHp = 12000; size = 48; }

            enemiesRef.current.push({
              id: Math.random().toString(),
              type: 'boss',
              name: b.name,
              x: loc.x,
              y: loc.y,
              hp: bossHp,
              maxHp: bossHp,
              speed: 65,
              damage: 25,
              size: size,
              expValue: 500,
              goldChance: 1.0,
              color: '#ef4444',
              isBoss: true,
              bossType: b.bossType
            });
          }
        });

        // 2. Monster Horde Waves Pre-Warning & Spawn Engine (Every 60s at 45s, 105s, 165s, etc.)
        const HORDE_TIMES = [45, 105, 165, 225, 285, 345, 405, 465, 525, 585];
        HORDE_TIMES.forEach((ht) => {
          // Pre-Warning Phase (6s before horde wave)
          if (!spawnedHordes.current.has(ht) && elapsedSec >= ht - 6 && elapsedSec < ht) {
            if (!hordeSpawnLocations.current.has(ht)) {
              const spawnAngle = Math.random() * Math.PI * 2;
              const hx = px + Math.cos(spawnAngle) * 480;
              const hy = py + Math.sin(spawnAngle) * 480;
              hordeSpawnLocations.current.set(ht, { x: hx, y: hy });
            }
            const loc = hordeSpawnLocations.current.get(ht)!;

            if (!currentLoopWarning) {
              if (lastPlayedWarningSound.current !== 'horde_' + ht) {
                soundManager.playBossWarning();
                lastPlayedWarningSound.current = 'horde_' + ht;
              }

              currentLoopWarning = {
                id: 'horde_' + ht,
                type: 'horde',
                title: '⚠️ 警报：大规模异变怪物潮即将来袭！',
                subtitle: '海量狂暴敌军正迅速收紧包围圈！',
                remainingSeconds: Math.max(1, ht - elapsedSec),
                worldX: loc.x,
                worldY: loc.y
              };
            }
          }

          // Spawn Horde Wave at ht
          if (elapsedSec >= ht && !spawnedHordes.current.has(ht)) {
            spawnedHordes.current.add(ht);
            soundManager.playBossWarning();
            screenShake.current = 18;

            const hordeCount = 28;
            for (let i = 0; i < hordeCount; i++) {
              const angle = (i * Math.PI * 2) / hordeCount;
              const spawnDist = 420 + Math.random() * 80;
              const sx = px + Math.cos(angle) * spawnDist;
              const sy = py + Math.sin(angle) * spawnDist;

              enemiesRef.current.push({
                id: Math.random().toString(),
                type: 'orc',
                name: '狂暴巨兽',
                x: sx,
                y: sy,
                hp: 85 + elapsedSec * 2,
                maxHp: 85 + elapsedSec * 2,
                speed: 95,
                damage: 15,
                size: 16,
                expValue: 35,
                goldChance: 0.3,
                color: '#ef4444'
              });
            }
          }
        });

        // Sync Warning Target State
        setActiveWarning(currentLoopWarning);

        // Update i-frame and hitFlash timers
        if (playerRef.current.iFrameTimer > 0) {
          playerRef.current.iFrameTimer -= dt;
        }
        if (playerRef.current.hitFlashTimer > 0) {
          playerRef.current.hitFlashTimer -= dt;
        }

        // Damage Handler with Invincibility Frames (i-frames) Cooldown & Visual Feedback
        const takePlayerDamage = (rawDamage: number) => {
          if (isUltActive || playerRef.current.iFrameTimer > 0) return;

          const dmgAfterArmor = Math.max(0.5, rawDamage - calculatedArmor);
          const dmg = Math.max(1, Math.round(dmgAfterArmor * (1 - calculatedDamageReductionPct)));
          playerRef.current.iFrameTimer = 0.5; // 0.5 seconds of damage immunity
          playerRef.current.hitFlashTimer = 0.5;
          soundManager.playHit();
          screenShake.current = Math.max(screenShake.current, 8);

          // Show floating red damage number above player head
          floatingTextsRef.current.push({
            id: Math.random().toString(),
            x: playerRef.current.x + (Math.random() - 0.5) * 12,
            y: playerRef.current.y - 32,
            text: `-${dmg}HP`,
            color: '#ef4444',
            life: 0,
            maxLife: 40,
            isCrit: true
          });

          setHp((prev) => {
            const nextHp = prev - dmg;
            if (nextHp <= 0) {
              handlePlayerDeath();
            }
            return Math.max(0, nextHp);
          });
        };

        // 4. Update Enemy Behaviors & Boss Attacks
        enemiesRef.current.forEach((enemy) => {
          const edx = px - enemy.x;
          const edy = py - enemy.y;
          const edist = Math.hypot(edx, edy);

          // Boss Telegraph Logic
          if (enemy.isBoss) {
            if (!enemy.specialCooldown) enemy.specialCooldown = 4000;
            if (!enemy.lastSpecial) enemy.lastSpecial = now;

            if (now - enemy.lastSpecial > enemy.specialCooldown) {
              enemy.lastSpecial = now;
              // Start Telegraph Warning
              enemy.telegraph = {
                type: Math.random() > 0.5 ? 'dash' : 'aoe',
                targetX: px,
                targetY: py,
                radius: 120,
                startTime: now,
                duration: 1200
              };
            }

            if (enemy.telegraph && now - enemy.telegraph.startTime >= enemy.telegraph.duration) {
              // Execute Boss Attack
              soundManager.playExplosion();
              screenShake.current = 10;
              const t = enemy.telegraph;
              enemy.telegraph = null;

              if (t.type === 'aoe') {
                const distToAoe = Math.hypot(px - t.targetX, py - t.targetY);
                if (distToAoe <= (t.radius || 120)) {
                  takePlayerDamage(35);
                }
              } else if (t.type === 'dash') {
                enemy.x = t.targetX;
                enemy.y = t.targetY;
              }
            }
          }

          // Move toward player with weather speed multiplier
          const wSpeedMult = weatherRef.current.enemySpeedMult;
          if (edist > 0) {
            enemy.x += (edx / edist) * (enemy.speed * wSpeedMult) * dt;
            enemy.y += (edy / edist) * (enemy.speed * wSpeedMult) * dt;
          }

          // Check Player Collision with i-frame damage
          if (edist < enemy.size + 14) {
            takePlayerDamage(enemy.damage);
          }
        });

        // Helper Player Death Handler
        function handlePlayerDeath() {
          if (revivesLeftRef.current > 0) {
            revivesLeftRef.current -= 1;
            setRevivesLeft(revivesLeftRef.current);
            setHp(maxHpRef.current);
            soundManager.playLevelUp();
            screenShake.current = 20;
            // Clear nearby enemies
            enemiesRef.current = enemiesRef.current.filter((e) => Math.hypot(e.x - px, e.y - py) > 400);
          } else {
            setGameState('gameover');
            soundManager.stopBgm();
            soundManager.playGameOver();
            onFinishGameRef.current(goldEarnedRef.current, killsRef.current, false, curStage.id, elapsedSec);
          }
        }


        // 5. Update Projectiles & Damage Collisions
        projectilesRef.current.forEach((proj) => {
          if (proj.weaponType === 'orbit') {
            proj.orbitAngle = (proj.orbitAngle || 0) + 2.5 * dt;
            proj.x = px + Math.cos(proj.orbitAngle) * (proj.orbitRadius || 75);
            proj.y = py + Math.sin(proj.orbitAngle) * (proj.orbitRadius || 75);
          } else if (proj.weaponType === 'aura') {
            proj.x = px;
            proj.y = py;
          } else if (proj.weaponType === 'beam') {
            proj.x = px;
            proj.y = py;
          } else {
            proj.x += proj.vx * dt;
            proj.y += proj.vy * dt;
          }

          // Collision with Enemies (Only hit enemies on screen)
          enemiesRef.current.forEach((enemy) => {
            if (proj.hitEnemies.has(enemy.id)) return;
            if (!isEnemyOnScreen(enemy, px, py)) return;

            const dist = Math.hypot(enemy.x - proj.x, enemy.y - proj.y);
            if (dist < enemy.size + proj.radius) {
              proj.hitEnemies.add(enemy.id);
              proj.pierce -= 1;

              // Deal Damage with Crit & Lifesteal
              const isCrit = Math.random() < calculatedCritRate;
              const hitDamage = isCrit ? proj.damage * 2.0 : proj.damage;
              enemy.hp -= hitDamage;
              soundManager.playHit();

              // Lifesteal heal
              if (calculatedLifesteal > 0) {
                const lifestealHeal = Math.round(hitDamage * calculatedLifesteal);
                if (lifestealHeal > 0) {
                  setHp((prev) => Math.min(maxHp, prev + lifestealHeal));
                  floatingTextsRef.current.push({
                    id: Math.random().toString(),
                    x: px + (Math.random() - 0.5) * 16,
                    y: py - 32,
                    text: `+${lifestealHeal}HP`,
                    color: '#22c55e',
                    life: 0,
                    maxLife: 30,
                    isCrit: false
                  });
                }
              }

              // Spawn particles & Floating Text
              floatingTextsRef.current.push({
                id: Math.random().toString(),
                x: enemy.x + (Math.random() - 0.5) * 10,
                y: enemy.y - 10,
                text: `${Math.round(hitDamage)}${isCrit ? ' 暴击!' : ''}`,
                color: isCrit ? '#f59e0b' : proj.color,
                life: 0,
                maxLife: isCrit ? 40 : 30,
                isCrit: isCrit
              });

              // Knockback (Aura / 烈焰领域 does not knockback)
              if (proj.weaponType !== 'aura' && proj.weaponId !== 'aura') {
                const kx = enemy.x - proj.x;
                const ky = enemy.y - proj.y;
                const klen = Math.hypot(kx, ky) || 1;
                enemy.x += (kx / klen) * 12;
                enemy.y += (ky / klen) * 12;
              }

              // Check Enemy Death
              if (enemy.hp <= 0 && !enemy.isDead) {
                killEnemy(enemy);
              }
            }
          });
        });

        // Filter Dead Enemies & Expired Projectiles
        enemiesRef.current = enemiesRef.current.filter((e) => e.hp > 0);
        projectilesRef.current = projectilesRef.current.filter(
          (p) => p.pierce > 0 && now - p.spawnTime < p.duration
        );

        // 6. Update Drop Items & Magnet Pickup
        const remainingDropItems: DropItem[] = [];

        dropItemsRef.current.forEach((item) => {
          const idx = item.x - px;
          const idy = item.y - py;
          let idist = Math.hypot(idx, idy);

          if (idist < calculatedMagnet || item.isAttracted) {
            item.isAttracted = true;
            const flySpeed = Math.max(380, 500 - idist);
            item.x -= (idx / idist) * flySpeed * dt;
            item.y -= (idy / idist) * flySpeed * dt;
            idist = Math.hypot(item.x - px, item.y - py);
          }

          if (idist < 24) {
            // Picked up!
            if (item.type.startsWith('exp')) {
              soundManager.playGemPickup();
              floatingTextsRef.current.push({
                id: Math.random().toString(),
                x: px + (Math.random() - 0.5) * 16,
                y: py - 20,
                text: `+${item.value} EXP`,
                color: '#38bdf8',
                life: 0,
                maxLife: 25,
                isCrit: false
              });

              // Charge Ultimate Skill (Max 1000 EXP, stops accumulating when full until released)
              setUltEnergy((prev) => Math.min(1000, prev + item.value));

              setExp((prevExp) => {
                let accumulated = prevExp + item.value;
                let target = maxExpRef.current;
                let gainedLevels = 0;

                while (accumulated >= target) {
                  accumulated -= target;
                  gainedLevels++;
                  target = Math.floor(target * 1.35);
                }

                if (gainedLevels > 0) {
                  maxExpRef.current = target;
                  setMaxExp(target);
                  setLevel((l) => l + gainedLevels);
                  setPendingLevelUps((p) => p + gainedLevels);
                }

                return accumulated;
              });
            } else if (item.type === 'health') {
              soundManager.playGemPickup();
              const healAmt = Math.floor(maxHpRef.current * 0.25);
              setHp((prev) => Math.min(maxHpRef.current, prev + healAmt));
              floatingTextsRef.current.push({
                id: Math.random().toString(),
                x: px,
                y: py - 36,
                text: `+${healAmt}HP`,
                color: '#22c55e',
                life: 0,
                maxLife: 40,
                isCrit: true
              });
            } else if (item.type === 'gold') {
              soundManager.playCoinPickup();
              const addVal = Math.round(item.value * calculatedGoldMult);
              goldEarnedRef.current += addVal;
              if (curStage.maxGoldLimit && goldEarnedRef.current > curStage.maxGoldLimit) {
                goldEarnedRef.current = curStage.maxGoldLimit;
              }
              setGoldEarned(goldEarnedRef.current);
            } else if (item.type === 'chest') {
              setIsPaused(true);
              soundManager.playChest();

              const upgradesToGive: ActiveUpgradeOption[] = [];

              // Priority 1: Main starting weapon upgrade
              const mainWpEq = curEquippedWeapons.find((w) => w.id === curChar.startingWeaponId) || curEquippedWeapons[0];
              if (mainWpEq) {
                const wDef = WEAPONS[mainWpEq.id];
                if (wDef && mainWpEq.level < wDef.maxLevel) {
                  const nextLvl = wDef.levels[mainWpEq.level];
                  upgradesToGive.push({
                    type: 'weapon',
                    id: wDef.id,
                    name: wDef.name,
                    icon: wDef.icon,
                    description: `【主武器提升】${nextLvl.description}`,
                    currentLevel: mainWpEq.level,
                    isNew: false
                  });
                }
              }

              // Priority 2: Other available weapon or passive upgrades
              const availableOpts = getAvailableOptions();
              availableOpts.forEach((opt) => {
                if (upgradesToGive.length < 3) {
                  if (!upgradesToGive.some((u) => u.id === opt.id && u.type === opt.type)) {
                    upgradesToGive.push(opt);
                  }
                }
              });

              // Fallback if everything is maxed out
              if (upgradesToGive.length === 0) {
                upgradesToGive.push({
                  type: 'passive',
                  id: 'heal_reward',
                  name: '战地医疗包',
                  icon: '💚',
                  description: '恢复 50% 最大生命值',
                  currentLevel: 1,
                  isNew: false
                });
              }

              setChestReward({
                upgrades: upgradesToGive,
                gold: 200 + Math.floor(Math.random() * 150)
              });
            }
          } else {
            remainingDropItems.push(item);
          }
        });

        dropItemsRef.current = remainingDropItems;

        // Update Floating Texts
        floatingTextsRef.current.forEach((ft) => {
          ft.y -= 15 * dt;
          ft.life += 1;
        });
        floatingTextsRef.current = floatingTextsRef.current.filter((ft) => ft.life < ft.maxLife);
      }

      // 7. Render Canvas Graphics
      ctx.save();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Apply Camera Center Focus & Screen Shake
      const px = playerRef.current.x;
      const py = playerRef.current.y;

      let shakeX = 0;
      let shakeY = 0;
      if (screenShake.current > 0) {
        shakeX = (Math.random() - 0.5) * screenShake.current;
        shakeY = (Math.random() - 0.5) * screenShake.current;
        screenShake.current *= 0.9;
      }

      ctx.translate(canvas.width / 2 - px + shakeX, canvas.height / 2 - py + shakeY);

      // Render Stage Background Terrain Grid
      const tileSize = 64;
      const startCol = Math.floor((px - canvas.width) / tileSize);
      const endCol = Math.floor((px + canvas.width) / tileSize);
      const startRow = Math.floor((py - canvas.height) / tileSize);
      const endRow = Math.floor((py + canvas.height) / tileSize);

      ctx.fillStyle = stage.bgTileColor;
      ctx.fillRect(px - canvas.width, py - canvas.height, canvas.width * 2, canvas.height * 2);

      ctx.strokeStyle = stage.gridColor;
      ctx.lineWidth = 1;
      for (let c = startCol; c <= endCol; c++) {
        for (let r = startRow; r <= endRow; r++) {
          ctx.strokeRect(c * tileSize, r * tileSize, tileSize, tileSize);
        }
      }

      // Render Drop Items
      dropItemsRef.current.forEach((item) => drawPixelDropItem(ctx, item));

      // Render Enemies
      enemiesRef.current.forEach((enemy) => drawPixelEnemy(ctx, enemy));

      // Render Projectiles
      projectilesRef.current.forEach((proj) => drawPixelProjectile(ctx, proj));

      // Render Player Character
      const isInvincible = playerRef.current.iFrameTimer > 0;
      const isFlash = playerRef.current.hitFlashTimer > 0 || (isInvincible && Math.floor(Date.now() / 60) % 2 === 0);

      drawPixelPlayer(
        ctx,
        px,
        py,
        character.spriteType,
        character.avatarColor,
        playerRef.current.isMoving,
        playerRef.current.facingRight,
        22,
        isFlash
      );

      // Update Floating Overhead Player Health Bar
      const hpBarW = 36;
      const hpBarH = 5;
      const hpBarX = px - hpBarW / 2;
      const hpBarY = py - 32;
      const hpRatio = Math.max(0, hp / maxHp);

      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fillRect(hpBarX - 1, hpBarY - 1, hpBarW + 2, hpBarH + 2);
      ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#f59e0b' : '#ef4444';
      ctx.fillRect(hpBarX, hpBarY, hpBarW * hpRatio, hpBarH);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = 1;
      ctx.strokeRect(hpBarX - 1, hpBarY - 1, hpBarW + 2, hpBarH + 2);

      // Render Floating Damage Numbers
      floatingTextsRef.current.forEach((ft) => {
        ctx.fillStyle = ft.color;
        ctx.font = 'bold 14px monospace';
        ctx.shadowColor = '#000000';
        ctx.shadowBlur = 4;
        ctx.fillText(ft.text, ft.x, ft.y);
      });

      ctx.restore();

      // Render Screen-space Weather Tint & Visual Weather Particles
      const wCur = weatherRef.current;
      if (wCur.type !== 'clear') {
        if (wCur.bgOverlayColor) {
          ctx.fillStyle = wCur.bgOverlayColor;
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        ctx.save();
        weatherParticlesRef.current.forEach((p) => {
          p.x += p.speedX;
          p.y += p.speedY;

          if (p.x < -100) p.x = canvas.width + 100;
          if (p.x > canvas.width + 100) p.x = -100;
          if (p.y < -100) p.y = canvas.height + 100;
          if (p.y > canvas.height + 100) p.y = -100;

          if (wCur.type === 'rain') {
            ctx.strokeStyle = `rgba(186, 230, 253, ${p.alpha})`;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + p.speedX * 2.5, p.y + p.size);
            ctx.stroke();
          } else if (wCur.type === 'snow') {
            p.extra = (p.extra || 0) + 0.03;
            const wobbleX = p.x + Math.sin(p.extra) * 12;
            ctx.fillStyle = `rgba(240, 249, 255, ${p.alpha})`;
            ctx.beginPath();
            ctx.arc(wobbleX, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (wCur.type === 'ash') {
            p.extra = (p.extra || 0) + 0.04;
            const wobbleX = p.x + Math.sin(p.extra) * 8;
            ctx.fillStyle = `rgba(251, 146, 60, ${p.alpha})`;
            ctx.shadowColor = '#f97316';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(wobbleX, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          } else if (wCur.type === 'fog') {
            p.extra = (p.extra || 0) + 0.005;
            const alphaPulse = p.alpha + Math.sin(p.extra) * 0.03;
            const grad = ctx.createRadialGradient(p.x, p.y, 10, p.x, p.y, p.size);
            grad.addColorStop(0, `rgba(203, 213, 225, ${Math.max(0, alphaPulse)})`);
            grad.addColorStop(1, 'rgba(203, 213, 225, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.restore();
      }

      // Update Active Boss Info & Offscreen Boss Tracking for HUD & Screen Edge Indicators
      const aliveBosses = enemiesRef.current.filter((e) => e.isBoss && !e.isDead && e.hp > 0);
      if (aliveBosses.length > 0) {
        const primaryBoss = aliveBosses[0];
        setActiveBoss((prev) => {
          if (!prev || prev.hp !== primaryBoss.hp || prev.maxHp !== primaryBoss.maxHp || prev.name !== primaryBoss.name) {
            return { name: primaryBoss.name, hp: primaryBoss.hp, maxHp: primaryBoss.maxHp };
          }
          return prev;
        });

        setOffscreenBosses(
          aliveBosses.map((b) => ({
            id: b.id,
            name: b.name,
            worldX: b.x,
            worldY: b.y,
            hp: b.hp,
            maxHp: b.maxHp
          }))
        );
      } else {
        setActiveBoss(null);
        setOffscreenBosses([]);
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [isPaused, gameState, triggerLevelUp, getAvailableOptions, isEnemyOnScreen, initWeatherParticles]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 select-none">
      {/* Canvas Viewport */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full cursor-crosshair" />

      {/* High-Pressure Screen Edge Red Warning Indicators & Directional Pointers */}
      <ScreenEdgeWarning
        warning={activeWarning}
        offscreenBosses={offscreenBosses}
        playerPos={playerRef.current}
        canvasSize={canvasSize}
      />

      {/* 1. Top-Left Minimal HP Bars & Stats (血条在上，数据在下垂直排列，无背景贴边) */}
      <div className="absolute top-1.5 left-2 sm:top-2 sm:left-3 z-20 pointer-events-none flex flex-col gap-1.5">
        {/* Row 1: Player HP Bar & Boss HP Bar side-by-side (简约无重叠) */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Minimal Player HP Bar with Centered Text */}
          <div className="w-28 xs:w-32 sm:w-40 h-3.5 sm:h-4 rounded-full bg-slate-950/90 border border-slate-700/80 relative overflow-hidden flex items-center justify-center shadow-md">
            <div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-400 transition-all duration-150"
              style={{ width: `${Math.max(0, (hp / maxHp) * 100)}%` }}
            />
            <span className="relative z-10 text-[9px] sm:text-[10px] font-mono font-black text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] tracking-tight">
              HP {Math.ceil(hp)} / {Math.ceil(maxHp)}
            </span>
          </div>

          {/* Minimal Boss HP Bar beside Player HP Bar */}
          {activeBoss && (
            <div className="w-28 xs:w-32 sm:w-44 h-3.5 sm:h-4 rounded-full bg-slate-950/90 border border-rose-800/90 relative overflow-hidden flex items-center justify-center shadow-md animate-pulse">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-rose-700 via-red-500 to-amber-500 transition-all duration-100"
                style={{ width: `${Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100)}%` }}
              />
              <span className="relative z-10 text-[9px] sm:text-[10px] font-mono font-black text-rose-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] tracking-tight truncate px-1">
                ☠️ BOSS {Math.ceil(activeBoss.hp)} / {Math.ceil(activeBoss.maxHp)}
              </span>
            </div>
          )}
        </div>

        {/* Row 2: Stats Column (垂直排列，一行一项，无背景) */}
        <div className="flex flex-col gap-0.5 text-xs font-mono font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-1 text-sky-300">
            <span>⏱️</span>
            <span>{Math.floor(gameTimeSec / 60)}:{(gameTimeSec % 60).toString().padStart(2, '0')}</span>
          </div>
          <div className="flex items-center gap-1 text-rose-400">
            <span>💀</span>
            <span>{kills}</span>
          </div>
          <div className="flex items-center gap-1 text-amber-300 font-bold">
            <span>💰</span>
            <span>+{goldEarned}{stage.maxGoldLimit ? `/${stage.maxGoldLimit}` : ''}</span>
          </div>
          <div className="flex items-center gap-1 text-slate-200 text-xs font-sans font-bold" title={`天气: ${currentWeather.name}`}>
            <span className="text-xs">{currentWeather.icon}</span>
            <span>
              {currentWeather.name === '晴朗' ? '晴' :
               currentWeather.name === '暴雨' ? '雨' :
               currentWeather.name === '寒雪' ? '雪' :
               currentWeather.name === '浓雾' ? '雾' :
               currentWeather.name === '烈焰烬雨' ? '烬' : currentWeather.name}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Bottom Screen-Edge EXP Progress Bar with Centered Level and Numbers */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none w-full h-3.5 sm:h-4 bg-slate-950/95 border-t border-slate-800/80 overflow-hidden flex items-center justify-center shadow-lg">
        <div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 transition-all duration-150 opacity-90"
          style={{ width: `${Math.min(100, (exp / maxExp) * 100)}%` }}
        />
        <span className="relative z-10 text-[9px] sm:text-[10px] font-mono font-black text-amber-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] tracking-wider">
          LV.{level} · {exp} / {maxExp} ({Math.min(100, Math.floor((exp / maxExp) * 100))}%)
        </span>
      </div>

      {/* 4. Top-Right Pause Control */}
      <div className="absolute top-2 right-2 sm:top-2.5 sm:right-3 z-20 pointer-events-auto flex items-center">
        <button
          onClick={() => setIsPaused(true)}
          className="flex items-center justify-center p-2 rounded-xl bg-slate-900/90 backdrop-blur border border-slate-700 text-amber-400 hover:text-amber-300 hover:bg-slate-800 transition shadow-lg active:scale-95 cursor-pointer"
          title="暂停游戏"
        >
          <Pause className="w-4 h-4" />
        </button>
      </div>

      {/* Touch / Virtual Joystick Overlay (Exp Energy Charged Ultimate) */}
      <VirtualJoystick
        onMove={(dx, dy) => {
          moveDir.current = { x: dx, y: dy };
        }}
        onUltimate={triggerUltimate}
        onPause={() => setIsPaused(true)}
        ultEnergy={ultEnergy}
        ultMaxEnergy={1000}
        ultIcon={character.ultimate.icon}
        ultName={character.ultimate.name}
      />

      {/* Level Up Selection Modal */}
      {levelUpOptions && (
        <LevelUpModal
          options={levelUpOptions}
          onSelect={handleSelectUpgrade}
          onReroll={handleRerollUpgrades}
          hasRerolled={hasRerolled}
          playerLevel={level}
        />
      )}

      {/* Chest Reward Modal */}
      {chestReward && (
        <ChestModal
          upgrades={chestReward.upgrades}
          goldReward={chestReward.gold}
          onClose={() => {
            // Apply all upgrades in chest reward to player's equipped weapons/passives
            chestReward.upgrades.forEach((option) => {
              if (option.type === 'weapon') {
                setEquippedWeapons((prev) => {
                  const existing = prev.find((w) => w.id === option.id);
                  if (existing) {
                    return prev.map((w) => (w.id === option.id ? { ...w, level: w.level + 1 } : w));
                  }
                  return [...prev, { id: option.id, level: 1, lastFired: 0 }];
                });
              } else if (option.type === 'passive') {
                setEquippedPassives((prev) => {
                  const existing = prev.find((p) => p.id === option.id);
                  if (existing) {
                    return prev.map((p) => (p.id === option.id ? { ...p, level: p.level + 1 } : p));
                  }
                  return [...prev, { id: option.id, level: 1 }];
                });
              } else if (option.id === 'heal_reward') {
                setHp((prev) => Math.min(maxHp, prev + Math.floor(maxHp * 0.5)));
              }
            });

            setGoldEarned((g) => {
              const nextG = g + chestReward.gold;
              if (stage.maxGoldLimit && nextG > stage.maxGoldLimit) {
                return stage.maxGoldLimit;
              }
              return nextG;
            });

            setChestReward(null);
            setIsPaused(false);
          }}
        />
      )}

      {/* Pause Modal */}
      {isPaused && !levelUpOptions && !chestReward && (
        <PauseModal
          onResume={() => setIsPaused(false)}
          onRestart={handleRestartGame}
          onHome={onHome}
          timeSec={gameTimeSec}
          kills={kills}
          gold={goldEarned}
          weapons={equippedWeapons}
          passives={equippedPassives}
          characterName={character.name}
        />
      )}

      {/* Victory / Game Over Modal */}
      {(gameState === 'victory' || gameState === 'gameover') && (
        <GameOverModal
          isVictory={gameState === 'victory'}
          timeSec={gameTimeSec}
          kills={kills}
          goldEarned={goldEarned}
          level={level}
          stageName={stage.name}
          onRestart={handleRestartGame}
          onHome={onHome}
        />
      )}
    </div>
  );
};
