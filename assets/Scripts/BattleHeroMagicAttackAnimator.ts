// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroMagicAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, Sprite, Vec3, tween, UIOpacity, UITransform, Node } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { HERO_DEFAULT_WEAPON_NODE, getHeroDefaultWeaponDisplayScale, HERO_DEFAULT_WEAPON_IDLE_ANGLE, getHeroDefaultWeaponScaleMultiplier } from './BattleHeroComposeFrameView';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { HERO_DEFAULT_SPEAR_PROFILE, YANWANG_TALISMAN_CAST_SECONDS, YANWANG_TALISMAN_SETTLE_SECONDS, MENGPO_SOUP_CAST_SECONDS, MENGPO_SOUP_SETTLE_SECONDS, MAMIAN_GHOST_FIRE_CAST_SECONDS, MAMIAN_GHOST_FIRE_SETTLE_SECONDS, NIUTOU_HELLFIRE_CAST_SECONDS, NIUTOU_HELLFIRE_SETTLE_SECONDS, CHANGE_MOON_CAST_SECONDS, CHANGE_MOON_SETTLE_SECONDS, NIUMA_KEYBOARD_CAST_SECONDS, NIUMA_KEYBOARD_SETTLE_SECONDS, WANGPO_WATERMELON_CAST_SECONDS, WANGPO_WATERMELON_SETTLE_SECONDS, YANWANG_TALISMAN_PROJECTILE_POOL_KEY, YANWANG_TALISMAN_PROJECTILE_WIDTH, YANWANG_TALISMAN_PROJECTILE_HEIGHT, YANWANG_TALISMAN_PROJECTILE_SECONDS, YANWANG_TALISMAN_PROJECTILE_TEXTURE_ANGLE_OFFSET, MENGPO_SOUP_PROJECTILE_POOL_KEY, MENGPO_SOUP_PROJECTILE_WIDTH, MENGPO_SOUP_PROJECTILE_HEIGHT, MENGPO_SOUP_PROJECTILE_SECONDS, MENGPO_SOUP_PROJECTILE_TEXTURE_ANGLE_OFFSET, MAMIAN_GHOST_FIRE_PROJECTILE_POOL_KEY, MAMIAN_GHOST_FIRE_PROJECTILE_WIDTH, MAMIAN_GHOST_FIRE_PROJECTILE_HEIGHT, MAMIAN_GHOST_FIRE_PROJECTILE_SECONDS, MAMIAN_GHOST_FIRE_PROJECTILE_TEXTURE_ANGLE_OFFSET, NIUTOU_HELLFIRE_PROJECTILE_POOL_KEY, NIUTOU_HELLFIRE_PROJECTILE_WIDTH, NIUTOU_HELLFIRE_PROJECTILE_HEIGHT, NIUTOU_HELLFIRE_PROJECTILE_SECONDS, NIUTOU_HELLFIRE_PROJECTILE_TEXTURE_ANGLE_OFFSET, CHANGE_MOON_PROJECTILE_POOL_KEY, CHANGE_MOON_PROJECTILE_WIDTH, CHANGE_MOON_PROJECTILE_HEIGHT, CHANGE_MOON_PROJECTILE_SECONDS, CHANGE_MOON_PROJECTILE_TEXTURE_ANGLE_OFFSET, NIUMA_KEYBOARD_PROJECTILE_POOL_KEY, NIUMA_KEYBOARD_PROJECTILE_WIDTH, NIUMA_KEYBOARD_PROJECTILE_HEIGHT, NIUMA_KEYBOARD_PROJECTILE_SECONDS, NIUMA_KEYBOARD_PROJECTILE_TEXTURE_ANGLE_OFFSET, WANGPO_WATERMELON_PROJECTILE_POOL_KEY, WANGPO_WATERMELON_PROJECTILE_WIDTH, WANGPO_WATERMELON_PROJECTILE_HEIGHT, WANGPO_WATERMELON_PROJECTILE_SECONDS, WANGPO_WATERMELON_PROJECTILE_TEXTURE_ANGLE_OFFSET, HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE } from './BattleBoardAttackTuning';

