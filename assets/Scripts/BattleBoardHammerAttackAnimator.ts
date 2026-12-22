// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardHammerAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy, Tween, Vec3, tween, Sprite } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { BattleEvents } from './BattleEvents';
import { PLAYER_UNIT_IDLE_ANGLE } from './BattlePlayerUnitIdleAnimator';
import { HERO_DEFAULT_WEAPON_NODE, HERO_DEFAULT_WEAPON_IDLE_ANGLE } from './BattleHeroComposeFrameView';
import { HAMMER_SMASH_ATTACK_ANGLE_OFFSET, HAMMER_SMASH_SIDE_SHIFT_X, HAMMER_SMASH_WINDUP_UP_Y, HAMMER_SMASH_IMPACT_DOWN_Y, HAMMER_ATTACK_DASH_MAX_DISTANCE, HAMMER_ATTACK_HOLD_SECONDS, HERO_HAMMER_TRIPLE_SLAM_SIDE_OFFSET, HERO_DEFAULT_SPEAR_PROFILE, HERO_HAMMER_TRIPLE_SLAM_WINDUP_SECONDS, HERO_HAMMER_TRIPLE_SLAM_STRIKE_SECONDS, HERO_HAMMER_TRIPLE_SLAM_REBOUND_SECONDS, HERO_HAMMER_DRAG_PULL_DISTANCE, HERO_HAMMER_DRAG_UP_EXTRA_HEIGHT, HERO_HAMMER_DRAG_UP_SCALE, HERO_HAMMER_DRAG_IMPACT_SCALE, HERO_HAMMER_DRAG_SECONDS, HERO_HAMMER_DRAG_RUSH_SECONDS, HERO_HAMMER_DRAG_RETURN_SECONDS, HERO_HAMMER_DRAG_PIN_SHAKE_SECONDS, HERO_HAMMER_DRAG_SHAKE_OFFSET, HERO_HAMMER_DRAG_PIN_SECONDS, HERO_HAMMER_SHOCKWAVE_RADIUS, HERO_HAMMER_SHOCKWAVE_DAMAGE_MULTIPLIER, HERO_HAMMER_SHOCKWAVE_STUN_SECONDS, HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE, HAMMER_SMASH_WINDUP_ANGLE_OFFSET } from './BattleBoardAttackTuning';

const t = extendsHelper;
const o = cclegacy;
const s = Tween;
const a = Vec3;
const n = tween;
const i = Sprite;
const l = BattleAttackGeometry;
const r = BattleEvents;
const c = PLAYER_UNIT_IDLE_ANGLE;
const u = HERO_DEFAULT_WEAPON_NODE;
const A = HERO_DEFAULT_WEAPON_IDLE_ANGLE;
const d = HAMMER_SMASH_ATTACK_ANGLE_OFFSET;
const H = HAMMER_SMASH_SIDE_SHIFT_X;
const h = HAMMER_SMASH_WINDUP_UP_Y;
const S = HAMMER_SMASH_IMPACT_DOWN_Y;
const _ = HAMMER_ATTACK_DASH_MAX_DISTANCE;
const E = HAMMER_ATTACK_HOLD_SECONDS;
const p = HERO_HAMMER_TRIPLE_SLAM_SIDE_OFFSET;
const g = HERO_DEFAULT_SPEAR_PROFILE;
const R = HERO_HAMMER_TRIPLE_SLAM_WINDUP_SECONDS;
const M = HERO_HAMMER_TRIPLE_SLAM_STRIKE_SECONDS;
const O = HERO_HAMMER_TRIPLE_SLAM_REBOUND_SECONDS;
const m = HERO_HAMMER_DRAG_PULL_DISTANCE;
const y = HERO_HAMMER_DRAG_UP_EXTRA_HEIGHT;
const N = HERO_HAMMER_DRAG_UP_SCALE;
const k = HERO_HAMMER_DRAG_IMPACT_SCALE;
const B = HERO_HAMMER_DRAG_SECONDS;
const D = HERO_HAMMER_DRAG_RUSH_SECONDS;
const P = HERO_HAMMER_DRAG_RETURN_SECONDS;
const f = HERO_HAMMER_DRAG_PIN_SHAKE_SECONDS;
const T = HERO_HAMMER_DRAG_SHAKE_OFFSET;
const w = HERO_HAMMER_DRAG_PIN_SECONDS;
const I = HERO_HAMMER_SHOCKWAVE_RADIUS;
const v = HERO_HAMMER_SHOCKWAVE_DAMAGE_MULTIPLIER;
const L = HERO_HAMMER_SHOCKWAVE_STUN_SECONDS;
const C = HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE;
const W = HAMMER_SMASH_WINDUP_ANGLE_OFFSET;

