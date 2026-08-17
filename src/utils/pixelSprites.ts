// Canvas High-Definition Game Material Asset & Graphic Renderer for 60fps retro graphics

import { Enemy, Projectile, DropItem } from '../types';
import { getAssetImage } from './gameAssets';

export function drawPixelPlayer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  spriteType: string,
  color: string,
  isMoving: boolean,
  facingRight: boolean,
  size: number = 24,
  hitFlash: boolean = false
) {
  ctx.save();
  ctx.translate(x, y);

  if (!facingRight) {
    ctx.scale(-1, 1);
  }

  // Bobbing animation on move
  const bob = isMoving ? Math.sin(Date.now() / 100) * 3 : 0;

  // Shadow at feet
  ctx.beginPath();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.ellipse(0, size * 0.85, size * 0.8, size * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  const assetImg = getAssetImage(spriteType);

  if (assetImg) {
    // Draw Material Asset Image
    const drawW = size * 2.4;
    const drawH = size * 2.4;
    
    if (hitFlash) {
      // White Hit Flash Aura / Tint
      ctx.save();
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 12;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(assetImg, -drawW / 2, -drawH / 2 + bob, drawW, drawH);
      ctx.restore();
    } else {
      ctx.drawImage(assetImg, -drawW / 2, -drawH / 2 + bob, drawW, drawH);
    }
  } else {
    // Fallback Vector Rendering if asset is still initializing
    if (hitFlash) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, bob, size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.fillStyle = color;
    switch (spriteType) {
      case 'knight': {
        ctx.fillStyle = '#475569';
        ctx.fillRect(-10, -12 + bob, 20, 20);
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(-7, -10 + bob, 14, 12);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-9, -22 + bob, 18, 12);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-5, -18 + bob, 10, 3);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(8, -16 + bob, 4, 18);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(6, 0 + bob, 8, 3);
        break;
      }
      case 'wizard': {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-10, -12 + bob, 20, 22);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-10, 6 + bob, 20, 4);
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(-12, -12 + bob);
        ctx.lineTo(0, -30 + bob);
        ctx.lineTo(12, -12 + bob);
        ctx.fill();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(8, -20 + bob, 3, 24);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(9.5, -22 + bob, 5, 0, Math.PI * 2);
        ctx.fill();
        break;
      }
      case 'ninja': {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-9, -14 + bob, 18, 22);
        ctx.fillStyle = '#10b981';
        ctx.fillRect(-10, -10 + bob, 20, 5);
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(-8, -22 + bob, 16, 10);
        ctx.fillStyle = '#34d399';
        ctx.fillRect(-4, -18 + bob, 10, 2);
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(8, -22 + bob, 3, 22);
        break;
      }
      case 'paladin': {
        ctx.fillStyle = '#d97706';
        ctx.fillRect(-10, -14 + bob, 20, 22);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-7, -12 + bob, 14, 16);
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, -26 + bob, 10, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(-14, -8 + bob, 8, 14);
        break;
      }
      case 'necro': {
        ctx.fillStyle = '#581c87';
        ctx.fillRect(-10, -14 + bob, 20, 22);
        ctx.fillStyle = '#3b0764';
        ctx.fillRect(-9, -24 + bob, 18, 12);
        ctx.fillStyle = '#c084fc';
        ctx.fillRect(-5, -20 + bob, 4, 3);
        ctx.fillRect(1, -20 + bob, 4, 3);
        ctx.fillStyle = '#475569';
        ctx.fillRect(8, -26 + bob, 3, 28);
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(6, -26 + bob, 8, Math.PI * 0.8, Math.PI * 1.8);
        ctx.fill();
        break;
      }
      default: {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, bob, size * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.restore();
}

