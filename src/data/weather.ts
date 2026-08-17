import { WeatherEffect, WeatherType } from '../types';

export const WEATHERS: Record<WeatherType, WeatherEffect> = {
  clear: {
    type: 'clear',
    name: '晴朗',
    icon: '☀️',
    description: '气温宜人，风平浪静 (无影响)',
    enemySpeedMult: 1.0,
    attackRangeMult: 1.0,
  },
  rain: {
    type: 'rain',
    name: '暴雨',
    icon: '🌧️',
    description: '湿滑泥泞减缓敌军 (怪物移速 -15%)',
    enemySpeedMult: 0.85,
    attackRangeMult: 1.0,
    bgOverlayColor: 'rgba(15, 23, 42, 0.12)'
  },
  snow: {
    type: 'snow',
    name: '寒雪',
    icon: '❄️',
    description: '冰霜冻化减速敌军，微减射程 (怪物移速 -20%, 范围 -10%)',
    enemySpeedMult: 0.80,
    attackRangeMult: 0.90,
    bgOverlayColor: 'rgba(224, 242, 254, 0.08)'
  },
  fog: {
    type: 'fog',
    name: '浓雾',
    icon: '🌫️',
    description: '迷雾掩映降低攻击范围，敌军突袭 (范围 -20%, 怪物移速 +10%)',
    enemySpeedMult: 1.10,
    attackRangeMult: 0.80,
    bgOverlayColor: 'rgba(100, 116, 139, 0.18)'
  },
  ash: {
    type: 'ash',
    name: '烈焰烬雨',
    icon: '🔥',
    description: '热浪狂风助长威力，提升攻击范围 (范围 +15%, 怪物移速 +5%)',
    enemySpeedMult: 1.05,
    attackRangeMult: 1.15,
    bgOverlayColor: 'rgba(124, 45, 18, 0.15)'
  }
};

export const STAGE_WEATHER_POOLS: Record<string, WeatherType[]> = {
  forest: ['clear', 'rain', 'fog', 'clear', 'snow'],
  lava: ['ash', 'clear', 'ash', 'fog', 'ash'],
  necropolis: ['fog', 'snow', 'rain', 'fog'],
  gold: ['clear', 'rain', 'snow', 'fog', 'ash']
};
