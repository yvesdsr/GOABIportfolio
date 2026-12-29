import { useEffect, useRef, useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { PortfolioDocument } from '@/lib/portfolio';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
export default function PdfViewer({document,initialPage=1,onClose}:{document:PortfolioDocument|null;initialPage?:number;onClose:()=>void}) {
 const [page,setPage]=useState(initialPage); const [status,setStatus]=useState('Chargement du document…'); const canvas=useRef<HTMLCanvasElement>(null);
 useEffect(()=>setPage(initialPage),[document,initialPage]);
 useEffect(()=>{if(!document)return; let cancelled=false; let loading:any; let render:any; setStatus('Chargement du document…');
 (async()=>{try{const pdfjs=await import('pdfjs-dist');pdfjs.GlobalWorkerOptions.workerSrc=workerUrl;loading=pdfjs.getDocument(document.url);const pdf=await loading.promise;const p=await pdf.getPage(page);if(cancelled||!canvas.current)return;const view=p.getViewport({scale:1.4});canvas.current.width=view.width;canvas.current.height=view.height;render=p.render({canvasContext:canvas.current.getContext('2d')!,viewport:view});await render.promise;if(!cancelled)setStatus('');}catch(e){if(!cancelled)setStatus('Le document ne peut pas être affiché. Vous pouvez le télécharger.');}})();return()=>{cancelled=true;render?.cancel();loading?.destroy();};},[document,page]);
 return <Dialog open={!!document} onOpenChange={open=>!open&&onClose()}><DialogContent className="pdf-dialog"><DialogTitle>{document?.title}</DialogTitle><DialogDescription>Consultez les pages du document ou téléchargez le PDF.</DialogDescription><div className="pdf-toolbar"><Button variant="outline" disabled={page<=1} onClick={()=>setPage(p=>p-1)}>Page précédente</Button><span aria-live="polite">Page {page} / {document?.pages}</span><Button variant="outline" disabled={page>=(document?.pages||1)} onClick={()=>setPage(p=>p+1)}>Page suivante</Button><a href={document?.url} download={`${document?.id}.pdf`} className="text-link">Télécharger le PDF</a></div><div className="pdf-scroll">{status&&<p role="status">{status}</p>}<canvas ref={canvas} aria-label={`Aperçu PDF, page ${page}`} role="img" style={{visibility:status?'hidden':'visible'}} /></div></DialogContent></Dialog>;
}
