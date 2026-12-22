// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardBowAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy, Tween, Sprite, Vec3, tween, UIOpacity } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { BOW_READY_ARROW_OFFSET_Y } from './BattlePlayerUnitVisualView';
import { PLAYER_UNIT_IDLE_ANGLE } from './BattlePlayerUnitIdleAnimator';
import { HERO_DEFAULT_WEAPON_IDLE_ANGLE, getHeroDefaultWeaponDisplayScale, HERO_DEFAULT_WEAPON_NODE } from './BattleHeroComposeFrameView';
import { HERO_DEFAULT_SPEAR_PROFILE, BOW_DRAW_SECONDS, BOW_RELEASE_SECONDS, BOW_RELEASE_HOLD_SECONDS, BOW_SETTLE_SECONDS, BOW_DRAW_OFFSET_Y, BOW_READY_RELOAD_RISE_Y, BOW_READY_RELOAD_SECONDS, BOW_READY_RELOAD_DELAY_SECONDS, BOW_ARROW_POOL_KEY, BOW_HIT_OFFSET_Y, BOW_ARROW_FLIGHT_SECONDS, HERO_BOW_FAN_SHOT_SPREAD_DEGREES, BOW_ARROW_MIN_FADE_SECONDS, BOW_ARROW_BASE_FADE_SECONDS, HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE, HERO_BOW_FAN_SHOT_COUNT, HERO_BOW_MULTI_SHOT_COUNT, BOW_ARROW_ARC_HEIGHT, HERO_BOW_ARROW_EXIT_SECONDS, HERO_BOW_ARROW_EXIT_DISTANCE } from './BattleBoardAttackTuning';

const t = extendsHelper;
const o = cclegacy;
const s = Tween;
const a = Sprite;
const n = Vec3;
const i = tween;
const r = UIOpacity;
const l = BattleAttackGeometry;
const d = BOW_READY_ARROW_OFFSET_Y;
const c = PLAYER_UNIT_IDLE_ANGLE;
const u = HERO_DEFAULT_WEAPON_IDLE_ANGLE;
const p = getHeroDefaultWeaponDisplayScale;
const A = HERO_DEFAULT_WEAPON_NODE;
const h = HERO_DEFAULT_SPEAR_PROFILE;
const S = BOW_DRAW_SECONDS;
const g = BOW_RELEASE_SECONDS;
const O = BOW_RELEASE_HOLD_SECONDS;
const B = BOW_SETTLE_SECONDS;
const w = BOW_DRAW_OFFSET_Y;
const f = BOW_READY_RELOAD_RISE_Y;
const _ = BOW_READY_RELOAD_SECONDS;
const E = BOW_READY_RELOAD_DELAY_SECONDS;
const R = BOW_ARROW_POOL_KEY;
const y = BOW_HIT_OFFSET_Y;
const m = BOW_ARROW_FLIGHT_SECONDS;
const N = HERO_BOW_FAN_SHOT_SPREAD_DEGREES;
const H = BOW_ARROW_MIN_FADE_SECONDS;
const v = BOW_ARROW_BASE_FADE_SECONDS;
const C = HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE;
const P = HERO_BOW_FAN_SHOT_COUNT;
const W = HERO_BOW_MULTI_SHOT_COUNT;
const D = BOW_ARROW_ARC_HEIGHT;
const I = HERO_BOW_ARROW_EXIT_SECONDS;
const F = HERO_BOW_ARROW_EXIT_DISTANCE;

