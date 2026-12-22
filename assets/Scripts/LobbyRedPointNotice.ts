// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LobbyRedPointNotice.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Node, UITransform, Sprite, UIOpacity, tween, Vec3, Tween } from 'cc';
import { getNodeChildCount } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';

const t = cclegacy;
const n = Node;
const o = UITransform;
const i = Sprite;
const a = UIOpacity;
const l = tween;
const r = Vec3;
const d = Tween;
const s = getNodeChildCount;
const u = ResourceLoadCache;

var c = "Pulse";
var p = new WeakSet;

function y(e,t){var n;if(!p.has(e)){p.add(e);var o=null!=(n=t.getComponent(a))?n:t.addComponent(a);t.setScale(1,1,1),o.opacity=175,l(t).repeatForever(l(t).call((function(){return t.setScale(1,1,1)})).to(.78,{scale:new r(2.05,2.05,1)},{easing:"quadOut"}).delay(.32)).start(),l(o).repeatForever(l(o).call((function(){o.opacity=175})).to(.78,{opacity:0},{easing:"quadOut"}).delay(.32)).start()}}

export function hideLobbyRedPointNotice(e,t){if(null==e||!e.isValid||"string"!=typeof t||t.length<=0)return;var n=e.getChildByName(t);if(null==n||!n.isValid)return;(function(e){p.delete(e);var t=e.getChildByName(""+e.name+c);if(null==t||!t.isValid)return;d.stopAllByTarget(t);var n=t.getComponent(a);n&&(d.stopAllByTarget(n),n.opacity=0);t.setScale(1,1,1)})(n),n.active=!1}

export function showLobbyRedPointNotice(e,t){var a,l,r,d,p=e.getChildByName(t.nodeName);null!=(a=p)&&a.isValid||((p=new n(t.nodeName)).layer=e.layer,e.addChild(p));p.layer=e.layer;var m=null!=(l=p.getComponent(o))?l:p.addComponent(o);m.setContentSize(t.size,t.size),m.setAnchorPoint(.5,.5),function(e,t,n){var i,a,l,r,d;if("number"==typeof n.x&&"number"==typeof n.y)return void t.setPosition(n.x,n.y,1);var s=e.getComponent(o),u=null!=(i=null==s?void 0:s.width)?i:100,c=null!=(a=null==s?void 0:s.height)?a:100,p=null!=(l=null==s?void 0:s.anchorX)?l:.5,y=null!=(r=null==s?void 0:s.anchorY)?r:.5,m=null!=(d=n.edgeInset)?d:8;t.setPosition(u*(1-p)-m,c*(1-y)-m,1)}(e,p,t),p.setSiblingIndex(Math.max(0,s(e)-1)),p.setScale(1,1,1),p.active=!0;var v=null!=(r=p.getComponent(i))?r:p.addComponent(i);v.sizeMode=i.SizeMode.CUSTOM;var C=function(e,t){var i,a,l=""+e.name+c,r=e.getChildByName(l);null!=(i=r)&&i.isValid||((r=new n(l)).layer=e.layer,e.addChild(r));r.layer=e.layer,r.setPosition(0,0,1);var d=null!=(a=r.getComponent(o))?a:r.addComponent(o);return d.setContentSize(t,t),d.setAnchorPoint(.5,.5),r.active=!0,r}(p,t.size),g=null!=(d=C.getComponent(i))?d:C.addComponent(i);g.sizeMode=i.SizeMode.CUSTOM,v.spriteFrame?g.spriteFrame=v.spriteFrame:u.loadSpriteFrame(t.spritePath,(function(e,n){var o;!e&&n&&null!=(o=p)&&o.isValid&&C.isValid?(v.spriteFrame=n,g.spriteFrame=n):console.warn("["+t.warningContext+"] Failed to load red point.",e)}));return y(p,C),p}
