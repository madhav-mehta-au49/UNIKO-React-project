import {useEffect,useRef,useState} from 'react';
import {motion,AnimatePresence,useReducedMotion,useMotionValue,useSpring} from 'motion/react';
import {ArrowUpRight,ArrowDown,Menu,X,MapPin,Star,Sparkles,Heart} from 'lucide-react';
import {asset} from './data';
import './opening.css';

const links=[['Home','home'],['Collections','collections'],['Experience','experience'],['Gallery','gallery'],['Visit us','visit']] as const;
const stars=[0,1,2,3,4];
export function OpeningLoader(){
 const reduced=useReducedMotion();
 const [visible,setVisible]=useState(()=>{try{return !sessionStorage.getItem('uniko-opening')}catch{return true}});
 useEffect(()=>{if(!visible)return;const t=setTimeout(()=>{setVisible(false);try{sessionStorage.setItem('uniko-opening','1')}catch{}},reduced?0:1550);return()=>clearTimeout(t)},[visible,reduced]);
 return <AnimatePresence>{visible&&!reduced&&<motion.div className="opening-loader" aria-hidden="true" exit={{clipPath:'inset(0 0 100% 0 round 0 0 35% 35%)'}} transition={{duration:.55,ease:[.75,0,.15,1]}}><div className="parcel-animation"><motion.div className="parcel-lid" initial={{y:0,rotate:0}} animate={{y:-63,rotate:-19}} transition={{delay:.25,duration:.6,type:'spring',bounce:.32}}/><div className="parcel-base"/>{Array.from({length:9},(_,i)=><motion.span key={i} className="parcel-spark" style={{color:['#e87445','#14675b','#f4c84d','#a7c9eb'][i%4]}} initial={{x:0,y:0,scale:0,opacity:0}} animate={{x:Math.cos(i*.7)*125,y:Math.sin(i*.7)*110-55,scale:[0,1.2,.8],opacity:[0,1,0]}} transition={{delay:.5+i*.015,duration:.8}}>{i%2?'✦':'●'}</motion.span>)}</div><motion.div className="loader-logo" initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:.6}}>uniko<span>✿</span></motion.div><p>Unwrapping a little happiness</p><div className="loader-line"><motion.i initial={{scaleX:0}} animate={{scaleX:1}} transition={{duration:1.35,ease:'easeInOut'}}/></div></motion.div>}</AnimatePresence>
}

function MagneticLink({href,children,look='dark'}:{href:string;children:React.ReactNode;look?:'dark'|'light'}){
 const reduced=useReducedMotion();const x=useMotionValue(0),y=useMotionValue(0);
 const springX=useSpring(x,{stiffness:200,damping:20}),springY=useSpring(y,{stiffness:200,damping:20});
 return <motion.a className={'opening-cta '+look} href={href} style={{x:springX,y:springY}} onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const b=e.currentTarget.getBoundingClientRect();x.set((e.clientX-b.left-b.width/2)*.12);y.set((e.clientY-b.top-b.height/2)*.15)}} onPointerLeave={()=>{x.set(0);y.set(0)}} whileTap={{scale:.96}}>{children}<span className="cta-arrow"><ArrowUpRight size={19}/></span></motion.a>
}

export function OpeningNav(){
 const [open,setOpen]=useState(false),[active,setActive]=useState('home'),[scrolled,setScrolled]=useState(false);
 const reduced=useReducedMotion();
 const menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  const update=()=>{setScrolled(window.scrollY>28);const marker=window.scrollY+Math.min(250,innerHeight*.38);let id='home';for(const [,s] of links){const el=document.getElementById(s);if(el&&el.offsetTop<=marker)id=s;}setActive(id)};
  update();window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);return()=>{window.removeEventListener('scroll',update);window.removeEventListener('resize',update)};
 },[]);
 useEffect(()=>{if(!open)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setOpen(false);menuButton.current?.focus()}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[open]);
 return <header className={'opening-nav '+(scrolled?'scrolled':'')}><a className="opening-logo" href="#home" onClick={()=>setOpen(false)} aria-label="UNIKO home">uniko<span>✿</span><small>little things, big smiles.</small></a><nav className="opening-desktop-nav" aria-label="Main navigation">{links.map(([label,id])=><a key={id} href={'#'+id} className={active===id?'active':''} aria-current={active===id?'location':undefined}>{active===id&&<motion.i layoutId="opening-active" transition={reduced?{duration:0}:{type:'spring',stiffness:360,damping:32}}/>}<span>{label}</span></a>)}</nav><div className="opening-nav-actions"><div className="nav-location"><MapPin size={15}/> <span>Bhavnagar, IN</span></div><MagneticLink href="#visit">Find us</MagneticLink></div><button ref={menuButton} className="opening-menu" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="opening-mobile-nav" aria-label={open?'Close navigation':'Open navigation'}>{open?<X/>:<Menu/>}</button><AnimatePresence>{open&&<motion.nav id="opening-mobile-nav" aria-label="Mobile navigation" className="opening-mobile-nav" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:reduced?0:.25}}>{links.map(([label,id],i)=><motion.a key={id} href={'#'+id} onClick={()=>{setOpen(false);menuButton.current?.focus()}} initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:reduced?0:i*.06}}><small>0{i+1}</small>{label}<ArrowUpRight/></motion.a>)}</motion.nav>}</AnimatePresence></header>
}

