import { useState } from "react";
import Head from "next/head";
import Link from "next/link";

const gifts = [
  { img: "/first.jpeg", title: "Pehla tohfa: meri dua", text: "Allah aap ko lambi umar, sehat aur beshumar khushiyan de. Ameen." },
  { img: "/hug.jpeg", title: "Ek jaadu ki jhappi", text: "Jab bhi thak jayein, yeh jhappi aap ki hai. Koi expiry date nahi." },
  { img: "/second.jpeg", title: "Meri pasandeeda muskurahat", text: "Aap hansti hain to mera poora din acha ho jata hai." },
  { img: "/asd.jpeg", title: "Ek wada", text: "Mushkil ho ya khushi, main aap ke saath khara rahunga." },
  { img: "/Eye1.jpg", title: "Woh nazar", text: "Lafz kam par jate hain, is liye bas dekhta reh jata hoon." },
  { img: "/gft.jpeg", title: "Aakhri tohfa: main", text: "Wapsi ya exchange mumkin nahi. Hamesha ke liye aap ka." },
];
const string = ["/card1.jpeg", "/card2.jpeg", "/card3.jpeg", "/card4.jpeg"];

export default function Surprise() {
  const [open, setOpen] = useState([]);
  const done = open.length === gifts.length;

  return (
    <main className="love surprise">
      <Head><title>Surprise | Inshira</title></Head>
      <div className="balloons" aria-hidden="true">
        {["🎈", "💖", "🎈", "🌹", "🎈"].map((b, i) => <i key={i} style={{ left: `${8 + i * 20}%`, animationDelay: `${i * 1.7}s` }}>{b}</i>)}
      </div>

      <h1>Chhe tohfay, sirf aap ke liye</h1>
      <p className="script">Ek ek kar ke kholiye 🎀</p>

      <div className="rope">
        {string.map((src) => <img key={src} src={src} alt="Hamari yaad" />)}
      </div>

      <p aria-live="polite">{open.length} / {gifts.length} tohfay khul chukay</p>

      <div className="gifts">
        {gifts.map((g, i) => open.includes(i) ? (
          <figure key={g.img} className="polaroid">
            <img src={g.img} alt={g.title} />
            <figcaption><strong>{g.title}</strong>{g.text}</figcaption>
          </figure>
        ) : (
          <button key={g.img} className="present" onClick={() => setOpen((o) => [...o, i])} aria-label={`Tohfa ${i + 1} kholein`}>
            <span>🎁</span>Tohfa {i + 1}
          </button>
        ))}
      </div>

      {done && (
        <section className="finale">
          <h2>Happy Birthday, Esha Jan</h2>
          <p>Har tohfa ek bahana tha yeh kehne ka ke aap meri zindagi ka sab se khoobsoorat hissa hain.</p>
          <button className="btn" onClick={() => setOpen([])}>Tohfay dobara band karein</button>
        </section>
      )}
      <Link className="btn" href="/cake">Ab cake kaatein</Link>
    </main>
  );
}