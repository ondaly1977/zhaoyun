// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleYoumingCurseSkillView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3, UITransform, Sprite, UIOpacity, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleNodePool } from './BattleNodePool';
import { BattleSpriteFrameAnimationTicker } from './BattleSpriteFrameAnimationTicker';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';

const t = cclegacy;
const i = Vec3;
const a = UITransform;
const n = Sprite;
const o = UIOpacity;
const r = tween;
const s = Node;
const l = AudioManager;
const h = BattleNodePool;
const d = BattleSpriteFrameAnimationTicker;
const u = BattleSpriteSheetFrameCache;

var c = 1.35*Math.PI;
var p = .18*-Math.PI;

export class BattleYoumingCurseSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.pool=new h,this.animationTokens=new WeakMap,this.visualBudgetTokens=new WeakMap,this.spriteFrameTicker=void 0,this.nextAnimationToken=1,this.yanwangTalismanFlySheet=new u({
            path:"textures/battle/effects/fuzhou_talisman2/spriteFrame",columns:3,rows:5,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Yanwang talisman fly sprite frame"
        }),this.yanwangTalismanCurseSheet=new u({
            path:"textures/battle/effects/fuzhou_talisman/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Yanwang talisman curse sprite frame"
        }),this.mengpoSoupProjectileSheet=new u({
            path:"textures/battle/effects/mpzidan/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Mengpo soup projectile sprite frame"
        }),this.mengpoSoupOverheadSheet=new u({
            path:"textures/battle/effects/mpzidan2/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Mengpo soup overhead sprite frame"
        }),this.mamianGhostFireProjectileSheet=new u({
            path:"textures/battle/effects/mmzidan01/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Mamian ghost fire projectile sprite frame"
        }),this.niutouHellfireProjectileSheet=new u({
            path:"textures/battle/effects/ntzidan01/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleYoumingCurseSkillView] Failed to load Niutou hellfire projectile sprite frame"
        }),this.configs={
            yanwang:{
                projectilePoolKey:"YanwangFlyingTalisman",overheadPoolKey:"YanwangTalismanCurse",projectileName:"YanwangFlyingTalisman",overheadName:"YanwangTalismanCurse",projectileWidth:46,projectileHeight:46,overheadWidth:52,overheadHeight:52,overheadOffsetY:24,overheadDurationSeconds:2.6,missDistance:360,startOffsetY:26,projectileFrameSeconds:.045,overheadStyle:"yanwangTalisman"
            },mengpo:{
                projectilePoolKey:"MengpoFlyingSoup",overheadPoolKey:"MengpoSoupOverhead",projectileName:"MengpoFlyingSoup",overheadName:"MengpoSoupOverhead",projectileWidth:48,projectileHeight:70,overheadWidth:29,overheadHeight:18.5,overheadOffsetY:42,overheadDurationSeconds:2.6,missDistance:360,startOffsetY:28,projectileArcY:18,overheadStyle:"mengpoSoup"
            },mamian:{
                projectilePoolKey:"MamianFlyingGhostFire",overheadPoolKey:"MamianGhostFireOverhead",projectileName:"MamianFlyingGhostFire",overheadName:"MamianGhostFireOverhead",projectileWidth:44,projectileHeight:97,overheadWidth:24,overheadHeight:52,overheadOffsetY:42,overheadDurationSeconds:2.6,missDistance:360,startOffsetY:28,projectileArcY:22,projectileDriftX:5,overheadStyle:"ghostFire"
            },niutou:{
                projectilePoolKey:"NiutouFlyingHellfire",overheadPoolKey:"NiutouHellfireOverhead",projectileName:"NiutouFlyingHellfire",overheadName:"NiutouHellfireOverhead",projectileWidth:44,projectileHeight:97,overheadWidth:24,overheadHeight:52,overheadOffsetY:42,overheadDurationSeconds:2.6,missDistance:360,startOffsetY:28,projectileArcY:22,projectileDriftX:4,overheadStyle:"hellfire"
            }
        },this.deps=e,this.spriteFrameTicker=new d({
            scheduleOnce:function(e,i){
                return t.deps.scheduleOnce(e,i)
            },isAnimationTokenActive:function(e,i){
                return t.isAnimationTokenActive(e,i)
            }
        })
    }
    preloadSkillAssets() {
        this.yanwangTalismanFlySheet.preload(),this.yanwangTalismanCurseSheet.preload(),this.mengpoSoupProjectileSheet.preload(),this.mengpoSoupOverheadSheet.preload(),this.mamianGhostFireProjectileSheet.preload(),this.niutouHellfireProjectileSheet.preload()
    }
    playYanwangTalismanCurse(e) {
        this.playCurse(e,"yanwang",this.yanwangTalismanFlySheet,this.yanwangTalismanCurseSheet)
    }
    playMengpoSoupCurse(e) {
        this.playCurse(e,"mengpo",this.mengpoSoupProjectileSheet,this.mengpoSoupOverheadSheet)
    }
    playMamianGhostFireCurse(e) {
        this.playCurse(e,"mamian",this.mamianGhostFireProjectileSheet,this.mamianGhostFireProjectileSheet)
    }
    playNiutouHellfireCurse(e) {
        this.playCurse(e,"niutou",this.niutouHellfireProjectileSheet,this.niutouHellfireProjectileSheet)
    }
    releaseAttachedEffects(e) {
        if(null!=e&&e.isValid)for(var t=e.children.length-1; t>=0;
        t-=1){
            var i=e.children[t],a=this.getOverheadPoolKey(i.name);
            a&&this.releasePooledSkillNode(a,i)
        }
    }
    destroy() {
        this.yanwangTalismanFlySheet.reset(),this.yanwangTalismanCurseSheet.reset(),this.mengpoSoupProjectileSheet.reset(),this.mengpoSoupOverheadSheet.reset(),this.mamianGhostFireProjectileSheet.reset(),this.niutouHellfireProjectileSheet.reset(),this.spriteFrameTicker.clear(),this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    playCurse(e,t,a,n) {
        var o,r=this,s=this.deps.getUnitsLayer(),h=this.deps.getLayout();
        if(null!=s&&s.isValid&&h){
            var d=this.configs[t],u=null!=(o=this.deps.getUnitGridPosition(e.ownerUid))?o:{
                x:0,y:0
            },c=s.getChildByName("Unit_"+e.ownerUid),p=this.toBoardPosition(u.x,u.y,null==c?void 0:c.position),g=new i(p.x,p.y+d.startOffsetY,p.z),m=new Map(e.targetUnits.map((function(e){
                var t=r.toBoardPosition(e.x,e.y);
                return[e.uid,new i(t.x,t.y+d.overheadOffsetY,0)]
            })));
            a.load((function(t){
                var i=t.frames,a=t.sheetFrame;
                n.load((function(t){
                    var n=t.frames,o=t.sheetFrame;
                    if(s.isValid){
                        var h=i.length>0?i:[a],u=n.length>0?n:[o];
                        l.playHeroSkillCastVoice(e.ownerUnitId),e.projectiles.forEach((function(t,i){
                            var a,n,o=null!==t.targetUid?m.get(t.targetUid):void 0,l=null!=o?o:r.getMissEndPosition(g,i,e.projectiles.length,d.missDistance);
                            r.playFlyingProjectile(s,d,h,u,g,l,t.targetUid,null!=(a=t.launchDelaySeconds)?a:0,null!=(n=t.travelSeconds)?n:.48,Boolean(o))
                        }))
                    }
                }))
            }))
        }
    }
    playFlyingProjectile(e,t,s,h,d,u,c,p,g,m) {
        var f,v,S,y=this;
        if(e.isValid&&0!==s.length){
            var w=this.deps.getSkillVisualBudget().reserveRequired("projectile"),P=this.pool.acquire(t.projectilePoolKey,(function(){
                return y.createSimpleSkillSpriteNode(t.projectileName,t.projectileWidth,t.projectileHeight)
            }));
            this.visualBudgetTokens.set(P,w),P.name=t.projectileName;
            var O=this.activateAnimationToken(P);
            (null!=(f=P.getComponent(a))?f:P.addComponent(a)).setContentSize(t.projectileWidth,t.projectileHeight);
            var F=null!=(v=P.getComponent(n))?v:P.addComponent(n);
            F.sizeMode=n.SizeMode.CUSTOM,F.spriteFrame=s[0];
            var M=null!=(S=P.getComponent(o))?S:P.addComponent(o);
            M.opacity=0,P.setPosition(d),P.setScale(new i(.82,.82,1)),P.angle=this.getTopTowardAngle(d,this.getCurrentTargetPosition(c,u,t.overheadOffsetY)),e.addChild(P),P.setSiblingIndex(e.children.length-1),void 0!==t.projectileFrameSeconds&&this.spriteFrameTicker.play(P,F,s,t.projectileFrameSeconds,p,!0,O);
            var C={
                t:0
            };
            r(M).delay(p).to(.08,{
                opacity:255
            },{
                easing:"quadOut"
            }).start(),r(P).delay(p).to(.1,{
                scale:new i(1,1,1)
            },{
                easing:"quadOut"
            }).call((function(){
                P.isValid&&y.isAnimationTokenActive(P,O)&&r(C).to(Math.max(.12,g),{
                    t:1
                },{
                    easing:"sineIn",onUpdate:function(){
                        return y.updateProjectilePosition(P,O,d,u,c,t,C.t)
                    }
                }).call((function(){
                    P.isValid&&y.releasePooledSkillNode(t.projectilePoolKey,P),l.playHeroWeaponSpearSfx(),m&&y.playOverheadEffect(e,t,h,y.getCurrentTargetPosition(c,u,t.overheadOffsetY),c)
                })).start()
            })).start()
        }
    }
    updateProjectilePosition(e,t,a,n,o,r,s) {
        var l,h;
        if(e.isValid&&this.isAnimationTokenActive(e,t)){
            var d=this.getCurrentTargetPosition(o,n,r.overheadOffsetY),u=Math.max(0,Math.min(1,s)),c=(null!=(l=r.projectileArcY)?l:0)*Math.sin(Math.PI*u),p=(null!=(h=r.projectileDriftX)?h:0)*Math.sin(2*Math.PI*u),g=new i(a.x+(d.x-a.x)*u+p,a.y+(d.y-a.y)*u+c,0);
            e.setPosition(g),e.angle=this.getTopTowardAngle(g,d)
        }
    }
    playOverheadEffect(e,t,r,s,l) {
        var h,d,u,c=this;
        if(e.isValid&&0!==r.length){
            var p=null!==l?this.deps.getUnitNode(l):null;
            if(null===l||null!=p&&p.isValid){
                var g=null!=p&&p.isValid?p:e,m=null!=p&&p.isValid?new i(0,t.overheadOffsetY,0):s;
                null!=p&&p.isValid&&this.releaseExistingOverhead(p,t);
                var f=this.deps.getSkillVisualBudget().reserveRequired("persistentStatus"),v=this.pool.acquire(t.overheadPoolKey,(function(){
                    return c.createSimpleSkillSpriteNode(t.overheadName,t.overheadWidth,t.overheadHeight)
                }));
                this.visualBudgetTokens.set(v,f),v.name=t.overheadName;
                var S=null!=(h=v.getComponent(a))?h:v.addComponent(a);
                this.applyOverheadContentSize(S,r[0],t);
                var y=null!=(d=v.getComponent(n))?d:v.addComponent(n);
                y.sizeMode=n.SizeMode.CUSTOM,y.spriteFrame=r[0];
                var w=null!=(u=v.getComponent(o))?u:v.addComponent(o);
                w.opacity=255,v.setPosition(m),v.setScale(new i(.72,.72,1)),g.addChild(v),v.setSiblingIndex(g.children.length-1),null!=p&&p.isValid&&this.isPairedFlameOverhead(t)&&this.refreshPairedFlameOverheadSlots(g,t.overheadOffsetY),this.playOverheadMotion(v,w,m,t)
            }
        }
    }
    releaseExistingOverhead(e,t) {
        for(var i=e.children.length-1; i>=0;
        i-=1){
            var a=e.children[i];
            a.isValid&&a.name===t.overheadName&&this.releasePooledSkillNode(t.overheadPoolKey,a)
        }
    }
    getOverheadPoolKey(e) {
        return e===this.configs.yanwang.overheadName?this.configs.yanwang.overheadPoolKey:e===this.configs.mengpo.overheadName?this.configs.mengpo.overheadPoolKey:e===this.configs.mamian.overheadName?this.configs.mamian.overheadPoolKey:e===this.configs.niutou.overheadName?this.configs.niutou.overheadPoolKey:null
    }
    applyOverheadContentSize(e,t,i) {
        if("yanwangTalisman"!==i.overheadStyle)e.setContentSize(i.overheadWidth,i.overheadHeight);
        else{
            var a=t.originalSize,n=a.height>0?a.width/a.height:.64;
            e.setContentSize(i.overheadHeight*n,i.overheadHeight)
        }
    }
    playOverheadMotion(e,t,i,a) {
        switch(a.overheadStyle){
            case"yanwangTalisman":return void this.playYanwangOverheadMotion(e,t,a);
            case"mengpoSoup":return void this.playMengpoOverheadMotion(e,t,i,a);
            case"ghostFire":return void this.playFlameOverheadMotion(e,t,i,a,!1);
            case"hellfire":return void this.playFlameOverheadMotion(e,t,i,a,!0);
            default:this.fadeAndReleaseOverhead(e,t,a)
        }
    }
    playYanwangOverheadMotion(e,t,a) {
        r(e).to(.12,{
            scale:new i(1.18,1.18,1)
        },{
            easing:"backOut"
        }).to(.48,{
            scale:new i(.78,.78,1)
        },{
            easing:"sineInOut"
        }).to(.48,{
            scale:new i(1.16,1.16,1)
        },{
            easing:"sineInOut"
        }).to(.48,{
            scale:new i(.82,.82,1)
        },{
            easing:"sineInOut"
        }).to(.48,{
            scale:new i(1.12,1.12,1)
        },{
            easing:"sineInOut"
        }).to(.48,{
            scale:new i(.9,.9,1)
        },{
            easing:"sineInOut"
        }).delay(Math.max(0,a.overheadDurationSeconds-2.56)).to(.24,{
            scale:new i(.92,.92,1)
        },{
            easing:"quadIn"
        }).start(),this.fadeAndReleaseOverhead(e,t,a,.4)
    }
    playMengpoOverheadMotion(e,t,a,n) {
        e.setRotationFromEuler(0,0,-8),r(e).to(.12,{
            scale:new i(1.15,1.15,1)
        },{
            easing:"backOut"
        }).repeat(8,r().to(.22,{
            position:new i(a.x+5,a.y+1,a.z),eulerAngles:new i(0,0,10)
        },{
            easing:"sineInOut"
        }).to(.22,{
            position:new i(a.x-5,a.y-1,a.z),eulerAngles:new i(0,0,-10)
        },{
            easing:"sineInOut"
        })).to(.2,{
            position:a,eulerAngles:new i(0,0,0),scale:new i(.95,.95,1)
        },{
            easing:"quadIn"
        }).start(),this.fadeAndReleaseOverhead(e,t,n,.35)
    }
    playFlameOverheadMotion(e,t,a,n,o) {
        e.setScale(new i(.75,.75,1)),r(e).to(.12,{
            scale:new i(o?1.1:1.08,o?1.1:1.08,1)
        },{
            easing:"backOut"
        }).repeat(8,r().to(.22,{
            scale:new i(o?1.04:1.02,o?1.12:1.1,1)
        },{
            easing:"sineInOut"
        }).to(.22,{
            scale:new i(o?1.1:1.08,.98,1)
        },{
            easing:"sineInOut"
        })).to(.2,{
            scale:new i(.92,.92,1)
        },{
            easing:"quadIn"
        }).start(),this.fadeAndReleaseOverhead(e,t,n,.35)
    }
    isPairedFlameOverhead(e) {
        return"ghostFire"===e.overheadStyle||"hellfire"===e.overheadStyle
    }
    isPairedFlameOverheadPoolKey(e) {
        return e===this.configs.mamian.overheadPoolKey||e===this.configs.niutou.overheadPoolKey
    }
    isUnitAttachParent(e) {
        return e.name.startsWith("Unit_")
    }
    refreshPairedFlameOverheadSlots(e,t) {
        var n=this;
        if(e.isValid&&this.isUnitAttachParent(e)){
            var o=[].concat(e.children.filter((function(e){
                return e.isValid&&e.active&&e.name===n.configs.mamian.overheadName
            })),e.children.filter((function(e){
                return e.isValid&&e.active&&e.name===n.configs.niutou.overheadName
            })));
            if(0!==o.length){
                var r=o.reduce((function(e,t){
                    var i,n=t.getComponent(a);
                    return Math.max(e,null!=(i=null==n?void 0:n.contentSize.width)?i:24)
                }),24)+8,s=-r*(o.length-1)*.5;
                o.forEach((function(e,a){
                    e.setPosition(new i(s+r*a,t,0))
                }))
            }
        }
    }
    fadeAndReleaseOverhead(e,t,i,a) {
        var n=this;
        void 0===a&&(a=.35),r(t).delay(Math.max(0,i.overheadDurationSeconds-a)).to(a,{
            opacity:0
        },{
            easing:"quadIn"
        }).call((function(){
            e.isValid&&n.releasePooledSkillNode(i.overheadPoolKey,e)
        })).start()
    }
    getTopTowardAngle(e,t) {
        return 180*Math.atan2(t.y-e.y,t.x-e.x)/Math.PI-90
    }
    getCurrentTargetPosition(e,t,a) {
        if(null===e)return t;
        var n=this.deps.getUnitNode(e);
        return null!=n&&n.isValid?new i(n.position.x,n.position.y+a,n.position.z):t
    }
    getMissEndPosition(e,t,a,n) {
        var o=p+(a<=1?0:t*c/(a-1));
        return new i(e.x+Math.cos(o)*n,e.y+Math.sin(o)*n,e.z)
    }
    toBoardPosition(e,t,a) {
        var n=this.deps.getMap();
        if(!n)return null!=a?a:new i(0,0,0);
        var o=Number.isInteger(e)&&Math.abs(e-Math.round(e))<Number.EPSILON,r=Number.isInteger(t)&&Math.abs(t-Math.round(t))<Number.EPSILON,s=e>=-2&&e<=n.width+2,l=t>=-2&&t<=n.height+2;
        return o&&r&&s&&l?this.deps.getBoardPosition({
            x:e,y:t
        }):new i(e,t,0)
    }
    createSimpleSkillSpriteNode(e,t,i) {
        var r=new s(e);
        return r.addComponent(a).setContentSize(t,i),r.addComponent(n).sizeMode=n.SizeMode.CUSTOM,r.addComponent(o).opacity=255,r
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releasePooledSkillNode(e,t) {
        var i=t.parent,a=this.isPairedFlameOverheadPoolKey(e);
        this.animationTokens.delete(t),this.releaseVisualBudgetToken(t),this.pool.release(e,t),a&&null!=i&&i.isValid&&this.refreshPairedFlameOverheadSlots(i,42)
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
}

const e = BattleYoumingCurseSkillView;
