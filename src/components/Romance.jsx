import React, { useState } from 'react';

// Apni shayari aur wajahein yahan badal sakte hain
const shayari = [
  ['Tum aayi to ghar ko ghar hone ka hunar aaya,', 'har aam se din par bhi tyohar ka asar aaya.', 'Main lafz dhoondta raha tumhari saalgirah ke liye,', 'har lafz mein bas tumhara hi chehra nazar aaya.'],
  ['Teri hansi se meri subah ka aaghaz ho,', 'teri awaaz mere dil ka saaz ho.', 'Umar bhar bas itni si khwahish hai meri,', 'main jab bhi pukaroon, tu mere paas ho.'],
  ['Chaand se kya kahoon ke tu haseen kitna hai,', 'usay khud khabar hai mera yaqeen kitna hai.', 'Sari duniya ek taraf rakh ke dekha maine,', 'tere saath ka ek pal behtareen kitna hai.'],
  ['Sajdon mein maanga hai tujhay naam le le kar,', 'sambhal ke rakha hai dil mein salaam le le kar.', 'Rab salamat rakhe yeh muskurahat teri,', 'main jeeta hoon isi ka inaam le le kar.'],
];

const reasons = [
  ['Teri muskurahat', 'Jis din tu hansti hai, us din mujhe kisi aur khushi ki zaroorat nahi rehti.'],
  ['Teri aankhein', 'Inhein dekh kar main apni har thakan bhool jata hoon.'],
  ['Tera dil', 'Itna naram ke doosron ka dard bhi apna bana leta hai.'],
  ['Teri fikar', '“Khana khaya?” jaisi chhoti si baat mein bhi poori mohabbat hoti hai.'],
  ['Tera naraz hona', 'Narazgi mein bhi itni pyari ke manane ka maza aa jata hai.'],
  ['Tera sath', 'Mushkil waqt bhi aadha lagta hai jab tu saath ho.'],
];

export function Welcome() {
  const [open, setOpen] = useState(false);
  if (open) return null;
  return (
    <div className="welcome">
      <p>Inshira, yeh sirf tumhare liye hai</p>
      <button onClick={() => setOpen(true)} aria-label="Apna tohfa kholein">💌</button>
      <span>Lifafa kholo, meri jaan</span>
    </div>
  );
}

export function Shayari() {
  return (
    <section className="love">
      <h2>Tumhare naam kuch ashaar</h2>
      <div className="grid-love">
        {shayari.map((lines, i) => (
          <blockquote key={i}>{lines.map((l) => <span key={l}>{l}</span>)}</blockquote>
        ))}
      </div>
    </section>
  );
}

export function Reasons() {
  const [seen, setSeen] = useState([]);
  return (
    <section className="love">
      <h2>Main tumhein kyun chahta hoon</h2>
      <p>Har dil ko chhoo kar dekho</p>
      <div className="grid-love">
        {reasons.map(([title, text], i) => (
          <button key={title} className="reason" onClick={() => setSeen([...seen, i])}>
            <strong>{seen.includes(i) ? '❤️' : '🤍'} {title}</strong>
            {seen.includes(i) && <span>{text}</span>}
          </button>
        ))}
      </div>
    </section>
  );
}

export function Letter() {
  return (
    <section className="love letter">
      <h2>Ek khat, meri Inshira ke naam</h2>
      <p>Meri jaan,</p>
      <p>Aaj ke din Allah ne duniya mein woh larki bheji thi jo aage chal kar meri poori duniya ban gayi. Main shayar nahi hoon, magar tumhein soch kar lafz khud narm ho jate hain.</p>
      <p>Tum meri dua bhi ho aur dua ka jawab bhi. Jab tum khush hoti ho to mera din roshan ho jata hai, aur jab udaas hoti ho to dil kahin lagta nahi.</p>
      <p>Mera waada hai: tumhari izzat karunga, tumhari baat sunoonga, aur har mausam mein tumhara haath thaame rakhunga.</p>
      <p>Saalgirah mubarak, meri zindagi.</p>
      <p className="sign">Sirf tumhara, Asad</p>
    </section>
  );
}

export function Candles() {
  const [lit, setLit] = useState([true, true, true, true, true]);
  const done = lit.every((c) => !c);
  const blow = (i) => setLit(lit.map((c, j) => (j === i ? false : c)));

  return (
    <section className="love party">
      <h2>Ek wish maango</h2>
      <p>Har mombatti ko chhoo kar bujhao</p>

      <div className="cake3">
        <div className="wicks">
          {lit.map((on, i) => (
            <button key={i} className={on ? 'wick on' : 'wick'} aria-label="Mombatti bujhao" onClick={() => blow(i)} />
          ))}
        </div>
        <div className="tier t1" />
        <div className="tier t2"><span>Inshira</span></div>
        <div className="tier t3" />
        <div className="plate" />
      </div>

      {done && <h3>Aameen! Tumhari har jaiz dua qubool ho. I love you, Inshira ❤️</h3>}

      <figure className="hug">
        <img src="/hug.jpeg" alt="Asad aur Inshira" />
        <figcaption>Meri poori duniya, meri baahon mein 🤗</figcaption>
      </figure>

      {done && Array.from({ length: 30 }, (_, i) => (
        <b key={i} className="rain" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 10) * 0.25}s` }}>❤</b>
      ))}
    </section>
  );
}