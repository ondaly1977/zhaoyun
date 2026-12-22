// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDynamicWaveFactory.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { getBattleCycleHpMultiplier, getBattleCycleMoveSpeedMultiplier } from './BattleCycleScaling';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';

const t = extendsHelper;
const a = createForOfIteratorHelperLoose;
const r = cclegacy;
const n = getBattleCycleHpMultiplier;
const i = getBattleCycleMoveSpeedMultiplier;
const s = BATTLE_TEST_CHAPTER_ID;

var o = "monster_wolf_01";
var l = "monster_boss_001";
var u = "monster_jump_00";
var p = 120;
var c = new Set([15,17]);
var h = 1.15;
var m = {2:1.72,3:1.72,4:1.45,5:1.5};
var v = {13:.84,17:.76,21:.88,25:.86,29:.84,30:.86,37:.9,39:.93,42:.93,43:.92,44:.92,47:.9,48:.9,50:.88,51:.9,53:.92,54:.92,55:.92,57:.92,58:.93,61:.9,65:.92};
var M = {2:1.4,3:1.3,4:1.2};
var f = 1800;
var d = 1;
var C = 1;
var g = 3;
var x = 10;
var b = [{kind:"resource",tier:"normal",baseCount:8,pressure:.35,intervalMs:f},{kind:"resource",tier:"normal",baseCount:12,pressure:.5,intervalMs:f},{kind:"first_check",tier:"leader",baseCount:12,pressure:1.15,mix:["normal","normal","normal","normal","normal","normal","normal","normal","captain","captain","leader","xiao"],intervalMs:f},{kind:"climax",tier:"leader",baseCount:18,pressure:1.45,mix:["normal","normal","normal","normal","normal","normal","normal","normal","normal","normal","normal","normal","captain","captain","captain","leader","xiao","xiao"],intervalMs:f}];
var y = {6:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:10,pressure:.5},{tier:"captain",baseCount:2,pressure:.85},{tier:"normal",baseCount:26,pressure:1.05},{tier:"captain",baseCount:6,pressure:1.25},{tier:"leader",baseCount:4,pressure:1.65}],8:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:2,pressure:.85},{tier:"normal",baseCount:28,pressure:1.05},{tier:"captain",baseCount:6,pressure:1.25},{tier:"leader",baseCount:1,pressure:1.45},{tier:"captain",baseCount:8,pressure:1.7},{tier:"leader",baseCount:3,pressure:2.1}],10:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:2,pressure:.85},{tier:"normal",baseCount:30,pressure:1.05},{tier:"captain",baseCount:7,pressure:1.25},{tier:"captain",baseCount:10,pressure:1.55},{tier:"leader",baseCount:2,pressure:1.65},{tier:"normal",baseCount:42,pressure:1.85},{tier:"captain",baseCount:12,pressure:2.1},{tier:"leader",baseCount:4,pressure:2.55}],12:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:3,pressure:.85},{tier:"normal",baseCount:32,pressure:1.05},{tier:"captain",baseCount:8,pressure:1.25},{tier:"captain",baseCount:11,pressure:1.6},{tier:"leader",baseCount:2,pressure:1.7},{tier:"normal",baseCount:46,pressure:1.95},{tier:"captain",baseCount:14,pressure:2.2},{tier:"leader",baseCount:4,pressure:2.55},{tier:"captain",baseCount:18,pressure:2.9},{tier:"leader",baseCount:6,pressure:3.35}],15:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:3,pressure:.85},{tier:"normal",baseCount:34,pressure:1.05},{tier:"captain",baseCount:9,pressure:1.25},{tier:"captain",baseCount:14,pressure:1.75},{tier:"leader",baseCount:2,pressure:1.7},{tier:"normal",baseCount:52,pressure:1.95},{tier:"captain",baseCount:16,pressure:2.2},{tier:"leader",baseCount:5,pressure:2.55},{tier:"normal",baseCount:70,pressure:2.85},{tier:"leader",baseCount:7,pressure:3.2},{tier:"captain",baseCount:24,pressure:3.6},{tier:"normal",baseCount:90,pressure:4.05},{tier:"leader",baseCount:10,pressure:4.7}],18:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:5,pressure:1.28},{tier:"captain",baseCount:6,pressure:1.46},{tier:"normal",baseCount:47,pressure:1.66},{tier:"captain",baseCount:10,pressure:2},{tier:"leader",baseCount:4,pressure:2.68},{tier:"captain",baseCount:12,pressure:2.22},{tier:"normal",baseCount:65,pressure:2.32},{tier:"captain",baseCount:13,pressure:2.59},{tier:"captain",baseCount:15,pressure:2.78},{tier:"leader",baseCount:6,pressure:3.42},{tier:"leader",baseCount:6,pressure:3.56},{tier:"captain",baseCount:18,pressure:3.35},{tier:"normal",baseCount:91,pressure:3.31},{tier:"leader",baseCount:7,pressure:4},{tier:"leader",baseCount:7,pressure:4.15},{tier:"leader",baseCount:14,pressure:5.2}],20:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:5,pressure:1.24},{tier:"captain",baseCount:6,pressure:1.41},{tier:"normal",baseCount:45,pressure:1.59},{tier:"captain",baseCount:11,pressure:2.05},{tier:"leader",baseCount:4,pressure:2.59},{tier:"captain",baseCount:11,pressure:2.08},{tier:"normal",baseCount:61,pressure:2.18},{tier:"captain",baseCount:13,pressure:2.42},{tier:"captain",baseCount:15,pressure:2.58},{tier:"leader",baseCount:6,pressure:3.25},{tier:"normal",baseCount:77,pressure:2.77},{tier:"captain",baseCount:18,pressure:3.09},{tier:"leader",baseCount:7,pressure:3.64},{tier:"leader",baseCount:7,pressure:3.77},{tier:"normal",baseCount:93,pressure:3.36},{tier:"leader",baseCount:8,pressure:4.04},{tier:"captain",baseCount:24,pressure:4.1},{tier:"leader",baseCount:16,pressure:5.2}],30:[{tier:"normal",baseCount:6,pressure:.35},{tier:"normal",baseCount:12,pressure:.5},{tier:"captain",baseCount:5,pressure:1.12},{tier:"captain",baseCount:6,pressure:1.23},{tier:"normal",baseCount:40,pressure:1.39},{tier:"captain",baseCount:14,pressure:2.35},{tier:"leader",baseCount:4,pressure:2.32},{tier:"captain",baseCount:12,pressure:1.67},{tier:"normal",baseCount:50,pressure:1.77},{tier:"captain",baseCount:13,pressure:1.89},{tier:"captain",baseCount:14,pressure:2},{tier:"leader",baseCount:6,pressure:2.75},{tier:"normal",baseCount:61,pressure:2.16},{tier:"captain",baseCount:18,pressure:2.33},{tier:"captain",baseCount:19,pressure:2.44},{tier:"captain",baseCount:20,pressure:2.55},{tier:"leader",baseCount:7,pressure:3.18},{tier:"captain",baseCount:23,pressure:2.78},{tier:"normal",baseCount:76,pressure:2.74},{tier:"captain",baseCount:25,pressure:3},{tier:"captain",baseCount:27,pressure:3.11},{tier:"leader",baseCount:9,pressure:3.61},{tier:"captain",baseCount:29,pressure:3.33},{tier:"captain",baseCount:30,pressure:3.44},{tier:"normal",baseCount:92,pressure:3.32},{tier:"captain",baseCount:32,pressure:3.66},{tier:"leader",baseCount:8,pressure:3.85},{tier:"leader",baseCount:8,pressure:3.95},{tier:"normal",baseCount:82,pressure:3.35},{tier:"leader",baseCount:24,pressure:6.2}]};

