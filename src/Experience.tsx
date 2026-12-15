import {useRef,useEffect,useState} from 'react';
import {motion,AnimatePresence,useReducedMotion} from 'motion/react';
import {ArrowLeft,ArrowRight,ArrowUpRight,Gift,Heart,RotateCcw,Sparkles,Star,Gamepad2,MapPin} from 'lucide-react';
import {asset,pets} from './data';
import {clampClaw,selectPrize,targetPositions} from './game';
import './experience.css';

const spriteOffsets:Record<string,[number,number]>={bunny:[0,0],duck:[1024,0],elephant:[0,1024],dino:[1024,1024]};
function Plush({type,size=136}:{type:string;size?:number}){
 const [x,y]=spriteOffsets[type]??[0,0];
 return <svg x={-size/2} y={-size/2} width={size} height={size} viewBox={x+' '+y+' 1024 1024'} preserveAspectRatio="xMidYMid meet" overflow="hidden" aria-hidden="true"><image href={asset('toys.webp')} width="2048" height="2048"/></svg>
}
type GameStage='idle'|'descend'|'close'|'lift'|'deliver'|'drop';
const aimX=(x:number)=>425+x*5.5;
const lowerY=615,upperY=365;
export function ClawExperience(){
 const reduced=useReducedMotion();
 const [aim,setAim]=useState(50),[stage,setStage]=useState<GameStage>('idle'),[caught,setCaught]=useState<number[]>([]),[active,setActive]=useState<number|null>(null),[last,setLast]=useState<number|null>(null),[attempts,setAttempts]=useState(0),[message,setMessage]=useState('Move the claw over a little friend, then press grab.'),[celebrate,setCelebrate]=useState(false);
 const timers=useRef<ReturnType<typeof setTimeout>[]>([]);
 const busy=stage!=='idle';const complete=caught.length===pets.length;
 useEffect(()=>()=>timers.current.forEach(clearTimeout),[]);
 const later=(fn:()=>void,ms:number)=>{timers.current.push(setTimeout(fn,reduced?Math.min(ms,75):ms))};
 function move(delta:number){if(!busy&&!complete)setAim(v=>clampClaw(v+delta))}
 function reset(){if(busy)return;timers.current.forEach(clearTimeout);timers.current=[];setCaught([]);setAttempts(0);setAim(50);setActive(null);setLast(null);setCelebrate(false);setMessage('New round! Choose a little friend.')}
 function grab(){
  if(busy||complete)return;
  const target=selectPrize(aim,caught);
  setAttempts(n=>n+1);setActive(target);setLast(null);setStage('descend');setMessage('The claw is reaching down…');
  if(target!==null)setAim(targetPositions[target]);
  later(()=>{setStage('close');setMessage(target===null?'The claw is closing…':'A little friend is in reach!');later(()=>{
    setStage('lift');later(()=>{
      if(target===null){setStage('idle');setMessage('Almost! Move above a toy and try again.');setActive(null);return}
      setStage('deliver');setMessage('Delivering your new friend…');later(()=>{setStage('drop');later(()=>{setCaught(prev=>[...prev,target]);setLast(target);setActive(null);setStage('idle');setAim(50);setCelebrate(true);setMessage(caught.length===pets.length-1?'You collected the entire little crew!':'You caught '+pets[target].name+'! Choose another friend.');later(()=>setCelebrate(false),1300)},440)},630)
    },690)
  },270)},700)
 }
 const clawX=stage==='deliver'||stage==='drop'?455:aimX(aim);
 const clawY=stage==='descend'||stage==='close'?lowerY:upperY;
 const closed=['close','lift','deliver'].includes(stage);
 const holding=active!==null&&['lift','deliver','drop'].includes(stage);
 const duration=reduced?0:.55;
 const renderControls=(id:string, kind:string)=><div className={'arcade-play-controls '+kind}><label htmlFor={id} className="arcade-aim-label">Position your claw <span>{aim}%</span></label><input id={id} type="range" min={12} max={88} value={aim} disabled={busy||complete} onChange={e=>setAim(Number(e.currentTarget.value))}/><div className="arcade-controls"><button aria-label="Move claw left" disabled={busy||complete} onClick={()=>move(-12)}><ArrowLeft size={24}/></button><button className="arcade-grab" disabled={busy||complete} onClick={grab}>{busy?'WORKING…':complete?'ALL CAUGHT!':'GRAB A FRIEND'} <Sparkles size={21}/></button><button aria-label="Move claw right" disabled={busy||complete} onClick={()=>move(12)}><ArrowRight size={24}/></button></div><p className="arcade-message" aria-live="polite">{message}</p><button className="arcade-reset" onClick={reset} disabled={busy}><RotateCcw size={15}/> Play again / reset</button></div>;
 return <section id="experience" className="arcade-experience" aria-labelledby="claw-title">
 <div className="arcade-copy reveal"><span className="experience-kicker"><Gamepad2 size={18}/> 04 / THE UNIKO PLAYROOM</span><h2 id="claw-title">Good things<br/>are worth <em>grabbing.</em></h2><p>A little arcade magic, right here. Choose your plush friend, line up the claw and see if you can collect all four.</p><div className="arcade-instructions"><span><b>01</b> Move the claw</span><span><b>02</b> Line up your toy</span><span><b>03</b> Press grab</span></div>
 <div className="arcade-panel"><div className="arcade-score"><div><small>FRIENDS COLLECTED</small><strong>{caught.length}<span> / {pets.length}</span></strong></div><div><small>ATTEMPTS</small><strong>{attempts}</strong></div><span className="arcade-free">FREE PLAY</span></div><div className="arcade-collection" aria-label="Your virtual collection">{pets.map((pet,i)=><div key={pet.type} className={caught.includes(i)?'collected':''} title={pet.name}>{caught.includes(i)?<svg viewBox="-68 -68 136 136" role="img" aria-label={pet.name+' collected'}><Plush type={pet.type}/></svg>:<Heart size={22}/>}</div>)}</div>{renderControls("claw-aim","arcade-desktop-controls")}</div><div className="arcade-bottom"><a href="#visit">Try the real claw machine at UNIKO <ArrowUpRight size={18}/></a><small>Just for fun. No purchases, money or real prizes.</small></div></div>
 <div className="arcade-stage reveal"><div className="arcade-halo"/><div className="arcade-stage-note"><span>THE HAPPY ARCADE</span><span>UNIKO · 01</span></div><svg viewBox="345 30 710 1325" className="arcade-cabinet" role="img" aria-label="Interactive pastel claw machine with toy characters">
 <defs><clipPath id="arcade-chamber"><rect x="410" y="326" width="580" height="440" rx="12"/></clipPath><linearGradient id="arcade-metal" x1="0" x2="1"><stop stopColor="#8e9ca3"/><stop offset=".5" stopColor="#fff"/><stop offset="1" stopColor="#7a8c94"/></linearGradient></defs>
 <image href={asset('machine.webp')} width="1400" height="1400"/>
 <text x="700" y="205" textAnchor="middle" fontSize="48" fontWeight="800" fill="#14675b">uniko ✿</text>
 <g clipPath="url(#arcade-chamber)"><rect x="412" y="327" width="576" height="438" fill="#fff9ea" opacity=".10"/><rect x="435" y="345" width="530" height="8" rx="4" fill="#92a9aa"/>
 {pets.map((pet,i)=><motion.g key={pet.type} initial={false} animate={{x:aimX(targetPositions[i]),y:696,opacity:caught.includes(i)||(holding&&active===i)?0:1}} transition={{duration:.2}}><Plush type={pet.type} size={145}/></motion.g>)}
 <motion.line initial={false} animate={{x1:clawX,x2:clawX,y2:clawY-10}} y1={352} stroke="#556b73" strokeWidth={7} strokeLinecap="round" transition={{duration,type:'tween'}}/>
 <motion.g initial={false} animate={{x:clawX,y:clawY}} transition={{duration,type:'tween',ease:'easeInOut'}}><rect x="-21" y="-12" width="42" height="32" rx="10" fill="url(#arcade-metal)" stroke="#6a7c82" strokeWidth="4"/><motion.path animate={{d:closed?'M -14 12 Q -37 29 -28 49 L -6 62':'M -14 12 Q -56 30 -53 54 L -29 66'}} fill="none" stroke="url(#arcade-metal)" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"/><motion.path animate={{d:closed?'M 14 12 Q 37 29 28 49 L 6 62':'M 14 12 Q 56 30 53 54 L 29 66'}} fill="none" stroke="url(#arcade-metal)" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"/></motion.g>
 {holding&&active!==null&&<motion.g initial={{x:aimX(targetPositions[active]),y:696,opacity:1}} animate={{x:clawX,y:stage==='drop'?790:clawY+80,opacity:stage==='drop'?0:1}} transition={{duration,type:'tween',ease:'easeInOut'}}><Plush type={pets[active].type} size={140}/></motion.g>}
 <path d="M 421 350 L 421 730" stroke="#ffffff99" strokeWidth="10" strokeLinecap="round"/>
 </g>
 {last!==null&&<motion.g initial={{opacity:0,scale:.4}} animate={{opacity:1,scale:1}} style={{x:700,y:1180}}><Plush type={pets[last].type} size={145}/></motion.g>}
 </svg><div className="arcade-status-label"><span className={busy?'busy-light':'idle-light'}/> {complete?'ALL FRIENDS COLLECTED':busy?'CLAW IN MOTION':'READY TO PLAY'}</div>{renderControls("claw-aim-mobile","arcade-mobile-controls")}
 <AnimatePresence>{celebrate&&!reduced&&Array.from({length:26},(_,i)=><motion.i key={i} className="arcade-confetti" style={{background:['#ed724e','#f9da73','#b9ddf9','#14675b'][i%4]}} initial={{x:0,y:0,opacity:1}} animate={{x:Math.cos(i*2.4)*210,y:Math.sin(i*2.4)*220+50,rotate:i*38,opacity:0}} exit={{opacity:0}} transition={{duration:1.2}}/>)}</AnimatePresence></div>
 </section>
}
const giftIdeas=[{name:'Birthday',icon:Gift,title:'Make their day brighter.',text:'For the little wishes and big birthday smiles.',ideas:['An adorable plush companion','A cute mug or bottle','A little collectible surprise'],image:'occasion.webp',tone:'#f9da73'},{name:'Anniversary',icon:Heart,title:'Say it with a little love.',text:'A thoughtful something for the person who makes your days special.',ideas:['A cuddly teddy','A beautiful keepsake','A sweet gift box'],image:'gifts.webp',tone:'#fbc8ac'},{name:'Friendship',icon:Star,title:'For your favorite people.',text:'Celebrate the friends who turn ordinary moments into memories.',ideas:['Matching bag charms','Cute stationery','A plush keychain'],image:'accessories.webp',tone:'#dcd2fa'},{name:'Just because',icon:Sparkles,title:'No occasion needed.',text:'Sometimes the best surprises are simply unexpected.',ideas:['A little plush friend','Creative stationery','Everyday drinkware'],image:'stationery.webp',tone:'#b9ddf9'}];
export function GiftFinder(){
 const [selected,setSelected]=useState(0);const reduced=useReducedMotion();const idea=giftIdeas[selected];
 return <section className="gift-finder" id="gifts" aria-labelledby="gift-finder-title"><div className="gift-finder-top reveal"><div><span className="experience-kicker"><Gift size={17}/> 05 / THE ART OF GIVING</span><h2 id="gift-finder-title">Make their day<br/><em>magical.</em></h2></div><p>Big occasions, little moments or simply because. Pick a reason to smile and find a little inspiration.</p></div><div className="gift-finder-tabs" role="tablist" aria-label="Gift occasion">{giftIdeas.map((i,n)=>{const Icon=i.icon;return <button key={i.name} role="tab" id={'gift-tab-'+n} aria-controls="gift-finder-panel" aria-selected={selected===n} tabIndex={selected===n?0:-1} className={selected===n?'selected':''} onClick={()=>setSelected(n)} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const next=(n+(e.key==='ArrowRight'?1:-1)+giftIdeas.length)%giftIdeas.length;setSelected(next);document.getElementById('gift-tab-'+next)?.focus()}}}><Icon size={19}/>{i.name}{selected===n&&<ArrowUpRight size={17}/>}</button>})}</div>
 <div className="gift-finder-panel" id="gift-finder-panel" role="tabpanel" aria-labelledby={'gift-tab-'+selected}><AnimatePresence mode="wait"><motion.div key={idea.name} className="gift-finder-card" style={{'--gift-tone':idea.tone} as React.CSSProperties} initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} exit={reduced?{opacity:1}:{opacity:0,y:-12}} transition={{duration:reduced?0:.28}}><div className="gift-finder-art"><div className="gift-art-halo"/><motion.img src={asset(idea.image)} alt={'Illustrative gifts for '+idea.name.toLowerCase()} loading="lazy" decoding="async" initial={reduced?false:{scale:.92,rotate:-3}} animate={{scale:1,rotate:0}} transition={{type:'spring',stiffness:120,damping:19}}/><span className="gift-art-badge">LITTLE<br/>THINGS.<br/>BIG JOY. ✿</span></div><div className="gift-finder-copy"><span className="gift-choice-label">GIFT INSPIRATION / 0{selected+1}</span><h3>{idea.title}</h3><p>{idea.text}</p><div className="gift-idea-list">{idea.ideas.map(t=><div key={t}><Star size={16}/>{t}</div>)}</div><a className="gift-finder-cta" href="#visit">Find a surprise in store <ArrowUpRight size={20}/></a><small>Illustrative ideas. Actual products may vary.</small></div></motion.div></AnimatePresence></div></section>
}
