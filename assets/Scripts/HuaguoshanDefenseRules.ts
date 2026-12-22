// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseRules.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createClass } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';
import { HUAGUOSHAN_DEFENSE_CHAPTER_ID, HUAGUOSHAN_MONSTER_LABEL_PREFIX } from './BattleModeConstants';

const t = extendsHelper;
const a = createClass;
const n = cclegacy;
const r = BattleGridRules;
const o = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const s = HUAGUOSHAN_MONSTER_LABEL_PREFIX;

var l = 16250;
var i = 15e4;

function u(e){return""+s+e.trim()}

export class HuaguoshanDefenseRules {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.configs=e
    }
    createMap() {
        var e,a,n,r,o=this,s=this.config.map;
        return t({

        },s,{
            playerCoreCell:t({

            },s.playerCoreCell),playerCoreCells:null==(e=s.playerCoreCells)?void 0:e.map((function(e){
                return t({

                },e)
            })),enemyCoreCell:t({

            },s.enemyCoreCell),playerSpawnCells:s.playerSpawnCells.map((function(e){
                return t({

                },e)
            })),enemySpawnCells:s.enemySpawnCells.map((function(e){
                return t({

                },e)
            })),blockedCells:s.blockedCells.map((function(e){
                return t({

                },e)
            })),guaranteedRoute:null==(a=s.guaranteedRoute)?void 0:a.map((function(e){
                return t({

                },e)
            })),startingEmptyCells:null==(n=s.startingEmptyCells)?void 0:n.map((function(e){
                return t({

                },e)
            })),enemyRoutePaths:null==(r=s.enemyRoutePaths)?void 0:r.map((function(e){
                return o.cloneRoute(e)
            }))
        })
    }
    createWaveGroup(e) {
        for(var t=Math.max(1e3,Math.floor(this.config.wave.generatedWaveCount)),a=[],n=1; n<=t;
        n+=1)a.push(this.createWaveEvent(n));
        return{
            id:this.config.id+"_"+e.seed,name:"花果山无尽擂台",events:a
        }
    }
    createWaveEvent(e) {
        return this.isBossWave(e)?this.createBossWave(e):this.createMonsterWave(e)
    }
    isBossWave(e) {
        return this.getWaveIndexWithinAct(e)===this.getWavesPerAct()-1
    }
    getActNumberForWave(e) {
        return this.getActIndexForWave(e)+1
    }
    getWaveNumberWithinAct(e) {
        return this.getWaveIndexWithinAct(e)+1
    }
    getBossNameForWave(e) {
        var t,a;
        if(!this.isBossWave(e)||0===this.config.bosses.length)return null;
        var n=this.getBossEntry(e);
        return null!=(t=null==(a=this.configs.getBoss(n.bossId))?void 0:a.name)?t:null
    }
    getRouteForSpawn(e,t) {
        var a,n;
        return null!=(a=null==(n=e.enemyRoutePaths)?void 0:n.find((function(e){
            return r.sameCell(e.spawnCell,t)
        })))?a:null
    }
    calculateBaseReward(e) {
        var t=this.config.reward,a=t.participationGold+Math.max(0,Math.floor(e))*t.goldPerClearedWave;
        return Math.max(0,Math.min(t.baseGoldCap,Math.floor(a)))
    }
    createMonsterWave(e) {
        var t,a,n=this,r=this.config.wave,o=this.getActForWave(e),s=Math.min(this.getWaveIndexWithinAct(e),Math.max(0,o.troopLabels.length-1)),l=null!=(t=null!=(a=o.troopLabels[s])?a:o.troopLabels[0])?t:"怪",i=this.getWaveTotalCount(e),u=Math.max(1,this.config.map.enemySpawnCells.length),c=this.createNormalStats(e,l),h=Array.from({
            length:u
        },(function(t,a){
            return n.getLaneIndexForSpawn(e,a,u)
        }));
        return{
            time:(e-1)*r.waveMaxDelaySeconds,monsterId:"monster_wolf_01",count:i,intervalMs:r.spawnIntervalMs,spawnGroup:"player_side",clearDelaySeconds:r.waveClearDelaySeconds,maxDelaySeconds:r.waveMaxDelaySeconds,spawnCellIndexCycle:h,stats:c,notes:"花果山第"+this.getActNumberForWave(e)+"幕「"+o.name+"」第"+this.getWaveNumberWithinAct(e)+"波："+l+"，双路共"+i+"只"
        }
    }
    createBossWave(e) {
        var t,a,n=this.config.wave,r=this.getActForWave(e),o=this.getBossEntry(e),s=this.configs.getBoss(o.bossId),l=this.getActNumberForWave(e),i=(l-1)%Math.max(1,this.config.map.enemySpawnCells.length),u={
            hp:this.getBossHp(e,o),coreDamage:this.config.playerCoreHp,moveSpeedPercent:Math.max(1,Math.floor(null!=(t=null==s?void 0:s.moveSpeedPercent)?t:45)),riceReward:200,label:"boss"
        };
        return{
            time:(e-1)*n.waveMaxDelaySeconds,monsterId:"monster_boss_001",count:1,intervalMs:n.spawnIntervalMs,spawnGroup:"player_side",spawnCellIndexes:[i],bossId:o.bossId,coreDefeatOnReach:!0,clearDelaySeconds:n.waveClearDelaySeconds,maxDelaySeconds:n.waveMaxDelaySeconds,stats:u,notes:"花果山第"+l+"幕「"+r.name+"」Boss："+(null!=(a=null==s?void 0:s.name)?a:o.bossId)+"，单独登场"
        }
    }
    createNormalStats(e,t) {
        return{
            hp:this.getNormalHp(e),coreDamage:1,moveSpeedPercent:Math.max(1,Math.floor(this.config.wave.normalMoveSpeedPercent)),riceReward:1,label:u(t)
        }
    }
    getBossEntry(e) {
        var t=this.config.bosses;
        if(0===t.length)throw new Error("Huaguoshan defense requires at least one boss entry");
        return t[this.getRawActIndexForWave(e)%t.length]
    }
    getNormalHp(e) {
        var t=Math.max(1,Math.floor(e)),a=Math.max(1,1*this.config.wave.baseNormalHp);
        return t<=5?Math.max(1,Math.floor(this.lerp(a,406.25,(t-1)/Math.max(1,4)))):Math.max(1,Math.floor(this.getBossBaseHp(t)/40))
    }
    getBossHp(e,t) {
        var a=Math.max(.1,Math.max(.1,t.hpMultiplierByLeader)/3);
        return Math.max(1,Math.floor(5*this.getNormalHp(e)*a))
    }
    getBossBaseHp(e) {
        var t=Math.max(1,Math.floor(e));
        if(t<=5)return l;
        if(t<=20)return Math.floor(this.lerp(l,i,(t-5)/15));
        var a=this.getWavesPerAct(),n=(Math.min(t,60)-20)/a,r=i*Math.pow(1.38,n);
        if(t<=60)return Math.floor(r);
        var o=(t-60)/a;
        return Math.floor(r*Math.pow(1.04,o))
    }
    lerp(e,t,a) {
        return e+(t-e)*Math.max(0,Math.min(1,a))
    }
    getWaveTotalCount(e) {
        var t,a=this.config.wave,n=a.totalCountGrowthPerWave,r="number"==typeof n?n*(Math.max(1,Math.floor(e))-1):(null!=(t=a.totalCountGrowthPerAct)?t:0)*this.getActIndexForWave(e),o=a.baseTotalCount+r;
        return Math.max(1,Math.min(a.maxTotalCount,Math.floor(o)))
    }
    getActForWave(e) {
        var t=this.config.acts;
        if(0===t.length)throw new Error("Huaguoshan defense requires at least one act");
        return t[this.getActIndexForWave(e)]
    }
    getActIndexForWave(e) {
        var t=this.getRawActIndexForWave(e);
        return Math.min(Math.max(0,t),Math.max(0,this.config.acts.length-1))
    }
    getRawActIndexForWave(e) {
        return Math.max(0,Math.floor((Math.max(1,Math.floor(e))-1)/this.getWavesPerAct()))
    }
    getWaveIndexWithinAct(e) {
        return(Math.max(1,Math.floor(e))-1)%this.getWavesPerAct()
    }
    getWavesPerAct() {
        return Math.max(1,Math.floor(this.config.wave.wavesPerAct))
    }
    getLaneIndexForSpawn(e,t,a) {
        return(Math.max(0,Math.floor(t))+Math.max(0,Math.floor(e)-1))%Math.max(1,a)
    }
    cloneRoute(e) {
        return{
            spawnCell:t({

            },e.spawnCell),targetCell:t({

            },e.targetCell),cells:e.cells.map((function(e){
                return t({

                },e)
            }))
        }
    }
    get config() {
        return this.configs.getHuaguoshanDefense()
    }
}

const e = HuaguoshanDefenseRules;

export const createHuaguoshanMonsterLabel = u;

export function isHuaguoshanDefenseRunConfig(e){return(null==e?void 0:e.chapterId)===o}
