// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWeaponSkillView.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, tween, Vec3, UITransform } from 'cc';
import { getWeaponSkillPresentationConfig } from './WeaponSkillPresentationCatalog';
import { HERO_DEFAULT_WEAPON_NODE, startHeroDefaultWeaponToyIdle } from './BattleHeroComposeFrameView';
import { BattleGridRules } from './BattleGridRules';
import { BattleFallingWeaponSkillView } from './BattleFallingWeaponSkillView';
import { BattleYoumingCurseSkillView } from './BattleYoumingCurseSkillView';
import { BattleDijieWeaponSkillView } from './BattleDijieWeaponSkillView';
import { BattleNezhaFireWheelSkillView } from './BattleNezhaFireWheelSkillView';
import { BattleProjectileBurstSkillView } from './BattleProjectileBurstSkillView';
import { BattleTangSengWeaponSkillView } from './BattleTangSengWeaponSkillView';
import { BattleWangpoWatermelonBombSkillView } from './BattleWangpoWatermelonBombSkillView';
import { BattleWeaponSkillCastNameView } from './BattleWeaponSkillCastNameView';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const i = cclegacy;
const s = Tween;
const o = tween;
const r = Vec3;
const l = UITransform;
const a = getWeaponSkillPresentationConfig;
const u = HERO_DEFAULT_WEAPON_NODE;
const g = startHeroDefaultWeaponToyIdle;
const p = BattleGridRules;
const d = BattleFallingWeaponSkillView;
const c = BattleYoumingCurseSkillView;
const f = BattleDijieWeaponSkillView;
const h = BattleNezhaFireWheelSkillView;
const S = BattleProjectileBurstSkillView;
const y = BattleTangSengWeaponSkillView;
const k = BattleWangpoWatermelonBombSkillView;
const m = BattleWeaponSkillCastNameView;

var B = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];

