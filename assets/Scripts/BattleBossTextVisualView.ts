// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBossTextVisualView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Sprite, Label, UITransform, Tween, Node, Vec3, Color, tween, UIOpacity } from 'cc';
import { BattleBoardTweens } from './BattleBoardTweens';
import { ENEMY_SPRITE_NODE } from './BattleEnemyUnitView';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';
import { setLabelOutline } from './BattlePageNodeUtils';

const t = createForOfIteratorHelperLoose;
const s = cclegacy;
const n = Sprite;
const i = Label;
const a = UITransform;
const l = Tween;
const o = Node;
const r = Vec3;
const d = Color;
const u = tween;
const h = UIOpacity;
const p = BattleBoardTweens;
const g = ENEMY_SPRITE_NODE;
const c = applySpriteFrameFullCanvas;
const y = setLabelOutline;

var v = "BossTextVisual";
var C = "BossWeaponVisual";
var f = 56;
var m = .045;
var x = .14;
var w = .72;
var S = .32;

export const BOSS_TEXT_VISUAL_NODE = "BossTextVisual";

export class BattleBossTextVisualView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.requestedAssetKeys=new Set,this.heavyStepRoots=new WeakSet,this.weaponCastSerials=new WeakMap,this.nextWeaponCastSerial=0,this.deps=e
    }
    clearRequestedAssets() {
        this.requestedAssetKeys.clear()
    }
    sync(e,t) {
        var s,a,l,o,r,d,u,h;
        if(this.deps.isBossUnit(e)){
            var p=!0===e.bossUseNameTextVisual,c=p?[]:this.deps.getBossPreviewCharSpriteFrames(e.bossCharAssetIds),y=Math.max(1,p?null!=(s=null==(a=e.bossName)?void 0:a.length)?s:2:null!=(l=null!=(o=null==(r=e.bossCharAssetIds)?void 0:r.length)?o:null==(d=e.bossName)?void 0:d.length)?l:2),f=c.length>0,m=this.deps.getChild(t,v),x=!(null==(u=this.deps.getChild(m,g))||!u.getComponent(n)),w=!(null==(h=this.deps.getChild(m,g))||!h.getComponent(i));
            if(p){
                var S;
                if(m&&w)return m.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.syncWeaponVisual(m,e),void this.syncTextBossMotion(m,e);
                null==m||m.destroy();
                var V=this.createNameTextVisual(null!=(S=e.bossName)?S:"Boss");
                return t.addChild(V),V.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.deps.setNodeLayerRecursive(V,t.layer),this.syncWeaponVisual(V,e),void this.syncTextBossMotion(V,e)
            }if(this.ensureSpritesRequested(e.bossCharAssetIds),f){
                if(m&&x)return m.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.syncWeaponVisual(m,e),void this.syncTextBossMotion(m,e);
                null==m||m.destroy();
                var B=this.createSpriteVisual(c);
                t.addChild(B),B.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.deps.setNodeLayerRecursive(B,t.layer),this.syncWeaponVisual(B,e),this.syncTextBossMotion(B,e)
            }else{
                if(m&&x)return m.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.syncWeaponVisual(m,e),void this.syncTextBossMotion(m,e);
                if(m){
                    var A;
                    m.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),null==(A=this.deps.getChild(m,C))||A.destroy()
                }else{
                    var T=this.createRoot(y);
                    t.addChild(T),T.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(t)-2)),this.deps.setNodeLayerRecursive(T,t.layer)
                }
            }
        }else{
            var N;
            null==(N=this.deps.getChild(t,v))||N.destroy()
        }
    }
    getVisualHeight(e,t,s) {
        var n,i,l,o;
        if(!this.deps.isBossUnit(e))return s;
        var r=this.deps.getChild(t,v),d=null!=(n=null==r||null==(i=r.getComponent(a))?void 0:i.height)?n:0;
        if(d>0)return Math.max(s,d);
        var u=this.deps.getChild(this.deps.getChild(t,"EnemyRockRoot"),"EnemyVisual"),h=null!=(l=null==u||null==(o=u.getComponent(a))?void 0:o.height)?l:0;
        return Math.max(s,h)
    }
    playSkillCast(e,t) {
        if(this.deps.isBossUnit(e)&&t.isValid){
            var s=this.deps.getChild(t,v);
            null!=s&&s.isValid&&(this.syncTextBossMotion(s,e),this.playCharCastAnimation(s),this.playWeaponCastAnimation(s,e))
        }
    }
    playEnrageShake(e,s) {
        if(this.deps.isBossUnit(e)&&s.isValid){
            var n=this.deps.getChild(s,v);
            if(null!=n&&n.isValid){
                for(var i,a=this.getCharNodes(n),l=t(a); !(i=l()).done;
                ){
                    var o=i.value;
                    this.playEnrageNodeShake(o,8,1.14,.9)
                }var r=this.deps.getChild(n,C);
                null!=r&&r.isValid&&this.playEnrageNodeShake(r,16,1.18,1.18)
            }
        }
    }
    playDefeatBreak(e,t) {
        var s=this;
        if(!this.deps.isBossUnit(e)||!t.isValid)return!1;
        var n=this.getDefeatBreakVisual(t);
        if(null==n||!n.isValid)return!1;
        this.destroyDetachedTextVisual(t,n);
        var i=this.getCharNodes(n),a=this.deps.getChild(n,C);
        return!!(0!==i.length||null!=a&&a.isValid)&&(l.stopAllByTarget(n),this.playDefeatImpact(n,i.length),i.forEach((function(e,t){
            return s.playCharDefeatBreak(e,t,i.length)
        })),null!=a&&a.isValid&&this.playWeaponDefeatBreak(a),!0)
    }
    createSpriteVisual(e) {
        var t=this,s=this.createRoot(e.length),i=this.getVisualRootHeight(e.length);
        return e.forEach((function(e,a){
            var l=new o(0===a?g:g+"_"+(a+1));
            t.deps.ensureTransform(l,f,f),l.setPosition(new r(0,i-28-74*a,0));
            var d=l.addComponent(n);
            c(d,e),s.addChild(l)
        })),s
    }
    syncTextBossMotion(e,t) {
        var s;
        if((null!=(s=t.bossSkillCastRestTimer)?s:0)>0)return l.stopAllByTarget(e),e.setRotationFromEuler(0,0,0),e.setPosition(r.ZERO),e.setScale(r.ONE),void this.heavyStepRoots.delete(e);
        this.heavyStepRoots.has(e)||(p.startTextBossHeavyStep(e),this.heavyStepRoots.add(e))
    }
    createNameTextVisual(e) {
        var t=this,s=[].concat(e.trim()).filter((function(e){
            return e.trim().length>0
        })),n=s.length>0?s:["Boss"],a=this.createRoot(n.length),l=this.getVisualRootHeight(n.length);
        return n.forEach((function(e,s){
            var n=new o(0===s?g:g+"_"+(s+1));
            t.deps.ensureTransform(n,f,f),n.setPosition(new r(0,l-28-74*s,0));
            var u=n.addComponent(i);
            u.string=e,u.fontSize=50,u.lineHeight=f,u.color=new d(239,91,82,255),u.horizontalAlign=i.HorizontalAlign.CENTER,u.verticalAlign=i.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=i.Overflow.SHRINK,y(u,3,new d(24,15,12,255)),a.addChild(n)
        })),a
    }
    syncWeaponVisual(e,t) {
        var s,n,i,l,r=t.bossWeaponId;
        if(r){
            var d,u=this.deps.getBossWeaponSpriteFrame(r);
            if(!u)return null==(d=this.deps.getChild(e,C))||d.destroy(),void this.deps.ensureBossWeaponSpriteFrame(r);
            var h=this.deps.getChild(e,C);
            h||(h=new o(C),e.addChild(h));
            var p=this.prepareWeaponNode(h,u),g=null!=(s=null==(n=e.getComponent(a))?void 0:n.height)?s:this.getVisualRootHeight(null!=(i=null==(l=t.bossCharAssetIds)?void 0:l.length)?i:2);
            this.weaponCastSerials.has(h)||this.applyWeaponIdlePose(h,p,g),h.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(e)-1))
        }else{
            var c;
            null==(c=this.deps.getChild(e,C))||c.destroy()
        }
    }
    prepareWeaponNode(e,t) {
        var s,i,a,l,o,r,d,u,h,p=Math.max(1,null!=(s=null!=(i=null==(a=t.originalSize)?void 0:a.width)?i:null==(l=t.rect)?void 0:l.width)?s:58),g=Math.max(1,null!=(o=null!=(r=null==(d=t.originalSize)?void 0:d.height)?r:null==(u=t.rect)?void 0:u.height)?o:78),c=Math.min(58/p,78/g);
        this.deps.ensureTransform(e,p,g).setAnchorPoint(.5,0);
        var y=null!=(h=e.getComponent(n))?h:e.addComponent(n);
        return y.spriteFrame=t,y.sizeMode=n.SizeMode.RAW,c
    }
    applyWeaponIdlePose(e,t,s) {
        e.setScale(new r(t,t,1)),e.setPosition(new r(-40.32,Math.max(36.4,.46*s),1)),e.setRotationFromEuler(0,0,28)
    }
    playCharCastAnimation(e) {
        for(var s,n=this.getCharNodes(e),i=t(n); !(s=i()).done;
        ){
            var a=s.value;
            l.stopAllByTarget(a),a.setScale(r.ONE),u(a).to(.08,{
                scale:new r(1.5,1.5,1)
            },{
                easing:"quadOut"
            }).to(.12,{
                scale:r.ONE
            },{
                easing:"quadIn"
            }).start()
        }
    }
    playWeaponCastAnimation(e,t) {
        var s,n,i,o,d=this,h=t.bossWeaponId;
        if(h){
            var p=this.deps.getChild(e,C),g=this.deps.getBossWeaponSpriteFrame(h);
            if(null!=p&&p.isValid&&g){
                this.weaponCastSerials.delete(p),l.stopAllByTarget(p);
                var c=this.prepareWeaponNode(p,g),y=null!=(s=null==(n=e.getComponent(a))?void 0:n.height)?s:this.getVisualRootHeight(null!=(i=null==(o=t.bossCharAssetIds)?void 0:o.length)?i:2);
                this.applyWeaponIdlePose(p,c,y);
                var v=++this.nextWeaponCastSerial;
                this.weaponCastSerials.set(p,v);
                var f=p.position.clone(),m=p.scale.clone(),x=new r(f.x-4,f.y+8,f.z),w=new r(f.x+5,f.y-2,f.z),S=new r(2*m.x,2*m.y,m.z),V=new r(1.55*m.x,1.55*m.y,m.z);
                u(p).to(.07,{
                    position:x,eulerAngles:new r(0,0,4),scale:S
                },{
                    easing:"quadOut"
                }).to(.1,{
                    position:w,eulerAngles:new r(0,0,70),scale:V
                },{
                    easing:"quadInOut"
                }).to(.12,{
                    position:f,eulerAngles:new r(0,0,28),scale:m
                },{
                    easing:"quadOut"
                }).call((function(){
                    d.weaponCastSerials.get(p)===v&&(d.weaponCastSerials.delete(p),p.isValid&&d.applyWeaponIdlePose(p,c,y))
                })).start()
            }
        }
    }
    playDefeatImpact(e,t) {
        var s=e.scale.clone(),n=e.eulerAngles.clone(),i=new r(1.12*s.x,.9*s.y,s.z),a=new r(n.x,n.y,n.z-3),l=Math.max(0,.07*Math.max(0,t-1)+w+S-.26);
        u(e).to(x,{
            scale:i,eulerAngles:a
        },{
            easing:"quadOut"
        }).to(.12,{
            scale:s,eulerAngles:n
        },{
            easing:"quadOut"
        }).delay(l).call((function(){
            e.isValid&&e.destroy()
        })).start()
    }
    playCharDefeatBreak(e,t,s) {
        var n;
        l.stopAllByTarget(e);
        var i=null!=(n=e.getComponent(h))?n:e.addComponent(h);
        l.stopAllByTarget(i),i.opacity=255;
        var a=e.position.clone(),o=e.scale.clone(),d=e.eulerAngles.clone(),p=t-(s-1)/2,g=t%2==0?-1:1,c=p<0?1:p>0?-1:0,y=g*(80+10*Math.abs(p)),v=c*(58+12*Math.abs(p)),C=x+.07*t,f=new r(a.x+y,a.y+v,a.z),m=new r(d.x,d.y,d.z+g*(70+7*t)),V=new r(.82*o.x,.82*o.y,o.z);
        u(e).delay(C).to(w,{
            position:f,eulerAngles:m,scale:V
        },{
            easing:"quadOut"
        }).start(),u(i).delay(C+.324).to(S,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    playWeaponDefeatBreak(e) {
        var t;
        this.weaponCastSerials.delete(e),l.stopAllByTarget(e);
        var s=null!=(t=e.getComponent(h))?t:e.addComponent(h);
        l.stopAllByTarget(s),s.opacity=255;
        var n=e.position.clone(),i=e.scale.clone(),a=e.eulerAngles.clone(),o=new r(n.x-34,n.y+58,n.z),d=new r(.78*i.x,.78*i.y,i.z),p=new r(a.x,a.y,a.z-58);
        u(e).delay(.12).to(.75,{
            position:o,scale:d,eulerAngles:p
        },{
            easing:"quadOut"
        }).start(),u(s).delay(.51).to(S,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    getDefeatBreakVisual(e) {
        var t=this.deps.getChild(this.deps.getChild(e,"EnemyRockRoot"),"EnemyVisual");
        if(null!=t&&t.isValid&&this.getCharNodes(t).length>0)return t;
        var s=this.deps.getChild(e,v);
        return null!=s&&s.isValid?s:null
    }
    destroyDetachedTextVisual(e,t) {
        var s=this.deps.getChild(e,v);
        null!=s&&s.isValid&&s!==t&&s.destroy()
    }
    playEnrageNodeShake(e,t,s,n) {
        l.stopAllByTarget(e);
        var i=e.position.clone(),a=e.scale.clone(),o=e.eulerAngles.clone(),d=new r(i.x-8,i.y+5,i.z),h=new r(i.x+8,i.y-3,i.z),p=new r(i.x-4.4,i.y-5,i.z),g=new r(o.x,o.y,o.z-t),c=new r(o.x,o.y,o.z+t),y=new r(o.x,o.y,o.z-.55*t),v=new r(a.x*s,a.y*n,a.z),C=new r(a.x*n,a.y*s,a.z);
        u(e).to(m,{
            position:d,eulerAngles:g,scale:v
        },{
            easing:"quadOut"
        }).to(m,{
            position:h,eulerAngles:c,scale:C
        },{
            easing:"quadInOut"
        }).to(m,{
            position:p,eulerAngles:y,scale:v
        },{
            easing:"quadInOut"
        }).to(m,{
            position:h,eulerAngles:c,scale:C
        },{
            easing:"quadInOut"
        }).to(m,{
            position:d,eulerAngles:g,scale:v
        },{
            easing:"quadInOut"
        }).to(m,{
            position:i,eulerAngles:o,scale:a
        },{
            easing:"quadOut"
        }).start()
    }
    getCharNodes(e) {
        return e.children.filter((function(e){
            return e.isValid&&e.name.startsWith(g)&&(!!e.getComponent(n)||!!e.getComponent(i))
        }))
    }
    createRoot(e) {
        var t=new o(v),s=this.getVisualRootHeight(e);
        return this.deps.ensureTransform(t,f,s).setAnchorPoint(.5,0),t.setPosition(new r(0,0,0)),t
    }
    getVisualRootHeight(e) {
        var t=Math.max(1,e);
        return t*f+18*Math.max(0,t-1)
    }
    ensureSpritesRequested(e) {
        var t=this.getAssetKey(e);
        this.requestedAssetKeys.has(t)||(this.requestedAssetKeys.add(t),this.deps.ensureBossPreviewCharSpriteFrames(e))
    }
    getAssetKey(e) {
        return(e&&e.length>0?e:["001","002","003"]).map((function(e){
            return(""+e).trim()
        })).join("|")
    }
}

const e = BattleBossTextVisualView;
