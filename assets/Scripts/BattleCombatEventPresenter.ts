// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCombatEventPresenter.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleEvents } from './BattleEvents';
import { BattleHeroVoiceScheduler } from './BattleHeroVoiceScheduler';
import { getHeroWeaponAttackBonus } from './HeroWeaponStats';
import { reportBattleRuntimePerformance } from './BattleRuntimePerformanceReporter';
import { BattleDamageNumberPressureController } from './BattleDamageNumberPressure';
import { HUAGUOSHAN_MONSTER_LABEL_PREFIX } from './BattleModeConstants';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;
const i = AudioManager;
const a = BattleEvents;
const s = BattleHeroVoiceScheduler;
const r = getHeroWeaponAttackBonus;
const o = reportBattleRuntimePerformance;
const l = BattleDamageNumberPressureController;
const d = HUAGUOSHAN_MONSTER_LABEL_PREFIX;
const u = TANGSENG_HERO_UNIT_ID;

export class BattleCombatEventPresenter {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.disposers=[],this.fullHitPresentationTimes=[],this.secondaryHitPresentationTimes=[],this.damageNumberPressure=new l,this.pendingFloatingDamageByTargetUid=new Map,this.secondaryHitStateLastRefreshedSecondsByTargetUid=new Map,this.pendingHitStateByTargetUid=new Map,this.pendingMovedUnitByUid=new Map,this.pendingMovedUnitMotionByUid=new Map,this.movedUnitsScratch=[],this.knockbackUnitsScratch=[],this.emergencyKnockbackUnitsScratch=[],this.emergencyKnockbackHitUnitsScratch=[],this.heroVoiceScheduler=void 0,this.tangSengAlertRefreshPending=!1,this.heroCompositionRefreshPending=!1,this.bound=!1,this.deps=e,this.heroVoiceScheduler=new s({
            getActiveHeroUnitIds:e.getActiveHeroUnitIds
        })
    }
    bind() {
        var e=this;
        if(!this.bound){
            this.bound=!0;
            var t=this.deps.eventBus,n=function(n,i){
                e.disposers.push(t.on(n,i))
            };
            n(a.WaveChanged,(function(t){
                var n=t.waveIndex,i=t.waveTotal,s=t.showTip,r=t.source;
                o("event",{
                    name:a.WaveChanged,waveIndex:n,waveTotal:i,showTip:!0===s,source:null!=r?r:"battle"
                });
                var l=e.deps.getHud();
                l.updateWaveLabel(n,i,r),s&&l.showWaveStartTip(n,i,r)
            })),n(a.RiceChanged,(function(t){
                var n=t.rice;
                e.deps.getHud().refreshPantao(n)
            })),n(a.BattleRuntimePerformanceSnapshot,(function(t){
                e.applyDamageNumberPerformanceSnapshot(t)
            })),n(a.BattleStarted,(function(t){
                var n,a=e.deps.getBoardView();
                e.resetHitPresentationBudget(),i.stopHyakkiYagyoLoopSfx(),i.stopHeroVoice(),e.heroVoiceScheduler.start(),e.deps.getHud().refreshPantao(t.rice),null==a||a.setCoreHp("enemy",t.enemyCore.hp,t.enemyCore.maxHp),null==a||a.setCoreHp("player",t.playerCore.hp,t.playerCore.maxHp),null==a||a.setRuntimeBlockedCells(null!=(n=t.coveredPlayerCells)?n:[]),null==a||a.syncUnits(t.units),e.deps.heroComposition.refresh(t.units),e.deps.getHud().refreshSummonCostLabel(),e.deps.getHud().updateWaveLabel(t.waveIndex,t.waveTotal),e.requestTangSengAlertRefresh()
            })),n(a.UnitSummoned,(function(t){
                var n,i=t.unit;
                null==(n=e.deps.getBoardView())||n.updateUnit(i,"monster"!==i.side),"player"===i.side&&e.requestHeroCompositionRefresh(),e.requestTangSengAlertRefresh()
            })),n(a.MonsterSpawnWarning,(function(t){
                var n,i=t.spawnCell;
                null==(n=e.deps.getBoardView())||n.playEnemySpawnArrowHintAtCell(i)
            })),n(a.HyakkiYagyoWarning,(function(t){
                var n,a=t.delaySeconds;
                i.playHyakkiYagyoWarningSfx(),null==(n=e.deps.getBoardView())||n.playHyakkiYagyoWarning(a)
            })),n(a.HyakkiYagyoCancelled,(function(){
                var t;
                null==(t=e.deps.getBoardView())||t.clearHyakkiYagyoWarning()
            })),n(a.HyakkiYagyoGhostsStarted,(function(){
                i.startHyakkiYagyoLoopSfx()
            })),n(a.HyakkiYagyoGhostsCleared,(function(){
                i.stopHyakkiYagyoLoopSfx()
            })),n(a.MonsterSpawnJumpStarted,(function(t){
                var n=t.monsterLabel;
                !0!==(null==e.deps.shouldMuteMonsterSpawnSfx?void 0:e.deps.shouldMuteMonsterSpawnSfx(n))&&i.playMonsterSpawnSfx(n)
            })),n(a.UnitMoved,(function(t){
                var n=t.unit,i=t.motion;
                e.queueMovedUnit(n,i),"player"===n.side&&e.requestHeroCompositionRefresh(),e.requestTangSengAlertRefresh()
            })),n(a.UnitRemoved,(function(t){
                var n,i=t.unit;
                e.clearUnitPresentationState(i.uid),null==(n=e.deps.getBoardView())||n.removeUnit(i.uid),"player"===i.side&&e.requestHeroCompositionRefresh(),e.requestTangSengAlertRefresh()
            })),n(a.UnitsMoved,(function(t){
                var n=t.units,i=t.motion;
                e.queueMovedUnits(n,i),e.requestTangSengAlertRefresh()
            })),n(a.UnitAttack,(function(t){
                var n,i=t.attacker,a=t.target,s=t.attackMotion;
                null==(n=e.deps.getBoardView())||n.playUnitAttack(i,a,s),e.deps.attackSfx.scheduleHeroAttackMotion(i,s)
            })),n(a.UnitHit,(function(t){
                var n=t.attacker,i=t.target,a=t.damage,s=t.critical,r=t.stunned,o=t.statisticsSource;
                return e.presentUnitHit(n,i,a,s,r,o)
            })),n(a.HeroComposeLevelChanged,(function(){
                e.requestHeroCompositionRefresh()
            })),n(a.UnitBurningApplied,(function(t){
                var n,i=t.target;
                return null==(n=e.deps.getBoardView())?void 0:n.playSkillEffectOnUnit("burning",i)
            })),n(a.UnitMerged,(function(t){
                var n=t.sourceUid,a=t.targetUid,s=t.unit,r=e.deps.getBoardView();
                n>0&&(e.clearUnitPresentationState(n),null==r||r.removeUnit(n)),e.clearUnitPresentationState(a),null==r||r.removeUnit(a),null==r||r.updateUnit(s,"monster"!==s.side),e.requestHeroCompositionRefresh(),"player"===s.side&&(i.playEvent("battle.hand.merge"),null==r||r.playSkillEffectOnUnit("levelup",s))
            })),n(a.CellUnlocked,(function(t){
                var n,i=t.cell;
                null==(n=e.deps.getBoardView())||n.clearGrassAtCell(i)
            })),n(a.UnitKilled,(function(t){
                var n,i=t.target,a=t.riceReward;
                e.flushPendingFloatingDamageForTarget(i.uid),e.clearUnitPresentationState(i.uid);
                var s=e.deps.getBoardView(),r=e.isFinalWaveBossTarget(i),o=e.isBossTarget(i);
                r&&(null==s||s.playBossDefeatBreakEffect(i)),o?null==s||s.playBossDeathSmoke(i):null!=e.deps.isHuaguoshanDefenseRun&&e.deps.isHuaguoshanDefenseRun()||null!=(n=i.monsterLabel)&&n.startsWith(d)?null==s||s.playHuaguoshanEnemyDeathBlack(i):null==s||s.playEnemyDeathSmoke(i),null==s||s.showPantaoReward(i,null!=a?a:0),null==s||s.removeUnit(i.uid,"monster"===i.side?r?2.4:.32:0),e.requestTangSengAlertRefresh()
            })),n(a.CoreDamaged,(function(t){
                var n=t.core,a=t.attacker;
                e.clearUnitPresentationState(a.uid);
                var s=e.deps.getBoardView();
                null==s||s.setCoreHp(n.side,n.hp,n.maxHp),null==s||s.removeUnit(a.uid),e.requestTangSengAlertRefresh(),"player"===n.side&&(null!=e.deps.isHuaguoshanDefenseRun&&e.deps.isHuaguoshanDefenseRun()?i.playHuaguoshanCoreDamageSfx():i.playEvent("battle.tangseng.attack"),null==s||s.playTangSengAttack())
            })),n(a.WeaponSkillTriggered,(function(t){
                var n,s,r,l,d;
                o("event",{
                    name:a.WeaponSkillTriggered,ownerUid:t.ownerUid,ownerUnitId:t.ownerUnitId,presentationId:t.presentationId,projectileCount:t.projectiles.length,hitEventCount:null!=(n=null==(s=t.hitEvents)?void 0:s.length)?n:0,targetUnitCount:t.targetUnits.length,areaEffectCount:null!=(r=null==(l=t.areaEffects)?void 0:l.length)?r:0
                }),t.ownerUnitId===u&&i.playTangSengSkillCastVoice(),null==(d=e.deps.getBoardView())||d.playWeaponSkillProjectiles(t)
            })),n(a.WeaponDropped,(function(t){
                e.presentWeaponDrop(t)
            })),n(a.BossStatusBubble,(function(t){
                var n;
                return null==(n=e.deps.getBoardView())?void 0:n.showBossStatusBubble(t)
            })),n(a.FactionSynergyTriggered,(function(t){
                var n;
                o("event",{
                    name:a.FactionSynergyTriggered,faction:t.faction,presentationId:t.presentationId,durationSeconds:t.durationSeconds
                }),i.playFactionSynergySfx(t.faction),null==(n=e.deps.getBoardView())||n.playFactionSynergy(t)
            })),n(a.HeroHammerShockwave,(function(t){
                var n;
                null==(n=e.deps.getBoardView())||n.playHeroHammerShockwave(t)
            })),n(a.BattleItemTriggered,(function(t){
                var n=t.itemId,i=t.effect,s=t.target,r=t.label,l=t.riceReward;
                o("event",{
                    name:a.BattleItemTriggered,itemId:n,effect:i,targetUid:s.uid,targetSide:s.side
                }),e.presentBattleItemTrigger(n,i,s,r,l)
            })),n(a.BossSkillCast,(function(t){
                var n;
                void 0===t&&(t={

                }),i.playBossSkillCastVoice(),null==(n=e.deps.getBoardView())||n.playBossSkillCast(t.bossUid)
            })),n(a.BossCellCoverCastStarted,(function(t){
                var n=t.bossUid,a=t.cell,s=t.durationSeconds;
                i.playBossSkillCastVoice();
                var r=e.deps.getBoardView();
                null==r||r.playBossCellCoverBossCast(n,s),null==r||r.playBossCellCoverCast(a,s)
            })),n(a.BossCellCoverCastEnded,(function(t){
                var n=t.bossUid,i=t.cell,a=e.deps.getBoardView();
                null==a||a.stopBossCellCoverBossCast(n),null==a||a.stopBossCellCoverCast(i)
            })),n(a.CoveredPlayerCellsChanged,(function(t){
                var n,i=t.cells;
                null==(n=e.deps.getBoardView())||n.setRuntimeBlockedCells(i),e.deps.heroComposition.refresh()
            })),n(a.BattleWin,(function(t){
                e.heroVoiceScheduler.stop(!0),i.stopHyakkiYagyoLoopSfx(),e.deps.getSceneFlow().showResultPage("win",t)
            })),n(a.BattleLose,(function(t){
                e.heroVoiceScheduler.stop(!0),i.stopHyakkiYagyoLoopSfx(),null!=e.deps.isHuaguoshanDefenseRun&&e.deps.isHuaguoshanDefenseRun()||i.playEvent("battle.tangseng.alert"),e.deps.getSceneFlow().showResultPage("lose",t)
            }))
        }
    }
    update(e) {
        this.bound&&(this.flushPendingFrameUpdates(),this.heroVoiceScheduler.update(e),this.deps.getHud().updateDamageMvp(e))
    }
    dispose() {
        if(this.bound){
            this.heroVoiceScheduler.stop(!0),i.stopHyakkiYagyoLoopSfx();
            for(var e,n=this.disposers.splice(0,this.disposers.length),a=t(n.reverse()); !(e=a()).done;
            ){
                var s=e.value;
                s()
            }this.pendingHitStateByTargetUid.clear(),this.clearPendingMovedUnits(),this.tangSengAlertRefreshPending=!1,this.heroCompositionRefreshPending=!1,this.resetHitPresentationBudget(),this.bound=!1
        }
    }
    presentWeaponDrop(e) {
        var t,n,i=this,a=!1,s=function(){
            a||(a=!0,i.deps.heroComposition.refresh(),i.deps.showWeaponDropTip(e.weaponName,e.targetHeroName,r(e.equippedWeaponId)))
        };
        null!=(t=null==(n=this.deps.getBoardView())?void 0:n.playWeaponDropFlight(e,s))&&t||s()
    }
    isFinalWaveBossTarget(e) {
        return!0===e.spawnedFromFinalWave&&this.isBossTarget(e)
    }
    isBossTarget(e) {
        return"monster"===e.side&&("boss"===e.monsterLabel||"monster_boss_001"===e.configId||!!e.bossId)
    }
    presentUnitHit(e,t,n,i,a,s) {
        var r=this.deps.getBoardView(),o=Date.now()/1e3;
        this.shouldRefreshHitUnitState(t,i,a,s,o)&&this.pendingHitStateByTargetUid.set(t.uid,t);
        var l=this.shouldPlayFullHitPresentation(s,i,a,o);
        n>0&&(l&&"hero_char"!==e.unitClass&&this.deps.attackSfx.scheduleHit(e),l&&(null==r||r.playImpactHitEffect(t),null==r||r.playEnemyHitBlood(t,e),null==r||r.playEnemyHitReaction(t))),l&&this.shouldPlayWeaponHitEffect(s)&&"hammer"===e.type&&(null==r||r.playHammerHitEffect(t)),l&&this.shouldPlayWeaponHitEffect(s)&&("spear"===e.type||"hero_char"===e.unitClass)&&(null==r||r.playSpearHitEffect(t)),l&&this.shouldPlayWeaponHitEffect(s)&&"bow"===e.type&&(null==r||r.playBowHitEffect(t)),this.presentFloatingDamage(t,n,!0===i),i&&(null==r||r.playCriticalHitEffect(t),null==r||r.showBattleItemText(t,"暴击")),a&&(null==r||r.playSkillEffectOnUnit("dizzy",t),null==r||r.showStunText(t))
    }
    presentBattleItemTrigger(e,t,n,i,a) {
        var s=this.deps.getBoardView();
        if("stun"===t)return null==s||s.refreshUnitState(n,!1),"Passive_dfz"===e&&(null==s||s.playSkillEffectOnUnit("shenfeng",n)),"Passive_kxs"===e&&(null==s||s.playSkillEffectOnUnit("kunxian",n)),void(null==s||s.showBattleItemText(n,null!=i?i:"定身"));
        if("absorb"!==t)"soul_drain"!==t&&"execute"!==t||("Passive_zhf"===e&&(null==s||s.playZhaohunBannerEffect(n)),null==s||s.showBattleItemText(n,null!=i?i:"execute"===t?"斩杀":"抽魂"));
        else{
            null==s||s.showPantaoReward(n,null!=a?a:0);
            var r=this.deps.getBattleItemIconWorldPosition(e);
            r?null==s||s.playEnemyAbsorbToWorld(n,r,this.deps.getEffectRoot()):null==s||s.removeUnit(n.uid)
        }
    }
    shouldPlayFullHitPresentation(e,t,n,i) {
        if(n)return!0;
        var a=this.isSecondaryHitSource(e)?this.secondaryHitPresentationTimes:this.fullHitPresentationTimes,s=this.isSecondaryHitSource(e)?4:8;
        return t?this.reservePresentationBudget(a,s,i):this.isSecondaryHitSource(e)?this.reservePresentationBudget(this.secondaryHitPresentationTimes,4,i):this.reservePresentationBudget(this.fullHitPresentationTimes,8,i)
    }
    presentFloatingDamage(e,t,n) {
        if(!(t<=0)&&this.deps.isDamageNumbersEnabled()){
            var i=this.deps.getBoardView();
            if("monster"===e.side){
                var a=this.damageNumberPressure.getTier();
                if("hidden"!==a)if("full"!==a){
                    if("criticalBossOnly"===a){
                        if(n)return this.flushPendingFloatingDamageForTarget(e.uid),void(null==i||i.showFloatingDamage(e,t,!0));
                        if(!this.isBossTarget(e))return
                    }this.queueMergedFloatingDamage(e,t,n)
                }else null==i||i.showFloatingDamage(e,t,n)
            }else null==i||i.showFloatingDamage(e,t,n)
        }
    }
    queueMergedFloatingDamage(e,t,n) {
        var i=this.pendingFloatingDamageByTargetUid.get(e.uid);
        if(i)return i.target=e,i.damage+=t,void(i.critical=i.critical||n);
        this.pendingFloatingDamageByTargetUid.set(e.uid,{
            target:e,damage:t,critical:n,flushAtSeconds:Date.now()/1e3+.12
        })
    }
    flushDueFloatingDamage(e) {
        if(this.deps.isDamageNumbersEnabled())for(var n,i=t(this.pendingFloatingDamageByTargetUid.entries()); !(n=i()).done;
        ){
            var a,s=n.value,r=s[0],o=s[1];
            if(o.flushAtSeconds<=e)this.pendingFloatingDamageByTargetUid.delete(r),null==(a=this.deps.getBoardView())||a.showFloatingDamage(o.target,o.damage,o.critical)
        }else this.pendingFloatingDamageByTargetUid.clear()
    }
    flushPendingFloatingDamageForTarget(e) {
        var t,n=this.pendingFloatingDamageByTargetUid.get(e);
        n&&(this.pendingFloatingDamageByTargetUid.delete(e),this.deps.isDamageNumbersEnabled()&&"hidden"!==this.damageNumberPressure.getTier()&&(null==(t=this.deps.getBoardView())||t.showFloatingDamage(n.target,n.damage,n.critical)))
    }
    applyDamageNumberPerformanceSnapshot(e) {
        var t=this.damageNumberPressure.getTier(),n=this.damageNumberPressure.update(e);
        n!==t&&(this.reconcilePendingFloatingDamage(n),o("event",{
            name:"DamageNumberPressureChanged",previousTier:t,tier:n,avgFps:e.avgFps,maxFrameMs:e.maxFrameMs,slowFrameCount:e.slowFrameCount,hitchFrameCount:e.hitchFrameCount
        }))
    }
    reconcilePendingFloatingDamage(e) {
        if("hidden"!==e)if("full"!==e){
            if("criticalBossOnly"===e)for(var n,i=t(this.pendingFloatingDamageByTargetUid.entries()); !(n=i()).done;
            ){
                var a=n.value,s=a[0],r=a[1];
                r.critical||this.isBossTarget(r.target)||this.pendingFloatingDamageByTargetUid.delete(s)
            }
        }else for(var o=0,l=[].concat(this.pendingFloatingDamageByTargetUid.keys()); o<l.length;
        o++){
            var d=l[o];
            this.flushPendingFloatingDamageForTarget(d)
        }else this.pendingFloatingDamageByTargetUid.clear()
    }
    shouldRefreshHitUnitState(e,t,n,i,a) {
        var s;
        return!(this.isSecondaryHitSource(i)&&!t&&!n)||!(a-(null!=(s=this.secondaryHitStateLastRefreshedSecondsByTargetUid.get(e.uid))?s:-Number.POSITIVE_INFINITY)<.12)&&(this.secondaryHitStateLastRefreshedSecondsByTargetUid.set(e.uid,a),!0)
    }
    shouldPlayWeaponHitEffect(e) {
        return!this.isSecondaryHitSource(e)
    }
    isSecondaryHitSource(e) {
        var t,n=null!=(t=null==e?void 0:e.presentationCategory)?t:null==e?void 0:e.category;
        return"weapon_skill"===n||"synergy"===n
    }
    reservePresentationBudget(e,t,n) {
        for(var i=n-.1,a=0,s=0; s<e.length;
        s+=1){
            var r=e[s];
            r>=i&&(e[a]=r,a+=1)
        }return e.length=a,!(e.length>=t)&&(e.push(n),!0)
    }
    resetHitPresentationBudget() {
        this.fullHitPresentationTimes.length=0,this.secondaryHitPresentationTimes.length=0,this.damageNumberPressure.reset(),this.pendingFloatingDamageByTargetUid.clear(),this.secondaryHitStateLastRefreshedSecondsByTargetUid.clear(),this.pendingHitStateByTargetUid.clear(),this.clearPendingMovedUnits()
    }
    flushPendingFrameUpdates() {
        if(this.flushPendingMovedUnits(),this.pendingHitStateByTargetUid.size>0){
            for(var e,n=this.deps.getBoardView(),i=t(this.pendingHitStateByTargetUid.values()); !(e=i()).done;
            ){
                var a=e.value;
                null==n||n.refreshUnitState(a,!1)
            }this.pendingHitStateByTargetUid.clear()
        }this.flushDueFloatingDamage(Date.now()/1e3),this.flushHeroCompositionRefresh(),this.flushTangSengAlertRefresh()
    }
    clearUnitPresentationState(e) {
        this.pendingHitStateByTargetUid.delete(e),this.pendingMovedUnitByUid.delete(e),this.pendingMovedUnitMotionByUid.delete(e),this.pendingFloatingDamageByTargetUid.delete(e),this.secondaryHitStateLastRefreshedSecondsByTargetUid.delete(e)
    }
    queueMovedUnits(e,n) {
        for(var i,a=t(e); !(i=a()).done;
        ){
            var s=i.value;
            this.queueMovedUnit(s,n)
        }
    }
    queueMovedUnit(e,t) {
        this.pendingMovedUnitByUid.set(e.uid,e),t&&this.pendingMovedUnitMotionByUid.set(e.uid,t)
    }
    flushPendingMovedUnits() {
        if(0!==this.pendingMovedUnitByUid.size){
            for(var e,n=t(this.pendingMovedUnitByUid.entries()); !(e=n()).done;
            ){
                var i=e.value,a=i[0],s=i[1];
                switch(this.pendingHitStateByTargetUid.delete(a),this.pendingMovedUnitMotionByUid.get(a)){
                    case"knockback":this.knockbackUnitsScratch.push(s);
                    break;
                    case"emergency_knockback":this.emergencyKnockbackUnitsScratch.push(s);
                    break;
                    case"emergency_knockback_hit":this.emergencyKnockbackHitUnitsScratch.push(s);
                    break;
                    default:this.movedUnitsScratch.push(s)
                }
            }this.pendingMovedUnitByUid.clear(),this.pendingMovedUnitMotionByUid.clear();
            var r=this.deps.getBoardView();
            null==r||r.updateUnits(this.movedUnitsScratch,!1),null==r||r.updateUnits(this.knockbackUnitsScratch,!1,"knockback"),null==r||r.updateUnits(this.emergencyKnockbackUnitsScratch,!1,"emergency_knockback"),null==r||r.updateUnits(this.emergencyKnockbackHitUnitsScratch,!1,"emergency_knockback_hit"),this.clearMovedUnitScratchArrays()
        }
    }
    clearPendingMovedUnits() {
        this.pendingMovedUnitByUid.clear(),this.pendingMovedUnitMotionByUid.clear(),this.clearMovedUnitScratchArrays()
    }
    clearMovedUnitScratchArrays() {
        this.movedUnitsScratch.length=0,this.knockbackUnitsScratch.length=0,this.emergencyKnockbackUnitsScratch.length=0,this.emergencyKnockbackHitUnitsScratch.length=0
    }
    requestHeroCompositionRefresh() {
        this.heroCompositionRefreshPending=!0
    }
    flushHeroCompositionRefresh() {
        this.heroCompositionRefreshPending&&(this.heroCompositionRefreshPending=!1,this.deps.heroComposition.refresh())
    }
    requestTangSengAlertRefresh() {
        this.tangSengAlertRefreshPending=!0
    }
    flushTangSengAlertRefresh() {
        this.tangSengAlertRefreshPending&&(this.tangSengAlertRefreshPending=!1,this.deps.refreshTangSengAlert())
    }
}

const e = BattleCombatEventPresenter;
