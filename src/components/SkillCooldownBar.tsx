import React, { useEffect, useState } from 'react';
import { PlayerWeaponState } from '../types';
import { WEAPONS } from '../data/weapons';

interface SkillCooldownBarProps {
  equippedWeapons: PlayerWeaponState[];
  calculatedCooldownMult: number;
  startingWeaponId?: string;
  isPaused?: boolean;
}

export const SkillCooldownBar: React.FC<SkillCooldownBarProps> = ({
  equippedWeapons,
  calculatedCooldownMult,
  startingWeaponId,
  isPaused
}) => {
  const [now, setNow] = useState<number>(Date.now());

  // 只显示有间隔的从属/新增技能（过滤掉普通攻击/主武器，过滤掉环绕与领域类技能）
  const activeIntervalSkills = equippedWeapons.filter((pw, index) => {
    // 排除普通攻击（主武器）
    if (index === 0) return false;
    if (startingWeaponId && pw.id === startingWeaponId) return false;

    const wDef = WEAPONS[pw.id];
    if (!wDef) return false;

    // 排除环绕类（orbit）与领域类（aura）
    if (wDef.type === 'orbit' || wDef.type === 'aura') return false;

    // 排除没有间隔冷却的技能
    const levelInfo = wDef.levels[pw.level - 1];
    if (!levelInfo || levelInfo.cooldown <= 0) return false;

    return true;
  });

  // 60FPS 定时更新，提供流畅的水位填满效果
  useEffect(() => {
    if (isPaused || activeIntervalSkills.length === 0) return;
    let animId: number;

    const updateFrame = () => {
      setNow(Date.now());
      animId = requestAnimationFrame(updateFrame);
    };

    animId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, activeIntervalSkills.length]);

  if (activeIntervalSkills.length === 0) return null;

  return (
    <div className="flex flex-col-reverse items-center gap-1.5 pointer-events-auto">
      {activeIntervalSkills.map((pw) => {
        const wDef = WEAPONS[pw.id];
        if (!wDef) return null;
        const levelInfo = wDef.levels[pw.level - 1];
        const cooldownDuration = levelInfo.cooldown * calculatedCooldownMult;

        const elapsed = now - pw.lastFired;
        const fillRatio = Math.min(1.0, Math.max(0, elapsed / Math.max(1, cooldownDuration)));
        const remainingSec = Math.max(0, (cooldownDuration - elapsed) / 1000);
        const isReady = fillRatio >= 1.0;

        return (
          <div
            key={pw.id}
            className={`relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl border-2 flex items-center justify-center overflow-hidden transition-all duration-150 bg-slate-950/90 shadow-lg ${
              isReady
                ? 'border-cyan-400/90 shadow-[0_0_10px_rgba(34,211,238,0.4)]'
                : 'border-slate-800'
            }`}
            title={`${wDef.name} (Lv.${pw.level}) - ${
              isReady ? '就绪' : `冷却中: ${remainingSec.toFixed(1)}s`
            }`}
          >
            {/* 水位填满动画层 */}
            <div
              className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-cyan-600 via-sky-500 to-teal-300 transition-all duration-75 ease-linear pointer-events-none opacity-85"
              style={{ height: `${fillRatio * 100}%` }}
            >
              {/* 水面微光 */}
              {fillRatio > 0 && fillRatio < 1 && (
                <div className="absolute top-0 inset-x-0 h-[1.5px] bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.9)] animate-pulse" />
              )}
            </div>

            {/* 仅图标 */}
            <div className="z-10 text-sm sm:text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] select-none">
              {wDef.icon}
            </div>
          </div>
        );
      })}
    </div>
  );
};
