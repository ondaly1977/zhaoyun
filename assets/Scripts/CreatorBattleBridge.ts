// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CreatorBattleBridge.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { BattleHeroComposeSystem } from './BattleHeroComposeSystem';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const r = cclegacy;
const i = BattleGridRules;
const s = BattleHeroComposeSystem;

var o = ["blade","spear","bow","hammer"];

export class CreatorBattleBridge {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    getMapId() {
        var e,t;
        return null!=(e=null==(t=this.deps.getMap())?void 0:t.id)?e:""
    }
    getAllCells() {
        var e=this.deps.getMap();
        if(!e)return[];
        for(var t=[],n=0; n<e.height;
        n+=1)for(var r=0; r<e.width;
        r+=1)t.push({
            x:r,y:n
        });
        return t
    }
    getEditableCells() {
        var e,t,n=this.deps.getMap();
        if(!n)return[];
        var r=new Set([i.key(n.playerCoreCell),i.key(n.enemyCoreCell)].concat((null!=(e=n.playerCoreCells)?e:[]).map(i.key),n.enemySpawnCells.map(i.key),(null!=(t=n.guaranteedRoute)?t:[]).map(i.key)));
        return this.getAllCells().filter((function(e){
            return!r.has(i.key(e))
        }))
    }
    getCellAtUiLocation(e,t) {
        return this.deps.getCellAtUiLocation(e,t)
    }
    getPlayerUnits() {
        return this.deps.getPlayerUnits().map((function(e){
            return{
                uid:e.uid,configId:e.configId,cell:t({

                },e.cell)
            }
        }))
    }
    getUnitOptions() {
        for(var e=[],t=0,r=o; t<r.length;
        t++)for(var i=r[t],s=1; s<=5;
        s+=1){
            var l=i+"_lv"+s;
            try{
                var a=this.deps.configs.getUnit(l);
                e.push({
                    id:l,name:a.name,level:a.level,kind:"soldier"
                })
            }catch(e){

            }
        }for(var u,d=new Map,p=n(this.deps.configs.getHeroRecipes()); !(u=p()).done;
        ){
            var c=u.value;
            d.has(c.heroUnitId)||d.set(c.heroUnitId,{
                id:c.heroUnitId,name:c.heroName,level:1,kind:"hero"
            })
        }var f=Array.from(d.values());
        return[].concat(e,f)
    }
    getBossOptions() {
        return this.deps.configs.getBosses().sort((function(e,t){
            return e.bossOrder-t.bossOrder
        })).map((function(e){
            return{
                id:e.id,name:e.name
            }
        }))
    }
    getMapTopology() {
        return this.deps.getMapTopology()
    }
    applyMapTopology(e) {
        this.deps.applyMapTopology(e)
    }
    isCellEnabled(e) {
        return this.deps.isCellEnabled(e)
    }
    setCellEnabled(e,t) {
        this.deps.setCellEnabled(e,t)
    }
    setCellsEnabled(e,t) {
        this.deps.setCellsEnabled(e,t)
    }
    placeUnit(e,t) {
        if(this.deps.configs.getHeroRecipes().some((function(t){
            return t.heroUnitId===e
        })))return this.placeComposedHero(e,t);
        var n=this.getPlayerUnits().find((function(e){
            return i.sameCell(e.cell,t)
        }));
        return n&&this.removeUnitAndHeroGroup(n.uid),this.isCellEnabled(t)||this.setCellEnabled(t,!0),!!this.deps.placeUnit(e,t)
    }
    removeUnitAt(e) {
        var t=this.getPlayerUnits().find((function(t){
            return i.sameCell(t.cell,e)
        }));
        return!!t&&this.removeUnitAndHeroGroup(t.uid)
    }
    placeComposedHero(e,t) {
        for(var r,s,o=this,l=this.deps.configs.getHeroRecipes().filter((function(t){
            return t.heroUnitId===e
        })).sort((function(e,t){
            return Number("top_to_bottom"===e.direction)-Number("top_to_bottom"===t.direction)
        })),a=new Set(this.getEditableCells().map(i.key)),u=this.deps.getPlayerUnits(),d=new Map(u.map((function(e){
            return[i.key(e.cell),e]
        }))),p=d.has(i.key(t)),c=function(){
            for(var e,r=s.value,l="top_to_bottom"===r.direction?{
                x:0,y:1
            }:{
                x:1,y:0
            },c=r.charIds.map((function(e){
                return o.deps.configs.getHeroChar(e).unitId
            })),f=function(){
                var e=t.x-l.x*h,r=t.y-l.y*h,s=c.map((function(t,n){
                    return{
                        x:e+l.x*n,y:r+l.y*n
                    }
                })); if(!s.every((function(e){
                    return a.has(i.key(e))
                })))return 0;
                var f=s.map((function(e){
                    return d.get(i.key(e))
                })).filter((function(e){
                    return!!e
                }));
                if(!p&&f.length>0)return 0;
                for(var v,g=new Set,m=n(f); !(v=m()).done;
                )for(var y,U=v.value,C=n(o.getUnitAndHeroGroupUids(U.uid,u)); !(y=C()).done;
                ){
                    var b=y.value;
                    g.add(b)
                }for(var H,M=n(g); !(H=M()).done;
                ){
                    var k=H.value;
                    o.deps.removeUnit(k)
                }o.setCellsEnabled(s,!0);
                for(var A=[],B=!0,w=0; w<c.length;
                w+=1){
                    var E=o.deps.placeUnit(c[w],s[w]);
                    if(!E){
                        B=!1;
                        break
                    }A.push(E.uid)
                }if(B)return{
                    v:{
                        v:!0
                    }
                };
                for(var I=0,P=A; I<P.length;
                I++){
                    var R=P[I];
                    o.deps.removeUnit(R)
                }
            },h=0;
            h<c.length;
            h+=1)if(0!==(e=f())&&e)return e.v
        },f=n(l);
        !(s=f()).done;
        )if(r=c())return r.v;
        return!1
    }
    removeUnitAndHeroGroup(e) {
        for(var t,r=this.deps.getPlayerUnits(),i=this.getUnitAndHeroGroupUids(e,r),s=!1,o=n(i); !(t=o()).done;
        ){
            var l=t.value;
            s=this.deps.removeUnit(l)||s
        }return s
    }
    getUnitAndHeroGroupUids(e,t) {
        var n=s.compose(t,this.deps.configs.getHeroRecipes()).find((function(t){
            return t.unitUids.includes(e)
        }));
        return n?[].concat(n.unitUids):[e]
    }
    upgradeAllUnits(e) {
        this.deps.upgradeAllUnits(e)
    }
    spawnMonsters(e,t) {
        this.deps.spawnMonsters(e,t)
    }
    spawnBoss(e,t) {
        this.deps.spawnBoss(e,t)
    }
    spawnBossSequence(e,t) {
        this.deps.spawnBossSequence(e,t)
    }
    clearEnemies() {
        this.deps.clearEnemies()
    }
    startNextWave() {
        this.deps.startNextWave()
    }
    grantUnlimitedRice() {
        this.deps.grantUnlimitedRice()
    }
    setPlayerAttackMultiplier(e) {
        this.deps.setPlayerAttackMultiplier(e)
    }
    setMonsterSpeedMultiplier(e) {
        this.deps.setMonsterSpeedMultiplier(e)
    }
    setPlayerCoreInvincible(e) {
        this.deps.setPlayerCoreInvincible(e)
    }
    setPaused(e) {
        this.deps.setPaused(e)
    }
    setRecordingUiHidden(e) {
        this.deps.setRecordingUiHidden(e)
    }
}

const e = CreatorBattleBridge;
