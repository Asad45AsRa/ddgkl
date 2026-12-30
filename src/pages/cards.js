import { useState } from "react";
import Head from "next/head";
import { Photo } from "@/components/Story";

const tilt = (e) => {
  const el = e.currentTarget, r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 18}deg)`;
};
const reset = (e) => { e.currentTarget.style.transform = ''; };

// Card pehle band hota hai, tap par kitab ki tarah khulta hai
function GiftCard({ style, title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`cardwrap ${open ? 'open' : ''}`}>
      {children}
      <button className={`cover ${style}`} onClick={() => setOpen(true)} disabled={open} aria-label={`${title} card kholein`}>
        <span className="bow">🎀</span>
        <span className="covertitle">{title}</span>
      </button>
    </div>
  );
}

// Aakhri cheez har line mein photo ka naam hai
const cards = [
  ['hearts', 'Happy Birthday', 'Sari zindagi ki Booking hain ap mery', '❤️', '/card1.jpeg'],
  ['gold', 'My Wife', 'Happy Birthday. Love you always, Asad', '🎀', '/card2.jpeg'],
  ['berry', 'Enjoy your special day', 'Allah aap ko dunya ki har khushi day.', '🧁', '/card3.jpeg'],
  ['blush', 'Happy Birthday', 'Hot si bus mujay hi chahyee payari 😉', '🌸', '/card4.jpeg'],
];

export default function Cards() {
  return (
    <main className="love">
      <Head><title>Cards | Inshira</title></Head>
      <h1>Aap kay liye cards</h1>
      <p>Card par ungli ya mouse phiraein</p>
      <div className="cards">
        {cards.map(([style, title, text, icon, pic]) => (
          <GiftCard key={style} style={style} title={title}>
          <article className={`card3d ${style}`} onPointerMove={tilt} onPointerLeave={reset} onPointerUp={reset} onPointerCancel={reset}>
            <span className="deco a">{icon}</span><span className="deco b">{icon}</span>
            <div className="round"><Photo src={pic} fallback="/photos/her.jpg" label={pic} /></div>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
          </GiftCard>
        ))}
      </div>
    </main>
  );
}