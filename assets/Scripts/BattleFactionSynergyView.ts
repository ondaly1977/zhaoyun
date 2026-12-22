// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFactionSynergyView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, UIOpacity, tween, Sprite, Tween } from 'cc';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const a = cclegacy;
const i = Node;
const n = Vec3;
const s = UIOpacity;
const r = tween;
const o = Sprite;
const l = Tween;
const d = BattleSpriteSheetFrameCache;
const h = getNodeChildren;

var u = "TianjieHandAttackBuffLayer";

export class BattleFactionSynergyView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.huangquanSheet=new d({
            path:"textures/battle/effects/youming/spriteFrame",columns:3,rows:3,sourceMode:"full",warningLabel:"[BattleFactionSynergyView] Failed to load Huangquan ghost road sprite frame"
        }),this.dijieRouteSuppressionSheet=new d({
            path:"textures/battle/effects/dijie/spriteFrame",columns:3,rows:3,sourceMode:"full",warningLabel:"[BattleFactionSynergyView] Failed to load Dijie route suppression sprite frame"
        }),this.tianjieHandAttackBuffSheet=new d({
            path:"textures/battle/effects/tianjiejiban/spriteFrame",columns:4,rows:4,sourceMode:"full",warningLabel:"[BattleFactionSynergyView] Failed to load Tianjie attack buff sprite frame"
        }),this.activeLayer=null,this.playToken=0,this.deps=e
    }
    play(e) {
        var t=this;
        "huangquanGhostRoad"!==e.presentationId?"tianjieHandAttackBuff"!==e.presentationId?"dijieRouteSuppression"===e.presentationId&&this.dijieRouteSuppressionSheet.load((function(a){
            var i=a.frames,n=a.sheetFrame,s=i.length>0?i:[n];
            t.playDijieRouteSuppression(e.durationSeconds,s)
        })):this.tianjieHandAttackBuffSheet.load((function(a){
            var i,n=a.frames,s=a.sheetFrame,r=n.length>0?n:[s];
            t.playTianjieHandAttackBuff(e.durationSeconds,r,null!=(i=e.targetCells)?i:[])
        })):this.huangquanSheet.load((function(a){
            var i=a.frames,n=a.sheetFrame,s=i.length>0?i:[n];
            t.playHuangquanGhostRoad(e.durationSeconds,s)
        }))
    }
    clear() {
        var e;
        this.playToken+=1,null!=(e=this.activeLayer)&&e.isValid&&(this.stopTweensRecursive(this.activeLayer),this.activeLayer.destroy()),this.activeLayer=null
    }
    destroy() {
        this.clear(),this.huangquanSheet.reset(),this.dijieRouteSuppressionSheet.reset(),this.tianjieHandAttackBuffSheet.reset()
    }
    playHuangquanGhostRoad(e,a) {
        var o,l=this,d=this.deps.getBoardRoot(),h=this.deps.getLayout(),u=this.deps.getMap();
        if(null!=d&&d.isValid&&h&&u&&0!==a.length){
            var c=this.getMonsterRouteCells(u);
            if(0!==c.length){
                this.clear();
                var p=this.playToken,y=new i("HuangquanGhostRoadLayer");
                y.layer=d.layer,this.deps.ensureTransform(y,h.computedBoardWidth,this.getBoardHeight(h,u)),y.setPosition(n.ZERO),d.addChild(y),this.deps.placeBelowUnits(y),this.activeLayer=y;
                for(var f,g=t(c); !(f=g()).done;
                ){
                    var v=f.value;
                    this.createCellEffect(y,h,v,a[0],"HuangquanGhostRoad")
                }this.animateFrames(y,a,p,0,.06);
                var m=null!=(o=y.getComponent(s))?o:y.addComponent(s);
                m.opacity=0,r(m).to(.18,{
                    opacity:168
                },{
                    easing:"quadOut"
                }).delay(Math.max(0,e-.18-.45)).to(.45,{
                    opacity:0
                },{
                    easing:"quadIn"
                }).call((function(){
                    l.playToken===p&&y.isValid&&(y.destroy(),l.activeLayer=null)
                })).start()
            }
        }
    }
    playTianjieHandAttackBuff(e,a,o) {
        var l,d,h,c=this,p=this.deps.getBoardRoot(),y=this.deps.getLayout(),f=this.deps.getMap();
        if(null!=p&&p.isValid&&y&&f&&0!==a.length){
            var g=this.getValidUniqueCells(f,o);
            if(0!==g.length){
                this.clear();
                var v=this.playToken,m=null!=(l=this.deps.getEffectsLayer())?l:p;
                if(m.isValid){
                    null==(d=m.getChildByName(u))||d.destroy();
                    var S=new i(u);
                    S.layer=m.layer,this.deps.ensureTransform(S,y.computedBoardWidth,this.getBoardHeight(y,f)),S.setPosition(n.ZERO),m.addChild(S),this.activeLayer=S;
                    for(var w,B=t(g); !(w=B()).done;
                    ){
                        var C=w.value;
                        this.createTianjieHandAttackBuffCell(S,C,a[0])
                    }this.animateFrames(S,a,v,0,.055);
                    var F=null!=(h=S.getComponent(s))?h:S.addComponent(s);
                    F.opacity=0,r(F).to(.22,{
                        opacity:128
                    },{
                        easing:"quadOut"
                    }).delay(Math.max(0,e-.22-.38)).to(.38,{
                        opacity:0
                    },{
                        easing:"quadIn"
                    }).call((function(){
                        return c.destroyLayerIfCurrent(S,v)
                    })).start()
                }
            }
        }
    }
    playDijieRouteSuppression(e,a) {
        var o,l=this,d=this.deps.getBoardRoot(),h=this.deps.getLayout(),u=this.deps.getMap();
        if(null!=d&&d.isValid&&h&&u&&0!==a.length){
            var c=this.getMonsterRouteCells(u);
            if(0!==c.length){
                this.clear();
                var p=this.playToken,y=new i("DijieRouteSuppressionLayer");
                y.layer=d.layer,this.deps.ensureTransform(y,h.computedBoardWidth,this.getBoardHeight(h,u)),y.setPosition(n.ZERO),d.addChild(y),this.deps.placeBelowUnits(y),this.activeLayer=y;
                for(var f,g=t(c); !(f=g()).done;
                ){
                    var v=f.value;
                    this.createCellEffect(y,h,v,a[0],"DijieRouteSuppression")
                }this.animateFrames(y,a,p,0,.07);
                var m=null!=(o=y.getComponent(s))?o:y.addComponent(s);
                m.opacity=0,r(m).to(.16,{
                    opacity:190
                },{
                    easing:"quadOut"
                }).delay(Math.max(0,e-.16-.45)).to(.45,{
                    opacity:0
                },{
                    easing:"quadIn"
                }).call((function(){
                    l.playToken===p&&y.isValid&&(y.destroy(),l.activeLayer=null)
                })).start()
            }
        }
    }
    createCellEffect(e,t,a,s,r,l,d) {
        void 0===l&&(l=1),void 0===d&&(d="bottom");
        var h=new i(r+"_"+a.x+"_"+a.y);
        h.layer=e.layer;
        var u=this.getFrameDisplaySize(t,s,l);
        this.deps.ensureTransform(h,u.width,u.height);
        var c=this.deps.getBoardPosition(a),p=c.y-t.cellHeight/2,y="center"===d?c.y:p+u.height/2;
        h.setPosition(new n(c.x,y,c.z));
        var f=h.addComponent(o);
        f.spriteFrame=s,f.sizeMode=o.SizeMode.CUSTOM,e.addChild(h)
    }
    createTianjieHandAttackBuffCell(e,t,a) {
        var n=new i("TianjieHandAttackBuff_"+t.x+"_"+t.y);
        n.layer=e.layer,this.deps.ensureTransform(n,300,300),n.setPosition(this.deps.getBoardPosition(t));
        var s=n.addComponent(o);
        s.spriteFrame=a,s.sizeMode=o.SizeMode.CUSTOM,s.trim=!1,e.addChild(n)
    }
    animateFrames(e,a,i,n,s) {
        var r=this;
        if(this.playToken===i&&e.isValid&&0!==a.length){
            for(var l,d=a[n%a.length],u=t(h(e)); !(l=u()).done;
            ){
                var c=l.value.getComponent(o);
                c&&(c.spriteFrame=d)
            }this.deps.scheduleOnce((function(){
                return r.animateFrames(e,a,i,n+1,s)
            }),s)
        }
    }
    destroyLayerIfCurrent(e,t) {
        this.playToken===t&&e.isValid&&(this.stopTweensRecursive(e),e.destroy(),this.activeLayer=null)
    }
    stopTweensRecursive(e) {
        l.stopAllByTarget(e);
        var a=e.getComponent(s);
        a&&l.stopAllByTarget(a);
        for(var i,n=t(h(e)); !(i=n()).done;
        ){
            var r=i.value;
            this.stopTweensRecursive(r)
        }
    }
    getBoardHeight(e,t) {
        return t.height*e.cellHeight+Math.max(0,t.height-1)*e.cellGapY
    }
    getFrameDisplaySize(e,t,a) {
        void 0===a&&(a=1);
        var i=t.originalSize.width||t.rect.width||1,n=t.originalSize.height||t.rect.height||i,s=e.cellWidth*Math.max(.01,a);
        return{
            width:s,height:s*(n/i)
        }
    }
    getMonsterRouteCells(e) {
        for(var a,i=[],n=new Set,s=t(null!=(r=e.guaranteedRoute)?r:[]); !(a=s()).done;
        ){
            var r,o=a.value;
            if(!(o.x<0||o.x>=e.width||o.y<0||o.y>=e.height)){
                var l=o.x+","+o.y;
                n.has(l)||(n.add(l),i.push({
                    x:o.x,y:o.y
                }))
            }
        }return i
    }
    getValidUniqueCells(e,a) {
        for(var i,n=[],s=new Set,r=t(a); !(i=r()).done;
        ){
            var o=i.value;
            if(!(o.x<0||o.x>=e.width||o.y<0||o.y>=e.height)){
                var l=o.x+","+o.y;
                s.has(l)||(s.add(l),n.push({
                    x:o.x,y:o.y
                }))
            }
        }return n
    }
}

const e = BattleFactionSynergyView;
