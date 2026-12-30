import Link from 'next/link';
import { useRouter } from 'next/router';

const pages = [['/', '🎁 Tohfa'], ['/cards', '💌 Cards'], ['/cake', '🎂 Cake'], ['/surprise', '🎀 Surprise'], ['/us', '📸 Us'], ['/journey', '✨ Safar'], ['/about', '💖 Inshira'], ['/memories', '🌹 Yaadein']];

export default function Nav() {
  const { pathname } = useRouter();
  return (
    <nav className="nav">
      {pages.map(([href, name]) => <Link key={href} href={href} className={pathname === href ? 'active' : ''}>{name}</Link>)}
    </nav>
  );
}