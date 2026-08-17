import React from 'react';

export interface WarningTarget {
  id: string;
  type: 'boss' | 'horde';
  title: string;
  subtitle?: string;
  remainingSeconds: number;
  worldX: number;
  worldY: number;
}

export interface OffscreenBoss {
  id: string;
  name: string;
  worldX: number;
  worldY: number;
  hp: number;
  maxHp: number;
}

interface ScreenEdgeWarningProps {
  warning: WarningTarget | null;
  offscreenBosses: OffscreenBoss[];
  playerPos: { x: number; y: number };
  canvasSize: { width: number; height: number };
}

export const ScreenEdgeWarning: React.FC<ScreenEdgeWarningProps> = ({
  warning,
  offscreenBosses,
  playerPos,
  canvasSize
}) => {
  const { width, height } = canvasSize;
  if (width <= 0 || height <= 0) return null;

  const centerX = width / 2;
  const centerY = height / 2;
  const margin = 45; // Margin from screen edge for indicators

  // Helper to project world coordinate onto screen edge
  const projectToScreenEdge = (worldX: number, worldY: number) => {
    const screenX = centerX + (worldX - playerPos.x);
    const screenY = centerY + (worldY - playerPos.y);

    const dx = screenX - centerX;
    const dy = screenY - centerY;
    const distPx = Math.hypot(dx, dy);

    // Distance in game meters (scaling factor ~20px = 1m)
    const distMeters = Math.max(1, Math.round(distPx / 20));

    // Check if within visible bounds (with margin)
    const isOffscreen =
      screenX < margin ||
      screenX > width - margin ||
      screenY < margin ||
      screenY > height - margin;

    const angleRad = Math.atan2(dy, dx);
    const angleDeg = (angleRad * 180) / Math.PI;

    if (!isOffscreen) {
      return { edgeX: screenX, edgeY: screenY, angleDeg, distMeters, isOffscreen: false };
    }

    const halfW = width / 2 - margin;
    const halfH = height / 2 - margin;

    const cos = Math.cos(angleRad);
    const sin = Math.sin(angleRad);

    const scaleX = cos !== 0 ? Math.abs(halfW / cos) : Infinity;
    const scaleY = sin !== 0 ? Math.abs(halfH / sin) : Infinity;
    const scale = Math.min(scaleX, scaleY);

    const edgeX = centerX + scale * cos;
    const edgeY = centerY + scale * sin;

    return { edgeX, edgeY, angleDeg, distMeters, isOffscreen: true };
  };

  const hasActiveWarning = !!warning;
  const hasOffscreenBosses = offscreenBosses.length > 0;

  if (!hasActiveWarning && !hasOffscreenBosses) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden select-none">
      {/* 1. Flashing Red Hazard Screen Edge Vignette (屏幕边缘红色脉冲警告框) */}
      {hasActiveWarning && (
        <div className="absolute inset-0 border-4 sm:border-8 border-rose-600/80 shadow-[inset_0_0_60px_rgba(225,29,72,0.85)] animate-pulse transition-all duration-300">
          {/* Top/Bottom Danger Stripes Glint */}
          <div className="absolute top-0 inset-x-0 h-2 sm:h-3 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_12px,#000_12px,#000_24px)] opacity-90 shadow-md" />
          <div className="absolute bottom-0 inset-x-0 h-2 sm:h-3 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_12px,#000_12px,#000_24px)] opacity-90 shadow-md" />
          <div className="absolute left-0 inset-y-0 w-2 sm:w-3 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_12px,#000_12px,#000_24px)] opacity-90 shadow-md" />
          <div className="absolute right-0 inset-y-0 w-2 sm:w-3 bg-[repeating-linear-gradient(45deg,#ef4444,#ef4444_12px,#000_12px,#000_24px)] opacity-90 shadow-md" />
        </div>
      )}

      {/* 2. Top Banner Alert Toast (顶部高压战斗告警条) */}
      {warning && (
        <div className="absolute top-14 sm:top-16 inset-x-0 flex justify-center px-4">
          <div className="flex items-center gap-2.5 sm:gap-3 bg-gradient-to-r from-rose-950/90 via-red-900/95 to-rose-950/90 border-2 border-rose-500/90 px-4 sm:px-6 py-2 rounded-2xl shadow-[0_0_25px_rgba(244,63,94,0.6)] backdrop-blur text-white animate-bounce">
            <span className="text-xl sm:text-2xl animate-spin">⚠️</span>
            <div className="flex flex-col text-center">
              <span className="text-xs sm:text-sm font-black tracking-wider text-amber-300 drop-shadow">
                {warning.title}
              </span>
              {warning.subtitle && (
                <span className="text-[10px] sm:text-xs text-rose-200 font-bold">
                  {warning.subtitle} ({warning.remainingSeconds}s)
                </span>
              )}
            </div>
            <span className="text-lg sm:text-xl font-mono font-black text-rose-400 bg-rose-950 px-2 py-0.5 rounded-lg border border-rose-800">
              {warning.remainingSeconds}s
            </span>
          </div>
        </div>
      )}

      {/* 3. Screen Edge Warning Directional Pointers for Active Pre-Warning Target */}
      {warning && (() => {
        const proj = projectToScreenEdge(warning.worldX, warning.worldY);
        return (
          <div
            className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 z-30 transition-all duration-75"
            style={{ left: `${proj.edgeX}px`, top: `${proj.edgeY}px` }}
          >
            {/* Flashing Pointer Badge */}
            <div className="relative flex items-center justify-center bg-rose-600 text-white font-black text-xs px-2.5 py-1 rounded-full border-2 border-amber-300 shadow-[0_0_15px_rgba(244,63,94,0.9)] animate-pulse">
              <span className="mr-1">
                {warning.type === 'boss' ? '☠️ BOSS' : '⚠️ 怪物潮'}
              </span>
              <span className="font-mono text-[10px] text-amber-200">{proj.distMeters}m</span>

              {/* Directional Arrow pointing to target */}
              <div
                className="ml-1 text-sm text-amber-300 inline-block font-bold transform"
                style={{ transform: `rotate(${proj.angleDeg}deg)` }}
              >
                ➔
              </div>

              {/* Pulsing Aura Circle */}
              <div className="absolute inset-0 rounded-full border border-rose-400 animate-ping opacity-75" />
            </div>
          </div>
        );
      })()}

      {/* 4. Off-screen Active Boss Indicators (活着的 BOSS 离屏追踪指示器) */}
      {offscreenBosses.map((boss) => {
        const proj = projectToScreenEdge(boss.worldX, boss.worldY);
        if (!proj.isOffscreen) return null;

        const hpRatio = Math.max(0, (boss.hp / boss.maxHp) * 100);

        return (
          <div
            key={boss.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-0.5 transition-all duration-75"
            style={{ left: `${proj.edgeX}px`, top: `${proj.edgeY}px` }}
          >
            <div className="flex items-center gap-1 bg-slate-950/95 border-2 border-rose-500 text-white text-[11px] font-black px-2.5 py-1 rounded-xl shadow-[0_0_12px_rgba(239,68,68,0.8)] backdrop-blur">
              <span className="text-rose-400 animate-pulse">☠️ {boss.name}</span>
              <span className="font-mono text-amber-300 text-[10px]">{proj.distMeters}m</span>
              <div
                className="text-xs text-rose-400 font-bold inline-block transform ml-0.5"
                style={{ transform: `rotate(${proj.angleDeg}deg)` }}
              >
                ➔
              </div>
            </div>
            {/* Mini Health Bar for Offscreen Boss */}
            <div className="w-16 h-1.5 bg-slate-900 border border-rose-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-600 to-amber-500 transition-all duration-150"
                style={{ width: `${hpRatio}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
