// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePlayerUnitViewController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, Color, Node, Sprite, Vec3, UITransform, Tween, tween, Graphics, isValid } from 'cc';
import { BOW_ARROW_WIDTH, BOW_ARROW_HEIGHT, PLAYER_UNIT_PIVOT_NODE, PLAYER_UNIT_SPRITE_NODE, BOW_READY_ARROW_NODE, BOW_READY_ARROW_OFFSET_Y, PLAYER_UNIT_FULL_CANVAS_SPRITE_NODE, BattlePlayerUnitVisualView } from './BattlePlayerUnitVisualView';
import { PLAYER_UNIT_IDLE_ANGLE, BattlePlayerUnitIdleAnimator } from './BattlePlayerUnitIdleAnimator';
import { safeOff, getNodeChildren } from './NodeChildren';
import { BattleHandRules } from './BattleHandRules';
import { BattleBoardNodeLifecycle } from './BattleBoardNodeLifecycle';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const i = cclegacy;
const r = Color;
const o = Node;
const s = Sprite;
const a = Vec3;
const l = UITransform;
const d = Tween;
const u = tween;
const h = Graphics;
const c = isValid;
const p = BOW_ARROW_WIDTH;
const C = BOW_ARROW_HEIGHT;
const g = PLAYER_UNIT_PIVOT_NODE;
const v = PLAYER_UNIT_SPRITE_NODE;
const f = BOW_READY_ARROW_NODE;
const w = BOW_READY_ARROW_OFFSET_Y;
const y = PLAYER_UNIT_FULL_CANVAS_SPRITE_NODE;
const m = BattlePlayerUnitVisualView;
const S = PLAYER_UNIT_IDLE_ANGLE;
const N = BattlePlayerUnitIdleAnimator;
const U = safeOff;
const T = getNodeChildren;
const V = BattleHandRules;
const I = BattleBoardNodeLifecycle;

var P = "PlayerUnitVisual";
var H = "PlayerUnitShadow";
var A = "HeroControlCountdownOverlay";
var _ = new r(120,0,0,155);

