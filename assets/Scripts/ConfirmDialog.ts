// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ConfirmDialog.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, view, UITransform, Node, BlockInputEvents, Graphics, Color, Button, Vec3, Sprite, Label } from 'cc';
import { AudioManager } from './AudioManager';
import { GlobalFontManager } from './GlobalFontManager';
import { ResourceLoadCache } from './ResourceLoadCache';

const n = cclegacy;
const t = view;
const o = UITransform;
const i = Node;
const a = BlockInputEvents;
const l = Graphics;
const r = Color;
const d = Button;
const u = Vec3;
const C = Sprite;
const s = Label;
const p = AudioManager;
const c = GlobalFontManager;
const m = ResourceLoadCache;

var f = "ConfirmDialogRoot";
var g = "textures/ui/popups/wheel_slot/spriteFrame";
var v = 600;
var h = 260;

function y(e,n,t,a,l,u,p){var f=new i(n);f.layer=e.layer,f.addComponent(o).setContentSize(179,75);var g=f.addComponent(C);g.sizeMode=C.SizeMode.CUSTOM;var v=f.addComponent(d);v.transition=d.Transition.SCALE,v.zoomScale=.94,f.on(d.EventType.CLICK,p),e.addChild(f),f.setPosition(a,l,0),m.loadSpriteFrame(u,(function(e,n){!e&&n&&g.isValid&&(g.spriteFrame=n)}));var h=new i("Label");h.layer=e.layer,h.addComponent(o).setContentSize(161,65);var y=h.addComponent(s);return y.string=t,y.fontSize=30,y.lineHeight=36,y.color=r.WHITE,y.horizontalAlign=s.HorizontalAlign.CENTER,y.verticalAlign=s.VerticalAlign.CENTER,y.enableWrapText=!1,y.overflow=s.Overflow.SHRINK,y.enableOutline=!0,y.outlineColor=r.BLACK,y.outlineWidth=3,c.applyToLabel(y),f.addChild(h),f}
function T(e){e.propagationStopped=!0}

export function openConfirmDialog(e,n){var S,E,z;if(null==e||!e.isValid)return null==n.onCancel||n.onCancel(),null;null==(S=e.getChildByName(f))||S.destroy();var b=function(e){var n,u,C,s=t.getVisibleSize(),p=null==(n=e.getComponent(o))?void 0:n.contentSize,c=Math.max(null!=(u=null==p?void 0:p.width)?u:0,s.width||720),m=Math.max(null!=(C=null==p?void 0:p.height)?C:0,s.height||1280),g=new i(f);g.layer=e.layer,g.addComponent(o).setContentSize(c,m),g.addComponent(a);var v=g.addComponent(l);return v.fillColor=new r(0,0,0,145),v.rect(-c/2,-m/2,c,m),v.fill(),g.on(i.EventType.TOUCH_END,(function(){var e,n=null==(e=g.getChildByName("ConfirmDialogPanel"))?void 0:e.getChildByName("CancelButton");null==n||n.emit(d.EventType.CLICK)})),g}(e),w=function(e){var n=new i("ConfirmDialogPanel");return n.layer=e.layer,n.addComponent(o).setContentSize(v,260),n.addComponent(a),n.on(i.EventType.TOUCH_START,T),n.on(i.EventType.TOUCH_END,T),e.addChild(n),n.setPosition(u.ZERO),n}(b);(function(e){var n=new i("PanelBg");n.layer=e.layer,n.addComponent(o).setContentSize(v,h);var t=n.addComponent(C);t.sizeMode=C.SizeMode.CUSTOM,t.type=C.Type.SLICED,e.addChild(n),n.setPosition(0,0,0),m.loadSpriteFrame(g,(function(e,n){!e&&n&&t.isValid&&(t.spriteFrame=function(e,n){var t=e.clone();return t.insetLeft=n,t.insetRight=n,t.insetTop=n,t.insetBottom=n,t}(n,10))}))})(w),function(e,n){var t=new i("MessageLabel");t.layer=e.layer,t.addComponent(o).setContentSize(544,70);var a=t.addComponent(s);a.string=n,a.fontSize=26,a.lineHeight=32,a.color=r.WHITE,a.horizontalAlign=s.HorizontalAlign.CENTER,a.verticalAlign=s.VerticalAlign.CENTER,a.enableWrapText=!1,a.overflow=s.Overflow.SHRINK,a.enableOutline=!0,a.outlineColor=r.BLACK,a.outlineWidth=2,c.applyToLabel(a),e.addChild(t),t.setPosition(0,46,1)}(w,n.message),y(w,"CancelButton",null!=(E=n.cancelText)?E:"取消",-95,-52,"textures/ui/popups/btn02/spriteFrame",(function(){return M(!1)})),y(w,"ConfirmButton",null!=(z=n.confirmText)?z:"确定",95,-52,"textures/ui/popups/btn01/spriteFrame",(function(){return M(!0)})),e.addChild(b),b.setSiblingIndex(Math.max(0,e.children.length-1));var A=!1;function M(e){A||(A=!0,p.playClickSfx(),b.isValid&&b.destroy(),e?n.onConfirm():null==n.onCancel||n.onCancel())}return b}
