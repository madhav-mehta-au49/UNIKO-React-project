import {readFile,writeFile,stat,unlink} from 'node:fs/promises';
import {resolve,join} from 'node:path';

const dist=resolve('dist');
const htmlPath=join(dist,'index.html');
let html=await readFile(htmlPath,'utf8');
// Promotional videos were intentionally removed from the visible site.
// Retain their original repository assets, but do not ship unused media.
for(const filename of ['hero.mp4','gift.mp4','hero-poster.webp']){
 const path=join(dist,'assets',filename);
 try{const size=(await stat(path)).size;await unlink(path);console.log('Excluded unused release asset: '+filename+' ('+size+' bytes)')}catch(error){if(error.code!=='ENOENT')throw error}
}
const input=process.env.UNIKO_SITE_URL?.trim();
if(input){
 const url=new URL(input);
 if(!['https:','http:'].includes(url.protocol)||url.username||url.password||url.search||url.hash)throw new Error('UNIKO_SITE_URL must be a valid final site URL without credentials/query/hash.');
 const canonical=url.href.endsWith('/')?url.href:url.href+'/';
 const escape=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 const meta=[
  '<link rel="canonical" href="'+escape(canonical)+'">',
  '<meta property="og:url" content="'+escape(canonical)+'">',
  '<meta property="og:image" content="'+escape(new URL('assets/shop-1.webp',canonical).href)+'">',
  '<meta property="og:image:alt" content="The UNIKO toy and gift showroom in Bhavnagar">',
  '<meta name="twitter:image" content="'+escape(new URL('assets/shop-1.webp',canonical).href)+'">'
 ].join('\n');
 html=html.replace('content="noindex, nofollow"','content="index, follow"').replace('</head>',meta+'\n</head>');
 await writeFile(htmlPath,html);
 await writeFile(join(dist,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',canonical).href+'\n');
 await writeFile(join(dist,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+escape(canonical)+'</loc></url></urlset>\n');
 console.log('Production SEO enabled for '+canonical);
}else{
 console.log('Demo build: noindex enabled. Set UNIKO_SITE_URL to the final approved HTTPS URL when publishing.');
}
