// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRealmController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Sprite, tween, UITransform } from 'cc';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { safeOff } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;
const n = Node;
const a = Sprite;
const s = tween;
const l = UITransform;
const o = BattleItemTipsDataBuilder;
const r = safeOff;

var u = {di:"DijieIcon",tian:"XianjieIcon",youming:"YoumingjieIcon"};
var c = Object.keys(u);

export class BattleRealmController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.breathState=new Map,this.baseTransforms=new Map,this.originalIconTransforms=new Map,this.swingAnimations=new Map,this.swingScaleMultipliers=new Map,this.breathTime=0,this.breathRunning=!1,this.breathSpeed=2*Math.PI/1.25,this.deps=e
    }
    bindTips() {
        var e=this;
        this.applyRealmVisibility();
        for(var t=this.getVisibleRealms(),i=function(){
            var i=s[a],l=e.getIconNode(i); if(r(l,n.EventType.TOUCH_END),!t.includes(i))return 1;
            null==l||l.on(n.EventType.TOUCH_END,(function(t){
                return e.showTips(i,l,t)
            }))
        },a=0,s=c;
        a<s.length;
        a++)i()
    }
    unbindTips() {
        for(var e=0,t=c; e<t.length;
        e++){
            var i=t[e];
            r(this.getIconNode(i),n.EventType.TOUCH_END)
        }
    }
    startBreath() {
        this.stopBreath(),this.applyRealmVisibility();
        for(var e,i=t(this.getVisibleRealms()); !(e=i()).done;
        ){
            var n=e.value,a=this.getIconNode(n);
            a&&this.startBreathAnimation(n,a)
        }
    }
    stopBreath() {
        this.breathRunning=!1;
        for(var e,i=t(this.breathState.values()); !(e=i()).done;
        ){
            var n,a=e.value;
            if(null!=(n=a.icon)&&n.isValid){
                var s=this.baseTransforms.get(a.icon);
                s&&(a.icon.setScale(s.baseScale),a.icon.setPosition(s.basePosition),this.baseTransforms.delete(a.icon))
            }
        }this.breathState.clear(),this.swingAnimations.forEach((function(e){
            return e.stop()
        })),this.swingAnimations.clear(),this.swingScaleMultipliers.clear()
    }
    update(e) {
        if(this.breathRunning){
            this.breathTime+=this.breathSpeed*e;
            for(var t=.5*(Math.sin(this.breathTime)+1),i=0,n=c; i<n.length;
            i++){
                var a,s=n[i],l=this.breathState.get(s);
                if(l&&l.icon.isValid){
                    var o=l.baseScaleX*(1.015+(.99-1.015)*t),r=l.baseScaleY*(.94+(1.04-.94)*t),u=null!=(a=this.swingScaleMultipliers.get(l.icon))?a:1,h=o*u,d=r*u,g=l.anchorY*l.height*(l.baseScaleY-d);
                    l.icon.setScale(h,d,l.baseScaleZ),l.icon.setPosition(l.baseX,l.baseY-g,l.baseZ)
                }
            }
        }
    }
    playDrawnSummonSwingEffects(e) {
        for(var i,n=new Set,a=this.getVisibleRealms(),s=t(e); !(i=s()).done;
        ){
            var l,o=i.value,r=this.getSummonRealm(o);
            n.add(a.includes(r)?r:null!=(l=a[0])?l:"di")
        }for(var u,c=t(n); !(u=c()).done;
        ){
            var h=u.value;
            this.playSummonSwingEffect(this.getIconNode(h))
        }
    }
    getSummonSourceIcon(e) {
        var t,i,n,a,s=this.getSummonRealm(e),l=this.getVisibleRealms(),o=l.includes(s)?s:null!=(t=l[0])?t:"di";
        return null!=(i=null!=(n=null!=(a=this.getIconNode(o))?a:this.getIconNode("di"))?n:this.getIconNode("tian"))?i:this.getIconNode("youming")
    }
    getIconNode(e) {
        var t=this.deps.context.pageRoot.getChildByName("RealmIconRoot");
        return t?this.deps.context.findNode(u[e],t):null
    }
    getVisibleRealms() {
        var e,t,i,n=null==(e=(t=this.deps).getVisibleRealms)?void 0:e.call(t),a=null!=(i=null==n?void 0:n.filter((function(e){
            return c.includes(e)
        })))?i:[];
        return a.length>0?a:c
    }
    applyRealmVisibility() {
        for(var e=this.getVisibleRealms(),t=new Set(e),i=0,n=c; i<n.length;
        i++){
            var a=n[i],s=this.getIconNode(a);
            null!=s&&s.isValid&&(this.originalIconTransforms.has(a)||this.originalIconTransforms.set(a,{
                active:s.active,position:s.position.clone()
            }))
        }for(var l=1===e.length,o=0,r=c; o<r.length;
        o++){
            var u=r[o],h=this.getIconNode(u),d=this.originalIconTransforms.get(u);
            if(null!=h&&h.isValid&&d){
                var g=t.has(u);
                h.active=g&&d.active;
                var m=d.position.clone();
                l&&g&&(m.x=0),h.setPosition(m)
            }
        }
    }
    showTips(e,t,i) {
        i.propagationStopped=!0,this.deps.hideAttackRangeGuide();
        try{
            var n,s,l,r,u;
            this.deps.itemTipsView.show(o.fromRealm(this.deps.configs,e,{
                probability:null!=(n=null==(s=(l=this.deps).getRealmDrawProbability)?void 0:s.call(l,e))?n:null
            }),t.worldPosition,null!=(r=null==(u=t.getComponent(a))?void 0:u.spriteFrame)?r:null)
        }catch(t){
            console.warn("[BattleRealmController] Failed to show realm tips: "+e,t)
        }
    }
    playSummonSwingEffect(e) {
        var t=this;
        if(e){
            var i=this.swingAnimations.get(e);
            null==i||i.stop(),this.swingAnimations.delete(e),this.swingScaleMultipliers.delete(e),e.setRotationFromEuler(0,0,0);
            var n={
                angle:0,scaleMultiplier:1
            },a=function(){
                e.isValid&&(e.setRotationFromEuler(0,0,n.angle),t.swingScaleMultipliers.set(e,n.scaleMultiplier))
            },l=s(n).to(.06,{
                angle:-10,scaleMultiplier:1.13
            },{
                easing:"quadOut",onUpdate:a
            }).to(.08,{
                angle:10,scaleMultiplier:1.04
            },{
                easing:"quadInOut",onUpdate:a
            }).to(.08,{
                angle:-5,scaleMultiplier:1.13
            },{
                easing:"quadInOut",onUpdate:a
            }).to(.07,{
                angle:5,scaleMultiplier:1.04
            },{
                easing:"quadInOut",onUpdate:a
            }).to(.08,{
                angle:0,scaleMultiplier:1
            },{
                easing:"quadOut",onUpdate:a
            }).call((function(){
                e.isValid&&e.setRotationFromEuler(0,0,0),t.swingScaleMultipliers.delete(e)
            })).call((function(){
                t.swingAnimations.delete(e)
            })).start();
            this.swingAnimations.set(e,l)
        }
    }
    startBreathAnimation(e,t) {
        var i,n,a,s=t.getComponent(l),o=null!=(i=null==s?void 0:s.contentSize.height)?i:0,r=null!=(n=null==s||null==(a=s.anchorPoint)?void 0:a.y)?n:.5,u=t.scale,c=t.position;
        this.baseTransforms.set(t,{
            baseScale:u.clone(),basePosition:c.clone()
        }),this.breathState.set(e,{
            icon:t,baseScaleX:u.x,baseScaleY:u.y,baseScaleZ:u.z,baseX:c.x,baseY:c.y,baseZ:c.z,anchorY:r,height:o
        }),this.breathRunning=!0
    }
    getSummonRealm(e) {
        var t,i;
        try{
            var n,a,s=this.deps.configs.getUnit(e.id);
            if(s.summonRealm)return s.summonRealm;
            var l=null!=(n=s.tags)?n:[];
            return l.includes("tian")?"tian":l.includes("youming")?"youming":l.includes("di")?"di":this.inferSummonRealmFromText([s.id,s.type,s.name,null!=(a=s.notes)?a:""].concat(l))
        }catch(e){

        }return this.inferSummonRealmFromText([e.id,e.type,e.spritePath,null!=(t=e.charId)?t:"",null!=(i=e.charText)?i:""])
    }
    inferSummonRealmFromText(e) {
        var t=e.join(" ").toLowerCase();
        return t.includes("youming")||t.includes("幽冥")?"youming":t.includes("tian")||t.includes("天界")?"tian":(t.includes("di")||t.includes("地界"),"di")
    }
}

const e = BattleRealmController;