export class BattleDynamicWaveFactory {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.configs=e
    }
    createBossSurvivalMinionWaveEvent(e,t,a,r) {
        var n,i,s,l=Math.max(0,Math.min(p,Math.floor(r)));
        if(l<=0)return null;
        var u=Math.max(1,null!=(n=e.difficulty)?n:1),c=Math.max(0,e.waveCount-1),h=this.collectWaveHpReferences(t),m=this.createSeededRandom(Math.max(1,Math.floor(e.seed))+9173*u+389*Math.max(1,Math.floor(a))),v=this.createBossSurvivalMinionSpawnSequence(e,u,c,l,a,h,m),M=v[0];
        if(!M)return null;
        var f=this.summarizeSpawnSequence(v,["怪","精","妖"]);
        return{
            time:0,monsterId:null!=(i=M.monsterId)?i:o,count:v.length,intervalMs:300,spawnGroup:"player_side",isFinalWave:!0,bossSustainSpawn:!0,spawnSequence:v,stats:null!=(s=M.stats)?s:this.createWaveStats(e,u,c,e.waveCount,1,"normal"),notes:"Boss 存活补怪第 "+a+" 波："+f+" x"+v.length
        }
    }
    createWaveGroup(e) {
        for(var t,a,r=[],n=this.createWavePattern(e),i=0; i<e.waveCount;
        i+=1){
            var o,l=this.createWaveEvent(e,i,n[i]);
            r.push(this.applyFinalWaveHpFloor(l,null!=(o=r[r.length-1])?o:null))
        }return e.chapterId===s&&r.length>0&&(r[0]=this.createTestBossControlPreviewWaveEvent(e,n[0])),{
            id:e.chapterId+"_difficulty_"+(null!=(t=e.difficulty)?t:1),name:"八十一难 第 "+(null!=(a=e.difficulty)?a:1)+" 难",events:r
        }
    }
    createTestBossControlPreviewWaveEvent(e,t) {
        var a,r,n=Math.max(1,null!=(a=e.difficulty)?a:1),i=this.createWaveStats(e,n,0,e.waveCount,null!=(r=null==t?void 0:t.pressure)?r:1,"boss");
        return i.hp=Math.max(3e5,i.hp),i.riceReward=0,{
            time:0,monsterId:l,count:1,intervalMs:f,spawnGroup:"player_side",clearDelaySeconds:8,maxDelaySeconds:8,stats:i,notes:"技能测试关：Boss 控制遮罩预览"
        }
    }
    createWaveEvent(e,a,r) {
        var n,i,s=Math.max(1,null!=(n=e.difficulty)?n:1),p=a===e.waveCount-1;
        if(!p&&this.isFinalTrialBossGauntletWave(e,a))return this.createFinalTrialGauntletBossWaveEvent(e,a,r,s);
        if(p&&this.isBossTrial(e))return this.createBossWaveEvent(e,a,r,s);
        if(p)return this.createFinalComboWaveEvent(e,a,r,s);
        if(r.mix&&r.mix.length>0)return this.createMixedWaveEvent(e,a,r,s);
        var c=r.tier,h=this.getTierValues(c),m=this.shouldUseJumpMonster(e,a,c),v=this.calculateMonsterCount(r),M=this.calculateMonsterHp(e,s,a,e.waveCount,r.pressure,h.hpMultiplier,c),f=m?Math.max(1,Math.floor(1*M)):M,d=this.calculateMoveSpeedPercent(s,a+1,e.waveCount),C=this.applyCycleMoveSpeedPercent(Math.max(1,Math.floor(d*h.moveSpeedPercent/100)),e),g=m?"魈":h.label;
        return t({
            time:a*this.configs.getDynamicWaves().waveIntervalSeconds,monsterId:m?u:"boss"===c?l:o,count:v,intervalMs:null!=(i=r.intervalMs)?i:h.spawnIntervalMs,spawnGroup:"player_side",isFinalWave:p
        },this.createWavePacing(a,e.waveCount),{
            stats:{
                hp:f,coreDamage:1,moveSpeedPercent:C,label:g
            },notes:"第 "+s+" 难 "+(a+1)+"/"+e.waveCount+"："+g+" x"+v
        })
    }
    applyFinalWaveHpFloor(e,a) {
        var r,n=this;
        if(!e.isFinalWave||!a)return e;
        var i=this.collectWaveHpReferences(a);
        if(0===i.size)return e;
        var s=this.applyFinalWaveHpFloorToStats(e.stats,i),o=null==(r=e.spawnSequence)?void 0:r.map((function(e){
            return e.stats?t({

            },e,{
                stats:n.applyFinalWaveHpFloorToStats(e.stats,i)
            }):e
        }));
        return t({

        },e,{
            stats:s
        },o?{
            spawnSequence:o
        }:{

        })
    }
    collectWaveHpReferences(e) {
        for(var a,r,n=new Map,i=Math.max(1,Math.floor(e.count),null!=(a=null==(r=e.spawnSequence)?void 0:r.length)?a:0),s=0; s<i;
        s+=1){
            var o,l=null==(o=e.spawnSequence)||null==(o=o[s])?void 0:o.stats,u=l?t({

            },e.stats,l):e.stats;
            this.addWaveHpReference(n,u)
        }return n
    }
    addWaveHpReference(e,t) {
        var a;
        if(Number.isFinite(t.hp)&&!(t.hp<=0)){
            var r=this.normalizeFinalWaveHpLabel(t.label),n=Math.max(1,Math.floor(t.hp));
            e.set(r,Math.max(null!=(a=e.get(r))?a:0,n))
        }
    }
    applyFinalWaveHpFloorToStats(e,a) {
        var r=this.getFinalWaveHpFloor(e.label,a);
        return!r||e.hp>=r?e:t({

        },e,{
            hp:r
        })
    }
    getFinalWaveHpFloor(e,t) {
        var a=this.normalizeFinalWaveHpLabel(e),r=t.get(a);
        if(r&&r>0)return Math.ceil(r*h);
        if("boss"===a){
            var n=Math.max.apply(Math,[0].concat(t.values()));
            return n>0?Math.ceil(n*h):null
        }var i=t.get("怪");
        return!i||i<=0?null:"精"===a?Math.ceil(i*this.getTierValues("captain").hpMultiplier*h):"妖"===a?Math.ceil(i*this.getTierValues("leader").hpMultiplier*h):null
    }
    normalizeFinalWaveHpLabel(e) {
        return"魈"===e?"怪":null!=e?e:"怪"
    }
    createMixedWaveEvent(e,a,r,n) {
        var i,s,l,u=this.calculateMonsterCount(r),p=this.createMixedWaveSpawnSequence(e,a,r,n,u),c=p[0],h=null!=(i=null==c?void 0:c.stats)?i:this.createWaveStats(e,n,a,e.waveCount,r.pressure,r.tier),m=this.summarizeSpawnSequence(p,["怪","魈","精","妖"]);
        return t({
            time:a*this.configs.getDynamicWaves().waveIntervalSeconds,monsterId:null!=(s=null==c?void 0:c.monsterId)?s:o,count:u,intervalMs:null!=(l=r.intervalMs)?l:this.configs.getDynamicWaves().tiers.normal.spawnIntervalMs,spawnGroup:"player_side",isFinalWave:!1
        },this.createWavePacing(a,e.waveCount),{
            spawnSequence:p,stats:h,notes:"第 "+n+" 难 "+(a+1)+"/"+e.waveCount+"："+m+" x"+u
        })
    }
    shouldUseJumpMonster(e,t,a) {
        var r,n;
        return!("normal"!==a||t<5)&&(t+Math.max(1,null!=(r=null!=(n=e.trialOrder)?n:e.difficulty)?r:1))%4==0
    }
    calculateMonsterCount(e) {
        return Math.max(1,Math.min(p,Math.floor(e.baseCount)))
    }
    calculateMonsterHp(e,t,a,r,n,i,s) {
        var o=this.getDifficultyFactor(t),l=this.getWaveProgress(a+1,r),u=this.calculateNormalEquivalentMonsterHp(o,l,n,a,r),p=this.calculatePostResourceNormalHpFloor(o,a,r),c=this.getTrialHpMultiplier(t),h=this.getTargetedTrialHpMultiplier(t),m=this.getRemoteBaseHpMultiplier(e),v=this.getDynamicAssistHpMultiplier(e),M=this.getEarlyTrialHpMultiplier(t,a,r),f=this.getEarlyWaveHpMultiplier(a),d=Math.max(12,Math.floor(Math.max(u,p)*i*c*h*m*v*M*f));
        return this.applyCycleHpMultiplier(d,e,"boss"===s)
    }
    calculateNormalEquivalentMonsterHp(e,t,a,r,n) {
        var i=1+1.15*e,s=.16+.68*Math.pow(e,.9),o=1+Math.max(0,a-1)*s,l=1+t*(.17+.34*e),u=this.getHpStageMultiplier(r,n,t,e);
        return Math.max(12,12*i*l*o*u)
    }
    calculatePostResourceNormalHpFloor(e,t,a) {
        if(t<3)return 12;
        var r=this.getWaveProgress(3,a);
        return this.calculateNormalEquivalentMonsterHp(e,r,2,2,a)*this.getPostResourceHpFloorMultiplier(t,a,e)
    }
    getPostResourceHpFloorMultiplier(e,t,a) {
        var r=this.getEarlyPostResourceFloorProgress(t,a);
        if(3===e)return this.lerp(1.35,5.9+1.2*a,r);
        if(4===e)return this.lerp(2.15,9.6+2.7*a,r);
        var n=11.5+3.2*a+(e>=t-1?1:Math.max(0,Math.min(1,(e-5)/Math.max(1,t-6))))*(10.5+6*a);
        return this.lerp(3.4,n,r)
    }
    getEarlyPostResourceFloorProgress(e,t) {
        return e<6?1:Math.max(0,Math.min(1,t/.2))
    }
    calculateMoveSpeedPercent(e,t,a) {
        var r=e-1,n=this.getWaveProgress(t,a);
        return Math.min(150,100+2*Math.floor(r/6)+Math.floor(10*n))
    }
    applyCycleHpMultiplier(e,t,a) {
        return Math.max(1,Math.floor(e*n(t,a)))
    }
    applyCycleMoveSpeedPercent(e,t) {
        return Math.max(1,Math.floor(e*i(t)))
    }
    getWaveProgress(e,t) {
        return t<=1?0:Math.max(0,Math.min(1,(e-1)/(t-1)))
    }
    getHpStageMultiplier(e,t,a,r) {
        return e<3?1+.02*e:e<5?1.38+.12*r+.11*(e-3):e>=t-1?1.14+.1*r:a<.45?1.14+.16*a+.07*r:a<.7?1.23+.22*a+.09*r:1.3+.22*a+.1*r
    }
    getTrialHpMultiplier(e) {
        var t=Math.max(1,Math.floor(e)),a=t<=5?this.getWaveProgress(t,5):Math.pow(Math.max(0,Math.min(1,(t-5)/75)),1.05);
        return(t<=5?this.lerp(1,1.3,a):this.lerp(1.3,1.7,a))*this.getWaveCountTransitionHpMultiplier(t)*1*this.getPostSixTrialHpBoostMultiplier(t)
    }
    getTargetedTrialHpMultiplier(e) {
        var t;
        return null!=(t=v[Math.max(1,Math.floor(e))])?t:1
    }
    getDynamicAssistHpMultiplier(e) {
        var t=e.dynamicAssist;
        return null!=t&&t.enabled?Math.max(.75,Math.min(1,Number(t.hpMultiplier)||1)):1
    }
    getRemoteBaseHpMultiplier(e) {
        var t,a,r=e.remoteControl;
        return!r||Math.max(1,Math.floor(null!=(t=null!=(a=e.trialOrder)?a:e.difficulty)?t:1))<=1?1:Math.max(.5,Math.min(1.5,Number(r.hpMultiplier)||1))
    }
    getPostSixTrialHpBoostMultiplier(e) {
        return e>=6&&e<=75?1.1:e>=76&&e<=80?1.05:1
    }
    getWaveCountTransitionHpMultiplier(e) {
        return e>=6&&e<=10?this.lerp(1.04,.98,(e-6)/4):e>=11&&e<=12?this.lerp(.86,.88,e-11):e>=66&&e<=75?.85:e>=76&&e<=79?.9:1
    }
    getEarlyTrialHpMultiplier(e,t,a) {
        var r=Math.max(1,Math.floor(e)),n=m[r];
        if(!n||t<2)return 1;
        var i=this.getWaveProgress(t+1,a),s=this.lerp(.58,1.12,i);
        return this.lerp(1,n,s)
    }
    getEarlyWaveHpMultiplier(e) {
        var t;
        return null!=(t=M[e])?t:1
    }
    getTierValues(e) {
        var t=this.configs.getDynamicWaves().tiers;
        return"boss"===e?{
            label:"boss",hpMultiplier:15,moveSpeedPercent:45,spawnIntervalMs:f
        }:t[e]
    }
    createFinalComboWaveEvent(e,a,r,n) {
        var i,s,l=this.calculateMonsterCount(r),u=this.createFinalComboSpawnSequence(e,a,r,n,l),p=u[0],c=null!=(i=null==p?void 0:p.stats)?i:this.createWaveStats(e,n,a,e.waveCount,r.pressure,"leader"),h=this.summarizeSpawnSequence(u);
        return t({
            time:a*this.configs.getDynamicWaves().waveIntervalSeconds,monsterId:null!=(s=null==p?void 0:p.monsterId)?s:o,count:l,intervalMs:this.configs.getDynamicWaves().tiers.captain.spawnIntervalMs,spawnGroup:"player_side",isFinalWave:!0
        },this.createWavePacing(a,e.waveCount),{
            spawnSequence:u,stats:c,notes:"第 "+n+" 难 "+(a+1)+"/"+e.waveCount+"："+h+" x"+l
        })
    }
    createBossWaveEvent(e,a,r,n) {
        var i=this.createWaveStats(e,n,a,e.waveCount,r.pressure,"boss");
        this.isFinalTrial(e)&&(i.hp=Math.max(1,Math.floor(1.1*i.hp)));
        var s=this.configs.getBossByTrialOrder(e.trialOrder);
        s&&(i.riceReward=s.riceReward);
        var o=this.calculateBossWaveMinionCount(e,r,this.isFinalTrial(e)?8:0),u=this.createBossWaveSpawnSequence(e,a,r,n,i,o),p=this.summarizeSpawnSequence(u,["boss","怪","精","妖","魈"]);
        return t({
            time:a*this.configs.getDynamicWaves().waveIntervalSeconds,monsterId:l,count:u.length,intervalMs:this.getTierValues("boss").spawnIntervalMs,spawnGroup:"player_side",isFinalWave:!0
        },this.createWavePacing(a,e.waveCount),{
            spawnSequence:u,stats:i,notes:"第 "+n+" 难 "+(a+1)+"/"+e.waveCount+"："+p+" x"+u.length
        })
    }
    createFinalTrialGauntletBossWaveEvent(e,a,r,n) {
        var i,s,o=this.createWaveStats(e,n,a,e.waveCount,.74*r.pressure,"boss");
        o.hp=Math.max(1,Math.floor(.58*o.hp)),o.riceReward=Math.max(0,Math.floor(.45*(null!=(i=null==(s=this.configs.getBossByTrialOrder(e.trialOrder))?void 0:s.riceReward)?i:0)));
        var u=this.calculateBossWaveMinionCount(e,r,Math.floor(4)),p=this.createBossWaveSpawnSequence(e,a,r,n,o,u),c=this.summarizeSpawnSequence(p,["boss","怪","精","妖","魈"]);
        return t({
            time:a*this.configs.getDynamicWaves().waveIntervalSeconds,monsterId:l,count:p.length,intervalMs:this.getTierValues("boss").spawnIntervalMs,spawnGroup:"player_side",isFinalWave:!1
        },this.createWavePacing(a,e.waveCount),{
            spawnSequence:p,stats:o,notes:"第 "+n+" 难 Boss 连战 "+(a+1)+"/"+e.waveCount+"："+c+" x"+p.length
        })
    }
    calculateBossWaveMinionCount(e,t,a) {
        void 0===a&&(a=0);
        var r=this.shouldUsePatternBossMinions(e,t)?0:5;
        return Math.max(0,Math.min(119,this.calculateMonsterCount(t)+r+a))
    }
    createBossWaveSpawnSequence(e,t,a,r,n,i) {
        for(var s=this,o=this.createSeededRandom(e.seed+131*r+29*t),u=this.shouldUsePatternBossMinions(e,a)?this.createFinalComboSpawnSequence(e,t,a,r,i):this.createBalancedBossWaveMinionKeys(e,t,i,o).map((function(n){
            return s.createMixedWaveSpawnOverride(e,n,r,t,e.waveCount,a.pressure)
        })),p=u.length-1; p>0;
        p-=1){
            var c=Math.floor(o()*(p+1)),h=[u[c],u[p]];
            u[p]=h[0],u[c]=h[1]
        }var m={
            monsterId:l,stats:n
        },v=Math.max(0,Math.min(u.length,Math.ceil(.6666666666666666*u.length)));
        return[].concat(u.slice(0,v),[m],u.slice(v))
    }
    shouldUsePatternBossMinions(e,t) {
        var a,r;
        return 1===Math.max(1,Math.floor(null!=(a=null!=(r=e.trialOrder)?r:e.difficulty)?a:1))&&!!t.mix&&t.mix.length>0
    }
    createBalancedBossWaveMinionKeys(e,t,a,r) {
        for(var n=this.getWaveProgress(t+1,Math.max(1,e.waveCount)),i=[{
            key:"normal",weight:5
        },{
            key:"xiao",weight:2.2
        },{
            key:"captain",weight:3.1+n
        },{
            key:"leader",weight:.8+1.2*n
        }],s=[],o=0; o<a;
        o+=1)s.push(this.pickWeighted(i,r));
        if(s.length>i.length)for(var l=i.length,u=s.length-1; u>l;
        u-=1){
            var p=l+Math.floor(r()*(u-l+1)),c=[s[p],s[u]];
            s[u]=c[0],s[p]=c[1]
        }return s
    }
    createFinalComboSpawnSequence(e,t,a,r,n) {
        for(var i=this,s=a.mix&&a.mix.length>0?a.mix:["normal","captain","leader","xiao","captain","normal","leader"],o=this.createSeededRandom(e.seed+101*r+17*t),l=[].concat(s); l.length<n;
        )l.push(s[Math.floor(o()*s.length)]);
        for(var u=l.length-1; u>0;
        u-=1){
            var p=Math.floor(o()*(u+1)),c=[l[p],l[u]];
            l[u]=c[0],l[p]=c[1]
        }return l.slice(0,n).map((function(n){
            return i.createMixedWaveSpawnOverride(e,n,r,t,e.waveCount,a.pressure)
        }))
    }
    createMixedWaveSpawnSequence(e,t,a,r,n) {
        for(var i=this,s=a.mix&&a.mix.length>0?a.mix:["normal"],o=this.createSeededRandom(e.seed+97*r+43*t),l=Math.floor(o()*s.length),u=[],p=0; p<n;
        p+=1)u.push(s[(p+l)%s.length]);
        for(var c=u.length-1; c>0;
        c-=1){
            var h=Math.floor(o()*(c+1)),m=[u[h],u[c]];
            u[c]=m[0],u[h]=m[1]
        }return u.map((function(n){
            return i.createMixedWaveSpawnOverride(e,n,r,t,e.waveCount,a.pressure)
        }))
    }
    createMixedWaveSpawnOverride(e,a,r,n,i,s) {
        return"xiao"===a?{
            monsterId:u,stats:t({

            },this.createWaveStats(e,r,n,i,s,"normal","魈",1),{
                riceReward:void 0
            })
        }:{
            monsterId:o,stats:t({

            },this.createWaveStats(e,r,n,i,s,a),{
                riceReward:void 0
            })
        }
    }
    createBossSurvivalMinionSpawnSequence(e,a,r,n,i,s,o) {
        var l=this,u=[],p=Math.max(0,Math.floor(.25*n)),c=Math.max(0,Math.floor(n*(1-.7-.25)));
        n>0&&i%3==0&&(c=Math.max(1,c)),c=Math.min(n,c);
        for(var h=Math.min(n-c,p),m=Math.max(0,n-c-h),v=0; v<m;
        v+=1)u.push("normal");
        for(var M=0; M<h;
        M+=1)u.push("captain");
        for(var f=0; f<c;
        f+=1)u.push("leader");
        for(var d=u.length-1; d>0;
        d-=1){
            var C=Math.floor(o()*(d+1)),g=[u[C],u[d]];
            u[d]=g[0],u[C]=g[1]
        }return u.map((function(n){
            var i=l.createMixedWaveSpawnOverride(e,n,a,r,e.waveCount,1);
            return t({

            },i,{
                stats:i.stats?l.applyBossSurvivalReferenceHp(i.stats,n,s):i.stats
            })
        }))
    }
    applyBossSurvivalReferenceHp(e,a,r) {
        var n=this.getBossSurvivalReferenceHp(a,r);
        return n?t({

        },e,{
            hp:n
        }):e
    }
    getBossSurvivalReferenceHp(e,t) {
        var a,r,n,i=this.getBossSurvivalNormalReferenceHp(t);
        return i?"captain"===e?Math.max(1,Math.floor(null!=(r=t.get("精"))?r:i*this.getTierValues("captain").hpMultiplier)):"leader"===e?Math.max(1,Math.floor(null!=(n=t.get("妖"))?n:i*this.getTierValues("leader").hpMultiplier)):Math.max(1,Math.floor(null!=(a=t.get("怪"))?a:i)):null
    }
    getBossSurvivalNormalReferenceHp(e) {
        var t=e.get("怪");
        if(t&&t>0)return t;
        var a=e.get("精");
        if(a&&a>0)return Math.max(1,Math.floor(a/this.getTierValues("captain").hpMultiplier));
        var r=e.get("妖");
        return r&&r>0?Math.max(1,Math.floor(r/this.getTierValues("leader").hpMultiplier)):null
    }
    createWaveStats(e,t,a,r,n,i,s,o) {
        void 0===o&&(o=1);
        var l=this.getTierValues(i),u=this.calculateMonsterHp(e,t,a,r,n,l.hpMultiplier,i),p=this.calculateMoveSpeedPercent(t,a+1,r),c=this.applyCycleMoveSpeedPercent(Math.max(1,Math.floor(p*l.moveSpeedPercent/100)),e);
        return{
            hp:Math.max(1,Math.floor(u*o)),coreDamage:1,moveSpeedPercent:c,label:null!=s?s:l.label
        }
    }
    summarizeSpawnSequence(e,t) {
        void 0===t&&(t=["妖","精","魈"]);
        for(var r,n=new Map,i=a(e); !(r=i()).done;
        ){
            var s,o,l,u=null!=(s=null==(o=r.value.stats)?void 0:o.label)?s:"怪";
            n.set(u,(null!=(l=n.get(u))?l:0)+1)
        }return t.filter((function(e){
            return n.has(e)
        })).map((function(e){
            var t;
            return""+e+(null!=(t=n.get(e))?t:0)
        })).join("/")
    }
    createWavePacing(e,t) {
        return e>=t-1?{

        }:{
            clearDelaySeconds:2,maxDelaySeconds:2
        }
    }
    createSeededRandom(e) {
        var t=Math.max(1,Math.floor(e)>>>0);
        return function(){
            return(t=1664525*t+1013904223>>>0)/4294967296
        }
    }
    createWavePattern(e) {
        var t,a,r=Math.max(1,e.waveCount),n=Math.max(1,Math.floor(null!=(t=null!=(a=e.trialOrder)?a:e.difficulty)?t:1));
        if(1===n&&4===r)return this.createFirstTrialTutorialPattern();
        if(r<=12)return this.getLegacyWavePattern(r);
        for(var i=this.createSeededRandom(Math.max(1,Math.floor(e.seed))+4099*n+131*r),s=[],o=null,l=!1,u=0; u<r;
        u+=1){
            var p;
            if(u===r-1)s.push(this.createClimaxPattern(e,u,r,i));
            else{
                var c=void 0,h=(c=u<3?this.createResourcePattern(u,i):u<5?this.createFirstCheckPattern(u,i):this.createPressurePattern(e,u,r,i,o,l)).pressure,m=c.kind;
                c=this.applyNonFinalWaveRamp(c,u,r),c=this.applyRandomEliteComposition(e,c,u,r,i),o=null!=(p=(c=this.applyFinalTrialElitePressure(e,c,u,r)).kind)?p:null,l=h>=1.18*this.getBasePressureForProgress(u/Math.max(1,r-1))&&"breather"!==m,s.push(c)
            }
        }return s
    }
    applyFinalTrialElitePressure(e,a,r,n) {
        if(!this.isFinalTrial(e)||r<10||r>=n-1)return a;
        var i=this.calculateMonsterCount(a),s=r/Math.max(1,n-1),o=Math.min(.42,.14+.26*s),l=Math.min(.54,.26+.24*s),u=Math.min(.12,.04+.06*s),p=this.createEmptyCompositionCounts();
        return p.leader=Math.max(1,Math.floor(i*o)),p.captain=Math.max(2,Math.floor(i*l)),p.xiao=Math.floor(i*u),p.normal=Math.max(0,i-p.leader-p.captain-p.xiao),this.normalizeCompositionCounts(p,i,1),t({

        },a,{
            pressure:a.pressure*(c.has(r)?1.06:1.14),mix:this.createCompositionMix(p)
        })
    }
    createFirstTrialTutorialPattern() {
        return b.map((function(e){
            return t({

            },e,{
                mix:e.mix?[].concat(e.mix):void 0
            })
        }))
    }
    getLegacyWavePattern(e) {
        var a;
        return(null!=(a=y[e])?a:y[6]).slice(0,e).map((function(e){
            return t({

            },e,{
                kind:"mixed"
            })
        }))
    }
    applyNonFinalWaveRamp(e,a,r) {
        if(a<=0||a>=r-1)return e;
        var n=this.getNonFinalPressureRampMultiplier(a,r),i=this.getNonFinalCountRampMultiplier(a,r);
        return 1===n&&1===i?e:t({

        },e,{
            baseCount:Math.max(1,Math.min(p,Math.floor(e.baseCount*i))),pressure:e.pressure*n
        })
    }
    applyRandomEliteComposition(e,a,r,n,i) {
        var s,o;
        if(r<2||r>=n-1)return a;
        var l=Math.max(1,Math.floor(null!=(s=null!=(o=e.trialOrder)?o:e.difficulty)?s:1)),u=this.createSeededRandom(Math.max(1,Math.floor(e.seed))+7919*l+313*r+37*n),p=this.calculateMonsterCount(a),c=this.createBaselineCompositionCounts(a,p),h=this.createRandomEliteCompositionCounts(e,a,r,n,p,c,u);
        return t({

        },a,{
            pressure:this.compensateCompositionPressure(e,a.pressure,c,h),mix:this.createCompositionMix(h)
        })
    }
    createBaselineCompositionCounts(e,t) {
        var a=this.createEmptyCompositionCounts();
        if(e.mix&&e.mix.length>0){
            for(var r=0; r<t;
            r+=1)a[e.mix[r%e.mix.length]]+=1;
            return a
        }return"captain"===e.tier||"leader"===e.tier?a[e.tier]=t:a.normal=t,a
    }
    createRandomEliteCompositionCounts(e,t,a,r,n,i,s) {
        var o=i.captain+i.leader+i.xiao>0?this.randomizeBaselineComposition(i,n,a,r,s):this.createTemplateComposition(e,t,a,r,n,s),l=2===a?1:0;
        return o.leader<l&&this.upgradeComposition(o,"leader",l-o.leader),this.normalizeCompositionCounts(o,n,l),o
    }
    randomizeBaselineComposition(e,a,r,n,i) {
        var s=this.getWaveProgress(r+1,n),o=t({

        },e),l=Math.max(1,Math.floor(a*this.lerp(.03,.08,s))),u=Math.max(1,Math.floor(a*this.lerp(.06,.12,s))),p=Math.max(1,Math.floor(a*this.lerp(.04,.1,s)));
        return this.adjustComposition(o,"leader",this.randomInt(i,-Math.floor(l/2),l)),this.adjustComposition(o,"captain",this.randomInt(i,-Math.floor(u/2),u)),this.adjustComposition(o,"xiao",this.randomInt(i,-Math.floor(p/2),p)),o
    }
    createTemplateComposition(e,t,a,r,n,i) {
        var s,o,l=this.createEmptyCompositionCounts(),u=this.getWaveProgress(a+1,r),p=this.getDifficultyFactor(null!=(s=null!=(o=e.trialOrder)?o:e.difficulty)?s:1),c=2===a?1:0,h=Math.min(n,Math.max(c,Math.floor(1+4*u+3*p))),m=Math.min(n,Math.max(1,Math.floor(2+8*u+5*p))),v=Math.min(n,Math.max(1,Math.floor(1+6*u+4*p))),M=this.pickWeighted([{
            key:"leader_focus",weight:2===a?4:2+2*u
        },{
            key:"captain_wall",weight:3+("swarm"===t.kind?1.5:0)
        },{
            key:"mixed",weight:2.5+p
        },{
            key:"xiao_mix",weight:2+("fast"===t.kind?1.5:0)
        }],i);
        return"leader_focus"===M?(l.leader=this.randomInt(i,c,h),l.captain=this.randomInt(i,0,Math.min(2+Math.floor(3*u),m)),l.xiao=this.randomInt(i,0,Math.min(2+Math.floor(2*u),v))):"captain_wall"===M?(l.leader=c,l.captain=this.randomInt(i,Math.min(m,2),m),l.xiao=this.randomInt(i,0,Math.min(2+Math.floor(3*u),v))):"xiao_mix"===M?(l.leader=this.randomInt(i,c,Math.min(h,c+1)),l.captain=this.randomInt(i,0,Math.min(4+Math.floor(4*u),m)),l.xiao=this.randomInt(i,Math.min(v,2),v)):(l.leader=this.randomInt(i,c,Math.min(h,c+2+Math.floor(2*u))),l.captain=this.randomInt(i,1,m),l.xiao=this.randomInt(i,0,v)),l.normal=Math.max(0,n-l.leader-l.captain-l.xiao),l
    }
    createEmptyCompositionCounts() {
        return{
            normal:0,captain:0,leader:0,xiao:0
        }
    }
    adjustComposition(e,t,a) {
        a>0?this.upgradeComposition(e,t,a):this.downgradeComposition(e,t,-a)
    }
    upgradeComposition(e,t,a) {
        for(var r=Math.max(0,Math.floor(a)); r>0&&e.normal>0;
        )e.normal-=1,e[t]+=1,r-=1;
        for(; r>0&&"leader"===t&&e.captain>0;
        )e.captain-=1,e.leader+=1,r-=1
    }
    downgradeComposition(e,t,a) {
        for(var r=Math.max(0,Math.floor(a)); r>0&&e[t]>0;
        )e[t]-=1,e.normal+=1,r-=1
    }
    normalizeCompositionCounts(e,t,a) {
        e.normal=Math.max(0,Math.floor(e.normal)),e.captain=Math.max(0,Math.floor(e.captain)),e.leader=Math.max(0,Math.floor(e.leader)),e.xiao=Math.max(0,Math.floor(e.xiao));
        for(var r=e.normal+e.captain+e.leader+e.xiao; r>t&&e.normal>0;
        )e.normal-=1,r-=1;
        for(; r>t&&e.xiao>0;
        )e.xiao-=1,r-=1;
        for(; r>t&&e.captain>0;
        )e.captain-=1,r-=1;
        for(; r>t&&e.leader>a;
        )e.leader-=1,r-=1;
        for(; r<t;
        )e.normal+=1,r+=1
    }
    createCompositionMix(e) {
        var t=[];
        return this.pushCompositionKeys(t,"leader",e.leader),this.pushCompositionKeys(t,"captain",e.captain),this.pushCompositionKeys(t,"xiao",e.xiao),this.pushCompositionKeys(t,"normal",e.normal),t
    }
    compensateCompositionPressure(e,t,a,r) {
        var n,i,s=this.calculateCompositionEquivalent(a),o=this.calculateCompositionEquivalent(r);
        if(s<=0||o<=0)return t;
        var l=this.getDifficultyFactor(null!=(n=null!=(i=e.trialOrder)?i:e.difficulty)?n:1),u=.16+.68*Math.pow(l,.9),p=1+Math.max(0,t-1)*u;
        return 1+(Math.max(1,p*s/o*this.getCompositionPressureSafetyMultiplier(e))-1)/u
    }
    getCompositionPressureSafetyMultiplier(e) {
        var t,a;
        return Math.max(1,Math.floor(null!=(t=null!=(a=e.trialOrder)?a:e.difficulty)?t:1))>=80?.985:1
    }
    calculateCompositionEquivalent(e) {
        return e.normal*d+e.xiao*C+e.captain*g+e.leader*x
    }
    pushCompositionKeys(e,t,a) {
        for(var r=0; r<a;
        r+=1)e.push(t)
    }
    randomInt(e,t,a) {
        var r=Math.ceil(Math.min(t,a)),n=Math.floor(Math.max(t,a));
        return r+Math.floor(e()*(n-r+1))
    }
    getNonFinalPressureRampMultiplier(e,t) {
        if(1===e)return 1.2;
        if(2===e)return 1.42;
        if(e<=4)return 1.22;
        if(5===e)return 1.36;
        var a=e/Math.max(1,t-1);
        return 1+Math.max(.04,.16*(1-a))
    }
    getNonFinalCountRampMultiplier(e,t) {
        if(1===e)return 1.08;
        if(2===e)return 1.14;
        if(e<=4)return 1.1;
        if(5===e)return 1.18;
        var a=e/Math.max(1,t-1);
        return 1+Math.max(.02,.07*(1-a))
    }
    createResourcePattern(e,t) {
        var a=Math.floor(this.randomRange(t,18+7*e,27+9*e)),r=this.randomRange(t,1.05+.28*e,1.35+.38*e),n=e>=1&&t()<.35;
        return{
            kind:"resource",tier:"normal",baseCount:a,pressure:r,intervalMs:f,mix:n?["normal","normal","normal","xiao"]:void 0
        }
    }
    createFirstCheckPattern(e,t) {
        var a=e-3,r=t(),n=this.randomRange(t,7.2+2.6*a,9.4+3.1*a);
        return r<.28?{
            kind:"swarm",tier:"normal",baseCount:Math.floor(this.randomRange(t,30+7*a,43+9*a)),pressure:n,intervalMs:f
        }:r<.56?{
            kind:"elite",tier:"captain",baseCount:Math.floor(this.randomRange(t,18+4*a,28+6*a)),pressure:n,mix:["normal","normal","captain","normal","captain"],intervalMs:f
        }:r<.78?{
            kind:"fast",tier:"normal",baseCount:Math.floor(this.randomRange(t,28+5*a,39+7*a)),pressure:.86*n,mix:["normal","xiao","normal","normal","captain"],intervalMs:f
        }:{
            kind:"mixed",tier:"captain",baseCount:Math.floor(this.randomRange(t,24+5*a,36+7*a)),pressure:1.08*n,mix:["normal","captain","normal","xiao","captain","normal"],intervalMs:f
        }
    }
    createPressurePattern(e,t,a,r,n,i) {
        var s,o,l=t/Math.max(1,a-1),u=this.getBasePressureForProgress(l),p=this.getDifficultyFactor(null!=(s=null!=(o=e.trialOrder)?o:e.difficulty)?s:1),c=r();
        return i&&(c*=.72),t>5&&c<.14&&"breather"!==n?{
            kind:"breather",tier:"normal",baseCount:Math.floor(this.randomRange(r,22+22*l,36+36*l)),pressure:u*this.randomRange(r,.68,.82),mix:r()<.45?["normal","normal","xiao","normal"]:void 0,intervalMs:f
        }:c<.34?{
            kind:"swarm",tier:"normal",baseCount:Math.floor(this.randomRange(r,28+35*l,45+50*l)),pressure:u*this.randomRange(r,.88,1.08),intervalMs:f
        }:c<.56?{
            kind:"mixed",tier:"captain",baseCount:Math.floor(this.randomRange(r,24+30*l,42+45*l)),pressure:u*this.randomRange(r,.98,1.18),mix:["normal","captain","normal","xiao","normal","captain",l>.58?"leader":"normal"],intervalMs:f
        }:c<.78?{
            kind:"elite",tier:l>.62&&r()<.35?"leader":"captain",baseCount:Math.floor(this.randomRange(r,10+12*l,18+20*l)),pressure:u*this.randomRange(r,1.08,1.28),mix:l>.58?["normal","captain","leader","normal","captain"]:["normal","captain","normal","captain"],intervalMs:f
        }:{
            kind:"fast",tier:"normal",baseCount:Math.floor(this.randomRange(r,26+32*l,44+46*l)),pressure:u*this.randomRange(r,.92,1.12+.08*p),mix:["normal","xiao","normal","xiao","captain","normal"],intervalMs:f
        }
    }
    createClimaxPattern(e,t,a,r) {
        var n,i,s=this.getDifficultyFactor(null!=(n=null!=(i=e.trialOrder)?i:e.difficulty)?n:1),o=24+1.45*a+22*s,l=6+4*s,u=Math.floor(o+(r()-.5)*l);
        return{
            kind:"climax",tier:"leader",baseCount:Math.min(115,u),pressure:this.randomRange(r,92+62*s,118+82*s),mix:["normal","captain","normal","xiao","leader","captain","normal","xiao","captain"],intervalMs:f
        }
    }
    getBasePressureForProgress(e) {
        var t=Math.max(0,Math.min(1,e));
        return t<.34?this.lerp(12,30,t/.34):t<.68?this.lerp(34,78,(t-.34)/.34):t<.9?this.lerp(84,128,(t-.68)/.22):this.lerp(136,168,(t-.9)/.1)
    }
    getDifficultyFactor(e) {
        return Math.max(0,Math.min(1,(Math.max(1,Math.floor(e))-1)/80))
    }
    randomRange(e,t,a) {
        return t+e()*Math.max(0,a-t)
    }
    lerp(e,t,a) {
        return e+(t-e)*Math.max(0,Math.min(1,a))
    }
    pickWeighted(e,t) {
        for(var r,n=e.reduce((function(e,t){
            return e+Math.max(0,t.weight)
        }),0),i=t()*Math.max(1e-4,n),s=a(e); !(r=s()).done;
        ){
            var o=r.value;
            if((i-=Math.max(0,o.weight))<=0)return o.key
        }return e[e.length-1].key
    }
    isBossTrial(e) {
        var t,a,r=Math.max(1,Math.floor(null!=(t=null!=(a=e.trialOrder)?a:e.difficulty)?t:1));
        return null!==this.configs.getBossByTrialOrder(r)
    }
    isFinalTrial(e) {
        var t,a;
        return Math.max(1,Math.floor(null!=(t=null!=(a=e.trialOrder)?a:e.difficulty)?t:1))>=81
    }
    isFinalTrialBossGauntletWave(e,t) {
        return this.isFinalTrial(e)&&c.has(t)
    }
}

const e = BattleDynamicWaveFactory;
