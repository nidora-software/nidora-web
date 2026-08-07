import React, { useCallback, useEffect, useRef, useState } from 'react';

interface TypingAnimationProps {
  text: string;
  speed?: number;
}

/**
 * `idle` covers the holds at both ends of the cycle — the caret only blinks
 * there, exactly like a real editor: solid while keys are landing.
 */
type Phase = 'idle' | 'typing' | 'deleting';

const START_DELAY = 1000;
const HOLD_COMPLETE = 2000;
const HOLD_EMPTY = 500;

const TypingAnimation: React.FC<TypingAnimationProps> = ({ text, speed = 128 }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const indexRef = useRef<number>(0);
  const isDeletingRef = useRef<boolean>(false);
  const [phase, setPhase] = useState<Phase>('idle');

  const getTypingSpeed = useCallback((char: string, prevChar: string, isDeleting: boolean): number => {
    let baseSpeed = speed + (Math.random() * 100 - 50);

    if (isDeleting) {
      baseSpeed = baseSpeed * 0.5;
    } else {
      if (prevChar && ['.', '!', '?', ',', ':'].includes(prevChar)) {
        baseSpeed += Math.random() * 300 + 200;
      }
      if (char && char.match(/[A-Z]/)) {
        baseSpeed += Math.random() * 50 + 30;
      }
      if (prevChar && char) {
        const combination = prevChar + char;
        const fastCombos = ['th', 'he', 'in', 'er', 'an', 're', 'ed', 'nd', 'ou', 'ea'];
        if (fastCombos.includes(combination.toLowerCase())) {
          baseSpeed -= Math.random() * 30 + 20;
        }
      }
      if (Math.random() < 0.08) {
        baseSpeed += Math.random() * 400 + 300;
      }
    }

    return Math.max(baseSpeed, 30);
  }, [speed]);

  useEffect(() => {
    // Restart from a known state so a remount or a changed text can't resume
    // mid-word against a caret that thinks it is somewhere else.
    indexRef.current = 0;
    isDeletingRef.current = false;
    setPhase('idle');

    const updateText = (value: string) => {
      if (spanRef.current) {
        spanRef.current.textContent = value || ' ';
      }
    };

    updateText('');

    const handleTyping = () => {
      const currentIndex = indexRef.current;
      const isDeleting = isDeletingRef.current;

      if (!isDeleting && currentIndex < text.length) {
        const currentChar = text[currentIndex];
        const prevChar = currentIndex > 0 ? text[currentIndex - 1] : '';
        updateText(text.slice(0, currentIndex + 1));
        indexRef.current = currentIndex + 1;
        setPhase('typing');
        timeoutRef.current = setTimeout(handleTyping, getTypingSpeed(currentChar, prevChar, false));

      } else if (!isDeleting && currentIndex === text.length) {
        setPhase('idle');
        timeoutRef.current = setTimeout(() => {
          isDeletingRef.current = true;
          handleTyping();
        }, HOLD_COMPLETE);

      } else if (isDeleting && currentIndex > 0) {
        indexRef.current = currentIndex - 1;
        updateText(text.slice(0, currentIndex - 1));
        setPhase('deleting');
        timeoutRef.current = setTimeout(handleTyping, getTypingSpeed('', '', true));

      } else {
        isDeletingRef.current = false;
        setPhase('idle');
        timeoutRef.current = setTimeout(handleTyping, HOLD_EMPTY);
      }
    };

    timeoutRef.current = setTimeout(handleTyping, START_DELAY);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, getTypingSpeed]);

  return (
    <div className="nidora-typing">
      <h1>
        <span ref={spanRef}>{' '}</span>
        <span
          className={`custom-caret${phase === 'idle' ? ' custom-caret-idle' : ''}`}
          aria-hidden="true"
        />
      </h1>
    </div>
  );
};

export default TypingAnimation;
