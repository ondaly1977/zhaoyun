// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy, Tween, Vec3, UIOpacity, Sprite, Node, UITransform, tween } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { BattleBoardBowAttackAnimator } from './BattleBoardBowAttackAnimator';
import { BattleBoardHammerAttackAnimator } from './BattleBoardHammerAttackAnimator';
import { BattleHeroMagicAttackAnimator } from './BattleHeroMagicAttackAnimator';
import { BattleHeroWeaponAttackAnimator } from './BattleHeroWeaponAttackAnimator';
import { BattleBoardMeleeAttackAnimator } from './BattleBoardMeleeAttackAnimator';
import { AttackMotionRegistry } from './AttackMotionRegistry';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';
import { HERO_DEFAULT_WEAPON_NODE, isHeroDefaultWeaponSmallIdle, getHeroDefaultWeaponDisplayScale, HERO_DEFAULT_WEAPON_HEIGHT } from './BattleHeroComposeFrameView';
import { PLAYER_UNIT_IDLE_GESTURE_DELAY_AFTER_ATTACK, SPEAR_THRUST_HIT_POOL_KEY, SPEAR_THRUST_HIT_TEXTURE_ANGLE_OFFSET, WEAPON_ARC_SWING_POOL_KEY, WEAPON_ARC_SWING_TEXTURE_ANGLE_OFFSET, SPEAR_THRUST_HIT_FRAME_SECONDS, WEAPON_ARC_SWING_FRAME_SECONDS, SPEAR_THRUST_HIT_WIDTH, SPEAR_THRUST_HIT_HEIGHT, WEAPON_ARC_SWING_SIZE, HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE } from './BattleBoardAttackTuning';

const e = extendsHelper;
const a = cclegacy;
const n = Tween;
const o = Vec3;
const i = UIOpacity;
const r = Sprite;
const s = Node;
const l = UITransform;
const c = tween;
const u = BattleAttackGeometry;
const p = BattleBoardBowAttackAnimator;
const d = BattleBoardHammerAttackAnimator;
const h = BattleHeroMagicAttackAnimator;
const A = BattleHeroWeaponAttackAnimator;
const f = BattleBoardMeleeAttackAnimator;
const g = AttackMotionRegistry;
const m = TANGSENG_HERO_UNIT_ID;
const k = HERO_DEFAULT_WEAPON_NODE;
const S = isHeroDefaultWeaponSmallIdle;
const H = getHeroDefaultWeaponDisplayScale;
const y = HERO_DEFAULT_WEAPON_HEIGHT;
const _ = PLAYER_UNIT_IDLE_GESTURE_DELAY_AFTER_ATTACK;
const w = SPEAR_THRUST_HIT_POOL_KEY;
const T = SPEAR_THRUST_HIT_TEXTURE_ANGLE_OFFSET;
const v = WEAPON_ARC_SWING_POOL_KEY;
const M = WEAPON_ARC_SWING_TEXTURE_ANGLE_OFFSET;
const P = SPEAR_THRUST_HIT_FRAME_SECONDS;
const B = WEAPON_ARC_SWING_FRAME_SECONDS;
const E = SPEAR_THRUST_HIT_WIDTH;
const C = SPEAR_THRUST_HIT_HEIGHT;
const D = WEAPON_ARC_SWING_SIZE;
const W = HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE;

