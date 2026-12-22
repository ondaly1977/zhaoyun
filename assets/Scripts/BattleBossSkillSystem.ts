// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBossSkillSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleEvents } from './BattleEvents';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { isHuaguoshanDefenseRunConfig } from './HuaguoshanDefenseRules';

const t = createForOfIteratorHelperLoose;
const s = extendsHelper;
const o = cclegacy;
const i = BattleEvents;
const n = BATTLE_TEST_CHAPTER_ID;
const l = isHuaguoshanDefenseRunConfig;

var a = [{silenceDuration:2,silenceCooldown:16,weakenDuration:4,weakenCooldown:14,weakenAttackMultiplier:.85,healCooldown:18,healRatio:.2,shieldCooldown:21,shieldRatio:.08,summonCooldown:24,summonCount:2,summonHpRatio:.006,cleanseCooldown:20,suppressDuration:1.2,suppressCooldown:21,enrageMoveSpeedMultiplier:1.1,enrageCooldownMultiplier:.95},{silenceDuration:2.5,silenceCooldown:15,weakenDuration:5,weakenCooldown:14,weakenAttackMultiplier:.8,healCooldown:17,healRatio:.22,shieldCooldown:20,shieldRatio:.1,summonCooldown:23,summonCount:2,summonHpRatio:.008,cleanseCooldown:19,suppressDuration:1.5,suppressCooldown:20,enrageMoveSpeedMultiplier:1.14,enrageCooldownMultiplier:.91},{silenceDuration:3,silenceCooldown:14,weakenDuration:6,weakenCooldown:13,weakenAttackMultiplier:.75,healCooldown:16,healRatio:.24,shieldCooldown:19,shieldRatio:.12,summonCooldown:22,summonCount:3,summonHpRatio:.01,cleanseCooldown:18,suppressDuration:1.8,suppressCooldown:19,enrageMoveSpeedMultiplier:1.18,enrageCooldownMultiplier:.88},{silenceDuration:3.5,silenceCooldown:13,weakenDuration:7,weakenCooldown:13,weakenAttackMultiplier:.7,healCooldown:15,healRatio:.26,shieldCooldown:18,shieldRatio:.14,summonCooldown:21,summonCount:4,summonHpRatio:.012,cleanseCooldown:17,suppressDuration:2.1,suppressCooldown:18,enrageMoveSpeedMultiplier:1.22,enrageCooldownMultiplier:.84},{silenceDuration:4,silenceCooldown:12,weakenDuration:8,weakenCooldown:12,weakenAttackMultiplier:.65,healCooldown:14,healRatio:.28,shieldCooldown:17,shieldRatio:.16,summonCooldown:20,summonCount:5,summonHpRatio:.014,cleanseCooldown:16,suppressDuration:2.4,suppressCooldown:17,enrageMoveSpeedMultiplier:1.26,enrageCooldownMultiplier:.8}];

