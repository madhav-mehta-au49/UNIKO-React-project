export const clampClaw=(x:number)=>Math.max(12,Math.min(88,x));
export const targetPositions=[14,38,62,86];
export function selectPrize(x:number,caught:number[]):number|null{
 const candidates=targetPositions.map((p,i)=>({i,d:Math.abs(p-x)})).filter(p=>!caught.includes(p.i)).sort((a,b)=>a.d-b.d);
 return candidates[0]&&candidates[0].d<=15?candidates[0].i:null;
}
