import type {ReactNode} from 'react';
export function Avatar({children}:{children:ReactNode}){return <span className="review-avatar" aria-hidden="true">{children}</span>}
export function AvatarFallback({children}:{children:ReactNode}){return <span>{children}</span>}
