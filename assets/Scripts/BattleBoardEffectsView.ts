// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardEffectsView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Label, UIOpacity, Vec3, Sprite, tween, Tween, instantiate, UITransform, Node } from 'cc';
import { BattleBoardTweens } from './BattleBoardTweens';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const n = Color;
const s = Label;
const a = UIOpacity;
const o = Vec3;
const r = Sprite;
const l = tween;
const d = Tween;
const h = instantiate;
const c = UITransform;
const u = Node;
const p = BattleBoardTweens;
const m = getNodeChildren;

var g = 96;
var f = new n(178,216,255,210);
var y = "EnemyRockRoot";
var S = "EnemyVisual";
var v = new n(255,255,255,255);
var C = new n(255,230,75,255);
var w = .72;
var E = "FloatingDamage";
var B = "PantaoReward";
var N = "EnemyHitBlood";
var k = "ImpactHit";
var x = "HammerHit";
var F = "BowHit";
var H = "QiangHit";
var T = "CriticalHit";
var A = "ThunderStrike";
var P = "ZhaohunBannerEffect";
var I = "EnemyDeathSmoke";
var U = "BossDeathSmoke";
var R = "HuaguoshanDeathBlack";
var q = "StunText";

export class BattleBoardEffectsView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.animationTokens=new WeakMap,this.nextAnimationToken=1,this.deps=e
    }
    showFloatingDamage(e,t,i) {
        var n=this;
        void 0===i&&(i=!1);
        var r=this.deps.getUnitsLayer(),l=this.deps.getLayout();
        if(r&&l&&!(t<=0)){
            var d=this.deps.acquireNode(E,(function(){
                return n.createFloatingDamageNode()
            }));
            d.name="FloatingDamage_"+e.uid;
            var h=d.getComponent(s);
            h.string="-"+Math.floor(t),h.color=i?C:v,h.fontSize=this.resolveFloatingDamageFontSize(t),h.lineHeight=h.fontSize+7,h.outlineWidth=3;
            var c=d.getComponent(a);
            c.opacity=255;
            var u=this.deps.getUnitPosition(e),p=new o(u.x,u.y+.62*l.cellHeight+20,0);
            d.setPosition(p),r.addChild(d),d.setSiblingIndex(this.deps.getNodeChildCount(r)-1),this.playScatteredDamage(d,c,p)
        }
    }
    showPantaoReward(e,t) {
        var i=this,n=this.deps.getUnitsLayer(),d=this.deps.getLayout();
        if(n&&d&&!(t<=0))if(this.deps.assets.pantaoSpriteFrame){
            var h=this.deps.acquireNode(B,(function(){
                return i.createPantaoRewardNode()
            }));
            h.name="PantaoReward_"+e.uid,h.getChildByName("PantaoIcon").getComponent(r).spriteFrame=this.deps.assets.pantaoSpriteFrame,h.getChildByName("PantaoText").getComponent(s).string="+"+Math.floor(t);
            var c=h.getComponent(a);
            c.opacity=255;
            var u=this.deps.getUnitPosition(e),p=new o(u.x,u.y+.96*d.cellHeight,0);
            h.setPosition(p),n.addChild(h),h.setSiblingIndex(this.deps.getNodeChildCount(n)-1),l(h).to(this.scaleBattleSeconds(.18),{
                scale:new o(1.08,1.08,1),position:new o(p.x,p.y+10,0)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.75),{
                scale:new o(1,1,1),position:new o(p.x,p.y+46,0)
            },{
                easing:"quadOut"
            }).call((function(){
                return i.deps.releaseNode(B,h)
            })).start(),l(c).delay(this.scaleBattleSeconds(.27)).to(this.scaleBattleSeconds(.66),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.ensurePantaoSpriteFrame((function(){
            return i.showPantaoReward(e,t)
        }))
    }
    playEnemyHitReaction(e) {
        var t=this;
        if("monster"===e.side&&!this.isBossUnit(e)){
            var i=this.deps.getUnitNode(e.uid),n=this.deps.getChild(i,"EnemyRockRoot");
            if(n){
                this.deps.stopEnemyRocking(n),d.stopAllByTarget(n);
                var s=this.deps.getEnemyRockRootY();
                n.setPosition(new o(0,s,0)),n.setRotationFromEuler(0,0,0),n.setScale(new o(1,1,1)),l(n).to(this.scaleBattleSeconds(.07),{
                    scale:new o(.68,.68,1),eulerAngles:new o(0,0,-14),position:new o(-8,s-1,0)
                },{
                    easing:"quadOut"
                }).to(this.scaleBattleSeconds(.06),{
                    scale:new o(.82,.76,1),eulerAngles:new o(0,0,14),position:new o(8,s+2,0)
                },{
                    easing:"quadInOut"
                }).to(this.scaleBattleSeconds(.06),{
                    scale:new o(.9,.86,1),eulerAngles:new o(0,0,-8),position:new o(-5,s,0)
                },{
                    easing:"quadInOut"
                }).to(this.scaleBattleSeconds(.09),{
                    scale:new o(1.08,1.04,1),eulerAngles:new o(0,0,0),position:new o(0,s,0)
                },{
                    easing:"backOut"
                }).call((function(){
                    return t.deps.startEnemyRocking(n)
                })).start()
            }
        }
    }
    isBossUnit(e) {
        return"boss"===e.monsterLabel||"monster_boss_001"===e.configId
    }
    playEnemyHitBlood(e,t) {
        var i,n=this,s=this.deps.getUnitsLayer();
        if(s&&"monster"===e.side&&!this.isPoolAtLimit(N,24)&&(this.deps.ensureEnemyHitBloodFrames(),0!==this.deps.assets.enemyHitBloodFrames.length)){
            var a=this.deps.getUnitNode(e.uid),o=null!=(i=null==a?void 0:a.position)?i:this.deps.getUnitPosition(e),l=this.deps.acquireNode(N,(function(){
                return n.createSpriteEffectNode("EnemyHitBlood",58,58)
            }));
            l.name="EnemyHitBlood_"+e.uid,l.setPosition(this.getEnemyHitBloodPosition(o,e,t));
            var d=l.getComponent(r);
            s.addChild(l),l.setSiblingIndex(this.deps.getNodeChildCount(s)-1),this.playEnemyHitBloodFrame(l,d,0,this.activateAnimationToken(l))
        }
    }
    playImpactHitEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&"monster"===e.side&&!this.isPoolAtLimit(k,24))if(0!==this.deps.assets.impactHitFrames.length){
            var l=this.deps.getUnitNode(e.uid),d=null!=(t=null==l?void 0:l.position)?t:this.deps.getUnitPosition(e),h=this.deps.acquireNode(k,(function(){
                return n.createSpriteEffectNode("ImpactHit",72,72)
            }));
            h.name="ImpactHit_"+e.uid,h.setPosition(new o(d.x,d.y+24,0)),h.setScale(o.ONE);
            var c=h.getComponent(r);
            (null!=(i=h.getComponent(a))?i:h.addComponent(a)).opacity=255,s.addChild(h),h.setSiblingIndex(this.deps.getNodeChildCount(s)-1),this.playImpactHitFrame(h,c,0,this.activateAnimationToken(h))
        }else this.deps.ensureImpactHitFrames((function(){
            return n.playImpactHitEffect(e)
        }))
    }
    playHammerHitEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&!this.isPoolAtLimit(x,24))if(this.deps.assets.hammerHitSpriteFrame){
            var d=this.deps.getUnitNode(e.uid),h=null!=(t=null==d?void 0:d.position)?t:this.deps.getUnitPosition(e),c=this.deps.acquireNode(x,(function(){
                return n.createSpriteEffectNode("HammerHit",68,34)
            }));
            c.name="HammerHit_"+e.uid,c.setPosition(new o(h.x,h.y+22,0)),c.setScale(new o(.72,.72,1)),c.getComponent(r).spriteFrame=this.deps.assets.hammerHitSpriteFrame;
            var u=null!=(i=c.getComponent(a))?i:c.addComponent(a);
            u.opacity=255,s.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(s)-1),l(c).to(this.scaleBattleSeconds(.08),{
                scale:new o(.96,.96,1)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.12),{
                scale:new o(1.02,1.02,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return n.deps.releaseNode(x,c)
            })).start(),l(u).delay(this.scaleBattleSeconds(.08)).to(this.scaleBattleSeconds(.12),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.assets.ensureHammerHitSpriteFrame((function(){
            return n.playHammerHitEffect(e)
        }))
    }
    playBowHitEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&!this.isPoolAtLimit(F,24))if(this.deps.assets.bowHitSpriteFrame){
            var d=this.deps.getUnitNode(e.uid),h=null!=(t=null==d?void 0:d.position)?t:this.deps.getUnitPosition(e),c=this.deps.acquireNode(F,(function(){
                return n.createSpriteEffectNode("BowHit",36,36)
            }));
            c.name="BowHit_"+e.uid,c.setPosition(new o(h.x,h.y+11,0)),c.setScale(new o(.35,.35,1)),c.getComponent(r).spriteFrame=this.deps.assets.bowHitSpriteFrame;
            var u=null!=(i=c.getComponent(a))?i:c.addComponent(a);
            u.opacity=255,s.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(s)-1),l(c).to(this.scaleBattleSeconds(.08),{
                scale:new o(1.05,1.05,1)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.12),{
                scale:new o(1.18,1.18,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return n.deps.releaseNode(F,c)
            })).start(),l(u).delay(this.scaleBattleSeconds(.08)).to(this.scaleBattleSeconds(.12),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.assets.ensureBowHitSpriteFrame((function(){
            return n.playBowHitEffect(e)
        }))
    }
    playSpearHitEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&!this.isPoolAtLimit(H,24))if(this.deps.assets.qiangHitSpriteFrame){
            var d=this.deps.getUnitNode(e.uid),h=null!=(t=null==d?void 0:d.position)?t:this.deps.getUnitPosition(e),c=this.deps.acquireNode(H,(function(){
                return n.createSpriteEffectNode("QiangHit",48,48)
            }));
            c.name="QiangHit_"+e.uid,c.setPosition(new o(h.x,h.y+16,0)),c.setScale(new o(.406,.406,1)),c.getComponent(r).spriteFrame=this.deps.assets.qiangHitSpriteFrame;
            var u=null!=(i=c.getComponent(a))?i:c.addComponent(a);
            u.opacity=255,s.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(s)-1),l(c).to(this.scaleBattleSeconds(.08),{
                scale:new o(.756,.756,1)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.12),{
                scale:new o(.826,.826,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return n.deps.releaseNode(H,c)
            })).start(),l(u).delay(this.scaleBattleSeconds(.08)).to(this.scaleBattleSeconds(.12),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.assets.ensureQiangHitSpriteFrame((function(){
            return n.playSpearHitEffect(e)
        }))
    }
    playCriticalHitEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s)if(this.deps.assets.criticalHitSpriteFrame){
            var d=this.deps.getUnitNode(e.uid),h=null!=(t=null==d?void 0:d.position)?t:this.deps.getUnitPosition(e),c=this.deps.acquireNode(T,(function(){
                return n.createSpriteEffectNode("CriticalHit",44,44)
            }));
            c.name="CriticalHit_"+e.uid,c.setPosition(new o(h.x,h.y+28,0)),c.setScale(new o(.7,.7,1)),c.getComponent(r).spriteFrame=this.deps.assets.criticalHitSpriteFrame;
            var u=null!=(i=c.getComponent(a))?i:c.addComponent(a);
            u.opacity=255,s.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(s)-1),l(c).to(this.scaleBattleSeconds(.105),{
                scale:new o(1.16,1.16,1)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.225),{
                scale:new o(1,1,1)
            },{
                easing:"quadIn"
            }).call((function(){
                return n.deps.releaseNode(T,c)
            })).start(),l(u).delay(this.scaleBattleSeconds(.105)).to(this.scaleBattleSeconds(.24),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }else this.deps.assets.ensureCriticalHitSpriteFrame((function(){
            return n.playCriticalHitEffect(e)
        }))
    }
    playThunderStrikeEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&"monster"===e.side)if(0!==this.deps.assets.thunderStrikeEffectFrames.length){
            var l=this.deps.getUnitNode(e.uid),d=null!=(t=null==l?void 0:l.position)?t:this.deps.getUnitPosition(e),h=this.deps.acquireNode(A,(function(){
                return n.createSpriteEffectNode("ThunderStrike",120,480)
            }));
            h.name="ThunderStrike_"+e.uid,h.setPosition(new o(d.x,d.y+0+240,0)),h.setScale(new o(1,1,1));
            var c=h.getComponent(r),u=null!=(i=h.getComponent(a))?i:h.addComponent(a);
            u.opacity=255,s.addChild(h),h.setSiblingIndex(this.deps.getNodeChildCount(s)-1),this.playThunderStrikeFrame(h,c,u,0,this.activateAnimationToken(h))
        }else this.deps.assets.ensureThunderStrikeEffectFrames((function(){
            return n.playThunderStrikeEffect(e)
        }))
    }
    playZhaohunBannerEffect(e) {
        var t,i,n=this,s=this.deps.getUnitsLayer();
        if(s&&"monster"===e.side)if(0!==this.deps.assets.zhaohunBannerEffectFrames.length){
            var l=this.deps.getUnitNode(e.uid),d=null!=(t=null==l?void 0:l.position)?t:this.deps.getUnitPosition(e);
            this.playZhaohunMonsterPulse(e,l);
            var h=this.deps.acquireNode(P,(function(){
                return n.createSpriteEffectNode("ZhaohunBannerEffect",84,148)
            }));
            h.name="ZhaohunBannerEffect_"+e.uid,h.setPosition(new o(d.x,d.y+56,0)),h.setScale(new o(2,2,1));
            var c=h.getComponent(r),u=null!=(i=h.getComponent(a))?i:h.addComponent(a);
            u.opacity=255,s.addChild(h),h.setSiblingIndex(this.deps.getNodeChildCount(s)-1),this.playZhaohunTextGhost(e,l,s),this.playZhaohunBannerEffectFrame(h,c,u,0,this.activateAnimationToken(h))
        }else this.deps.assets.ensureZhaohunBannerEffectFrames((function(){
            return n.playZhaohunBannerEffect(e)
        }))
    }
    playZhaohunMonsterPulse(e,t) {
        var i,n=this;
        if(null!=t&&t.isValid){
            var s=null!=(i=this.deps.getChild(t,y))?i:t;
            if(s.isValid){
                var a=this.isBossUnit(e);
                a||this.deps.stopEnemyRocking(s),d.stopAllByTarget(s);
                var r=a?0:this.deps.getEnemyRockRootY(),h=new o(s.position.x,r,s.position.z);
                s.setPosition(h),s.setRotationFromEuler(0,0,0),s.setScale(o.ONE),l(s).to(this.scaleBattleSeconds(.045),{
                    scale:new o(1.56,1.56,1),position:new o(h.x,r+8,h.z)
                },{
                    easing:"quadOut"
                }).to(this.scaleBattleSeconds(.055),{
                    scale:new o(.58,.58,1),position:new o(h.x,r-5,h.z)
                },{
                    easing:"quadIn"
                }).to(this.scaleBattleSeconds(.07),{
                    scale:new o(1.18,1.18,1),position:new o(h.x,r+3,h.z)
                },{
                    easing:"backOut"
                }).to(this.scaleBattleSeconds(.085),{
                    scale:o.ONE,position:h
                },{
                    easing:"quadOut"
                }).call((function(){
                    s.isValid&&(a?p.startEnemyBreathing(s):n.deps.startEnemyRocking(s))
                })).start()
            }
        }
    }
    playZhaohunTextGhost(e,t,i) {
        var n,s=this.getEnemyVisualNode(t);
        if(null!=s&&s.isValid){
            var r=h(s);
            r.name="ZhaohunTextGhost_"+e.uid,this.setNodeLayerRecursive(r,i.layer),this.setSpriteColorRecursive(r,f);
            var c=null!=(n=r.getComponent(a))?n:r.addComponent(a);
            d.stopAllByTarget(r),d.stopAllByTarget(c),c.opacity=180;
            var u=this.getEnemyVisualLayerPosition(e,t,s);
            r.setPosition(u),r.setScale(new o(s.scale.x,s.scale.y,s.scale.z)),i.addChild(r),r.setSiblingIndex(this.deps.getNodeChildCount(i)-1),l(r).to(this.scaleBattleSeconds(.12),{
                position:new o(u.x+2.8,u.y+24,u.z),scale:new o(1.16*s.scale.x,1.16*s.scale.y,s.scale.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.42),{
                position:new o(u.x+8,u.y+96,u.z),scale:new o(1.32*s.scale.x,1.32*s.scale.y,s.scale.z)
            },{
                easing:"sineOut"
            }).call((function(){
                r.isValid&&r.destroy()
            })).start(),l(c).to(this.scaleBattleSeconds(.08),{
                opacity:220
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.46),{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    getEnemyVisualNode(e) {
        var t;
        if(null==e||!e.isValid)return null;
        var i=this.deps.getChild(e,y);
        return null!=(t=this.deps.getChild(i,S))?t:this.deps.getChild(e,S)
    }
    getEnemyVisualLayerPosition(e,t,i) {
        var n=null!=t&&t.isValid?t.position:this.deps.getUnitPosition(e),s=null!=t&&t.isValid?this.deps.getChild(t,y):null,a=null!=s&&s.isValid?s.position:new o(0,this.isBossUnit(e)?0:this.deps.getEnemyRockRootY(),0);
        return new o(n.x+a.x+i.position.x,n.y+a.y+i.position.y,0)
    }
    setSpriteColorRecursive(e,i) {
        var n=e.getComponent(r);
        n&&(n.color=i);
        for(var s,a=t(m(e)); !(s=a()).done;
        ){
            var o=s.value;
            this.setSpriteColorRecursive(o,i)
        }
    }
    playEnemyDeathSmoke(e) {
        var t,i=this,n=this.deps.getUnitsLayer();
        if(n&&"monster"===e.side&&!this.isPoolAtLimit(I,28)&&(this.deps.ensureEnemyDeathSmokeFrames(),0!==this.deps.assets.enemyDeathSmokeFrames.length)){
            var s=this.deps.getUnitNode(e.uid),a=null!=(t=null==s?void 0:s.position)?t:this.deps.getUnitPosition(e),l=this.deps.acquireNode(I,(function(){
                return i.createDeathSmokeNode()
            }));
            l.name="EnemyDeathSmoke_"+e.uid,l.setPosition(new o(a.x,a.y+38,0)),l.setScale(new o(.5,.5,1));
            var d=l.getChildByName("SmokeSprite");
            d.setPosition(o.ZERO);
            var h=d.getComponent(r);
            n.addChild(l),null!=s&&s.isValid&&s.parent===n?l.setSiblingIndex(Math.max(0,s.getSiblingIndex())):l.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(n)-1)),this.playEnemyDeathSmokeFrame(l,d,h,0,this.activateAnimationToken(l))
        }
    }
    playBossDeathSmoke(e) {
        var t,i=this,n=this.deps.getUnitsLayer(),s=this.deps.getLayout();
        if(n&&"monster"===e.side&&(this.deps.ensureEnemyDeathSmokeFrames(),0!==this.deps.assets.enemyDeathSmokeFrames.length)){
            var a=this.deps.getUnitNode(e.uid),l=null!=(t=null==a?void 0:a.position)?t:this.deps.getUnitPosition(e),d=Math.max(182.39999999999998,2.35*(s?Math.max(s.cellWidth,s.cellHeight):g)),h=Math.min(3.2,Math.max(1.9,d/g)),c=s?Math.max(38,.78*s.cellHeight):38*h,u=this.deps.acquireNode(U,(function(){
                return i.createDeathSmokeNode()
            }));
            u.name="BossDeathSmoke_"+e.uid,u.setPosition(new o(l.x,l.y+c,0)),u.setScale(new o(h,h,1)),this.setNodeLayerRecursive(u,n.layer);
            var p=u.getChildByName("SmokeSprite");
            p.setPosition(o.ZERO),p.setScale(o.ONE);
            var m=p.getComponent(r);
            n.addChild(u),null!=a&&a.isValid&&a.parent===n?u.setSiblingIndex(Math.min(this.deps.getNodeChildCount(n)-1,a.getSiblingIndex()+1)):u.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(n)-1)),this.playEnemyDeathSmokeFrame(u,p,m,0,this.activateAnimationToken(u),U)
        }
    }
    playHuaguoshanEnemyDeathBlack(e) {
        var t,i=this;
        if("monster"===e.side){
            var n=this.deps.getUnitsLayer();
            if(null!=n&&n.isValid){
                var s=this.deps.getUnitNode(e.uid),d=null!=s&&s.isValid?this.deps.getChild(s,y):null,h=null!=(t=null==s?void 0:s.position)?t:this.deps.getUnitPosition(e);
                if(!this.isPoolAtLimit(R,28))if(this.deps.assets.huaguoshanEnemyDeathBlackSpriteFrame){
                    var u=this.deps.acquireNode(R,(function(){
                        return i.createHuaguoshanDeathBlackNode()
                    }));
                    u.name="HuaguoshanDeathBlack_"+e.uid;
                    var p=n.getComponent(c),m=null!=d&&d.isValid&&p?p.convertToNodeSpaceAR(d.worldPosition):null;
                    u.setPosition(null!=m?m:new o(h.x+(null!=d&&d.isValid?d.position.x:0),h.y+(null!=d&&d.isValid?d.position.y:38),0)),u.setScale(new o(.82,.82,1));
                    var g=u.getComponent(a);
                    g.opacity=255,u.getComponent(r).spriteFrame=this.deps.assets.huaguoshanEnemyDeathBlackSpriteFrame,this.setNodeLayerRecursive(u,n.layer),n.addChild(u),null!=s&&s.isValid&&s.parent===n?u.setSiblingIndex(Math.max(0,s.getSiblingIndex())):u.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(n)-1));
                    var f=this.activateAnimationToken(u);
                    l(u).to(this.scaleBattleSeconds(.24),{
                        scale:new o(1.12,1.12,1)
                    },{
                        easing:"quadOut"
                    }).start(),l(g).delay(this.scaleBattleSeconds(.08)).to(this.scaleBattleSeconds(.2),{
                        opacity:0
                    },{
                        easing:"quadIn"
                    }).call((function(){
                        return i.releaseEffectNodeIfTokenActive(R,u,f)
                    })).start()
                }else this.deps.ensureHuaguoshanEnemyDeathBlackSpriteFrame((function(){
                    return i.playHuaguoshanEnemyDeathBlack(e)
                }))
            }
        }
    }
    releaseAttachedUnitEffects(e) {
        var i=this.deps.getChild(e,y);
        if(null!=i&&i.isValid)for(var n,s=t(m(i)); !(n=s()).done;
        ){
            var a=n.value;
            a.name.startsWith(R)&&this.releaseEffectNode(R,a)
        }
    }
    playEnemyDeathSmokeAtWorld(e,t) {
        var i=this,n=null!=t&&t.isValid?t:this.deps.getUnitsLayer(),s=null==n?void 0:n.getComponent(c);
        if(n&&s&&!this.isPoolAtLimit(I,28)&&(this.deps.ensureEnemyDeathSmokeFrames(),0!==this.deps.assets.enemyDeathSmokeFrames.length)){
            var a=s.convertToNodeSpaceAR(e),l=this.deps.acquireNode(I,(function(){
                return i.createDeathSmokeNode()
            }));
            l.name="EnemyDeathSmoke_AbsorbTarget",l.setPosition(new o(a.x,a.y,0)),l.setScale(o.ONE),this.setNodeLayerRecursive(l,n.layer);
            var d=l.getChildByName("SmokeSprite");
            d.setPosition(o.ZERO);
            var h=d.getComponent(r);
            n.addChild(l),l.setSiblingIndex(this.deps.getNodeChildCount(n)-1),this.playEnemyDeathSmokeFrame(l,d,h,0,this.activateAnimationToken(l))
        }
    }
    showStunText(e) {
        this.showStatusText(e,"晕眩")
    }
    showStatusText(e,t) {
        var i=this,n=this.deps.getUnitsLayer(),r=this.deps.getLayout();
        if(n&&r){
            var l=this.deps.acquireNode(q,(function(){
                return i.createStunTextNode()
            }));
            l.name="StunText_"+e.uid;
            var d=l.getComponent(s);
            d&&(d.string=t);
            var h=l.getComponent(a);
            h.opacity=255;
            var c=this.deps.getUnitPosition(e),u=new o(c.x,c.y+.86*r.cellHeight,0);
            l.setPosition(u),n.addChild(l),l.setSiblingIndex(this.deps.getNodeChildCount(n)-1),this.playFloatingTextBounce(l,h,u,1.16,q)
        }
    }
    getEnemyHitBloodPosition(e,t,i) {
        var n=this.deps.getLayout();
        if(!n||!i)return new o(e.x,e.y+34,0);
        var s=i.position.x-t.position.x,a=i.position.y-t.position.y;
        if(Math.abs(s)>=Math.abs(a)){
            var r=s>=0?1:-1;
            return new o(e.x+r*n.cellWidth*.36,e.y+34,0)
        }var l=a>=0?1:-1;
        return new o(e.x,e.y+34+l*n.cellHeight*.34,0)
    }
    playEnemyDeathSmokeFrame(e,t,i,n,s,a) {
        var o=this;
        void 0===a&&(a=I),e.isValid&&this.isAnimationTokenActive(e,s)&&(n>=this.deps.assets.enemyDeathSmokeFrames.length?this.releaseEffectNode(a,e):(i.spriteFrame=this.deps.assets.enemyDeathSmokeFrames[n],this.deps.scheduleOnce((function(){
            return o.playEnemyDeathSmokeFrame(e,t,i,n+1,s,a)
        }),.045)))
    }
    playEnemyHitBloodFrame(e,t,i,n) {
        var s=this;
        e.isValid&&this.isAnimationTokenActive(e,n)&&(i>=this.deps.assets.enemyHitBloodFrames.length?this.releaseEffectNode(N,e):(t.spriteFrame=this.deps.assets.enemyHitBloodFrames[i],this.deps.scheduleOnce((function(){
            return s.playEnemyHitBloodFrame(e,t,i+1,n)
        }),.045)))
    }
    playImpactHitFrame(e,t,i,n) {
        var s=this;
        if(e.isValid&&this.isAnimationTokenActive(e,n)){
            var a=this.deps.assets.impactHitFrames;
            i>=a.length?this.releaseEffectNode(k,e):(t.spriteFrame=a[i],this.deps.scheduleOnce((function(){
                return s.playImpactHitFrame(e,t,i+1,n)
            }),.035))
        }
    }
    playThunderStrikeFrame(e,t,i,n,s) {
        var a=this;
        if(e.isValid&&this.isAnimationTokenActive(e,s)){
            var o=this.deps.assets.thunderStrikeEffectFrames;
            n>=o.length?l(i).to(this.scaleBattleSeconds(.08),{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                e.isValid&&a.releaseEffectNode(A,e)
            })).start():(t.spriteFrame=o[n],this.deps.scheduleOnce((function(){
                return a.playThunderStrikeFrame(e,t,i,n+1,s)
            }),.09))
        }
    }
    playZhaohunBannerEffectFrame(e,t,i,n,s) {
        var a=this;
        if(e.isValid&&this.isAnimationTokenActive(e,s)){
            var o=this.deps.assets.zhaohunBannerEffectFrames;
            n>=o.length?l(i).to(this.scaleBattleSeconds(.08),{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                e.isValid&&a.releaseEffectNode(P,e)
            })).start():(t.spriteFrame=o[n],this.deps.scheduleOnce((function(){
                return a.playZhaohunBannerEffectFrame(e,t,i,n+1,s)
            }),.052))
        }
    }
    createFloatingDamageNode() {
        var e=new u("FloatingDamage");
        this.deps.ensureTransform(e,180,72);
        var t=e.addComponent(s);
        return t.fontSize=53,t.lineHeight=60,t.color=new n(255,255,255,255),t.horizontalAlign=s.HorizontalAlign.CENTER,t.verticalAlign=s.VerticalAlign.CENTER,this.addLabelOutline(e,3,new n(0,0,0,255)),e.addComponent(a),e
    }
    createStunTextNode() {
        var e=new u("StunText");
        this.deps.ensureTransform(e,74,34);
        var t=e.addComponent(s);
        return t.string="晕眩",t.fontSize=26,t.lineHeight=32,t.color=new n(117,96,255,255),t.horizontalAlign=s.HorizontalAlign.CENTER,t.verticalAlign=s.VerticalAlign.CENTER,this.addLabelOutline(e,3,new n(0,0,0,255)),e.addComponent(a),e
    }
    createPantaoRewardNode() {
        var e=new u("PantaoReward");
        this.deps.ensureTransform(e,118,48),e.addComponent(a);
        var t=new u("PantaoIcon");
        t.setPosition(new o(-38,0,0)),this.deps.ensureTransform(t,28,28),t.addComponent(r).sizeMode=r.SizeMode.CUSTOM,e.addChild(t);
        var i=new u("PantaoText");
        i.setPosition(new o(t.position.x+14+6,0,0)),this.deps.ensureTransform(i,78,48).setAnchorPoint(0,.5);
        var l=i.addComponent(s);
        return l.fontSize=39,l.lineHeight=44,l.color=new n(255,246,214,255),l.horizontalAlign=s.HorizontalAlign.LEFT,l.verticalAlign=s.VerticalAlign.CENTER,this.addLabelOutline(i,3,new n(0,0,0,255)),e.addChild(i),e
    }
    createSpriteEffectNode(e,t,i) {
        var n=new u(e);
        return this.deps.ensureTransform(n,t,i),n.addComponent(r).sizeMode=r.SizeMode.CUSTOM,n.addComponent(a),n
    }
    createDeathSmokeNode() {
        var e=new u("EnemyDeathSmoke");
        this.deps.ensureTransform(e,g,g);
        var t=new u("SmokeSprite");
        return this.deps.ensureTransform(t,g,g),t.addComponent(r).sizeMode=r.SizeMode.CUSTOM,e.addChild(t),e
    }
    createHuaguoshanDeathBlackNode() {
        return this.createSpriteEffectNode("HuaguoshanDeathBlack",52,52)
    }
    addLabelOutline(e,t,i) {
        var n=e.getComponent(s);
        n&&(n.enableOutline=!0,n.outlineColor=i,n.outlineWidth=t)
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releaseEffectNode(e,t) {
        this.animationTokens.delete(t),this.deps.releaseNode(e,t)
    }
    releaseEffectNodeIfTokenActive(e,t,i) {
        t.isValid&&this.isAnimationTokenActive(t,i)&&this.releaseEffectNode(e,t)
    }
    isPoolAtLimit(e,t) {
        return this.deps.getActiveNodeCount(e)>=t
    }
    setNodeLayerRecursive(e,i) {
        e.layer=i;
        for(var n,s=t(m(e)); !(n=s()).done;
        ){
            var a=n.value;
            this.setNodeLayerRecursive(a,i)
        }
    }
    playFloatingTextBounce(e,t,i,n,s,a) {
        var r=this;
        void 0===a&&(a=1);
        var d=this.activateAnimationToken(e);
        e.setScale(new o(.82*a,.82*a,1)),l(e).to(this.scaleBattleSeconds(.12),{
            position:new o(i.x,i.y+34,0),scale:new o(n*a,n*a,1)
        },{
            easing:"backOut"
        }).to(this.scaleBattleSeconds(.2),{
            position:new o(i.x,i.y+14,0),scale:new o(1*a,1*a,1)
        },{
            easing:"quadIn"
        }).to(this.scaleBattleSeconds(.32),{
            position:new o(i.x,i.y-20,0),scale:new o(.96*a,.96*a,1)
        },{
            easing:"quadOut"
        }).start(),l(t).delay(this.scaleBattleSeconds(.26)).to(this.scaleBattleSeconds(.38),{
            opacity:0
        },{
            easing:"quadIn"
        }).call((function(){
            return r.releaseEffectNodeIfTokenActive(s,e,d)
        })).start()
    }
    resolveFloatingDamageFontSize(e) {
        var t=Math.min(120,Math.max(1,Math.floor(e))),i=Math.log(t)/Math.log(120);
        return Math.round(26+27*i)
    }
    playScatteredDamage(e,t,i) {
        var n=this,s=this.activateAnimationToken(e),a=(Math.random()<.5?-1:1)*this.randomRange(12,26),r=this.randomRange(22,36),d=this.randomRange(.24,.31),h=2*r/(d*d),c=h*d,u=a/w,p=new o(i.x+this.randomRange(-3,3),i.y+this.randomRange(-2,2),0),m={
            progress:0
        };
        e.setPosition(p),e.setScale(new o(.68,.68,1)),e.setRotationFromEuler(0,0,0),l(m).to(this.scaleBattleSeconds(w),{
            progress:1
        },{
            easing:"linear",onUpdate:function(){
                if(e.isValid&&n.isAnimationTokenActive(e,s)){
                    var t=m.progress*w;
                    e.setPosition(new o(p.x+u*t,p.y+c*t-.5*h*t*t,0))
                }
            }
        }).call((function(){
            return n.releaseEffectNodeIfTokenActive(E,e,s)
        })).start(),l(e).to(this.scaleBattleSeconds(.12),{
            scale:o.ONE
        },{
            easing:"backOut"
        }).to(this.scaleBattleSeconds(.6),{
            scale:new o(.84,.84,1)
        },{
            easing:"quadIn"
        }).start(),l(t).delay(this.scaleBattleSeconds(.28)).to(this.scaleBattleSeconds(.43999999999999995),{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    randomRange(e,t) {
        return e+Math.random()*(t-e)
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e)
    }
}

const e = BattleBoardEffectsView;
