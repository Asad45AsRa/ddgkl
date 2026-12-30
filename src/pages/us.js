import Head from "next/head";
import Link from "next/link";
import { usPhotos } from "@/components/Story";
import { FlipCard } from "@/components/Magic";

const notes = [
  "Yeh aankhein, meri sab say pasandeeda jagah.",
  "Is muskurahat par meri har thakan qurban.",
  "Saadgi mein bhi aap sab say haseen lagti hain.",
  "Mar mitta is haseen tareen mery pay ",
  "Aap saath hon to har tasveer mukammal hai.",
  "Sakoon hai Is hussan main Ufff alfaz main bata nhi sakta",
];

export default function Us() {
  return (
    <main className="love us">
      <Head><title>Us | Inshira aur Asad</title></Head>
      <h1>Us</h1>
      <p className="script">Mery Esha Jan🥰🥰</p>
      <p>Tasveer par tap ya hover karein 😘</p>
      <div className="ringstage" aria-hidden="true">
        <div className="ring">
          {usPhotos.map((src, i) => <img key={src} src={src} alt="" style={{ '--i': i }} />)}
        </div>
      </div>
      <div className="gallery">
        {usPhotos.map((src, i) => <FlipCard key={src} src={src} label={src.split('/').pop()} note={notes[i]} />)}
      </div>
      <Link className="btn" href="/cake">Cake aur duain</Link>{" "}
      <Link className="btn" href="/">Wapas tohfay par</Link>
    </main>
  );
}