import React, { useState, useEffect } from 'react';
import { Photo } from './Story';

export function Popup() {
  const [left, setLeft] = useState(10);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, []);
  if (left <= 0) return null;
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <div className="pop">
        <button className="close" onClick={() => setLeft(0)} aria-label="Band karein">✕</button>
        <div className="popimg"><Photo src="/first.jpeg" fallback="/asd.jpeg" label="her.jpg" /></div>
        <p className="script">Meri khoobsoorat si jaan 😘</p>
        <p>Allah Gawah Is say khoobsoorat kuch hai hi nhi itni cutee larki sirf Esha k ilawa daikh hinnhi saka 🥰🥰</p>
        <small>{left} second</small>
      </div>
    </div>
  );
}

export function FlipCard({ src, fallback, label, note }) {
  const [flip, setFlip] = useState(false);
  const [taps, setTaps] = useState(0);
  const kiss = () => setTaps((n) => n + 1);
  return (
    <button className={`flip ${flip ? 'on' : ''}`} onClick={() => { setFlip(!flip); kiss(); }} onMouseEnter={kiss}>
      <span className="inner">
        <span className="face"><Photo src={src} fallback={fallback} label={label} /></span>
        <span className="face back"><span>{note}</span><span>😘💋</span></span>
      </span>
      {taps > 0 && <span key={taps} className="kisses" aria-hidden="true"><i>💋</i><i>😘</i><i>💋</i></span>}
    </button>
  );
}
