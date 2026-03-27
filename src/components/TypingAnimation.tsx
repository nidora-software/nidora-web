import React, { useEffect, useRef, useCallback } from 'react';

interface TypingAnimationProps {
  text: string;
  speed?: number;
  caretInitialPosition?: number;
}

const TypingAnimation: React.FC<TypingAnimationProps> = ({ text, speed = 128 }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const indexRef = useRef<number>(0);
  const isDeletingRef = useRef<boolean>(false);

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
    const updateText = (value: string) => {
      if (spanRef.current) {
        spanRef.current.textContent = value || '\u00A0';
      }
    };

    const handleTyping = () => {
      const currentIndex = indexRef.current;
      const isDeleting = isDeletingRef.current;

      if (!isDeleting && currentIndex < text.length) {
        const currentChar = text[currentIndex];
        const prevChar = currentIndex > 0 ? text[currentIndex - 1] : '';
        updateText(text.slice(0, currentIndex + 1));
        indexRef.current = currentIndex + 1;
        const nextSpeed = getTypingSpeed(currentChar, prevChar, false);
        timeoutRef.current = setTimeout(handleTyping, nextSpeed);

      } else if (!isDeleting && currentIndex === text.length) {
        timeoutRef.current = setTimeout(() => {
          isDeletingRef.current = true;
          handleTyping();
        }, 2000);

      } else if (isDeleting && currentIndex > 0) {
        indexRef.current = currentIndex - 1;
        updateText(text.slice(0, currentIndex - 1));
        const nextSpeed = getTypingSpeed('', '', true);
        timeoutRef.current = setTimeout(handleTyping, nextSpeed);

      } else if (isDeleting && currentIndex === 0) {
        isDeletingRef.current = false;
        timeoutRef.current = setTimeout(handleTyping, 500);
      }
    };

    timeoutRef.current = setTimeout(handleTyping, 1000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [text, getTypingSpeed]);

  return (
    <div className='nidora-typing'>
      <h1 style={{ display: 'inline-flex', position: 'relative', alignItems: 'center' }}>
        <span ref={spanRef}>{'\u00A0'}</span>
        <div className="custom-caret" style={{ position: 'relative', marginLeft: '2px' }} />
      </h1>
    </div>
  );
}

export default TypingAnimation;
