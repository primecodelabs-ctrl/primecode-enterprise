import Link from 'next/link';

const nav = [
  ['Products', '/products'],
  ['Science', '/science'],
  ['Ingredients', '/ingredients'],
  ['Insights', '/insights'],
  ['About', '/about'],
  ['Contact', '/contact'],
];

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Prime Code home">
        <span className="brand-mark">◎</span>
        <span>PRIME CODE</span>
      </Link>
      <nav aria-label="Main navigation">
        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
      </nav>
    </header>
  );
}