const t = extendsHelper;
const o = createForOfIteratorHelperLoose;
const i = cclegacy;
const a = Tween;
const n = Sprite;
const s = Vec3;
const l = tween;
const r = UIOpacity;
const c = UITransform;
const d = Node;
const u = BattleAttackGeometry;
const p = HERO_DEFAULT_WEAPON_NODE;
const g = getHeroDefaultWeaponDisplayScale;
const h = HERO_DEFAULT_WEAPON_IDLE_ANGLE;
const S = getHeroDefaultWeaponScaleMultiplier;
const f = applySpriteFrameAspectFit;
const E = HERO_DEFAULT_SPEAR_PROFILE;
const _ = YANWANG_TALISMAN_CAST_SECONDS;
const P = YANWANG_TALISMAN_SETTLE_SECONDS;
const m = MENGPO_SOUP_CAST_SECONDS;
const O = MENGPO_SOUP_SETTLE_SECONDS;
const M = MAMIAN_GHOST_FIRE_CAST_SECONDS;
const C = MAMIAN_GHOST_FIRE_SETTLE_SECONDS;
const A = NIUTOU_HELLFIRE_CAST_SECONDS;
const y = NIUTOU_HELLFIRE_SETTLE_SECONDS;
const T = CHANGE_MOON_CAST_SECONDS;
const N = CHANGE_MOON_SETTLE_SECONDS;
const H = NIUMA_KEYBOARD_CAST_SECONDS;
const I = NIUMA_KEYBOARD_SETTLE_SECONDS;
const R = WANGPO_WATERMELON_CAST_SECONDS;
const v = WANGPO_WATERMELON_SETTLE_SECONDS;
const w = YANWANG_TALISMAN_PROJECTILE_POOL_KEY;
const F = YANWANG_TALISMAN_PROJECTILE_WIDTH;
const b = YANWANG_TALISMAN_PROJECTILE_HEIGHT;
const L = YANWANG_TALISMAN_PROJECTILE_SECONDS;
const j = YANWANG_TALISMAN_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const k = MENGPO_SOUP_PROJECTILE_POOL_KEY;
const B = MENGPO_SOUP_PROJECTILE_WIDTH;
const z = MENGPO_SOUP_PROJECTILE_HEIGHT;
const W = MENGPO_SOUP_PROJECTILE_SECONDS;
const x = MENGPO_SOUP_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const D = MAMIAN_GHOST_FIRE_PROJECTILE_POOL_KEY;
const U = MAMIAN_GHOST_FIRE_PROJECTILE_WIDTH;
const G = MAMIAN_GHOST_FIRE_PROJECTILE_HEIGHT;
const V = MAMIAN_GHOST_FIRE_PROJECTILE_SECONDS;
const J = MAMIAN_GHOST_FIRE_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const Y = NIUTOU_HELLFIRE_PROJECTILE_POOL_KEY;
const q = NIUTOU_HELLFIRE_PROJECTILE_WIDTH;
const K = NIUTOU_HELLFIRE_PROJECTILE_HEIGHT;
const X = NIUTOU_HELLFIRE_PROJECTILE_SECONDS;
const Q = NIUTOU_HELLFIRE_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const Z = CHANGE_MOON_PROJECTILE_POOL_KEY;
const $ = CHANGE_MOON_PROJECTILE_WIDTH;
const ee = CHANGE_MOON_PROJECTILE_HEIGHT;
const te = CHANGE_MOON_PROJECTILE_SECONDS;
const oe = CHANGE_MOON_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const ie = NIUMA_KEYBOARD_PROJECTILE_POOL_KEY;
const ae = NIUMA_KEYBOARD_PROJECTILE_WIDTH;
const ne = NIUMA_KEYBOARD_PROJECTILE_HEIGHT;
const se = NIUMA_KEYBOARD_PROJECTILE_SECONDS;
const le = NIUMA_KEYBOARD_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const re = WANGPO_WATERMELON_PROJECTILE_POOL_KEY;
const ce = WANGPO_WATERMELON_PROJECTILE_WIDTH;
const de = WANGPO_WATERMELON_PROJECTILE_HEIGHT;
const ue = WANGPO_WATERMELON_PROJECTILE_SECONDS;
const pe = WANGPO_WATERMELON_PROJECTILE_TEXTURE_ANGLE_OFFSET;
const ge = HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE;