export class BattleBoardAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        var e=this;
        this.attackIds=new Map,this.bowAttacks=void 0,this.hammerAttacks=void 0,this.heroMagicAttacks=void 0,this.heroWeaponAttacks=void 0,this.meleeAttacks=void 0,this.attackMotions=new g,this.animationTokens=new WeakMap,this.attackVisualDiagnosticLoggedUids=new Set,this.missingUnitNodeDiagnosticLoggedUids=new Set,this.missingPivotDiagnosticLoggedUids=new Set,this.nextAnimationToken=1,this.deps=t,this.bowAttacks=new p(t,{
            isCurrentAttack:function(t,a){
                return e.isCurrentAttack(t,a)
            },getNearestAngle:function(t,a){
                return e.getNearestAngle(t,a)
            },restartIdleIfCurrent:function(t,a){
                return e.restartIdleIfCurrent(t,a)
            },playHeroTextPulse:function(t,a,n,o,i){
                return e.playHeroDefaultSpearTextPulse(t,a,n,o,i)
            },playVisualReturnOnShortestAngle:function(t,a,n,o,i,r,s,l,c,u){
                e.playVisualReturnOnShortestAngle(t,a,n,o,i,r,s,l,c,u)
            }
        }),this.hammerAttacks=new d(t,{
            getAngleToward:function(t,a){
                return e.getAngleToward(t,a)
            },getHorizontalAttackDirection:function(t,a){
                return e.getHorizontalAttackDirection(t,a)
            },getNearestAngle:function(t,a){
                return e.getNearestAngle(t,a)
            },getHeroDefaultWeaponBasePosition:function(t,a){
                return e.getHeroDefaultWeaponBasePosition(t,a)
            },restoreHeroDefaultWeaponAttackScale:function(t,a){
                return e.restoreHeroDefaultWeaponAttackScale(t,a)
            },restartIdleIfCurrent:function(t,a){
                return e.restartIdleIfCurrent(t,a)
            },playHeroTextPulse:function(t,a,n,o,i){
                return e.playHeroDefaultSpearTextPulse(t,a,n,o,i)
            },playMeleeAttackRootMotion:function(t,a,n,o,i,r,s,l,c){
                e.playMeleeAttackRootMotion(t,a,n,o,i,r,s,l,c)
            },playWeaponArcSwingEffectBetween:function(t,a,n,o,i,r){
                e.playWeaponArcSwingEffectBetween(t,a,n,o,i,r)
            },playVisualReturnOnShortestAngle:function(t,a,n,o,i,r,s,l,c,u){
                e.playVisualReturnOnShortestAngle(t,a,n,o,i,r,s,l,c,u)
            },returnHeroDefaultWeapon:function(t,a,n,o,i,r,s,l){
                e.returnHeroDefaultWeapon(t,a,n,o,i,r,s,l)
            }
        }),this.heroWeaponAttacks=new A(t,{
            isCurrentAttack:function(t,a){
                return e.isCurrentAttack(t,a)
            },getAngleToward:function(t,a){
                return e.getAngleToward(t,a)
            },getHorizontalAttackDirection:function(t,a){
                return e.getHorizontalAttackDirection(t,a)
            },getNearestAngle:function(t,a){
                return e.getNearestAngle(t,a)
            },getHeroDefaultWeaponBasePosition:function(t,a){
                return e.getHeroDefaultWeaponBasePosition(t,a)
            },restoreHeroDefaultWeaponAttackScale:function(t,a){
                return e.restoreHeroDefaultWeaponAttackScale(t,a)
            },restartIdleIfCurrent:function(t,a){
                return e.restartIdleIfCurrent(t,a)
            },playHeroTextPulse:function(t,a,n,o,i){
                return e.playHeroDefaultSpearTextPulse(t,a,n,o,i)
            },playSpearThrustHitEffect:function(t,a,n,o,i){
                e.playSpearThrustHitEffect(t,a,n,o,i)
            },playWeaponArcSwingEffectBetween:function(t,a,n,o,i,r){
                e.playWeaponArcSwingEffectBetween(t,a,n,o,i,r)
            },returnHeroDefaultWeapon:function(t,a,n,o,i,r,s,l){
                e.returnHeroDefaultWeapon(t,a,n,o,i,r,s,l)
            },spawnBladeHitEffect:function(t,a,n){
                return e.meleeAttacks.spawnBladeHitEffect(t,a,n)
            }
        }),this.heroMagicAttacks=new h(t,{
            isCurrentAttack:function(t,a){
                return e.isCurrentAttack(t,a)
            },getHeroDefaultWeaponBasePosition:function(t,a){
                return e.getHeroDefaultWeaponBasePosition(t,a)
            },playFallbackSpearAttack:function(t,a,n,o,i){
                e.heroWeaponAttacks.playHeroDefaultSpearAttack(t,a,n,o,i,e.getHeroSpearMotionProfile(n,i))
            },playHeroTextPulse:function(t,a,n,o,i){
                return e.playHeroDefaultSpearTextPulse(t,a,n,o,i)
            },restartIdleIfCurrent:function(t,a){
                return e.restartIdleIfCurrent(t,a)
            }
        }),this.meleeAttacks=new f(t,{
            getAngleToward:function(t,a){
                return e.getAngleToward(t,a)
            },getHorizontalAttackDirection:function(t,a){
                return e.getHorizontalAttackDirection(t,a)
            },getNearestAngle:function(t,a){
                return e.getNearestAngle(t,a)
            },restartIdleIfCurrent:function(t,a){
                return e.restartIdleIfCurrent(t,a)
            },playMeleeAttackRootMotion:function(t,a,n,o,i,r,s,l,c){
                e.playMeleeAttackRootMotion(t,a,n,o,i,r,s,l,c)
            },playVisualReturnOnShortestAngle:function(t,a,n,o,i,r,s,l,c,u){
                e.playVisualReturnOnShortestAngle(t,a,n,o,i,r,s,l,c,u)
            }
        })
    }
    reset() {
        this.bowAttacks.reset(),this.attackIds.clear(),this.attackVisualDiagnosticLoggedUids.clear(),this.missingUnitNodeDiagnosticLoggedUids.clear(),this.missingPivotDiagnosticLoggedUids.clear()
    }
    cancelUnitAttackByUid(t) {
        this.nextAttackId(t),this.bowAttacks.cancelUnitAttackByUid(t)
    }
    cancelUnitAttack(t) {
        this.cancelUnitAttackByUid(t.uid),this.deps.resetLevelBadgeNode(t);
        var e=this.deps.getUnitNode(t.uid);
        null!=e&&e.isValid&&(n.stopAllByTarget(e),e.setScale(o.ONE));
        var a=this.deps.getPlayerUnitPivot(e);
        null!=a&&a.isValid&&n.stopAllByTarget(a);
        var r=null==a?void 0:a.parent;
        null!=r&&r.isValid&&n.stopAllByTarget(r);
        var s=null==e?void 0:e.getChildByName(k);
        null!=s&&s.isValid&&n.stopAllByTarget(s);
        var l=this.deps.getBowReadyArrowNode(t);
        if(null!=l&&l.isValid){
            n.stopAllByTarget(l);
            var c=l.getComponent(i);
            c&&n.stopAllByTarget(c)
        }
    }
    playUnitAttack(t,e,a) {
        if("monster"!==t.side){
            var n=this.deps.getUnitNode(t.uid);
            if(null!=n&&n.isValid){
                var o=this.nextAttackId(t.uid),i=this.deps.getPlayerUnitPivot(n);
                if(i){
                    if(this.logUnitAttackPresented(t,e,a),this.deps.stopPlayerUnitIdle(t.uid,n),"hero_char"===t.unitClass){
                        if(this.deps.getHeroComposeHeroUnitId(t)===m)return;
                        if("hero_di_weapon_orbit"===a)return void this.heroWeaponAttacks.playHeroDiWeaponOrbitAttack(n,i,t,e,o,this.getHeroSpearMotionProfile(t));
                        if("hero_weapon_spin_return"===a)return void this.heroWeaponAttacks.playHeroWeaponSpinReturnAttack(n,i,t,e,o,this.getHeroSpearMotionProfile(t));
                        var r=this.getHeroDefaultAttackMotion(t);
                        return"bajie_hammer"===r?void("bajie_drag_heavy_slam"===a?this.hammerAttacks.playHeroHammerDragSmashAttack(n,i,t,e,o):"bajie_combo_slam"===a?this.hammerAttacks.playHeroHammerTripleSlamAttack(n,i,t,e,o):"bajie_normal_slam"===a?this.hammerAttacks.playHeroDefaultHammerAttack(n,i,t,e,o):o%5==0?this.hammerAttacks.playHeroHammerDragSmashAttack(n,i,t,e,o):o%2==0?this.hammerAttacks.playHeroHammerTripleSlamAttack(n,i,t,e,o):this.hammerAttacks.playHeroDefaultHammerAttack(n,i,t,e,o)):"hero_spear_line_pierce"===a?void this.heroWeaponAttacks.playHeroSpearLinePierceAttack(n,i,t,e,o,this.getHeroRhythmSpearMotionProfile(t,a,o)):"hero_spear_combo"===a||"hero_spear_normal"===a||"hero_spear_sweep"===a?void this.heroWeaponAttacks.playHeroDefaultSpearAttack(n,i,t,e,o,this.getHeroRhythmSpearMotionProfile(t,a,o)):this.isHeroBowRhythmMotion(a)?void this.bowAttacks.playHeroDefaultBowAttack(n,i,t,e,o,"hero_bow_fan"===a,this.getHeroBowRhythmShotCount(a)):"shaseng_spear"===r&&o%3==0?void this.heroWeaponAttacks.playHeroSpearLinePierceAttack(n,i,t,e,o,this.getHeroSpearMotionProfile(t)):"lijing_bow"===r?void this.bowAttacks.playHeroDefaultBowAttack(n,i,t,e,o,o%3==0):"weizheng_sword"===r?void this.heroWeaponAttacks.playHeroSwordSlashAttack(n,i,t,e,o):"yanwang_talisman"===r?void this.heroMagicAttacks.playYanwangTalismanAttack(n,i,t,e,o,a):"mengpo_soup"===r?void this.heroMagicAttacks.playMengpoSoupAttack(n,i,t,e,o,a):"mamian_ghost_fire"===r?void this.heroMagicAttacks.playMamianGhostFireAttack(n,i,t,e,o,a):"niutou_hellfire"===r?void this.heroMagicAttacks.playNiutouHellfireAttack(n,i,t,e,o,a):"change_moon"===r?void this.heroMagicAttacks.playChangeMoonAttack(n,i,t,e,o,a):"niuma_keyboard"===r?void this.heroMagicAttacks.playNiumaKeyboardAttack(n,i,t,e,o,a):"wangpo_watermelon"===r?void this.heroMagicAttacks.playWangpoWatermelonAttack(n,i,t,e,o,a):void this.heroWeaponAttacks.playHeroDefaultSpearAttack(n,i,t,e,o,this.getHeroSpearMotionProfile(t,o))
                    }!e||"spear"!==t.type&&"bow"!==t.type||i.setRotationFromEuler(0,0,this.getAngleToward(t,e)),"spear"!==t.type?"hammer"!==t.type?"bow"!==t.type?"blade"===t.type&&this.meleeAttacks.playBladeAttack(n,i,t,e,o):this.bowAttacks.playBowAttack(i,t,e,o):this.hammerAttacks.playHammerAttack(n,i,t,e,o):this.meleeAttacks.playSpearAttack(n,i,t,e,o)
                }else this.logMissingPivot(t,a)
            }else this.logMissingUnitNode(t,a)
        }
    }
    logUnitAttackPresented(t,e,a) {

    }
    logMissingUnitNode(t,e) {

    }
    logMissingPivot(t,e) {

    }
    getHeroDefaultAttackMotion(t) {
        var e=this.deps.getHeroComposeHeroUnitId(t);
        return this.attackMotions.getHeroDefaultAttackMotion(e)
    }
    getHeroSpearMotionProfile(t,e) {
        var a=this.deps.getHeroComposeHeroUnitId(t);
        return this.attackMotions.getHeroSpearMotionProfile(a,e)
    }
    getHeroRhythmSpearMotionProfile(t,a,n) {
        var o=this.deps.getHeroComposeHeroUnitId(t);
        if("hero_spear_combo"===a)return this.attackMotions.getHeroSpearMotionProfile(o);
        if("hero_spear_sweep"===a){
            var i,r,s,l=this.attackMotions.getHeroSpearMotionProfile(o,n);
            return e({

            },l,{
                windupSeconds:Math.max(l.windupSeconds,.16),thrustSeconds:Math.max(l.thrustSeconds,.1),holdSeconds:Math.max(l.holdSeconds,.08),returnSeconds:Math.max(l.returnSeconds,.28),sweepAngleOffset:"hero_di_shaseng"===o?48:null!=(i=l.sweepAngleOffset)?i:32,sweepDistance:"hero_di_shaseng"===o?54:null!=(r=l.sweepDistance)?r:34,sweepSeconds:"hero_di_shaseng"===o?.18:null!=(s=l.sweepSeconds)?s:.12,textPulseScale:Math.max(l.textPulseScale,1.16),comboThrusts:1
            })
        }return"hero_spear_normal"!==a||"hero_wukong"!==o&&"hero_tian_nezha"!==o&&"hero_tian_yangjian"!==o?this.attackMotions.getHeroSpearMotionProfile(o,n):this.attackMotions.getHeroSpearMotionProfile(o,1)
    }
    isHeroBowRhythmMotion(t) {
        return"hero_bow_single"===t||"hero_bow_triple"===t||"hero_bow_fan"===t
    }
    getHeroBowRhythmShotCount(t) {
        return"hero_bow_single"===t?1:"hero_bow_triple"===t?3:"hero_bow_fan"===t?5:void 0
    }
    getHeroDefaultWeaponBasePosition(t,e) {
        return this.deps.getHeroDefaultWeaponBasePosition(t,e)
    }
    restoreHeroDefaultWeaponAttackScale(t,e) {
        var a,n=this.deps.getHeroComposeHeroUnitId(t);
        if(S(n)){
            var i=null==(a=e.getComponent(r))?void 0:a.spriteFrame,s=i?H(i):1;
            e.setScale(new o(s,s,1))
        }
    }
    nextAttackId(t) {
        var e,a=(null!=(e=this.attackIds.get(t))?e:0)+1;
        return this.attackIds.set(t,a),a
    }
    isCurrentAttack(t,e) {
        return this.attackIds.get(t)===e
    }
    restartIdleIfCurrent(t,e) {
        this.isCurrentAttack(t.uid,e)&&this.deps.restartPlayerUnitIdle(t,_)
    }
    returnHeroDefaultWeapon(t,e,a,n,o,i,r,s) {
        var l=this;
        this.playVisualReturnOnShortestAngle(t,e,a,n,0,this.scaleHeroSeconds(o),void 0,(function(){
            t.isValid&&(t.setRotationFromEuler(0,0,i),t.setPosition(n)),l.deps.restartHeroDefaultWeaponIdle(r),l.restartIdleIfCurrent(r,s)
        }),r.uid,s)
    }
    playSpearThrustHitEffect(t,e,a,n,s) {
        var l,c=this,p=this.deps.getAttackEffectsLayer();
        if(null!=p&&p.isValid&&t.isValid){
            var d=this.deps.getSpearThrustHitFrames();
            if(0!==d.length){
                var h=u.getOffset(n,y*s.tipReachRatio),A=u.add(u.add(e,a),h),f=u.add(t.position,A),g=this.deps.acquireNode(w,(function(){
                    return c.createSpearThrustHitNode()
                }));
                g.name="SpearThrustHit_"+t.name,g.setPosition(new o(f.x,f.y,0)),g.setRotationFromEuler(0,0,n+T),g.setScale(o.ONE),(null!=(l=g.getComponent(i))?l:g.addComponent(i)).opacity=255;
                var m=g.getComponent(r);
                m.spriteFrame=d[0],p.addChild(g),g.setSiblingIndex(this.deps.getNodeChildCount(p)-1),this.playSpearThrustHitFrame(g,m,d,0,this.activateAnimationToken(g))
            }else this.deps.ensureSpearThrustHitFrames((function(){
                return c.playSpearThrustHitEffect(t,e,a,n,s)
            }))
        }
    }
    playWeaponArcSwingEffectBetween(t,e,a,n,i,r) {
        void 0===i&&(i=1),void 0===r&&(r=!1);
        var s=a.x-e.x,l=a.y-e.y,c=Math.hypot(s,l),p=new o(.5*(e.x+a.x),.5*(e.y+a.y),a.z),d=c>1?u.getAngleFromPoints(e,a):n,h=Math.max(.92,Math.min(1.45,c/78+.78));
        this.playWeaponArcSwingEffect(t,p,d,i*h,r)
    }
    playWeaponArcSwingEffect(t,e,a,n,s) {
        var l,c=this;
        void 0===n&&(n=1),void 0===s&&(s=!1);
        var p=this.deps.getAttackEffectsLayer();
        if(null!=p&&p.isValid&&t.isValid){
            var d=this.deps.getWeaponArcSwingFrames();
            if(0!==d.length){
                var h=u.add(t.position,e),A=this.deps.acquireNode(v,(function(){
                    return c.createWeaponArcSwingNode()
                }));
                A.name="WeaponArcSwing_"+t.name,A.setPosition(new o(h.x,h.y,0)),A.setRotationFromEuler(0,0,a+M),A.setScale(new o(s?-n:n,n,1)),(null!=(l=A.getComponent(i))?l:A.addComponent(i)).opacity=230;
                var f=A.getComponent(r);
                f.spriteFrame=d[0],p.addChild(A),A.setSiblingIndex(this.deps.getNodeChildCount(p)-1),this.playWeaponArcSwingFrame(A,f,d,0,this.activateAnimationToken(A))
            }else this.deps.ensureWeaponArcSwingFrames((function(){
                return c.playWeaponArcSwingEffect(t,e,a,n,s)
            }))
        }
    }
    playSpearThrustHitFrame(t,e,a,n,o) {
        var i=this;
        t.isValid&&this.isAnimationTokenActive(t,o)&&(n>=a.length?this.releaseAnimationNode(w,t):(e.spriteFrame=a[n],this.deps.scheduleOnce((function(){
            return i.playSpearThrustHitFrame(t,e,a,n+1,o)
        }),this.scaleHeroSeconds(P))))
    }
    playWeaponArcSwingFrame(t,e,a,n,o) {
        var i=this;
        t.isValid&&this.isAnimationTokenActive(t,o)&&(n>=a.length?this.releaseAnimationNode(v,t):(e.spriteFrame=a[n],this.deps.scheduleOnce((function(){
            return i.playWeaponArcSwingFrame(t,e,a,n+1,o)
        }),this.scaleHeroSeconds(B))))
    }
    activateAnimationToken(t) {
        var e=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(t,e),e
    }
    isAnimationTokenActive(t,e) {
        return this.animationTokens.get(t)===e
    }
    releaseAnimationNode(t,e) {
        this.animationTokens.delete(e),this.deps.releaseNode(t,e)
    }
    createSpearThrustHitNode() {
        var t=new s("SpearThrustHit");
        return t.addComponent(l).setContentSize(E,C),t.addComponent(r).sizeMode=r.SizeMode.CUSTOM,t.addComponent(i),t
    }
    createWeaponArcSwingNode() {
        var t=new s("WeaponArcSwing");
        return t.addComponent(l).setContentSize(D,D),t.addComponent(r).sizeMode=r.SizeMode.CUSTOM,t.addComponent(i),t
    }
    playHeroDefaultSpearTextPulse(t,e,a,i,r) {
        n.stopAllByTarget(t),t.isValid&&(t.setPosition(e),t.setScale(o.ONE))
    }
    scaleHeroSeconds(t) {
        return t*W
    }
    scaleHeroBattleSeconds(t) {
        return this.scaleBattleSeconds(this.scaleHeroSeconds(t))
    }
    playMeleeAttackRootMotion(t,e,a,n,i,r,s,l,c) {
        if(a&&t.isValid){
            var u=this.deps.getUnitPosition(e);
            t.setPosition(u),t.setScale(o.ONE),this.deps.resetLevelBadgeNode(e),this.deps.bringUnitNodeToTop(t),this.deps.resetLevelBadgeNode(e)
        }
    }
    getAngleToward(t,e) {
        return u.getAngleFromPoints(this.deps.getUnitAttackHitPosition(t),this.deps.getUnitAttackHitPosition(e))
    }
    getHorizontalAttackDirection(t,e) {
        return u.getHorizontalDirection(this.deps.getUnitPosition(t),e?this.deps.getUnitPosition(e):null)
    }
    getNearestAngle(t,e) {
        for(var a=e-t; a>180;
        )a-=360;
        for(; a<-180;
        )a+=360;
        return t+a
    }
    playVisualReturnOnShortestAngle(t,e,a,n,i,r,s,l,u,p) {
        var d=this,h=new o(t.position.x,t.position.y,t.position.z),A=new o(t.scale.x,t.scale.y,t.scale.z),f={
            t:0
        };
        c(f).delay(this.scaleBattleSeconds(i)).to(this.scaleBattleSeconds(r),{
            t:1
        },{
            easing:"quadOut",onUpdate:function(){
                if(d.deps.isAlive()&&t.isValid&&(void 0===u||void 0===p||d.isCurrentAttack(u,p))){
                    var i=f.t;
                    t.setRotationFromEuler(0,0,e+(a-e)*i),t.setPosition(new o(h.x+(n.x-h.x)*i,h.y+(n.y-h.y)*i,h.z+(n.z-h.z)*i)),s&&t.setScale(new o(A.x+(s.x-A.x)*i,A.y+(s.y-A.y)*i,A.z+(s.z-A.z)*i))
                }
            }
        }).call((function(){
            d.deps.isAlive()&&(void 0===u||void 0===p||d.isCurrentAttack(u,p))&&(null==l||l())
        })).start()
    }
    scaleBattleSeconds(t) {
        return this.deps.getBattleVisualDelay(t)
    }
}

const t = BattleBoardAttackAnimator;
