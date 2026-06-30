import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { products, siteUrl } from '@/lib/seo';

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'What is Prime Code?', acceptedAnswer: { '@type': 'Answer', text: 'Prime Code is a premium wellness supplement brand focused on carefully selected ingredients and quality-focused manufacturing standards.' } },
    { '@type': 'Question', name: 'Where can I explore Prime Code products?', acceptedAnswer: { '@type': 'Answer', text: `Prime Code formulas can be explored on the products page at ${siteUrl}/products.` } },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">Premium Wellness</div>
          <h1>Wellness, Refined.</h1>
          <p>Premium supplements designed with purpose. Backed by science. Trusted by customers.</p>
          <div className="cta-row">
            <Link className="button" href="/products">Explore Collection →</Link>
            <Link className="button secondary" href="/about">Our Story →</Link>
          </div>
        </div>
        <div className="hero-media" aria-label="Prime Code supplement lifestyle image" />
      </section>

      <section className="section center">
        <div className="kicker">Prime Code Standard</div>
        <h2>Designed for daily wellness.</h2>
        <p>Our formulas are built around purposeful ingredient selection, premium presentation, and a clean digital experience for customers who care about what they put into their routine.</p>
        <div className="grid">
          <div className="card"><h3>Purposeful Formulas</h3><p>Capsules, liquid drops, and gummies shaped around clear wellness goals.</p></div>
          <div className="card"><h3>Science-Led Positioning</h3><p>Ingredient stories and quality standards presented with clarity and restraint.</p></div>
          <div className="card"><h3>Premium Experience</h3><p>A refined brand system designed to build trust from first impression to purchase.</p></div>
        </div>
      </section>

      <section className="section center">
        <div className="kicker">Featured Formulas</div>
        <h2>Explore Prime Code formulas.</h2>
        <div className="grid">
          {products.slice(0, 6).map((product) => (
            <article className="card" key={product.name}>
              <span className="badge">{product.category}</span>
              <h3 style={{ marginTop: 24 }}>{product.name}</h3>
              <p>{product.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
