import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import './TextType.css';

export default function TextType({
  text,
  typingSpeed = 50,
  initialDelay = 0,
  showCursor = false,
  hideCursorOnComplete = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [length, setLength] = useState(prefersReducedMotion ? text.length : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLength(text.length);
      return undefined;
    }

    setLength(0);
    let interval;
    const timeout = window.setTimeout(() => {
      let nextLength = 0;
      interval = window.setInterval(() => {
        nextLength += 1;
        setLength(nextLength);
        if (nextLength >= text.length) window.clearInterval(interval);
      }, typingSpeed);
    }, initialDelay);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, [initialDelay, prefersReducedMotion, text, typingSpeed]);

  const isComplete = length >= text.length;

  return (
    <span className="text-type">
      <span className="text-type__content">{text.slice(0, length)}</span>
      {showCursor && !prefersReducedMotion && !(hideCursorOnComplete && isComplete) ? (
        <span className="text-type__cursor hero-title-cursor" aria-hidden="true">|</span>
      ) : null}
    </span>
  );
}
