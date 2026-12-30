import Head from "next/head";
import Link from "next/link";
import { Candles } from "@/components/Romance";

const duas = [
  'Allah aap ko lambi, sehat wali aur khushiyon bhari zindagi day.',
  'Aap ki muskurahat hamesha salamat rahay.',
  'Allah aap ko har buri nazar say mehfooz rakhay.',
  'Aap ki har jaiz dua qubool ho.',
  'Aap kay dil ko hamesha sukoon naseeb ho.',
  'Allah aap kay rizq aur ilm mein barkat day.',
  'Koi gham aap kay qareeb bhi na aaye.',
  'Har mushkil mein Allah aap ko sabr aur himmat day.',
  'Aap kay walidain ka saya aap par salamat rahay.',
  'Allah hamaray rishtay mein mohabbat aur rehmat rakhay.',
  'Hamara ghar khushiyon aur barkaton say bhara rahay.',
  'Allah humein naik aur pyari aulad say nawazay.',
  'Hum dono saath Umrah aur Hajj karein.',
  'Dunya mein bhi saath, aur Jannat mein bhi saath. Aameen.',
];

const wishes = [
  'Happy Birthday, meri jaan! 🎂',
  'Aaj ka din aap jitna hi khoobsoorat ho.',
  'Har saal aap aur bhi nikharti jayein.',
  'Aap kay saaray khwab poore hon, aur main saath khara hoon.',
  'Meri duniya mein aanay ka shukriya.',
  'Saalgirah mubarak, meri zindagi ki raunaq.',
];

export default function CakePage() {
  return (
    <main>
      <Head><title>Cake aur duain | Inshira</title></Head>
      <header className="screen hero">
        <h1>Happy Birthday, Inshira</h1>
        <div className="cake">🎂</div>
        <p className="script">Neechay mombattiyan bujha kar wish maangein 😘</p>
      </header>
      <Candles />
      {[['Aap kay liye duain', duas, '🤲'], ['Birthday wishes', wishes, '💖']].map(([title, list, icon]) => (
        <section className="love" key={title}>
          <h2>{title}</h2>
          <div className="grid-love">{list.map((t) => <blockquote key={t}>{icon}<span>{t}</span></blockquote>)}</div>
        </section>
      ))}
      <section className="love">
        <Link className="btn" href="/us">Hamari tasveerain dekhein</Link>
      </section>
    </main>
  );
}
