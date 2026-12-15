# Database
No database in MVP. No user accounts, purchases, or personal data persistence. Typed static records:
Collection {id,title,description,image,tone}; Review {name,quote,rating,source}; Photo {id,src,alt}; Store {name,address,telephone,directions,listedClosingTime}.
Game state {position,busy,caught,status} in browser memory only; lost on reload by design. Content updates via data.ts/assets. Future CMS needs separate approval/schema/migration design; avoid introducing dependencies before scope review.
