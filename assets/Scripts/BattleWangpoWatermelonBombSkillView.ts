// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWangpoWatermelonBombSkillView.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, UIOpacity, Sprite, UITransform, Vec3, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleGridRules } from './BattleGridRules';
import { BattleNodePool } from './BattleNodePool';
import { BattleSpriteFrameAnimationTicker } from './BattleSpriteFrameAnimationTicker';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const a = cclegacy;
const o = Tween;
const i = UIOpacity;
const r = Sprite;
const l = UITransform;
const s = Vec3;
const u = tween;
const p = Node;
const m = AudioManager;
const c = BattleGridRules;
const h = BattleNodePool;
const d = BattleSpriteFrameAnimationTicker;
const f = BattleSpriteSheetFrameCache;
const g = applySpriteFrameAspectFit;

var y = "WangpoWatermelonBomb";
var v = 44;
var S = 256/3;
var k = .04;
var w = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];

export class BattleWangpoWatermelonBombSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.pool=new h,this.animationTokens=new WeakMap,this.visualBudgetTokens=new WeakMap,this.spriteFrameTicker=void 0,this.nextAnimationToken=1,this.watermelonSheet=new f({
            path:"textures/battle/effects/watermelon/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleWangpoWatermelonBombSkillView] Failed to load Wangpo watermelon sprite frame"
        }),this.explosionSheet=new f({
            path:"textures/battle/effects/watermelon2/spriteFrame",columns:3,rows:3,sourceMode:"full",warningLabel:"[BattleWangpoWatermelonBombSkillView] Failed to load Wangpo watermelon explosion sprite frame"
        }),this.deps=e,this.spriteFrameTicker=new d({
            scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },isAnimationTokenActive:function(e,n){
                return t.isAnimationTokenActive(e,n)
            }
        })
    }
    preloadSkillAssets() {
        this.watermelonSheet.preload(),this.explosionSheet.preload()
    }
    play(e) {
        var t=this,n=this.deps.getUnitsLayer();
        if(null!=n&&n.isValid){
            var a=this.getWatermelonBombCells(e);
            if(0!==a.length){
                var o=this.getPayloadWeaponSpriteFrame(e);
                o?this.playWatermelonBombsWithFrame(n,e,a,o):e.equippedWeaponId?this.deps.ensureProjectileSpriteFrame(e.ownerUnitId,e.equippedWeaponId,(function(){
                    return t.play(e)
                })):this.watermelonSheet.load((function(o){
                    var i,r=o.frames,l=o.sheetFrame,s=null!=(i=r[0])?i:l;
                    s&&t.playWatermelonBombsWithFrame(n,e,a,s)
                }))
            }
        }
    }
    destroy() {
        this.watermelonSheet.reset(),this.explosionSheet.reset(),this.spriteFrameTicker.clear(),this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    playWatermelonBomb(e,t,n,a,p) {
        var m,c,h,d=this,f=this.deps.getSkillVisualBudget().reserveRequired("generic"),S=this.pool.acquire(y,(function(){
            return d.createWatermelonBombNode()
        }));
        this.visualBudgetTokens.set(S,f);
        var k=this.activateAnimationToken(S);
        o.stopAllByTarget(S);
        var w=null!=(m=S.getComponent(i))?m:S.addComponent(i);
        o.stopAllByTarget(w);
        var B=null!=(c=S.getComponent(r))?c:S.addComponent(r);
        B.sizeMode=r.SizeMode.CUSTOM,B.spriteFrame=n;
        var C=null!=(h=S.getComponent(l))?h:S.addComponent(l);
        C.setContentSize(v,v),g(B,n,v,v),w.opacity=0,S.name="WangpoWatermelonBomb_"+p,S.setPosition(this.deps.getBoardPosition(t)),S.setScale(new s(.12,.12,1)),S.setRotationFromEuler(0,0,p%3*5-5),e.addChild(S),S.setSiblingIndex(e.children.length-1),u(w).to(.14,{
            opacity:255
        },{
            easing:"quadOut"
        }).start(),u(S).to(.18,{
            scale:new s(1.24,1.24,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:new s(1,1,1)
        },{
            easing:"quadInOut"
        }).call((function(){
            return d.playWatermelonBombBreath(S)
        })).start(),this.deps.scheduleOnce((function(){
            d.playWatermelonPreExplosion(S,B,w,C,a,k)
        }),3)
    }
    getPayloadWeaponSpriteFrame(e) {
        var t;
        return e.equippedWeaponId&&null!=(t=this.deps.getProjectileSpriteFrame(e.ownerUnitId,e.equippedWeaponId))?t:null
    }
    playWatermelonBombsWithFrame(e,t,n,a) {
        var o=this;
        this.explosionSheet.load((function(i){
            var r=i.frames;
            e.isValid&&0!==r.length&&(m.playHeroSkillCastVoice(t.ownerUnitId),n.forEach((function(t,n){
                o.playWatermelonBomb(e,t,a,r,n)
            })))
        }))
    }
    playWatermelonBombBreath(e) {
        e.isValid&&u(e).repeatForever(u().to(.42,{
            scale:new s(1.18,1.18,1),eulerAngles:new s(0,0,5)
        },{
            easing:"sineInOut"
        }).to(.42,{
            scale:new s(.9,.9,1),eulerAngles:new s(0,0,-5)
        },{
            easing:"sineInOut"
        })).start()
    }
    playWatermelonPreExplosion(e,t,n,a,i,r) {
        var l=this;
        e.isValid&&this.isAnimationTokenActive(e,r)&&(o.stopAllByTarget(e),e.setRotationFromEuler(0,0,0),u(e).to(.16,{
            scale:new s(1.72,1.72,1)
        },{
            easing:"backOut"
        }).call((function(){
            l.playWatermelonExplosion(e,t,n,a,i,r)
        })).start())
    }
    playWatermelonExplosion(e,t,n,a,i,r) {
        var l=this;
        if(e.isValid&&this.isAnimationTokenActive(e,r)){
            o.stopAllByTarget(e),o.stopAllByTarget(n);
            var p=this.activateAnimationToken(e),m=i[0],c=m.originalSize.width||m.rect.width||S,h=m.originalSize.height||m.rect.height||S;
            a.setContentSize(c,h),t.spriteFrame=m,n.opacity=255,e.setScale(new s(.95,.95,1)),e.setRotationFromEuler(0,0,0),this.spriteFrameTicker.play(e,t,i,k,0,!1,p),u(e).to(.08,{
                scale:new s(1.34,1.34,1)
            },{
                easing:"quadOut"
            }).delay(Math.max(0,i.length*k-.16)).to(.12,{
                scale:new s(.88,.88,1)
            },{
                easing:"quadIn"
            }).call((function(){
                e.isValid&&l.releaseWatermelonNode(e)
            })).start(),u(n).delay(Math.max(0,i.length*k-.18)).to(.14,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    getWatermelonBombCells(e) {
        var t=e.projectiles.map((function(e){
            return{
                x:Math.round(e.startX),y:Math.round(e.startY)
            }
        })).filter((function(e,t,n){
            return n.findIndex((function(t){
                return c.sameCell(t,e)
            }))===t
        }));
        return t.length>0?t:this.getRouteCells()
    }
    getRouteCells() {
        var e=this.deps.getMap();
        if(!e)return[];
        var t=this.resolveMonsterRoutePath(e);
        return t.length>=2?t:this.findRoutePath(e,e.playerCoreCell,this.getClosestEnemySpawnCell(e))
    }
    resolveMonsterRoutePath(e) {
        var t=this.deps.getMonsterRouteGridPath();
        if(!this.isRouteUsable(t))return[];
        var n=t[0],a=t[t.length-1];
        return c.sameCell(n,e.playerCoreCell)?t.map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):c.sameCell(a,e.playerCoreCell)?[].concat(t).reverse().map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):t.map((function(e){
            return{
                x:e.x,y:e.y
            }
        }))
    }
    isRouteUsable(e) {
        if(e.length<2)return!1;
        for(var t=1; t<e.length;
        t+=1){
            var n=e[t-1],a=e[t];
            if(1!==Math.abs(a.x-n.x)+Math.abs(a.y-n.y))return!1
        }return!0
    }
    findRoutePath(e,n,a) {
        var o,i=new Set((null!=(o=e.guaranteedRoute)?o:[]).map((function(e){
            return c.key(e)
        })));
        i.add(c.key(n)),i.add(c.key(a));
        var r=[t({

        },n)],l=new Map;
        for(l.set(c.key(n),null); r.length>0;
        ){
            var s=r.shift();
            if(c.sameCell(s,a))break;
            for(var u=0,p=w; u<p.length;
            u++){
                var m=p[u],h={
                    x:s.x+m.x,y:s.y+m.y
                },d=c.key(h);
                c.isInside(e,h)&&i.has(d)&&!l.has(d)&&(l.set(d,c.key(s)),r.push(h))
            }
        }var f=c.key(a);
        if(!l.has(f))return[t({

        },n)];
        for(var g=[],y=f; y;
        ){
            var v;
            g.push(c.parseKey(y)),y=null!=(v=l.get(y))?v:null
        }return g.reverse()
    }
    getClosestEnemySpawnCell(e) {
        if(0===e.enemySpawnCells.length)return e.playerCoreCell;
        if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];
        for(var t,a=e.playerCoreCell.x,o=e.playerCoreCell.y,i=e.enemySpawnCells[0],r=Number.POSITIVE_INFINITY,l=n(e.enemySpawnCells); !(t=l()).done;
        ){
            var s=t.value,u=s.x-a,p=s.y-o,m=u*u+p*p;
            m<r&&(r=m,i=s)
        }return i
    }
    createWatermelonBombNode() {
        var e=new p("WangpoWatermelonBomb");
        return e.addComponent(l).setContentSize(v,v),e.addComponent(r).sizeMode=r.SizeMode.CUSTOM,e.addComponent(i).opacity=255,e
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releaseWatermelonNode(e) {
        this.animationTokens.delete(e),this.releaseVisualBudgetToken(e),this.pool.release(y,e)
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
}

const e = BattleWangpoWatermelonBombSkillView;
