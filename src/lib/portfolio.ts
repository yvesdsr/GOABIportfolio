import charte from '@/assets/charte.pdf.asset.json';
import strategie from '@/assets/strategie.pdf.asset.json';
import institutionnelle from '@/assets/institutionnelle.pdf.asset.json';
import commerciale from '@/assets/commerciale.pdf.asset.json';
import catalogue from '@/assets/catalogue.pdf.asset.json';
import rapport from '@/assets/rapport.pdf.asset.json';
import plan from '@/assets/plan.pdf.asset.json';
import charte8 from '@/assets/charte-8.webp.asset.json';
import charte16 from '@/assets/charte-16.webp.asset.json';
import charte22 from '@/assets/charte-22.webp.asset.json';
import strategie1 from '@/assets/strategie-1.webp.asset.json';
import strategie3 from '@/assets/strategie-3.webp.asset.json';
import institutionnelle1 from '@/assets/institutionnelle-1.webp.asset.json';
import commerciale1 from '@/assets/commerciale-1.webp.asset.json';
import catalogue1 from '@/assets/catalogue-1.webp.asset.json';
import rapport1 from '@/assets/rapport-1.webp.asset.json';
import plan1 from '@/assets/plan-1.webp.asset.json';
export const filters = ['Identité de marque', 'Stratégie et communication', 'Social media', 'Vidéo'] as const;
export const projects = [
 { id:'nexraiz', title:'NexRaiz', subtitle:'Une marque construite de zéro', image:'/projects/nexraiz-logo-full.png', categories:['Identité de marque','Stratégie et communication'], href:'/projets/nexraiz', internal:true },
 { id:'aejf', title:'ONG AEJF', subtitle:"Une campagne 360° pour l’éducation des jeunes filles", image:'/projects/aejf-strategie-new.jpeg', categories:['Identité de marque','Stratégie et communication','Vidéo'], href:'https://www.behance.net/gallery/242088385/STRATEGIE-DE-COMMUNICATION-ONG-AEJF', internal:false },
 { id:'akwaba', title:'AKWABA', subtitle:'Identité visuelle et campagne publicitaire', image:'/projects/akwaba-beer.png', categories:['Identité de marque'], href:'https://www.behance.net/gallery/244041351/AKWABA-BEER', internal:false },
 { id:'red-studio', title:'RED STUDIO', subtitle:'Mon média pour apprendre le design', image:'/projects/red-studio-logo.png', categories:['Social media','Vidéo'], href:'https://www.tiktok.com/@redstudio.graphic', internal:false },
 { id:'naomie', title:'Naomie Karelle Agnissan', subtitle:'Stratégie digitale, contenus TikTok, gestion des réseaux', image:null, categories:['Social media','Stratégie et communication'], href:'#social-media', internal:false },
];
export function filterProjects(category: string | null) { return category && (filters as readonly string[]).includes(category) ? projects.filter(p => p.categories.includes(category)) : projects; }
export const documents = [
 { id:'charte',title:'Charte graphique',url:charte.url,pages:33,previews:[{url:charte8.url,page:8,label:'Logotype'},{url:charte16.url,page:16,label:'Couleurs'},{url:charte22.url,page:22,label:'Papeterie'}]},
 { id:'strategie',title:'Stratégie de communication · 12 mois',url:strategie.url,pages:74,previews:[{url:strategie1.url,page:1,label:'Stratégie annuelle'},{url:strategie3.url,page:3,label:'Synthèse exécutive'}]},
 { id:'institutionnelle',title:'Plaquette institutionnelle',url:institutionnelle.url,pages:2,previews:[{url:institutionnelle1.url,page:1,label:'Présentation'}]},
 { id:'commerciale',title:'Plaquette commerciale',url:commerciale.url,pages:5,previews:[{url:commerciale1.url,page:1,label:'Services'}]},
 { id:'catalogue',title:'Catalogue des solutions RH',url:catalogue.url,pages:7,previews:[{url:catalogue1.url,page:1,label:'Catalogue'}]},
 { id:'rapport',title:"Rapport annuel d’activité",url:rapport.url,pages:13,previews:[{url:rapport1.url,page:1,label:'Couverture'}]},
 { id:'plan',title:'Plan de communication 2026–2027',url:plan.url,pages:11,previews:[{url:plan1.url,page:1,label:'Plan de communication'}]},
];
export type PortfolioDocument = typeof documents[number];
