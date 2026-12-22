// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardTweens.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Vec3, tween, UITransform } from 'cc';

const t = cclegacy;
const n = Tween;
const s = Vec3;
const a = tween;
const o = UITransform;

var i = .84;

function r(e,t,n,a){var i,r,l,c=e.getComponent(o),u=null!=(i=null==c||null==(r=c.anchorPoint)?void 0:r.y)?i:.5,d=null!=(l=null==c?void 0:c.contentSize.height)?l:0;return new s(t.x,t.y+u*d*(a.y-n.y),t.z)}

export class BattleBoardTweens {
    [key: string]: any;
    static [key: string]: any;
    static playFloatingTextBounce(e,t,n,o) {
        var i=new s(n.x,n.y+34,0),r=new s(n.x,n.y+14,0),l=new s(n.x,n.y+-20,0);
        e.setScale(new s(.82,.82,1)),a(e).to(.12,{
            position:i,scale:new s(o,o,1)
        },{
            easing:"backOut"
        }).to(.2,{
            position:r,scale:new s(1,1,1)
        },{
            easing:"quadIn"
        }).to(.32,{
            position:l,scale:new s(.96,.96,1)
        },{
            easing:"quadOut"
        }).start(),a(t).delay(.26).to(.38,{
            opacity:0
        },{
            easing:"quadIn"
        }).call((function(){
            return e.destroy()
        })).start()
    }
    static startPlayerUnitDropBounce(e) {
        n.stopAllByTarget(e),e.setScale(new s(1.08,1.08,1)),a(e).to(.1,{
            scale:new s(.94,.94,1)
        },{
            easing:"quadOut"
        }).to(.1,{
            scale:new s(1.03,1.03,1)
        },{
            easing:"quadInOut"
        }).to(.08,{
            scale:new s(1,1,1)
        },{
            easing:"quadOut"
        }).start()
    }
    static startEnemyRocking(e) {
        n.stopAllByTarget(e),e.setRotationFromEuler(0,0,0),e.setScale(new s(1,1,1)),a(e).repeatForever(a().to(.12,{
            eulerAngles:new s(0,0,-10),scale:new s(1.04,.96,1)
        }).to(.08,{
            eulerAngles:new s(0,0,-4),scale:new s(.98,1.05,1)
        }).to(.12,{
            eulerAngles:new s(0,0,10),scale:new s(1.04,.96,1)
        }).to(.08,{
            eulerAngles:new s(0,0,4),scale:new s(.98,1.05,1)
        })).start()
    }
    static startEnemyBreathing(e) {
        n.stopAllByTarget(e);
        var t=e.position.clone(),o=new s(1,1,1),i=new s(.99,1.04,1),l=new s(1.02,.97,1);
        e.setRotationFromEuler(0,0,0),e.setPosition(t),e.setScale(o),a(e).repeatForever(a().to(.45,{
            position:r(e,t,o,i),scale:i
        },{
            easing:"sineInOut"
        }).to(.45,{
            position:r(e,t,o,l),scale:l
        },{
            easing:"sineInOut"
        }).to(.36,{
            position:t,scale:o
        },{
            easing:"sineInOut"
        })).start()
    }
    static startTextBossHeavyStep(e) {
        n.stopAllByTarget(e),e.setRotationFromEuler(0,0,0),e.setPosition(s.ZERO),e.setScale(s.ONE),a(e).repeatForever(a().to(.58,{
            position:new s(0,-3,0),eulerAngles:new s(0,0,-2.2),scale:new s(1.03,.97,1)
        },{
            easing:"quadIn"
        }).to(.72,{
            position:s.ZERO,eulerAngles:new s(0,0,-.6),scale:s.ONE
        },{
            easing:"quadOut"
        }).delay(.42).to(.64,{
            position:new s(0,-4,0),eulerAngles:new s(0,0,2.2),scale:new s(1.035,.965,1)
        },{
            easing:"quadIn"
        }).to(.78,{
            position:s.ZERO,eulerAngles:new s(0,0,.6),scale:s.ONE
        },{
            easing:"quadOut"
        }).delay(.56)).start()
    }
    static startPlacementGuidePulse(e,t) {
        n.stopAllByTarget(e),n.stopAllByTarget(t),e.setScale(new s(.96,.96,1)),t.opacity=220,a(e).repeatForever(a().to(.55,{
            scale:new s(1.06,1.06,1)
        },{
            easing:"sineInOut"
        }).to(.55,{
            scale:new s(.96,.96,1)
        },{
            easing:"sineInOut"
        })).start(),a(t).repeatForever(a().to(.55,{
            opacity:120
        },{
            easing:"sineInOut"
        }).to(.55,{
            opacity:245
        },{
            easing:"sineInOut"
        })).start()
    }
}

