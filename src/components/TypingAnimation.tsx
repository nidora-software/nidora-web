import React, { useEffect, useState, useRef, useCallback } from 'react';

interface TypingAnimationProps {
  text: string;
  speed?: number;
  caretInitialPosition?: number;
}

const TypingAnimation: React.FC<TypingAnimationProps> = ({ text, speed = 128 }) => {
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const indexRef = useRef<number>(0);

  const getTypingSpeed = useCallback((char: string, prevChar: string, isDeleting: boolean): number => {
    // Base speed with human-like variation
    let baseSpeed = speed + (Math.random() * 100 - 50);

    // Deleting is usually faster
    if (isDeleting) {
      baseSpeed = baseSpeed * 0.5; // Faster deletion
    } else {
      // Slower after punctuation (pause to think)
      if (prevChar && ['.', '!', '?', ',', ':'].includes(prevChar)) {
        baseSpeed += Math.random() * 300 + 200;
      }

      // Slower for capital letters (shift key)
      if (char && char.match(/[A-Z]/)) {
        baseSpeed += Math.random() * 50 + 30;
      }

      // Faster for common letter combinations
      if (prevChar && char) {
        const combination = prevChar + char;
        const fastCombos = ['th', 'he', 'in', 'er', 'an', 're', 'ed', 'nd', 'ou', 'ea'];
        if (fastCombos.includes(combination.toLowerCase())) {
          baseSpeed -= Math.random() * 30 + 20;
        }
      }

      // Occasional longer pauses (thinking/hesitation)
      if (Math.random() < 0.08) {
        baseSpeed += Math.random() * 400 + 300;
      }
    }

    return Math.max(baseSpeed, 30); // Minimum 30ms
  }, [speed]);

  const handleTyping = useCallback(() => {
    const currentIndex = indexRef.current;

    if (!isDeleting && currentIndex < text.length) {
      // Typing forward
      const currentChar = text[currentIndex];
      const prevChar = currentIndex > 0 ? text[currentIndex - 1] : '';

      setDisplayedText(prev => prev + currentChar);
      indexRef.current = currentIndex + 1;

      const nextSpeed = getTypingSpeed(currentChar, prevChar, false);
      timeoutRef.current = setTimeout(handleTyping, nextSpeed);

    } else if (!isDeleting && currentIndex === text.length) {
      // Finished typing, wait before deleting
      timeoutRef.current = setTimeout(() => {
        setIsDeleting(true);
        handleTyping();
      }, 2000);

    } else if (isDeleting && currentIndex > 0) {
      // Deleting backward
      setDisplayedText(prev => prev.slice(0, -1));
      indexRef.current = currentIndex - 1;

      const nextSpeed = getTypingSpeed('', '', true);
      timeoutRef.current = setTimeout(handleTyping, nextSpeed);

    } else if (isDeleting && currentIndex === 0) {
      // Finished deleting, wait before typing again
      setIsDeleting(false);
      timeoutRef.current = setTimeout(handleTyping, 500);
    }
  }, [text, isDeleting, getTypingSpeed]);

  useEffect(() => {
    // Start typing after initial delay
    timeoutRef.current = setTimeout(() => {
      handleTyping();
    }, 1000);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [handleTyping]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className='nidora-typing'>
      <h1 style={{ display: 'inline-flex', position: 'relative', alignItems: 'center' }}>
        <span>{displayedText || '\u00A0'}</span>
        <div className="custom-caret" style={{ position: 'relative', marginLeft: '2px' }} />
      </h1>
    </div>
  );
}

export default TypingAnimation;