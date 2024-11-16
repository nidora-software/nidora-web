import React, { useEffect, useState } from 'react';

function TypingAnimation({ text, speed = 100, caretInitialPosition }) {
  const [trigger, setTrigger] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [caretPosition, setCaretPosition] = useState({ left: 0, top: 0 });

  useEffect(() => {
    if (!trigger) return;
    const speedFactor = Math.random() + 1;
    const interval = setInterval(() => {
      setCaretPosition({ left: caretPosition.left + caretInitialPosition, top: 0 })
      setDisplayedText((prev) => prev + text[index]);
      setIndex((prevIndex) => prevIndex + 1);
    }, speed * speedFactor);

    if (index >= text.length) {
      clearInterval(interval);
      setTimeout(() => {
        setCaretPosition({ left: 0, top: 0 })
        setDisplayedText('');
        setIndex(0);
      }, 5000)
    }

    return () => clearInterval(interval);
  }, [trigger, index, text, speed, caretInitialPosition, caretPosition.left]);

  setTimeout(() => {
    setTrigger(true);
  }, 1000);

  return <div className='nidora-typing'>
    <h1 style={{ height: '1em', display: 'block', position: 'relative' }}>
      {displayedText}
      <div className="custom-caret" style={{ left: caretPosition.left, top: caretPosition.top }} />
    </h1>
  </div>;
}

export default TypingAnimation;