const e = BattleBoardTweens;

export class BattleEnemyAmbientAnimator {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.rockingStates=[],this.shadowBreathingStates=[]
    }
    startRocking(e) {
        null!=e&&e.isValid&&(this.removeState(this.rockingStates,e),n.stopAllByTarget(e),e.setRotationFromEuler(0,0,0),e.setScale(1,1,1),this.rockingStates.push({
            node:e,elapsedSeconds:0,firstCycle:!0
        }))
    }
    stopRocking(e) {
        e&&this.removeState(this.rockingStates,e)
    }
    startShadowBreathing(e) {
        null!=e&&e.isValid&&(this.removeState(this.shadowBreathingStates,e),n.stopAllByTarget(e),e.setScale(1,1,1),this.shadowBreathingStates.push({
            node:e,elapsedSeconds:0,firstCycle:!0
        }))
    }
    stopShadowBreathing(e) {
        e&&this.removeState(this.shadowBreathingStates,e)
    }
    stopUnitNode(e) {
        e&&(this.stopRocking(e.getChildByName("EnemyRockRoot")),this.stopShadowBreathing(e.getChildByName("EnemyShadow")))
    }
    clear() {
        this.rockingStates.length=0,this.shadowBreathingStates.length=0
    }
    update(e) {
        var t=Math.max(0,e);
        this.updateRocking(t),this.updateShadowBreathing(t)
    }
    updateRocking(e) {
        for(var t=this.rockingStates.length-1; t>=0;
        t-=1){
            var n=this.rockingStates[t];
            n.node.isValid?(n.elapsedSeconds+=e,n.firstCycle&&n.elapsedSeconds>=.4?(n.elapsedSeconds%=.4,n.firstCycle=!1):n.firstCycle||(n.elapsedSeconds%=.4),this.applyRockingFrame(n)):this.rockingStates.splice(t,1)
        }
    }
    applyRockingFrame(e) {
        var t,n,s,a,o,i,r,l=e.elapsedSeconds;
        l<.12?(t=e.firstCycle?0:4,n=-10,s=e.firstCycle?1:.98,a=1.04,o=e.firstCycle?1:1.05,i=.96,r=l/.12):l<.2?(t=-10,n=-4,s=1.04,a=.98,o=.96,i=1.05,r=(l-.12)/.08):l<.32?(t=-4,n=10,s=.98,a=1.04,o=1.05,i=.96,r=(l-.2)/.12):(t=10,n=4,s=1.04,a=.98,o=.96,i=1.05,r=(l-.32)/.08),e.node.setRotationFromEuler(0,0,this.lerp(t,n,r)),e.node.setScale(this.lerp(s,a,r),this.lerp(o,i,r),1)
    }
    updateShadowBreathing(e) {
        for(var t=this.shadowBreathingStates.length-1; t>=0;
        t-=1){
            var n=this.shadowBreathingStates[t];
            if(n.node.isValid){
                n.elapsedSeconds+=e,n.firstCycle&&n.elapsedSeconds>=i?(n.elapsedSeconds%=i,n.firstCycle=!1):n.firstCycle||(n.elapsedSeconds%=i);
                var s=n.elapsedSeconds>=.42,a=s?(n.elapsedSeconds-.42)/.42:n.elapsedSeconds/.42,o=.5*(1-Math.cos(Math.PI*a)),r=s?.88:n.firstCycle?1:1.08,l=s?1.08:.88,c=s?.9:n.firstCycle?1:1.05,u=s?1.05:.9;
                n.node.setScale(this.lerp(r,l,o),this.lerp(c,u,o),1)
            }else this.shadowBreathingStates.splice(t,1)
        }
    }
    removeState(e,t) {
        for(var n=e.length-1; n>=0;
        n-=1)e[n].node===t&&e.splice(n,1)
    }
    lerp(e,t,n) {
        return e+(t-e)*Math.max(0,Math.min(1,n))
    }
}
