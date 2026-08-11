import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import './OptionWheel.css';

function OptionWheel({
  items,
  selectedIndex: controlledSelectedIndex,
  isItemDisabled = () => false,
  onChange,
  textColor = '#a6a6a6',
  activeColor = '#ffffff',
  side = 'left',
  fontSize = 3,
  spacing = 1.4,
  curve = 1,
  tilt = 6,
  blur = 2,
  fade = 0.25,
  minOpacity = 0.05,
  smoothing = 200,
  inset = 80,
  ariaLabel = '选取工作环境',
  className = '',
}) {
  const itemRefs = useRef([]);
  const positionRef = useRef(0);
  const targetRef = useRef(0);
  const animationFrameRef = useRef(null);
  const lastFrameRef = useRef(0);
  const configRef = useRef({});
  const onChangeRef = useRef(onChange);
  const isItemDisabledRef = useRef(isItemDisabled);
  const selectedRef = useRef(0);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const rootFontSize = typeof window !== 'undefined'
    ? parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    : 16;

  onChangeRef.current = onChange;
  isItemDisabledRef.current = isItemDisabled;
  configRef.current = {
    count: items.length,
    items,
    rowHeight: Math.max(fontSize * spacing * rootFontSize, 1),
    curve,
    tilt,
    blur,
    fade,
    minOpacity,
    side,
    smoothing,
  };

  const runFrame = useCallback((now) => {
    const deltaTime = Math.min((now - lastFrameRef.current) / 1000, 0.05);
    lastFrameRef.current = now;
    const config = configRef.current;
    const smoothingTime = Math.max(config.smoothing, 1) / 1000;
    const easing = 1 - Math.exp(-deltaTime / smoothingTime);
    const target = targetRef.current;
    const current = positionRef.current;
    let next = current + (target - current) * easing;
    const settled = Math.abs(target - next) < 0.001;

    if (settled) next = target;
    positionRef.current = next;

    const elements = itemRefs.current;
    const count = config.count;
    const mirror = config.side === 'right' ? -1 : 1;
    const tiltRadians = (config.tilt * Math.PI) / 180;
    const radius = tiltRadians > 0.0005 ? config.rowHeight / tiltRadians : 0;

    for (let index = 0; index < count; index += 1) {
      const element = elements[index];
      if (!element) continue;

      const distanceFromCenter = index - next;
      const distance = Math.abs(distanceFromCenter);
      let x = 0;
      let y = distanceFromCenter * config.rowHeight;
      let rotation = 0;

      if (radius > 0) {
        const angle = Math.max(
          -Math.PI / 2,
          Math.min(Math.PI / 2, distanceFromCenter * tiltRadians),
        );
        y = radius * Math.sin(angle);
        x = -mirror * radius * (1 - Math.cos(angle)) * config.curve;
        rotation = (mirror * angle * 180) / Math.PI;
      }

      element.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rotation.toFixed(3)}deg)`;
      element.style.opacity = String(Math.max(config.minOpacity, 1 - distance * config.fade));
      element.style.filter = config.blur > 0
        ? `blur(${(distance * config.blur).toFixed(2)}px)`
        : 'none';
      element.style.setProperty(
        '--ow-p',
        Math.max(0, 1 - Math.min(distance, 1)).toFixed(4),
      );
    }

    animationFrameRef.current = settled
      ? null
      : window.requestAnimationFrame(runFrame);
  }, []);

  const startLoop = useCallback(() => {
    if (animationFrameRef.current != null) return;
    lastFrameRef.current = performance.now();
    animationFrameRef.current = window.requestAnimationFrame(runFrame);
  }, [runFrame]);

  const applyTarget = useCallback((value, snap) => {
    const config = configRef.current;
    let nextTarget = Math.min(Math.max(value, 0), Math.max(config.count - 1, 0));
    if (snap) nextTarget = Math.round(nextTarget);

    targetRef.current = nextTarget;
    const index = Math.round(nextTarget);

    if (index !== selectedRef.current) {
      selectedRef.current = index;
      setSelectedIndex(index);
      onChangeRef.current?.(index, config.items[index]);
    }

    startLoop();
  }, [startLoop]);

  const handleItemClick = useCallback((index) => {
    if (isItemDisabledRef.current?.(index, selectedRef.current)) return;
    applyTarget(index, true);
  }, [applyTarget]);

  useEffect(() => {
    if (!Number.isFinite(controlledSelectedIndex)) return;

    const config = configRef.current;
    const nextIndex = Math.min(
      Math.max(Math.round(controlledSelectedIndex), 0),
      Math.max(config.count - 1, 0),
    );

    targetRef.current = nextIndex;
    selectedRef.current = nextIndex;
    setSelectedIndex(nextIndex);
    startLoop();
  }, [controlledSelectedIndex, startLoop]);

  useEffect(() => {
    applyTarget(targetRef.current, false);
  }, [
    items,
    fontSize,
    spacing,
    curve,
    tilt,
    blur,
    fade,
    minOpacity,
    side,
    smoothing,
    applyTarget,
  ]);

  useEffect(() => () => {
    if (animationFrameRef.current != null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  }, []);

  return (
    <div
      role="listbox"
      aria-label={ariaLabel}
      className={`option-wheel${side === 'right' ? ' option-wheel--right' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ow-text-color': textColor,
        '--ow-active-color': activeColor,
        '--ow-font-size': `${fontSize}rem`,
        '--ow-inset': `${inset}px`,
      }}
    >
      {items.map((label, index) => {
        const disabled = Boolean(isItemDisabled(index, selectedIndex));

        return (
          <button
            type="button"
            key={`${label}-${index}`}
            ref={(element) => {
              itemRefs.current[index] = element;
            }}
            role="option"
            aria-disabled={disabled}
            aria-selected={selectedIndex === index}
            className={`option-wheel__item${selectedIndex === index ? ' option-wheel__item--selected' : ''}`}
            disabled={disabled}
            onClick={() => handleItemClick(index)}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default OptionWheel;