export class BattleBossSkillSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t,s) {
        this.cooldowns=new Map,this.totalHealedByBossUid=new Map,this.totalShieldedByBossUid=new Map,this.triggeredOnce=new Set,this.coverCooldownsByBossUid=new Map,this.coverAttemptsByBossUid=new Map,this.activeCoverCastsByBossUid=new Map,this.coveredHeroGroupsByBossUid=new Map,this.bossUnitsScratch=[],this.heroTargetsScratch=[],this.configs=e,this.events=t,this.deps=s
    }
    reset() {
        this.cooldowns.clear(),this.totalHealedByBossUid.clear(),this.totalShieldedByBossUid.clear(),this.triggeredOnce.clear(),this.coverCooldownsByBossUid.clear(),this.coverAttemptsByBossUid.clear(),this.activeCoverCastsByBossUid.clear(),this.coveredHeroGroupsByBossUid.clear(),this.bossUnitsScratch.length=0,this.heroTargetsScratch.length=0
    }
    update(e) {
        this.updateStatusTimers(e),this.updateBossSkills(e),this.updateBossCellCoverSkills(e)
    }
    updateStatusTimers(e) {
        for(var s,o=t(this.deps.getUnits()); !(s=o()).done;
        ){
            var i=s.value;
            void 0!==i.silenceTimer&&(i.silenceTimer=Math.max(0,i.silenceTimer-e)),void 0!==i.weakenTimer&&(i.weakenTimer=Math.max(0,i.weakenTimer-e),i.weakenTimer<=0&&(i.weakenDamageMultiplier=void 0)),void 0!==i.bossSuppressionTimer&&(i.bossSuppressionTimer=Math.max(0,i.bossSuppressionTimer-e))
        }
    }
    updateBossSkills(e) {
        var s=this.bossUnitsScratch;
        s.length=0;
        for(var o,i=t(this.deps.getUnits()); !(o=i()).done;
        ){
            var n,l,a=o.value;
            "monster"===a.side&&a.hp>0&&this.deps.isBossRuntimeUnit(a)&&(null!=(n=null==(l=a.bossSkillIds)?void 0:l.length)?n:0)>0&&s.push(a)
        }if(0!==s.length)for(var r,u=this.getBossSkillLevel(),d=t(s); !(r=d()).done;
        )for(var h,c=r.value,m=t(null!=(p=c.bossSkillIds)?p:[]); !(h=m()).done;
        ){
            var p,C=h.value,v=this.configs.getMonsterSkill(C);
            "onHpBelow"!==v.trigger?this.updateIntervalSkill(c,v,u,e):this.tryCastHpThresholdSkill(c,v,u)
        }
    }
    updateIntervalSkill(e,t,s,o) {
        var i,n=e.uid+":"+t.id,a=this.cooldowns.get(n);
        if(void 0===a&&(a=Math.max(0,this.getBossSkillInitialDelay(t))),(a-=o)>0)this.cooldowns.set(n,a);
        else{
            var r=this.castBossSkill(e,t,s),u=l(this.deps.getRunConfig())?this.normalizeIntervalSkillCooldown(r):r*Math.max(.5,null!=(i=e.bossSkillCooldownMultiplier)?i:1);
            this.cooldowns.set(n,Math.max(.5,u))
        }
    }
    tryCastHpThresholdSkill(e,t,s) {
        var o=e.uid+":"+t.id;
        if(!this.triggeredOnce.has(o)){
            var i=this.getNumberParam(t,"hpPercent",50);
            e.hp/Math.max(1,e.maxHp)>i/100||(this.triggeredOnce.add(o),this.castBossSkill(e,t,s))
        }
    }
    castBossSkill(e,t,s) {
        var o=a[Math.max(0,Math.min(a.length-1,s-1))];
        return"silenceHero"===t.effect?this.castSilence(e,o):"weakenHero"===t.effect?this.castWeaken(e,o):"healSelfPercent"===t.effect?this.castHeal(e,o):"shield"===t.effect?this.castShield(e,o):"spawnMonster"===t.effect?this.castSummon(e,t,o):"cleanseSelf"===t.effect?this.castCleanse(e,o):"suppressHero"===t.effect?this.castSuppress(e,o):"modifyStats"===t.effect?this.castEnrage(e,o):10
    }
    castSilence(e,t) {
        var s,o=this.pickBossDebuffTarget();
        if(!o)return 3;
        var i=this.getTestControlDuration(t.silenceDuration);
        return o.silenceTimer=Math.max(null!=(s=o.silenceTimer)?s:0,i),this.emitBossSkillCast(e),this.emitBossStatusBubble(o.uid,"沉默","debuff",i,this.getHeroDebuffTargetCells(o.uid)),this.getTestControlCooldown(t.silenceCooldown)
    }
    castWeaken(e,t) {
        var s,o,i=this.pickBossDebuffTarget();
        return i?(i.weakenTimer=Math.max(null!=(s=i.weakenTimer)?s:0,t.weakenDuration),i.weakenDamageMultiplier=Math.min(null!=(o=i.weakenDamageMultiplier)?o:1,t.weakenAttackMultiplier),this.emitBossSkillCast(e),this.emitBossStatusBubble(i.uid,"虚弱","debuff",t.weakenDuration,this.getHeroDebuffTargetCells(i.uid)),t.weakenCooldown):3
    }
    castHeal(e,t) {
        var s,o=.45*e.maxHp,n=null!=(s=this.totalHealedByBossUid.get(e.uid))?s:0,l=Math.max(0,e.maxHp-e.hp),a=Math.max(0,o-n),r=Math.max(0,Math.min(e.maxHp*t.healRatio,a,l));
        return r<=0?l<=0&&a>0?Math.min(t.healCooldown,4):t.healCooldown:(e.hp=Math.min(e.maxHp,e.hp+r),this.totalHealedByBossUid.set(e.uid,n+r),this.emitBossSkillCast(e),this.events.emit(i.UnitMoved,{
            unit:e
        }),t.healCooldown)
    }
    castShield(e,t) {
        var s,o,n=.35*e.maxHp,l=null!=(s=this.totalShieldedByBossUid.get(e.uid))?s:0,a=Math.max(0,n-l),r=Math.max(0,Math.min(e.maxHp*t.shieldRatio,a));
        if(r<=0)return t.shieldCooldown;
        var u=Math.max(0,null!=(o=e.shieldHp)?o:0),d=Math.max(u,r);
        return this.totalShieldedByBossUid.set(e.uid,l+Math.max(0,d-u)),e.shieldHp=d,this.emitBossSkillCast(e),this.emitBossStatusBubble(e.uid,"护盾","buff",1.8),this.events.emit(i.UnitMoved,{
            unit:e
        }),t.shieldCooldown
    }
    castSummon(e,t,s) {
        var o=this.getStringParam(t,"monsterId","monster_wolf_01"),i=Math.max(1,Math.floor(this.getNumberParam(t,"count",s.summonCount))),n=Math.max(1,Math.floor(e.maxHp*s.summonHpRatio));
        return this.deps.spawnBossMinions(e,o,i,n,92).length>0&&(this.emitBossSkillCast(e),this.emitBossStatusBubble(e.uid,"召唤","buff",1.5)),s.summonCooldown
    }
    castCleanse(e,t) {
        var s,o,n;
        return(null!=(s=e.stunTimer)?s:0)>0||(null!=(o=e.burnTimer)?o:0)>0||(null!=(n=e.burnDamagePerSecond)?n:0)>0?(e.stunTimer=0,e.stunEffect=void 0,e.burnTimer=0,e.burnTickTimer=0,e.burnDamagePerSecond=0,this.emitBossSkillCast(e),this.emitBossStatusBubble(e.uid,"净化","buff",1.4),this.events.emit(i.UnitMoved,{
            unit:e
        }),t.cleanseCooldown):t.cleanseCooldown
    }
    castSuppress(e,t) {
        var s,o,i=this.pickBossDebuffTarget();
        if(!i)return 3;
        var n=this.getTestControlDuration(t.suppressDuration);
        return i.bossSuppressionTimer=Math.max(null!=(s=i.bossSuppressionTimer)?s:0,n),i.silenceTimer=Math.max(null!=(o=i.silenceTimer)?o:0,n),this.emitBossSkillCast(e),this.emitBossStatusBubble(i.uid,"威压","debuff",n,this.getHeroDebuffTargetCells(i.uid)),this.getTestControlCooldown(t.suppressCooldown)
    }
    castEnrage(e,t) {
        var s;
        return e.bossEnraged||(e.bossEnraged=!0,e.moveSpeed*=t.enrageMoveSpeedMultiplier,e.bossSkillCooldownMultiplier=Math.min(null!=(s=e.bossSkillCooldownMultiplier)?s:1,t.enrageCooldownMultiplier),this.emitBossSkillCast(e),this.emitBossStatusBubble(e.uid,"狂暴","buff",2),this.events.emit(i.UnitMoved,{
            unit:e
        })),999
    }
    updateBossCellCoverSkills(e) {
        if(l(this.deps.getRunConfig())){
            var s=this.bossUnitsScratch;
            s.length=0;
            for(var o,i=new Set,n=t(this.deps.getUnits()); !(o=n()).done;
            ){
                var a=o.value;
                "monster"!==a.side||a.hp<=0||!this.deps.isBossRuntimeUnit(a)||(s.push(a),i.add(a.uid))
            }for(var r=0,u=Array.from(this.activeCoverCastsByBossUid.entries()); r<u.length;
            r++){
                var d=u[r],h=d[0],c=d[1];
                i.has(h)||this.cancelBossCellCoverCast(c)
            }if(0!==s.length){
                var m=this.getBossCellCoverAttemptLimit(this.deps.getCurrentWaveIndex());
                if(!(m<=0))for(var p,C=t(s); !(p=C()).done;
                ){
                    var v,f,B=p.value,g=this.activeCoverCastsByBossUid.get(B.uid);
                    if(g)this.updateActiveBossCellCoverCast(B,g,e);
                    else{
                        var w=null!=(v=this.coverAttemptsByBossUid.get(B.uid))?v:0;
                        if(!(w>=m||this.deps.getCoveredPlayerCellCount()>=30||(null!=(f=B.bossSkillCastRestTimer)?f:0)>0)){
                            var S=this.coverCooldownsByBossUid.get(B.uid);
                            void 0===S&&(S=8),(S-=e)>0?this.coverCooldownsByBossUid.set(B.uid,S):this.tryStartBossCellCoverCast(B,w)
                        }
                    }
                }
            }
        }
    }
    updateActiveBossCellCoverCast(e,t,o) {
        var n;
        if(t.remainingSeconds-=o,e.bossSkillCastRestTimer=Math.max(null!=(n=e.bossSkillCastRestTimer)?n:0,Math.max(0,t.remainingSeconds)),!(t.remainingSeconds>0)){
            this.activeCoverCastsByBossUid.delete(e.uid);
            var l=this.deps.coverBossTargetCell(t.cell);
            this.coverCooldownsByBossUid.set(e.uid,40),this.events.emit(i.BossCellCoverCastEnded,{
                bossUid:e.uid,cell:s({

                },t.cell),success:l
            })
        }
    }
    tryStartBossCellCoverCast(e,t) {
        var o,n,l;
        if(!(this.deps.getCoveredPlayerCellCount()>=30)){
            var a=null!=(o=this.coveredHeroGroupsByBossUid.get(e.uid))?o:new Set,r=this.deps.pickBossCoverTarget(e,a);
            if(r){
                this.coverAttemptsByBossUid.set(e.uid,t+1),r.heroComposeGroupId&&(a.add(r.heroComposeGroupId),this.coveredHeroGroupsByBossUid.set(e.uid,a));
                var u={
                    bossUid:e.uid,cell:s({

                    },r.cell),remainingSeconds:10,heroComposeGroupId:null!=(n=r.heroComposeGroupId)?n:null
                };
                this.activeCoverCastsByBossUid.set(e.uid,u),e.bossSkillCastRestTimer=Math.max(null!=(l=e.bossSkillCastRestTimer)?l:0,10),this.events.emit(i.BossCellCoverCastStarted,{
                    bossUid:e.uid,cell:s({

                    },r.cell),durationSeconds:10
                })
            }else this.coverCooldownsByBossUid.set(e.uid,5)
        }
    }
    cancelBossCellCoverCast(e) {
        this.activeCoverCastsByBossUid.delete(e.bossUid),this.events.emit(i.BossCellCoverCastEnded,{
            bossUid:e.bossUid,cell:s({

            },e.cell),success:!1
        })
    }
    getBossCellCoverAttemptLimit(e) {
        var t=Math.max(1,Math.floor(e));
        return t<=15?1:t<=50?2:3
    }
    getBossSkillInitialDelay(e) {
        if(this.isTestBattle()){
            if("silenceHero"===e.effect)return 2;
            if("suppressHero"===e.effect)return 7
        }var t=Number(e.params.initialDelaySeconds);
        return l(this.deps.getRunConfig())?Number.isFinite(t)?t+25:30:Number.isFinite(t)?t:2
    }
    normalizeIntervalSkillCooldown(e) {
        return e>=999||e<=3||e<=4?e:30
    }
    getTestControlDuration(e) {
        return this.isTestBattle()?Math.max(e,4):e
    }
    getTestControlCooldown(e) {
        return this.isTestBattle()?10:e
    }
    isTestBattle() {
        var e;
        return(null==(e=this.deps.getRunConfig())?void 0:e.chapterId)===n
    }
    getBossSkillLevel() {
        var e,t,s=Math.max(1,Math.floor(null!=(e=null==(t=this.deps.getRunConfig())?void 0:t.trialOrder)?e:1));
        return s<=10?1:s<=25?2:s<=50?3:s<=70?4:5
    }
    pickBossDebuffTarget() {
        var e,s=this,o=this.heroTargetsScratch;
        o.length=0;
        for(var i,n=t(this.deps.getUnits()); !(i=n()).done;
        ){
            var l=i.value;
            "player"===l.side&&"hero_char"===l.unitClass&&this.deps.isHeroComposeAttacker(l)&&l.hp>0&&o.push(l)
        }if(0===o.length)return null;
        o.sort((function(e,t){
            return s.deps.getUnitAttack(t)-s.deps.getUnitAttack(e)
        }));
        var a=null!=(e=o[0])?e:null;
        return o.length=0,a
    }
    emitBossStatusBubble(e,t,s,o,n) {
        this.events.emit(i.BossStatusBubble,{
            unitUid:e,text:t,variant:s,durationSeconds:o,targetCells:n
        })
    }
    emitBossSkillCast(e) {
        this.applyBossSkillCastRest(e),this.events.emit(i.BossSkillCast,{
            bossUid:e.uid
        })
    }
    applyBossSkillCastRest(e) {
        var t;
        if(l(this.deps.getRunConfig())){
            var s=this.deps.random(),o=1+1*(Number.isFinite(s)?Math.max(0,Math.min(1,s)):.5);
            e.bossSkillCastRestTimer=Math.max(null!=(t=e.bossSkillCastRestTimer)?t:0,o)
        }
    }
    getStringParam(e,t,s) {
        var o=e.params[t];
        return"string"==typeof o&&o.length>0?o:s
    }
    getNumberParam(e,t,s) {
        var o=Number(e.params[t]);
        return Number.isFinite(o)?o:s
    }
    getHeroDebuffTargetCells(e) {
        return this.deps.getHeroComposeCellsByUnit(e).map((function(e){
            return s({

            },e)
        }))
    }
}

const e = BattleBossSkillSystem;
