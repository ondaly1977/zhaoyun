// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleStatisticsTracker.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const a = extendsHelper;
const r = cclegacy;

var s = ["basic_hand","hero","weapon_skill","immortal","item","synergy","other"];

export class BattleStatisticsTracker {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.runConfig=null,this.waveGroup=null,this.result="playing",this.elapsedSeconds=0,this.initialRice=0,this.finalRice=0,this.handDrawCount=0,this.handDrawRiceSpent=0,this.monstersSpawned=0,this.monstersKilled=0,this.monstersLeaked=0,this.totalMonsterHp=0,this.totalDamageToMonsters=0,this.playerCoreDamageTaken=0,this.waveStatsByIndex=new Map,this.monsterWaveIndexByUid=new Map,this.resolvedMonsterUids=new Set,this.resolvedMonsterUidOrder=[],this.resolvedMonsterUidOrderCursor=0,this.damageByCategory=new Map,this.damageSources=new Map,this.heroStatsByGroupId=new Map,this.heroUnitIdByUnitUid=new Map,this.heroNameByUnitUid=new Map,this.weaponSkillCasts=new Map,this.factionSynergyCasts=new Map
    }
    reset(e) {
        this.runConfig=e.runConfig,this.waveGroup=e.waveGroup,this.result="playing",this.elapsedSeconds=0,this.initialRice=Math.floor(e.initialRice),this.finalRice=this.initialRice,this.handDrawCount=0,this.handDrawRiceSpent=0,this.monstersSpawned=0,this.monstersKilled=0,this.monstersLeaked=0,this.totalMonsterHp=0,this.totalDamageToMonsters=0,this.playerCoreDamageTaken=0,this.waveStatsByIndex.clear(),this.monsterWaveIndexByUid.clear(),this.resolvedMonsterUids.clear(),this.resolvedMonsterUidOrder.length=0,this.resolvedMonsterUidOrderCursor=0,this.damageByCategory.clear(),this.damageSources.clear(),this.heroStatsByGroupId.clear(),this.heroUnitIdByUnitUid.clear(),this.heroNameByUnitUid.clear(),this.weaponSkillCasts.clear(),this.factionSynergyCasts.clear()
    }
    recordWaveStarted(e,t,a,r,s,n) {
        this.elapsedSeconds=Math.max(0,s);
        var i=Math.max(1,Math.floor(e)),o=this.waveStatsByIndex.get(i);
        if(o)return o.waveTotal=Math.max(o.waveTotal,Math.max(0,Math.floor(t))),o.waveGroupId=o.waveGroupId||a,void(o.isFinalWave=o.isFinalWave||r||!0===(null==n?void 0:n.isFinalWave));
        this.waveStatsByIndex.set(i,{
            waveIndex:i,waveTotal:Math.max(0,Math.floor(t)),waveGroupId:a,isFinalWave:r||!0===(null==n?void 0:n.isFinalWave),startSeconds:this.roundSeconds(this.elapsedSeconds),firstSpawnSeconds:null,lastSpawnSeconds:null,fullySpawnedSeconds:n&&n.count<=0?this.roundSeconds(this.elapsedSeconds):null,clearSeconds:null,spawned:0,killed:0,leaked:0,totalHp:0,damageTaken:0,riceReward:0,peakActiveMonsters:0,labels:new Map
        })
    }
    recordWaveFullySpawned(e,t) {
        var a=this.getOrCreateWave(e,t);
        null===a.fullySpawnedSeconds&&(a.fullySpawnedSeconds=this.roundSeconds(t)),this.tryCloseWave(a,t)
    }
    recordMonsterSpawned(e,t,a) {
        var r,s,n;
        if("monster"===e.side){
            var i=Math.max(1,Math.floor(t)),o=this.getOrCreateWave(i,a);
            this.monsterWaveIndexByUid.set(e.uid,i),this.monstersSpawned+=1,this.totalMonsterHp+=Math.max(0,Math.floor(e.maxHp)),o.spawned+=1,o.totalHp+=Math.max(0,Math.floor(e.maxHp)),o.firstSpawnSeconds=null!=(r=o.firstSpawnSeconds)?r:this.roundSeconds(a),o.lastSpawnSeconds=this.roundSeconds(a);
            var l=null!=(s=e.monsterLabel)?s:e.configId;
            o.labels.set(l,(null!=(n=o.labels.get(l))?n:0)+1),this.refreshWavePeakActive(o)
        }
    }
    recordPlayerUnitSummoned(e,t) {
        "player"===e.side&&(this.elapsedSeconds=Math.max(this.elapsedSeconds,t))
    }
    recordHandDraw(e,t,a,r) {
        this.elapsedSeconds=Math.max(this.elapsedSeconds,r),this.handDrawCount=Math.max(this.handDrawCount,Math.floor(t)),this.handDrawRiceSpent+=Math.max(0,Math.floor(e)),this.finalRice=Math.floor(a)
    }
    recordDamageToMonster(e,t,a,r,s,n,i) {
        void 0===s&&(s=!1),void 0===n&&(n=!1);
        var o=Math.max(0,Math.floor(a));
        if(o<=0||"monster"!==t.side)n&&this.recordStunHit(e,i);
        else{
            this.elapsedSeconds=Math.max(this.elapsedSeconds,r),this.totalDamageToMonsters+=o;
            var l=this.getWaveByMonster(t.uid);
            l&&(l.damageTaken+=o);
            var d=this.getDamageSource(e,i),h=this.getOrCreateDamageSource(d.key,d.label,d.category);
            h.damage+=o,h.hits+=1,s&&(h.criticalHits+=1),n&&(h.stunHits+=1),this.addCategoryDamage(d.category,o)
        }
    }
    recordMonsterKilled(e,t,a,r,s) {
        if(this.markMonsterResolved(t.uid)){
            this.elapsedSeconds=Math.max(this.elapsedSeconds,r),this.monstersKilled+=1;
            var n=this.getWaveByMonster(t.uid);
            n&&(n.killed+=1,n.riceReward+=Math.max(0,Math.floor(a)),this.refreshWavePeakActive(n),this.tryCloseWave(n,r)),this.monsterWaveIndexByUid.delete(t.uid);
            var i=this.getDamageSource(e,s);
            this.getOrCreateDamageSource(i.key,i.label,i.category).kills+=1
        }
    }
    recordMonsterLeaked(e,t,a) {
        if("monster"===e.side&&this.markMonsterResolved(e.uid)){
            this.elapsedSeconds=Math.max(this.elapsedSeconds,a),this.monstersLeaked+=1,this.playerCoreDamageTaken+=Math.max(0,Math.floor(t));
            var r=this.getWaveByMonster(e.uid);
            r&&(r.leaked+=1,this.refreshWavePeakActive(r),this.tryCloseWave(r,a)),this.monsterWaveIndexByUid.delete(e.uid)
        }
    }
    recordBattleItemKill(e,t,a,r) {
        if("monster"===t.side&&this.markMonsterResolved(t.uid)){
            var s=Math.max(0,Math.floor(t.hp));
            this.elapsedSeconds=Math.max(this.elapsedSeconds,r),this.monstersKilled+=1,s>0&&(this.totalDamageToMonsters+=s,this.addCategoryDamage("item",s));
            var n=this.getOrCreateDamageSource("item:"+e,e,"item");
            n.damage+=s,n.hits+=s>0?1:0,n.kills+=1;
            var i=this.getWaveByMonster(t.uid);
            i&&(i.damageTaken+=s,i.killed+=1,i.riceReward+=Math.max(0,Math.floor(a)),this.refreshWavePeakActive(i),this.tryCloseWave(i,r)),this.monsterWaveIndexByUid.delete(t.uid)
        }
    }
    recordHeroComposeGroups(e,a,r,s) {
        this.elapsedSeconds=Math.max(this.elapsedSeconds,a);
        for(var n,i=t(this.heroStatsByGroupId.values()); !(n=i()).done;
        ){
            n.value.active=!1
        }this.heroUnitIdByUnitUid.clear(),this.heroNameByUnitUid.clear();
        for(var o,l=t(e); !(o=l()).done;
        ){
            var d=o.value,h=s(d.groupId),c=this.heroStatsByGroupId.get(d.groupId);
            c?(c.active=!0,c.level=h.level,c.currentExp=h.currentExp,c.nextLevelExp=h.nextLevelExp):(c={
                groupId:d.groupId,heroUnitId:d.recipe.heroUnitId,heroName:d.recipe.heroName,active:!0,formedAtSeconds:this.roundSeconds(a),formedWaveIndex:Math.max(1,Math.floor(r)),level:h.level,currentExp:h.currentExp,nextLevelExp:h.nextLevelExp
            },this.heroStatsByGroupId.set(d.groupId,c));
            for(var u,g=t(d.unitUids); !(u=g()).done;
            ){
                var v=u.value;
                this.heroUnitIdByUnitUid.set(v,d.recipe.heroUnitId),this.heroNameByUnitUid.set(v,d.recipe.heroName)
            }
        }
    }
    recordWeaponSkillTriggered(e,t) {
        this.recordSkillCast(this.weaponSkillCasts,e.skillId,e.ownerUnitId+":"+e.skillId,t)
    }
    recordFactionSynergyTriggered(e,t) {
        this.recordSkillCast(this.factionSynergyCasts,e.synergyId,e.faction+":"+e.synergyId,t)
    }
    complete(e,t,a) {
        this.result=e,this.finalRice=Math.floor(t),this.elapsedSeconds=Math.max(this.elapsedSeconds,a)
    }
    getTopBasicHandDamageSource() {
        var e;
        return null!=(e=this.getDamageSourceRankingInternal(1,(function(e){
            return"basic_hand"===e.category
        }))[0])?e:null
    }
    getTopDamageSource() {
        var e;
        return null!=(e=this.getDamageSourceRanking(1)[0])?e:null
    }
    getDamageSourceRanking(e) {
        return void 0===e&&(e=8),this.getDamageSourceRankingInternal(e)
    }
    getDamageSourceRankingInternal(e,r) {
        for(var s,n=new Map,i=t(this.damageSources.values()); !(s=i()).done;
        ){
            var o=s.value;
            if(!(o.damage<=0||r&&!r(o))){
                var l=o.label.trim()||o.key,d=this.getDamageSourceAggregateKey(o,l),h=n.get(d);
                h?this.shouldPreferDamageSourceLabel(h.label,l)&&(h.label=l):(h={
                    key:o.key||"mvp:"+d,label:l,category:o.category,damage:0,hits:0,criticalHits:0,stunHits:0,kills:0
                },n.set(d,h)),h.damage+=o.damage,h.hits+=o.hits,h.criticalHits+=o.criticalHits,h.stunHits+=o.stunHits,h.kills+=o.kills
            }
        }var c=Number.isFinite(e)&&e>0?Math.floor(e):n.size;
        return Array.from(n.values()).sort((function(e,t){
            return t.damage-e.damage||t.kills-e.kills||t.hits-e.hits
        })).slice(0,c).map((function(e){
            return a({

            },e)
        }))
    }
    getDamageSourceAggregateKey(e,t) {
        return"hero"===e.category?e.key||"hero:"+t:"basic_hand"===e.category?e.category+":"+t:e.key||e.category+":"+t
    }
    shouldPreferDamageSourceLabel(e,t) {
        var a=e.trim(),r=t.trim();
        return!!r&&(!a||this.isTechnicalDamageLabel(a)&&!this.isTechnicalDamageLabel(r))
    }
    isTechnicalDamageLabel(e) {
        return/^[a-zA-Z]+[_:]/.test(e)
    }
    getSnapshot(e,t,r,s) {
        var n,i,o,l,d,h,c,u,g,v,m,S,p,f=this;
        this.result=e,this.finalRice=Math.floor(t),this.elapsedSeconds=Math.max(this.elapsedSeconds,s);
        var y=Math.max(0,this.totalDamageToMonsters),M=null!=(n=this.damageByCategory.get("hero"))?n:0,w=null!=(i=this.damageByCategory.get("basic_hand"))?i:0,k=Array.from(this.heroStatsByGroupId.values()).map((function(e){
            return a({

            },e)
        })).sort((function(e,t){
            return e.formedAtSeconds-t.formedAtSeconds
        })),C=null!=(o=k[0])?o:null;
        return{
            result:e,elapsedSeconds:this.roundSeconds(this.elapsedSeconds),chapterId:null!=(l=null==(d=this.runConfig)?void 0:d.chapterId)?l:"",trialId:null==(h=this.runConfig)?void 0:h.trialId,trialOrder:null==(c=this.runConfig)?void 0:c.trialOrder,difficulty:null!=(u=null==(g=this.runConfig)?void 0:g.difficulty)?u:1,waveTotal:null!=(v=null!=(m=null==(S=this.waveGroup)?void 0:S.events.length)?m:null==(p=this.runConfig)?void 0:p.waveCount)?v:0,currentWaveIndex:Math.max(0,Math.floor(r)),initialRice:this.initialRice,finalRice:this.finalRice,handDrawCount:this.handDrawCount,handDrawRiceSpent:this.handDrawRiceSpent,monstersSpawned:this.monstersSpawned,monstersKilled:this.monstersKilled,monstersLeaked:this.monstersLeaked,totalMonsterHp:this.totalMonsterHp,totalDamageToMonsters:y,playerCoreDamageTaken:this.playerCoreDamageTaken,damageByCategory:this.createDamageByCategorySnapshot(),heroDamageRatio:this.roundRatio(y>0?M/y:0),basicHandDamageRatio:this.roundRatio(y>0?w/y:0),firstHeroSeconds:C?C.formedAtSeconds:null,firstHeroWaveIndex:C?C.formedWaveIndex:null,heroes:k,damageSources:Array.from(this.damageSources.values()).map((function(e){
                return a({

                },e)
            })).sort((function(e,t){
                return t.damage-e.damage
            })),weaponSkillCasts:this.getSkillCastSnapshot(this.weaponSkillCasts),factionSynergyCasts:this.getSkillCastSnapshot(this.factionSynergyCasts),waves:Array.from(this.waveStatsByIndex.values()).sort((function(e,t){
                return e.waveIndex-t.waveIndex
            })).map((function(e){
                return f.createWaveSnapshot(e)
            }))
        }
    }
    logConsoleReport(e) {

    }
    getOrCreateWave(e,t) {
        var a,r,s,n,i,o,l,d,h=Math.max(1,Math.floor(e)),c=this.waveStatsByIndex.get(h);
        if(c)return c;
        var u=null!=(a=null!=(r=null==(s=this.waveGroup)?void 0:s.events.length)?r:null==(n=this.runConfig)?void 0:n.waveCount)?a:0,g=null!=(i=null==(o=this.waveGroup)?void 0:o.events[h-1])?i:null,v={
            waveIndex:h,waveTotal:u,waveGroupId:null!=(l=null==(d=this.waveGroup)?void 0:d.id)?l:"",isFinalWave:!0===(null==g?void 0:g.isFinalWave),startSeconds:this.roundSeconds(t),firstSpawnSeconds:null,lastSpawnSeconds:null,fullySpawnedSeconds:null,clearSeconds:null,spawned:0,killed:0,leaked:0,totalHp:0,damageTaken:0,riceReward:0,peakActiveMonsters:0,labels:new Map
        };
        return this.waveStatsByIndex.set(h,v),v
    }
    getWaveByMonster(e) {
        var t,a=this.monsterWaveIndexByUid.get(e);
        return a&&null!=(t=this.waveStatsByIndex.get(a))?t:null
    }
    markMonsterResolved(e) {
        if(this.resolvedMonsterUids.has(e))return!1;
        if(this.resolvedMonsterUids.add(e),this.resolvedMonsterUidOrder.length<2048)return this.resolvedMonsterUidOrder.push(e),!0;
        var t=this.resolvedMonsterUidOrder[this.resolvedMonsterUidOrderCursor];
        return this.resolvedMonsterUids.delete(t),this.resolvedMonsterUidOrder[this.resolvedMonsterUidOrderCursor]=e,this.resolvedMonsterUidOrderCursor=(this.resolvedMonsterUidOrderCursor+1)%2048,!0
    }
    refreshWavePeakActive(e) {
        var t=Math.max(0,e.spawned-e.killed-e.leaked);
        e.peakActiveMonsters=Math.max(e.peakActiveMonsters,t)
    }
    tryCloseWave(e,t) {
        null!==e.clearSeconds||null===e.fullySpawnedSeconds||e.spawned<=0||e.killed+e.leaked<e.spawned||(e.clearSeconds=this.roundSeconds(t))
    }
    recordStunHit(e,t) {
        var a=this.getDamageSource(e,t);
        this.getOrCreateDamageSource(a.key,a.label,a.category).stunHits+=1
    }
    getDamageSource(e,t) {
        return t||("hero_char"===e.unitClass?{
            key:"hero:"+(null!=(a=this.heroUnitIdByUnitUid.get(e.uid))?a:e.configId),label:null!=(r=this.heroNameByUnitUid.get(e.uid))?r:e.type,category:"hero"
        }:"soldier"===e.unitClass?{
            key:"basic:"+e.configId,label:this.getUnitDamageLabel(e),category:"basic_hand"
        }:"immortal"===e.unitClass||e.configId.startsWith("deity_")?{
            key:"immortal:"+e.configId,label:e.configId,category:"immortal"
        }:"summon"===e.unitClass&&e.configId.startsWith("unit_")?{
            key:"basic:"+e.configId,label:this.getUnitDamageLabel(e),category:"basic_hand"
        }:{
            key:"other:"+e.configId,label:e.configId,category:"other"
        });
        var a,r
    }
    getUnitDamageLabel(e) {
        var t,a=null==(t=e.displayName)?void 0:t.trim();
        return a||e.type+"_lv"+e.level
    }
    getOrCreateDamageSource(e,t,a) {
        var r=this.damageSources.get(e);
        return r||(r={
            key:e,label:t,category:a,damage:0,hits:0,criticalHits:0,stunHits:0,kills:0
        },this.damageSources.set(e,r)),r
    }
    addCategoryDamage(e,t) {
        var a;
        this.damageByCategory.set(e,(null!=(a=this.damageByCategory.get(e))?a:0)+Math.max(0,Math.floor(t)))
    }
    createDamageByCategorySnapshot() {
        for(var e={

        },t=0,a=s; t<a.length;
        t++){
            var r,n=a[t];
            e[n]=null!=(r=this.damageByCategory.get(n))?r:0
        }return e
    }
    recordSkillCast(e,t,a,r) {
        var s=this.roundSeconds(r),n=e.get(t);
        n||(n={
            id:t,label:a,casts:0,firstCastSeconds:s,lastCastSeconds:s
        },e.set(t,n)),n.casts+=1,n.lastCastSeconds=s
    }
    getSkillCastSnapshot(e) {
        return Array.from(e.values()).map((function(e){
            return a({

            },e)
        })).sort((function(e,t){
            return t.casts-e.casts
        }))
    }
    createWaveSnapshot(e) {
        var t,r=null!=(t=e.clearSeconds)?t:this.elapsedSeconds,s=Math.max(0,r-e.startSeconds),n=s>0?Math.round(e.totalHp/s):e.totalHp;
        return a({

        },e,{
            durationSeconds:this.roundSeconds(s),hpPerSecond:n,labels:this.createSortedLabelsSnapshot(e.labels)
        })
    }
    createSortedLabelsSnapshot(e) {
        var a={

        };
        if(!e)return a;
        for(var r,s=t(Array.from(e.entries()).sort((function(e,t){
            var a=e[0],r=t[0]; return String(a).localeCompare(String(r))
        })));
        !(r=s()).done;
        ){
            var n=r.value,i=n[0],o=n[1];
            a[String(i)]=o
        }return a
    }
    roundSeconds(e) {
        return Math.round(10*Math.max(0,e))/10
    }
    roundRatio(e) {
        return Math.round(1e4*Math.max(0,e))/1e4
    }
}

const e = BattleStatisticsTracker;
