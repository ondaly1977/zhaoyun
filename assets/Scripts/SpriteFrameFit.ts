// @ts-nocheck
// 逆向生成自 chunks:///_virtual/SpriteFrameFit.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Sprite, UITransform } from 'cc';

const i = cclegacy;
const t = Sprite;
const r = UITransform;

function n(e,i,n,a,o){e.spriteFrame=i,e.sizeMode=t.SizeMode.CUSTOM,e.trim=o;var c=e.node.getComponent(r);if(c){var p=null!=n?n:c.contentSize.width,h=null!=a?a:c.contentSize.height;if(!(p<=0||h<=0)){var l=o?i.rect.width||i.originalSize.width||p:i.originalSize.width||i.rect.width||p,S=o?i.rect.height||i.originalSize.height||h:i.originalSize.height||i.rect.height||h;if(!(l<=0||S<=0)){var s=Math.min(p/l,h/S);c.setContentSize(l*s,S*s)}}}}

export function applySpriteFrameAspectFit(e,i,t,r){n(e,i,t,r,!0)}

export function applySpriteFrameFullCanvas(e,i){e.spriteFrame=i,e.sizeMode=t.SizeMode.CUSTOM,e.trim=!1}

export function applySpriteFrameFullCanvasAspectFit(e,i,t,r){n(e,i,t,r,!1)}
