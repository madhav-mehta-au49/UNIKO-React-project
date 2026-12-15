import {useEffect,useRef,useState} from 'react';
import {ArrowLeft,ArrowRight,X} from 'lucide-react';
import {asset} from './data';
import {useSiteMotion} from './motion';
import {OpeningLoader,OpeningNav,OpeningHero,OpeningBrand} from './Opening';
import {CollectionsShowcase,FeaturedShowcase} from './Collections';
import {StoreTeaser} from './StoreTeaser';
import {ClawExperience,GiftFinder} from './Experience';
import {ShowroomGallery,CustomerLove,StoreVisit,HappyFooter,FloatingWhatsApp,showroomPhotos} from './Closing';
type GalleryModal={image:string;title:string;description:string;galleryIndex?:number};
export default function App(){const root=useRef<HTMLDivElement>(null);useSiteMotion(root);const [modal,setModal]=useState<GalleryModal|null>(null);const dialog=useRef<HTMLDialogElement>(null);const openPhoto=(index:number)=>{const i=(index+showroomPhotos.length)%showroomPhotos.length;const p=showroomPhotos[i];setModal({image:asset(p.file),title:p.title,description:p.description,galleryIndex:i})};const nextPhoto=(delta:number)=>{if(modal?.galleryIndex!==undefined)openPhoto(modal.galleryIndex+delta)};useEffect(()=>{const d=dialog.current;if(modal&&d&&!d.open)d.showModal();else if(!modal&&d?.open)d.close()},[modal]);return <div ref={root} className="site"><OpeningLoader/><a className="skip-to-content" href="#main-content">Skip to main content</a><OpeningNav/><main id="main-content" tabIndex={-1}><OpeningHero/><OpeningBrand/>
<CollectionsShowcase onOpen={setModal}/>
<StoreTeaser/>
<FeaturedShowcase/>
<ClawExperience/><GiftFinder/>
<ShowroomGallery onOpen={openPhoto}/><CustomerLove/><StoreVisit/></main><HappyFooter/><FloatingWhatsApp/>
<dialog ref={dialog} aria-labelledby="detail-dialog-title" aria-describedby="detail-dialog-description" className={modal?.galleryIndex!==undefined?'showroom-lightbox':''} onClose={()=>setModal(null)} onClick={e=>{if(e.target===dialog.current)setModal(null)}} onKeyDown={e=>{if(modal?.galleryIndex!==undefined&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();nextPhoto(e.key==='ArrowLeft'?-1:1)}}}><button className="dialog-close" aria-label="Close details" onClick={()=>setModal(null)}><X/></button>{modal&&<><img src={modal.image} alt={modal.title}/><h3 id="detail-dialog-title">{modal.title}</h3><p id="detail-dialog-description">{modal.description}</p>{modal.galleryIndex!==undefined&&<div className="showroom-lightbox-controls"><button aria-label="Previous showroom photo" onClick={()=>nextPhoto(-1)}><ArrowLeft size={20}/></button><span aria-live="polite">{modal.galleryIndex+1} / {showroomPhotos.length}</span><button aria-label="Next showroom photo" onClick={()=>nextPhoto(1)}><ArrowRight size={20}/></button></div>}</>}</dialog></div>}
