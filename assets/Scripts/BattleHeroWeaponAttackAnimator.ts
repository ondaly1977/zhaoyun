// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroWeaponAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy, Sprite, Tween, UITransform, UIOpacity, Vec3, tween, Node } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { HERO_DEFAULT_WEAPON_NODE, HERO_DEFAULT_WEAPON_HEIGHT, HERO_DEFAULT_WEAPON_IDLE_ANGLE } from './BattleHeroComposeFrameView';
import { HERO_DI_WEAPON_ORBIT_RADIUS_CELLS, HERO_DI_WEAPON_ORBIT_CIRCLE_DIAMETER_CELLS, HERO_DI_WEAPON_ORBIT_CIRCLE_POOL_KEY, HERO_DI_WEAPON_ORBIT_POOL_KEY, HERO_DEFAULT_SPEAR_PROFILE, HERO_DI_WEAPON_ORBIT_START_SECONDS, HERO_DI_WEAPON_ORBIT_SECONDS, HERO_DI_WEAPON_ORBIT_END_SECONDS, HERO_DI_WEAPON_ORBIT_CIRCLE_ROTATIONS, HERO_DI_WEAPON_ORBIT_CIRCLE_PULSE, HERO_DI_WEAPON_ORBIT_CIRCLE_OPACITY, HERO_DI_WEAPON_ORBIT_ROTATIONS, HERO_WEAPON_SPIN_RETURN_ARC_INTERVAL, HERO_WEAPON_SPIN_RETURN_SECONDS, HERO_WEAPON_SPIN_RETURN_ORBIT_RADIUS, HERO_WEAPON_SPIN_RETURN_ROTATIONS, HERO_SWORD_SLASH_WINDUP_SECONDS, HERO_SWORD_SLASH_STRIKE_SECONDS, HERO_SWORD_SLASH_HOLD_SECONDS, HERO_SWORD_SLASH_RETURN_SECONDS, HERO_SWORD_SLASH_SIDE_DISTANCE, HERO_SWORD_SLASH_BACK_DISTANCE, HERO_SWORD_SLASH_FORWARD_DISTANCE, HERO_SWORD_SLASH_ARC_SCALE, HERO_SPEAR_LINE_PIERCE_DISTANCE, HERO_SPEAR_LINE_PIERCE_WINDUP_SECONDS, HERO_SPEAR_LINE_PIERCE_THRUST_SECONDS, HERO_SPEAR_LINE_PIERCE_RETURN_SECONDS, SPEAR_ATTACK_FORWARD_DISTANCE, HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE } from './BattleBoardAttackTuning';