export class BattleBoardHammerAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        this.deps=e,this.hooks=t
    }
    playHammerAttack(e,t,o,i,l) {
        var r=this;
        s.stopAllByTarget(e),s.stopAllByTarget(t);
        var u=t.parent;
        u&&(s.stopAllByTarget(u),u.setPosition(a.ZERO));
        var A=this.hooks.getHorizontalAttackDirection(o,i),p=A<0?-1:1,g=c*A,R=A<0?1:-1,M=g-W*A,O=this.hooks.getNearestAngle(M,g+d*A),m=this.hooks.getNearestAngle(O,g),y=this.deps.getPlayerUnitPivotIdlePosition(o.type),N=new a(-R*H,h,0),k=new a(R*H,S,0);
        this.deps.setPlayerUnitSpriteMirror(o,p),t.setRotationFromEuler(0,0,g),t.setPosition(y),t.setScale(a.ONE),this.hooks.playMeleeAttackRootMotion(e,o,i,.15,.135,.28,_,"quadOut",l),n(t).to(this.scaleBattleSeconds(.15),{
            eulerAngles:new a(0,0,M),scale:new a(.92,1.08,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.12),{
            eulerAngles:new a(0,0,O),scale:new a(1.14,.86,1)
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(E)).call((function(){
            r.hooks.playVisualReturnOnShortestAngle(t,O,m,y,0,.28,a.ONE,(function(){
                return r.hooks.restartIdleIfCurrent(o,l)
            }),o.uid,l)
        })).start(),u&&n(u).to(this.scaleBattleSeconds(.15),{
            position:N
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.12),{
            position:k
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(E)).to(this.scaleBattleSeconds(.28),{
            position:a.ZERO
        },{
            easing:"quadOut"
        }).start()
    }
    playHeroDefaultHammerAttack(e,t,o,i,r) {
        var c=this,u=this.getVisibleHeroWeapon(e,o);
        if(this.hasVisibleWeaponSprite(u)){
            s.stopAllByTarget(e),s.stopAllByTarget(t),s.stopAllByTarget(u);
            var p=this.hooks.getHorizontalAttackDirection(o,i),g=A*p,R=p<0?1:-1,M=g-W*p,O=this.hooks.getNearestAngle(M,g+d*p),m=this.hooks.getNearestAngle(O,g),y=this.deps.getPlayerUnitPivotIdlePosition(o.type),N=this.hooks.getHeroDefaultWeaponBasePosition(o,u.position.z),k=new a(-R*H,h,0),B=new a(R*H,S,0);
            t.setPosition(y),t.setScale(a.ONE),u.setPosition(N),u.setRotationFromEuler(0,0,g),this.hooks.restoreHeroDefaultWeaponAttackScale(o,u),this.hooks.playMeleeAttackRootMotion(e,o,i,.15,.135,.28,_,"quadOut",r),this.hooks.playHeroTextPulse(t,y,o.uid,r),n(u).to(this.scaleHeroNormalBattleSeconds(.15),{
                position:l.add(N,k),eulerAngles:new a(0,0,M)
            },{
                easing:"quadOut"
            }).to(this.scaleHeroNormalBattleSeconds(.12),{
                position:l.add(N,B),eulerAngles:new a(0,0,O)
            },{
                easing:"quadIn"
            }).call((function(){
                return c.hooks.playWeaponArcSwingEffectBetween(e,l.add(N,k),l.add(N,B),O,1.65,p<0)
            })).delay(this.scaleHeroNormalBattleSeconds(E)).call((function(){
                c.hooks.playVisualReturnOnShortestAngle(u,O,m,N,0,c.scaleHeroNormalSeconds(.28),void 0,(function(){
                    u.isValid&&(u.setRotationFromEuler(0,0,g),u.setPosition(N)),c.deps.restartHeroDefaultWeaponIdle(o),c.hooks.restartIdleIfCurrent(o,r)
                }),o.uid,r)
            })).start()
        }else{
            var D=this.deps.getPlayerUnitPivotIdlePosition(o.type);
            this.hooks.playHeroTextPulse(t,D,o.uid,r)
        }
    }
    playHeroHammerTripleSlamAttack(e,o,i,r,c) {
        var u=this,d=this.getVisibleHeroWeapon(e,i);
        if(this.hasVisibleWeaponSprite(d)){
            s.stopAllByTarget(e),s.stopAllByTarget(o),s.stopAllByTarget(d);
            var H=this.hooks.getHorizontalAttackDirection(i,r),h=A*H,S=h-82*H,E=this.hooks.getNearestAngle(S,h+34*H),m=this.deps.getPlayerUnitPivotIdlePosition(i.type),y=this.hooks.getHeroDefaultWeaponBasePosition(i,d.position.z),N=[l.add(y,new a(-p*H,-14,0)),l.add(y,new a(8*H,-22,0)),l.add(y,new a(p*H,-10,0))],k=l.add(y,new a(0,18,0));
            o.setPosition(m),o.setScale(a.ONE),d.setPosition(y),d.setRotationFromEuler(0,0,h),this.hooks.restoreHeroDefaultWeaponAttackScale(i,d),this.hooks.playMeleeAttackRootMotion(e,i,r,.08,.1,.28,_,"quadOut",c),this.hooks.playHeroTextPulse(o,m,i.uid,c,t({

            },g,{
                windupSeconds:.08,thrustSeconds:.28,holdSeconds:.04,returnSeconds:.2,textPulseScale:1.1
            }));
            var B=n(d).to(this.scaleHeroNormalBattleSeconds(R),{
                position:k,eulerAngles:new a(0,0,S)
            },{
                easing:"quadOut"
            });
            N.forEach((function(t,o){
                var s=E+10*(o-1)*H;
                B.to(u.scaleHeroNormalBattleSeconds(M),{
                    position:t,eulerAngles:new a(0,0,s),scale:new a(1.08,1.08,1)
                },{
                    easing:"quadIn"
                }).call((function(){
                    return u.hooks.playWeaponArcSwingEffectBetween(e,l.add(k,new a(8*(o-1)*H,0,0)),t,s,1.48,H<0)
                })).to(u.scaleHeroNormalBattleSeconds(O),{
                    position:l.add(k,new a(8*(o-1)*H,0,0)),eulerAngles:new a(0,0,S-18*o*H),scale:a.ONE
                },{
                    easing:"backOut"
                })
            })),B.call((function(){
                return u.hooks.returnHeroDefaultWeapon(d,S-36*H,u.hooks.getNearestAngle(S-36*H,h),y,.22,h,i,c)
            })).start()
        }else this.playHeroDefaultHammerAttack(e,o,i,r,c)
    }
    playHeroHammerDragSmashAttack(e,o,i,r,c) {
        var u=this,A=this.getVisibleHeroWeapon(e,i);
        if(this.hasVisibleWeaponSprite(A)&&r){
            s.stopAllByTarget(e),s.stopAllByTarget(o),s.stopAllByTarget(A);
            var d=this.hooks.getAngleToward(i,r),H=this.deps.getPlayerUnitPivotIdlePosition(i.type),h=this.hooks.getHeroDefaultWeaponBasePosition(i,A.position.z),S=this.deps.getUnitPosition(r),_=new a(S.x-e.position.x,S.y-e.position.y,h.z),E=l.add(_,new a(0,m+y,0)),p=_;
            o.setPosition(H),o.setScale(a.ONE),A.setPosition(h),A.setRotationFromEuler(0,0,d),this.hooks.restoreHeroDefaultWeaponAttackScale(i,A);
            var R=A.scale.clone(),M=new a(R.x*N,R.y*N,R.z),O=new a(R.x*k,R.y*k,R.z);
            this.hooks.playHeroTextPulse(o,H,i.uid,c,t({

            },g,{
                windupSeconds:B,thrustSeconds:D,holdSeconds:.06,returnSeconds:P,textPulseScale:1.13
            })),n(A).to(this.scaleHeroNormalBattleSeconds(B),{
                position:E,eulerAngles:new a(0,0,0),scale:M
            },{
                easing:"backOut"
            }).to(this.scaleHeroNormalBattleSeconds(D),{
                position:p,eulerAngles:new a(0,0,0),scale:O
            },{
                easing:"quadIn"
            }).call((function(){
                return u.emitHeroHammerShockwave(e,i,p,r.position.x,r.position.y)
            })).to(this.scaleHeroNormalBattleSeconds(.25*f),{
                position:new a(p.x+T,p.y,p.z),eulerAngles:new a(0,0,2)
            },{
                easing:"quadOut"
            }).to(this.scaleHeroNormalBattleSeconds(.25*f),{
                position:new a(p.x-T,p.y+1,p.z),eulerAngles:new a(0,0,-2)
            },{
                easing:"quadInOut"
            }).to(this.scaleHeroNormalBattleSeconds(.25*f),{
                position:new a(p.x+1,p.y-1,p.z),eulerAngles:new a(0,0,1)
            },{
                easing:"quadInOut"
            }).to(this.scaleHeroNormalBattleSeconds(.25*f),{
                position:p,eulerAngles:new a(0,0,0)
            },{
                easing:"quadOut"
            }).delay(this.scaleHeroNormalBattleSeconds(Math.max(0,w-f))).call((function(){
                return u.hooks.returnHeroDefaultWeapon(A,0,u.hooks.getNearestAngle(0,d),h,P,d,i,c)
            })).start()
        }else this.playHeroDefaultHammerAttack(e,o,i,r,c)
    }
    emitHeroHammerShockwave(e,t,o,s,a) {
        e.isValid&&this.deps.emitEvent(r.HeroHammerShockwave,{
            attackerUid:t.uid,x:s,y:a,visualX:e.position.x+o.x,visualY:e.position.y+o.y,radius:I,damageMultiplier:v,stunSeconds:L
        })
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
    hasVisibleWeaponSprite(e) {
        var t;
        return!(null==e||!e.isValid||null==(t=e.getComponent(i))||!t.spriteFrame)
    }
    getVisibleHeroWeapon(e,t) {
        var o=e.getChildByName(u);
        return this.hasVisibleWeaponSprite(o)?o:this.deps.ensureHeroDefaultWeaponNode(t)
    }
}

const e = BattleBoardHammerAttackAnimator;