export class BattlePlayerUnitViewController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.idleCallbacks=new Map,this.controlCountdowns=new Map,this.visuals=void 0,this.idle=void 0,this.nextControlCountdownSerial=1,this.deps=e,this.visuals=new m((function(e,n,i){
            return t.deps.ensureTransform(e,n,i)
        }),(function(e){
            return t.deps.getPlayerUnitSpriteFrame(e)
        }),(function(e){
            return t.deps.getPlayerUnitAnimationFrames(e)
        }),(function(){
            return t.deps.getBowArrowSpriteFrame()
        }),(function(){
            return t.deps.getSleepZSpriteFrame()
        }),(function(e){
            return t.deps.ensurePlayerUnitSpriteFrame(e)
        }),(function(){
            return t.deps.ensureBowArrowSpriteFrame()
        }),(function(){
            return t.deps.ensureSleepZSpriteFrame()
        }),(function(e){
            return t.deps.getHeroComposeLevel(e)
        }),S),this.idle=new N({
            getPivot:function(e){
                return t.getPivot(e)
            },getSprite:function(e){
                return t.getSprite(e)
            },getPivotIdlePosition:function(e){
                return t.getPivotIdlePosition(e)
            },getSpriteIdlePosition:function(e){
                return t.visuals.getSpriteIdlePosition(e)
            },scheduleIdleGesture:function(e,n){
                return t.scheduleIdleGesture(e,n)
            },restartIdle:function(e,n){
                return t.restartIdle(e,n)
            }
        })
    }
    clearIdleCallbacks() {
        for(var e,n=t(this.idleCallbacks.values()); !(e=n()).done;
        ){
            var i=e.value;
            this.deps.unschedule(i)
        }this.idleCallbacks.clear(),this.clearHeroControlCountdowns()
    }
    createVisualNode(e) {
        return this.visuals.create(e)
    }
    getSpriteKey(e) {
        return this.visuals.getSpriteKey(e)
    }
    createBowReadyArrowNode() {
        return this.visuals.createBowReadyArrow()
    }
    createBowArrowNode() {
        var e=new o("BowArrow");
        this.deps.ensureTransform(e,p,C);
        var t=e.addComponent(s);
        return t.spriteFrame=this.deps.getBowArrowSpriteFrame(),t.sizeMode=s.SizeMode.CUSTOM,e
    }
    createShadowNode() {
        var e=new o(H);
        this.deps.ensureTransform(e,58,22),e.setPosition(new a(0,-24,0));
        var t=this.deps.getUnitShadowSpriteFrame();
        if(t){
            var n=e.addComponent(s);
            n.spriteFrame=t,n.sizeMode=s.SizeMode.CUSTOM
        }else this.deps.ensureUnitShadowSpriteFrame();
        return e
    }
    ensureShadowNode(e) {
        var t,n=null!=(t=this.getChild(e,H))?t:this.createShadowNode();
        return n.parent||e.addChild(n),n
    }
    syncShadowNode(e,t) {
        var n=this.getChild(t,H);
        return V.shouldShowUnitShadow(e)?this.ensureShadowNode(t):(this.destroyNode(n),null)
    }
    bindDrag(e,t) {
        var n=this;
        U(e,o.EventType.TOUCH_START),U(e,o.EventType.TOUCH_MOVE),U(e,o.EventType.TOUCH_END),U(e,o.EventType.TOUCH_CANCEL),e.on(o.EventType.TOUCH_START,(function(i){
            return n.deps.onDragStart(t,e,i)
        })),e.on(o.EventType.TOUCH_MOVE,(function(i){
            return n.deps.onDragMove(t,e,i)
        })),e.on(o.EventType.TOUCH_END,(function(i){
            return n.deps.onDragEnd(t,e,i)
        })),e.on(o.EventType.TOUCH_CANCEL,(function(i){
            return n.deps.onDragEnd(t,e,i)
        }))
    }
    getPivot(e) {
        return this.getChild(this.getChild(e,P),g)
    }
    getSprite(e) {
        return this.getChild(this.getPivot(e),v)
    }
    getPivotIdlePosition(e) {
        return this.visuals.getPivotIdlePosition(e)
    }
    getBowReadyArrowNode(e) {
        var t=this.getChild(this.deps.getUnitNode(e.uid),P),n=this.getChild(t,g),i=this.getChild(n,v);
        return this.getChild(i,f)
    }
    getBowArrowStartPosition(e) {
        var t=this.deps.getUnitsLayer();
        if(!t)return this.deps.getUnitPosition(e);
        var n=this.getSprite(this.deps.getUnitNode(e.uid)),i=null==n?void 0:n.getComponent(l),r=t.getComponent(l);
        if(!i||!r)return this.deps.getUnitPosition(e);
        var o=i.convertToWorldSpaceAR(new a(0,w,0));
        return r.convertToNodeSpaceAR(o)
    }
    setSpriteMirror(e,t) {
        var n=this.getSprite(this.deps.getUnitNode(e.uid));
        n&&n.setScale(new a(t,1,1))
    }
    startIdle(e,t,n) {
        void 0===n&&(n=null),this.stopIdle(e.uid,t),this.idle.start(e,t,n)
    }
    stopIdle(e,t) {
        var n=this.idleCallbacks.get(e);
        n&&(this.deps.unschedule(n),this.idleCallbacks.delete(e)),this.idle.stop(t)
    }
    resetVisualState(e,t) {
        this.idle.reset(e,t),this.normalizeHeroCharTextScale(e,t)
    }
    restartIdle(e,t) {
        void 0===t&&(t=null);
        var n=this.deps.getUnitNode(e.uid);
        n&&"monster"!==e.side&&this.startIdle(e,n,t)
    }
    syncActiveVisuals(e,t) {
        this.startIdle(e,t),this.updateHeroCharSleepVisual(e,t),this.syncHeroControlCountdownVisual(e,t),this.normalizeHeroCharTextScale(e,t)
    }
    showHeroControlCountdown(e,t,i,r) {
        var o=this.deps.getRuntimeUnit(e),s=this.deps.getUnitNode(e);
        if(o&&null!=s&&s.isValid&&"player"===o.side&&"hero_char"===o.unitClass&&!(i<=0)){
            this.clearHeroControlCountdown(e);
            var a=this.nextControlCountdownSerial;
            this.nextControlCountdownSerial+=1;
            var l={
                serial:a,totalDurationSeconds:i,progress:{
                    ratio:1
                },targetCells:null==r?void 0:r.map((function(e){
                    return n({

                    },e)
                }))
            };
            this.controlCountdowns.set(e,l),this.syncHeroControlCountdownVisual(o,s),this.playHeroControlCountdownTween(e,a,l)
        }
    }
    refreshHeroControlCountdowns() {
        for(var e=0,t=Array.from(this.controlCountdowns.entries()); e<t.length;
        e++){
            var n=t[e],i=n[0],r=n[1],o=this.deps.getRuntimeUnit(i),s=this.deps.getUnitNode(i);
            o&&null!=s&&s.isValid&&"player"===o.side?this.syncHeroControlCountdownVisual(o,s,r):this.clearHeroControlCountdown(i)
        }
    }
    clearHeroControlCountdown(e) {
        var t=this.controlCountdowns.get(e);
        t&&(d.stopAllByTarget(t.progress),this.controlCountdowns.delete(e));
        var n=this.deps.getUnitNode(e),i=this.getChild(n,A);
        this.destroyNode(i)
    }
    clearHeroControlCountdowns() {
        for(var e,n=t(this.controlCountdowns.entries()); !(e=n()).done;
        ){
            var i=e.value,r=i[0],o=i[1];
            d.stopAllByTarget(o.progress);
            var s=this.getChild(this.deps.getUnitNode(r),A);
            this.destroyNode(s)
        }this.controlCountdowns.clear()
    }
    refreshBowReadyArrows() {
        var e=this.deps.getBowArrowSpriteFrame();
        if(e)for(var n,i=t(this.deps.getUnitEntries()); !(n=i()).done;
        ){
            var r,o=n.value,a=o[0],l=o[1],d=this.deps.getRuntimeUnit(a);
            if(d&&"bow"===d.type&&"monster"!==d.side){
                var u=this.getBowReadyArrowNode(d);
                if(!u){
                    var h=this.getSprite(l);
                    if(!h)continue;
                    u=this.createBowReadyArrowNode(),h.addChild(u)
                }var c=null!=(r=u.getComponent(s))?r:u.addComponent(s);
                c.spriteFrame=e,c.sizeMode=s.SizeMode.CUSTOM
            }
        }
    }
    refreshHeroCharSleepVisuals() {
        for(var e,n=t(this.deps.getUnitEntries()); !(e=n()).done;
        ){
            var i=e.value,r=i[0],o=i[1],s=this.deps.getRuntimeUnit(r);
            s&&"player"===s.side&&this.updateHeroCharSleepVisual(s,o)
        }
    }
    playHeroCharActivation(e) {
        var t=this.deps.getRuntimeUnit(e),n=this.deps.getUnitNode(e);
        if(!t||null==n||!n.isValid||"player"!==t.side||"hero_char"!==t.unitClass)return!1;
        var i=this.getSprite(n);
        return!(null==i||!i.isValid)&&(this.visuals.playHeroCharActivation(i),!0)
    }
    refreshPlayerUnitVisuals(e) {
        for(var n,i=t(this.deps.getUnitEntries()); !(n=i()).done;
        ){
            var r=n.value,o=r[0],s=r[1],a=this.deps.getRuntimeUnit(o);
            null!=s&&s.isValid&&a&&"monster"!==a.side&&this.visuals.getSpriteKey(a)===e&&(this.hasCurrentVisualSpriteFrame(s,a,e)||this.refreshPlayerUnitVisualNode(o,s,a))
        }
    }
    refreshHeroCharVisuals() {
        for(var e,n=t(this.deps.getUnitEntries()); !(e=n()).done;
        ){
            var i=e.value,r=i[0],o=i[1],s=this.deps.getRuntimeUnit(r);
            if(null!=o&&o.isValid&&s&&"player"===s.side&&"hero_char"===s.unitClass){
                var a=this.visuals.getSpriteKey(s);
                this.deps.getPlayerUnitSpriteFrame(a)?this.hasCurrentVisualSpriteFrame(o,s,a)||this.refreshPlayerUnitVisualNode(r,o,s):this.deps.ensurePlayerUnitSpriteFrame(a)
            }
        }
    }
    hasCurrentVisualSpriteFrame(e,n,i) {
        var r,o,a,l=this.deps.getPlayerUnitSpriteFrame(i);
        if(!l)return!1;
        for(var d,u=null,h=t(T(e)); !(d=h()).done;
        ){
            var c=d.value;
            if(c.name===P){
                if(u)return!1;
                u=c
            }
        }if(!u)return!1;
        var p=this.getChild(u,g),C=this.getChild(p,v),f="hero_char"===n.unitClass?null!=(r=null==(o=this.getChild(C,y))?void 0:o.getComponent(s))?r:null:null!=(a=null==C?void 0:C.getComponent(s))?a:null,w=this.deps.getPlayerUnitAnimationFrames(i);
        return!(null==f||!f.spriteFrame||!w.includes(f.spriteFrame))||(null==f?void 0:f.spriteFrame)===l
    }
    refreshPlayerUnitVisualNode(e,t,n) {
        this.stopIdle(e,t),this.destroyPlayerUnitVisualNodes(t),this.syncShadowNode(n,t);
        var i=this.createVisualNode(n);
        null!=i&&i.isValid&&t.isValid&&(t.addChild(i),this.syncActiveVisuals(n,t))
    }
    destroyPlayerUnitVisualNodes(e) {
        for(var n,i=t(T(e)); !(n=i()).done;
        ){
            var r=n.value;
            r.name===P&&(I.stopTweensRecursive(r),r.removeFromParent(),r.destroy())
        }
    }
    scheduleIdleGesture(e,t) {
        var n=this,i=function(){
            return n.playIdleGesture(e)
        };
        this.idleCallbacks.set(e.uid,i),this.deps.scheduleOnce(i,t)
    }
    playIdleGesture(e) {
        var t=this.deps.getUnitNode(e.uid);
        t&&this.idle.playGesture(e,t)
    }
    updateHeroCharSleepVisual(e,t) {
        var n=this.getSprite(t),i="player"===e.side&&"hero_char"===e.unitClass&&!this.deps.isHeroComposeAttacker(e);
        this.visuals.applySleepVisual(n,i)
    }
    playHeroControlCountdownTween(e,t,n) {
        var i=this;
        u(n.progress).to(Math.max(.1,n.totalDurationSeconds),{
            ratio:0
        },{
            onUpdate:function(){
                var n=i.controlCountdowns.get(e);
                if(n&&n.serial===t){
                    var r=i.deps.getRuntimeUnit(e),o=i.deps.getUnitNode(e);
                    r&&null!=o&&o.isValid&&"player"===r.side?i.syncHeroControlCountdownVisual(r,o,n):i.clearHeroControlCountdown(e)
                }
            }
        }).call((function(){
            var n=i.controlCountdowns.get(e);
            (null==n?void 0:n.serial)===t&&i.clearHeroControlCountdown(e)
        })).start()
    }
    syncHeroControlCountdownVisual(e,t,n) {
        var i;
        if(void 0===n&&(n=this.controlCountdowns.get(e.uid)),n&&"player"===e.side&&"hero_char"===e.unitClass){
            var r=this.getHeroControlCountdownBounds(e,n);
            if(r){
                var o=this.ensureHeroControlCountdownNode(t),s=Math.max(1,r.width-0),l=Math.max(1,r.height-0);
                this.deps.ensureTransform(o,s,l).setAnchorPoint(.5,.5),o.setPosition(new a(r.center.x-t.position.x,r.center.y-t.position.y,10)),o.setSiblingIndex(Math.max(0,this.getNodeChildCount(t)-1));
                var d=null!=(i=o.getComponent(h))?i:o.addComponent(h);
                d.clear();
                var u=this.getHeroControlCountdownRemainingRatio(n),c=l>s,p=c?s:s*u,C=c?l*u:l,g=-s/2,v=-l/2;
                d.fillColor=_,d.rect(g,v,p,C),d.fill(),this.destroyNode(this.getChild(o,"HeroControlCountdownLabel"))
            }
        }
    }
    getHeroControlCountdownBounds(e,n) {
        var i,r=this.deps.getUnitCells(e),o=r.length>1?r:null!=(i=n.targetCells)&&i.length?n.targetCells:r;
        if(0===o.length)return null;
        for(var s,l=this.deps.getCellSize(),d=Math.max(1,l.width)/2,u=Math.max(1,l.height)/2,h=Number.POSITIVE_INFINITY,c=Number.NEGATIVE_INFINITY,p=Number.POSITIVE_INFINITY,C=Number.NEGATIVE_INFINITY,g=t(o); !(s=g()).done;
        ){
            var v=s.value,f=this.deps.getCellPosition(v);
            h=Math.min(h,f.x-d),c=Math.max(c,f.x+d),p=Math.min(p,f.y-u),C=Math.max(C,f.y+u)
        }return Number.isFinite(h)&&Number.isFinite(c)&&Number.isFinite(p)&&Number.isFinite(C)?{
            center:new a((h+c)/2,(p+C)/2,0),width:Math.max(1,c-h),height:Math.max(1,C-p)
        }:null
    }
    ensureHeroControlCountdownNode(e) {
        var t=this.getChild(e,A);
        return t||((t=new o(A)).layer=e.layer,e.addChild(t)),t.active=!0,t.layer=e.layer,t
    }
    getHeroControlCountdownRemainingRatio(e) {
        return Math.max(0,Math.min(1,e.progress.ratio))
    }
    getNodeChildCount(e) {
        return null!=e&&e.isValid?T(e).length:0
    }
    normalizeHeroCharTextScale(e,t) {
        if("hero_char"===e.unitClass&&null!=t&&t.isValid){
            var n=this.getChild(t,P),i=this.getChild(n,g),r=this.getChild(i,v);
            null==n||n.setScale(a.ONE),null==i||i.setScale(a.ONE),null==r||r.setScale(a.ONE)
        }
    }
    destroyNode(e) {
        c(e,!0)&&e.destroy()
    }
    getChild(e,t) {
        var n;
        return null!=e&&e.isValid&&null!=(n=T(e).find((function(e){
            return e.name===t
        })))?n:null
    }
}

const e = BattlePlayerUnitViewController;
