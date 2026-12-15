import {motion,useReducedMotion} from 'motion/react';
import {ArrowUpRight,MapPin,Heart,Sparkles,Star} from 'lucide-react';
import {asset} from './data';
import './store-teaser.css';

const points=[
 {icon:Heart,title:'Discover something special',description:'Plush toys, creative gifts and little everyday finds.',href:'#collections'},
 {icon:Sparkles,title:'Play a little longer',description:'Experience the fun of the in-store claw machine.',href:'#experience'},
 {icon:MapPin,title:'Make it a happy outing',description:'Find our showroom in the heart of Bhavnagar.',href:'#visit'}
];
export function StoreTeaser(){
 const reduced=useReducedMotion();
 return <section className="store-teaser" aria-labelledby="store-teaser-title">
 <div className="store-teaser-photo reveal"><div className="store-teaser-frame"><img src={asset('shop-1.webp')} alt="Look inside the actual UNIKO showroom in Bhavnagar" loading="lazy" decoding="async"/><div className="store-teaser-photo-label"><span><MapPin size={14}/> BHAVNAGAR, GUJARAT</span><span>01 / INSIDE UNIKO</span></div></div><div className="store-teaser-detail"><img src={asset('shop-2.webp')} alt="A closer look at UNIKO's gift and toy displays" loading="lazy" decoding="async"/></div><div className="store-teaser-stamp"><Star size={20} fill="currentColor"/><strong>4.9</strong><span>GOOGLE RATING*</span></div></div>
 <div className="store-teaser-copy reveal"><span className="store-teaser-kicker"><Sparkles size={17}/> WHY VISIT UNIKO</span><h2 id="store-teaser-title">More than<br/>a <em>toy shop.</em></h2><p>Come for a little surprise, stay for the joy of discovering something you love. There’s a happy moment waiting for you inside our real showroom.</p><div className="store-teaser-points">{points.map(({icon:Icon,title,description,href})=><a key={title} href={href}><span className="store-point-icon"><Icon size={21}/></span><span><strong>{title}</strong><small>{description}</small></span><ArrowUpRight size={18}/></a>)}</div><motion.a href="#gallery" className="store-teaser-cta" whileHover={reduced?{}:{y:-3}} whileTap={{scale:.97}}>Take a peek inside <span><ArrowUpRight size={18}/></span></motion.a><small className="store-rating-note">*Rating from the supplied Google listing; not live data.</small></div>
 </section>
}
