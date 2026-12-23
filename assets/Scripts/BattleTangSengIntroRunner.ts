// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleTangSengIntroRunner.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Tween, Node, tween, Vec3, Sprite } from 'cc';
import { BattleBoardTweens } from './BattleBoardTweens';
import { BattleGridRules } from './BattleGridRules';
import { applySpriteFrameFullCanvas } from './SpriteFrameFit';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const i = asyncToGenerator;
const r = regeneratorRuntime;
const a = cclegacy;
const o = Tween;
const s = Node;
const l = tween;
const u = Vec3;
const h = Sprite;
const d = BattleBoardTweens;
const c = BattleGridRules;
const g = applySpriteFrameFullCanvas;

var p = "TangSengIntroRun";
var v = "TangSengIntroWarningBubble";
var y = 2.94;
var f = .08;
var S = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];

export class BattleTangSengIntroRunner {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.playSerial=0,this.activePlay=null,this.loopSerial=0,this.loopNode=null,this.loopPath=null,this.loopSegmentIndex=0,this.deps=e
    }
    play() {
        var e=this;
        this.cancelActivePlay();
        var t=this.deps.getMap();
        if(!this.deps.getLayout()||!t)return Promise.resolve();
        var n=t.enemySpawnCells[0];
        if(!n)return Promise.resolve();
        var i=this.getIntroRoutePath(t,n);
        if(i.length<2)return Promise.resolve();
        var r=++this.playSerial;
        return this.deps.setCoreTangSengVisible(!1),new Promise((function(t){
            e.activePlay={
                serial:r,node:null,resolve:t
            },e.startActivePlay(i,r)
        }))
    }
    cancelActivePlay() {
        var e=this.activePlay;
        if(e)try{
            var t=e.node;
            null!=t&&t.isValid&&(o.stopAllByTarget(t),t.destroy())
        }finally{
            this.resolveActivePlay(e.serial)
        }
    }
    detachForBoardRebuild() {
        var e,n,i=new Set,r=null==(e=this.activePlay)?void 0:e.node;
        null!=r&&r.isValid&&i.add(r),null!=(n=this.loopNode)&&n.isValid&&i.add(this.loopNode);
        for(var a,o=[],s=t(i); !(a=s()).done;
        ){
            var l=a.value;
            l.parent&&(l.removeFromParent(),o.push(l))
        }return o
    }
    restoreAfterBoardRebuild(e) {
        var n=e.filter((function(e){
            return e.isValid&&!e.parent
        }));
        if(0!==n.length){
            var i=this.deps.getIntroLayer();
            if(null!=i&&i.isValid)for(var r,a=t(n); !(r=a()).done;
            ){
                var o=r.value;
                i.addChild(o),this.deps.setNodeLayerRecursive(o,i.layer),o.setSiblingIndex(this.deps.getNodeChildCount(i)-1)
            }
        }
    }
    startActivePlay(_a0,_a1) {
        var e=i(r().mark((function e(t,n){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,this.waitUntilReady(0,!1);
                    case 3:if(this.isActivePlay(n)){
                        e.next=5;
                        break
                    }return e.abrupt("return");
                    case 5:this.deps.setCoreTangSengVisible(!1),this.playPath(t,n),e.next=15;
                    break;
                    case 9:if(e.prev=9,e.t0=e.catch(0),this.isActivePlay(n)){
                        e.next=13;
                        break
                    }return e.abrupt("return");
                    case 13:console.warn("[BattleTangSengIntroRunner] Failed to play Tang Seng intro run.",e.t0),this.resolveActivePlay(n);
                    case 15:case"end":return e.stop()
                }
            }),e,this,[[0,9]])
        })));

        return e.apply(this,arguments)
    }
    waitUntilReady(e,t) {
        var n=this,i=!(!this.deps.getTangSengRunSpriteFrame()||t&&!this.deps.getTangSengWarningBubbleTextSpriteFrame());
        return this.deps.getIntroLayer()&&i||e>=5?Promise.resolve():(this.deps.ensureTangSengRunSpriteFrame(),t&&this.deps.ensureTangSengWarningBubbleTextSpriteFrame(),new Promise((function(i){
            n.deps.scheduleOnceRealtime((function(){
                n.waitUntilReady(e+.05,t).then(i)
            }),.05)
        })))
    }
    playPath(e,t) {
        var n=this,i=this.deps.getIntroLayer();
        if(i&&this.deps.getTangSengRunSpriteFrame()){
            if(this.isActivePlay(t)){
                var r=this.createNode(!1);
                r.setPosition(this.getIntroPosition(e[0])),i.addChild(r),this.deps.setNodeLayerRecursive(r,i.layer),r.setSiblingIndex(this.deps.getNodeChildCount(i)-1);
                var a=this.activePlay;
                a&&a.serial===t?(a.node=r,r.once(s.EventType.NODE_DESTROYED,(function(){
                    return n.resolveActivePlay(t)
                })),this.scheduleActivePlayTimeout(r,e,t),this.playSegment(r,e,0,(function(){
                    return n.resolveActivePlay(t)
                }))):r.destroy()
            }
        }else this.resolveActivePlay(t)
    }
    startLoop() {
        var e=this;
        this.cancelActivePlay();
        var t=this.deps.getMap();
        if(!this.deps.getLayout()||!t)return Promise.resolve(!1);
        var n=t.enemySpawnCells[0];
        if(!n)return Promise.resolve(!1);
        var i=this.getIntroRoutePath(t,n);
        if(i.length<2)return Promise.resolve(!1);
        var r=++this.loopSerial;
        return this.destroyLoopNode(),this.waitUntilReady(0,!0).then((function(){
            if(r!==e.loopSerial)return!1;
            var t=e.deps.getIntroLayer();
            if(!t||!e.deps.getTangSengRunSpriteFrame())return!1;
            var n=e.createNode(!0);
            return n.setPosition(e.getIntroPosition(i[0])),t.addChild(n),e.deps.setNodeLayerRecursive(n,t.layer),n.setSiblingIndex(e.deps.getNodeChildCount(t)-1),e.loopNode=n,e.loopPath=i,e.loopSegmentIndex=0,e.playLoopSegment(n,i,0,r),!0
        })).catch((function(e){
            return console.warn("[BattleTangSengIntroRunner] Failed to start Tang Seng loop run.",e),!1
        }))
    }
    stopLoop() {
        this.loopSerial+=1,this.destroyLoopNode(),this.clearLoopState()
    }
    finishLoopToCore() {
        var e,t,n,i,r=this,a=null!=(e=this.loopNode)&&e.isValid?this.loopNode:null!=(t=null==(n=this.deps.getIntroLayer())?void 0:n.getChildByName(p))?t:null,l=this.loopPath,u=l?Math.min(l.length-1,Math.max(1,this.loopSegmentIndex+1)):0;
        return this.loopSerial+=1,this.clearLoopState(),null==a||!a.isValid||!l||l.length<2?(this.destroyLoopNode(),Promise.resolve()):(o.stopAllByTarget(a),null==(i=a.getChildByName(v))||i.destroy(),new Promise((function(e){
            var t=!1,n=function(){
                t||(t=!0,e())
            };
            a.once(s.EventType.NODE_DESTROYED,n);
            var i=r.getIntroPosition(l[u]),h=r.getPositionDurationSeconds(a.position,i)+r.getPathDurationSeconds(l,u)+2;
            r.deps.scheduleOnceRealtime((function(){
                t||(a.isValid&&(o.stopAllByTarget(a),a.destroy()),n())
            }),h),r.playSegmentFromCurrentPosition(a,l,u,n)
        })))
    }
    isActivePlay(e) {
        var t;
        return(null==(t=this.activePlay)?void 0:t.serial)===e
    }
    resolveActivePlay(e) {
        var t=this.activePlay;
        if(t&&t.serial===e){
            this.activePlay=null;
            try{
                this.deps.setCoreTangSengVisible(!0)
            }finally{
                t.resolve()
            }
        }
    }
    scheduleActivePlayTimeout(e,t,n) {
        var i=this,r=this.getPathDurationSeconds(t)+2;
        this.deps.scheduleOnceRealtime((function(){
            i.isActivePlay(n)&&(e.isValid&&(o.stopAllByTarget(e),e.destroy()),i.resolveActivePlay(n))
        }),r)
    }
    getPathDurationSeconds(e,t) {
        void 0===t&&(t=0);
        for(var n=0,i=Math.max(0,t); i<e.length-1;
        i+=1)n+=Math.max(f,c.positionDistance(e[i],e[i+1])/y);
        return n
    }
    playSegment(e,t,n,i) {
        var r=this;
        if(!e.isValid||n>=t.length-1)return e.destroy(),void i();
        var a=t[n],o=t[n+1],s=this.getIntroPosition(o),u=c.positionDistance(a,o),h=Math.max(f,u/y);
        this.updateRunFacing(e,a,o),l(e).to(h,{
            position:s
        },{
            easing:"linear"
        }).call((function(){
            return r.playSegment(e,t,n+1,i)
        })).start()
    }
    playLoopSegment(e,t,n,i) {
        var r=this;
        if(i===this.loopSerial&&e.isValid){
            if(this.loopSegmentIndex=n,n>=t.length-1)return e.setPosition(this.getIntroPosition(t[0])),void this.playLoopSegment(e,t,0,i);
            var a=t[n],o=t[n+1],s=this.getIntroPosition(o),u=c.positionDistance(a,o),h=Math.max(f,u/y);
            this.updateRunFacing(e,a,o),l(e).to(h,{
                position:s
            },{
                easing:"linear"
            }).call((function(){
                return r.playLoopSegment(e,t,n+1,i)
            })).start()
        }else e.destroy()
    }
    playSegmentFromCurrentPosition(e,t,n,i) {
        var r=this;
        if(!e.isValid||n>=t.length)return e.destroy(),void i();
        var a=this.getIntroPosition(t[n]),o=Math.max(0,n-1);
        this.updateRunFacing(e,t[o],t[n]),l(e).to(this.getPositionDurationSeconds(e.position,a),{
            position:a
        },{
            easing:"linear"
        }).call((function(){
            return r.playSegment(e,t,n,i)
        })).start()
    }
    updateRunFacing(e,t,n) {
        var i,r,a=n.x-t.x;
        if(0!==a){
            var o=null==(i=e.getChildByName("TangSengRunRockRoot"))?void 0:i.getChildByName("TangSengRunSprite");
            if(null!=o&&o.isValid){
                var s=a<0?-1:1,l=this.getRunVisualMetrics();
                o.setScale(new u(l.scale*s,l.scale,1)),null==(r=e.getChildByName(v))||r.setPosition(new u(88*s,126,0))
            }
        }
    }
    createNode(e) {
        var t,n=this.getRunVisualMetrics(),i=new s(p);
        this.deps.ensureTransform(i,n.width,n.height).setAnchorPoint(.5,0);
        var r=new s("TangSengRunRockRoot");
        this.deps.ensureTransform(r,n.width,n.height),r.setPosition(new u(0,n.height*n.scale/2,0));
        var a=new s("TangSengRunSprite");
        this.deps.ensureTransform(a,n.width,n.height),a.setScale(new u(n.scale,n.scale,1));
        var o=a.addComponent(h),l=this.deps.getTangSengRunSpriteFrames();
        return g(o,null!=(t=l[0])?t:this.deps.getTangSengRunSpriteFrame()),this.startRunFrameLoop(a,o),r.addChild(a),i.addChild(r),e&&this.addWarningBubble(i),d.startEnemyRocking(r),i
    }
    getRunVisualMetrics() {
        var e=this.deps.getTangSengRunSpriteFrames();
        if(e.length>1){
            var t=e[0],w=(null==t?void 0:t.originalSize.width)||(null==t?void 0:t.rect.width)||89,h=(null==t?void 0:t.originalSize.height)||(null==t?void 0:t.rect.height)||122;
            return{
                width:w,height:h,scale:w>156?.637*122/h:.637
            }
        }return{
            width:89,height:122,scale:.637
        }
    }
    startRunFrameLoop(e,t) {
        var n=this,i=this.deps.getTangSengRunSpriteFrames();
        if(!(i.length<=1)){
            var r=0;
            this.deps.scheduleOnceRealtime((function a(){
                e.isValid&&t.isValid&&(r=(r+1)%i.length,t.spriteFrame=i[r],n.deps.scheduleOnceRealtime(a,.12))
            }),.12)
        }
    }
    destroyLoopNode() {
        var e,t=null==(e=this.deps.getIntroLayer())?void 0:e.getChildByName(p);
        t&&(o.stopAllByTarget(t),t.destroy())
    }
    clearLoopState() {
        this.loopNode=null,this.loopPath=null,this.loopSegmentIndex=0
    }
    addWarningBubble(e) {
        var t=this.deps.getTangSengWarningBubbleTextSpriteFrame();
        if(t){
            var n=new s(v);
            this.deps.ensureTransform(n,120,80),n.setPosition(new u(88,126,0));
            var i=n.addComponent(h);
            g(i,t),e.addChild(n),n.setSiblingIndex(this.deps.getNodeChildCount(e)-1)
        }
    }
    getIntroPosition(e) {
        var t=this.deps.getLayout(),n=this.deps.getBoardPosition(e),i=n.y-t.cellHeight/2;
        return new u(n.x,i+5,0)
    }
    getPositionDurationSeconds(e,t) {
        var n,i,r=this.deps.getLayout(),a=Math.max(1,Math.min(null!=(n=null==r?void 0:r.cellWidth)?n:1,null!=(i=null==r?void 0:r.cellHeight)?i:1)),o=Math.hypot(t.x-e.x,t.y-e.y);
        return Math.max(f,o/(a*y))
    }
    getIntroRoutePath(e,t) {
        var i,r=null==(i=e.enemyRoutePaths)?void 0:i.find((function(e){
            return c.sameCell(e.spawnCell,t)
        }));
        return r&&r.cells.length>=2?r.cells.map((function(e){
            return n({

            },e)
        })):this.findRoutePath(e,t,e.playerCoreCell)
    }
    findRoutePath(e,t,i) {
        var r,a=new Set((null!=(r=e.guaranteedRoute)?r:[]).map((function(e){
            return c.key(e)
        })));
        a.add(c.key(t)),a.add(c.key(i));
        var o=[n({

        },t)],s=new Map;
        for(s.set(c.key(t),null); o.length>0;
        ){
            var l=o.shift();
            if(c.sameCell(l,i))break;
            for(var u=0,h=S; u<h.length;
            u++){
                var d=h[u],g={
                    x:l.x+d.x,y:l.y+d.y
                },p=c.key(g);
                c.isInside(e,g)&&a.has(p)&&!s.has(p)&&(s.set(p,c.key(l)),o.push(g))
            }
        }var v=c.key(i);
        if(!s.has(v))return[n({

        },t)];
        for(var y=[],f=v; f;
        ){
            var m;
            y.push(c.parseKey(f)),f=null!=(m=s.get(f))?m:null
        }return y.reverse()
    }
}

const e = BattleTangSengIntroRunner;
