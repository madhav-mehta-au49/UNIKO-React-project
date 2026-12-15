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
      gsap.from('.hero-copy > *',{y:34,opacity:0,stagger:.12,duration:.85,ease:'power3.out'});
      gsap.from('.hero-art',{scale:.9,opacity:0,duration:1.1,ease:'back.out(1.2)'});
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(node=>gsap.from(node,{y:42,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 88%',once:true}}));
      gsap.to('.hero-orbit',{rotate:24,y:-45,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
      gsap.to('.hero-art',{y:90,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    },el);return()=>ctx.revert();
  });
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)',()=>{
    const lenis=new Lenis({duration:1.15,anchors:true,smoothWheel:true});
    const update=()=>ScrollTrigger.update(); const tick=(time:number)=>lenis.raf(time*1000);
    lenis.on('scroll',update);gsap.ticker.add(tick);
    const list=el.querySelector<HTMLElement>('.favorites-track');const section=el.querySelector<HTMLElement>('.favorites');
    const animation=list&&section?gsap.to(list,{x:()=>-(list.scrollWidth-section.clientWidth+120),ease:'none',scrollTrigger:{trigger:section,start:'top top',end:()=>'+='+Math.max(250,list.scrollWidth-section.clientWidth+120),scrub:.8,pin:true,invalidateOnRefresh:true}}):undefined;
    return()=>{animation?.scrollTrigger?.kill();animation?.kill();gsap.ticker.remove(tick);lenis.destroy()};
  });
  return()=>mm.revert();
 },[root]);
}