const t = extendsHelper;
const o = cclegacy;
const s = Sprite;
const a = Tween;
const n = UITransform;
const i = UIOpacity;
const l = Vec3;
const r = tween;
const d = Node;
const c = BattleAttackGeometry;
const u = HERO_DEFAULT_WEAPON_NODE;
const p = HERO_DEFAULT_WEAPON_HEIGHT;
const h = HERO_DEFAULT_WEAPON_IDLE_ANGLE;
const S = HERO_DI_WEAPON_ORBIT_RADIUS_CELLS;
const f = HERO_DI_WEAPON_ORBIT_CIRCLE_DIAMETER_CELLS;
const O = HERO_DI_WEAPON_ORBIT_CIRCLE_POOL_KEY;
const A = HERO_DI_WEAPON_ORBIT_POOL_KEY;
const _ = HERO_DEFAULT_SPEAR_PROFILE;
const g = HERO_DI_WEAPON_ORBIT_START_SECONDS;
const E = HERO_DI_WEAPON_ORBIT_SECONDS;
const H = HERO_DI_WEAPON_ORBIT_END_SECONDS;
const R = HERO_DI_WEAPON_ORBIT_CIRCLE_ROTATIONS;
const N = HERO_DI_WEAPON_ORBIT_CIRCLE_PULSE;
const P = HERO_DI_WEAPON_ORBIT_CIRCLE_OPACITY;
const D = HERO_DI_WEAPON_ORBIT_ROTATIONS;
const y = HERO_WEAPON_SPIN_RETURN_ARC_INTERVAL;
const m = HERO_WEAPON_SPIN_RETURN_SECONDS;
const C = HERO_WEAPON_SPIN_RETURN_ORBIT_RADIUS;
const T = HERO_WEAPON_SPIN_RETURN_ROTATIONS;
const I = HERO_SWORD_SLASH_WINDUP_SECONDS;
const k = HERO_SWORD_SLASH_STRIKE_SECONDS;
const W = HERO_SWORD_SLASH_HOLD_SECONDS;
const B = HERO_SWORD_SLASH_RETURN_SECONDS;
const w = HERO_SWORD_SLASH_SIDE_DISTANCE;
const v = HERO_SWORD_SLASH_BACK_DISTANCE;
const x = HERO_SWORD_SLASH_FORWARD_DISTANCE;
const M = HERO_SWORD_SLASH_ARC_SCALE;
const F = HERO_SPEAR_LINE_PIERCE_DISTANCE;
const L = HERO_SPEAR_LINE_PIERCE_WINDUP_SECONDS;
const b = HERO_SPEAR_LINE_PIERCE_THRUST_SECONDS;
const U = HERO_SPEAR_LINE_PIERCE_RETURN_SECONDS;
const V = SPEAR_ATTACK_FORWARD_DISTANCE;
const z = HERO_NORMAL_ATTACK_VISUAL_SECONDS_SCALE;

