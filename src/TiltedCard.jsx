import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import './TiltedCard.css';

const springValues = {
  damping: 34,
  stiffness: 110,
  mass: 1.6,
};

export default function TiltedCard({
  ariaLabel,
  children,
  className = '',
  foregroundContent = null,
  onClick,
  onKeyDown,
  role,
  style,
  tabIndex,
}) {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), springValues);
  const rotateY = useSpring(useMotionValue(0), springValues);
  const scale = useSpring(1, springValues);
  const foregroundX = useSpring(useTransform(pointerX, [-1, 1], [-2, 2]), springValues);
  const foregroundY = useSpring(useTransform(pointerY, [-1, 1], [-1.5, 1.5]), springValues);
  const foregroundZ = useSpring(0, springValues);
  const foregroundScale = useSpring(1, springValues);

  function resetMotion() {
    rotateX.set(0);
    rotateY.set(0);
    pointerX.set(0);
    pointerY.set(0);
    foregroundZ.set(0);
    scale.set(1);
    foregroundScale.set(1);
  }

  function handleMouseEnter() {
    if (!prefersReducedMotion) {
      scale.set(1.006);
      foregroundZ.set(24);
      foregroundScale.set(1.012);
    }
  }

  function handleMouseMove(event) {
    if (!cardRef.current) return;
    if (prefersReducedMotion) return;

    const rect = cardRef.current.getBoundingClientRect();
    const offsetX = event.clientX - rect.left - rect.width / 2;
    const offsetY = event.clientY - rect.top - rect.height / 2;
    const normalizedX = offsetX / (rect.width / 2);
    const normalizedY = offsetY / (rect.height / 2);

    pointerX.set(normalizedX);
    pointerY.set(normalizedY);
    rotateX.set(normalizedY * -2.25);
    rotateY.set(normalizedX * 2.25);
  }

  function handleMouseLeave() {
    resetMotion();
  }

  return (
    <article
      ref={cardRef}
      className="tilted-card-shell"
      aria-label={ariaLabel}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      role={role}
      style={style}
      tabIndex={tabIndex}
    >
      <motion.div
        className="tilted-card-stage"
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          scale: prefersReducedMotion ? 1 : scale,
        }}
      >
        <div className={`tilted-card-surface ${className}`.trim()}>
          {children}
        </div>
        {foregroundContent ? (
          <motion.div
            className="tilted-card-foreground"
            style={{
              x: prefersReducedMotion ? 0 : foregroundX,
              y: prefersReducedMotion ? 0 : foregroundY,
              z: prefersReducedMotion ? 0 : foregroundZ,
              scale: prefersReducedMotion ? 1 : foregroundScale,
            }}
          >
            {foregroundContent}
          </motion.div>
        ) : null}
      </motion.div>
    </article>
  );
}
