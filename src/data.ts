export const collections = [
 {id:'plush',title:'Plush & Soft Toys',description:'A little friend for every big feeling.',tone:'#d9ebc9'},
 {id:'collectibles',title:'Figures & Collectibles',description:'Tiny characters, endless imagination.',tone:'#dcd2fa'},
 {id:'drinkware',title:'Mugs & Drinkware',description:'A happy sip, every day.',tone:'#b9ddf9'},
 {id:'stationery',title:'Stationery',description:'Make the everyday a little extraordinary.',tone:'#f9da73'},
 {id:'accessories',title:'Accessories & Keychains',description:'Take your happy place everywhere.',tone:'#fbc8ac'},
 {id:'gifts',title:'Unique Gifts',description:'Little surprises with big meaning.',tone:'#f0e8cf'}
] as const;
export const pets=[{name:'Bunny',type:'bunny',tone:'#fbc8ac'},{name:'Duckling',type:'duck',tone:'#f9da73'},{name:'Elephant',type:'elephant',tone:'#b9ddf9'},{name:'Dino',type:'dino',tone:'#d9ebc9'}] as const;
export const reviews=[{name:'Chirag Gajjar',quote:'The staff is polite, patient, and genuinely helpful without being pushy.'},{name:'Princy Shah',quote:'Amazing place for shopping and claw machine of toys.'},{name:'Pratiksha Shah',quote:'Best place… with best and trending things.'}];
export const store={name:'UNIKO',address:'The Golden Empire, 12, Waghawadi Road, near Valentine Circle, Hill Drive, Bhavnagar, Gujarat 364001',telephone:'083202 94632',tel:'tel:+918320294632',whatsapp:'https://wa.me/918320294632?text=Hello%20UNIKO%21%20I%20would%20like%20to%20know%20more%20about%20your%20collection.',mapsPlace:'https://www.google.com/maps/place/UNIKO/@21.7554035,72.1414974,17z/data=!4m6!3m5!1s0x395f5b9846113077:0x8989a834fcf3bf25!8m2!3d21.7553779!4d72.1440861!16s%2Fg%2F11y_2fb9zq',directions:'https://www.google.com/maps/dir/?api=1&destination=21.7553779%2C72.1440861',closing:'11:30 PM'};
export const asset=(name:string)=>'/assets/'+name;