export class BattleHeroWeaponAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        this.deps=e,this.hooks=t
    }
    playHeroDiWeaponOrbitAttack(e,o,d,y,m,C) {
        var T,I,k,W,B,w=this;
        void 0===C&&(C=_);
        var v=this.deps.getHeroDiWeaponOrbitCircleSpriteFrame(),x=this.deps.getAttackEffectsLayer();
        if(v)if(null!=x&&x.isValid){
            var M=null!=(T=e.getChildByName(u))?T:this.deps.ensureHeroDefaultWeaponNode(d),F=null!=(I=null==M||null==(k=M.getComponent(s))?void 0:k.spriteFrame)?I:null;
            a.stopAllByTarget(o),null!=M&&M.isValid&&a.stopAllByTarget(M),this.deps.bringUnitNodeToTop(e);
            for(var L=this.deps.getPlayerUnitPivotIdlePosition(d.type),b=this.deps.getCellSize(),U=b.width*S,V=b.height*S,z=this.deps.getUnitAttackHitPosition(d),q=Math.max(b.width,b.height)*f,K=[{
                node:this.deps.acquireNode(O,(function(){
                    return w.createHeroDiWeaponOrbitCircleNode()
                })),opacityScale:1,scaleBase:1,rotationOffset:0,direction:1
            }],Y=0,G=K; Y<G.length;
            Y++){
                var J,X,j,Q=G[Y],Z=null!=(J=Q.node.getComponent(n))?J:Q.node.addComponent(n);
                Z.setContentSize(q,q),Z.setAnchorPoint(.5,.5);
                var $=null!=(X=Q.node.getComponent(s))?X:Q.node.addComponent(s);
                $.sizeMode=s.SizeMode.CUSTOM,$.spriteFrame=v;
                var ee=null!=(j=Q.node.getComponent(i))?j:Q.node.addComponent(i);
                a.stopAllByTarget(Q.node),a.stopAllByTarget(ee),ee.opacity=0,Q.node.name="HeroDiWeaponOrbitCircle_"+d.uid,Q.node.setPosition(z),Q.node.setRotationFromEuler(0,0,Q.rotationOffset),Q.node.setScale(new l(Q.scaleBase,Q.scaleBase,1)),x.addChild(Q.node),Q.node.setSiblingIndex(this.deps.getNodeChildCount(x)-1)
            }var te=!(null==M||!M.isValid||!F),oe=null!=M&&M.isValid?this.hooks.getHeroDefaultWeaponBasePosition(d,M.position.z):new l(0,0,0),se=null!=M&&M.isValid?null!=(W=M.getComponent(i))?W:M.addComponent(i):null,ae=null!=(B=null==se?void 0:se.opacity)?B:255,ne=null!=M&&M.isValid?M.scale.clone():new l(1,1,1),ie=te?this.deps.acquireNode(A,(function(){
                return w.createHeroDiWeaponOrbitNode()
            })):null,le=null!=M&&M.isValid?c.add(e.position,M.position):new l(z.x,z.y,0);
            if(ie&&F){
                var re,de,ce,ue,pe,he=null==M?void 0:M.getComponent(n),Se=null!=(re=ie.getComponent(n))?re:ie.addComponent(n),fe=null==he?void 0:he.contentSize;
                Se.setContentSize(null!=(de=null==fe?void 0:fe.width)?de:p,null!=(ce=null==fe?void 0:fe.height)?ce:p),Se.setAnchorPoint(.5,.08);
                var Oe=null!=(ue=ie.getComponent(s))?ue:ie.addComponent(s);
                Oe.sizeMode=s.SizeMode.CUSTOM,Oe.spriteFrame=F;
                var Ae=null!=(pe=ie.getComponent(i))?pe:ie.addComponent(i);
                a.stopAllByTarget(ie),a.stopAllByTarget(Ae),Ae.opacity=255,ie.name="HeroDiWeaponOrbit_"+d.uid,ie.setPosition(le),ie.setScale(new l(1.1*ne.x,1.1*ne.y,ne.z)),ie.setRotationFromEuler(0,0,h),x.addChild(ie),ie.setSiblingIndex(this.deps.getNodeChildCount(x)-1)
            }var _e={
                t:0
            },ge=!1,Ee=function(){
                if(!ge){
                    ge=!0;
                    for(var e=w.deps.isAlive(),t=0,o=K; t<o.length;
                    t++){
                        var s=o[t];
                        a.stopAllByTarget(s.node),s.node.isValid&&w.deps.releaseNode(O,s.node)
                    }null!=ie&&ie.isValid&&(a.stopAllByTarget(ie),w.deps.releaseNode(A,ie)),e&&null!=M&&M.isValid&&se&&(se.opacity=ae,M.setPosition(oe),M.setRotationFromEuler(0,0,h),M.setScale(ne),w.deps.restartHeroDefaultWeaponIdle(d)),e&&w.hooks.restartIdleIfCurrent(d,m)
                }
            };
            o.setPosition(L),o.setScale(l.ONE),null!=M&&M.isValid&&se&&(M.setPosition(oe),M.setRotationFromEuler(0,0,h),se.opacity=55),this.hooks.playHeroTextPulse(o,L,d.uid,m,t({

            },_,{
                windupSeconds:g,thrustSeconds:.08,holdSeconds:E-g-H,returnSeconds:H,textPulseScale:1.22
            })),r(_e).to(this.scaleBattleSeconds(E),{
                t:1
            },{
                easing:"linear",onUpdate:function(){
                    if(w.deps.isAlive())if(w.hooks.isCurrentAttack(d.uid,m)){
                        for(var e=_e.t*E,t=Math.min(1,e/g),o=1-Math.max(0,(e-(E-H))/H),s=Math.max(0,Math.min(t,o)),a=0,n=K; a<n.length;
                        a++){
                            var r=n[a];
                            if(!r.node.isValid)return void Ee();
                            var c=r.rotationOffset+r.direction*R*360*_e.t,u=r.rotationOffset*Math.PI/180,p=r.scaleBase*(1+Math.sin(_e.t*Math.PI*2*6+u)*N),S=r.node.getComponent(i);
                            S&&(S.opacity=Math.round(P*r.opacityScale*s)),r.node.setPosition(z),r.node.setRotationFromEuler(0,0,c),r.node.setScale(new l(p,p,1))
                        }if(null!=ie&&ie.isValid){
                            var f=Math.min(1,e/g),O=Math.max(0,(e-(E-H))/H),A=2*Math.PI*D*_e.t,_=1+.08*Math.sin(.5*A),y=new l(z.x+Math.cos(A)*U*_,z.y+Math.sin(A)*V*_,0),C=new l(le.x+(y.x-le.x)*f,le.y+(y.y-le.y)*f,0),T=O<=0?C:new l(C.x+(le.x-C.x)*O,C.y+(le.y-C.y)*O,0);
                            ie.setPosition(T),ie.setRotationFromEuler(0,0,h+360*D*_e.t),ie.setScale(new l(ne.x*(1.12+.12*_),ne.y*(1.12+.12*_),ne.z))
                        }
                    }else Ee();
                    else Ee()
                }
            }).call(Ee).start()
        }else this.playHeroDefaultSpearAttack(e,o,d,y,m,C);
        else this.deps.ensureHeroDiWeaponOrbitCircleSpriteFrame((function(){
            w.hooks.isCurrentAttack(d.uid,m)&&e.isValid&&o.isValid&&w.playHeroDiWeaponOrbitAttack(e,o,d,y,m,C)
        }))
    }
    playHeroWeaponSpinReturnAttack(e,o,s,n,i,d) {
        var c=this;
        void 0===d&&(d=_);
        var u=this.getVisibleHeroWeapon(e,s);
        if(this.hasVisibleWeaponSprite(u)&&n){
            a.stopAllByTarget(o),a.stopAllByTarget(u);
            var p=this.deps.getPlayerUnitPivotIdlePosition(s.type),S=this.hooks.getHeroDefaultWeaponBasePosition(s,u.position.z),f=this.deps.getUnitAttackHitPosition(n),O=new l(f.x-e.position.x,f.y-e.position.y,S.z),A={
                t:0,lastArcT:-y,lastArcX:S.x,lastArcY:S.y
            };
            o.setPosition(p),o.setScale(l.ONE),u.setPosition(S),u.setRotationFromEuler(0,0,h),this.hooks.restoreHeroDefaultWeaponAttackScale(s,u),this.hooks.playHeroTextPulse(o,p,s.uid,i,t({

            },_,{
                windupSeconds:.12,thrustSeconds:.08,holdSeconds:m-.2,returnSeconds:.2,textPulseScale:1.15
            })),r(A).to(this.scaleHeroNormalBattleSeconds(m),{
                t:1
            },{
                easing:"linear",onUpdate:function(){
                    if(c.deps.isAlive()&&u.isValid&&c.hooks.isCurrentAttack(s.uid,i)){
                        var t=A.t,o=Math.min(1,t/.16),a=Math.max(0,(t-.88)/.12),n=2*Math.PI*T*t,r=new l(Math.cos(n)*C,Math.sin(n)*C*.45,0),d=new l(O.x+r.x,O.y+r.y,S.z),p=new l(S.x+(d.x-S.x)*o,S.y+(d.y-S.y)*o,S.z),f=a<=0?p:new l(p.x+(S.x-p.x)*a,p.y+(S.y-p.y)*a,S.z);
                        u.setPosition(f),u.setRotationFromEuler(0,0,h+360*T*t),t-A.lastArcT>=y&&(c.hooks.playWeaponArcSwingEffectBetween(e,new l(A.lastArcX,A.lastArcY,S.z),f,h+360*T*t,1.18,!1),A.lastArcT=t,A.lastArcX=f.x,A.lastArcY=f.y)
                    }
                }
            }).call((function(){
                c.deps.isAlive()&&(u.isValid&&(u.setPosition(S),u.setRotationFromEuler(0,0,h)),c.deps.restartHeroDefaultWeaponIdle(s),c.hooks.restartIdleIfCurrent(s,i))
            })).start()
        }else this.playHeroDefaultSpearAttack(e,o,s,n,i,d)
    }
    playHeroDefaultSpearAttack(e,t,o,s,n,i) {
        var d,u,p=this;
        void 0===i&&(i=_);
        var S=this.getVisibleHeroWeapon(e,o);
        if(this.hasVisibleWeaponSprite(S)){
            a.stopAllByTarget(t),a.stopAllByTarget(S);
            var f=this.deps.getPlayerUnitPivotIdlePosition(o.type),O=this.hooks.getHeroDefaultWeaponBasePosition(o,S.position.z),A=s?this.hooks.getAngleToward(o,s):h,g=s?A:this.hooks.getNearestAngle(A,h),E=c.getOffset(A,-i.backDistance),H=this.getHeroDefaultSpearForwardOffset(e,O,A,s,i),R=i.sweepAngleOffset?this.hooks.getNearestAngle(A,A+i.sweepAngleOffset):A,N=i.sweepDistance?c.add(c.add(O,H),c.getOffset(R,i.sweepDistance)):c.add(O,H);
            t.setPosition(f),t.setScale(l.ONE),S.setPosition(O),S.setRotationFromEuler(0,0,A),this.hooks.restoreHeroDefaultWeaponAttackScale(o,S),this.hooks.playHeroTextPulse(t,f,o.uid,n,i);
            var P=r(S).to(this.scaleHeroNormalBattleSeconds(i.windupSeconds),{
                position:c.add(O,E)
            },{
                easing:"quadOut"
            });
            if((null!=(d=i.comboThrusts)?d:0)>1){
                for(var D,y,m=Math.max(1,null!=(D=i.comboThrusts)?D:1),C=null!=(y=i.comboRetractDistance)?y:i.backDistance,T=function(){
                    var t,a,r,d=(null!=(t=null==(a=i.comboAngleOffsets)?void 0:a[I])?t:0)+p.getHeroComboAngleJitter(o.uid,n,I,null!=(r=i.comboAngleJitter)?r:0),u=p.hooks.getNearestAngle(A,A+d),h=p.getHeroDefaultSpearForwardOffset(e,O,u,s,i),S=c.getOffset(u,-C); P.to(p.scaleHeroNormalBattleSeconds(i.thrustSeconds),{
                        position:c.add(O,h),eulerAngles:new l(0,0,u)
                    },{
                        easing:"quadIn"
                    }).call((function(){
                        return p.hooks.playSpearThrustHitEffect(e,O,h,u,i)
                    })).delay(p.scaleHeroNormalBattleSeconds(i.holdSeconds)).to(p.scaleHeroNormalBattleSeconds(i.thrustSeconds),{
                        position:c.add(O,S)
                    },{
                        easing:"quadOut"
                    })
                },I=0;
                I<m;
                I+=1)T();
                P.call((function(){
                    return p.hooks.returnHeroDefaultWeapon(S,A,g,O,i.returnSeconds,s?A:h,o,n)
                })).start()
            }else P.to(this.scaleHeroNormalBattleSeconds(i.thrustSeconds),{
                position:c.add(O,H)
            },{
                easing:"quadIn"
            }).call((function(){
                return p.hooks.playSpearThrustHitEffect(e,O,H,A,i)
            })).to(this.scaleHeroNormalBattleSeconds(null!=(u=i.sweepSeconds)?u:0),{
                position:N,eulerAngles:new l(0,0,R)
            },{
                easing:"quadOut"
            }).call((function(){
                var t;
                (null!=(t=i.sweepSeconds)?t:0)>0&&p.hooks.playWeaponArcSwingEffectBetween(e,c.add(O,H),N,R,i.sweepDistance?1.32:1.12,i.sweepAngleOffset&&i.sweepAngleOffset<0)
            })).delay(this.scaleHeroNormalBattleSeconds(i.holdSeconds)).call((function(){
                return p.hooks.returnHeroDefaultWeapon(S,R,g,O,i.returnSeconds,s?A:h,o,n)
            })).start()
        }else{
            var k=this.deps.getPlayerUnitPivotIdlePosition(o.type);
            this.hooks.playHeroTextPulse(t,k,o.uid,n,i)
        }
    }
    playHeroSwordSlashAttack(e,o,s,n,i) {
        var d=this,u=this.getVisibleHeroWeapon(e,s);
        if(this.hasVisibleWeaponSprite(u)){
            a.stopAllByTarget(o),a.stopAllByTarget(u);
            var p=this.deps.getPlayerUnitPivotIdlePosition(s.type),S=this.hooks.getHeroDefaultWeaponBasePosition(s,u.position.z),f=n?this.hooks.getAngleToward(s,n):h,O=this.hooks.getHorizontalAttackDirection(s,n),A=i%4==0,g=i%5==0,E=i%2==0?O:-O,H=this.hooks.getNearestAngle(f,f-(g?24:58)*E),R=this.hooks.getNearestAngle(H,f+(g?18:66)*E),N=n?f:this.hooks.getNearestAngle(R,h),P=c.getOffset(f+90*E,g?8:w),D=g?x+38:x,y=c.add(c.add(S,c.getOffset(f,-v)),P),m=c.add(c.add(S,c.getOffset(f,D)),c.getOffset(f-90*E,g?6:.7*w)),C=c.add(c.add(S,c.getOffset(f,.55*-v)),c.getOffset(f-90*E,.85*w)),T=c.add(c.add(S,c.getOffset(f,.86*x)),c.getOffset(f+90*E,.6*w));
            o.setPosition(p),o.setScale(l.ONE),u.setPosition(S),u.setRotationFromEuler(0,0,f),this.hooks.restoreHeroDefaultWeaponAttackScale(s,u),this.hooks.playHeroTextPulse(o,p,s.uid,i,t({

            },_,{
                windupSeconds:I,thrustSeconds:k,holdSeconds:W,returnSeconds:B,textPulseScale:1.1
            })),r(u).to(this.scaleHeroNormalBattleSeconds(I),{
                position:y,eulerAngles:new l(0,0,H),scale:new l(.96,1.04,1)
            },{
                easing:"quadOut"
            }).to(this.scaleHeroNormalBattleSeconds(k),{
                position:m,eulerAngles:new l(0,0,R),scale:new l(1.08,1.08,1)
            },{
                easing:"quadIn"
            }).call((function(){
                d.hooks.playWeaponArcSwingEffectBetween(e,y,m,R,M,O<0),d.hooks.spawnBladeHitEffect(s,n,R)
            })).delay(this.scaleHeroNormalBattleSeconds(A?.025:W)).call((function(){
                A&&u.isValid&&d.hooks.isCurrentAttack(s.uid,i)&&r(u).to(d.scaleHeroNormalBattleSeconds(.7*k),{
                    position:C,eulerAngles:new l(0,0,d.hooks.getNearestAngle(R,f-46*E)),scale:new l(.98,1.04,1)
                },{
                    easing:"quadOut"
                }).to(d.scaleHeroNormalBattleSeconds(.85*k),{
                    position:T,eulerAngles:new l(0,0,d.hooks.getNearestAngle(R,f+54*E)),scale:new l(1.06,1.06,1)
                },{
                    easing:"quadIn"
                }).call((function(){
                    d.hooks.playWeaponArcSwingEffectBetween(e,C,T,f,.92*M,E>0)
                })).start()
            })).delay(this.scaleHeroNormalBattleSeconds(A?1.65*k:0)).call((function(){
                return d.hooks.returnHeroDefaultWeapon(u,A?f+54*E:R,N,S,B,n?f:h,s,i)
            })).start()
        }else{
            var F=this.deps.getPlayerUnitPivotIdlePosition(s.type);
            this.hooks.playHeroTextPulse(o,F,s.uid,i,t({

            },_,{
                windupSeconds:I,thrustSeconds:k,holdSeconds:W,returnSeconds:B,textPulseScale:1.08
            }))
        }
    }
    playHeroSpearLinePierceAttack(e,o,s,n,i,d) {
        var u=this;
        void 0===d&&(d=_);
        var p=this.getVisibleHeroWeapon(e,s);
        if(this.hasVisibleWeaponSprite(p)){
            a.stopAllByTarget(o),a.stopAllByTarget(p);
            var S=this.deps.getPlayerUnitPivotIdlePosition(s.type),f=this.hooks.getHeroDefaultWeaponBasePosition(s,p.position.z),O=n?this.hooks.getAngleToward(s,n):h,A=n?O:this.hooks.getNearestAngle(O,h),g=c.getOffset(O,-d.backDistance-18),E=n?this.getHeroDefaultSpearForwardOffset(e,f,O,n,t({

            },d,{
                maxForwardDistance:F,minForwardDistance:Math.max(d.minForwardDistance,90),tipReachRatio:d.tipReachRatio
            })):c.getOffset(O,F),H=c.add(E,c.getOffset(O,42));
            o.setPosition(S),o.setScale(l.ONE),p.setPosition(f),p.setRotationFromEuler(0,0,O),this.hooks.restoreHeroDefaultWeaponAttackScale(s,p),this.hooks.playHeroTextPulse(o,S,s.uid,i,t({

            },d,{
                windupSeconds:L,thrustSeconds:b,holdSeconds:.035,returnSeconds:U,textPulseScale:Math.max(d.textPulseScale,1.12)
            })),r(p).to(this.scaleHeroNormalBattleSeconds(L),{
                position:c.add(f,g),scale:new l(.92,1.08,1)
            },{
                easing:"quadOut"
            }).to(this.scaleHeroNormalBattleSeconds(b),{
                position:c.add(f,H),scale:new l(1.12,.9,1)
            },{
                easing:"quadIn"
            }).call((function(){
                u.hooks.playSpearThrustHitEffect(e,f,E,O,t({

                },d,{
                    tipReachRatio:Math.max(d.tipReachRatio,.62)
                }))
            })).to(this.scaleHeroNormalBattleSeconds(.055),{
                position:c.add(f,E),scale:l.ONE
            },{
                easing:"quadOut"
            }).call((function(){
                return u.hooks.returnHeroDefaultWeapon(p,O,A,f,U,n?O:h,s,i)
            })).start()
        }else this.playHeroDefaultSpearAttack(e,o,s,n,i,d)
    }
    getHeroComboAngleJitter(e,t,o,s) {
        return s<=0?0:(2*(((73856093*e^19349663*t^83492791*o)>>>0)%1e3/999)-1)*s
    }
    getHeroDefaultSpearForwardOffset(e,t,o,s,a) {
        if(void 0===a&&(a=_),!s)return c.getOffset(o,a.minForwardDistance);
        var n=this.deps.getUnitAttackHitPosition(s),i=c.getOffset(o,p*a.tipReachRatio),r=new l(n.x-e.position.x-i.x,n.y-e.position.y-i.y,t.z),d=r.x-t.x,u=r.y-t.y,h=Math.hypot(d,u);
        if(h<=0)return c.getOffset(o,V);
        var S=Math.min(a.maxForwardDistance,Math.max(a.minForwardDistance,h));
        return new l(d/h*S,u/h*S,0)
    }
    hasVisibleWeaponSprite(e) {
        var t;
        return!(null==e||!e.isValid||null==(t=e.getComponent(s))||!t.spriteFrame)
    }
    getVisibleHeroWeapon(e,t) {
        var o=e.getChildByName(u);
        return this.hasVisibleWeaponSprite(o)?o:this.deps.ensureHeroDefaultWeaponNode(t)
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e)
    }
    scaleHeroNormalBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e*z)
    }
    createHeroDiWeaponOrbitNode() {
        var e=new d("HeroDiWeaponOrbit"),t=e.addComponent(n);
        return t.setContentSize(p,p),t.setAnchorPoint(.5,.08),e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(i),e
    }
    createHeroDiWeaponOrbitCircleNode() {
        var e=new d("HeroDiWeaponOrbitCircle"),t=e.addComponent(n);
        return t.setContentSize(200,200),t.setAnchorPoint(.5,.5),e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(i),e
    }
}

const e = BattleHeroWeaponAttackAnimator;
