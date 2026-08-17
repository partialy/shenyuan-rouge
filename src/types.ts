export type WeaponType = 
  | 'orbit'       // Rotating around player (e.g. Magic Orb, Holy Bible)
  | 'projectile'  // Fired at nearest enemy (e.g. Magic Arrow, Dagger)
  | 'aura'        // Continuous AOE around player (e.g. Flame Ring, Poison Field)
  | 'lightning'   // Random lightning strike from sky
  | 'boomerang'   // Throw out and return (e.g. Cross, Scythe)
  | 'beam'        // Piercing laser/light beam
  | 'scatter';     // Explosive grenade/bomb

export interface WeaponLevelInfo {
  damage: number;
  cooldown: number; // in milliseconds
  amount: number;   // projectile/orbit count
  speed: number;
  area: number;     // scale multiplier
  pierce: number;   // max pierce count
  description: string;
}

export interface Weapon {
  id: string;
  name: string;
  icon: string;     // Emoji or icon representation
  color: string;
  type: WeaponType;
  maxLevel: number;
  levels: WeaponLevelInfo[];
}

export interface PlayerWeaponState {
  id: string;
  level: number;
  lastFired: number;
}

export interface PassiveSkill {
  id: string;
  name: string;
  icon: string;
  description: string;
  maxLevel: number;
  statKey: 'maxHp' | 'damageMult' | 'cooldownMult' | 'moveSpeed' | 'magnetRange' | 'goldMult' | 'armor' | 'regen';
  bonusPerLevel: number; // e.g. 0.1 means +10%
}

export interface PlayerPassiveState {
  id: string;
  level: number;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  avatarColor: string;
  spriteType: 'knight' | 'wizard' | 'ninja' | 'paladin' | 'necro';
  startingWeaponId: string;
  unlocked: boolean;
  unlockCost: number; // gold
  baseStats: {
    maxHp: number;
    moveSpeed: number; // px per second
    damageMult: number; // 1.0 = 100%
    cooldownMult: number; // 1.0 = normal, 0.8 = 20% faster
    magnetRange: number; // px (100px = 100%)
    armor: number;
    regen: number; // HP per sec
    flatAttack?: number; // Base flat attack damage (default 5)
  };
  ultimate: {
    name: string;
    description: string;
    cooldown: number; // ms
    duration: number; // ms
    icon: string;
  };
}

export interface MetaUpgrade {
  id: string;
  name: string;
  icon: string;
  description: string;
  maxLevel: number;
  baseCost: number;
  costMultiplier: number;
  statKey: 'maxHp' | 'damageMult' | 'cooldownMult' | 'moveSpeed' | 'magnetRange' | 'goldMult' | 'armor' | 'revives';
  bonusPerLevel: number;
}

export interface TalentStatBonus {
  maxHp?: number;
  flatAttack?: number; // e.g. +3 base attack
  damageMult?: number; // e.g. 0.08 for +8%
  damageReductionPct?: number; // e.g. 0.15 for 15% resilience / damage reduction
  lifesteal?: number; // e.g. 0.07 for 7% lifesteal
  cooldownMult?: number; // e.g. 0.08 for -8% cooldown
  moveSpeed?: number; // e.g. 0.10 for +10%
  magnetRange?: number; // e.g. 0.30 for +30%
  armor?: number; // e.g. 0.6 fixed damage reduction
  regen?: number; // e.g. 1 HP/s
  goldMult?: number; // e.g. 0.20
  expMult?: number; // e.g. 0.15
  revives?: number; // e.g. 1
  areaMult?: number; // e.g. 0.15
  projectileCount?: number; // e.g. 1
  critRate?: number; // e.g. 0.10
  critDamage?: number; // e.g. 0.50
}

export interface TalentNodeLevelConfig {
  level: number;
  cost: number; // talent points needed for this level (usually 1)
  description: string;
  stats: TalentStatBonus;
}

export interface TalentNode {
  id: string;
  pathId: string;
  tier: number; // 1, 2, 3, 4...
  name: string;
  icon: string;
  maxLevel: number;
  requiresId: string | null; // Previous node requirement in the path
  levels: TalentNodeLevelConfig[];
}

export interface TalentPath {
  id: string;
  name: string;
  themeColor: string;
  icon: string;
  description: string;
  nodes: TalentNode[];
}

export interface MetaPlayerState {
  gold: number;
  unlockedCharacters: string[];
  unlockedStages: string[];
  upgrades: Record<string, number>; // upgradeId -> level (Permanent Gold Upgrades)
  talentTree: Record<string, number>; // nodeId -> level (Attribute Enhancement Tree, Resettable)
  totalTalentPoints: number; // default 30
  highScores: Record<string, number>; // stageId -> highest score/seconds
  totalKills: number;
}

export interface Enemy {
  id: string;
  type: 'bat' | 'skeleton' | 'zombie' | 'orc' | 'necromancer' | 'ghost' | 'boss';
  name: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  size: number; // radius
  expValue: number;
  goldChance: number;
  color: string;
  isDead?: boolean;
  isBoss?: boolean;
  bossType?: 'vampire_lord' | 'abyssal_dragon' | 'lich_king';
  specialCooldown?: number;
  lastSpecial?: number;
  telegraph?: {
    type: 'dash' | 'aoe' | 'laser';
    targetX: number;
    targetY: number;
    radius?: number;
    startTime: number;
    duration: number;
  } | null;
}

export interface Projectile {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  radius: number;
  color: string;
  pierce: number;
  hitEnemies: Set<string>;
  duration: number;
  spawnTime: number;
  weaponType: WeaponType;
  weaponId: string;
  orbitAngle?: number;
  orbitRadius?: number;
  isEnemy?: boolean;
}

export interface DropItem {
  id: string;
  x: number;
  y: number;
  type: 'exp_blue' | 'exp_green' | 'exp_red' | 'gold' | 'health' | 'magnet' | 'bomb' | 'chest';
  value: number;
  spawnTime: number;
  isAttracted?: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  maxLife: number;
  life: number;
}

export interface FloatingText {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  isCrit?: boolean;
}

export interface Stage {
  id: string;
  name: string;
  description: string;
  theme: 'forest' | 'lava' | 'necropolis' | 'gold';
  bgTileColor: string;
  gridColor: string;
  durationSeconds: number; // e.g. 600 (10 mins) or 999999 for endless
  unlocked: boolean;
  unlockCondition: string;
  isEndless?: boolean;
  maxGoldLimit?: number;
  goldRateMult?: number;
  bosses: {
    spawnTime: number; // seconds
    bossType: 'vampire_lord' | 'abyssal_dragon' | 'lich_king';
    name: string;
  }[];
}

export interface ActiveUpgradeOption {
  type: 'weapon' | 'passive';
  id: string;
  name: string;
  icon: string;
  description: string;
  currentLevel: number;
  isNew: boolean;
}

export type WeatherType = 'clear' | 'rain' | 'snow' | 'fog' | 'ash';

export interface WeatherEffect {
  type: WeatherType;
  name: string;
  icon: string;
  description: string;
  enemySpeedMult: number;
  attackRangeMult: number;
  bgOverlayColor?: string;
}
