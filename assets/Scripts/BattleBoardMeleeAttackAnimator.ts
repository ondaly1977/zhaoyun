// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardMeleeAttackAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Vec3, tween, UITransform, Sprite, UIOpacity, Node } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { PLAYER_UNIT_IDLE_ANGLE } from './BattlePlayerUnitIdleAnimator';
import { BLADE_ATTACK_BACK_DISTANCE, BLADE_ATTACK_FORWARD_DISTANCE, MELEE_ATTACK_DASH_MAX_DISTANCE, BLADE_ATTACK_HOLD_SECONDS, SPEAR_ATTACK_BACK_DISTANCE, SPEAR_ATTACK_FORWARD_DISTANCE, SPEAR_ATTACK_DASH_MAX_DISTANCE, SPEAR_ATTACK_HOLD_SECONDS, KNIFE_HIT_TEXTURE_TO_BLADE_ANGLE_OFFSET, KNIFE_HIT_POOL_KEY, KNIFE_HIT_WIDTH, KNIFE_HIT_HEIGHT, KNIFE_HIT_Y_OFFSET, BLADE_WINDUP_ANGLE, BLADE_ATTACK_ANGLE } from './BattleBoardAttackTuning';

const e = cclegacy;
const s = Tween;
const a = Vec3;
const n = tween;
const o = UITransform;
const i = Sprite;
const l = UIOpacity;
const c = Node;
const r = BattleAttackGeometry;
const d = PLAYER_UNIT_IDLE_ANGLE;
const A = BLADE_ATTACK_BACK_DISTANCE;
const u = BLADE_ATTACK_FORWARD_DISTANCE;
const p = MELEE_ATTACK_DASH_MAX_DISTANCE;
const h = BLADE_ATTACK_HOLD_SECONDS;
const E = SPEAR_ATTACK_BACK_DISTANCE;
const S = SPEAR_ATTACK_FORWARD_DISTANCE;
const _ = SPEAR_ATTACK_DASH_MAX_DISTANCE;
const g = SPEAR_ATTACK_HOLD_SECONDS;
const f = KNIFE_HIT_TEXTURE_TO_BLADE_ANGLE_OFFSET;
const T = KNIFE_HIT_POOL_KEY;
const B = KNIFE_HIT_WIDTH;
const I = KNIFE_HIT_HEIGHT;
const O = KNIFE_HIT_Y_OFFSET;
const C = BLADE_WINDUP_ANGLE;
const y = BLADE_ATTACK_ANGLE;

export class BattleBoardMeleeAttackAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(t,e) {
        this.deps=t,this.hooks=e
    }
    playBladeAttack(t,e,o,i,l) {
        var c=this;
        s.stopAllByTarget(t),s.stopAllByTarget(e);
        var E=e.parent;
        E&&(s.stopAllByTarget(E),E.setPosition(a.ZERO));
        var S=this.hooks.getHorizontalAttackDirection(o,i),_=S<0?-1:1,g=d*S,f=C*S,T=y*S,B=i?this.hooks.getAngleToward(o,i):g,I=this.deps.getPlayerUnitPivotIdlePosition(o.type),O=r.getOffset(B,-A),N=r.getOffset(B,u);
        this.deps.setPlayerUnitSpriteMirror(o,_),e.setRotationFromEuler(0,0,g),e.setPosition(I),e.setScale(a.ONE),this.hooks.playMeleeAttackRootMotion(t,o,i,.12,.12,.225,p,"backOut",l),n(e).to(this.scaleBattleSeconds(.12),{
            eulerAngles:new a(0,0,f),scale:new a(.94,1.06,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.09),{
            eulerAngles:new a(0,0,T),scale:new a(1.1,.9,1)
        },{
            easing:"quadIn"
        }).call((function(){
            return c.spawnBladeHitEffect(o,i,T)
        })).delay(this.scaleBattleSeconds(h)).to(this.scaleBattleSeconds(.24),{
            eulerAngles:new a(0,0,g),scale:a.ONE
        },{
            easing:"backOut"
        }).call((function(){
            return c.hooks.restartIdleIfCurrent(o,l)
        })).start(),E&&n(E).to(this.scaleBattleSeconds(.12),{
            position:O
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.09),{
            position:N
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(h)).to(this.scaleBattleSeconds(.24),{
            position:a.ZERO
        },{
            easing:"quadOut"
        }).start()
    }
    playSpearAttack(t,e,o,i,l) {
        var c=this;
        s.stopAllByTarget(t),s.stopAllByTarget(e);
        var A=e.parent;
        A&&(s.stopAllByTarget(A),A.setPosition(a.ZERO));
        var u=i?this.hooks.getAngleToward(o,i):d,p=this.hooks.getNearestAngle(u,d),h=this.deps.getPlayerUnitPivotIdlePosition(o.type),f=r.getOffset(u,-E),T=r.getOffset(u,S);
        e.setRotationFromEuler(0,0,u),e.setPosition(h),e.setScale(a.ONE),this.hooks.playMeleeAttackRootMotion(t,o,i,.15,.09,.21,_,"backOut",l),n(e).to(this.scaleBattleSeconds(.15),{
            scale:new a(.92,1.05,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.075),{
            scale:new a(1.16,.86,1)
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(g)).call((function(){
            c.hooks.playVisualReturnOnShortestAngle(e,u,p,h,0,.22,a.ONE,(function(){
                return c.hooks.restartIdleIfCurrent(o,l)
            }),o.uid,l)
        })).start(),A&&n(A).to(this.scaleBattleSeconds(.15),{
            position:f
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.075),{
            position:T
        },{
            easing:"quadIn"
        }).delay(this.scaleBattleSeconds(g)).to(this.scaleBattleSeconds(.22),{
            position:a.ZERO
        },{
            easing:"quadOut"
        }).start()
    }
    spawnBladeHitEffect(t,e,s) {
        this.spawnKnifeHitEffect(t,e,s+f)
    }
    spawnKnifeHitEffect(t,e,s) {
        var c,r=this,d=this.deps.getAttackEffectsLayer();
        if(d){
            var A=this.deps.getKnifeHitSpriteFrame();
            if(A){
                var u=e?this.deps.getUnitAttackHitPosition(e):this.deps.getUnitAttackHitPosition(t),p=this.deps.acquireNode(T,(function(){
                    return r.createKnifeHitNode()
                }));
                p.name="KnifeHit_"+t.uid,p.getComponent(o).setContentSize(B,I),p.setPosition(new a(u.x,u.y+O,0)),p.setRotationFromEuler(0,0,s),p.setScale(new a(.82,.82,1));
                var h=p.getComponent(i);
                h.spriteFrame=A,h.sizeMode=i.SizeMode.CUSTOM;
                var E=null!=(c=p.getComponent(l))?c:p.addComponent(l);
                E.opacity=205,d.addChild(p),p.setSiblingIndex(this.deps.getNodeChildCount(d)-1),n(p).to(this.scaleBattleSeconds(.08),{
                    scale:new a(1.08,1.08,1)
                },{
                    easing:"quadOut"
                }).to(this.scaleBattleSeconds(.08),{
                    scale:new a(1.16,1.16,1)
                },{
                    easing:"quadIn"
                }).call((function(){
                    p.isValid&&r.deps.releaseNode(T,p)
                })).start(),n(E).to(this.scaleBattleSeconds(.16),{
                    opacity:0
                },{
                    easing:"quadIn"
                }).start()
            }else this.deps.ensureKnifeHitSpriteFrame()
        }
    }
    createKnifeHitNode() {
        var t=new c("KnifeHit");
        return t.addComponent(o).setContentSize(B,I),t.addComponent(i).sizeMode=i.SizeMode.CUSTOM,t.addComponent(l),t
    }
    scaleBattleSeconds(t) {
        return this.deps.getBattleVisualDelay(t)
    }
}

const t = BattleBoardMeleeAttackAnimator;
