// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePlayerUnitVisualView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3, Node, UITransform, Sprite, Tween, tween, isValid, UIOpacity } from 'cc';
import { getUnitBaseSpriteKey, getUnitLevel5SpriteKey } from './BattleUnitLevelVisuals';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { parseHuaguoshanPlayerUnitConfigId, getHuaguoshanPlayerUnitSpriteKey, getHuaguoshanPlayerUnitSpriteSize } from './HuaguoshanPlayerUnitScaling';

const t = cclegacy;
const i = Vec3;
const r = Node;
const o = UITransform;
const s = Sprite;
const n = Tween;
const a = tween;
const l = isValid;
const h = UIOpacity;
const u = getUnitBaseSpriteKey;
const c = getUnitLevel5SpriteKey;
const p = applySpriteFrameFullCanvas;
const g = parseHuaguoshanPlayerUnitConfigId;
const d = getHuaguoshanPlayerUnitSpriteKey;
const m = getHuaguoshanPlayerUnitSpriteSize;

var y = "PlayerUnitPivot";
var v = "PlayerUnitSprite";
var S = "PlayerUnitFullCanvasSprite";
var f = "PlayerUnitSleepZ";
var _ = "BowReadyArrow";
var P = 18;
var w = 65;
var F = 23;
var T = new i(.99,1.043,1);
var R = new i(1.015,.957,1);
var O = .07;
var B = "hgs_tangseng_1";
var A = "hgs_tangseng_2";
var C = {blade:{sourceWidth:26,sourceHeight:107},blade_lv5:{sourceWidth:40,sourceHeight:86},blade_lv6:{sourceWidth:40,sourceHeight:86},hgs_blade_form1:{sourceWidth:40,sourceHeight:100},hgs_blade_form2:{sourceWidth:40,sourceHeight:100},hgs_blade_form3:{sourceWidth:40,sourceHeight:100},spear:{sourceWidth:35,sourceHeight:122},spear_lv5:{sourceWidth:25,sourceHeight:86},spear_lv6:{sourceWidth:25,sourceHeight:86},hgs_spear_form1:{sourceWidth:40,sourceHeight:100},hgs_spear_form2:{sourceWidth:40,sourceHeight:100},hgs_spear_form3:{sourceWidth:40,sourceHeight:100},bow:{sourceWidth:63,sourceHeight:64},bow_lv5:{sourceWidth:88,sourceHeight:44},bow_lv6:{sourceWidth:88,sourceHeight:44},hgs_bow_form1:{sourceWidth:100,sourceHeight:40},hgs_bow_form2:{sourceWidth:100,sourceHeight:40},hgs_bow_form3:{sourceWidth:100,sourceHeight:40},hammer:{sourceWidth:61,sourceHeight:139},hammer_lv5:{sourceWidth:60,sourceHeight:100},hammer_lv6:{sourceWidth:60,sourceHeight:100},hgs_hammer_form1:{sourceWidth:60,sourceHeight:100},hgs_hammer_form2:{sourceWidth:60,sourceHeight:100},hgs_hammer_form3:{sourceWidth:60,sourceHeight:100},wu:{sourceWidth:80,sourceHeight:80},kong:{sourceWidth:80,sourceHeight:80},hgs_tangseng_1:{sourceWidth:76,sourceHeight:120},hgs_tangseng_2:{sourceWidth:68,sourceHeight:68}};
var W = {blade:{xRatio:0,yRatio:0},spear:{xRatio:0,yRatio:0},hammer:{xRatio:0,yRatio:0},bow:{xRatio:0,yRatio:0},blade_lv5:{xRatio:0,yRatio:0},spear_lv5:{xRatio:0,yRatio:0},bow_lv5:{xRatio:0,yRatio:0},hammer_lv5:{xRatio:0,yRatio:0},blade_lv6:{xRatio:0,yRatio:0},spear_lv6:{xRatio:0,yRatio:0},bow_lv6:{xRatio:0,yRatio:0},hammer_lv6:{xRatio:0,yRatio:0}};

export const PLAYER_UNIT_PIVOT_NODE = "PlayerUnitPivot";

export const PLAYER_UNIT_SPRITE_NODE = "PlayerUnitSprite";

export const PLAYER_UNIT_FULL_CANVAS_SPRITE_NODE = "PlayerUnitFullCanvasSprite";

export const PLAYER_UNIT_SLEEP_Z_NODE = "PlayerUnitSleepZ";

