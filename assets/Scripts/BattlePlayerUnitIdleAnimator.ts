// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePlayerUnitIdleAnimator.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Vec3, tween, Tween, UIOpacity } from 'cc';
import { BattleAttackGeometry } from './BattleAttackGeometry';
import { BOW_READY_ARROW_OFFSET_Y } from './BattlePlayerUnitVisualView';
import { getNodeChildren } from './NodeChildren';

const t = cclegacy;
const n = Vec3;
const s = tween;
const i = Tween;
const o = UIOpacity;
const a = BattleAttackGeometry;
const l = BOW_READY_ARROW_OFFSET_Y;
const r = getNodeChildren;

var p = new n(1,1,1);
var d = 0;
var u = new n(.99,1.045,1);
var g = new n(1.01,.985,1);

export const PLAYER_UNIT_BASE_SCALE = new n(1,1,1);

export const PLAYER_UNIT_IDLE_ANGLE = 0;

export const PLAYER_UNIT_IDLE_GESTURE_DELAY_AFTER_ATTACK = 10;

export class BattlePlayerUnitIdleAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    start(e,t,n) {
        if("hero_char"!==e.unitClass){
            var i=this.deps.getPivot(t),o=this.deps.getSprite(t);
            i&&(i.setPosition(this.deps.getPivotIdlePosition(e.type)),i.setRotationFromEuler(0,0,d),i.setScale(p),this.playWeaponToyIdle(e,i),o&&(o.setPosition(this.deps.getSpriteIdlePosition(e.type)),o.setScale(p),s(o).repeatForever(s().to(1.25,{
                scale:u
            },{
                easing:"sineInOut"
            }).to(1.15,{
                scale:g
            },{
                easing:"sineInOut"
            }).to(.8,{
                scale:p
            },{
                easing:"sineInOut"
            })).start()))
        }else this.startHeroCharIdle(e,t)
    }
    stop(e) {
        var t=this.deps.getPivot(e);
        t&&(i.stopAllByTarget(t),t.setScale(p));
        var s=this.deps.getSprite(e);
        if(s){
            var a;
            i.stopAllByTarget(s),s.setScale(p);
            var d=null!=(a=r(s).find((function(e){
                return"BowReadyArrow"===e.name
            })))?a:null;
            if(d){
                i.stopAllByTarget(d),d.setPosition(new n(0,l,0)),d.setScale(p),d.active=!0;
                var u=d.getComponent(o);
                u&&(i.stopAllByTarget(u),u.opacity=255)
            }
        }
    }
    reset(e,t) {
        var s;
        i.stopAllByTarget(t),t.setScale(p);
        var o=null!=(s=r(t).find((function(e){
            return"PlayerUnitVisual"===e.name
        })))?s:null;
        o&&(i.stopAllByTarget(o),o.setPosition(n.ZERO),o.setRotationFromEuler(0,0,0),o.setScale(p));
        var a=this.deps.getPivot(t);
        a&&(i.stopAllByTarget(a),a.setPosition(this.deps.getPivotIdlePosition(e.type)),a.setRotationFromEuler(0,0,"hero_char"===e.unitClass?0:d),a.setScale(p));
        var l=this.deps.getSprite(t);
        l&&(i.stopAllByTarget(l),l.setPosition(this.deps.getSpriteIdlePosition(e.type)),l.setScale(p))
    }
    playGesture(e,t) {
        var o=this,a=this.deps.getPivot(t);
        if(t.isValid&&null!=a&&a.isValid)if(i.stopAllByTarget(a),a.setScale(p),a.setPosition(this.deps.getPivotIdlePosition(e.type)),a.setRotationFromEuler(0,0,d),"spear"!==e.type){
            var l="hammer"===e.type?8:10;
            s(a).to(.06,{
                eulerAngles:new n(0,0,d-l)
            },{
                easing:"quadOut"
            }).to(.06,{
                eulerAngles:new n(0,0,d+l)
            },{
                easing:"quadInOut"
            }).to(.06,{
                eulerAngles:new n(0,0,d-.65*l)
            },{
                easing:"quadOut"
            }).to(.1,{
                eulerAngles:new n(0,0,d),scale:p
            },{
                easing:"backOut"
            }).call((function(){
                return o.deps.restartIdle(e)
            })).start()
        }else this.playSpearGesture(e,a)
    }
    playSpearGesture(e,t) {
        var i=this,o=d-8+16*Math.random(),l=a.getOffset(o,8),r=this.deps.getPivotIdlePosition(e.type);
        s(t).to(.08,{
            eulerAngles:new n(0,0,o-5),position:a.add(r,new n(.35*-l.x,.35*-l.y,0))
        },{
            easing:"quadOut"
        }).to(.06,{
            position:a.add(r,l)
        },{
            easing:"quadIn"
        }).to(.08,{
            position:a.add(r,new n(.25*-l.x,.25*-l.y,0))
        },{
            easing:"quadOut"
        }).to(.06,{
            position:a.add(r,new n(.75*l.x,.75*l.y,0))
        },{
            easing:"quadIn"
        }).to(.12,{
            position:r,eulerAngles:new n(0,0,d),scale:p
        },{
            easing:"backOut"
        }).call((function(){
            return i.deps.restartIdle(e)
        })).start()
    }
    playWeaponToyIdle(e,t) {
        "spear"!==e.type?"hammer"!==e.type?"bow"!==e.type?"blade"!==e.type?"stick"!==e.type&&"wukong"!==e.type||this.playStickToyIdle(e,t):this.playBladeToyIdle(e,t):this.playBowToyIdle(e,t):this.playHammerToyIdle(e,t):this.playSpearToyIdle(e,t)
    }
    startHeroCharIdle(e,t) {
        var n=this.deps.getPivot(t),s=this.deps.getSprite(t);
        if(n&&s){
            var o=this.deps.getPivotIdlePosition(e.type),a=this.deps.getSpriteIdlePosition(e.type);
            i.stopAllByTarget(n),i.stopAllByTarget(s),n.setPosition(o),n.setRotationFromEuler(0,0,0),n.setScale(p),s.setPosition(a),s.setRotationFromEuler(0,0,0),s.setScale(p)
        }
    }
    playBladeToyIdle(e,t) {
        var i=this.deps.getPivotIdlePosition(e.type);
        t.setRotationFromEuler(0,0,d),s(t).repeatForever(s().delay(.65).to(.16,{
            eulerAngles:n.ZERO,position:a.add(i,new n(0,-2,0)),scale:new n(1.06,.9,1)
        },{
            easing:"quadIn"
        }).to(.13,{
            eulerAngles:n.ZERO,position:a.add(i,new n(0,4,0)),scale:new n(.97,1.05,1)
        },{
            easing:"quadOut"
        }).to(.11,{
            eulerAngles:n.ZERO,position:a.add(i,new n(0,-1,0)),scale:new n(1.04,.94,1)
        },{
            easing:"quadIn"
        }).to(.1,{
            eulerAngles:n.ZERO,position:a.add(i,new n(0,2,0)),scale:new n(.99,1.02,1)
        },{
            easing:"quadOut"
        }).to(.18,{
            eulerAngles:n.ZERO,position:i,scale:p
        },{
            easing:"sineInOut"
        })).start()
    }
    playStickToyIdle(e,t) {
        var i=this.deps.getPivotIdlePosition(e.type);
        s(t).repeatForever(s().to(.28,{
            eulerAngles:new n(0,0,d-18),position:a.add(i,new n(-3,4,0))
        },{
            easing:"quadOut"
        }).to(.18,{
            eulerAngles:new n(0,0,d+22),position:a.add(i,new n(4,-2,0))
        },{
            easing:"quadInOut"
        }).to(.34,{
            eulerAngles:new n(0,0,d+360),position:i
        },{
            easing:"sineInOut"
        }).to(.9,{
            eulerAngles:new n(0,0,d),position:i
        },{
            easing:"sineInOut"
        })).start()
    }
    playSpearToyIdle(e,t) {
        var i=this.deps.getPivotIdlePosition(e.type);
        s(t).repeatForever(s().to(.42,{
            eulerAngles:new n(0,0,d-9),position:a.add(i,new n(-2,2,0))
        },{
            easing:"sineInOut"
        }).to(.18,{
            position:a.add(i,new n(5,0,0))
        },{
            easing:"quadIn"
        }).to(.24,{
            position:a.add(i,new n(-3,1,0)),eulerAngles:new n(0,0,d+7)
        },{
            easing:"quadOut"
        }).to(.58,{
            position:i,eulerAngles:new n(0,0,d)
        },{
            easing:"sineInOut"
        })).start()
    }
    playHammerToyIdle(e,t) {
        var i=this.deps.getPivotIdlePosition(e.type);
        s(t).repeatForever(s().to(.5,{
            eulerAngles:new n(0,0,d-24),position:a.add(i,new n(-4,5,0))
        },{
            easing:"quadOut"
        }).to(.16,{
            eulerAngles:new n(0,0,d+18),position:a.add(i,new n(3,-3,0))
        },{
            easing:"quadIn"
        }).to(.1,{
            eulerAngles:new n(0,0,d+10),position:a.add(i,new n(1,1,0))
        },{
            easing:"backOut"
        }).to(.8,{
            eulerAngles:new n(0,0,d),position:i
        },{
            easing:"sineInOut"
        })).start()
    }
    playBowToyIdle(e,t) {
        var i=this.deps.getPivotIdlePosition(e.type);
        s(t).repeatForever(s().to(.36,{
            eulerAngles:new n(0,0,d-6),position:a.add(i,new n(-2,2,0))
        },{
            easing:"sineInOut"
        }).to(.18,{
            eulerAngles:new n(0,0,d+5),scale:new n(.96,1.04,1)
        },{
            easing:"quadOut"
        }).to(.12,{
            eulerAngles:new n(0,0,d-2),scale:new n(1.04,.98,1)
        },{
            easing:"quadIn"
        }).to(.72,{
            eulerAngles:new n(0,0,d),position:i,scale:p
        },{
            easing:"sineInOut"
        })).start()
    }
}

const e = BattlePlayerUnitIdleAnimator;
