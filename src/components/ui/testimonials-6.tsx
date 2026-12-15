import {useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {ArrowUpRight,Heart,Pause,Play,Quote,Star} from 'lucide-react';
import {reviews,store} from '../../data';
import {InfiniteSlider} from './infinite-slider';
import {Avatar,AvatarFallback} from './avatar';
import './testimonials-6.css';

type Testimonial=typeof reviews[number];
const columns=[reviews,[reviews[1],reviews[2],reviews[0]],[reviews[2],reviews[0],reviews[1]]];
function TestimonialCard({testimonial}:{testimonial:Testimonial}){
 const initials=testimonial.name.split(' ').map(w=>w[0]).slice(0,2).join('');
 return <figure className="uniko-testimonial-card"><div className="review-card-meta"><span className="review-card-stars" aria-label="Five stars">{Array.from({length:5},(_,n)=><Star key={n} size={15} fill="currentColor"/>)}</span><Quote size={27} strokeWidth={1.6}/></div><blockquote>{testimonial.quote}</blockquote><figcaption><Avatar><AvatarFallback>{initials}</AvatarFallback></Avatar><div><cite>{testimonial.name}</cite><small>Google review excerpt</small></div></figcaption></figure>
}

export function TestimonialsSection(){
 const reduced=useReducedMotion();const [paused,setPaused]=useState(false);const staticMode=paused||!!reduced;
 return <section id="reviews" className="uniko-testimonials" aria-labelledby="review-title"><div className="testimonial-heading reveal"><span className="closing-kicker"><Heart size={17}/> 07 / LITTLE MOMENTS, KIND WORDS</span><h2 id="review-title">Loved by <em>little & big.</em></h2><p>A few kind words from people who've discovered their happy place at UNIKO.</p><div className="testimonial-rating"><div className="testimonial-rating-number">4.9<span>/5</span></div><div><span className="testimonial-rating-stars" aria-label="4.9 out of 5">{Array.from({length:5},(_,i)=><Star key={i} fill="currentColor" size={17}/>)}</span><strong>116 Google reviews*</strong></div><a href={store.mapsPlace} target="_blank" rel="noopener noreferrer">Find us on Google <ArrowUpRight size={16}/></a></div></div>
 {staticMode?<div className="testimonial-static-grid">{reviews.map(r=><TestimonialCard key={r.name} testimonial={r}/>)}</div>:<div className="testimonial-mask" aria-label="Customer reviews"><div className="testimonial-columns">{columns.map((column,i)=><InfiniteSlider key={i} speed={[30,42,35][i]} reverse={i===1} secondary={i>0} className={'testimonial-column column-'+i}>{column.map(t=><TestimonialCard key={t.name} testimonial={t}/>)}</InfiniteSlider>)}</div></div>}
 <div className="testimonial-bottom"><small>*Rating and review count from the supplied listing, not live data. Three supplied review excerpts are repeated in the animated presentation.</small>{!reduced&&<button type="button" className="testimonial-pause" onClick={()=>setPaused(p=>!p)} aria-pressed={paused}>{paused?<Play size={15}/>:<Pause size={15}/>} {paused?'Resume motion':'Pause & read all'}</button>}</div></section>
}
export default TestimonialsSection;
