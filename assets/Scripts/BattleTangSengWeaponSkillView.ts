// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleTangSengWeaponSkillView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Label, UIOpacity, Vec3, Tween, tween, Node, UITransform } from 'cc';
import { BattleNodePool } from './BattleNodePool';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;
const o = Color;
const i = Label;
const l = UIOpacity;
const a = Vec3;
const s = Tween;
const r = tween;
const d = Node;
const c = UITransform;
const u = BattleNodePool;

var h = "TangSengMeritText";
var p = new o(255,255,255,255);
var g = new o(0,0,0,255);
var y = "TangSengGoldenCrossingGlyph";
var S = 1.45;
var v = new o(255,221,82,255);
var f = new o(92,50,4,255);

export class BattleTangSengWeaponSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.pool=new u,this.visualBudgetTokens=new WeakMap,this.activeGoldenGlyphAnimations=[],this.deps=e
    }
    preloadSkillAssets() {

    }
    playWoodfishBarrage(e) {
        var t,n,o,i,l,a=this.deps.getUnitsLayer();
        if(null!=a&&a.isValid){
            var s,r,d,c,u=null!=(t=null!=(n=null==(o=e.progress)?void 0:o.sourceUnitUid)?n:e.sourceUnitUid)?t:e.ownerUid;
            if(e.progress&&this.playWoodfishMeritScale(u,e.progress.current,e.progress.required,e.progress.completed),(null!=(i=null==(l=e.progress)?void 0:l.gained)?i:0)>0)this.playMeritText(a,u,null!=(s=null==(r=e.progress)?void 0:r.current)?s:1,null!=(d=null==(c=e.progress)?void 0:c.required)?d:18)
        }
    }
    playGoldenBodyCrossing(e) {
        var t,n=this,o=this.deps.getUnitsLayer();
        if(null!=o&&o.isValid&&0!==e.projectiles.length){
            var i=null!=(t=e.sourceUnitUid)?t:e.ownerUid;
            e.projectiles.forEach((function(e,t){
                n.playGoldenGlyph(o,i,e,t)
            }))
        }
    }
    update(e) {
        for(var t=Math.max(0,e),n=this.activeGoldenGlyphAnimations,o=n.length-1; o>=0;
        o-=1){
            var i=n[o],l=i.node;
            if(l.isValid){
                if(i.elapsedSeconds+=t,!(i.elapsedSeconds<i.delaySeconds)){
                    var a=i.elapsedSeconds-i.delaySeconds,s=Math.max(0,Math.min(1,a/i.travelSeconds)),r=S+-.87*s;
                    l.setPosition(i.startX+(i.endX-i.startX)*s,i.startY+(i.endY-i.startY)*s,i.positionZ),l.setScale(r,r,1),i.opacity.opacity=Math.round(255*(1-s)),s>=1&&(n.splice(o,1),this.releasePooledNode(y,l))
                }
            }else this.releaseVisualBudgetToken(l),n.splice(o,1)
        }
    }
    destroy() {
        for(var e,n=t(this.activeGoldenGlyphAnimations); !(e=n()).done;
        ){
            var o=e.value;
            this.releasePooledNode(y,o.node)
        }this.activeGoldenGlyphAnimations.length=0,this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    playGoldenGlyph(e,t,n,o) {
        var s,r,d,c,u,h,p=this,g=this.deps.getSkillVisualBudget().reserveRequired("projectile"),m=this.pool.acquire(y,(function(){
            return p.createGoldenGlyphNode()
        }));
        this.visualBudgetTokens.set(m,g);
        var M=null!=(s=m.getComponent(i))?s:m.addComponent(i);
        M.string="渡",M.color=v,M.enableOutline=!0,M.outlineColor=f,M.outlineWidth=2;
        var B=null!=(r=m.getComponent(l))?r:m.addComponent(l);
        B.opacity=0;
        var C=-Math.PI/2+o%12*Math.PI*2/12,T=null!=(d=n.directionX)?d:Math.cos(C),w=null!=(c=n.directionY)?c:Math.sin(C),x=this.deps.getLayout(),G=T*Math.max(1,x?x.cellWidth+x.cellGapX:64),N=w*Math.max(1,x?x.cellHeight+x.cellGapY:64),P=Math.max(.001,Math.hypot(G,N)),V=G/P,k=N/P,U=this.getGoldenBodySourcePosition(t),A=new a(U.x+10*V,U.y+10*k,U.z),b=new a(U.x+5*G,U.y+5*N,U.z),z=this.scaleBattleSeconds(Math.max(0,null!=(u=n.launchDelaySeconds)?u:0)),O=this.scaleBattleSeconds(Math.max(.2,null!=(h=n.travelSeconds)?h:1.4));
        m.name="TangSengGoldenCrossingGlyph",m.setPosition(A),m.setScale(new a(S,S,1)),m.angle=0,e.addChild(m),m.setSiblingIndex(e.children.length-1),this.activeGoldenGlyphAnimations.push({
            node:m,opacity:B,startX:A.x,startY:A.y,endX:b.x,endY:b.y,positionZ:A.z,delaySeconds:z,travelSeconds:Math.max(.001,O),elapsedSeconds:0
        })
    }
    playWoodfishMeritScale(e,t,n,o) {
        var i=this.getWoodfishVisualNode(e);
        if(null!=i&&i.isValid)if(s.stopAllByTarget(i),o)r(i).to(this.scaleBattleSeconds(.14),{
            scale:new a(1.72,1.72,1)
        },{
            easing:"backOut"
        }).delay(this.scaleBattleSeconds(.04)).to(this.scaleBattleSeconds(.2),{
            scale:new a(1,1,1)
        },{
            easing:"backIn"
        }).start();
        else{
            var l=Math.max(1,Math.floor(n)),d=Math.max(1,Math.min(l,Math.floor(t))),c=1+.405*(l>1?(d-1)/(l-1):1);
            r(i).to(this.scaleBattleSeconds(.12),{
                scale:new a(c,c,1)
            },{
                easing:"backOut"
            }).start()
        }
    }
    playMeritText(e,t,n,o) {
        var s,d,c=this,u=this.pool.acquire(h,(function(){
            return c.createMeritTextNode()
        }));
        u.name="TangSengMeritText";
        var y=null!=(s=u.getComponent(i))?s:u.addComponent(i),S=Math.max(1,Math.floor(o));
        y.string="功德+"+Math.max(1,Math.min(S,Math.floor(n))),y.color=p,y.enableOutline=!0,y.outlineColor=g,y.outlineWidth=2;
        var v=null!=(d=u.getComponent(l))?d:u.addComponent(l);
        v.opacity=0;
        var f=this.getMeritTextStartPosition(t);
        u.setPosition(f),u.setScale(new a(.92,.92,1)),e.addChild(u),u.setSiblingIndex(e.children.length-1),r(v).to(this.scaleBattleSeconds(.06),{
            opacity:255
        },{
            easing:"quadOut"
        }).delay(this.scaleBattleSeconds(Math.max(0,.30000000000000004))).to(this.scaleBattleSeconds(.16),{
            opacity:0
        },{
            easing:"quadIn"
        }).call((function(){
            return c.releasePooledNode(h,u)
        })).start(),r(u).to(this.scaleBattleSeconds(.08),{
            scale:new a(1,1,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.44),{
            position:new a(f.x,f.y+18,f.z),scale:new a(.98,.98,1)
        },{
            easing:"sineOut"
        }).start(),this.deps.scheduleOnce((function(){
            return c.releasePooledNode(h,u)
        }),.62)
    }
    getFallbackSourcePosition(e) {
        var t=this.deps.getOwnerProjectileStartPosition(e);
        if(t)return t.clone();
        var n=this.deps.getUnitNode(e);
        return null!=n&&n.isValid?n.position.clone():new a(0,0,0)
    }
    getGoldenBodySourcePosition(e) {
        var t=this.deps.getUnitNode(e);
        return null!=t&&t.isValid?new a(t.position.x,t.position.y+28,t.position.z):this.getFallbackSourcePosition(e)
    }
    getMeritTextStartPosition(e) {
        var t=this.deps.getUnitNode(e);
        return null!=t&&t.isValid?new a(t.position.x,t.position.y+6,t.position.z):this.getFallbackSourcePosition(e)
    }
    getWoodfishVisualNode(e) {
        var t,n;
        return null!=(t=null==(n=this.deps.getUnitNode(e))||null==(n=n.getChildByName("PlayerUnitVisual"))||null==(n=n.getChildByName("PlayerUnitPivot"))||null==(n=n.getChildByName("PlayerUnitSprite"))?void 0:n.getChildByName("PlayerUnitFullCanvasSprite"))?t:null
    }
    createMeritTextNode() {
        var e=new d("TangSengMeritText");
        e.addComponent(c).setContentSize(100,28);
        var t=e.addComponent(i);
        return t.string="功德+1",t.fontSize=20,t.lineHeight=28,t.color=p,t.horizontalAlign=i.HorizontalAlign.CENTER,t.verticalAlign=i.VerticalAlign.CENTER,t.overflow=i.Overflow.SHRINK,t.enableOutline=!0,t.outlineColor=g,t.outlineWidth=2,e.addComponent(l).opacity=255,e
    }
    createGoldenGlyphNode() {
        var e=new d("TangSengGoldenCrossingGlyph");
        e.addComponent(c).setContentSize(54,54);
        var t=e.addComponent(i);
        return t.string="渡",t.fontSize=39,t.lineHeight=54,t.color=v,t.horizontalAlign=i.HorizontalAlign.CENTER,t.verticalAlign=i.VerticalAlign.CENTER,t.overflow=i.Overflow.SHRINK,t.enableOutline=!0,t.outlineColor=f,t.outlineWidth=2,e.addComponent(l).opacity=0,e
    }
    releasePooledNode(e,t) {
        if(this.releaseVisualBudgetToken(t),t.isValid){
            s.stopAllByTarget(t);
            var n=t.getComponent(l);
            n&&s.stopAllByTarget(n),this.pool.release(e,t)
        }
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e)
    }
}

const e = BattleTangSengWeaponSkillView;
