// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHuaguoshanBossSpineView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, UITransform, Tween, tween, Vec3, Node, sp } from 'cc';

const e = cclegacy;
const s = UITransform;
const i = Tween;
const n = tween;
const o = Vec3;
const a = Node;
const l = sp;

var r = "HuaguoshanBossSpineVisual";
var u = "HuaguoshanBossSpineSkeleton";
var h = "walk";
var c = .045;
var d = {boss_hgs_001:{boundsX:-86.94906,boundsY:-4.567358,sourceWidth:159.0001,sourceHeight:208.9999},boss_hgs_002:{boundsX:-89.79231,boundsY:-1.10919,sourceWidth:155,sourceHeight:154.00005},boss_hgs_004:{boundsX:-97.4358,boundsY:-2.1040535,sourceWidth:140,sourceHeight:161},boss_hgs_005:{boundsX:-87.92997,boundsY:-2.745117,sourceWidth:128.00027,sourceHeight:173.0003},boss_hgs_006:{boundsX:-78.13345,boundsY:-14.88835,sourceWidth:129.0001,sourceHeight:198.9999},boss_hgs_007:{boundsX:-65.98234,boundsY:-6.275192,sourceWidth:121.0001,sourceHeight:191}};

export const HUAGUOSHAN_BOSS_SPINE_VISUAL_NODE = "HuaguoshanBossSpineVisual";

