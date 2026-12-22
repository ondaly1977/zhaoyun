// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleNezhaFireWheelSkillView.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, UITransform, Sprite, UIOpacity, Vec3, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleGridRules } from './BattleGridRules';
import { BattleNodePool } from './BattleNodePool';
import { BattleSpriteFrameAnimationTicker } from './BattleSpriteFrameAnimationTicker';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const a = cclegacy;
const i = UITransform;
const r = Sprite;
const o = UIOpacity;
const l = Vec3;
const s = tween;
const u = Node;
const h = AudioManager;
const d = BattleGridRules;
const c = BattleNodePool;
const p = BattleSpriteFrameAnimationTicker;
const f = BattleSpriteSheetFrameCache;

var m = "NezhaFireWheel";
var g = "NezhaFireTrail";
var v = 118;
var C = 106;
var y = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];

export class BattleNezhaFireWheelSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.pool=new c,this.animationTokens=new WeakMap,this.visualBudgetTokens=new WeakMap,this.spriteFrameTicker=void 0,this.nextAnimationToken=1,this.nezhaFireWheelSheet=new f({
            path:"textures/battle/effects/huoquan/spriteFrame",columns:5,rows:3,sourceMode:"full",warningLabel:"[BattleNezhaFireWheelSkillView] Failed to load Nezha fire wheel sprite frame"
        }),this.nezhaFireTrailSheet=new f({
            path:"textures/battle/effects/huoquan2/spriteFrame",columns:4,rows:4,sourceMode:"full",warningLabel:"[BattleNezhaFireWheelSkillView] Failed to load Nezha fire trail sprite frame"
        }),this.deps=e,this.spriteFrameTicker=new p({
            scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },isAnimationTokenActive:function(e,n){
                return t.isAnimationTokenActive(e,n)
            }
        })
    }
    preloadSkillAssets() {
        this.nezhaFireWheelSheet.preload(),this.nezhaFireTrailSheet.preload()
    }
    playFireWheelPath(e) {
        var t=this,n=this.deps.getUnitsLayer();
        null!=n&&n.isValid&&this.nezhaFireWheelSheet.load((function(a){
            var u=a.frames,d=a.sheetFrame;
            t.nezhaFireTrailSheet.load((function(a){
                var c,p,f,g,C=a.frames;
                if(n.isValid&&0!==C.length){
                    var y=t.getNezhaFireRouteLocal(n);
                    if(!(y.points.length<2)){
                        h.playHeroFightVoice(e.ownerUnitId);
                        var S=t.deps.getSkillVisualBudget().reserveRequired("projectile"),k=t.pool.acquire(m,(function(){
                            return t.createNezhaFireWheelNode()
                        }));
                        t.visualBudgetTokens.set(k,S),k.name="NezhaFireWheel";
                        var F=t.activateAnimationToken(k);
                        (null!=(c=k.getComponent(i))?c:k.addComponent(i)).setContentSize(v,v);
                        var T=null!=(p=k.getComponent(r))?p:k.addComponent(r);
                        T.sizeMode=r.SizeMode.CUSTOM,T.spriteFrame=null!=(f=u[0])?f:d;
                        var z=null!=(g=k.getComponent(o))?g:k.addComponent(o);
                        z.opacity=255,k.setPosition(y.points[0]),k.setScale(new l(1,1,1)),n.addChild(k),k.setSiblingIndex(n.children.length-1),t.spriteFrameTicker.play(k,T,u.length>0?u:[d],.04,0,!0,F),t.moveNodeAlongRoute(k,y.points,1.65,(function(e){
                            var a=y.cells[e-1];
                            a&&t.renderNezhaFireTrailCell(n,t.deps.getBoardPosition(a),C,.03)
                        }),(function(){
                            var e=y.cells[y.cells.length-1];
                            e&&t.renderNezhaFireTrailCell(n,t.deps.getBoardPosition(e),C,0),k.isValid&&s(z).to(.16,{
                                opacity:0
                            },{
                                easing:"quadOut"
                            }).call((function(){
                                k.isValid&&t.releasePooledSkillNode(m,k)
                            })).start()
                        }))
                    }
                }
            }))
        }))
    }
    destroy() {
        this.nezhaFireWheelSheet.reset(),this.nezhaFireTrailSheet.reset(),this.spriteFrameTicker.clear(),this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    getNezhaFireRouteLocal(e) {
        var t=this,n=this.deps.getMap();
        if(!n)return{
            points:[],cells:[]
        };
        var a=this.resolveNezhaMonsterRoutePath(n),i=a.length>=2?a:this.findNezhaRoutePath(n,n.playerCoreCell,this.getClosestEnemySpawnCell(n));
        return i.length<2?{
            points:[],cells:[]
        }:{
            points:i.map((function(n){
                return t.boardToParentLocal(e,t.deps.getBoardPosition(n))
            })),cells:i
        }
    }
    resolveNezhaMonsterRoutePath(e) {
        var t=this.deps.getMonsterRouteGridPath();
        if(!this.isNezhaRouteUsable(t))return[];
        var n=t[0],a=t[t.length-1];
        return d.sameCell(n,e.playerCoreCell)?t.map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):d.sameCell(a,e.playerCoreCell)?[].concat(t).reverse().map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):[]
    }
    isNezhaRouteUsable(e) {
        if(e.length<2)return!1;
        for(var t=1; t<e.length;
        t+=1){
            var n=e[t-1],a=e[t];
            if(1!==Math.abs(a.x-n.x)+Math.abs(a.y-n.y))return!1
        }return!0
    }
    findNezhaRoutePath(e,n,a) {
        var i,r=new Set((null!=(i=e.guaranteedRoute)?i:[]).map((function(e){
            return d.key(e)
        })));
        r.add(d.key(n)),r.add(d.key(a));
        var o=[t({

        },n)],l=new Map;
        for(l.set(d.key(n),null); o.length>0;
        ){
            var s=o.shift();
            if(d.sameCell(s,a))break;
            for(var u=0,h=y; u<h.length;
            u++){
                var c=h[u],p={
                    x:s.x+c.x,y:s.y+c.y
                },f=d.key(p);
                d.isInside(e,p)&&r.has(f)&&!l.has(f)&&(l.set(f,d.key(s)),o.push(p))
            }
        }var m=d.key(a);
        if(!l.has(m))return[t({

        },n)];
        for(var g=[],v=m; v;
        ){
            var C;
            g.push(d.parseKey(v)),v=null!=(C=l.get(v))?C:null
        }return g.reverse()
    }
    renderNezhaFireTrailCell(e,t,n,a) {
        var u,h,d,c=this,p=this.reserveVisualBudget("trail",{
            allowCategoryOverflow:!0
        });
        if(p){
            var f=this.pool.acquire(g,(function(){
                return c.createNezhaFireTrailNode()
            }));
            this.visualBudgetTokens.set(f,p),f.name="NezhaFireTrail";
            var m=this.activateAnimationToken(f);
            (null!=(u=f.getComponent(i))?u:f.addComponent(i)).setContentSize(C,C);
            var v=null!=(h=f.getComponent(r))?h:f.addComponent(r);
            v.sizeMode=r.SizeMode.CUSTOM,v.spriteFrame=n[0];
            var y=null!=(d=f.getComponent(o))?d:f.addComponent(o);
            y.opacity=0,f.setPosition(t),f.setScale(new l(.82,.82,1)),e.addChild(f),f.setSiblingIndex(e.children.length-1),s(y).delay(a).to(.12,{
                opacity:220
            },{
                easing:"quadOut"
            }).delay(Math.max(0,2.08)).to(.4,{
                opacity:0
            },{
                easing:"quadIn"
            }).call((function(){
                f.isValid&&c.releasePooledSkillNode(g,f)
            })).start(),s(f).delay(a).to(.12,{
                scale:new l(1,1,1)
            },{
                easing:"backOut"
            }).start(),this.spriteFrameTicker.play(f,v,n,.05,a,!0,m)
        }
    }
    moveNodeAlongRoute(e,t,n,a,i) {
        if(t.length<2)i();
        else{
            for(var r=[],o=0,u=1; u<t.length;
            u+=1){
                var h=l.distance(t[u-1],t[u]);
                r.push(h),o+=h
            }for(var d=s(e),c=function(e){
                var i,l=null!=(i=r[e-1])?i:0,s=o>0?Math.max(.025,n*l/o):n/(t.length-1); d=d.to(s,{
                    position:t[e]
                },{
                    easing:"sineInOut"
                }).call((function(){
                    return a(e)
                }))
            },p=1;
            p<t.length;
            p+=1)c(p);
            d.call(i).start()
        }
    }
    boardToParentLocal(e,t) {
        var n=this.deps.getUnitsLayer(),a=null==n?void 0:n.getComponent(i),r=e.getComponent(i);
        if(!a||!r)return t;
        var o=a.convertToWorldSpaceAR(t);
        return r.convertToNodeSpaceAR(o)
    }
    getClosestEnemySpawnCell(e) {
        if(0===e.enemySpawnCells.length)return e.playerCoreCell;
        if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];
        for(var t,a=e.playerCoreCell.x,i=e.playerCoreCell.y,r=e.enemySpawnCells[0],o=Number.POSITIVE_INFINITY,l=n(e.enemySpawnCells); !(t=l()).done;
        ){
            var s=t.value,u=s.x-a,h=s.y-i,d=u*u+h*h;
            d<o&&(o=d,r=s)
        }return r
    }
    createNezhaFireWheelNode() {
        var e=new u("NezhaFireWheel");
        return e.addComponent(i).setContentSize(v,v),e.addComponent(r).sizeMode=r.SizeMode.CUSTOM,e.addComponent(o).opacity=255,e
    }
    createNezhaFireTrailNode() {
        var e=new u("NezhaFireTrail");
        return e.addComponent(i).setContentSize(C,C),e.addComponent(r).sizeMode=r.SizeMode.CUSTOM,e.addComponent(o).opacity=255,e
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releasePooledSkillNode(e,t) {
        this.animationTokens.delete(t),this.releaseVisualBudgetToken(t),this.pool.release(e,t)
    }
    reserveVisualBudget(e,t) {
        return this.deps.getSkillVisualBudget().tryReserve(e,t)
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
}

const e = BattleNezhaFireWheelSkillView;
