import {useEffect,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import {TestimonialsSection} from './components/ui/testimonials-6';
import {ArrowLeft,ArrowRight,ArrowUpRight,ArrowUp,Camera,Clock,Heart,MapPin,Map,Phone,Quote,Sparkles,Star} from 'lucide-react';
import {asset,reviews,store} from './data';
import './showroom.css';

export const showroomPhotos=[
 {file:'shop-1.webp',title:'Welcome to UNIKO',description:'A look down the colourful aisles of the Bhavnagar showroom.'},
 {file:'shop-2.webp',title:'Little discoveries',description:'Gift displays and toys waiting to be discovered.'},
 {file:'shop-3.webp',title:'The plush corner',description:'Shelves of soft toys and accessories.'},
 {file:'shop-4.webp',title:'A world of cuddles',description:'Plush characters and everyday gift finds.'},
 {file:'shop-5.webp',title:'Huggable companions',description:'A closer look at the soft-toy collection.'},
 {file:'shop-6.webp',title:'Happy little sips',description:'Creative mugs and drinkware on the showroom shelves.'},
] as const;

export function ShowroomGallery({onOpen}:{onOpen:(index:number)=>void}){
 const reduced=useReducedMotion();
 return <section id="gallery" className="showroom-gallery" aria-labelledby="showroom-title"><div className="showroom-heading reveal"><div><span className="closing-kicker"><Camera size={17}/> 06 / INSIDE THE REAL UNIKO</span><h2 id="showroom-title">Come on in.<br/><em>Look around.</em></h2></div><div className="showroom-heading-note"><span className="photo-count">06<span>REAL<br/>PHOTOS</span></span><p>A little peek into our Bhavnagar showroom — the colourful shelves, cozy companions and thoughtful little finds.</p></div></div>
 <div className="showroom-mosaic">{showroomPhotos.map((photo,i)=><motion.button className={'showroom-photo photo-'+i} key={photo.file} onClick={()=>onOpen(i)} aria-label={'View '+photo.title+' photo'} whileTap={reduced?{}:{scale:.985}}><div className="showroom-image-frame"><img src={asset(photo.file)} alt={photo.description} loading="lazy" decoding="async"/></div><span className="showroom-photo-no">0{i+1} / 06</span><div className="showroom-photo-caption"><span>{photo.title}</span><span className="photo-open"><ArrowUpRight size={22}/></span></div></motion.button>)}</div>
 <div className="showroom-gallery-bottom"><span>Authentic photographs from UNIKO's showroom.</span><a href="#visit">Come see it for yourself <ArrowUpRight size={18}/></a></div></section>
}

export function CustomerLove(){return <TestimonialsSection/>}

export function StoreVisit(){
 const [showMap,setShowMap]=useState(false);return <section id="visit" className="store-visit" aria-labelledby="visit-title"><div className="visit-heading reveal"><span className="closing-kicker"><MapPin size={17}/> 08 / FIND YOUR HAPPY PLACE</span><h2 id="visit-title">See you<br/><em>in Bhavnagar.</em></h2><p>Little gifts, big smiles, and a happy place waiting just around the corner.</p></div><div className="visit-layout reveal"><div className="visit-information"><span className="visit-info-eyebrow"><MapPin size={17}/> YOUR NEXT HAPPY STOP</span><h3>UNIKO <span>· ઉનીકો</span></h3><div className="visit-info-row"><span><MapPin size={21}/></span><div><strong>Find us here</strong><p>{store.address}</p></div></div><div className="visit-info-row"><span><Phone size={21}/></span><div><strong>Give us a call</strong><a href={store.tel}>{store.telephone}</a></div></div><div className="visit-info-row"><span><Clock size={21}/></span><div><strong>Listed closing time</strong><p>{store.closing} <small>Confirm hours before visiting.</small></p></div></div><div className="visit-action-row"><a className="visit-primary" href={store.directions} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={19}/></a><a className="visit-secondary" href={store.tel}>Call store <Phone size={18}/></a></div></div><div className="visit-map-panel">{showMap?<><iframe title="Google Maps location search for UNIKO Bhavnagar" src="https://maps.google.com/maps?q=UNIKO%20The%20Golden%20Empire%20Bhavnagar&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><button className="map-hide" onClick={()=>setShowMap(false)}>Hide map</button></>:<><img src={asset('shop-1.webp')} alt="The inside of the UNIKO store" loading="lazy"/><div className="visit-map-overlay"><span className="visit-pin"><MapPin size={38} strokeWidth={2.6}/></span><strong>Meet us in<br/>Hill Drive.</strong><button onClick={()=>setShowMap(true)}><Map size={18}/> Preview location</button></div></>}</div></div></section>
}
const footerLinks=[['Home','home'],['Collections','collections'],['Playroom','experience'],['Gift finder','gifts'],['Gallery','gallery'],['Visit us','visit']];
export function HappyFooter(){
 const reduced=useReducedMotion();return <footer className="happy-footer"><div className="footer-top"><div className="footer-invitation"><span className="closing-kicker"><Sparkles size={16}/> TILL WE MEET AGAIN</span><h2>Little things.<br/> <em>Big smiles.</em></h2><p>Make every little moment feel a little more special.</p><a href="#visit" className="footer-visit">Come say hello <ArrowUpRight size={19}/></a></div><div className="footer-characters" aria-hidden="true"><span className="footer-glow"/><motion.img src={asset('mascot.webp')} alt="" loading="lazy" animate={reduced?{}:{y:[0,-12,0],rotate:[-3,2,-3]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut'}}/><span className="footer-star">✦</span><span className="footer-heart">♡</span></div></div><div className="footer-navigation"><div className="footer-wordmark">uniko<span>✿</span><small>little things, big smiles.</small></div><nav aria-label="Footer navigation">{footerLinks.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav><div><span>BHAVNAGAR, GUJARAT</span><a href={store.tel}>{store.telephone}</a></div></div><div className="footer-end"><span>© 2026 UNIKO · Client demo concept</span><a href="#home">Back to top <ArrowUp size={17}/></a></div></footer>
}