export const BOW_READY_ARROW_NODE = "BowReadyArrow";

export const BOW_ARROW_WIDTH = 18;

export const BOW_ARROW_HEIGHT = 65;

export const BOW_READY_ARROW_OFFSET_Y = 23;

export class BattlePlayerUnitVisualView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t,i,r,o,s,n,a,l,h) {
        this.sleepBreathOrigins=new WeakMap,this.ensureTransform=e,this.getPlayerSpriteFrame=t,this.getPlayerAnimationFrames=i,this.getBowArrowSpriteFrame=r,this.getSleepZSpriteFrame=o,this.ensurePlayerSpriteFrame=s,this.ensureBowArrowSpriteFrame=n,this.ensureSleepZSpriteFrame=a,this.getHeroComposeLevel=l,this.idleAngle=h
    }
    create(e) {
        var t=new r("PlayerUnitVisual"),n=this.getSpriteKey(e),a=this.getSpriteFrameWithBaseFallback(n),l=this.getVisualSize(n,a),h=l.width,u=l.height;
        this.ensureTransform(t,h,u),t.setPosition(new i(0,0,0)),t.getComponent(o).setAnchorPoint(.5,.5);
        var c=new r(y);
        this.ensureTransform(c,h,u),c.getComponent(o).setAnchorPoint(.5,.5);
        var p=this.getPivotOffset(n,h,u);
        c.setPosition(p),"hero_char"!==e.unitClass&&c.setRotationFromEuler(0,0,this.idleAngle),t.addChild(c);
        var g=new r(v),d=this.ensureTransform(g,h,u);
        if("hero_char"===e.unitClass?(d.setAnchorPoint(.5,.5),g.setPosition(new i(-p.x,-p.y,0))):(d.setAnchorPoint(.5,0),g.setPosition(new i(-p.x,-p.y-u/2,0))),c.addChild(g),a||(this.ensurePlayerSpriteFrame(n),a=this.getPlayerSpriteFrame(n)),a){
            if("hero_char"===e.unitClass){
                var m=this.getSpriteDisplayScale(n),S=this.createFullCanvasSpriteNode(a,h*m,u*m);
                S.setPosition(this.getSpriteDisplayOffset(n)),g.addChild(S),this.startSpriteFrameLoop(S.getComponent(s),n,e)
            }else{
                var f=g.addComponent(s);
                f.spriteFrame=a,f.sizeMode=s.SizeMode.CUSTOM,this.startSpriteFrameLoop(f,n,e)
            }"bow"===e.type&&g.addChild(this.createBowReadyArrow())
        }return t
    }
    getSpriteFrameWithBaseFallback(e) {
        var t=this.getPlayerSpriteFrame(e);
        if(t)return t;
        var i=u(e);
        return i!==e?(this.ensurePlayerSpriteFrame(e),this.getPlayerSpriteFrame(i)):null
    }
    getSpriteDisplayScale(e) {
        var t=this.normalizeType(e);
        return t===B?1.2:t===A?.6:1
    }
    getSpriteDisplayOffset(e) {
        var t=this.normalizeType(e);
        return t===B?new i(0,12,0):t===A?new i(0,-10,0):i.ZERO
    }
    getSpriteFrameSeconds(e,t) {
        return this.normalizeType(e)===A?.5:"hero_char"===t.unitClass?.42:.36
    }
    createFullCanvasSpriteNode(e,t,i) {
        var o=new r(S),n=this.ensureTransform(o,t,i);
        n.setAnchorPoint(.5,.5);
        var a=o.addComponent(s);
        return p(a,e),n.setContentSize(t,i),o
    }
    startSpriteFrameLoop(e,t,i) {
        var r,o=this.getPlayerAnimationFrames(t);
        if(e&&!(o.length<=1)){
            var s=0;
            e.spriteFrame=null!=(r=o[0])?r:e.spriteFrame;
            var l=this.getSpriteFrameSeconds(t,i);
            n.stopAllByTarget(e),a(e).repeatForever(a(e).delay(l).call((function(){
                var t,i;
                e.isValid&&e.node.isValid?(s=(s+1)%o.length,e.spriteFrame=null!=(t=null!=(i=o[s])?i:o[0])?t:e.spriteFrame):n.stopAllByTarget(e)
            }))).start()
        }
    }
    getSpriteKey(e) {
        var t,i,r,o=this.normalizeType(e.type),s=g(e.configId);
        return s?null!=(t=d(s.type,e.level))?t:o:e.level>=6&&this.isBaseSoldierType(o)?o+"_lv6":5===e.level&&this.isBaseSoldierType(o)?null!=(i=c(o))?i:o:"hero_char"===e.unitClass&&this.getHeroComposeLevel(e)>=5&&null!=(r=c(o))?r:o
    }
    applySleepVisual(e,t,a) {
        var l,h;
        if(void 0===a&&(a=!0),null!=e&&e.isValid)if(t){
            n.stopAllByTarget(e),e.setScale(i.ONE),a&&this.playBottomPinnedSleepBreath(e);
            var u=e.getComponent(o),c=null!=(l=null==u?void 0:u.contentSize.width)?l:46,g=null!=(h=null==u?void 0:u.contentSize.height)?h:46,d=this.getSleepZOriginPosition(c,g),m=e.getChildByName(f);
            m||(m=new r(f),this.ensureTransform(m,30,30).setAnchorPoint(.5,.5),e.addChild(m)),m.setPosition(d),m.setScale(i.ONE);
            var y=this.getSleepZSpriteFrame();
            if(y){
                var v,S=null!=(v=m.getComponent(s))?v:m.addComponent(s);
                p(S,y),S.sizeMode=s.SizeMode.CUSTOM
            }else this.ensureSleepZSpriteFrame();
            this.playSleepZDrift(m)
        }else this.removeSleepVisual(e)
    }
    playHeroCharActivation(e) {
        var t=this;
        if(null!=e&&e.isValid){
            this.removeSleepVisual(e),n.stopAllByTarget(e);
            var r=e.position.clone(),o=e.scale.clone(),s=e.eulerAngles.clone(),l=function(n){
                return{
                    position:t.getBottomPinnedWobblePosition(e,r,o,n),eulerAngles:new i(s.x,s.y,s.z+n)
                }
            },h=new i(r.x,r.y+14,r.z),u=new i(r.x,r.y+9,r.z);
            e.setPosition(r),e.setScale(o),e.setRotationFromEuler(s.x,s.y,s.z),a(e).to(O,l(-8),{
                easing:"sineOut"
            }).to(O,l(8),{
                easing:"sineInOut"
            }).to(O,l(-4),{
                easing:"sineInOut"
            }).to(O,l(4),{
                easing:"sineInOut"
            }).to(.06,{
                position:r,eulerAngles:s
            },{
                easing:"quadOut"
            }).to(.09,{
                position:h
            },{
                easing:"quadOut"
            }).to(.1,{
                position:r
            },{
                easing:"quadIn"
            }).to(.09,{
                position:u
            },{
                easing:"quadOut"
            }).to(.1,{
                position:r,scale:o,eulerAngles:s
            },{
                easing:"quadIn"
            }).call((function(){
                e.isValid&&(e.setPosition(r),e.setScale(o),e.setRotationFromEuler(s.x,s.y,s.z))
            })).start()
        }
    }
    removeSleepVisual(e) {
        if(null!=e&&e.isValid){
            var t=e.getChildByName(f),r=this.sleepBreathOrigins.get(e);
            if((r||t)&&(n.stopAllByTarget(e),r?(e.setPosition(r.position),e.setScale(r.scale),this.sleepBreathOrigins.delete(e)):e.setScale(i.ONE),l(t,!0))){
                n.stopAllByTarget(t);
                var o=t.getComponent(h);
                o&&(n.stopAllByTarget(o),o.opacity=255),this.sleepBreathOrigins.delete(t),t.destroy()
            }
        }
    }
    createBowReadyArrow() {
        var e=new r(_);
        this.ensureTransform(e,P,w),e.setPosition(new i(0,F,0));
        var t=this.getBowArrowSpriteFrame();
        if(t){
            var o=e.addComponent(s);
            o.spriteFrame=t,o.sizeMode=s.SizeMode.CUSTOM
        }else this.ensureBowArrowSpriteFrame();
        return e
    }
    playBottomPinnedSleepBreath(e,t) {
        var r,o;
        void 0===t&&(t=0),n.stopAllByTarget(e);
        var s=this.sleepBreathOrigins.get(e),l=null!=(r=null==s?void 0:s.scale.clone())?r:e.scale.clone(),h=null!=(o=null==s?void 0:s.position.clone())?o:e.position.clone();
        this.sleepBreathOrigins.set(e,{
            position:h.clone(),scale:l.clone()
        }),e.setPosition(h),e.setScale(l);
        var u=new i(l.x*T.x,l.y*T.y,l.z*T.z),c=new i(l.x*R.x,l.y*R.y,l.z*R.z);
        a(e).delay(t).repeatForever(a(e).to(1.4,{
            position:this.getBottomPinnedPosition(e,h,l,u),scale:u
        },{
            easing:"sineInOut"
        }).to(1.4,{
            position:this.getBottomPinnedPosition(e,h,l,c),scale:c
        },{
            easing:"sineInOut"
        }).to(1.4,{
            position:h,scale:l
        },{
            easing:"sineInOut"
        })).start()
    }
    playSleepZDrift(e) {
        var t;
        n.stopAllByTarget(e);
        var r=null!=(t=e.getComponent(h))?t:e.addComponent(h);
        n.stopAllByTarget(r);
        var o=e.position.clone(),s=new i(o.x+12,o.y+18,o.z);
        e.setPosition(o),e.setScale(i.ONE),r.opacity=230,a(e).repeatForever(a(e).to(1.75,{
            position:s,scale:new i(1.12,1.12,1)
        },{
            easing:"sineOut"
        }).delay(.25).call((function(){
            e.setPosition(o),e.setScale(i.ONE)
        }))).start(),a(r).repeatForever(a(r).to(1.75,{
            opacity:0
        },{
            easing:"sineIn"
        }).delay(.25).call((function(){
            r.opacity=230
        }))).start()
    }
    getPivotIdlePosition(e) {
        var t=u(this.normalizeType(e)),i=this.getVisualSize(t,this.getPlayerSpriteFrame(t)),r=i.width,o=i.height;
        return this.getPivotOffset(t,r,o)
    }
    getSpriteIdlePosition(e) {
        var t=u(this.normalizeType(e)),r=this.getVisualSize(t,this.getPlayerSpriteFrame(t)),o=r.width,s=r.height,n=this.getPivotOffset(t,o,s);
        return this.isHeroCharTextType(t)?new i(-n.x,-n.y,0):new i(-n.x,-n.y-s/2,0)
    }
    getVisualSize(e,t) {
        var i,r,o,s,n=this.normalizeType(e),a=u(n),l=null!=(i=null!=(r=m(n))?r:C[n])?i:C[a],h=this.isHeroCharTextType(a),c=(null==t?void 0:t.rect.width)||(null==t?void 0:t.originalSize.width)||0,p=(null==t?void 0:t.rect.height)||(null==t?void 0:t.originalSize.height)||0,g=null!=(o=null==l?void 0:l.sourceWidth)?o:h?80:c,d=null!=(s=null==l?void 0:l.sourceHeight)?s:h?80:p,y=h?70:46,v=g>0&&d>0?Math.min(1,y/g,y/d):1;
        return{
            width:g>0?g*v:y,height:d>0?d*v:y
        }
    }
    isHeroCharTextType(e) {
        return!this.isBaseSoldierType(u(this.normalizeType(e).replace(/_lv6$/,"")))
    }
    isBaseSoldierType(e) {
        var t=this.normalizeType(e);
        return"blade"===t||"spear"===t||"bow"===t||"hammer"===t
    }
    getPivotOffset(e,t,r) {
        var o,s=null!=(o=W[this.normalizeType(e)])?o:W.bow;
        return new i(t*s.xRatio,r*s.yRatio,0)
    }
    getBottomPinnedPosition(e,t,r,s) {
        var n=e.getComponent(o);
        return n?new i(t.x,t.y+n.anchorY*n.contentSize.height*(s.y-r.y),t.z):t
    }
    getBottomPinnedWobblePosition(e,t,r,s) {
        var n,a,l=e.getComponent(o),h=(null!=(n=null==l?void 0:l.contentSize.height)?n:70)*Math.max(.01,r.y)*(null!=(a=null==l?void 0:l.anchorY)?a:.5),u=s*Math.PI/180;
        return new i(t.x-Math.sin(u)*h,t.y+(Math.cos(u)-1)*h,t.z)
    }
    getSleepZOriginPosition(e,t) {
        return new i(e/2-2,t/2-6,1)
    }
    normalizeType(e) {
        return"string"==typeof e&&e.length>0?e:"bow"
    }
}

const e = BattlePlayerUnitVisualView;
