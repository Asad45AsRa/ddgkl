import { useEffect } from 'react';
import { useRouter } from 'next/router';

const TILT = '.grid-love blockquote, .reason, .polaroid, .present, .arch, .rope img, .hug, .rounded-xl, .rounded-2xl, .rounded-3xl';
// [left %, top %, rang]
const cubes = [[3, 12, '#ff5c8a'], [90, 20, '#9b4dca'], [6, 55, '#e8a23d'], [92, 62, '#ff5c8a'], [4, 82, '#9b4dca'], [88, 86, '#e8a23d']];

export default function FX3D() {
  const { pathname } = useRouter();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let active = null;
    const reset = () => { if (active) active.style.transform = ''; active = null; };
    const move = (e) => {
      const el = e.target.closest?.(TILT);
      if (el !== active) reset();
      if (!el || el.offsetWidth > 700 || el.offsetHeight > 700) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale(1.03)`;
      active = el;
    };

    // Scroll par cards 3D mein khulte hain
    const seen = new WeakSet();
    const io = new IntersectionObserver((list) => list.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      en.target.animate(
        [{ opacity: 0, transform: 'perspective(900px) rotateX(-45deg) translateY(50px)' }, { opacity: 1, transform: 'perspective(900px) rotateX(0) translateY(0)' }],
        { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
    }), { threshold: 0.15 });
    const scan = () => document.querySelectorAll(TILT).forEach((el) => {
      if (!seen.has(el)) { seen.add(el); io.observe(el); }
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // Har tap par dil 3D mein ghoomtay huay urtay hain
    const burst = (e) => {
      ['💖', '✨', '💝', '🎀', '💗', '✨'].forEach((icon, i) => {
        const h = document.createElement('i');
        h.className = 'heart3d';
        h.textContent = icon;
        h.style.left = `${e.clientX}px`;
        h.style.top = `${e.clientY}px`;
        document.body.appendChild(h);
        const a = (i / 6) * Math.PI * 2;
        h.animate(
          [{ transform: 'perspective(500px) translate3d(0,0,0) rotateY(0)', opacity: 1 },
           { transform: `perspective(500px) translate3d(${Math.cos(a) * 80}px, ${Math.sin(a) * 80 - 40}px, 160px) rotateY(360deg)`, opacity: 0 }],
          { duration: 900, easing: 'ease-out' }
        ).onfinish = () => h.remove();
      });
    };
    document.addEventListener('click', burst);

    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', reset);
    document.addEventListener('pointercancel', reset);
    return () => {
      io.disconnect(); mo.disconnect(); reset();
      document.removeEventListener('click', burst);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', reset);
      document.removeEventListener('pointercancel', reset);
    };
  }, []);

  return (
    <>
    <div key={pathname} className="wrap" aria-hidden="true"><i /><i /><b>🎀</b></div>
    <div className="fx3d" aria-hidden="true">
      {cubes.map(([l, t, c], i) => (
        <div key={i} className="cube" style={{ left: `${l}%`, top: `${t}%`, '--c': c, animationDelay: `${-i * 2.3}s` }}>
          {[0, 1, 2, 3, 4, 5].map((f) => <i key={f} />)}
        </div>
      ))}
    </div>
    </>
  );
}