export class BattleWeaponSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.castNames=new m({
            getLayer:function(){
                return t.deps.getUnitsLayer()
            },getNameAnchorNode:function(e){
                var n;
                return null!=(n=t.deps.getComposeTextNode(e))?n:t.deps.getUnitTextNode(e)
            },ensureTransform:function(e,t,n){
                var i,s=null!=(i=e.getComponent(l))?i:e.addComponent(l);
                return s.setContentSize(t,n),s
            },getNodeChildCount:function(e){
                var t;
                return null!=(t=null==e?void 0:e.children.length)?t:0
            }
        }),this.fallingWeaponSkills=new d({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getLayout:function(){
                return t.deps.getLayout()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getUnitGridPosition:function(e){
                return t.deps.getUnitGridPosition(e)
            },getOwnerProjectileStartPosition:function(e){
                return t.deps.getOwnerProjectileStartPosition(e)
            },getFallingWeaponRoutePath:function(){
                var e=t.deps.getMap();
                return e?t.resolveFallingWeaponRoutePath(e):[]
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.dijieWeaponSkills=new f({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getLayout:function(){
                return t.deps.getLayout()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getTangSengPosition:function(){
                return t.deps.getTangSengPosition()
            },getUnitTextNode:function(e){
                return t.deps.getUnitTextNode(e)
            },getComposeTextNode:function(e){
                return t.deps.getComposeTextNode(e)
            },getMonsterRouteGridPath:function(){
                return t.deps.getMonsterRouteGridPath()
            }
        }),this.nezhaFireWheelSkills=new h({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getMonsterRouteGridPath:function(){
                return t.deps.getMonsterRouteGridPath()
            },scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.youmingCurseSkills=new c({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getUnitNode:function(e){
                return t.deps.getUnitNode(e)
            },getLayout:function(){
                return t.deps.getLayout()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getUnitGridPosition:function(e){
                return t.deps.getUnitGridPosition(e)
            },scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.projectileBurstSkills=new S({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getLayout:function(){
                return t.deps.getLayout()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardVisualWidth:function(){
                return t.deps.getBoardVisualWidth()
            },getBoardHeight:function(){
                return t.deps.getBoardHeight()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getUnitGridPosition:function(e){
                return t.deps.getUnitGridPosition(e)
            },getOwnerProjectileStartPosition:function(e){
                return t.deps.getOwnerProjectileStartPosition(e)
            },getProjectileSpriteFrame:function(e,n){
                return t.deps.getProjectileSpriteFrame(e,n)
            },ensureProjectileSpriteFrame:function(e,n,i){
                return t.deps.ensureProjectileSpriteFrame(e,n,i)
            },getBattleVisualDelay:function(e){
                return t.deps.getBattleVisualDelay(e)
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.wangpoWatermelonBombSkills=new k({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getMap:function(){
                return t.deps.getMap()
            },getBoardPosition:function(e){
                return t.deps.getBoardPosition(e)
            },getMonsterRouteGridPath:function(){
                return t.deps.getMonsterRouteGridPath()
            },getProjectileSpriteFrame:function(e,n){
                return t.deps.getProjectileSpriteFrame(e,n)
            },ensureProjectileSpriteFrame:function(e,n,i){
                return t.deps.ensureProjectileSpriteFrame(e,n,i)
            },scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.tangsengWeaponSkills=new y({
            getUnitsLayer:function(){
                return t.deps.getUnitsLayer()
            },getUnitNode:function(e){
                return t.deps.getUnitNode(e)
            },getLayout:function(){
                return t.deps.getLayout()
            },getOwnerProjectileStartPosition:function(e){
                return t.deps.getOwnerProjectileStartPosition(e)
            },getBattleVisualDelay:function(e){
                return t.deps.getBattleVisualDelay(e)
            },scheduleOnce:function(e,n){
                return t.deps.scheduleOnce(e,n)
            },getSkillVisualBudget:function(){
                return t.deps.getSkillVisualBudget()
            }
        }),this.deps=e
    }
    preloadSkillAssets() {
        this.fallingWeaponSkills.preloadSkillAssets(),this.dijieWeaponSkills.preloadSkillAssets(),this.nezhaFireWheelSkills.preloadSkillAssets(),this.youmingCurseSkills.preloadSkillAssets(),this.wangpoWatermelonBombSkills.preloadSkillAssets(),this.tangsengWeaponSkills.preloadSkillAssets()
    }
    clearCastNames() {
        this.castNames.clear()
    }
    releaseAttachedUnitEffects(e) {
        this.youmingCurseSkills.releaseAttachedEffects(e)
    }
    update(e) {
        this.tangsengWeaponSkills.update(e)
    }
    play(e) {
        if(this.deps.getUnitsLayer()&&this.deps.getLayout()){
            "tangsengWoodfishBarrage"!==e.presentationId&&this.castNames.play(e),this.playNiumaKeyboardSkillSpin(e);
            var t=a(e.presentationId);
            if("weizhengArrowRain"!==e.presentationId)if("lijingArrowRain"!==e.presentationId)if("yangjianSpearRain"!==e.presentationId)if("changeMoonfall"!==e.presentationId)if("nezhaFireWheelPath"!==e.presentationId)if("yanwangTalismanCurse"!==e.presentationId)if("mengpoSoupCurse"!==e.presentationId)if("mamianGhostFireCurse"!==e.presentationId)if("niutouHellfireCurse"!==e.presentationId)if("wangpoWatermelonBombs"!==e.presentationId){
                if("tangsengWoodfishBarrage"!==e.presentationId)return"tangsengGoldenBodyCrossing"===e.presentationId?(e.progress&&this.tangsengWeaponSkills.playWoodfishBarrage(e),void this.tangsengWeaponSkills.playGoldenBodyCrossing(e)):void("tangsengChantSlow"!==e.presentationId&&(this.dijieWeaponSkills.playPresentationEffects(e,t),this.projectileBurstSkills.play(e,t)));
                this.tangsengWeaponSkills.playWoodfishBarrage(e)
            }else this.wangpoWatermelonBombSkills.play(e);
            else this.youmingCurseSkills.playNiutouHellfireCurse(e);
            else this.youmingCurseSkills.playMamianGhostFireCurse(e);
            else this.youmingCurseSkills.playMengpoSoupCurse(e);
            else this.youmingCurseSkills.playYanwangTalismanCurse(e);
            else this.nezhaFireWheelSkills.playFireWheelPath(e);
            else this.fallingWeaponSkills.playChangeMoonfall(e);
            else this.fallingWeaponSkills.playYangjianSpearRain(e);
            else this.fallingWeaponSkills.playLijingArrowRain(e);
            else this.fallingWeaponSkills.playWeizhengArrowRain(e)
        }
    }
    playNiumaKeyboardSkillSpin(e) {
        var t;
        if("niumaKeyboardOvertime"===e.presentationId){
            this.deps.getOwnerProjectileStartPosition(e.ownerUid);
            var n=null==(t=this.deps.getUnitNode(e.ownerUid))?void 0:t.getChildByName(u);
            if(null!=n&&n.isValid){
                var i=n.position.clone(),l=n.scale.clone();
                s.stopAllByTarget(n),n.setPosition(i),o(n).to(this.deps.getBattleVisualDelay(.08),{
                    eulerAngles:new r(0,0,168),scale:new r(1.08*l.x,1.08*l.y,l.z)
                },{
                    easing:"quadOut"
                }).to(this.deps.getBattleVisualDelay(.1),{
                    eulerAngles:new r(0,0,360),scale:l
                },{
                    easing:"quadInOut"
                }).call((function(){
                    n.isValid&&(n.setPosition(i),n.setRotationFromEuler(0,0,0),n.setScale(l),g(n,e.ownerUnitId))
                })).start()
            }
        }
    }
    resolveFallingWeaponRoutePath(e) {
        var t,n,i=this.deps.getMonsterRouteGridPath();
        return this.isContiguousGridRoute(i)?i.map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):this.isContiguousGridRoute(null!=(t=e.guaranteedRoute)?t:[])?(null!=(n=e.guaranteedRoute)?n:[]).map((function(e){
            return{
                x:e.x,y:e.y
            }
        })):this.findGridRoutePath(e,e.playerCoreCell,this.getClosestEnemySpawnCell(e))
    }
    isContiguousGridRoute(e) {
        if(e.length<2)return!1;
        for(var t=1; t<e.length;
        t+=1){
            var n=e[t-1],i=e[t];
            if(1!==Math.abs(i.x-n.x)+Math.abs(i.y-n.y))return!1
        }return!0
    }
    findGridRoutePath(e,n,i) {
        var s,o=new Set((null!=(s=e.guaranteedRoute)?s:[]).map((function(e){
            return p.key(e)
        })));
        o.add(p.key(n)),o.add(p.key(i));
        var r=[t({

        },n)],l=new Map;
        for(l.set(p.key(n),null); r.length>0;
        ){
            var a=r.shift();
            if(p.sameCell(a,i))break;
            for(var u=0,g=B; u<g.length;
            u++){
                var d=g[u],c={
                    x:a.x+d.x,y:a.y+d.y
                },f=p.key(c);
                p.isInside(e,c)&&o.has(f)&&!l.has(f)&&(l.set(f,p.key(a)),r.push(c))
            }
        }var h=p.key(i);
        if(!l.has(h))return[t({

        },n)];
        for(var S=[],y=h; y;
        ){
            var k;
            S.push(p.parseKey(y)),y=null!=(k=l.get(y))?k:null
        }return S.reverse()
    }
    getClosestEnemySpawnCell(e) {
        if(0===e.enemySpawnCells.length)return e.playerCoreCell;
        if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];
        for(var t,i=e.playerCoreCell.x,s=e.playerCoreCell.y,o=e.enemySpawnCells[0],r=Number.POSITIVE_INFINITY,l=n(e.enemySpawnCells); !(t=l()).done;
        ){
            var a=t.value,u=a.x-i,g=a.y-s,p=u*u+g*g;
            p<r&&(r=p,o=a)
        }return o
    }
    destroy() {
        this.castNames.clear(),this.fallingWeaponSkills.destroy(),this.dijieWeaponSkills.destroy(),this.nezhaFireWheelSkills.destroy(),this.youmingCurseSkills.destroy(),this.projectileBurstSkills.destroy(),this.wangpoWatermelonBombSkills.destroy(),this.tangsengWeaponSkills.destroy()
    }
    getRuntimeVisualMetrics() {
        return{
            fallingWeapon:this.fallingWeaponSkills.getPoolStats(),dijie:this.dijieWeaponSkills.getPoolStats(),nezhaFireWheel:this.nezhaFireWheelSkills.getPoolStats(),youmingCurse:this.youmingCurseSkills.getPoolStats(),projectileBurst:this.projectileBurstSkills.getPoolStats(),wangpoWatermelonBomb:this.wangpoWatermelonBombSkills.getPoolStats(),tangseng:this.tangsengWeaponSkills.getPoolStats()
        }
    }
}

const e = BattleWeaponSkillView;
