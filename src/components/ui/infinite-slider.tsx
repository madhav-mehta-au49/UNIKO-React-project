import type {CSSProperties,ReactNode} from 'react';

/** Repeating vertical slider; the second group is only a visual loop. */
export function InfiniteSlider({children,speed=34,reverse=false,secondary=false,className=''}:{children:ReactNode;speed?:number;reverse?:boolean;secondary?:boolean;className?:string}){
 return <div className={'vertical-review-slider '+className} aria-hidden={secondary||undefined} style={{'--slider-duration':speed+'s','--slider-direction':reverse?'reverse':'normal'} as CSSProperties}><div className="vertical-review-track"><div className="vertical-review-group">{children}</div><div className="vertical-review-group" aria-hidden="true">{children}</div></div></div>
}