export class BattleBoardBowAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        this.bowReadyReloadIds=new Map,this.deps=e,this.hooks=t
    }
    reset() {
        this.bowReadyReloadIds.clear()
    }
    cancelUnitAttackByUid(e) {
        var t;
        this.bowReadyReloadIds.set(e,(null!=(t=this.bowReadyReloadIds.get(e))?t:0)+1)
    }
    playHeroDefaultBowAttack(e,o,r,d,c,A,w) {
        var f,_=this,E=this.getVisibleHeroWeapon(e,r);
        if(this.hasVisibleWeaponSprite(E)){
            s.stopAllByTarget(o),s.stopAllByTarget(E);
            var R=d?this.getAngleToward(r,d):u,y=d?R:this.hooks.getNearestAngle(R,u),m=this.deps.getPlayerUnitPivotIdlePosition(r.type),N=this.deps.getHeroDefaultWeaponBasePosition(r,E.position.z),H=null==(f=E.getComponent(a))?void 0:f.spriteFrame,v=H?p(H):1,C=new n(v,v,1),D=l.getOffset(R,-18),I=l.getOffset(R,10);
            o.setPosition(m),o.setScale(n.ONE),E.setPosition(N),E.setRotationFromEuler(0,0,R),E.setScale(C),this.hooks.playHeroTextPulse(o,m,r.uid,c,t({

            },h,{
                windupSeconds:S,thrustSeconds:g,holdSeconds:O,returnSeconds:B,textPulseScale:1.08
            })),i(E).to(this.scaleHeroNormalBattleSeconds(S),{
                position:l.add(N,D),eulerAngles:new n(0,0,R-5),scale:new n(.72*C.x,1.18*C.y,C.z)
            },{
                easing:"quadOut"
            }).to(this.scaleHeroNormalBattleSeconds(g),{
                position:l.add(N,I),eulerAngles:new n(0,0,R+6),scale:new n(1.16*C.x,.86*C.y,C.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(_.hooks.isCurrentAttack(r.uid,c))for(var e=Math.max(1,Math.floor(null!=w?w:A?P:W)),t=_.getHeroBowShotSpread(e,A),o=0; o<e;
                o+=1){
                    var s=R+((e<=1?0:o/(e-1))-.5)*t;
                    _.spawnBowArrowAtAngle(r,s,A?360:300,0,_.getHeroBowShotSideOffset(o,e,A))
                }
            })).delay(this.scaleHeroNormalBattleSeconds(O)).call((function(){
                _.hooks.playVisualReturnOnShortestAngle(E,R+6,y,N,0,_.scaleHeroNormalSeconds(B),C,(function(){
                    E.isValid&&(E.setRotationFromEuler(0,0,d?R:u),E.setPosition(N),E.setScale(C)),_.deps.restartHeroDefaultWeaponIdle(r),_.hooks.restartIdleIfCurrent(r,c)
                }),r.uid,c)
            })).start()
        }else this.playHeroBowMultiShotAttack(o,r,d,c,A,w)
    }
    playBowAttack(e,t,o,a) {
        var r=this;
        s.stopAllByTarget(e);
        var d=o?this.getAngleToward(t,o):c,u=this.hooks.getNearestAngle(d,c),p=this.deps.getPlayerUnitPivotIdlePosition(t.type),A=l.add(p,l.getOffset(d,w)),h=l.add(p,l.getOffset(d,7));
        e.setRotationFromEuler(0,0,d),e.setPosition(p),e.setScale(new n(1,1,1)),i(e).to(this.scaleBattleSeconds(S),{
            position:A,scale:new n(.74,1.38,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(g),{
            position:h,scale:new n(1.24,.76,1)
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(O)).call((function(){
            r.hooks.playVisualReturnOnShortestAngle(e,d,u,p,0,B,new n(1,1,1),(function(){
                return r.hooks.restartIdleIfCurrent(t,a)
            }),t.uid,a)
        })).start(),o&&(this.reloadBowReadyArrow(t),this.deps.scheduleOnce((function(){
            r.hooks.isCurrentAttack(t.uid,a)&&r.spawnBowArrow(t,o)
        }),S))
    }
    playHeroBowMultiShotAttack(e,t,o,a,r,l) {
        var d=this;
        void 0===r&&(r=!1),s.stopAllByTarget(e);
        var u=o?this.getAngleToward(t,o):c,p=this.hooks.getNearestAngle(u,c),A=this.deps.getPlayerUnitPivotIdlePosition(t.type),h=new n(A.x,A.y+w-4,A.z),f=Math.max(1,Math.floor(null!=l?l:r?P:W)),_=this.getHeroBowShotSpread(f,r);
        e.setRotationFromEuler(0,0,u),e.setPosition(A),e.setScale(n.ONE),i(e).to(this.scaleHeroNormalBattleSeconds(S),{
            position:h,scale:new n(.58,1.56,1)
        },{
            easing:"quadOut"
        }).to(this.scaleHeroNormalBattleSeconds(g),{
            position:new n(A.x,A.y+8,A.z),scale:new n(1.28,.72,1)
        },{
            easing:"quadIn"
        }).delay(this.scaleHeroNormalBattleSeconds(O)).call((function(){
            d.hooks.playVisualReturnOnShortestAngle(e,u,p,A,0,d.scaleHeroNormalSeconds(B),n.ONE,(function(){
                return d.hooks.restartIdleIfCurrent(t,a)
            }),t.uid,a)
        })).start(),this.deps.scheduleOnce((function(){
            if(d.hooks.isCurrentAttack(t.uid,a))for(var e=0; e<f;
            e+=1){
                var o=u+((f<=1?0:e/(f-1))-.5)*_;
                d.spawnBowArrowAtAngle(t,o,r?360:300,0,d.getHeroBowShotSideOffset(e,f,r))
            }
        }),this.scaleHeroNormalSeconds(S))
    }
    reloadBowReadyArrow(e) {
        var t,o=this,a=this.deps.getBowReadyArrowNode(e);
        if(a){
            var l=(null!=(t=this.bowReadyReloadIds.get(e.uid))?t:0)+1;
            this.bowReadyReloadIds.set(e.uid,l);
            var c=new n(0,d,a.position.z),u=new n(c.x,c.y-f,c.z),p=a.getComponent(r);
            p||(p=a.addComponent(r)),s.stopAllByTarget(a),s.stopAllByTarget(p),a.active=!0,a.setPosition(u),p.opacity=0,this.deps.scheduleOnce((function(){
                a.isValid&&o.bowReadyReloadIds.get(e.uid)===l&&(a.setPosition(u),p.opacity=0,i(a).to(o.scaleBattleSeconds(_),{
                    position:c
                },{
                    easing:"quadOut"
                }).start(),i(p).to(o.scaleBattleSeconds(_),{
                    opacity:255
                },{
                    easing:"quadOut"
                }).start())
            }),E)
        }
    }
    spawnBowArrow(e,t) {
        var o,s=this,d=this.deps.getAttackEffectsLayer();
        if(d){
            this.deps.ensureBowArrowSpriteFrame();
            var c=this.deps.acquireNode(R,(function(){
                return s.deps.createBowArrowNode()
            }));
            c.name="BowArrow_"+e.uid;
            var u=c.getComponent(a),p=this.deps.getBowArrowSpriteFrame();
            u&&p&&(u.spriteFrame=p,u.sizeMode=a.SizeMode.CUSTOM);
            var A=this.deps.getBowArrowStartPosition(e),h=this.deps.getUnitPosition(t),S=new n(h.x,h.y+y,0),g={
                t:0
            };
            c.setPosition(A);
            var O=null!=(o=c.getComponent(r))?o:c.addComponent(r);
            O.opacity=255,d.addChild(c),c.setSiblingIndex(this.deps.getNodeChildCount(d)-1);
            i(g).to(this.scaleBattleSeconds(m),{
                t:1
            },{
                easing:"quadOut",onUpdate:function(){
                    !function(e){
                        if(c.isValid){
                            var t=e,o=Math.min(1,t+.03),s=A.x+(S.x-A.x)*t,a=A.y+(S.y-A.y)*t+4*D*t*(1-t),i=new n(s,a,0);
                            c.setPosition(i);
                            var r=A.x+(S.x-A.x)*o,d=A.y+(S.y-A.y)*o+4*D*o*(1-o),u=new n(r,d,0);
                            c.setRotationFromEuler(0,0,l.getAngleFromPoints(i,u))
                        }
                    }(g.t)
                }
            }).call((function(){
                c.isValid&&(c.setPosition(S),c.setRotationFromEuler(0,0,l.getAngleFromPoints(new n(S.x,S.y-1,S.z),S)),i(O).to(s.scaleBattleSeconds(s.getBowArrowFadeSeconds(e.attackSpeed)),{
                    opacity:0
                },{
                    easing:"quadIn"
                }).call((function(){
                    c.isValid&&s.deps.releaseNode(R,c)
                })).start())
            })).start()
        }
    }
    getHeroBowShotSpread(e,t) {
        return e<=1?0:t?N:20
    }
    getHeroBowShotSideOffset(e,t,o) {
        return t<=1?0:(e-.5*(t-1))*(o?8:7)
    }
    spawnBowArrowAtAngle(e,t,o,s,d) {
        var c=this;
        void 0===s&&(s=0),void 0===d&&(d=0);
        var u=function(){
            var s,u=c.deps.getAttackEffectsLayer();
            if(u){
                c.deps.ensureBowArrowSpriteFrame();
                var p=c.deps.acquireNode(R,(function(){
                    return c.deps.createBowArrowNode()
                }));
                p.name="HeroBowArrow_"+e.uid;
                var A=p.getComponent(a),h=c.deps.getBowArrowSpriteFrame();
                A&&h&&(A.spriteFrame=h,A.sizeMode=a.SizeMode.CUSTOM);
                var S=c.deps.getUnitAttackHitPosition(e),g=l.add(l.add(S,l.getOffset(t,18)),l.getOffset(t+90,d)),O=Math.max(o,F),B=l.add(g,l.getOffset(t,O)),w=null!=(s=p.getComponent(r))?s:p.addComponent(r),f={
                    t:0
                };
                w.opacity=255,p.setPosition(g),p.setRotationFromEuler(0,0,t),u.addChild(p),p.setSiblingIndex(c.deps.getNodeChildCount(u)-1),i(f).to(c.scaleBattleSeconds(I),{
                    t:1
                },{
                    easing:"quadOut",onUpdate:function(){
                        if(p.isValid){
                            var e=f.t;
                            p.setPosition(new n(g.x+(B.x-g.x)*e,g.y+(B.y-g.y)*e,0))
                        }
                    }
                }).call((function(){
                    p.isValid&&c.deps.releaseNode(R,p)
                })).start()
            }
        };
        s<=0?u():this.deps.scheduleOnce(u,this.scaleHeroNormalSeconds(s))
    }
    getBowArrowFadeSeconds(e) {
        var t=Math.max(.01,e);
        return Math.max(H,v/t)
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e)
    }
    scaleHeroNormalSeconds(e) {
        return e*C
    }
    scaleHeroNormalBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(this.scaleHeroNormalSeconds(e))
    }
    getAngleToward(e,t) {
        return l.getAngleFromPoints(this.deps.getUnitAttackHitPosition(e),this.deps.getUnitAttackHitPosition(t))
    }
    hasVisibleWeaponSprite(e) {
        var t;
        return!(null==e||!e.isValid||null==(t=e.getComponent(a))||!t.spriteFrame)
    }
    getVisibleHeroWeapon(e,t) {
        var o=e.getChildByName(A);
        return this.hasVisibleWeaponSprite(o)?o:this.deps.ensureHeroDefaultWeaponNode(t)
    }
}

const e = BattleBoardBowAttackAnimator;
