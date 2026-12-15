import {useEffect,useRef,useState} from 'react';
import {motion,useReducedMotion} from 'motion/react';
import {Play,Pause,Sparkles,ArrowUpRight,VolumeX} from 'lucide-react';
import {asset} from './data';
import './world-film.css';

export function WorldFilm(){
 const video=useRef<HTMLVideoElement>(null);
 const panel=useRef<HTMLElement>(null);
 const optedOut=useRef(false);
 const [playing,setPlaying]=useState(false);
 const [progress,setProgress]=useState(0);
 const reduced=useReducedMotion();
 useEffect(()=>{
  const v=video.current,el=panel.current;if(!v||!el||reduced)return;
  const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting&&!optedOut.current){void v.play().catch(()=>{});}else if(!entry.isIntersecting){v.pause();}},{threshold:.35});
  observer.observe(el);return()=>{observer.disconnect();v.pause()};
 },[reduced]);
 const toggle=()=>{const v=video.current;if(!v)return;if(v.paused){optedOut.current=false;void v.play().catch(()=>{})}else{optedOut.current=true;v.pause()}};
 return <section className="world-film" aria-labelledby="world-film-heading" ref={panel}>
 <div className="world-film-heading reveal"><div><div className="world-film-kicker"><Sparkles size={16}/> WELCOME TO OUR WORLD <span>✦</span> UNIKO IN MOTION</div><h2 id="world-film-heading">Good things<br/>come in <em>cute.</em></h2></div><p>A little glimpse into the imaginative world of UNIKO, where every tiny detail is made to spark a smile.</p></div>
 <div className="world-film-window"><div className="film-window-label"><span><i/> THE UNIKO COLLECTION</span><span>01 / MOTION STORIES</span></div><div className="world-film-stage"><video ref={video} src={asset('hero.mp4')} poster={asset('hero-poster.webp')} muted loop playsInline preload="metadata" aria-label="Animated teddy and floating pastel plush toys" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onTimeUpdate={e=>{const v=e.currentTarget;if(Number.isFinite(v.duration)&&v.duration>0)setProgress(v.currentTime/v.duration)}}/><div className="world-film-caption"><span>IMAGINE A LITTLE MORE</span><strong>Happy<br/>looks<br/><em>like this.</em></strong><motion.button whileHover={reduced?{}:{scale:1.045}} whileTap={{scale:.96}} onClick={toggle} className="world-film-play" aria-label={playing?'Pause UNIKO film':'Play UNIKO film'}>{playing?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}{playing?'Pause film':'Play film'}</motion.button></div></div><div className="world-film-controls"><button onClick={toggle} aria-label={playing?'Pause film':'Play film'}>{playing?<Pause size={18}/>:<Play size={18}/>}</button><div className="film-timeline" aria-hidden="true"><i style={{transform:'scaleX('+progress+')'}}/></div><span><VolumeX size={16}/> MUTED FILM</span></div></div>
 <div className="world-film-foot"><span>Illustrative promotional animation</span><a href="#favorites">Meet the little crew <ArrowUpRight size={18}/></a></div></section>
}
