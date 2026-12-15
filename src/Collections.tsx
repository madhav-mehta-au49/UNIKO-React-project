import {useRef} from 'react';
import {motion,useReducedMotion,useMotionValue,useSpring} from 'motion/react';
import {ArrowDown,ArrowRight,ArrowLeft,ArrowUpRight,Sparkles,Heart,Gift,Star} from 'lucide-react';
import {asset,collections,pets} from './data';
import './collections.css';

type CollectionChoice={image:string;title:string;description:string};
const categoryNotes=['Cuddle club','Tiny treasures','Happy sips','Little ideas','Take joy along','Wrapped with love'];
const categoryDetails=['Soft companions for every little adventure.','Meet tiny characters with big personalities.','Cute cups, bottles and daily little rituals.','Pens, notebooks and creativity in full colour.','Charms, keychains and happy little extras.','Thoughtful surprises, just because.'];
const categoryIcons=[Heart,Star,Sparkles,Gift,Star,Gift];

function CollectionTile({collection,index,onOpen}:{collection:typeof collections[number];index:number;onOpen:(choice:CollectionChoice)=>void}){
 const reduced=useReducedMotion();const mx=useMotionValue(0),my=useMotionValue(0);const x=useSpring(mx,{stiffness:110,damping:24}),y=useSpring(my,{stiffness:110,damping:24});const Icon=categoryIcons[index];
 const open=()=>onOpen({image:asset(collection.id+'.webp'),title:collection.title,description:categoryDetails[index]+' Illustrative collection artwork. Discover the actual range in our showroom.'});
 return <motion.button className={'showcase-tile showcase-tile-'+index} style={{'--tile-tone':collection.tone} as React.CSSProperties} onClick={open} whileTap={reduced?{}:{scale:.985}} onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();mx.set((e.clientX-r.left-r.width/2)*.045);my.set((e.clientY-r.top-r.height/2)*.045)}} onPointerLeave={()=>{mx.set(0);my.set(0)}}>
 <div className="tile-ambient" aria-hidden="true"/><div className="showcase-tile-top"><span className="collection-index">0{index+1} / 06</span><span className="collection-icon"><Icon size={19}/></span></div>
 <motion.img className="showcase-tile-image" style={{x,y}} src={asset(collection.id+'.webp')} alt="" loading="lazy" decoding="async"/>
 <div className="showcase-tile-copy"><span className="collection-note">{categoryNotes[index]}</span><h3>{collection.title}</h3><p>{collection.description}</p></div>
 <span className="showcase-tile-arrow" aria-hidden="true"><ArrowUpRight size={24}/></span>
 </motion.button>
}
export function CollectionsShowcase({onOpen}:{onOpen:(choice:CollectionChoice)=>void}){
 return <section className="collections-showcase" id="collections" aria-labelledby="collections-title"><div className="showcase-header reveal"><div><span className="showcase-kicker"><Sparkles size={16}/> 02 / DISCOVER OUR WORLD</span><h2 id="collections-title">Find your<br/><em>little favorite.</em></h2></div><div className="showcase-header-side"><span className="showcase-stamp">06<br/><small>WORLDS<br/>TO EXPLORE</small></span><p>Some things make you smile the moment you see them. Which little world feels like yours?</p></div></div>
 <div className="showcase-grid">{collections.map((collection,index)=><CollectionTile key={collection.id} collection={collection} index={index} onOpen={onOpen}/>)}</div><div className="showcase-after"><span>Illustrative collections. Explore the actual range in store.</span><a href="#visit">Come find your happy thing <ArrowUpRight size={18}/></a></div></section>
}
const crew=[{name:'Teddy',type:'mascot',tone:'#f4d071',phrase:'The little hug',description:'A soft spot for the ones you love.'},...pets.map((p,i)=>({...p,phrase:['The sweet one','The sunshine','The gentle one','The adventurer'][i],description:['A little bit of sweetness in every cuddle.','A bright little reason to smile.','Big ears and an even bigger heart.','Tiny adventures and endless imagination.'][i]}))];
export function FeaturedShowcase(){
 const rail=useRef<HTMLDivElement>(null);const reduced=useReducedMotion();
 function slide(direction:number){const r=rail.current;if(!r)return;const card=r.querySelector<HTMLElement>('.crew-card');r.scrollBy({left:direction*((card?.offsetWidth??300)+24),behavior:reduced?'instant':'smooth'})}
 return <section className="favorites crew-showcase" id="favorites" aria-labelledby="crew-title">
 <div className="crew-top"><div><span className="showcase-kicker"><Heart size={16}/> 03 / THE LITTLE CREW</span><h2 id="crew-title">Small friends.<br/><em>Big personalities.</em></h2></div><div className="crew-intro"><p>Five little friends, each with their own kind of happy. Meet the UNIKO crew.</p><span className="desktop-scroll-tip"><ArrowDown size={17}/> Scroll to meet them</span></div></div>
 <div className="crew-rail" ref={rail} tabIndex={0} aria-label="Featured toy illustrations, scroll horizontally to browse"><div className="favorites-track crew-track">
  {crew.map((pet,i)=><article key={pet.type} className="crew-card" style={{'--crew-tone':pet.tone} as React.CSSProperties}><span className="crew-index">0{i+1}<span> / 05</span></span><span className="crew-phrase">{pet.phrase}</span><div className="crew-arch" aria-hidden="true"/><motion.div className="crew-art" whileHover={reduced?{}:{y:-12,rotate:-3}} transition={{type:'spring',stiffness:130,damping:15}}>{pet.type==='mascot'?<img src={asset('mascot.webp')} alt="Cream teddy with a blue ribbon" loading="lazy"/>:<div className={'toy-sprite '+pet.type} role="img" aria-label={pet.name+' plush illustration'}/>}</motion.div><div className="crew-copy"><h3>{pet.name}<span>.</span></h3><p>{pet.description}</p></div><span className="crew-spark" aria-hidden="true">✿</span></article>)}
 </div></div><div className="crew-footer"><div className="crew-progress" aria-hidden="true"><i/></div><span className="crew-note">Playful illustrations — not a live product catalogue.</span><div className="crew-controls"><button aria-label="Previous featured toy" onClick={()=>slide(-1)}><ArrowLeft size={20}/></button><button aria-label="Next featured toy" onClick={()=>slide(1)}><ArrowRight size={20}/></button></div></div>
 </section>
}
