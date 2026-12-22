// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHyakkiYagyoWarningView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, tween, Vec3, Sprite, UIOpacity, Graphics, Tween, UITransform, Color } from 'cc';
import { ResourceLoadCache } from './ResourceLoadCache';

const e = createForOfIteratorHelperLoose;
const a = cclegacy;
const n = Node;
const i = tween;
const o = Vec3;
const s = Sprite;
const r = UIOpacity;
const l = Graphics;
const d = Tween;
const h = UITransform;
const c = Color;
const p = ResourceLoadCache;

var u = .3;
var g = .32;
var y = .38;

export class BattleHyakkiYagyoWarningView {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.root=null,this.atmosphereFadeState=null,this.tjypSpriteFrame=null,this.bgyxSpriteFrame=null,this.loading=!1,this.loadedCallbacks=[],this.playSerial=0,this.deps=t
    }
    preload() {
        this.loadSpriteFrames((function(){

        }))
    }
    play(t) {
        var e=this;
        void 0===t&&(t=3.8);
        var a=this.deps.getLayer();
        if(null!=a&&a.isValid){
            this.destroyRoot();
            var n=++this.playSerial;
            this.loadSpriteFrames((function(i){
                n===e.playSerial&&i&&a.isValid&&e.playLoaded(a,i,Math.max(3,t))
            }))
        }
    }
    clear() {
        this.playSerial+=1,this.destroyRoot()
    }
    playLoaded(t,e,a) {
        var o=this,s=new n("HyakkiYagyoWarning"),r=this.getRootPosition(t);
        this.deps.ensureTransform(s,this.getRootWidth(),340),s.setPosition(r),t.addChild(s),this.deps.setNodeLayerRecursive(s,t.layer),s.setSiblingIndex(Math.max(0,this.deps.getNodeChildCount(t)-1)),this.root=s;
        var l=this.createAtmosphereNode(s,this.getFullscreenBounds(t),r),d=this.createSpriteNode(s,"HyakkiTianjiYiPo",e.tjyp,358,116,72),h=this.createSpriteNode(s,"HyakkiBaiguiYexing",e.bgyx,377,120,-58);
        this.deps.setNodeLayerRecursive(s,t.layer),this.playAtmosphere(l,a),this.playTjyp(d,a),this.playBgyx(h,a),i(s).delay(this.scaleBattleSeconds(a+.04)).call((function(){
            o.root===s&&(o.root=null),o.atmosphereFadeState===l.state&&(o.atmosphereFadeState=null),s.isValid&&s.destroy()
        })).start()
    }
    createSpriteNode(t,e,a,i,l,d) {
        var h=this.getImageWidth(i),c=h*l/i,p=new n(e);
        p.layer=t.layer,p.setPosition(new o(0,d+255,0)),p.setScale(new o(1.8,1.8,1));
        var u=p.addComponent(s);
        u.spriteFrame=a,u.sizeMode=s.SizeMode.CUSTOM,this.deps.ensureTransform(p,h,c);
        var g=p.addComponent(r);
        return g.opacity=0,t.addChild(p),{
            node:p,opacity:g
        }
    }
    createAtmosphereNode(t,e,a) {
        var i=new n("HyakkiYagyoAtmosphereMask");
        i.layer=t.layer,i.setPosition(new o(e.center.x-a.x,e.center.y-a.y,0)),this.deps.ensureTransform(i,e.width,e.height),i.addComponent(l),t.addChild(i),i.setSiblingIndex(0);
        var s={
            alpha:0
        };
        return this.atmosphereFadeState=s,this.drawAtmosphere(i,s.alpha),{
            node:i,state:s
        }
    }
    playAtmosphere(t,e) {
        var a=this,n=Math.max(y,e-g);
        d.stopAllByTarget(t.state),i(t.state).to(this.scaleBattleSeconds(y),{
            alpha:118
        },{
            easing:"sineOut",onUpdate:function(e){
                var n;
                return a.drawAtmosphere(t.node,null!=(n=null==e?void 0:e.alpha)?n:t.state.alpha)
            }
        }).delay(this.scaleBattleSeconds(Math.max(0,n-y))).to(this.scaleBattleSeconds(g),{
            alpha:0
        },{
            easing:"quadIn",onUpdate:function(e){
                var n;
                return a.drawAtmosphere(t.node,null!=(n=null==e?void 0:e.alpha)?n:t.state.alpha)
            }
        }).call((function(){
            return a.drawAtmosphere(t.node,0)
        })).start()
    }
    drawAtmosphere(t,e) {
        var a,n,i;
        if(t.isValid){
            var o=null!=(a=null==(n=t.getComponent(h))?void 0:n.contentSize)?a:{
                width:720,height:1280
            },s=null!=(i=t.getComponent(l))?i:t.addComponent(l);
            s.clear(),s.fillColor=new c(0,0,0,Math.max(0,Math.min(255,Math.round(e)))),s.rect(-o.width/2,-o.height/2,o.width,o.height),s.fill()
        }
    }
    playTjyp(t,e) {
        this.playSlam(t,{
            startSeconds:0,targetY:72,slamSeconds:.16,impactScale:1.38,totalSeconds:e
        })
    }
    playBgyx(t,e) {
        this.playSlam(t,{
            startSeconds:1.05,targetY:-58,slamSeconds:.17,impactScale:1.52,totalSeconds:e
        })
    }
    playSlam(t,e) {
        var a=t.node,n=Math.max(e.startSeconds+e.slamSeconds+u+.08,e.totalSeconds-g);
        i(t.opacity).delay(this.scaleBattleSeconds(e.startSeconds)).to(this.scaleBattleSeconds(.42*e.slamSeconds),{
            opacity:255
        },{
            easing:"quadOut"
        }).delay(this.scaleBattleSeconds(n-e.startSeconds-.42*e.slamSeconds)).to(this.scaleBattleSeconds(g),{
            opacity:0
        },{
            easing:"quadIn"
        }).start(),i(a).delay(this.scaleBattleSeconds(e.startSeconds)).to(this.scaleBattleSeconds(e.slamSeconds),{
            position:new o(0,e.targetY+-24,0),scale:new o(e.impactScale,.72*e.impactScale,1)
        },{
            easing:"quintIn"
        }).to(this.scaleBattleSeconds(.06),{
            position:new o(-24,e.targetY+15,0),scale:new o(.88,1.18,1)
        },{
            easing:"quadOut"
        }).to(this.scaleBattleSeconds(.054),{
            position:new o(22,e.targetY-9,0),scale:new o(1.13,.9,1)
        },{
            easing:"quadInOut"
        }).to(this.scaleBattleSeconds(.048),{
            position:new o(-12,e.targetY+5,0),scale:new o(.97,1.05,1)
        },{
            easing:"quadInOut"
        }).to(this.scaleBattleSeconds(.042),{
            position:new o(7,e.targetY-2,0),scale:new o(1.04,.98,1)
        },{
            easing:"quadInOut"
        }).to(this.scaleBattleSeconds(.12),{
            position:new o(0,e.targetY,0),scale:o.ONE
        },{
            easing:"quadInOut"
        }).start()
    }
    loadSpriteFrames(t) {
        var a=this;
        if(this.tjypSpriteFrame&&this.bgyxSpriteFrame)t({
            tjyp:this.tjypSpriteFrame,bgyx:this.bgyxSpriteFrame
        });
        else if(this.loadedCallbacks.push(t),!this.loading){
            this.loading=!0;
            var n=2,i=!1,o=function(){
                if(!((n-=1)>0)){
                    a.loading=!1;
                    for(var t,o=!i&&a.tjypSpriteFrame&&a.bgyxSpriteFrame?{
                        tjyp:a.tjypSpriteFrame,bgyx:a.bgyxSpriteFrame
                    }:null,s=a.loadedCallbacks.splice(0,a.loadedCallbacks.length),r=e(s); !(t=r()).done;
                    ){
                        (0,t.value)(o)
                    }
                }
            };
            this.loadOneSpriteFrame("天机已破","textures/battle/effects/bg_tjyp/spriteFrame",(function(t){
                a.tjypSpriteFrame=t
            }),(function(){
                i=!0
            }),o),this.loadOneSpriteFrame("百鬼夜行","textures/battle/effects/bg_bgyx/spriteFrame",(function(t){
                a.bgyxSpriteFrame=t
            }),(function(){
                i=!0
            }),o)
        }
    }
    loadOneSpriteFrame(t,e,a,n,i) {
        p.loadSpriteFrame(e,(function(o,s){
            if(o||!s)return console.warn("[BattleHyakkiYagyoWarningView] Failed to load "+t+" warning image: "+e,o),n(),void i();
            a(s),i()
        }))
    }
    destroyRoot() {
        this.atmosphereFadeState&&(d.stopAllByTarget(this.atmosphereFadeState),this.atmosphereFadeState=null);
        var t=this.root;
        null!=t&&t.isValid?(this.stopTweensRecursive(t),t.destroy(),this.root=null):this.root=null
    }
    stopTweensRecursive(t) {
        d.stopAllByTarget(t);
        var a=t.getComponent(r);
        a&&d.stopAllByTarget(a);
        for(var n,i=e(t.children); !(n=i()).done;
        ){
            var o=n.value;
            this.stopTweensRecursive(o)
        }
    }
    getRootWidth() {
        return this.getImageWidth(377)
    }
    getRootPosition(t) {
        var e,a,n,i,s=null==(e=(a=this.deps).getWarningAnchorPosition)?void 0:e.call(a,t);
        return new o(null!=(n=null==s?void 0:s.x)?n:0,(null!=(i=null==s?void 0:s.y)?i:0)+this.getWarningY(),0)
    }
    getFullscreenBounds(t) {
        var e=t.getComponent(h),a=this.getLargestAncestorTransform(t);
        if(!e||!a)return{
            width:720,height:1280,center:new o(0,0,0)
        };
        var n=a.contentSize,i=n.width/2,s=n.height/2,r=[new o(-i,-s,0),new o(i,-s,0),new o(-i,s,0),new o(i,s,0)].map((function(t){
            return e.convertToNodeSpaceAR(a.convertToWorldSpaceAR(t))
        })),l=Math.min.apply(Math,r.map((function(t){
            return t.x
        }))),d=Math.max.apply(Math,r.map((function(t){
            return t.x
        }))),c=Math.min.apply(Math,r.map((function(t){
            return t.y
        }))),p=Math.max.apply(Math,r.map((function(t){
            return t.y
        })));
        return{
            width:Math.max(1,d-l),height:Math.max(1,p-c),center:new o((l+d)/2,(c+p)/2,0)
        }
    }
    getLargestAncestorTransform(t) {
        for(var e=t,a=null,n=0; null!=(i=e)&&i.isValid;
        ){
            var i,o,s,r=e.getComponent(h),l=null==r?void 0:r.contentSize,d=Math.max(0,null!=(o=null==l?void 0:l.width)?o:0)*Math.max(0,null!=(s=null==l?void 0:l.height)?s:0);
            r&&d>n&&(a=r,n=d),e=e.parent
        }return a
    }
    getImageWidth(t) {
        var e=this.deps.getBoardWidth(),a=Math.max(300,.82*e);
        return 1.131*Math.min(640,a,1.46*t)
    }
    getWarningY() {
        return Math.max(30,.17*this.deps.getBoardHeight())
    }
    scaleBattleSeconds(t) {
        return this.deps.getBattleVisualDelay(t)
    }
}

const t = BattleHyakkiYagyoWarningView;
