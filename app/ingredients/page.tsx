import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
export const metadata: Metadata = pageMetadata({ title: 'Ingredients | Prime Code Labs', description: 'Explore the ingredient philosophy behind Prime Code premium wellness supplements.', path: '/ingredients', keywords: ['supplement ingredients', 'wellness ingredients'] });
const ingredients=['Magnesium Glycinate','L-Theanine','Lion’s Mane','Saffron','Lutein','Zeaxanthin','NAD+','Lemon Balm','Ashwagandha'];
export default function IngredientsPage(){return <><section className="page-hero"><div className="kicker">Ingredients</div><h1>Purposeful ingredients.</h1><p>A premium supplement brand starts with a clean ingredient story and clear customer value.</p></section><section className="section"><div className="grid">{ingredients.map(i=><div className="card" key={i}><h3>{i}</h3><p>Selected as part of a thoughtful Prime Code wellness formulation strategy.</p></div>)}</div></section></>}
