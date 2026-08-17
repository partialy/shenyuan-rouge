import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface VirtualJoystickProps {
  onMove: (dx: number, dy: number) => void;
  onUltimate: () => void;
  onPause: () => void;
  ultEnergy: number; // Current accumulated exp energy
  ultMaxEnergy?: number; // 1000 exp
  ultIcon: string;
  ultName: string;
}

export const VirtualJoystick: React.FC<VirtualJoystickProps> = ({
  onMove,
  onUltimate,
  onPause,
  ultEnergy,
  ultMaxEnergy = 1000,
  ultIcon,
  ultName
}) => {
  const [touching, setTouching] = useState(false);
  const [knobPos, setKnobPos] = useState({ x: 0, y: 0 });
  const [basePos, setBasePos] = useState<{ x: number; y: number } | null>(null);

  const touchIdRef = useRef<number | null>(null);
  const isMouseDownRef = useRef(false);

  // Keyboard controls for Desktop (WASD / Arrows)
  const keysPressed = useRef<Record<string, boolean>>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code ? e.code.toLowerCase() : '';
      const key = e.key ? e.key.toLowerCase() : '';

      if (
        ['keyw', 'keya', 'keys', 'keyd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(code) ||
        ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)
      ) {
        keysPressed.current[code] = true;
        keysPressed.current[key] = true;
        if (
          ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'keyw', 'keys', 'keya', 'keyd'].includes(code) ||
          ['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(key)
        ) {
          e.preventDefault();
        }
      }
      if (code === 'space' || key === ' ') {
        e.preventDefault();
        onUltimate();
      }
      if (code === 'escape' || key === 'escape') {
        onPause();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code ? e.code.toLowerCase() : '';
      const key = e.key ? e.key.toLowerCase() : '';
      keysPressed.current[code] = false;
      keysPressed.current[key] = false;
    };

    const handleBlur = () => {
      keysPressed.current = {};
      onMove(0, 0);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);

    // Keyboard poll loop
    const interval = setInterval(() => {
      if (touching) return; // Touch takes priority if active

      let dx = 0;
      let dy = 0;
      const keys = keysPressed.current;

      if (keys['keyw'] || keys['w'] || keys['arrowup']) dy -= 1;
      if (keys['keys'] || keys['s'] || keys['arrowdown']) dy += 1;
      if (keys['keya'] || keys['a'] || keys['arrowleft']) dx -= 1;
      if (keys['keyd'] || keys['d'] || keys['arrowright']) dx += 1;

      if (dx !== 0 || dy !== 0) {
        const len = Math.hypot(dx, dy);
        onMove(dx / len, dy / len);
      } else {
        onMove(0, 0);
      }
    }, 16);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      clearInterval(interval);
    };
  }, [onMove, onUltimate, onPause, touching]);

  // Touch handlers for Dynamic Floating Joystick
  const handleTouchStart = (e: React.TouchEvent) => {
    if (touchIdRef.current !== null) return;
    const touch = e.changedTouches[0];
    const startX = touch.clientX;
    const startY = touch.clientY;

    // Restrict joystick trigger area to bottom 60% of screen (y >= 40% height)
    if (startY < window.innerHeight * 0.4) return;

    touchIdRef.current = touch.identifier;

    setBasePos({ x: startX, y: startY });
    setKnobPos({ x: 0, y: 0 });
    setTouching(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchIdRef.current === null || !basePos) return;

    let targetTouch: React.Touch | null = null;
    for (let i = 0; i < e.touches.length; i++) {
      if (e.touches[i].identifier === touchIdRef.current) {
        targetTouch = e.touches[i];
        break;
      }
    }
    if (!targetTouch) return;

    const currentX = targetTouch.clientX;
    const currentY = targetTouch.clientY;

    let deltaX = currentX - basePos.x;
    let deltaY = currentY - basePos.y;
    let dist = Math.hypot(deltaX, deltaY);
    const maxRadius = 55;

    let currentBaseX = basePos.x;
    let currentBaseY = basePos.y;

    // Follow/floating joystick effect: shift basePos if dragging beyond maxRadius
    if (dist > maxRadius) {
      const overflow = dist - maxRadius;
      const angle = Math.atan2(deltaY, deltaX);
      currentBaseX += Math.cos(angle) * overflow;
      currentBaseY += Math.sin(angle) * overflow;
      setBasePos({ x: currentBaseX, y: currentBaseY });

      deltaX = currentX - currentBaseX;
      deltaY = currentY - currentBaseY;
      dist = maxRadius;
    }

    const angle = Math.atan2(deltaY, deltaX);
    const knobX = Math.cos(angle) * dist;
    const knobY = Math.sin(angle) * dist;

    setKnobPos({ x: knobX, y: knobY });

    if (dist > 3) {
      onMove(knobX / maxRadius, knobY / maxRadius);
    } else {
      onMove(0, 0);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchIdRef.current === null) return;
    for (let i = 0; i < e.changedTouches.length; i++) {
      if (e.changedTouches[i].identifier === touchIdRef.current) {
        touchIdRef.current = null;
        setTouching(false);
        setBasePos(null);
        setKnobPos({ x: 0, y: 0 });
        onMove(0, 0);
        break;
      }
    }
  };

  // Mouse handlers for desktop testing
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0 || e.clientY < window.innerHeight * 0.4) return;
    isMouseDownRef.current = true;
    setBasePos({ x: e.clientX, y: e.clientY });
    setKnobPos({ x: 0, y: 0 });
    setTouching(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isMouseDownRef.current || !basePos) return;

      let deltaX = e.clientX - basePos.x;
      let deltaY = e.clientY - basePos.y;
      let dist = Math.hypot(deltaX, deltaY);
      const maxRadius = 55;

      let currentBaseX = basePos.x;
      let currentBaseY = basePos.y;

      if (dist > maxRadius) {
        const overflow = dist - maxRadius;
        const angle = Math.atan2(deltaY, deltaX);
        currentBaseX += Math.cos(angle) * overflow;
        currentBaseY += Math.sin(angle) * overflow;
        setBasePos({ x: currentBaseX, y: currentBaseY });

        deltaX = e.clientX - currentBaseX;
        deltaY = e.clientY - currentBaseY;
        dist = maxRadius;
      }

      const angle = Math.atan2(deltaY, deltaX);
      const knobX = Math.cos(angle) * dist;
      const knobY = Math.sin(angle) * dist;

      setKnobPos({ x: knobX, y: knobY });

      if (dist > 3) {
        onMove(knobX / maxRadius, knobY / maxRadius);
      } else {
        onMove(0, 0);
      }
    };

    const handleMouseUp = () => {
      if (isMouseDownRef.current) {
        isMouseDownRef.current = false;
        setTouching(false);
        setBasePos(null);
        setKnobPos({ x: 0, y: 0 });
        onMove(0, 0);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [basePos, onMove]);

  const isUltReady = ultEnergy >= ultMaxEnergy;
  const chargeRatio = Math.min(1.0, Math.max(0, ultEnergy / ultMaxEnergy));

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-20 flex flex-col justify-end p-4 overflow-hidden">
      {/* Touch Control Surface for Floating Joystick (Bottom 60% of Screen) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseDown={handleMouseDown}
        className="absolute top-[40%] bottom-0 inset-x-0 pointer-events-auto touch-none z-0"
      />

      {/* Floating Joystick Visual Indicator */}
      {touching && basePos && (
        <div
          className="fixed z-40 pointer-events-none -translate-x-1/2 -translate-y-1/2"
          style={{ left: basePos.x, top: basePos.y }}
        >
          {/* Outer Base Ring */}
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-slate-950/70 border-2 border-amber-400/90 backdrop-blur-md relative flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.4)] animate-pulse">
            {/* Center Dot */}
            <div className="w-3 h-3 rounded-full bg-amber-400/60" />

            {/* Floating Knob */}
            <motion.div
              style={{
                transform: `translate(${knobPos.x}px, ${knobPos.y}px)`,
              }}
              className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border-2 border-amber-200 bg-gradient-to-br from-amber-400 to-amber-600 shadow-[0_0_20px_rgba(245,158,11,0.8)] flex items-center justify-center absolute"
            >
              <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/70 shadow-inner" />
            </motion.div>
          </div>
        </div>
      )}

      {/* Bottom Controls Area */}
      <div className="flex justify-between items-end w-full pb-1 z-10 pointer-events-none">
        {/* Idle Preview Joystick Circle (when not dragging) */}
        <div className="pointer-events-none">
          {!touching && (
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-slate-950/40 border-2 border-slate-700/50 backdrop-blur-[2px] relative flex flex-col items-center justify-center shadow-lg opacity-80">
              <div className="flex flex-col items-center justify-center gap-0.5">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-800/80 border border-amber-400/50 flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-amber-300 shadow">
                  W
                </div>
                <div className="flex gap-1">
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-800/80 border border-amber-400/50 flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-amber-300 shadow">
                    A
                  </div>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-800/80 border border-amber-400/50 flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-amber-300 shadow">
                    S
                  </div>
                  <div className="w-5 h-5 sm:w-6 sm:h-6 rounded bg-slate-800/80 border border-amber-400/50 flex items-center justify-center text-[10px] sm:text-[11px] font-mono font-bold text-amber-300 shadow">
                    D
                  </div>
                </div>
              </div>
              <span className="text-[8px] sm:text-[9px] text-amber-200/90 font-bold mt-1 tracking-wider">WASD / 摇杆</span>
            </div>
          )}
        </div>

        {/* Ultimate Skill Button (Smaller, EXP charged, No indicators above) */}
        <div
          onTouchStart={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          className="pointer-events-auto flex flex-col items-center z-20 mb-1 sm:mb-2 mr-1 sm:mr-2"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onUltimate();
            }}
            disabled={!isUltReady}
            title={isUltReady ? `释放大招: ${ultName}` : `大招充能: ${ultEnergy}/${ultMaxEnergy} EXP`}
            className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex flex-col items-center justify-center border-2 transition-all active:scale-95 shadow-xl overflow-hidden cursor-pointer ${
              isUltReady
                ? 'border-amber-400 shadow-amber-500/50 bg-slate-900 animate-pulse text-slate-950 font-black ring-2 ring-amber-400/40'
                : 'bg-slate-950/90 border-slate-700/80 text-slate-300'
            }`}
          >
            {/* Water Filling EXP Charge Overlay */}
            <div
              className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-amber-600 via-amber-500 to-yellow-300 transition-all duration-100 pointer-events-none opacity-85"
              style={{ height: `${chargeRatio * 100}%` }}
            >
              {chargeRatio > 0 && chargeRatio < 1 && (
                <div className="absolute top-0 inset-x-0 h-[2px] bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.9)] animate-pulse" />
              )}
            </div>

            {/* Ult Icon */}
            <span className="text-xl sm:text-2xl z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">{ultIcon}</span>

            {/* Bottom Charge Text */}
            {isUltReady ? (
              <span className="text-[9px] font-mono font-black z-10 text-amber-200 bg-slate-950/80 px-1 py-0.2 rounded mt-0.5 leading-none">
                就绪
              </span>
            ) : (
              <span className="text-[8px] sm:text-[9px] font-mono font-bold z-10 text-amber-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] bg-slate-950/80 px-1 py-0.2 rounded mt-0.5 leading-none">
                {ultEnergy}/{ultMaxEnergy}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