export class BattleHeroMagicAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        this.deps=e,this.hooks=t
    }
    playYanwangTalismanAttack(e,i,r,c,d,u) {
        var h,f,m=this,O=null!=(h=e.getChildByName(p))?h:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=O&&O.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(O);
            var M=this.deps.getPlayerUnitPivotIdlePosition(r.type),C=this.hooks.getHeroDefaultWeaponBasePosition(r,O.position.z),A=null==(f=O.getComponent(n))?void 0:f.spriteFrame,y=(A?g(A):1)*S("hero_youming_yanwang"),T=new s(y,y,1);
            i.setPosition(M),i.setScale(s.ONE),O.setPosition(C),O.setRotationFromEuler(0,0,-8),O.setScale(T),this.hooks.playHeroTextPulse(i,M,r.uid,d,t({

            },E,{
                windupSeconds:_,thrustSeconds:.06,holdSeconds:.03,returnSeconds:P,textPulseScale:1.06
            })),l(O).to(this.scaleBattleSeconds(_),{
                position:C,eulerAngles:new s(0,0,-14),scale:new s(1.35*T.x,1.35*T.y,T.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.06),{
                position:C,eulerAngles:new s(0,0,6),scale:new s(1.15*T.x,1.15*T.y,T.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&m.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(m.getHeroMagicProjectileVariants(u,"hero_youming_yanwang")); !(t=i()).done;
                ){
                    var a=t.value;
                    m.spawnYanwangTalismanProjectile(e,O,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(P),{
                position:C,eulerAngles:new s(0,0,-8),scale:T
            },{
                easing:"sineInOut"
            }).call((function(){
                O.isValid&&(O.setPosition(C),O.setRotationFromEuler(0,0,-8),O.setScale(T)),m.deps.restartHeroDefaultWeaponIdle(r),m.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playMengpoSoupAttack(e,i,r,c,d,u) {
        var S,f,_=this,P=null!=(S=e.getChildByName(p))?S:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=P&&P.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(P);
            var M=this.deps.getPlayerUnitPivotIdlePosition(r.type),C=this.hooks.getHeroDefaultWeaponBasePosition(r,P.position.z),A=null==(f=P.getComponent(n))?void 0:f.spriteFrame,y=A?g(A):1,T=new s(.7*y,.7*y,1);
            i.setPosition(M),i.setScale(s.ONE),P.setPosition(C),P.setRotationFromEuler(0,0,-10),P.setScale(T),this.hooks.playHeroTextPulse(i,M,r.uid,d,t({

            },E,{
                windupSeconds:m,thrustSeconds:.06,holdSeconds:.03,returnSeconds:O,textPulseScale:1.05
            })),l(P).to(this.scaleBattleSeconds(m),{
                position:new s(C.x-2,C.y+4,C.z),eulerAngles:new s(0,0,-16),scale:new s(1.22*T.x,1.22*T.y,T.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.06),{
                position:new s(C.x+4,C.y-1,C.z),eulerAngles:new s(0,0,4),scale:new s(1.08*T.x,1.08*T.y,T.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&_.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(_.getHeroMagicProjectileVariants(u,"hero_youming_mengpo")); !(t=i()).done;
                ){
                    var a=t.value;
                    _.spawnMengpoSoupProjectile(e,P,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(O),{
                position:C,eulerAngles:new s(0,0,h),scale:T
            },{
                easing:"sineInOut"
            }).call((function(){
                P.isValid&&(P.setPosition(C),P.setRotationFromEuler(0,0,h),P.setScale(T)),_.deps.restartHeroDefaultWeaponIdle(r),_.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playMamianGhostFireAttack(e,i,r,c,d,u) {
        var f,_,P=this,m=null!=(f=e.getChildByName(p))?f:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=m&&m.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(m);
            var O=this.deps.getPlayerUnitPivotIdlePosition(r.type),A=this.hooks.getHeroDefaultWeaponBasePosition(r,m.position.z),y=null==(_=m.getComponent(n))?void 0:_.spriteFrame,T=y?g(y):1,N=S("hero_youming_mamian"),H=new s(T*N,T*N,1);
            i.setPosition(O),i.setScale(s.ONE),m.setPosition(A),m.setRotationFromEuler(0,0,-12),m.setScale(H),this.hooks.playHeroTextPulse(i,O,r.uid,d,t({

            },E,{
                windupSeconds:M,thrustSeconds:.06,holdSeconds:.03,returnSeconds:C,textPulseScale:1.05
            })),l(m).to(this.scaleBattleSeconds(M),{
                position:new s(A.x-2,A.y+5,A.z),eulerAngles:new s(0,0,-18),scale:new s(1.2*H.x,1.2*H.y,H.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.06),{
                position:new s(A.x+4,A.y,A.z),eulerAngles:new s(0,0,5),scale:new s(1.08*H.x,1.08*H.y,H.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&P.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(P.getHeroMagicProjectileVariants(u,"hero_youming_mamian")); !(t=i()).done;
                ){
                    var a=t.value;
                    P.spawnMamianGhostFireProjectile(e,m,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(C),{
                position:A,eulerAngles:new s(0,0,h),scale:H
            },{
                easing:"sineInOut"
            }).call((function(){
                m.isValid&&(m.setPosition(A),m.setRotationFromEuler(0,0,h),m.setScale(H)),P.deps.restartHeroDefaultWeaponIdle(r),P.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playNiutouHellfireAttack(e,i,r,c,d,u) {
        var f,_,P=this,m=null!=(f=e.getChildByName(p))?f:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=m&&m.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(m);
            var O=this.deps.getPlayerUnitPivotIdlePosition(r.type),M=this.hooks.getHeroDefaultWeaponBasePosition(r,m.position.z),C=null==(_=m.getComponent(n))?void 0:_.spriteFrame,T=C?g(C):1,N=S("hero_youming_niutou"),H=new s(T*N,T*N,1);
            i.setPosition(O),i.setScale(s.ONE),m.setPosition(M),m.setRotationFromEuler(0,0,-10),m.setScale(H),this.hooks.playHeroTextPulse(i,O,r.uid,d,t({

            },E,{
                windupSeconds:A,thrustSeconds:.06,holdSeconds:.03,returnSeconds:y,textPulseScale:1.05
            })),l(m).to(this.scaleBattleSeconds(A),{
                position:new s(M.x-2,M.y+5,M.z),eulerAngles:new s(0,0,-16),scale:new s(1.2*H.x,1.2*H.y,H.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.06),{
                position:new s(M.x+4,M.y,M.z),eulerAngles:new s(0,0,6),scale:new s(1.08*H.x,1.08*H.y,H.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&P.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(P.getHeroMagicProjectileVariants(u,"hero_youming_niutou")); !(t=i()).done;
                ){
                    var a=t.value;
                    P.spawnNiutouHellfireProjectile(e,m,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(y),{
                position:M,eulerAngles:new s(0,0,h),scale:H
            },{
                easing:"sineInOut"
            }).call((function(){
                m.isValid&&(m.setPosition(M),m.setRotationFromEuler(0,0,h),m.setScale(H)),P.deps.restartHeroDefaultWeaponIdle(r),P.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playChangeMoonAttack(e,i,r,c,d,u) {
        var f,_,P=this,m=null!=(f=e.getChildByName(p))?f:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=m&&m.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(m);
            var O=this.deps.getPlayerUnitPivotIdlePosition(r.type),M=this.hooks.getHeroDefaultWeaponBasePosition(r,m.position.z),C=null==(_=m.getComponent(n))?void 0:_.spriteFrame,A=C?g(C):1,y=S("hero_tian_change"),H=new s(A*y,A*y,1);
            i.setPosition(O),i.setScale(s.ONE),m.setPosition(M),m.setRotationFromEuler(0,0,-8),m.setScale(H),this.hooks.playHeroTextPulse(i,O,r.uid,d,t({

            },E,{
                windupSeconds:T,thrustSeconds:.06,holdSeconds:.03,returnSeconds:N,textPulseScale:1.05
            })),l(m).to(this.scaleBattleSeconds(T),{
                position:new s(M.x-2,M.y+5,M.z),eulerAngles:new s(0,0,-14),scale:new s(1.18*H.x,1.18*H.y,H.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.06),{
                position:new s(M.x+4,M.y,M.z),eulerAngles:new s(0,0,6),scale:new s(1.08*H.x,1.08*H.y,H.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&P.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(P.getHeroMagicProjectileVariants(u,"hero_tian_change")); !(t=i()).done;
                ){
                    var a=t.value;
                    P.spawnChangeMoonProjectile(e,m,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(N),{
                position:M,eulerAngles:new s(0,0,h),scale:H
            },{
                easing:"sineInOut"
            }).call((function(){
                m.isValid&&(m.setPosition(M),m.setRotationFromEuler(0,0,h),m.setScale(H)),P.deps.restartHeroDefaultWeaponIdle(r),P.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playNiumaKeyboardAttack(e,i,r,c,d,u) {
        var h,f,_=this,P=null!=(h=e.getChildByName(p))?h:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=P&&P.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(P);
            var m=this.deps.getPlayerUnitPivotIdlePosition(r.type),O=this.hooks.getHeroDefaultWeaponBasePosition(r,P.position.z),M=null==(f=P.getComponent(n))?void 0:f.spriteFrame,C=M?g(M):1,A=S("hero_niuma"),y=new s(C*A,C*A,1);
            i.setPosition(m),i.setScale(s.ONE),P.setPosition(O),P.setRotationFromEuler(0,0,0),P.setScale(y),this.hooks.playHeroTextPulse(i,m,r.uid,d,t({

            },E,{
                windupSeconds:H,thrustSeconds:.05,holdSeconds:.02,returnSeconds:I,textPulseScale:1.04
            })),l(P).to(this.scaleBattleSeconds(H),{
                position:new s(O.x-2,O.y+3,O.z),eulerAngles:new s(0,0,-4),scale:new s(1.12*y.x,1.12*y.y,y.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.05),{
                position:new s(O.x+5,O.y-1,O.z),eulerAngles:new s(0,0,6),scale:new s(1.08*y.x,1.08*y.y,y.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&_.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(_.getHeroMagicProjectileVariants(u,"hero_niuma")); !(t=i()).done;
                ){
                    var a=t.value;
                    _.spawnNiumaKeyboardProjectile(e,P,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(I),{
                position:O,eulerAngles:new s(0,0,0),scale:y
            },{
                easing:"sineInOut"
            }).call((function(){
                P.isValid&&(P.setPosition(O),P.setRotationFromEuler(0,0,0),P.setScale(y)),_.deps.restartHeroDefaultWeaponIdle(r),_.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    playWangpoWatermelonAttack(e,i,r,c,d,u) {
        var h,f,_=this,P=null!=(h=e.getChildByName(p))?h:this.deps.ensureHeroDefaultWeaponNode(r);
        if(null!=P&&P.isValid){
            a.stopAllByTarget(i),a.stopAllByTarget(P);
            var m=this.deps.getPlayerUnitPivotIdlePosition(r.type),O=this.hooks.getHeroDefaultWeaponBasePosition(r,P.position.z),M=null==(f=P.getComponent(n))?void 0:f.spriteFrame,C=M?g(M):1,A=S("hero_wangpo"),y=new s(C*A,C*A,1);
            i.setPosition(m),i.setScale(s.ONE),P.setPosition(O),P.setRotationFromEuler(0,0,0),P.setScale(y),this.hooks.playHeroTextPulse(i,m,r.uid,d,t({

            },E,{
                windupSeconds:R,thrustSeconds:.05,holdSeconds:.02,returnSeconds:v,textPulseScale:1.04
            })),l(P).to(this.scaleBattleSeconds(R),{
                position:new s(O.x-4,O.y+15,O.z),eulerAngles:new s(0,0,-12),scale:new s(.86*y.x,.86*y.y,y.z)
            },{
                easing:"quadOut"
            }).to(this.scaleBattleSeconds(.055),{
                position:new s(O.x+8,O.y+5,O.z),eulerAngles:new s(0,0,18),scale:new s(1.2*y.x,1.2*y.y,y.z)
            },{
                easing:"quadIn"
            }).call((function(){
                if(c&&_.hooks.isCurrentAttack(r.uid,d))for(var t,i=o(_.getHeroMagicProjectileVariants(u,"hero_wangpo")); !(t=i()).done;
                ){
                    var a=t.value;
                    _.spawnWangpoWatermelonProjectile(e,P,r,c,d,a)
                }
            })).to(this.scaleBattleSeconds(v),{
                position:O,eulerAngles:new s(0,0,0),scale:y
            },{
                easing:"sineInOut"
            }).call((function(){
                P.isValid&&(P.setPosition(O),P.setRotationFromEuler(0,0,0),P.setScale(y)),_.deps.restartHeroDefaultWeaponIdle(r),_.hooks.restartIdleIfCurrent(r,d)
            })).start()
        }else this.hooks.playFallbackSpearAttack(e,i,r,c,d)
    }
    getHeroMagicProjectileVariants(e,t) {
        return"hero_niuma"!==t&&"hero_wangpo"!==t||"hero_magic_burst"!==e?"hero_niuma"!==t&&"hero_wangpo"!==t||"hero_magic_finisher"!==e?"hero_magic_burst"===e?"hero_youming_mamian"===t?[{
            delaySeconds:0,lateralOffset:-28,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.7,scale:.86
        },{
            delaySeconds:.055,lateralOffset:-9,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.95,scale:.94
        },{
            delaySeconds:.11,lateralOffset:9,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.95,scale:.94
        },{
            delaySeconds:.165,lateralOffset:28,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.7,scale:.86
        }]:"hero_youming_niutou"===t?[{
            delaySeconds:0,lateralOffset:-18,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.85,scale:1.04
        },{
            delaySeconds:.1,lateralOffset:18,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.85,scale:1.04
        },{
            delaySeconds:.19,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1.12,scale:1.14
        }]:"hero_youming_mengpo"===t?[{
            delaySeconds:0,lateralOffset:-16,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.7,scale:.92
        },{
            delaySeconds:.09,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.98,scale:1
        },{
            delaySeconds:.18,lateralOffset:16,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.7,scale:.92
        }]:"hero_tian_change"===t?[{
            delaySeconds:0,lateralOffset:-24,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1.12,scale:.96
        },{
            delaySeconds:.08,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1.28,scale:1.04
        },{
            delaySeconds:.16,lateralOffset:24,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1.12,scale:.96
        }]:[{
            delaySeconds:0,lateralOffset:-22,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.82,scale:.94
        },{
            delaySeconds:.07,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1,scale:1
        },{
            delaySeconds:.14,lateralOffset:22,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.82,scale:.94
        }]:"hero_magic_finisher"===e?"hero_youming_mamian"===t?[{
            delaySeconds:0,lateralOffset:-22,orbitSeconds:.22,orbitRadius:30,arcHeightMultiplier:1.02,scale:1
        },{
            delaySeconds:.08,lateralOffset:22,orbitSeconds:.22,orbitRadius:30,arcHeightMultiplier:1.02,scale:1
        },{
            delaySeconds:.2,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.9,scale:1.1
        }]:"hero_youming_niutou"===t?[{
            delaySeconds:0,lateralOffset:0,orbitSeconds:.32,orbitRadius:40,arcHeightMultiplier:1.06,scale:1.18
        },{
            delaySeconds:.18,lateralOffset:24,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.85,scale:.98
        }]:"hero_youming_mengpo"===t?[{
            delaySeconds:0,lateralOffset:-14,orbitSeconds:.28,orbitRadius:32,arcHeightMultiplier:1.18,scale:1.08
        },{
            delaySeconds:.16,lateralOffset:14,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.92,scale:.96
        }]:"hero_tian_change"===t?[{
            delaySeconds:0,lateralOffset:-26,orbitSeconds:.18,orbitRadius:34,arcHeightMultiplier:1.24,scale:1.02
        },{
            delaySeconds:.1,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1.35,scale:1.1
        },{
            delaySeconds:.18,lateralOffset:26,orbitSeconds:.18,orbitRadius:34,arcHeightMultiplier:1.24,scale:1.02
        }]:[{
            delaySeconds:0,lateralOffset:-18,orbitSeconds:.26,orbitRadius:34,arcHeightMultiplier:1.16,scale:1.08
        },{
            delaySeconds:.11,lateralOffset:18,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.95,scale:.96
        }]:[{
            delaySeconds:0,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:1,scale:1
        }]:[{
            delaySeconds:0,lateralOffset:-24,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.48,scale:.9
        },{
            delaySeconds:.05,lateralOffset:-8,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.62,scale:1
        },{
            delaySeconds:.1,lateralOffset:8,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.62,scale:1
        },{
            delaySeconds:.15,lateralOffset:24,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.48,scale:.9
        }]:[{
            delaySeconds:0,lateralOffset:-18,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.56,scale:.92
        },{
            delaySeconds:.055,lateralOffset:0,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.7,scale:1
        },{
            delaySeconds:.11,lateralOffset:18,orbitSeconds:0,orbitRadius:0,arcHeightMultiplier:.56,scale:.92
        }]
    }
    createHeroMagicProjectileCurve(e,t,o,i,a) {
        var n=new s(t.x-e.x,t.y-e.y,0),l=Math.max(.001,Math.hypot(n.x,n.y));
        n.x/=l,n.y/=l;
        var r=new s(-n.y,n.x,0),c=o.lateralOffset,d=new s(t.x+r.x*c,t.y+r.y*c,t.z),u=new s(e.x+r.x*c*.25,e.y+r.y*c*.25,e.z),p=c<0?-1:1,g=Math.max(0,o.orbitRadius),h=Math.atan2(r.y*p,r.x*p),S=o.orbitSeconds>0&&g>0?new s(e.x+Math.cos(h)*g,e.y+Math.sin(h)*g,e.z):u,f=Math.max(0,o.orbitSeconds),E=Math.max(.05,a);
        return{
            start:S,flightFrom:S,to:d,orbitCenter:e,orbitStartAngle:h,orbitDirection:p,orbitRadius:g,orbitSeconds:f,flightSeconds:E,totalSeconds:f+E,arcHeight:i*Math.max(.2,o.arcHeightMultiplier)
        }
    }
    getHeroMagicProjectilePosition(e,t) {
        var o=Math.max(0,Math.min(1,t))*e.totalSeconds;
        if(e.orbitSeconds>0&&e.orbitRadius>0&&o<e.orbitSeconds){
            var i=o/e.orbitSeconds,a=e.orbitStartAngle+2*Math.PI*e.orbitDirection*i;
            return new s(e.orbitCenter.x+Math.cos(a)*e.orbitRadius,e.orbitCenter.y+Math.sin(a)*e.orbitRadius,e.orbitCenter.z)
        }var n=e.flightSeconds<=0?1:Math.max(0,Math.min(1,(o-e.orbitSeconds)/e.flightSeconds));
        return new s(e.flightFrom.x+(e.to.x-e.flightFrom.x)*n,e.flightFrom.y+(e.to.y-e.flightFrom.y)*n+e.arcHeight*Math.sin(Math.PI*n),e.flightFrom.z+(e.to.z-e.flightFrom.z)*n)
    }
    setHeroMagicProjectileFrame(e,t,o) {
        var i;
        if(!(t.length<=1)){
            var a=Math.min(t.length-1,Math.floor(Math.max(0,o)*t.length*1.35)%t.length);
            e.spriteFrame=null!=(i=t[a])?i:t[0]
        }
    }
    startHeroMagicProjectileTravel(e,t,o,i,a,n,r,c,d,p,g,h,S,f,E,_) {
        var P=this;
        void 0===E&&(E=1),void 0===_&&(_=1);
        var m=u.add(r.position,c.position),O=this.deps.getUnitAttackHitPosition(d),M=new s(O.x,O.y+g,0),C=this.createHeroMagicProjectileCurve(m,M,p,h,S),A={
            t:0
        },y=this.getHeroMagicProjectilePosition(C,0),T=this.getHeroMagicProjectilePosition(C,.035);
        e.setPosition(y),e.setScale(new s(p.scale*E,p.scale*E,1)),e.setRotationFromEuler(0,0,u.getAngleFromPoints(y,T)+f),a.addChild(e),e.setSiblingIndex(this.deps.getNodeChildCount(a)-1),l(t).delay(this.scaleBattleSeconds(p.delaySeconds)).to(this.scaleBattleSeconds(.045),{
            opacity:255
        },{
            easing:"quadOut"
        }).start(),l(A).delay(this.scaleBattleSeconds(p.delaySeconds)).to(this.scaleBattleSeconds(C.totalSeconds),{
            t:1
        },{
            easing:"quadOut",onUpdate:function(){
                if(P.deps.isAlive()&&e.isValid){
                    var t=P.getHeroMagicProjectilePosition(C,A.t),a=P.getHeroMagicProjectilePosition(C,Math.min(1,A.t+.035));
                    e.setPosition(t),e.setRotationFromEuler(0,0,u.getAngleFromPoints(t,a)+f);
                    var n=Math.sin(Math.max(0,Math.min(1,A.t))*Math.PI*.5),l=p.scale*(E+(_-E)*n);
                    e.setScale(new s(l,l,1)),P.setHeroMagicProjectileFrame(o,i,A.t)
                }
            }
        }).call((function(){
            P.deps.isAlive()&&e.isValid&&(e.setPosition(C.to),e.setScale(new s(p.scale*_,p.scale*_,1)),l(t).to(P.scaleBattleSeconds(.08),{
                opacity:0
            },{
                easing:"quadIn"
            }).call((function(){
                P.deps.isAlive()&&e.isValid&&P.deps.releaseNode(n,e)
            })).start())
        })).start()
    }
    spawnYanwangTalismanProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],f=this.deps.getYanwangTalismanProjectileFrames();
            if(0!==f.length){
                var E=this.deps.acquireNode(w,(function(){
                    return g.createYanwangTalismanProjectileNode()
                }));
                E.name="YanwangTalismanProjectile_"+o.uid,a.stopAllByTarget(E);
                var _=null!=(d=E.getComponent(r))?d:E.addComponent(r);
                a.stopAllByTarget(_),_.opacity=0;
                var P=null!=(u=E.getComponent(n))?u:E.addComponent(n);
                P.sizeMode=n.SizeMode.CUSTOM,P.spriteFrame=f[0],(null!=(p=E.getComponent(c))?p:E.addComponent(c)).setContentSize(F,b),this.startHeroMagicProjectileTravel(E,_,P,f,h,w,e,t,i,S,18,36,L,j)
            }else this.deps.ensureYanwangTalismanProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnYanwangTalismanProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnMengpoSoupProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],f=this.deps.getMengpoSoupProjectileFrames();
            if(0!==f.length){
                var E=this.deps.acquireNode(k,(function(){
                    return g.createMengpoSoupProjectileNode()
                }));
                E.name="MengpoSoupProjectile_"+o.uid,a.stopAllByTarget(E);
                var _=null!=(d=E.getComponent(r))?d:E.addComponent(r);
                a.stopAllByTarget(_),_.opacity=0;
                var P=null!=(u=E.getComponent(n))?u:E.addComponent(n);
                P.sizeMode=n.SizeMode.CUSTOM,P.spriteFrame=f[0],(null!=(p=E.getComponent(c))?p:E.addComponent(c)).setContentSize(B,z),this.startHeroMagicProjectileTravel(E,_,P,f,h,k,e,t,i,S,14,22,W,x)
            }else this.deps.ensureMengpoSoupProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnMengpoSoupProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnMamianGhostFireProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],f=this.deps.getMamianGhostFireProjectileFrames();
            if(0!==f.length){
                var E=this.deps.acquireNode(D,(function(){
                    return g.createMamianGhostFireProjectileNode()
                }));
                E.name="MamianGhostFireProjectile_"+o.uid,a.stopAllByTarget(E);
                var _=null!=(d=E.getComponent(r))?d:E.addComponent(r);
                a.stopAllByTarget(_),_.opacity=0;
                var P=null!=(u=E.getComponent(n))?u:E.addComponent(n);
                P.sizeMode=n.SizeMode.CUSTOM,P.spriteFrame=f[0],(null!=(p=E.getComponent(c))?p:E.addComponent(c)).setContentSize(U,G),this.startHeroMagicProjectileTravel(E,_,P,f,h,D,e,t,i,S,16,26,V,J)
            }else this.deps.ensureMamianGhostFireProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnMamianGhostFireProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnNiutouHellfireProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],f=this.deps.getNiutouHellfireProjectileFrames();
            if(0!==f.length){
                var E=this.deps.acquireNode(Y,(function(){
                    return g.createNiutouHellfireProjectileNode()
                }));
                E.name="NiutouHellfireProjectile_"+o.uid,a.stopAllByTarget(E);
                var _=null!=(d=E.getComponent(r))?d:E.addComponent(r);
                a.stopAllByTarget(_),_.opacity=0;
                var P=null!=(u=E.getComponent(n))?u:E.addComponent(n);
                P.sizeMode=n.SizeMode.CUSTOM,P.spriteFrame=f[0],(null!=(p=E.getComponent(c))?p:E.addComponent(c)).setContentSize(q,K),this.startHeroMagicProjectileTravel(E,_,P,f,h,Y,e,t,i,S,16,26,X,Q)
            }else this.deps.ensureNiutouHellfireProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnNiutouHellfireProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnChangeMoonProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],f=this.deps.getChangeMoonProjectileFrames();
            if(0!==f.length){
                var E=this.deps.acquireNode(Z,(function(){
                    return g.createChangeMoonProjectileNode()
                }));
                E.name="ChangeMoonProjectile_"+o.uid,a.stopAllByTarget(E);
                var _=null!=(d=E.getComponent(r))?d:E.addComponent(r);
                a.stopAllByTarget(_),_.opacity=0;
                var P=null!=(u=E.getComponent(n))?u:E.addComponent(n);
                P.sizeMode=n.SizeMode.CUSTOM,P.spriteFrame=f[0],(null!=(p=E.getComponent(c))?p:E.addComponent(c)).setContentSize($,ee),this.startHeroMagicProjectileTravel(E,_,P,f,h,Z,e,t,i,S,16,30,te,oe)
            }else this.deps.ensureChangeMoonProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnChangeMoonProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnNiumaKeyboardProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],E=this.deps.getNiumaKeyboardProjectileFrames(),_=this.getWeaponProjectileFrames(t,E);
            if(0!==_.length){
                var P=this.deps.acquireNode(ie,(function(){
                    return g.createNiumaKeyboardProjectileNode()
                }));
                P.name="NiumaKeyboardProjectile_"+o.uid,a.stopAllByTarget(P);
                var m=null!=(d=P.getComponent(r))?d:P.addComponent(r);
                a.stopAllByTarget(m),m.opacity=0;
                var O=null!=(u=P.getComponent(n))?u:P.addComponent(n);
                O.sizeMode=n.SizeMode.CUSTOM,(null!=(p=P.getComponent(c))?p:P.addComponent(c)).setContentSize(ae,ne),f(O,_[0],ae,ne),this.startHeroMagicProjectileTravel(P,m,O,_,h,ie,e,t,i,S,14,14,se,le)
            }else this.deps.ensureNiumaKeyboardProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnNiumaKeyboardProjectile(e,t,o,i,s,S)
            }))
        }
    }
    spawnWangpoWatermelonProjectile(e,t,o,i,s,l) {
        var d,u,p,g=this,h=this.deps.getAttackEffectsLayer();
        if(null!=h&&h.isValid&&e.isValid&&t.isValid){
            var S=null!=l?l:this.getHeroMagicProjectileVariants()[0],E=this.deps.getWangpoWatermelonProjectileFrames(),_=this.getWeaponProjectileFrames(t,E);
            if(0!==_.length){
                var P=this.deps.acquireNode(re,(function(){
                    return g.createWangpoWatermelonProjectileNode()
                }));
                P.name="WangpoWatermelonProjectile_"+o.uid,a.stopAllByTarget(P);
                var m=null!=(d=P.getComponent(r))?d:P.addComponent(r);
                a.stopAllByTarget(m),m.opacity=0;
                var O=null!=(u=P.getComponent(n))?u:P.addComponent(n);
                O.sizeMode=n.SizeMode.CUSTOM,(null!=(p=P.getComponent(c))?p:P.addComponent(c)).setContentSize(ce,de),f(O,_[0],ce,de),this.startHeroMagicProjectileTravel(P,m,O,_,h,re,e,t,i,S,14,26,ue,pe,.45,1.25)
            }else this.deps.ensureWangpoWatermelonProjectileFrames((function(){
                g.hooks.isCurrentAttack(o.uid,s)&&g.spawnWangpoWatermelonProjectile(e,t,o,i,s,S)
            }))
        }
    }
    getWeaponProjectileFrames(e,t) {
        var o,i=null==(o=e.getComponent(n))?void 0:o.spriteFrame;
        return i?[i]:t
    }
    createYanwangTalismanProjectileNode() {
        var e=new d("YanwangTalismanProjectile");
        return e.addComponent(c).setContentSize(F,b),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createMengpoSoupProjectileNode() {
        var e=new d("MengpoSoupProjectile");
        return e.addComponent(c).setContentSize(B,z),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createMamianGhostFireProjectileNode() {
        var e=new d("MamianGhostFireProjectile");
        return e.addComponent(c).setContentSize(U,G),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createNiutouHellfireProjectileNode() {
        var e=new d("NiutouHellfireProjectile");
        return e.addComponent(c).setContentSize(q,K),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createChangeMoonProjectileNode() {
        var e=new d("ChangeMoonProjectile");
        return e.addComponent(c).setContentSize($,ee),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createNiumaKeyboardProjectileNode() {
        var e=new d("NiumaKeyboardProjectile");
        return e.addComponent(c).setContentSize(ae,ne),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    createWangpoWatermelonProjectileNode() {
        var e=new d("WangpoWatermelonProjectile");
        return e.addComponent(c).setContentSize(ce,de),e.addComponent(n).sizeMode=n.SizeMode.CUSTOM,e.addComponent(r),e
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e*ge)
    }
}

const e = BattleHeroMagicAttackAnimator;