export class BattleHuaguoshanBossSpineView {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.walkingRoots=new WeakSet,this.attackSerials=new WeakMap,this.loopingAttackRoots=new WeakSet,this.nextAttackSerial=0,this.deps=t
    }
    isSpineBoss(t) {
        return!!this.getMetrics(t)
    }
    sync(t,e,s) {
        var i=this.getMetrics(t);
        if(!i)return this.destroy(e),!1;
        var n=this.deps.getSkeletonData(t.bossId);
        if(!n)return this.deps.ensureSkeletonData(t.bossId),!1;
        var o=this.ensureVisualRoot(e,t,n,i);
        return!!o&&(o.setSiblingIndex(Math.max(1,this.deps.getNodeChildCount(e)-2)),this.deps.setNodeLayerRecursive(o,e.layer),this.layoutSkeleton(o,i),this.loopingAttackRoots.has(o)?(this.syncTimeScale(o),!0):!this.attackSerials.has(o)&&this.isBossSkillResting(t)?(this.playRest(o),!0):(this.syncTimeScale(o),this.attackSerials.has(o)||this.walkingRoots.has(o)||this.playWalk(o),!0))
    }
    playLoopingAttack(t,e) {
        if(!this.isSpineBoss(t))return!1;
        var s=this.deps.getChild(e,r);
        if(null==s||!s.isValid)return!1;
        var i=this.getSkeleton(s);
        if(!i)return!1;
        var n=++this.nextAttackSerial;
        return this.attackSerials.set(s,n),this.loopingAttackRoots.add(s),this.walkingRoots.delete(s),this.syncTimeScale(s),this.playAnimation(i,"atk",!0),!0
    }
    stopLoopingAttack(t,e) {
        if(!this.isSpineBoss(t))return!1;
        var s=this.deps.getChild(e,r);
        return!(null==s||!s.isValid||!this.loopingAttackRoots.has(s))&&(this.loopingAttackRoots.delete(s),this.attackSerials.delete(s),this.isBossSkillResting(t)?(this.playRest(s),!0):(this.playWalk(s),!0))
    }
    getVisualHeight(t,e) {
        var i,n;
        if(!this.isSpineBoss(t))return 0;
        var o=this.deps.getChild(e,r),a=null!=(i=null==o||null==(n=o.getComponent(s))?void 0:n.height)?i:0;
        return null!=o&&o.isValid&&a>0?a:0
    }
    playAttack(t,e) {
        var s=this;
        if(!this.isSpineBoss(t))return!1;
        var i=this.deps.getChild(e,r);
        if(null==i||!i.isValid)return!1;
        var n=this.getSkeleton(i);
        if(!n)return!1;
        var o=++this.nextAttackSerial;
        return this.attackSerials.set(i,o),this.walkingRoots.delete(i),this.syncTimeScale(i),this.playAnimation(n,"atk",!1),this.deps.scheduleOnce((function(){
            i.isValid&&s.attackSerials.get(i)===o&&(s.attackSerials.delete(i),s.isBossSkillResting(t)?s.playRest(i):s.playWalk(i))
        }),1.08),!0
    }
    playEnrageShake(t,e) {
        if(!this.isSpineBoss(t))return!1;
        var s=this.deps.getChild(e,r);
        if(null==s||!s.isValid)return!1;
        var a=s.position.clone(),l=s.eulerAngles.clone();
        return i.stopAllByTarget(s),n(s).to(c,{
            position:new o(a.x-8,a.y+5,a.z),eulerAngles:new o(l.x,l.y,l.z-5)
        }).to(c,{
            position:new o(a.x+8,a.y-5,a.z),eulerAngles:new o(l.x,l.y,l.z+5)
        }).to(c,{
            position:a,eulerAngles:l
        }).start(),!0
    }
    destroy(t) {
        var e=this.deps.getChild(t,r);
        null!=e&&e.isValid&&(i.stopAllByTarget(e),e.destroy())
    }
    ensureVisualRoot(t,e,s,i) {
        var n,o,c=this.deps.getChild(t,r),d=c?this.getSkeleton(c):null;
        if(null!=(n=c)&&n.isValid&&(null==d?void 0:d.skeletonData)===s)return this.configureSkeletonAlpha(d),this.prepareRootTransform(c,i),c;
        null!=(o=c)&&o.isValid&&c.destroy(),c=new a(r),this.prepareRootTransform(c,i);
        var p=new a(u);
        c.addChild(p);
        var g=p.addComponent(l.Skeleton);
        return g.skeletonData=s,g.loop=!0,g.animation=h,this.configureSkeletonAlpha(g),t.addChild(c),this.layoutSkeleton(c,i),this.deps.setNodeLayerRecursive(c,t.layer),this.playWalk(c),c
    }
    prepareRootTransform(t,e) {
        var s=this.getDisplayScale(e);
        this.deps.ensureTransform(t,e.sourceWidth*s,150).setAnchorPoint(.5,0),t.setPosition(o.ZERO)
    }
    layoutSkeleton(t,e) {
        var s=this.deps.getChild(t,u);
        if(null!=s&&s.isValid){
            var i=this.getDisplayScale(e),n=i,a=e.boundsX+e.sourceWidth/2;
            s.setScale(new o(n,i,1)),s.setPosition(new o(-n*a,-i*e.boundsY,0))
        }
    }
    playWalk(t) {
        var e=this.getSkeleton(t);
        e&&(this.syncTimeScale(t),this.playAnimation(e,h,!0),this.walkingRoots.add(t))
    }
    playRest(t) {
        var e=this.getSkeleton(t);
        e&&(e.timeScale=0,this.walkingRoots.delete(t))
    }
    syncTimeScale(t) {
        var e=this.getSkeleton(t);
        e&&(e.timeScale=Math.max(.01,this.deps.getBattleSpeedMultiplier()))
    }
    playAnimation(t,e,s) {
        try{
            t.setAnimation(0,e,s)
        }catch(i){
            t.loop=s,t.animation=e
        }
    }
    configureSkeletonAlpha(t) {
        t.premultipliedAlpha=!1
    }
    getSkeleton(t) {
        var e,s;
        return null!=(e=null==(s=this.deps.getChild(t,u))?void 0:s.getComponent(l.Skeleton))?e:null
    }
    getDisplayScale(t) {
        return 150/Math.max(1,t.sourceHeight)
    }
    getMetrics(t) {
        var e,s,i=null==t||null==(e=t.bossId)?void 0:e.trim();
        return i&&null!=(s=d[i])?s:null
    }
    isBossSkillResting(t) {
        var e;
        return(null!=(e=t.bossSkillCastRestTimer)?e:0)>0
    }
}

const t = BattleHuaguoshanBossSpineView;
