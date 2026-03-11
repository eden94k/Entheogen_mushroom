'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Nav() {
  const path = usePathname();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/dose-generator', label: 'Dose Generator' },
    { href: '/dosage-guide', label: 'Dosage Guide' },
    { href: '/ceremony', label: 'Ceremony Planner' },
  ];

  return (
    <nav className="site-nav">
      {links.map(l => (
        <Link key={l.href} href={l.href} className={path === l.href ? 'active' : ''}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