export function drawPixelEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  hitFlash: boolean = false
) {
  const { x, y, type, size, color, isBoss, bossType, hp, maxHp } = enemy;
  ctx.save();
  ctx.translate(x, y);

  // Telegraph warning for boss attacks
  if (enemy.telegraph) {
    const elapsed = Date.now() - enemy.telegraph.startTime;
    const progress = Math.min(1, elapsed / enemy.telegraph.duration);
    ctx.save();
    ctx.strokeStyle = `rgba(239, 68, 68, ${0.4 + Math.sin(Date.now() / 50) * 0.3})`;
    ctx.fillStyle = `rgba(239, 68, 68, ${0.15 * progress})`;
    ctx.lineWidth = 3;

    if (enemy.telegraph.type === 'aoe') {
      const r = enemy.telegraph.radius || 120;
      ctx.beginPath();
      ctx.arc(0, 0, r * progress, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (enemy.telegraph.type === 'dash') {
      const dx = enemy.telegraph.targetX - x;
      const dy = enemy.telegraph.targetY - y;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(dx, dy);
      ctx.lineWidth = 16;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ground Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(0, size * 0.75, size * 0.85, size * 0.35, 0, 0, Math.PI * 2);
  ctx.fill();

  const anim = Math.sin(Date.now() / 150 + x * 0.05) * 2;
  const assetKey = isBoss && bossType ? bossType : type;
  const enemyAsset = getAssetImage(assetKey);

  if (enemyAsset) {
    // Render High-Definition Material Asset
    const renderScale = isBoss ? 2.6 : 2.2;
    const drawW = size * renderScale;
    const drawH = size * renderScale;

    if (hitFlash) {
      ctx.save();
      ctx.shadowColor = '#ffffff';
      ctx.shadowBlur = 12;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(enemyAsset, -drawW / 2, -drawH / 2 + anim, drawW, drawH);
      ctx.restore();
    } else {
      ctx.drawImage(enemyAsset, -drawW / 2, -drawH / 2 + anim, drawW, drawH);
    }
  } else {
    // Fallback Vector Rendering if image is still loading
    if (hitFlash) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, size * 1.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (isBoss) {
      switch (bossType) {
        case 'vampire_lord': {
          ctx.fillStyle = '#991b1b';
          ctx.beginPath();
          ctx.moveTo(-size * 0.8, -size * 0.2);
          ctx.lineTo(0, size * 1.2);
          ctx.lineTo(size * 0.8, -size * 0.2);
          ctx.fill();
          ctx.fillStyle = '#18181b';
          ctx.fillRect(-size * 0.5, -size * 0.6, size, size * 1.2);
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(-size * 0.4, -size * 1.1, size * 0.8, size * 0.6);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(-size * 0.25, -size * 0.9, size * 0.2, size * 0.15);
          ctx.fillRect(size * 0.05, -size * 0.9, size * 0.2, size * 0.15);
          ctx.fillStyle = '#f59e0b';
          ctx.fillRect(-size * 0.45, -size * 1.3, size * 0.9, size * 0.25);
          break;
        }
        case 'abyssal_dragon': {
          ctx.fillStyle = '#1e1b4b';
          ctx.beginPath();
          ctx.arc(0, 0, size, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#4338ca';
          ctx.beginPath();
          ctx.arc(0, 0, size * 0.7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#312e81';
          ctx.beginPath();
          ctx.moveTo(-size * 0.5, 0);
          ctx.lineTo(-size * 1.6, -size * 1.2 + anim * 5);
          ctx.lineTo(-size * 0.8, size * 0.2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(size * 0.5, 0);
          ctx.lineTo(size * 1.6, -size * 1.2 + anim * 5);
          ctx.lineTo(size * 0.8, size * 0.2);
          ctx.fill();
          ctx.fillStyle = '#fb923c';
          ctx.beginPath();
          ctx.arc(-size * 0.3, -size * 0.3, size * 0.2, 0, Math.PI * 2);
          ctx.arc(size * 0.3, -size * 0.3, size * 0.2, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case 'lich_king': {
          ctx.fillStyle = '#2e1065';
          ctx.beginPath();
          ctx.arc(0, 0, size, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.fillRect(-size * 0.4, -size * 0.6, size * 0.8, size * 0.8);
          ctx.fillStyle = '#020617';
          ctx.fillRect(-size * 0.3, -size * 0.4, size * 0.2, size * 0.25);
          ctx.fillRect(size * 0.1, -size * 0.4, size * 0.2, size * 0.25);
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(-size * 0.25, -size * 0.35, size * 0.1, size * 0.1);
          ctx.fillRect(size * 0.15, -size * 0.35, size * 0.1, size * 0.1);
          break;
        }
      }
    } else {
      switch (type) {
        case 'bat': {
          ctx.fillStyle = color;
          const wingY = anim * 4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(-size * 1.5, -size * 0.8 + wingY);
          ctx.lineTo(-size * 0.6, size * 0.5);
          ctx.lineTo(0, 0);
          ctx.lineTo(size * 0.6, size * 0.5);
          ctx.lineTo(size * 1.5, -size * 0.8 + wingY);
          ctx.fill();
          ctx.fillStyle = '#1e1b4b';
          ctx.beginPath();
          ctx.arc(0, 0, size * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(-3, -2, 2, 2);
          ctx.fillRect(1, -2, 2, 2);
          break;
        }
        case 'skeleton': {
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(0, -size * 0.3, size * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(-4, -size * 0.4, 3, 4);
          ctx.fillRect(1, -size * 0.4, 3, 4);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(-size * 0.4, size * 0.2, size * 0.8, size * 0.6);
          break;
        }
        case 'zombie': {
          ctx.fillStyle = color;
          ctx.fillRect(-size * 0.5, -size * 0.8, size, size * 1.5);
          ctx.fillStyle = '#15803d';
          ctx.fillRect(-size * 0.8, -size * 0.2, size * 0.4, 4);
          ctx.fillRect(size * 0.4, -size * 0.2, size * 0.4, 4);
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(-4, -size * 0.5, 3, 3);
          ctx.fillRect(1, -size * 0.5, 3, 3);
          break;
        }
        case 'orc': {
          ctx.fillStyle = color;
          ctx.fillRect(-size * 0.6, -size * 0.7, size * 1.2, size * 1.4);
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.moveTo(-size * 0.5, -size * 0.7);
          ctx.lineTo(-size * 0.9, -size * 1.2);
          ctx.lineTo(-size * 0.3, -size * 0.7);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(size * 0.5, -size * 0.7);
          ctx.lineTo(size * 0.9, -size * 1.2);
          ctx.lineTo(size * 0.3, -size * 0.7);
          ctx.fill();
          break;
        }
        case 'necromancer': {
          ctx.fillStyle = '#4c1d95';
          ctx.beginPath();
          ctx.moveTo(0, -size * 1.1);
          ctx.lineTo(-size * 0.7, size * 0.8);
          ctx.lineTo(size * 0.7, size * 0.8);
          ctx.fill();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(size * 0.6, -size * 0.4, 4, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
        case 'ghost': {
          ctx.fillStyle = 'rgba(203, 213, 225, 0.75)';
          ctx.beginPath();
          ctx.arc(0, -size * 0.2 + anim * 2, size * 0.7, Math.PI, 0, false);
          ctx.lineTo(size * 0.7, size * 0.8);
          ctx.lineTo(size * 0.3, size * 0.5);
          ctx.lineTo(0, size * 0.8);
          ctx.lineTo(-size * 0.3, size * 0.5);
          ctx.lineTo(-size * 0.7, size * 0.8);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = '#0284c7';
          ctx.beginPath();
          ctx.arc(-3, -size * 0.2 + anim * 2, 2.5, 0, Math.PI * 2);
          ctx.arc(3, -size * 0.2 + anim * 2, 2.5, 0, Math.PI * 2);
          ctx.fill();
          break;
        }
      }
    }
  }

  // Boss HP Bar above head
  if (isBoss) {
    const hpRatio = Math.max(0, hp / maxHp);
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(-size, -size * 1.5, size * 2, 8);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-size, -size * 1.5, size * 2 * hpRatio, 8);
    ctx.strokeStyle = '#000000';
    ctx.strokeRect(-size, -size * 1.5, size * 2, 8);
  }

  ctx.restore();
}

export function drawPixelProjectile(
  ctx: CanvasRenderingContext2D,
  proj: Projectile
) {
  const { x, y, radius, color, weaponType, vx, vy } = proj;
  ctx.save();
  ctx.translate(x, y);

  ctx.fillStyle = color;

  switch (weaponType) {
    case 'projectile': {
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      const angle = Math.atan2(vy, vx);
      ctx.rotate(angle);
      // Sharp Flying Dagger
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.moveTo(radius * 1.5, 0);
      ctx.lineTo(-radius, -radius * 0.5);
      ctx.lineTo(-radius * 0.5, 0);
      ctx.lineTo(-radius, radius * 0.5);
      ctx.fill();
      break;
    }
    case 'orbit': {
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      // Rotating Orb or Holy Bible
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      // Inner core
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, radius * 0.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'aura': {
      // Outer flame domain circle (zero shadowBlur for silky smooth high-framerate rendering)
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.16)';
      ctx.fill();

      // Pulsing flame wave inside the domain
      const time = Date.now();
      const pulseR = radius * (0.2 + ((time % 350) / 350) * 0.8);
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      // Flame sparks around domain edge
      for (let i = 0; i < 6; i++) {
        const ang = time / 200 + (i * Math.PI) / 3;
        const fx = Math.cos(ang) * radius;
        const fy = Math.sin(ang) * radius;
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(fx, fy, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'boomerang': {
      const rot = Date.now() / 50;
      ctx.rotate(rot);
      // Holy Cross
      ctx.fillRect(-radius, -radius * 0.3, radius * 2, radius * 0.6);
      ctx.fillRect(-radius * 0.3, -radius, radius * 0.6, radius * 2);
      break;
    }
    case 'lightning': {
      // Lightning bolt strike
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, -600);
      ctx.lineTo((Math.random() - 0.5) * 20, -300);
      ctx.lineTo((Math.random() - 0.5) * 20, -100);
      ctx.lineTo(0, 0);
      ctx.stroke();
      break;
    }
    case 'scatter': {
      // Bouncing Grenade Bomb
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      // Fuse spark
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(0, -radius * 0.8, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'beam': {
      const angle = Math.atan2(vy, vx);
      ctx.rotate(angle);
      // Laser Beam
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(0, -radius, 800, radius * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, -radius * 0.4, 800, radius * 0.8);
      break;
    }
    default: {
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function drawPixelDropItem(
  ctx: CanvasRenderingContext2D,
  item: DropItem
) {
  const { x, y, type } = item;
  ctx.save();
  ctx.translate(x, y);

  const bob = Math.sin(Date.now() / 200 + x) * 3;

  // Ground item shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 10, 8, 3, 0, 0, Math.PI * 2);
  ctx.fill();

  const itemImg = getAssetImage(type);
  if (itemImg) {
    const itemSize = type === 'chest' ? 28 : (type.startsWith('exp_') ? 22 : 20);
    ctx.drawImage(itemImg, -itemSize / 2, -itemSize / 2 + bob, itemSize, itemSize);
    ctx.restore();
    return;
  }

  switch (type) {
    case 'exp_blue':
      // Blue Diamond EXP Gem
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.beginPath();
      ctx.arc(0, bob, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(0, bob - 7);
      ctx.lineTo(6, bob);
      ctx.lineTo(0, bob + 7);
      ctx.lineTo(-6, bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-2, bob - 3, 3, 3);
      break;
    case 'exp_green':
      // Green Diamond EXP Gem
      ctx.fillStyle = 'rgba(74, 222, 128, 0.35)';
      ctx.beginPath();
      ctx.arc(0, bob, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(0, bob - 9);
      ctx.lineTo(7, bob);
      ctx.lineTo(0, bob + 9);
      ctx.lineTo(-7, bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-2, bob - 4, 3, 3);
      break;
    case 'exp_red':
      // Red Diamond EXP Gem
      ctx.fillStyle = 'rgba(244, 63, 94, 0.35)';
      ctx.beginPath();
      ctx.arc(0, bob, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(0, bob - 11);
      ctx.lineTo(9, bob);
      ctx.lineTo(0, bob + 11);
      ctx.lineTo(-9, bob);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-3, bob - 5, 4, 4);
      break;
    case 'gold':
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(0, bob, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.arc(0, bob, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'health':
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-5, -2 + bob, 10, 4);
      ctx.fillRect(-2, -5 + bob, 4, 10);
      break;
    case 'magnet':
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, bob, 8, Math.PI, 0);
      ctx.stroke();
      break;
    case 'bomb':
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, bob, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-2, -10 + bob, 4, 4);
      break;
    case 'chest':
      // Golden Treasure Chest!
      ctx.fillStyle = '#b45309';
      ctx.fillRect(-10, -8 + bob, 20, 16);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(-10, -8 + bob, 20, 5);
      ctx.fillRect(-2, -2 + bob, 4, 6);
      break;
  }

  ctx.restore();
}
