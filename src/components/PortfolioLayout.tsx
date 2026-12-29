import { Outlet, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import cv from '@/assets/cv-goabi.pdf.asset.json';
export function CVLink({ className = '' }: {className?:string}) { return <a href={cv.url} download="CV_GOABI.pdf" className={className}><Download size={16} aria-hidden="true" /> Télécharger mon CV</a>; }
export default function PortfolioLayout() {
 const {pathname,hash} = useLocation();
 useEffect(()=>{ if(hash) document.getElementById(hash.slice(1))?.scrollIntoView(); else window.scrollTo(0,0); },[pathname,hash]);
 return <><a href="#contenu" className="skip-link">Aller au contenu</a><header className="portfolio-nav"><div className="page-width nav-inner"><Link to="/" className="wordmark" aria-label="Yves Désiré GOABI — Accueil">YVES DÉSIRÉ<span>GOABI<span className="text-primary">.</span></span></Link><nav aria-label="Navigation principale">{[['Projets','projets'],['Social media','social-media'],['Parcours','parcours'],['Contact','contact']].map(([label,id])=><Link key={id} to={`/#${id}`}>{label}</Link>)}</nav><CVLink className="nav-cv" /></div></header><Outlet/><footer className="portfolio-footer page-width"><p>Yves Désiré GOABI · Abidjan</p><a href="https://www.behance.net/yvesdesiregoabi" target="_blank" rel="noreferrer">Behance <ArrowUpRight size={16}/></a><a href="mailto:snowdenyves@gmail.com">snowdenyves@gmail.com</a></footer></>;
}