const toys=[{type:'bunny',label:'Pink bunny',cls:'hero-bunny',delay:0},{type:'duck',label:'Yellow duck',cls:'hero-duck',delay:1},{type:'elephant',label:'Blue elephant',cls:'hero-elephant',delay:2},{type:'dino',label:'Mint dinosaur',cls:'hero-dino',delay:3}];
export function OpeningHero(){
 const reduced=useReducedMotion();
 const px=useMotionValue(0),py=useMotionValue(0),sx=useSpring(px,{stiffness:70,damping:18}),sy=useSpring(py,{stiffness:70,damping:18});
 return <section className="hero opening-hero" id="home" aria-labelledby="opening-heading">
 <div className="opening-copy hero-copy"><div className="opening-kicker"><span className="kicker-dot"/><span>THE LITTLE HAPPY PLACE</span><span className="kicker-divider"/> <span>BHAVNAGAR</span></div>
 <h1 id="opening-heading"><span className="headline-line"><span>Little things.</span></span><span className="headline-line"><span>Big <em>feelings.</em></span></span></h1>
 <div className="opening-doodle"><svg viewBox="0 0 315 25" aria-hidden="true"><path d="M3 18 Q100 -2 159 12 T312 6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/></svg></div>
 <p>A world of adorable toys, thoughtful gifts and little surprises — made for the people who make you smile.</p><div className="opening-actions"><MagneticLink href="#collections">Explore the magic</MagneticLink><MagneticLink href="#visit" look="light">Visit our store</MagneticLink></div><div className="opening-proof"><div className="proof-stars">{stars.map(i=><Star key={i} size={13} fill="currentColor"/>)}</div><strong>4.9 / 5</strong><span className="proof-divider"/><span>116 Google reviews*</span></div></div>
 <div className="hero-art opening-art" onPointerMove={e=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();px.set((e.clientX-r.left-r.width/2)*.055);py.set((e.clientY-r.top-r.height/2)*.045)}} onPointerLeave={()=>{px.set(0);py.set(0)}}>
  <div className="theatre-backdrop"><div className="theatre-grain"/><i className="theatre-arch arch-a"/><i className="theatre-arch arch-b"/><div className="theatre-caption"><span>THE UNIKO WORLD</span><span>01 / 04</span></div><div className="stage-floor"/></div>
  <div className="hero-orbit opening-ring"/>
  <motion.div className="opening-stage" style={{x:sx,y:sy}}><motion.img className="opening-mascot" src={asset('mascot.webp')} alt="UNIKO's cream teddy mascot wearing a sky-blue ribbon" fetchPriority="high" animate={reduced?{}:{y:[0,-13,0]}} transition={{duration:4.6,repeat:Infinity,ease:'easeInOut'}}/>
  {toys.map(t=><motion.div key={t.type} className={'opening-toy '+t.cls} animate={reduced?{}:{y:[0,-13,0],rotate:[-3,3,-3]}} transition={{duration:4.5+t.delay*.35,delay:t.delay*.45,repeat:Infinity,ease:'easeInOut'}}><div className={'toy-sprite '+t.type} role="img" aria-label={t.label}/></motion.div>)}
  <motion.div className="opening-decoration decor-gold" animate={reduced?{}:{rotate:[-12,12,-12],y:[0,-10,0]}} transition={{duration:5.5,repeat:Infinity}} aria-hidden="true"/><motion.div className="opening-decoration decor-pink" animate={reduced?{}:{rotate:[8,-8,8]}} transition={{duration:4,repeat:Infinity}} aria-hidden="true"/><div className="opening-decoration decor-box" aria-hidden="true"/></motion.div>
  <div className="good-vibes-stamp"><svg viewBox="0 0 100 100" aria-hidden="true"><defs><path id="stamp-circle" d="M50,50 m-34,0 a34,34 0 1,1 68,0 a34,34 0 1,1 -68,0"/></defs><text><textPath href="#stamp-circle" startOffset="0%">GOOD VIBES ONLY ✦ GOOD VIBES ONLY ✦ </textPath></text></svg><Heart size={31} strokeWidth={2.5}/></div>
  <div className="toy-label"><Sparkles size={16}/> Meet your new happy friends.</div>
 </div><div className="opening-scroll"><a href="#brand"><span>01</span><span className="scroll-line"/><ArrowDown size={16}/> Scroll for a little joy</a><span className="opening-endnote">Toys · gifts · happy moments</span></div>
 </section>
}

const ribbon=['Little surprises','Big smiles','Cute companions','Thoughtful gifts'];
export function OpeningBrand(){
 return <><div className="opening-marquee-bridge" aria-hidden="true"><div className="opening-marquee"><div className="opening-marquee-track">{[0,1,2].map(i=><div key={i}>{ribbon.map(w=><span key={w}>{w}<span className="ribbon-symbol">✿</span></span>)}</div>)}</div></div></div><section className="opening-brand" id="brand"><div className="brand-side-note"><span>01 / OUR FEELING</span><span>HAPPINESS IS A GIFT.</span></div><div className="brand-central"><div className="brand-mini"><Sparkles size={16}/> A LITTLE WORLD OF HAPPINESS</div><h2 className="brand-statement"><span>Small moments.</span><span>Sweet <em>surprises.</em></span><span>Big <mark>smiles.</mark></span></h2><div className="brand-copy"><span className="brand-icon"><Heart size={24}/></span><p>Find a little something that says a lot. UNIKO brings the joy of discovering something special to every ordinary day.</p><a href="#collections" className="brand-link">Meet our collections <ArrowUpRight size={18}/></a></div></div><div className="brand-doodle brand-heart" aria-hidden="true"/><div className="brand-doodle brand-star" aria-hidden="true"/></section></>
}
