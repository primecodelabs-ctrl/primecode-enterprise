import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <div className="brand footer-brand"><span className="brand-mark">◎</span><span>PRIME CODE</span></div>
        <p>Premium wellness supplements designed with purpose, backed by science, and crafted with quality-focused standards.</p>
      </div>
      <div className="footer-grid">
        <div><strong>Explore</strong><Link href="/products">Products</Link><Link href="/science">Science</Link><Link href="/ingredients">Ingredients</Link></div>
        <div><strong>Company</strong><Link href="/about">About</Link><Link href="/insights">Insights</Link><Link href="/contact">Contact</Link></div>
        <div><strong>Prime Code Labs</strong><span>primecodelabs.com</span><span>© 2026 Prime Code</span></div>
      </div>
    </footer>
  );
}
