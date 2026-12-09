import { useState, useEffect, useRef } from 'react';

// ============================================================================
// JS-DRIVEN SPRING PHYSICS HOOK (requestAnimationFrame)
// ============================================================================
export function useSpringValue(target, stiffness = 280, damping = 27) {
  const [value, setValue] = useState(target);
  const stateRef = useRef({ current: target, velocity: 0, target });

  useEffect(() => {
    stateRef.current.target = target;
    let rafId;
    let lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const { current, velocity, target: tgt } = stateRef.current;
      const force = -stiffness * (current - tgt);
      const damp = -damping * velocity;
      const accel = force + damp;

      const nextVel = velocity + accel * dt;
      const nextVal = current + nextVel * dt;

      stateRef.current.current = nextVal;
      stateRef.current.velocity = nextVel;

      setValue(nextVal);

      if (Math.abs(nextVal - tgt) > 0.001 || Math.abs(nextVel) > 0.001) {
        rafId = requestAnimationFrame(step);
      } else {
        stateRef.current.current = tgt;
        stateRef.current.velocity = 0;
        setValue(tgt);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, stiffness, damping]);

  return value;
}
