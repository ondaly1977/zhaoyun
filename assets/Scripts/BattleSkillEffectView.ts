// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSkillEffectView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Vec3, Sprite, UIOpacity, tween, Node } from 'cc';
import { BattleBoardTweens } from './BattleBoardTweens';

const t = cclegacy;
const i = Tween;
const n = Vec3;
const s = Sprite;
const a = UIOpacity;
const o = tween;
const u = Node;
const r = BattleBoardTweens;

var l = "DizzyEffect";
var d = "LevelUpCompose";
var f = "ShenfengEffect";
var p = 1.15;
var c = "KunxianEffect";
var h = "BurningEffect";

export class BattleSkillEffectView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.activeDizzyEffects=new Map,this.activeKunxianEffects=new Map,this.activeBurningEffects=new Map,this.animationTokens=new WeakMap,this.nextAnimationToken=1,this.deps=e
    }
    playOnUnit(e,t) {
        "dizzy"!==e?"levelup"!==e?"shenfeng"!==e?"kunxian"!==e?"burning"===e&&this.playBurning(t):this.playKunxian(t):this.playShenfeng(t):this.playLevelUp(t):this.playDizzy(t)
    }
    syncUnitStatusEffects(e) {
        var t,i,n=this.getCurrentLiveUnit(e.uid);
        n?((null!=(t=n.stunTimer)?t:0)>0?"shenfeng"===n.stunEffect?(this.stopDizzy(e.uid),this.stopKunxian(e.uid),this.playShenfeng(n)):"kunxian"===n.stunEffect?(this.stopDizzy(e.uid),this.playKunxian(n)):(this.stopKunxian(e.uid),this.playDizzy(n)):(this.stopDizzy(e.uid),this.stopKunxian(e.uid)),(null!=(i=n.burnTimer)?i:0)>0?this.playBurning(n):this.stopBurning(e.uid)):this.stopUnitEffects(e.uid)
    }
    stopUnitEffects(e) {
        this.stopDizzy(e),this.stopKunxian(e),this.stopBurning(e)
    }
    playDizzy(e) {
        var t=this,i=this.getCurrentStunUnit(e.uid,"dizzy");
        if(i){
            var n,s=this.activeDizzyEffects.get(e.uid);
            if(null!=s&&s.isValid)return this.updateEffectPosition(s,i,.88),void(null!=(n=s.parent)&&n.isValid&&s.setSiblingIndex(this.deps.getNodeChildCount(s.parent)-1));
            var a=this.deps.assets.dizzyEffectSpriteFrame;
            a?this.playDizzyLoop(i,a):this.deps.assets.ensureDizzyEffectSpriteFrame((function(){
                return t.playDizzyByUid(e.uid)
            }))
        }else this.stopDizzy(e.uid)
    }
    stopDizzy(e) {
        var t=this.activeDizzyEffects.get(e);
        this.activeDizzyEffects.delete(e),null!=t&&t.isValid&&(i.stopAllByTarget(t),this.releaseEffectNode(l,t))
    }
    playKunxian(e) {
        var t=this,i=this.getCurrentStunUnit(e.uid,"kunxian");
        if(i){
            var n,s=this.activeKunxianEffects.get(e.uid);
            if(null!=s&&s.isValid)return this.updateEffectPosition(s,i,.48),void(null!=(n=s.parent)&&n.isValid&&s.setSiblingIndex(this.deps.getNodeChildCount(s.parent)-1));
            var a=this.deps.assets.kunxianEffectSpriteFrame;
            a?this.playKunxianLoop(i,a):this.deps.assets.ensureKunxianEffectSpriteFrame((function(){
                return t.playKunxianByUid(e.uid)
            }))
        }else this.stopKunxian(e.uid)
    }
    stopKunxian(e) {
        var t=this.activeKunxianEffects.get(e);
        this.activeKunxianEffects.delete(e),null!=t&&t.isValid&&(i.stopAllByTarget(t),this.releaseEffectNode(c,t))
    }
    playBurning(e) {
        var t=this,i=this.getCurrentBurningUnit(e.uid);
        if(i){
            var n,s=this.activeBurningEffects.get(e.uid);
            if(null!=s&&s.isValid)return this.updateEffectPosition(s,i,.94),void(null!=(n=s.parent)&&n.isValid&&s.setSiblingIndex(this.deps.getNodeChildCount(s.parent)-1));
            var a=this.deps.assets.burningEffectFrames;
            0!==a.length?this.playBurningLoop(i,a[0]):this.deps.assets.ensureBurningEffectFrames((function(){
                return t.playBurningByUid(e.uid)
            }))
        }else this.stopBurning(e.uid)
    }
    stopBurning(e) {
        var t=this.activeBurningEffects.get(e);
        this.activeBurningEffects.delete(e),null!=t&&t.isValid&&(i.stopAllByTarget(t),this.releaseEffectNode(h,t))
    }
    playBurningLoop(e,t) {
        var i,o=this,u=this.deps.getUnitsLayer(),r=this.deps.getLayout();
        if(u&&r){
            var l=this.deps.acquireNode(h,(function(){
                return o.createFrameEffectNode("BurningEffect",t)
            }));
            l.name="BurningEffect_"+e.uid,l.setScale(new n(.72,.72,1)),this.updateEffectPosition(l,e,.94),this.deps.ensureTransform(l,t.originalSize.width||1,t.originalSize.height||1);
            var d=l.getComponent(s);
            (null!=(i=l.getComponent(a))?i:l.addComponent(a)).opacity=255,u.addChild(l),l.setSiblingIndex(this.deps.getNodeChildCount(u)-1),this.activeBurningEffects.set(e.uid,l),this.playBurningFrame(e.uid,l,d,0,this.activateAnimationToken(l))
        }
    }
    playBurningFrame(e,t,i,n,s) {
        var a,o=this;
        if(t.isValid&&null!=(a=t.parent)&&a.isValid&&this.activeBurningEffects.get(e)===t&&this.isAnimationTokenActive(t,s)){
            var u=this.deps.assets.burningEffectFrames;
            0!==u.length&&(i.spriteFrame=u[n%u.length],this.deps.scheduleOnce((function(){
                return o.playBurningFrame(e,t,i,n+1,s)
            }),.08))
        }
    }
    playKunxianLoop(e,t) {
        var u,r,l=this,d=this.deps.getUnitsLayer(),f=this.deps.getLayout();
        if(d&&f){
            var p=this.deps.acquireNode(c,(function(){
                return l.createStaticEffectNode("KunxianEffect")
            }));
            p.name="KunxianEffect_"+e.uid,this.deps.ensureTransform(p,70,70),this.updateEffectPosition(p,e,.48),p.setScale(new n(1,1,1));
            var h=null!=(u=p.getComponent(s))?u:p.addComponent(s);
            h.spriteFrame=t,h.sizeMode=s.SizeMode.CUSTOM,(null!=(r=p.getComponent(a))?r:p.addComponent(a)).opacity=255,d.addChild(p),p.setSiblingIndex(this.deps.getNodeChildCount(d)-1),this.activeKunxianEffects.set(e.uid,p),this.playKunxianBindSqueeze(e),i.stopAllByTarget(p),o(p).repeatForever(o().to(.5,{
                scale:new n(1.16,1.16,1)
            },{
                easing:"sineInOut"
            }).to(.5,{
                scale:new n(1,1,1)
            },{
                easing:"sineInOut"
            })).start()
        }
    }
    playKunxianBindSqueeze(e) {
        var t=this;
        if("monster"===e.side){
            var s=this.deps.getUnitNode(e.uid),a=null==s?void 0:s.getChildByName("EnemyRockRoot");
            if(null!=a&&a.isValid){
                var u="boss"===e.monsterLabel||"monster_boss_001"===e.configId;
                u||this.deps.stopEnemyRocking(a);
                var l=a.position.clone();
                i.stopAllByTarget(a),a.setRotationFromEuler(0,0,0),a.setPosition(l),a.setScale(new n(1,1,1)),o(a).to(.08,{
                    scale:new n(.72,1.12,1)
                },{
                    easing:"quadOut"
                }).to(.09,{
                    scale:new n(1.08,.96,1)
                },{
                    easing:"quadInOut"
                }).to(.08,{
                    scale:new n(.88,1.04,1)
                },{
                    easing:"quadOut"
                }).call((function(){
                    a.isValid&&(a.setPosition(l),u?r.startEnemyBreathing(a):t.deps.startEnemyRocking(a))
                })).start()
            }
        }
    }
    playLevelUp(e) {
        var t,u,r=this,l=this.deps.getLayout();
        if(l){
            var f=this.deps.getUnitsLayer();
            if(f){
                var p=this.deps.assets.levelUpComposeEffectFrames;
                if(0!==p.length){
                    var c=this.deps.getUnitNode(e.uid),h=null!=(t=null==c?void 0:c.position)?t:this.deps.getUnitPosition(e);
                    null!=c&&c.isValid&&(i.stopAllByTarget(c),c.setScale(n.ONE),o(c).to(.08,{
                        scale:new n(1.28,1.28,1)
                    },{
                        easing:"quadOut"
                    }).to(.09,{
                        scale:new n(.92,1.12,1)
                    },{
                        easing:"quadInOut"
                    }).to(.1,{
                        scale:n.ONE
                    },{
                        easing:"backOut"
                    }).start());
                    var g=p[0],y=this.deps.acquireNode(d,(function(){
                        return r.createLevelUpComposeNode(g)
                    }));
                    y.name="LevelUpCompose_"+e.uid,y.setPosition(new n(h.x,h.y+0*l.cellHeight+0,0)),y.setScale(new n(1,1,1)),this.deps.ensureTransform(y,86,86);
                    var v=null!=(u=y.getComponent(a))?u:y.addComponent(a),m=y.getComponent(s);
                    v.opacity=255,f.addChild(y),y.setSiblingIndex(this.deps.getNodeChildCount(f)-1),this.playLevelUpComposeFrame(y,m,v,0,this.activateAnimationToken(y))
                }else this.deps.assets.ensureLevelUpComposeEffectFrames((function(){
                    return r.playLevelUp(e)
                }))
            }
        }
    }
    playLevelUpComposeFrame(e,t,i,s,a) {
        var u=this;
        if(e.isValid&&this.isAnimationTokenActive(e,a)){
            var r=this.deps.assets.levelUpComposeEffectFrames;
            s>=r.length?o(i).to(.08,{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                e.isValid&&u.releaseEffectNode(d,e)
            })).start():(t.spriteFrame=r[s],i.opacity=0===s?0:255,e.setScale(new n(1,1,1)),this.deps.scheduleOnce((function(){
                return u.playLevelUpComposeFrame(e,t,i,s+1,a)
            }),.045))
        }
    }
    playShenfeng(e) {
        var t,i,o=this,u=this.getCurrentStunUnit(e.uid,"shenfeng");
        if(u){
            var r=this.deps.getLayout(),l=this.deps.getUnitsLayer();
            if(r&&l){
                var d=this.deps.assets.shenfengEffectFrames;
                if(0!==d.length){
                    var c=this.deps.getUnitNode(u.uid),h=null!=(t=null==c?void 0:c.position)?t:this.deps.getUnitPosition(u),g=d[0],y=this.deps.acquireNode(f,(function(){
                        return o.createFrameEffectNode("ShenfengEffect",g)
                    }));
                    y.name="ShenfengEffect_"+u.uid,y.setPosition(new n(h.x,h.y+.48*r.cellHeight,0)),y.setScale(new n(p,p,1)),this.deps.ensureTransform(y,g.originalSize.width||1,g.originalSize.height||1);
                    var v=y.getComponent(s),m=null!=(i=y.getComponent(a))?i:y.addComponent(a);
                    m.opacity=255,l.addChild(y),y.setSiblingIndex(this.deps.getNodeChildCount(l)-1),this.playShenfengFrame(y,v,m,0,this.activateAnimationToken(y))
                }else this.deps.assets.ensureShenfengEffectFrames((function(){
                    return o.playShenfengByUid(e.uid)
                }))
            }
        }
    }
    playShenfengFrame(e,t,i,s,a) {
        var u=this;
        if(e.isValid&&this.isAnimationTokenActive(e,a)){
            var r=this.deps.assets.shenfengEffectFrames;
            s>=r.length?o(i).to(.08,{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                e.isValid&&u.releaseEffectNode(f,e)
            })).start():(t.spriteFrame=r[s],e.setScale(new n(p,p,1)),this.deps.scheduleOnce((function(){
                return u.playShenfengFrame(e,t,i,s+1,a)
            }),.04))
        }
    }
    playDizzyLoop(e,t) {
        var u,r,d=this,f=this.deps.getUnitsLayer(),p=this.deps.getLayout();
        if(f&&p){
            var c=this.deps.acquireNode(l,(function(){
                return d.createStaticEffectNode("DizzyEffect")
            }));
            c.name="DizzyEffect_"+e.uid,this.deps.ensureTransform(c,64,64),this.updateEffectPosition(c,e,.88),c.setRotationFromEuler(0,0,-12);
            var h=null!=(u=c.getComponent(s))?u:c.addComponent(s);
            h.spriteFrame=t,h.sizeMode=s.SizeMode.CUSTOM,(null!=(r=c.getComponent(a))?r:c.addComponent(a)).opacity=255,f.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(f)-1),this.activeDizzyEffects.set(e.uid,c),i.stopAllByTarget(c),o(c).repeatForever(o().to(.08,{
                eulerAngles:new n(0,0,12)
            },{
                easing:"sineInOut"
            }).to(.08,{
                eulerAngles:new n(0,0,-12)
            },{
                easing:"sineInOut"
            })).start()
        }
    }
    playDizzyByUid(e) {
        var t=this.getCurrentStunUnit(e,"dizzy");
        t?this.playDizzy(t):this.stopDizzy(e)
    }
    playKunxianByUid(e) {
        var t=this.getCurrentStunUnit(e,"kunxian");
        t?this.playKunxian(t):this.stopKunxian(e)
    }
    playBurningByUid(e) {
        var t=this.getCurrentBurningUnit(e);
        t?this.playBurning(t):this.stopBurning(e)
    }
    playShenfengByUid(e) {
        var t=this.getCurrentStunUnit(e,"shenfeng");
        t&&this.playShenfeng(t)
    }
    getCurrentStunUnit(e,t) {
        var i,n=this.getCurrentLiveUnit(e);
        return!n||(null!=(i=n.stunTimer)?i:0)<=0?null:"dizzy"===t?"shenfeng"===n.stunEffect||"kunxian"===n.stunEffect?null:n:n.stunEffect===t?n:null
    }
    getCurrentBurningUnit(e) {
        var t,i=this.getCurrentLiveUnit(e);
        return i&&(null!=(t=i.burnTimer)?t:0)>0?i:null
    }
    getCurrentLiveUnit(e) {
        var t=this.deps.getRuntimeUnit(e);
        if(!t||t.hp<=0)return null;
        var i=this.deps.getUnitNode(e);
        return null!=i&&i.isValid?t:null
    }
    updateEffectPosition(e,t,i) {
        var s,a=this.deps.getLayout();
        if(a&&e.isValid){
            var o=this.deps.getUnitNode(t.uid),u=null!=(s=null==o?void 0:o.position)?s:this.deps.getUnitPosition(t);
            e.setPosition(new n(u.x,u.y+a.cellHeight*i,0))
        }
    }
    createLevelUpComposeNode(e) {
        return this.createFrameEffectNode("LevelUpCompose",e)
    }
    createFrameEffectNode(e,t) {
        var i=new u(e),n=i.addComponent(s);
        return n.spriteFrame=t,n.sizeMode=s.SizeMode.CUSTOM,i.addComponent(a),i
    }
    createStaticEffectNode(e) {
        var t=new u(e);
        return t.addComponent(s).sizeMode=s.SizeMode.CUSTOM,t.addComponent(a),t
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
}

const e = BattleSkillEffectView;
