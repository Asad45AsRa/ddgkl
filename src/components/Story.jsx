import React, { useState } from 'react';
import Link from 'next/link';
import { wishes } from './wishes';
import { Popup, FlipCard } from './Magic';

let opened = false; // /us se wapas aane par gift dobara na aaye

// Photos public/photos/ mein in hi naamon se rakhein
export const usPhotos = [
  '/pic1.jpeg',
  '/pic2.jpeg',
  '/pic3.jpeg',
  '/pic4.jpeg',
  '/pic5.jpeg',
  '/pic6.jpeg',
];

const quotes = [
  'Tumharay bina reh nahi sakta.',
  'Tum ho to zindagi hai.',
  'Tum meri zindagi ka sab say behtareen tohfa ho.',
  'Meri har dua ka sab say khoobsoorat jawab tum ho.',
  'Tumhari muskurahat meri sab say pasandeeda jagah hai.',
  'Ghar deewaron say nahi, tumharay honay say banta hai.',
  'Main nay tumhein chuna tha, aur har roz tumhein hi chunoon ga.',
  'Tum saath ho to aam sa din bhi Eid lagta hai.',
  'Mera sukoon tumhari awaaz mein rehta hai.',
  'Duniya bheer hai, meri nazar sirf tum par rukti hai.',
  'Jitna waqt guzarta hai, tum utni hi zaroori hoti jati ho.',
  'Meri kahani ka sab say pyara hissa tum ho.',
];

export function Photo({ src, fallback, label }) {
  const [url, setUrl] = useState(src);
  const [missing, setMissing] = useState(false);
  if (missing) return <div className="empty">Yahan {label} aayegi</div>;
  return <img src={url} alt={label} onError={() => (fallback && url !== fallback ? setUrl(fallback) : url !== '/asd.jpeg' && fallback ? setUrl('/asd.jpeg') : setMissing(true))} />;
}

export function Gift({ children }) {
  const [seen] = useState(opened); // popup sirf pehli dafa
  const [state, setState] = useState(opened ? 'done' : 'closed');
  if (state === 'done') return <>{children}{!seen && <Popup />}</>;
  const open = () => {
    setState('opening');
    setTimeout(() => { opened = true; window.scrollTo(0, 0); setState('done'); }, 1300);
  };
  return (
    <main className={`gift ${state}`}>
      <p className="script">Mery Biwi, aap kay liye aik tohfa</p>
      <button className="box" onClick={open} aria-label="Tohfa kholein"><i className="lid" /><i className="base" /></button>
      <p>Gift kholnay kay liye is par tap karein</p>
      {state === 'opening' && Array.from({ length: 24 }, (_, i) => (
        <b key={i} className="petal" style={{ left: `${(i * 41) % 100}%`, animationDelay: `${(i % 8) * 0.08}s` }}>❤</b>
      ))}
    </main>
  );
}

export function Hero() {
  return (
    <>
      <header className="screen hero">
        <h1>To the most beautiful, loveliest girl in the whole world</h1>
        <p className="script">Happy Birthday, my dear wife Inshira</p>
      </header>
      <section className="screen her">
        <div className="arch"><FlipCard src="/second.jpeg" fallback="/asd.jpeg" label="her.jpg" note="Aap ko daikhta hoon to nazar hatanay ko dil nahi karta." /></div>
        <p className="script">Meri pyari si jaan</p>
        <p>Lakhun bar Fida Jaun Is Hussan pay Ufffffff🥰🥰🥰</p>
        <Link className="btn" href="/cake">Next Mine Hottie😉 🎂</Link>
      </section>
    </>
  );
}

export function Quotes() {
  return (
    <section className="love">
      <h2>Dil ki baatein</h2>
      <div className="grid-love">{quotes.map((q) => <blockquote key={q}>{q}</blockquote>)}</div>
    </section>
  );
}

export function Wishes() {
  return (
    <section className="love letter">
      <h2>Happy Birthday, meri zindagi</h2>
      {wishes.map((w, i) => <p key={i}>{w}</p>)}
      <Link className="btn" href="/us">Us: hamari yaadein</Link>
    </section>
  );
}
