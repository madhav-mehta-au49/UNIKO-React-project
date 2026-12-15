import {useLayoutEffect, type RefObject} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);
export function useSiteMotion(root:RefObject<HTMLDivElement|null>){
 useLayoutEffect(()=>{
  const el=root.current;if(!el)return;
  const mm=gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
    const ctx=gsap.context(()=>{
      let firstVisit=true;try{firstVisit=!sessionStorage.getItem('uniko-opening')}catch{}
      const opening=gsap.timeline({delay:firstVisit?1.45:0,defaults:{ease:'power3.out'}});
      opening.from('.opening-kicker',{opacity:0,y:18,duration:.5}).from('.headline-line > span',{yPercent:110,duration:.9,stagger:.12},'-=.2').from('.opening-doodle',{scaleX:0,transformOrigin:'left',duration:.5},'-=.4').from('.opening-copy > p,.opening-actions,.opening-proof',{y:20,opacity:0,stagger:.10,duration:.65},'-=.45').from('.theatre-backdrop',{clipPath:'inset(100% 0 0 0 round 45%)',duration:1.1},0).from('.opening-stage',{opacity:0,scale:.87,duration:1.12,ease:'back.out(1.12)'},.2).from('.good-vibes-stamp,.toy-label',{opacity:0,scale:.75,duration:.7,stagger:.12},.85);
      gsap.from('.brand-statement > span',{opacity:0,y:48,stagger:.14,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'.opening-brand',start:'top 72%',once:true}});
      gsap.from('.brand-copy',{opacity:0,y:22,duration:.8,scrollTrigger:{trigger:'.brand-copy',start:'top 90%',once:true}});
      gsap.utils.toArray<HTMLElement>('.showroom-photo').forEach((node,i)=>gsap.from(node,{opacity:0,y:33,clipPath:'inset(9% 0 0 0 round 25px)',duration:.85,delay:(i%3)*.06,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 88%',once:true}}));
      gsap.utils.toArray<HTMLElement>('.showcase-tile').forEach((node,i)=>gsap.from(node,{y:46,opacity:0,duration:.75,delay:(i%2)*.08,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 90%',once:true}}));
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(node=>gsap.from(node,{y:42,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 88%',once:true}}));
      gsap.to('.hero-orbit',{rotate:24,y:-32,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      gsap.to('.hero-art',{y:45,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    },el);return()=>ctx.revert();
  });
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{
    const lenis=new Lenis({duration:1.15,anchors:true,smoothWheel:true});
    const update=()=>ScrollTrigger.update(); const tick=(time:number)=>lenis.raf(time*1000);
    lenis.on('scroll',update);gsap.ticker.add(tick);
    return()=>{gsap.ticker.remove(tick);lenis.destroy()};
  });
  mm.add('(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)',()=>{
    const list=el.querySelector<HTMLElement>('.crew-track');const section=el.querySelector<HTMLElement>('.crew-showcase');const rail=el.querySelector<HTMLElement>('.crew-rail');const progress=el.querySelector<HTMLElement>('.crew-progress i');
    const distance=()=>Math.max(0,(list?.scrollWidth??0)-(rail?.clientWidth??0));
    const animation=list&&section&&rail&&distance()>0?gsap.to(list,{x:()=>-distance(),ease:'none',scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+distance(),scrub:.75,pin:true,invalidateOnRefresh:true,onUpdate:self=>{if(progress)progress.style.transform='scaleX('+Math.max(.04,self.progress)+')'}}}):undefined;
    return()=>{animation?.scrollTrigger?.kill();animation?.kill();if(progress)progress.style.transform='scaleX(.04)'};
  });
  return()=>mm.revert();
 },[root]);
}
