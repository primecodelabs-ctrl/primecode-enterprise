import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { pageMetadata, products, siteUrl } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Products | Prime Code Labs',
  description: 'Explore Prime Code premium wellness formulas, including capsules, liquid drops, and gummies crafted for daily routines.',
  path: '/products',
  keywords: ['supplement products', 'capsules', 'liquid drops', 'gummies'],
});

export default function ProductsPage() {
  const productSchema = products.map((p) => ({
    '@context': 'https://schema.org', '@type': 'Product', name: p.name, brand: { '@type': 'Brand', name: 'Prime Code' }, category: p.category, description: p.description, url: `${siteUrl}/products`, image: `${siteUrl}/og-image.jpg`, offers: { '@type': 'Offer', availability: 'https://schema.org/InStock', priceCurrency: 'USD', url: `${siteUrl}/products` }
  }));
  return <><JsonLd data={productSchema} /><section className="page-hero"><div className="kicker">Products</div><h1>Explore Prime Code formulas.</h1><p>Find the formula that fits your wellness goals. Explore premium capsules, liquid drops, and gummies crafted with carefully selected ingredients.</p></section><section className="section"><div className="grid">{products.map((p)=><article className="card" key={p.name}><span className="badge">{p.category}</span><h3 style={{marginTop:24}}>{p.name}</h3><p>{p.description}</p></article>)}</div></section></>;
}
