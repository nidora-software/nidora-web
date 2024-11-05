import React, { useEffect, useState } from 'react';

function TypingAnimation({ text, speed = 100 }) {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);
  const [caretPosition, setCaretPosition] = useState({ left: 0, top: 0 });

  useEffect(() => {
    const speedFactor = Math.random() + 1;
    const interval = setInterval(() => {
      setCaretPosition({ left: caretPosition.left + 24, top: 0 })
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
  }, [index, text, speed, caretPosition.left]);

  return <div>
    <h1 style={{ height: '1em', display: 'block', position: 'relative' }}>
      {displayedText}
      <div className="custom-caret" style={{ left: caretPosition.left, top: caretPosition.top }} />
    </h1>
  </div>;
}

export default TypingAnimation;