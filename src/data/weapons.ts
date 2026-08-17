import { Weapon } from '../types';

export const WEAPONS: Record<string, Weapon> = {
  dagger: {
    id: 'dagger',
    name: '飞刀',
    icon: '🗡️',
    color: '#38bdf8',
    type: 'projectile',
    maxLevel: 8,
    levels: [
      { damage: 15, cooldown: 800, amount: 1, speed: 12, area: 1, pierce: 1, description: '向移动方向发射1把急速飞刀' },
      { damage: 18, cooldown: 750, amount: 2, speed: 13, area: 1, pierce: 1, description: '增加1把飞刀并缩短冷却' },
      { damage: 22, cooldown: 700, amount: 2, speed: 14, area: 1, pierce: 2, description: '提升伤害且穿透+1' },
      { damage: 28, cooldown: 650, amount: 3, speed: 15, area: 1, pierce: 2, description: '飞刀数量提升至3' },
      { damage: 35, cooldown: 600, amount: 3, speed: 16, area: 1.2, pierce: 3, description: '增大飞刀体积与伤害' },
      { damage: 45, cooldown: 550, amount: 4, speed: 17, area: 1.2, pierce: 3, description: '飞刀数量提升至4' },
      { damage: 55, cooldown: 500, amount: 5, speed: 18, area: 1.3, pierce: 4, description: '穿透+1并极速发射5把飞刀' },
      { damage: 70, cooldown: 400, amount: 6, speed: 20, area: 1.5, pierce: 5, description: '【暴风万刀】狂暴连发，毁灭前路敌人' }
    ]
  },
  orb: {
    id: 'orb',
    name: '魔法法球',
    icon: '🔮',
    color: '#a855f7',
    type: 'orbit',
    maxLevel: 8,
    levels: [
      { damage: 12, cooldown: 0, amount: 2, speed: 3, area: 1, pierce: 99, description: '2个环绕主角旋转的魔法奥术球' },
      { damage: 16, cooldown: 0, amount: 3, speed: 3.5, area: 1, pierce: 99, description: '法球数量增加至 3 个' },
      { damage: 22, cooldown: 0, amount: 4, speed: 4, area: 1.1, pierce: 99, description: '法球数量增加至 4 个' },
      { damage: 28, cooldown: 0, amount: 5, speed: 4.5, area: 1.2, pierce: 99, description: '法球数量增加至 5 个' },
      { damage: 36, cooldown: 0, amount: 6, speed: 5, area: 1.3, pierce: 99, description: '旋转加速，法球数量增加至 6 个' },
      { damage: 48, cooldown: 0, amount: 7, speed: 5.5, area: 1.4, pierce: 99, description: '法球数量提升至 7 个' },
      { damage: 62, cooldown: 0, amount: 8, speed: 6, area: 1.5, pierce: 99, description: '法球数量提升至 8 个' },
      { damage: 85, cooldown: 0, amount: 9, speed: 7, area: 1.8, pierce: 99, description: '【超新星光环】9球疾速狂转，碾碎一切贴身怪潮' }
    ]
  },
  bible: {
    id: 'bible',
    name: '神圣圣经',
    icon: '📖',
    color: '#fbbf24',
    type: 'orbit',
    maxLevel: 8,
    levels: [
      { damage: 18, cooldown: 0, amount: 2, speed: 2.5, area: 1.1, pierce: 99, description: '2本围绕主角盘旋的神圣法典，带强力击退' },
      { damage: 24, cooldown: 0, amount: 3, speed: 3, area: 1.1, pierce: 99, description: '圣经数量增加至 3 本' },
      { damage: 32, cooldown: 0, amount: 4, speed: 3.5, area: 1.2, pierce: 99, description: '圣经数量增加至 4 本' },
      { damage: 42, cooldown: 0, amount: 5, speed: 4, area: 1.3, pierce: 99, description: '圣经数量增加至 5 本' },
      { damage: 55, cooldown: 0, amount: 6, speed: 4.5, area: 1.4, pierce: 99, description: '提升击退，圣经增加至 6 本' },
      { damage: 70, cooldown: 0, amount: 7, speed: 5, area: 1.5, pierce: 99, description: '圣经数量提升至 7 本' },
      { damage: 90, cooldown: 0, amount: 8, speed: 5.5, area: 1.6, pierce: 99, description: '圣光辉耀，圣经增加至 8 本' },
      { damage: 120, cooldown: 0, amount: 9, speed: 6, area: 1.8, pierce: 99, description: '【圣化天书】9本天书绝对禁飞区，形成无死角结界' }
    ]
  },
  aura: {
    id: 'aura',
    name: '烈焰领域',
    icon: '🔥',
    color: '#ef4444',
    type: 'aura',
    maxLevel: 8,
    levels: [
      { damage: 8, cooldown: 300, amount: 1, speed: 0, area: 1, pierce: 99, description: '持续对周围所有敌人造成火焰灼烧' },
      { damage: 12, cooldown: 280, amount: 1, speed: 0, area: 1.15, pierce: 99, description: '扩大灼烧范围与伤害' },
      { damage: 18, cooldown: 250, amount: 1, speed: 0, area: 1.3, pierce: 99, description: '灼烧频率提高' },
      { damage: 26, cooldown: 220, amount: 1, speed: 0, area: 1.45, pierce: 99, description: '大幅扩大领域半径' },
      { damage: 36, cooldown: 200, amount: 1, speed: 0, area: 1.6, pierce: 99, description: '伤害爆发提升' },
      { damage: 48, cooldown: 180, amount: 1, speed: 0, area: 1.8, pierce: 99, description: '范围进一步扩展，灼烧加速' },
      { damage: 65, cooldown: 150, amount: 1, speed: 0, area: 2.0, pierce: 99, description: '超级巨型地狱火环' },
      { damage: 90, cooldown: 120, amount: 1, speed: 0, area: 2.4, pierce: 99, description: '【炼狱熔炉】极速极热高频高伤炼狱蒸发场' }
    ]
  },
  lightning: {
    id: 'lightning',
    name: '天雷术',
    icon: '⚡',
    color: '#3b82f6',
    type: 'lightning',
    maxLevel: 8,
    levels: [
      { damage: 35, cooldown: 1800, amount: 1, speed: 0, area: 1, pierce: 99, description: '召唤狂雷击中屏幕内随机敌方' },
      { damage: 45, cooldown: 1600, amount: 2, speed: 0, area: 1.1, pierce: 99, description: '落雷数量增加至2道' },
      { damage: 60, cooldown: 1400, amount: 3, speed: 0, area: 1.2, pierce: 99, description: '增加至3道落雷并提高溅射范围' },
      { damage: 80, cooldown: 1200, amount: 4, speed: 0, area: 1.3, pierce: 99, description: '落雷数量增加至4道' },
      { damage: 105, cooldown: 1000, amount: 5, speed: 0, area: 1.4, pierce: 99, description: '5道狂雷高频轰炸' },
      { damage: 135, cooldown: 850, amount: 6, speed: 0, area: 1.5, pierce: 99, description: '6道狂雷，缩短冷却' },
      { damage: 175, cooldown: 700, amount: 7, speed: 0, area: 1.6, pierce: 99, description: '7道落雷轰顶' },
      { damage: 230, cooldown: 500, amount: 9, speed: 0, area: 2.0, pierce: 99, description: '【灭世雷劫】9道苍穹灭世雷暴，高频狂轰全场' }
    ]
  },
  boomerang: {
    id: 'boomerang',
    name: '圣光飞十字',
    icon: '✝️',
    color: '#10b981',
    type: 'boomerang',
    maxLevel: 8,
    levels: [
      { damage: 25, cooldown: 1200, amount: 1, speed: 10, area: 1, pierce: 5, description: '发射回旋飞镖，穿透沿途敌方并折返' },
      { damage: 35, cooldown: 1100, amount: 2, speed: 11, area: 1.1, pierce: 7, description: '数量增加至2个' },
      { damage: 48, cooldown: 1000, amount: 2, speed: 12, area: 1.2, pierce: 9, description: '增加飞行距离与穿透数' },
      { damage: 65, cooldown: 900, amount: 3, speed: 13, area: 1.3, pierce: 12, description: '数量增加至3个' },
      { damage: 85, cooldown: 800, amount: 4, speed: 14, area: 1.4, pierce: 15, description: '4个巨型十字回旋刀盘' },
      { damage: 110, cooldown: 700, amount: 4, speed: 15, area: 1.5, pierce: 20, description: '提升回旋速度与打击范围' },
      { damage: 145, cooldown: 600, amount: 5, speed: 16, area: 1.6, pierce: 25, description: '5个飞十字交叉盘旋' },
      { damage: 195, cooldown: 450, amount: 6, speed: 18, area: 2.0, pierce: 99, description: '【神圣救赎风暴】6个巨大十字光轮撕裂所有敌人' }
    ]
  },
  scatter: {
    id: 'scatter',
    name: '爆裂榴弹',
    icon: '💣',
    color: '#f97316',
    type: 'scatter',
    maxLevel: 8,
    levels: [
      { damage: 40, cooldown: 1500, amount: 1, speed: 8, area: 1, pierce: 1, description: '投掷炸弹，到达指定位置后引发大范围爆炸' },
      { damage: 55, cooldown: 1400, amount: 2, speed: 9, area: 1.1, pierce: 1, description: '一次投掷2颗炸弹' },
      { damage: 75, cooldown: 1300, amount: 2, speed: 10, area: 1.3, pierce: 1, description: '扩大爆炸波及半径' },
      { damage: 100, cooldown: 1150, amount: 3, speed: 11, area: 1.4, pierce: 1, description: '一次投掷3颗炸弹' },
      { damage: 130, cooldown: 1000, amount: 3, speed: 12, area: 1.6, pierce: 1, description: '巨型核弹级爆炸伤害' },
      { damage: 170, cooldown: 850, amount: 4, speed: 13, area: 1.8, pierce: 1, description: '4连发重型高爆弹' },
      { damage: 220, cooldown: 700, amount: 5, speed: 14, area: 2.0, pierce: 1, description: '5连发地毯式轰炸' },
      { damage: 300, cooldown: 500, amount: 6, speed: 16, area: 2.5, pierce: 1, description: '【毁灭核武】6连炸连环大范围殉爆，清屏神器' }
    ]
  },
  beam: {
    id: 'beam',
    name: '死光死星射线',
    icon: '⚡',
    color: '#ec4899',
    type: 'beam',
    maxLevel: 8,
    levels: [
      { damage: 20, cooldown: 2000, amount: 1, speed: 0, area: 1, pierce: 99, description: '发射扫过前方所有敌人的高能贯穿毁灭光束' },
      { damage: 30, cooldown: 1800, amount: 1, speed: 0, area: 1.2, pierce: 99, description: '增宽射线并缩短冷却' },
      { damage: 45, cooldown: 1600, amount: 2, speed: 0, area: 1.3, pierce: 99, description: '双重交叉射线轰炸' },
      { damage: 65, cooldown: 1400, amount: 2, speed: 0, area: 1.5, pierce: 99, description: '提升射线持续时间与伤害' },
      { damage: 90, cooldown: 1200, amount: 3, speed: 0, area: 1.7, pierce: 99, description: '三重死光全方位扫射' },
      { damage: 125, cooldown: 1000, amount: 3, speed: 0, area: 2.0, pierce: 99, description: '极宽高能粒子束' },
      { damage: 170, cooldown: 800, amount: 4, speed: 0, area: 2.2, pierce: 99, description: '四重毁灭炮震慑战场' },
      { damage: 240, cooldown: 600, amount: 5, speed: 0, area: 2.8, pierce: 99, description: '【伽马射线暴】五道超能贯穿射线，融化全屏强敌' }
    ]
  }
};
