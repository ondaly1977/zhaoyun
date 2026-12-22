// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSimulator.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleCombatSystem } from './BattleCombatSystem';
import { BattleHitScheduler } from './BattleHitScheduler';
import { BattleDynamicWaveFactory } from './BattleDynamicWaveFactory';
import { BattleBossSkillSystem } from './BattleBossSkillSystem';
import { BattleFactionSynergySystem } from './BattleFactionSynergySystem';
import { BattleWeaponSkillSystem } from './BattleWeaponSkillSystem';
import { BattleEvents } from './BattleEvents';
import { BattleWaveRuntime } from './BattleWaveRuntime';
import { MONSTER_KILL_RICE_REWARD, EMERGENCY_KNOCKBACK_HAND_PRESS_SECONDS, EMERGENCY_KNOCKBACK_STEP_SECONDS, LEGACY_ENEMY_UNIT_ID, ENLIST_BASE_COST, ENLIST_COST_STEP, EMERGENCY_KNOCKBACK_STEP_REST_SECONDS, EMERGENCY_KNOCKBACK_STEP_PAUSE_SECONDS, EMERGENCY_KNOCKBACK_VISUAL_PADDING_SECONDS } from './BattleConstants';
import { BattleGridRules } from './BattleGridRules';
import { getBattleRouteIdentity } from './BattleRouteIdentity';
import { HERO_COMPOSE_MAINLINE_MAX_LEVEL } from './BattleHeroComposeExpTracker';
import { calculateHeroSkillDamage } from './HeroCombatStatsResolver';
import { calculateHeroWeaponOutputIncreasePercent } from './HeroWeaponOutputEstimator';
import { BattlePlayerStatBuffController } from './BattlePlayerStatBuffController';
import { BattleResultResolver } from './BattleResultResolver';
import { BattleRunConfigFactory } from './BattleRunConfigFactory';
import { getBattleCycleMoveSpeedMultiplier } from './BattleCycleScaling';
import { BattleSnapshotBuilder } from './BattleSnapshotBuilder';
import { BattleStatisticsTracker } from './BattleStatisticsTracker';
import { BattleSlowZoneController } from './BattleSlowZoneController';
import { BattleHeroComposeRuntimeTracker } from './BattleHeroComposeRuntimeTracker';
import { HYAKKI_YAGYO_MONSTER_ID, BattleHyakkiYagyoSystem } from './BattleHyakkiYagyoSystem';
import { ROUTE_GHOST_MONSTER_ID, BattleRouteGhostWaveSystem } from './BattleRouteGhostWaveSystem';
import { BattlePassiveMonsterTargetSelector } from './BattlePassiveMonsterTargetSelector';
import { MONSTER_SPAWN_JUMP_SECONDS, BattleMonsterMovementSystem } from './BattleMonsterMovementSystem';
import { BattleRoutePathfinder } from './BattleRoutePathfinder';
import { BattleRuntimeUnitStatsResolver } from './BattleRuntimeUnitStatsResolver';
import { UNIVERSAL_BOSS_MONSTER_ID, BattleUniversalBossWaveApplier } from './BattleUniversalBossWaveApplier';
import { BattleWeaponDropResolver } from './BattleWeaponDropResolver';
import { BattleDeityRuntimeEffects } from './BattleDeityRuntimeEffects';
import { BattleRuntimeRng } from './BattleRuntimeRng';
import { isBattleCallOutUnlockedForCycle } from './BattleCallOutConfig';
import { BattleCallOutWaveService } from './BattleCallOutWaveService';
import { isHuaguoshanDefenseRunConfig, HuaguoshanDefenseRules } from './HuaguoshanDefenseRules';
import { parseHuaguoshanPlayerUnitConfigId, createHuaguoshanPlayerUnitConfig, isHuaguoshanScalablePlayerUnitType, createNextHuaguoshanPlayerUnitConfig } from './HuaguoshanPlayerUnitScaling';
import { applyMonsterStunResistance, applyMonsterKnockbackResistance, applyMonsterSlowResistance } from './BattleMonsterControlResistance';
import { getDefaultBattleWeaponIdForHero, getBattleWeaponDefinition, canHeroEquipBattleWeapon, getBattleWeaponEquipScore } from './BattleWeaponCatalog';
import { createBattleMonsterRuntimeUnit, createBattleRuntimeUnit, cloneBattleRuntimeUnit, cloneBattleCore } from './BattleRuntimeUnitFactory';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { isBattleCallOutSystemEnabled, isHyakkiYagyoEnabled, isBossSurvivalMinionSpawns20260705Enabled } from './ReleaseFeatureFlags';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const i = cclegacy;
const r = BattleCombatSystem;
const s = BattleHitScheduler;
const a = BattleDynamicWaveFactory;
const o = BattleBossSkillSystem;
const l = BattleFactionSynergySystem;
const u = BattleWeaponSkillSystem;
const c = BattleEvents;
const h = BattleWaveRuntime;
const d = MONSTER_KILL_RICE_REWARD;
const p = EMERGENCY_KNOCKBACK_HAND_PRESS_SECONDS;
const g = EMERGENCY_KNOCKBACK_STEP_SECONDS;
const m = LEGACY_ENEMY_UNIT_ID;
const f = ENLIST_BASE_COST;
const v = ENLIST_COST_STEP;
const y = EMERGENCY_KNOCKBACK_STEP_REST_SECONDS;
const C = EMERGENCY_KNOCKBACK_STEP_PAUSE_SECONDS;
const S = EMERGENCY_KNOCKBACK_VISUAL_PADDING_SECONDS;
const M = BattleGridRules;
const k = getBattleRouteIdentity;
const U = HERO_COMPOSE_MAINLINE_MAX_LEVEL;
const w = calculateHeroSkillDamage;
const R = calculateHeroWeaponOutputIncreasePercent;
const B = BattlePlayerStatBuffController;
const P = BattleResultResolver;
const H = BattleRunConfigFactory;
const x = getBattleCycleMoveSpeedMultiplier;
const E = BattleSnapshotBuilder;
const T = BattleStatisticsTracker;
const b = BattleSlowZoneController;
const W = BattleHeroComposeRuntimeTracker;
const I = HYAKKI_YAGYO_MONSTER_ID;
const D = BattleHyakkiYagyoSystem;
const G = ROUTE_GHOST_MONSTER_ID;
const A = BattleRouteGhostWaveSystem;
const F = BattlePassiveMonsterTargetSelector;
const K = MONSTER_SPAWN_JUMP_SECONDS;
const _ = BattleMonsterMovementSystem;
const N = BattleRoutePathfinder;
const L = BattleRuntimeUnitStatsResolver;
const O = UNIVERSAL_BOSS_MONSTER_ID;
const Y = BattleUniversalBossWaveApplier;
const Z = BattleWeaponDropResolver;
const q = BattleDeityRuntimeEffects;
const J = BattleRuntimeRng;
const j = isBattleCallOutUnlockedForCycle;
const z = BattleCallOutWaveService;
const V = isHuaguoshanDefenseRunConfig;
const X = HuaguoshanDefenseRules;
const Q = parseHuaguoshanPlayerUnitConfigId;
const $ = createHuaguoshanPlayerUnitConfig;
const ee = isHuaguoshanScalablePlayerUnitType;
const te = createNextHuaguoshanPlayerUnitConfig;
const ne = applyMonsterStunResistance;
const ie = applyMonsterKnockbackResistance;
const re = applyMonsterSlowResistance;
const se = getDefaultBattleWeaponIdForHero;
const ae = getBattleWeaponDefinition;
const oe = canHeroEquipBattleWeapon;
const le = getBattleWeaponEquipScore;
const ue = createBattleMonsterRuntimeUnit;
const ce = createBattleRuntimeUnit;
const he = cloneBattleRuntimeUnit;
const de = cloneBattleCore;
const pe = BATTLE_TEST_CHAPTER_ID;
const ge = isBattleCallOutSystemEnabled;
const me = isHyakkiYagyoEnabled;
const fe = isBossSurvivalMinionSpawns20260705Enabled;

var ve = .05;
var ye = ["boss_skill_silence"];

export const MAX_BATTLE_SIMULATOR_DELTA_SECONDS = .05;

export class BattleSimulator {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        var n=this;
        this.units=[],this.unitsByUid=new Map,this.playerUnitsByCell=new Map,this.reservedPlayerHeroConfigIdByUid=new Map,this.levelConfig=void 0,this.mapConfig=void 0,this.waveGroup=null,this.playerCore=void 0,this.enemyCore=void 0,this.result="playing",this.rice=0,this.playerEnlistCount=0,this.playerHandDrawCount=0,this.nextUid=1,this.runConfig=null,this.rewardGold=0,this.rewardGoldMultiplier=1,this.globalMonsterSpeedMultiplier=1,this.runtimePlayerCoreInvincible=!1,this.monsterSpawnsPaused=!1,this.unlockedPlayerCells=new Set,this.runtimeBlockedPlayerCells=new Set,this.dynamicWaveFactory=void 0,this.huaguoshanDefenseRules=void 0,this.universalBossWaves=void 0,this.waveRuntime=void 0,this.combat=void 0,this.hitScheduler=void 0,this.bossSkills=void 0,this.weaponSkills=void 0,this.factionSynergies=void 0,this.deityRuntime=void 0,this.playerStatBuffs=new B,this.heroComposeRuntime=new W({
            getUnits:function(){
                return n.units
            },getReservedPlayerUnitUids:function(){
                return n.reservedPlayerHeroConfigIdByUid.keys()
            },getHeroRecipes:function(){
                return n.configs.getHeroRecipes()
            },getMaxLevel:function(){
                return n.getHeroComposeMaxLevel()
            },recordGroups:function(e,t){
                return n.statistics.recordHeroComposeGroups(e,n.waveRuntime.getBattleElapsedSeconds(),n.waveRuntime.getCurrentWaveIndex(),t)
            }
        }),this.statistics=new T,this.slowZones=new b,this.rng=new J,this.weaponDrops=new Z((function(){
            return n.nextRuleRandom()
        })),this.unitStats=void 0,this.routePathfinder=new N({
            getMap:function(){
                return n.mapConfig
            }
        }),this.emergencyKnockbackWaves=[],this.bossSurvivalMinionSpawns=null,this.activeHyakkiYagyoGhostCount=0,this.hyakkiYagyo=new D({
            getElapsedSeconds:function(){
                return n.waveRuntime.getBattleElapsedSeconds()
            },getCurrentWaveIndex:function(){
                return n.waveRuntime.getCurrentWaveIndex()
            },getTrialOrder:function(){
                var e,t,i,r;
                return Math.max(1,Math.floor(null!=(e=null!=(t=null==(i=n.runConfig)?void 0:i.trialOrder)?t:null==(r=n.runConfig)?void 0:r.difficulty)?e:1))
            },getMap:function(){
                return n.mapConfig
            },getWaveGroup:function(){
                return n.waveGroup
            },getHeroGroups:function(){
                return n.heroComposeRuntime.getGroups()
            },getPlayerCoreCell:function(){
                return n.playerCore.cell
            },findRoutePath:function(e,t){
                return n.routePathfinder.findRoutePath(e,t)
            },emitWarning:function(e){
                return n.events.emit(c.HyakkiYagyoWarning,e)
            },emitCancelled:function(){
                return n.events.emit(c.HyakkiYagyoCancelled,{

                })
            },emitWaveStarted:function(e){
                return n.emitHyakkiYagyoWaveChanged(e.waveIndex,e.waveTotal,e.isFinalWave)
            },spawnGhost:function(e,t){
                return n.spawnHyakkiYagyoGhost(e,t)
            }
        }),this.routeGhostWaves=new A({
            getElapsedSeconds:function(){
                return n.waveRuntime.getBattleElapsedSeconds()
            },getTrialOrder:function(){
                var e,t,i,r;
                return Math.max(1,Math.floor(null!=(e=null!=(t=null==(i=n.runConfig)?void 0:i.trialOrder)?t:null==(r=n.runConfig)?void 0:r.difficulty)?e:1))
            },getMap:function(){
                return n.mapConfig
            },getPlayerCoreCell:function(){
                return n.playerCore.cell
            },findRoutePath:function(e,t){
                return n.routePathfinder.findRoutePath(e,t)
            },random:function(){
                return n.nextRuleRandom()
            },spawnGhost:function(e,t){
                return n.spawnRouteGhost(e,t)
            }
        }),this.eventDisposers=[],this.movedUnitsScratch=[],this.updateTimings={
            lastInputDeltaSeconds:0,lastUpdateDeltaSeconds:0,clampedFrameCount:0,clampedDiscardedSeconds:0,maxTotalMs:0,maxPlayerStatBuffsMs:0,maxSlowZonesMs:0,maxBossSkillsMs:0,maxWaveSpawnsMs:0,maxHitSchedulerMs:0,maxWeaponSkillsMs:0,maxFactionSynergiesMs:0,maxEnemyMovementMs:0,maxCombatMs:0,maxCheckResultMs:0
        },this.monsterMovement=new _({
            getUnits:function(){
                return n.units
            },getMovedUnitsScratch:function(){
                return n.movedUnitsScratch
            },getUnitTargetCore:function(e){
                return n.getUnitTargetCore(e)
            },damageCore:function(e,t,i){
                return n.combat.damageCore(e,t,i)
            },getSpeedMultiplier:function(e){
                return n.getMonsterSpeedMultiplier(e)
            },emitUnitsMoved:function(){
                return n.events.emit(c.UnitsMoved,n.unitsMovedPayload)
            },emitMonsterSpawnJumpStarted:function(e){
                return n.events.emit(c.MonsterSpawnJumpStarted,{
                    unitUid:e.uid,monsterLabel:e.monsterLabel
                })
            }
        }),this.passiveTargets=new F({
            getUnits:function(){
                return n.units
            },getPlayerCoreCell:function(){
                return n.playerCore.cell
            },isBossMonster:function(e){
                return n.isBossRuntimeUnit(e)
            }
        }),this.unitsMovedPayload={
            units:this.movedUnitsScratch
        },this.configs=e,this.events=t,this.unitStats=new L({
            configs:e,isHeroComposeAttacker:function(e){
                return n.isHeroComposeAttacker(e)
            },getHeroComposeGroupIdByUnit:function(e){
                return n.getHeroComposeGroupIdByUnit(e)
            },getHeroComposeHeroUnitIdByUnit:function(e){
                return n.getHeroComposeHeroUnitIdByUnit(e)
            },getHeroComposeLevel:function(e){
                return n.getHeroComposeExp(e).level
            },getHeroComposeWeapon:function(e){
                var t,i;
                return null!=(t=null==(i=n.weaponSkills)?void 0:i.getEquippedWeapon(e))?t:null
            },getPlayerAttackMultiplier:function(e){
                return n.playerStatBuffs.getAttackMultiplier(e.type)
            },getPlayerAttackSpeedMultiplier:function(){
                return n.playerStatBuffs.getAttackSpeedMultiplier()
            },getPlayerRangeBonus:function(){
                return n.playerStatBuffs.getRangeBonus()
            }
        }),this.dynamicWaveFactory=new a(e),this.huaguoshanDefenseRules=new X(e),this.universalBossWaves=new Y(e),this.waveRuntime=new h({
            getMap:function(){
                return n.mapConfig
            },getWaveGroup:function(){
                return n.waveGroup
            },hasActivePlayerTargetMonsters:function(){
                return n.hasActivePlayerTargetMonsters()
            },getSpawnTargetSide:function(e){
                return n.getMonsterTargetCoreForSpawn(e).side
            },emitWaveChanged:function(e,t,i,r){
                return n.emitWaveChanged(e,t,i,r)
            },showMonsterSpawnWarning:function(e,t){
                return n.showMonsterSpawnWarning(e,t)
            },spawnMonsterWaveEvent:function(e,t){
                return n.spawnMonsterWaveEvent(e,t)
            },markWaveFullySpawned:function(e){
                return n.statistics.recordWaveFullySpawned(e,n.waveRuntime.getBattleElapsedSeconds())
            },updateLegacyEnemySpawns:function(e){
                return n.updateLegacyEnemySpawns(e)
            }
        }),this.combat=new r({
            getUnits:function(){
                return n.units
            },getUnit:function(e){
                return n.findUnit(e)
            },getPlayerCore:function(){
                return n.playerCore
            },getEnemyCore:function(){
                return n.enemyCore
            },removeUnit:function(e){
                return n.removeUnit(e)
            },addRice:function(e){
                return n.addRice(e)
            },isHeroComposeAttacker:function(e){
                return n.isHeroComposeAttacker(e)
            },isPlayerUnitDisabled:function(e){
                return n.isPlayerUnitDisabled(e)
            },recordHeroComposeDamage:function(e,t,i){
                return n.recordHeroComposeDamage(e,t,i)
            },awardHeroComposeKillExp:function(e,t){
                return n.awardHeroComposeKillExp(e,t)
            },getUnitAttack:function(e){
                return n.getEffectiveUnitAttack(e)
            },getUnitRange:function(e){
                return n.getEffectiveUnitRange(e)
            },getUnitAttackSpeed:function(e){
                return n.getEffectiveUnitAttackSpeed(e)
            },getUnitAttackType:function(e){
                return n.getEffectiveUnitAttackType(e)
            },getHeroComposeHeroUnitId:function(e){
                return n.getHeroComposeHeroUnitIdByUnit(e.uid)
            },getUnitPierceCount:function(e){
                return n.getEffectiveUnitPierceCount(e)
            },getUnitSplashRadius:function(e){
                return n.getEffectiveUnitSplashRadius(e)
            },getUnitCritChance:function(e){
                return n.getEffectiveUnitCritChance(e)
            },getUnitCritMultiplier:function(e){
                return n.getEffectiveUnitCritMultiplier(e)
            },getHeroWeaponId:function(e){
                var t,i,r=n.getHeroComposeGroupIdByUnit(e.uid);
                return r&&null!=(t=null==(i=n.weaponSkills)?void 0:i.getEquippedWeapon(r))?t:null
            },isBossMonster:function(e){
                return n.isBossRuntimeUnit(e)
            },random:function(){
                return n.nextRuleRandom()
            },shouldPreventPlayerCoreDamage:function(){
                var e;
                return n.runtimePlayerCoreInvincible||(null==(e=n.runConfig)?void 0:e.chapterId)===pe
            },scheduleAreaHit:function(e,t){
                return n.hitScheduler.scheduleAreaHit(e,t)
            }
        },t),this.hitScheduler=new s({
            getUnits:function(){
                return n.units
            },getUnit:function(e){
                return n.findUnit(e)
            },getCombatSystem:function(){
                return n.combat
            }
        }),this.deityRuntime=new q({
            getResult:function(){
                return n.result
            },getPlayerCoreCell:function(){
                return n.playerCore.cell
            },selectNearestMonsters:function(e){
                return n.passiveTargets.selectNearest(e)
            },getUnitByUid:function(e){
                return n.findUnit(e)
            },cloneUnit:function(e){
                return n.cloneUnit(e)
            },applyDirectDamage:function(e,t,i,r){
                return n.combat.applyDirectDamage(e,t,i,r)
            },applyStunToMonster:function(e,t,i,r,s){
                return n.combat.applyStunToMonster(e,t,i,r,s)
            },checkResult:function(){
                return n.checkResult()
            }
        }),this.bossSkills=new o(e,t,{
            getUnits:function(){
                return n.units
            },getRunConfig:function(){
                return n.runConfig
            },getCurrentWaveIndex:function(){
                return n.waveRuntime.getCurrentWaveIndex()
            },getCoveredPlayerCellCount:function(){
                return n.runtimeBlockedPlayerCells.size
            },isBossRuntimeUnit:function(e){
                return n.isBossRuntimeUnit(e)
            },isHeroComposeAttacker:function(e){
                return n.isHeroComposeAttacker(e)
            },getHeroComposeCellsByUnit:function(e){
                return n.getHeroComposeCellsByUnit(e)
            },getUnitAttack:function(e){
                return n.getEffectiveUnitAttack(e)
            },random:function(){
                return n.nextRuleRandom()
            },pickBossCoverTarget:function(e,t){
                return n.pickBossCoverTarget(e,t)
            },coverBossTargetCell:function(e){
                return n.coverBossTargetCell(e)
            },spawnBossMinions:function(e,t,i,r,s){
                return n.spawnBossMinions(e,t,i,r,s)
            }
        }),this.weaponSkills=new u({
            getUnits:function(){
                return n.units
            },getUnit:function(e){
                return n.findUnit(e)
            },getMap:function(){
                var e;
                return null!=(e=n.mapConfig)?e:null
            },getMonsterRouteGridPath:function(){
                return n.getMonsterRouteGridPath()
            },getComposeGroups:function(){
                return n.getHeroComposeGroups()
            },getCombatSystem:function(){
                return n.combat
            },getUnitAttack:function(e){
                return n.getEffectiveUnitAttack(e)
            },getUnitRange:function(e){
                return n.getEffectiveUnitRange(e)
            },getHeroComposeLevel:function(e){
                return n.getHeroComposeExp(e).level
            },isPlayerUnitDisabled:function(e){
                return n.isPlayerUnitDisabled(e)
            },calculateHeroSkillDamage:function(e,t,i,r){
                return w({
                    baseDamage:i,attackMultiplier:r,heroAttack:n.getEffectiveUnitAttack(t),heroLevel:n.getHeroComposeExp(e).level
                })
            },isUnitSilenced:function(e){
                return n.isUnitSilenced(e)
            },emitEvent:function(e,n){
                return t.emit(e,n)
            }
        }),this.factionSynergies=new l({
            getUnits:function(){
                return n.units
            },getComposeGroups:function(){
                return n.getHeroComposeGroups()
            },getCombatSystem:function(){
                return n.combat
            },getUnitAttack:function(e){
                return n.getEffectiveUnitAttack(e)
            },awardHeroComposeExpByHeroIds:function(e,t){
                return n.awardHeroComposeExpByHeroIds(e,t)
            },applyPlayerAttackBuff:function(e,t){
                return n.applyPlayerStatBuff({
                    attackMultiplier:e,durationSeconds:t
                })
            },applyRouteSlowZone:function(e,t){
                return n.applyFactionRouteSlowZone(e,t)
            },knockbackMonstersOnRoute:function(e){
                return n.knockbackMonstersOnRoute(e)
            }
        },t),this.bindEvent(c.WeaponSkillTriggered,(function(e){
            n.onWeaponSkillTriggered(e)
        })),this.bindStatisticsEvents()
    }
    dispose() {
        this.combat.dispose(),this.weaponSkills.clearTimers(),this.hitScheduler.clear();
        for(var e,n=this.eventDisposers.splice(0,this.eventDisposers.length),i=t(n.reverse()); !(e=i()).done;
        ){
            var r=e.value;
            r()
        }
    }
    start(e,t,n) {
        var i,r,s,a;
        if(!n)throw new Error("BattleSimulator requires dynamic runConfig. Static battle levels were removed: "+e);
        this.runConfig=null!=n?n:null,this.rng.reset(n.seed,17),this.levelConfig=H.createDynamicLevelConfig(n),this.mapConfig=null!=t?t:this.configs.getMap(this.levelConfig.mapId),this.units.length=0,this.passiveTargets.clear(),this.unitsByUid.clear(),this.playerUnitsByCell.clear(),this.reservedPlayerHeroConfigIdByUid.clear(),this.result="playing",this.rice=H.getInitialRice(this.levelConfig),this.slowZones.reset(),this.bossSkills.reset(),this.waveGroup=V(n)?this.huaguoshanDefenseRules.createWaveGroup(n):this.dynamicWaveFactory.createWaveGroup(n),V(n)||(this.waveGroup=this.universalBossWaves.apply(this.waveGroup,this.runConfig)),this.rewardGold=this.runConfig?H.calculateRewardGold(this.runConfig):this.levelConfig.rewardGoldWin,this.rewardGoldMultiplier=1,this.waveRuntime.reset(),this.playerEnlistCount=0,this.playerHandDrawCount=0,this.nextUid=1,this.unlockedPlayerCells.clear(),this.runtimeBlockedPlayerCells.clear(),this.globalMonsterSpeedMultiplier=1,this.runtimePlayerCoreInvincible=!1,this.playerStatBuffs.reset(),this.heroComposeRuntime.clear(),this.combat.reset(),this.hitScheduler.clear(),this.weaponSkills.reset(),this.factionSynergies.reset(),this.hyakkiYagyo.reset(),this.activeHyakkiYagyoGhostCount=0,this.routeGhostWaves.reset(),this.bossSurvivalMinionSpawns=null,this.monsterSpawnsPaused=!1,this.emergencyKnockbackWaves.length=0,this.statistics.reset({
            runConfig:n,waveGroup:this.waveGroup,initialRice:this.rice
        }),this.resetUpdateTimingMetrics(!0),this.playerCore={
            side:"player",hp:this.levelConfig.playerCoreHp,maxHp:this.levelConfig.playerCoreHp,cell:this.mapConfig.playerCoreCell
        },this.enemyCore={
            side:"enemy",hp:this.levelConfig.enemyCoreHp,maxHp:this.levelConfig.enemyCoreHp,cell:this.mapConfig.enemyCoreCell
        },this.events.emit(c.BattleStarted,this.getSnapshot()),this.events.emit(c.RiceChanged,{
            rice:this.rice
        }),this.emitWaveChanged(Math.max(1,this.waveRuntime.getCurrentWaveIndex()),null!=(i=null==(r=this.waveGroup)?void 0:r.events.length)?i:0,null!=(s=null==(a=this.waveGroup)?void 0:a.id)?s:"",!1,!1)
    }
    setMonsterSpawnsPaused(e) {
        this.monsterSpawnsPaused=e
    }
    areMonsterSpawnsPaused() {
        return this.monsterSpawnsPaused
    }
    update(e,t) {
        var n=this;
        if(void 0===t&&(t=!1),"playing"===this.result){
            var i=Math.max(0,e),r=Math.min(i,ve);
            if(this.recordUpdateDelta(i,r),t){
                var s=this.nowMs();
                return this.measureUpdateStage("maxPlayerStatBuffsMs",(function(){
                    return n.playerStatBuffs.update(r)
                })),this.measureUpdateStage("maxSlowZonesMs",(function(){
                    return n.slowZones.update(r)
                })),this.measureUpdateStage("maxBossSkillsMs",(function(){
                    return n.bossSkills.update(r)
                })),this.measureUpdateStage("maxWaveSpawnsMs",(function(){
                    return n.updateWaveSpawns(r)
                })),this.measureUpdateStage("maxHitSchedulerMs",(function(){
                    return n.hitScheduler.update(r)
                })),this.measureUpdateStage("maxWeaponSkillsMs",(function(){
                    return n.weaponSkills.update(r)
                })),this.measureUpdateStage("maxFactionSynergiesMs",(function(){
                    return n.factionSynergies.update(r)
                })),this.measureUpdateStage("maxEnemyMovementMs",(function(){
                    return n.updateEnemyMovement(r)
                })),this.updateEmergencyKnockbackWaves(r),this.measureUpdateStage("maxCombatMs",(function(){
                    return n.combat.update(r)
                })),this.measureUpdateStage("maxCheckResultMs",(function(){
                    return n.checkResult()
                })),void(this.updateTimings.maxTotalMs=Math.max(this.updateTimings.maxTotalMs,this.elapsedMsSince(s)))
            }this.playerStatBuffs.update(r),this.slowZones.update(r),this.bossSkills.update(r),this.updateWaveSpawns(r),this.hitScheduler.update(r),this.weaponSkills.update(r),this.factionSynergies.update(r),this.updateEnemyMovement(r),this.updateEmergencyKnockbackWaves(r),this.combat.update(r),this.checkResult()
        }
    }
    setHeroComposeWeapon(e,t) {
        this.weaponSkills.setEquippedWeapon(e,t)
    }
    getHeroComposeExp(e) {
        return this.heroComposeRuntime.getExp(e)
    }
    getHeroComposeWeapon(e) {
        return this.weaponSkills.getEquippedWeapon(e)
    }
    getActiveHeroUnitIds() {
        return Array.from(new Set(this.heroComposeRuntime.getGroups().map((function(e){
            return e.recipe.heroUnitId
        })).filter((function(e){
            return e.length>0
        }))))
    }
    getHeroComposeMaxLevel() {
        return U
    }
    levelUpHeroComposeGroup(e) {
        var t=this.getHeroComposeExp(e);
        if(t.level>=this.getHeroComposeMaxLevel())return!1;
        var n=Math.max(1,t.nextLevelExp-t.currentExp);
        return!!this.heroComposeRuntime.awardFlatExpByGroupId(e,n)&&(this.events.emit(c.HeroComposeLevelChanged,{

        }),!0)
    }
    awardHeroComposeGroupExp(e,t) {
        return!(this.getHeroComposeExp(e).level>=this.getHeroComposeMaxLevel())&&(this.heroComposeRuntime.awardFlatExpByGroupId(e,t)&&this.events.emit(c.HeroComposeLevelChanged,{

        }),!0)
    }
    getRuntimeMetrics() {
        for(var e,n=0,i=0,r=t(this.units); !(e=r()).done;
        ){
            var s=e.value;
            "player"===s.side?n+=1:"monster"===s.side&&(i+=1)
        }var a=this.combat.getRuntimeMetrics();
        return{
            result:this.result,unitCount:this.units.length,playerUnitCount:n,monsterUnitCount:i,waveIndex:this.waveRuntime.getCurrentWaveIndex(),elapsedSeconds:this.waveRuntime.getBattleElapsedSeconds(),weaponSkillTimerCount:this.weaponSkills.getActiveTimerCount(),scheduledHitCount:this.hitScheduler.getPendingHitCount(),pendingCombatHitCount:a.pendingCombatHitCount,combatAttackBudgetDeniedTotal:a.attackBudgetDeniedTotal,combatPendingHitBudgetDeniedTotal:a.pendingHitBudgetDeniedTotal,updateTimings:this.consumeUpdateTimingMetrics()
        }
    }
    getTopBasicHandDamageSource() {
        return this.statistics.getTopBasicHandDamageSource()
    }
    getTopDamageSource() {
        return this.statistics.getTopDamageSource()
    }
    getDamageSourceRanking(e) {
        return void 0===e&&(e=8),this.statistics.getDamageSourceRanking(e)
    }
    recordUpdateDelta(e,t) {
        this.updateTimings.lastInputDeltaSeconds=e,this.updateTimings.lastUpdateDeltaSeconds=t;
        var n=e-t;
        n<=1e-6||(this.updateTimings.clampedFrameCount+=1,this.updateTimings.clampedDiscardedSeconds+=n)
    }
    measureUpdateStage(e,t) {
        var n=this.nowMs();
        t(),this.updateTimings[e]=Math.max(this.updateTimings[e],this.elapsedMsSince(n))
    }
    consumeUpdateTimingMetrics() {
        var e=n({

        },this.updateTimings);
        return this.resetUpdateTimingMetrics(!1),e
    }
    resetUpdateTimingMetrics(e) {
        e&&(this.updateTimings.lastInputDeltaSeconds=0,this.updateTimings.lastUpdateDeltaSeconds=0),this.updateTimings.clampedFrameCount=0,this.updateTimings.clampedDiscardedSeconds=0,this.updateTimings.maxTotalMs=0,this.updateTimings.maxPlayerStatBuffsMs=0,this.updateTimings.maxSlowZonesMs=0,this.updateTimings.maxBossSkillsMs=0,this.updateTimings.maxWaveSpawnsMs=0,this.updateTimings.maxHitSchedulerMs=0,this.updateTimings.maxWeaponSkillsMs=0,this.updateTimings.maxFactionSynergiesMs=0,this.updateTimings.maxEnemyMovementMs=0,this.updateTimings.maxCombatMs=0,this.updateTimings.maxCheckResultMs=0
    }
    nowMs() {
        var e,t=null==(e=globalThis.performance)?void 0:e.now;
        return t?t.call(globalThis.performance):Date.now()
    }
    elapsedMsSince(e) {
        return Math.max(0,this.nowMs()-e)
    }
    awardHeroComposeKillExp(e,t) {
        this.heroComposeRuntime.awardKillExp(e,t)&&this.events.emit(c.HeroComposeLevelChanged,{

        })
    }
    bindEvent(e,t) {
        this.eventDisposers.push(this.events.on(e,t))
    }
    bindStatisticsEvents() {
        var e=this;
        this.bindEvent(c.UnitSummoned,(function(t){
            var n=t.unit;
            "player"===n.side&&e.statistics.recordPlayerUnitSummoned(n,e.waveRuntime.getBattleElapsedSeconds())
        })),this.bindEvent(c.UnitHit,(function(t){
            var n=t.attacker,i=t.target,r=t.damage,s=t.critical,a=t.stunned,o=t.statisticsSource;
            e.statistics.recordDamageToMonster(n,i,r,e.waveRuntime.getBattleElapsedSeconds(),!0===s,!0===a,o)
        })),this.bindEvent(c.UnitKilled,(function(t){
            var n=t.attacker,i=t.target,r=t.riceReward,s=t.statisticsSource;
            e.statistics.recordMonsterKilled(n,i,null!=r?r:0,e.waveRuntime.getBattleElapsedSeconds(),s),e.tryDropWeapon(n,i),e.tryWinAfterFinalBossKilled(i)
        })),this.bindEvent(c.CoreDamaged,(function(t){
            var n=t.core,i=t.damage,r=t.attacker;
            "player"===n.side&&e.statistics.recordMonsterLeaked(r,i,e.waveRuntime.getBattleElapsedSeconds())
        })),this.bindEvent(c.WeaponSkillTriggered,(function(t){
            e.statistics.recordWeaponSkillTriggered(t,e.waveRuntime.getBattleElapsedSeconds())
        })),this.bindEvent(c.FactionSynergyTriggered,(function(t){
            e.statistics.recordFactionSynergyTriggered(t,e.waveRuntime.getBattleElapsedSeconds())
        }))
    }
    recordHeroComposeDamage(e,t,n) {
        this.heroComposeRuntime.recordDamage(e,t,n)
    }
    awardHeroComposeExpByHeroIds(e,t) {
        this.heroComposeRuntime.awardFlatExpByHeroIds(e,t)&&this.events.emit(c.HeroComposeLevelChanged,{

        })
    }
    getHeroComposeGroupIdByUnit(e) {
        return this.heroComposeRuntime.getGroupIdByUnit(e)
    }
    getHeroComposeHeroUnitIdByUnit(e) {
        return this.heroComposeRuntime.getHeroUnitIdByUnit(e)
    }
    getHeroComposeCellsByUnit(e) {
        var t,i=this.heroComposeRuntime.getGroupIdByUnit(e);
        if(!i)return[];
        var r=this.heroComposeRuntime.getGroups().find((function(e){
            return e.groupId===i
        }));
        return null!=(t=null==r?void 0:r.cells.map((function(e){
            return n({

            },e)
        })))?t:[]
    }
    summonPlayerUnit(e,t) {
        if("playing"!==this.result)return null;
        var n=this.configs.getUnit(e);
        return!this.canPlacePlayerUnit(t)||this.rice<n.riceCost?null:(this.rice-=n.riceCost,this.events.emit(c.RiceChanged,{
            rice:Math.floor(this.rice)
        }),this.createUnit(n,"player",t))
    }
    placePlayerUnitFromHand(e,t,n) {
        return"playing"===this.result&&this.canPlacePlayerUnit(t)?this.createPlayerUnitFromHand(e,t,n):null
    }
    canPlacePlayerUnitFromHand(e) {
        return"playing"===this.result&&this.canPlacePlayerUnit(e)
    }
    countPlaceablePlayerCells() {
        var e=this.mapConfig;
        if(!e)return 0;
        for(var t=0,n=0; n<e.height;
        n+=1)for(var i=0; i<e.width;
        i+=1)this.canPlacePlayerUnit({
            x:i,y:n
        })&&(t+=1);
        return t
    }
    mergeHandUnitIntoPlayerUnit(e,t) {
        if("playing"!==this.result)return null;
        var n=this.findPlayerUnitAtCell(t);
        if(!n||this.isPlayerUnitDisabled(n))return null;
        var i=this.getPlayerUnitConfigForCurrentRun(e);
        if(i.type!==n.type||i.level!==n.level||!i.mergeTo)return null;
        var r=this.getMergedPlayerUnitConfigForCurrentRun(i,n);
        if(!this.canCreateMergedUnit(r))return null;
        this.removeUnit(n.uid);
        var s=this.createUnit(r,"player",n.cell);
        return this.events.emit(c.UnitMerged,{
            sourceUid:0,targetUid:n.uid,unit:s
        }),s
    }
    replacePlayerUnitFromHand(e,t,i) {
        if("playing"!==this.result)return null;
        var r=this.findUnit(t);
        if(!r||"player"!==r.side||this.isPlayerUnitDisabled(r))return null;
        if(!this.canRestorePlayerHeroFromHand(e,i))return null;
        var s=n({

        },r.cell),a=this.cloneUnit(r);
        this.reservePlayerHeroIdentity(r),this.removeUnit(r.uid);
        var o=this.createPlayerUnitFromHand(e,s,i);
        return o?{
            removedUnit:a,placedUnit:o
        }:null
    }
    canMergeHandUnitIntoPlayerUnit(e,t) {
        var n=this.findPlayerUnitAtCell(t);
        if(!n||this.isPlayerUnitDisabled(n))return!1;
        var i=this.getPlayerUnitConfigForCurrentRun(e);
        return!(i.type!==n.type||i.level!==n.level||!i.mergeTo)&&this.canCreateMergedUnit(this.getMergedPlayerUnitConfigForCurrentRun(i,n))
    }
    getUnit(e) {
        var t=this.findUnit(e);
        return t?this.cloneUnit(t):null
    }
    removePlayerUnitToHand(e) {
        var t=this.findUnit(e);
        if(!t||"player"!==t.side||this.isPlayerUnitDisabled(t))return null;
        var n=this.cloneUnit(t);
        return this.reservePlayerHeroIdentity(t),this.removeUnit(e),n
    }
    replaceBoardUnitWithHand(e,t,i,r) {
        if(void 0===r&&(r=!1),"playing"!==this.result)return null;
        var s=this.findUnit(e);
        if(!s||"player"!==s.side||this.isPlayerUnitDisabled(s))return null;
        if(!this.canRestorePlayerHeroFromHand(t,i))return null;
        var a=n({

        },s.cell),o=this.cloneUnit(s);
        r&&this.reservePlayerHeroIdentity(s),this.removeUnit(e);
        var l=this.createPlayerUnitFromHand(t,a,i);
        return l?{
            removedUnit:o,placedUnit:l
        }:null
    }
    discardPlayerHeroFromHand(e,t) {
        return void 0!==t&&(this.reservedPlayerHeroConfigIdByUid.get(t)===e&&(this.reservedPlayerHeroConfigIdByUid.delete(t),this.markHeroComposeAttackersDirty(),!0))
    }
    upgradePlayerUnit(e) {
        if("playing"!==this.result)return null;
        var t=this.findUnit(e);
        if(!t||"player"!==t.side||"soldier"!==t.unitClass||this.isPlayerUnitDisabled(t))return null;
        var i=this.getPlayerUnitConfigForCurrentRun(t.configId);
        if(!i.mergeTo)return null;
        var r=this.getMergedPlayerUnitConfigForCurrentRun(i,t);
        if(!this.canCreateMergedUnit(r))return null;
        var s=t.uid,a=n({

        },t.cell);
        this.removeUnit(s);
        var o=this.createUnit(r,"player",a);
        return this.events.emit(c.UnitMerged,{
            sourceUid:0,targetUid:s,unit:o
        }),this.cloneUnit(o)
    }
    getPlayerUnitAtCell(e) {
        var t=this.findPlayerUnitAtCell(e);
        return t?this.cloneUnit(t):null
    }
    canMovePlayerUnitToCell(e,t) {
        var n=this.findUnit(e);
        return!(!n||"player"!==n.side||this.isPlayerUnitDisabled(n))&&this.canPlacePlayerUnit(t,e)
    }
    movePlayerUnitToCell(e,t) {
        if("playing"!==this.result)return null;
        var i=this.findUnit(e);
        return i&&"player"===i.side&&!this.isPlayerUnitDisabled(i)&&this.canPlacePlayerUnit(t,e)?(this.playerUnitsByCell.delete(M.key(i.cell)),i.cell=n({

        },t),i.position=n({

        },t),this.playerUnitsByCell.set(M.key(i.cell),i),this.markHeroComposeAttackersDirty(),this.events.emit(c.UnitMoved,{
            unit:i
        }),this.cloneUnit(i)):null
    }
    unlockPlayerCell(e) {
        var t=M.key(e);
        this.unlockedPlayerCells.has(t)||(this.unlockedPlayerCells.add(t),this.events.emit(c.CellUnlocked,{
            cell:e
        }))
    }
    getCoveredPlayerCells() {
        return Array.from(this.runtimeBlockedPlayerCells).map((function(e){
            return M.parseKey(e)
        }))
    }
    isPlayerCellCovered(e) {
        return this.runtimeBlockedPlayerCells.has(M.key(e))
    }
    clearCoveredPlayerCell(e) {
        var t=M.key(e);
        if(!this.runtimeBlockedPlayerCells.has(t))return!1;
        this.runtimeBlockedPlayerCells.delete(t),this.unlockPlayerCell(e),this.markHeroComposeAttackersDirty(),this.emitCoveredPlayerCellsChanged();
        var n=this.findPlayerUnitAtCell(e);
        return n&&this.events.emit(c.UnitMoved,{
            unit:this.cloneUnit(n)
        }),!0
    }
    isPlayerCellEnabled(e) {
        var t,n=M.key(e);
        return!this.runtimeBlockedPlayerCells.has(n)&&(this.unlockedPlayerCells.has(n)||!0===(null==(t=this.mapConfig.startingEmptyCells)?void 0:t.some((function(t){
            return M.sameCell(t,e)
        }))))
    }
    setRuntimePlayerCellsBlocked(e,n) {
        for(var i,r=!1,s=t(e); !(i=s()).done;
        ){
            var a=i.value,o=M.key(a);
            n?(r=!this.runtimeBlockedPlayerCells.has(o)||r,this.runtimeBlockedPlayerCells.add(o)):(r=this.runtimeBlockedPlayerCells.has(o)||r,this.runtimeBlockedPlayerCells.delete(o),this.unlockPlayerCell(a))
        }r&&(this.markHeroComposeAttackersDirty(),this.emitCoveredPlayerCellsChanged())
    }
    setRuntimePlayerCoreInvincible(e) {
        this.runtimePlayerCoreInvincible=e
    }
    spawnRuntimeMonsterEvent(e,t) {
        return"playing"!==this.result?null:this.cloneUnit(this.spawnMonster(this.configs.getMonster(e.monsterId),e,t))
    }
    replaceRuntimeWave(e) {
        this.waveRuntime.replacePendingMonsterWave(e)
    }
    removeRuntimeUnit(e) {
        this.removeUnit(e)
    }
    forceNextWave() {
        return"playing"===this.result&&this.waveRuntime.forceAdvanceToNextWave()
    }
    forceFinalWaveByCallOut(e) {
        var t;
        if(!ge()||!j(null==(t=this.runConfig)?void 0:t.currentCycle)||"playing"!==this.result||!this.waveGroup||0===this.waveGroup.events.length)return!1;
        var n=z.getFinalWaveEventIndex(this.waveGroup);
        return!(n<0||this.waveRuntime.getCurrentWaveIndex()>=n+1)&&(this.waveGroup=z.applyFinalWaveHpMultiplier(this.waveGroup,n,e),this.bossSurvivalMinionSpawns=null,this.waveRuntime.forceAdvanceToWaveIndex(n+1))
    }
    trySpendRice(e,t) {
        var n;
        void 0===t&&(t={

        });
        var i=null!=e?e:this.getNextPlayerEnlistCost(),r=null==(n=t.countAsPlayerEnlist)||n;
        return"playing"===this.result&&(!(this.rice<i)&&(this.rice-=i,this.playerHandDrawCount+=1,r&&(this.playerEnlistCount+=1),this.events.emit(c.RiceChanged,{
            rice:Math.floor(this.rice)
        }),this.statistics.recordHandDraw(i,this.playerHandDrawCount,this.rice,this.waveRuntime.getBattleElapsedSeconds()),!0))
    }
    grantRice(e) {
        "playing"===this.result&&this.addRice(e)
    }
    applyPlayerStatBuff(e) {
        "playing"===this.result&&this.playerStatBuffs.add(e)
    }
    grantPlayerCoreHp(e) {
        return"playing"!==this.result||e<=0?null:(this.playerCore.maxHp+=e,this.playerCore.hp=Math.min(this.playerCore.maxHp,this.playerCore.hp+e),this.cloneCore(this.playerCore))
    }
    applyRewardGoldMultiplier(e) {
        return"playing"!==this.result||!Number.isFinite(e)||e<=0||(this.rewardGoldMultiplier*=e,this.rewardGold=Math.max(0,Math.floor(this.rewardGold*e))),this.rewardGold
    }
    applyGlobalMonsterSpeedMultiplier(e) {
        return"playing"!==this.result||!Number.isFinite(e)||e<=0||(this.globalMonsterSpeedMultiplier=Math.max(.2,this.globalMonsterSpeedMultiplier*e)),this.globalMonsterSpeedMultiplier
    }
    stunRandomMonsters(e,t,n,i,r) {
        if("playing"!==this.result||e<=0||t<=0||this.nextRuleRandom()>n)return[];
        var s=this.passiveTargets.selectNearest(!1);
        if(0===s.length)return[];
        for(var a=[],o=0; o<s.length&&a.length<e;
        o+=1){
            var l,u,h=s[o];
            if(null==(l=h.immuneTags)||!l.includes("stun")){
                var d=ne(h,t);
                d<=0||(h.stunTimer=Math.max(null!=(u=h.stunTimer)?u:0,d),h.stunEffect="Passive_dfz"===r?"shenfeng":"Passive_kxs"===r?"kunxian":"dizzy",a.push(this.cloneUnit(h)))
            }
        }if(s.length=0,0===a.length)return[];
        for(var p=0,g=a; p<g.length;
        p++){
            var m=g[p];
            this.events.emit(c.BattleItemTriggered,{
                itemId:r,effect:"stun",target:m,label:i
            })
        }return this.events.emit(c.UnitsMoved,{
            units:a
        }),a
    }
    absorbRandomMonster(e) {
        var t;
        if("playing"!==this.result)return null;
        var n=this.passiveTargets.selectNearest(!0);
        if(0===n.length)return null;
        var i=null!=(t=n[0])?t:null;
        if(n.length=0,!i)return null;
        var r=this.cloneUnit(i),s=this.getMonsterKillRiceReward(r);
        return this.addRice(s),this.statistics.recordBattleItemKill(e,r,s,this.waveRuntime.getBattleElapsedSeconds()),this.removeUnit(i.uid),this.events.emit(c.BattleItemTriggered,{
            itemId:e,effect:"absorb",target:r,riceReward:s
        }),r
    }
    tryTriggerZhaohunBanner(e,n,i) {
        var r=this;
        if("playing"!==this.result)return null;
        var s=this.findZhaohunBannerPressureRouteKey(n,i);
        if(!s)return null;
        var a=this.units.filter((function(e){
            return r.canZhaohunBannerAffectMonster(e)&&r.getMonsterRouteKey(e)===s
        }));
        if(0===a.length)return null;
        for(var o,l=this.createItemDamageSource(e),u={
            key:"item:"+e,label:e,category:"item"
        },h=[],d=[],p=t(a); !(o=p()).done;
        ){
            var g,m=o.value;
            if(!(m.hp<=0)){
                var f=this.cloneUnit(m);
                this.events.emit(c.BattleItemTriggered,{
                    itemId:e,effect:"execute",target:f,label:"斩杀"
                }),d.push(f),this.combat.applyDirectDamage(l,m,m.hp+Math.max(0,null!=(g=m.shieldHp)?g:0),u)
            }
        }return 0===h.length&&0===d.length?null:(this.checkResult(),{
            damaged:h,executed:d
        })
    }
    strikeNearestMonstersByDeity(e,t,n,i,r) {
        return void 0===n&&(n="lei_bu_tian_jun"),void 0===i&&(i="雷部天君"),void 0===r&&(r=!1),this.deityRuntime.strikeNearestMonsters(n,i,e,t,r)
    }
    immobilizeNearestMonstersByDeity(e,t,n,i) {
        return this.deityRuntime.immobilizeNearestMonsters(n,i,e,t)
    }
    executeLowHpMonsterByDeity(e,t,n,i) {
        return this.deityRuntime.executeLowHpMonster(n,i,e,t)
    }
    getMonsterKillRiceReward(e) {
        var t;
        return Number.isFinite(e.riceReward)?Math.max(0,Math.floor(null!=(t=e.riceReward)?t:0)):"鬼"===e.monsterLabel?3:"妖"===e.monsterLabel?6:"精"===e.monsterLabel?3:d
    }
    getNextPlayerEnlistCost() {
        return this.getEnlistCost(this.playerEnlistCount)
    }
    getResult() {
        return this.result
    }
    getRice() {
        return this.rice
    }
    getCurrentWaveIndex() {
        return this.waveRuntime.getCurrentWaveIndex()
    }
    getWaveTotal() {
        var e,t;
        return null!=(e=null==(t=this.waveGroup)?void 0:t.events.length)?e:0
    }
    hasRuntimeUnitMatching(e) {
        return this.units.some(e)
    }
    mergeUnits(e,t) {
        var n=this.findUnit(e),i=this.findUnit(t);
        if(!n||!i||n.side!==i.side||n.uid===i.uid)return null;
        if(this.isPlayerUnitDisabled(n)||this.isPlayerUnitDisabled(i))return null;
        if(n.type!==i.type||n.level!==i.level)return null;
        var r=this.getPlayerUnitConfigForCurrentRun(n.configId);
        if(!r.mergeTo)return null;
        var s=this.getMergedPlayerUnitConfigForCurrentRun(r,i);
        if(!this.canCreateMergedUnit(s))return null;
        this.removeUnit(n.uid),this.removeUnit(i.uid);
        var a=this.createUnit(s,i.side,i.cell);
        return this.events.emit(c.UnitMerged,{
            sourceUid:e,targetUid:t,unit:a
        }),a
    }
    swapPlayerUnits(e,t) {
        var i=this.findUnit(e),r=this.findUnit(t);
        if(!i||!r||"player"!==i.side||"player"!==r.side||i.uid===r.uid)return null;
        if(this.isPlayerUnitDisabled(i)||this.isPlayerUnitDisabled(r))return null;
        var s=n({

        },i.cell),a=n({

        },r.cell);
        return this.playerUnitsByCell.delete(M.key(i.cell)),this.playerUnitsByCell.delete(M.key(r.cell)),i.cell=a,i.position=n({

        },a),r.cell=s,r.position=n({

        },s),this.playerUnitsByCell.set(M.key(i.cell),i),this.playerUnitsByCell.set(M.key(r.cell),r),this.markHeroComposeAttackersDirty(),this.events.emit(c.UnitMoved,{
            unit:i
        }),this.events.emit(c.UnitMoved,{
            unit:r
        }),{
            source:this.cloneUnit(i),target:this.cloneUnit(r)
        }
    }
    getSnapshot() {
        var e,t;
        return this.syncHeroComposeStatistics(),E.build({
            result:this.result,rice:this.rice,map:this.mapConfig,level:this.levelConfig,runConfig:this.runConfig,rewardGold:this.rewardGold,waveIndex:this.waveRuntime.getCurrentWaveIndex(),waveTotal:null!=(e=null==(t=this.waveGroup)?void 0:t.events.length)?e:0,playerCore:this.playerCore,enemyCore:this.enemyCore,units:this.units,coveredPlayerCells:this.getCoveredPlayerCells(),statistics:this.statistics.getSnapshot(this.result,this.rice,this.waveRuntime.getCurrentWaveIndex(),this.waveRuntime.getBattleElapsedSeconds())
        })
    }
    hasMonsterNearPlayerCore(e) {
        for(var n,i=Math.max(0,e),r=t(this.units); !(n=r()).done;
        ){
            var s=n.value;
            if("monster"===s.side&&"player"===s.targetCoreSide&&this.getRemainingMonsterRouteDistance(s)<=i)return!0
        }return!1
    }
    isPlayerCoreUnderLethalMonsterThreat(e) {
        if("playing"!==this.result||this.playerCore.hp<=0)return!1;
        for(var n,i=Math.max(0,e),r=0,s=0,a=0,o=t(this.units); !(n=o()).done;
        ){
            var l=n.value;
            if(this.canEmergencyKnockbackAffectMonster(l)){
                var u=this.getMonsterCoreThreatDamage(l);
                if(a+=u,!(this.getRemainingMonsterRouteDistance(l)>i)&&(s+=1,(r+=u)>=this.playerCore.hp))return!0
            }
        }return s>0&&a>=this.playerCore.hp
    }
    emergencyKnockbackPlayerRouteMonstersToSpawn() {
        if("playing"!==this.result)return[];
        for(var e,i=new Map,r=t(this.units); !(e=r()).done;
        ){
            var s=e.value;
            if(this.canEmergencyKnockbackAffectMonster(s)){
                var a=this.getEmergencyKnockbackRouteKey(s);
                if(a&&s.path){
                    var o=i.get(a);
                    o||(o={
                        path:s.path.map((function(e){
                            return n({

                            },e)
                        })),units:[]
                    },i.set(a,o)),o.units.push(s)
                }
            }
        }for(var l,u=[],h=t(i.values()); !(l=h()).done;
        ){
            var d=l.value;
            u.push.apply(u,d.units)
        }return u.length>0&&(this.startEmergencyKnockbackWaves(i),this.events.emit(c.UnitsMoved,{
            units:u,motion:"emergency_knockback"
        })),u
    }
    getRemainingMonsterRouteDistance(e) {
        var t,n=e.path;
        if(!n||n.length<2)return Number.POSITIVE_INFINITY;
        for(var i=Math.max(0,Math.min(null!=(t=e.pathIndex)?t:0,n.length-2)),r=this.getRouteSegmentLength(e.position,n[i+1]),s=i+1; s<n.length-1;
        s+=1)r+=this.getRouteSegmentLength(n[s],n[s+1]);
        return Math.max(0,r)
    }
    startEmergencyKnockbackWaves(e) {
        this.emergencyKnockbackWaves.length=0;
        for(var i,r=t(e.entries()); !(i=r()).done;
        ){
            var s=i.value,a=s[0],o=s[1],l=this.getRouteTotalDistance(o.path);
            l<=.001||this.emergencyKnockbackWaves.push({
                routeKey:a,path:o.path.map((function(e){
                    return n({

                    },e)
                })),elapsedSeconds:0,progress:l,previousProgress:l,totalDistance:l,hitUids:new Set
            })
        }
    }
    updateEmergencyKnockbackWaves(e) {
        if(!(0===this.emergencyKnockbackWaves.length||e<=0)){
            var n=this.movedUnitsScratch;
            n.length=0;
            for(var i,r=t(this.emergencyKnockbackWaves); !(i=r()).done;
            ){
                var s=i.value;
                s.previousProgress=s.progress,s.elapsedSeconds+=e,s.progress=this.getEmergencyKnockbackWaveProgress(s),this.collectEmergencyKnockbackWaveHits(s,n)
            }for(var a=this.emergencyKnockbackWaves.length-1; a>=0;
            a-=1)this.emergencyKnockbackWaves[a].progress<=0&&this.emergencyKnockbackWaves.splice(a,1);
            n.length>0&&this.events.emit(c.UnitsMoved,{
                units:n,motion:"emergency_knockback_hit"
            })
        }
    }
    getEmergencyKnockbackWaveProgress(e) {
        var t=e.path;
        if(t.length<2)return 0;
        var n=Math.max(0,e.elapsedSeconds-p);
        if(n<=0)return e.totalDistance;
        for(var i=2*y+C,r=e.totalDistance,s=t.length-2; s>=0;
        s-=1){
            var a=this.getRouteSegmentLength(t[s],t[s+1]);
            if(!(a<=1e-6)){
                if(n<=g){
                    var o=Math.max(0,Math.min(1,n/g));
                    return Math.max(0,r-a*o)
                }if(n-=g,r=Math.max(0,r-a),s<=0)return r;
                if(n<=i)return r;
                n-=i
            }
        }return 0
    }
    collectEmergencyKnockbackWaveHits(e,n) {
        for(var i,r=e.progress,s=e.previousProgress,a=t(this.units); !(i=a()).done;
        ){
            var o=i.value;
            if(this.canEmergencyKnockbackAffectMonster(o)&&!e.hitUids.has(o.uid)&&this.getEmergencyKnockbackRouteKey(o)===e.routeKey){
                var l=this.getMonsterRouteProgress(o);
                l+.65<r||l-.65>s||(e.hitUids.add(o.uid),this.moveMonsterToRouteStart(o)&&n.push(o))
            }
        }
    }
    canEmergencyKnockbackAffectMonster(e) {
        return"monster"===e.side&&"player"===e.targetCoreSide&&e.hp>0&&!!e.path&&e.path.length>=2
    }
    getMonsterCoreThreatDamage(e) {
        if(!0===e.coreDefeatOnReach)return Math.max(1,this.playerCore.hp);
        var t="boss"===e.monsterLabel||"monster_boss_001"===e.configId;
        return Math.max(1,Math.floor(t?1:e.attack))
    }
    moveMonsterToRouteStart(e) {
        var t,n;
        if(!e.path||e.path.length<2)return!1;
        var i=this.getMonsterRouteProgress(e),r=(null!=(t=e.spawnJumpTimer)?t:0)>0||(null!=(n=e.jumpMoveTimer)?n:0)>0;
        e.spawnJumpTimer=0,e.jumpMoveTimer=0,e.jumpMoveFromCell=void 0,e.jumpMoveTargetCell=void 0,e.jumpMoveTargetPathIndex=void 0,e.wallJumpTargetCell=void 0,e.wallJumpPathIndex=void 0,e.walkedCellsSinceJump=0,this.setMonsterRouteProgress(e,0);
        var s=r||i>.001;
        return s&&this.holdMonsterForEmergencyKnockbackVisual(e,i),s
    }
    holdMonsterForEmergencyKnockbackVisual(e,t) {
        var n,i=Math.max(1,Math.ceil(Math.max(0,t)))*(g+2*y+C)+S;
        e.emergencyKnockbackHoldTimer=Math.max(null!=(n=e.emergencyKnockbackHoldTimer)?n:0,i)
    }
    getRouteTotalDistance(e) {
        for(var t=0,n=0; n<e.length-1;
        n+=1)t+=this.getRouteSegmentLength(e[n],e[n+1]);
        return t
    }
    findZhaohunBannerPressureRouteKey(e,n) {
        for(var i,r,s,a=Math.max(0,e),o=a*a,l=new Map,u=t(this.units); !(s=u()).done;
        ){
            var c,h=s.value;
            if(this.canZhaohunBannerAffectMonster(h)){
                var d=h.position.x-this.playerCore.cell.x,p=h.position.y-this.playerCore.cell.y;
                if(!(d*d+p*p>o)){
                    var g=this.getMonsterRouteKey(h);
                    if(g){
                        var m=null!=(c=l.get(g))?c:{
                            count:0,coreDamage:0
                        };
                        m.count+=1,m.coreDamage+=Math.max(1,Math.floor(h.attack)),l.set(g,m)
                    }
                }
            }
        }for(var f,v=null,y=Math.max(1,Math.floor(n)),C=t(l.entries()); !(f=C()).done;
        ){
            var S=f.value,M=S[0],k=S[1];
            (k.count>=y||k.coreDamage>=this.playerCore.hp)&&((!v||k.count>v.count||k.count===v.count&&k.coreDamage>v.coreDamage)&&(v={
                routeKey:M,count:k.count,coreDamage:k.coreDamage
            }))
        }return null!=(i=null==(r=v)?void 0:r.routeKey)?i:null
    }
    canZhaohunBannerAffectMonster(e) {
        var t,n;
        return"monster"===e.side&&"player"===e.targetCoreSide&&e.hp>0&&!!e.path&&e.path.length>=2&&(null!=(t=e.spawnJumpTimer)?t:0)<=0&&(null!=(n=e.jumpMoveTimer)?n:0)<=0
    }
    getMonsterRouteKey(e) {
        var t;
        return null!=(t=e.routeIdentity)?t:k(e.path)
    }
    getEmergencyKnockbackRouteKey(e) {
        return k(e.path)
    }
    createItemDamageSource(e) {
        return{
            uid:0,configId:"item_"+e,side:"player",type:"item_"+e,unitClass:"summon",level:1,hp:1,maxHp:1,attack:1,range:99,attackSpeed:1,moveSpeed:0,cell:n({

            },this.playerCore.cell),position:n({

            },this.playerCore.cell),attackTimer:0
        }
    }
    emitWaveChanged(e,t,n,i,r) {
        var s,a;
        void 0===r&&(r=!0);
        var o=null!=(s=null==(a=this.waveGroup)?void 0:a.events[Math.max(0,e-1)])?s:null;
        this.statistics.recordWaveStarted(e,t,n,i,this.waveRuntime.getBattleElapsedSeconds(),o),this.events.emit(c.WaveChanged,{
            waveIndex:Math.max(1,e),waveTotal:t,waveGroupId:n,isFinalWave:i,showTip:r,source:"battle"
        }),r&&o&&!V(this.runConfig)&&this.routeGhostWaves.onWaveStarted(Math.max(1,e),t,o)
    }
    emitHyakkiYagyoWaveChanged(e,t,n) {
        this.events.emit(c.WaveChanged,{
            waveIndex:Math.max(1,Math.floor(e)),waveTotal:Math.max(0,Math.floor(t)),waveGroupId:"hyakki_yagyo",isFinalWave:n,showTip:!0,source:"hyakki_yagyo"
        })
    }
    addRice(e) {
        var t=Math.floor(this.rice);
        this.rice+=e;
        var n=Math.floor(this.rice);
        n!==t&&this.events.emit(c.RiceChanged,{
            rice:n
        })
    }
    onWeaponSkillTriggered(e) {
        this.slowZones.addAreaEffects(e.areaEffects),this.hitScheduler.scheduleWeaponSkillHits(e.ownerUid,e.hitEvents)
    }
    applyFactionRouteSlowZone(e,t) {
        if(!("playing"!==this.result||t<=0)){
            var n=this.getMonsterRouteGridPath();
            if(0!==n.length){
                var i=Math.max(.15,Math.min(1,e)),r=[];
                if(1===n.length){
                    var s=n[0];
                    r.push({
                        areaType:"slowZone",startX:s.x,startY:s.y,endX:s.x,endY:s.y,width:1.15,speedMultiplier:i,durationSeconds:t
                    })
                }else for(var a=0; a<n.length-1;
                a+=1){
                    var o=n[a],l=n[a+1];
                    r.push({
                        areaType:"slowZone",startX:o.x,startY:o.y,endX:l.x,endY:l.y,width:1.15,speedMultiplier:i,durationSeconds:t
                    })
                }this.slowZones.addAreaEffects(r)
            }
        }
    }
    knockbackMonstersOnRoute(e) {
        if("playing"!==this.result||!Number.isFinite(e)||e<=0)return 0;
        var n=this.movedUnitsScratch;
        n.length=0;
        for(var i,r=t(this.units); !(i=r()).done;
        ){
            var s,a,o=i.value;
            "monster"!==o.side||"player"!==o.targetCoreSide||o.hp<=0||!o.path||o.path.length<2||(null!=(s=o.spawnJumpTimer)?s:0)>0||(null!=(a=o.jumpMoveTimer)?a:0)>0||this.moveMonsterBackwardOnRoute(o,ie(o,e))&&n.push(o)
        }return n.length>0&&this.events.emit(c.UnitsMoved,this.unitsMovedPayload),n.length
    }
    moveMonsterBackwardOnRoute(e,t) {
        if(!e.path||e.path.length<2)return!1;
        var n=this.getMonsterRouteProgress(e),i=Math.max(0,n-t);
        return!(n-i<=.001)&&(this.setMonsterRouteProgress(e,i),e.walkedCellsSinceJump=0,!0)
    }
    getMonsterSpeedMultiplier(e) {
        var t=this.slowZones.getSpeedMultiplier(e.position.x,e.position.y)*this.globalMonsterSpeedMultiplier;
        return re(e,t)
    }
    getMonsterRouteProgress(e) {
        var t,n=e.path;
        if(!n||n.length<2)return 0;
        for(var i=Math.max(0,Math.min(null!=(t=e.pathIndex)?t:0,n.length-1)),r=0,s=0; s<i&&s<n.length-1;
        s+=1)r+=this.getRouteSegmentLength(n[s],n[s+1]);
        if(i>=n.length-1)return r;
        var a=n[i],o=n[i+1],l=o.x-a.x,u=o.y-a.y,c=this.getRouteSegmentLength(a,o);
        if(c<=1e-6)return r;
        var h=((e.position.x-a.x)*l+(e.position.y-a.y)*u)/c;
        return r+Math.max(0,Math.min(c,h))
    }
    setMonsterRouteProgress(e,t) {
        var i=e.path;
        if(i&&!(i.length<2)){
            for(var r=Math.max(0,t),s=0; s<i.length-1;
            s+=1){
                var a=i[s],o=i[s+1],l=this.getRouteSegmentLength(a,o);
                if(!(l<=1e-6)){
                    if(!(r>l&&s<i.length-2)){
                        var u=Math.max(0,Math.min(1,r/l));
                        return e.position.x=a.x+(o.x-a.x)*u,e.position.y=a.y+(o.y-a.y)*u,e.cell.x=Math.round(e.position.x),e.cell.y=Math.round(e.position.y),void(e.pathIndex=s)
                    }r-=l
                }
            }var c=i.length-1,h=i[c];
            e.position=n({

            },h),e.cell=n({

            },h),e.pathIndex=Math.max(0,c-1)
        }
    }
    getRouteSegmentLength(e,t) {
        var n=t.x-e.x,i=t.y-e.y;
        return Math.sqrt(n*n+i*i)
    }
    tryDropWeapon(e,t) {
        var i;
        if("player"===e.side&&"monster"===t.side){
            var r=this.getHeroComposeGroupForWeaponDrop(e);
            if(r){
                var s=r.recipe.heroUnitId,a=this.weaponDrops.tryDrop(this.runConfig,t,{
                    heroUnitId:s
                });
                if(a){
                    var o=null!=(i=this.weaponSkills.getEquippedWeapon(r.groupId))?i:se(s);
                    if(this.canEquipDroppedWeapon(s,o,a.weaponId)){
                        var l=R({
                            configs:this.configs,heroUnitId:s,heroLevel:this.getHeroComposeExp(r.groupId).level,previousWeaponId:o,nextWeaponId:a.weaponId
                        });
                        this.weaponSkills.setEquippedWeapon(r.groupId,a.weaponId);
                        var u=n({

                        },a,{
                            targetGroupId:r.groupId,targetHeroUnitId:s,targetHeroName:r.recipe.heroName,targetCells:r.cells.map((function(e){
                                return n({

                                },e)
                            })),previousWeaponId:o,equippedWeaponId:a.weaponId,outputIncreasePercent:l,sourcePosition:n({

                            },t.position)
                        });
                        this.events.emit(c.WeaponDropped,u)
                    }
                }
            }
        }
    }
    getHeroComposeGroupForWeaponDrop(e) {
        var t;
        if(!this.isHeroComposeAttacker(e))return null;
        var n=this.getHeroComposeGroupIdByUnit(e.uid);
        return n&&null!=(t=this.heroComposeRuntime.getGroups().find((function(e){
            return e.groupId===n
        })))?t:null
    }
    canEquipDroppedWeapon(e,t,n) {
        var i=ae(n);
        return!(!i||!oe(e,i))&&le(n)>le(t)
    }
    nextRuleRandom() {
        return this.rng.next()
    }
    updateWaveSpawns(e) {
        this.monsterSpawnsPaused||(this.ensureHuaguoshanSurvivalWaves(),this.waveRuntime.update(e),this.updateBossSurvivalMinionSpawns(),me()&&!V(this.runConfig)&&this.hyakkiYagyo.update())
    }
    ensureHuaguoshanSurvivalWaves() {
        if(V(this.runConfig)&&this.waveGroup&&!(this.waveGroup.events.length-Math.max(1,this.waveRuntime.getCurrentWaveIndex())>20))for(var e=this.waveGroup.events.length+1,t=0; t<100;
        t+=1)this.waveGroup.events.push(this.huaguoshanDefenseRules.createWaveEvent(e+t))
    }
    tryStartBossSurvivalMinionSpawns(e) {
        if(fe()&&this.isFinalWaveBossRuntimeUnit(e)&&!this.bossSurvivalMinionSpawns){
            var t=this.getBossSurvivalReferenceWaveEvent();
            if(t){
                var n=this.getWaveEventSpawnCount(t);
                n<=0||(this.bossSurvivalMinionSpawns={
                    bossUid:e.uid,referenceWaveEvent:t,referenceCount:n,nextSpawnTime:this.waveRuntime.getBattleElapsedSeconds()+8,spawnedWaveCount:0
                })
            }
        }
    }
    updateBossSurvivalMinionSpawns() {
        if(fe()){
            var e=this.bossSurvivalMinionSpawns;
            if(e&&"playing"===this.result){
                var t=this.findUnit(e.bossUid);
                if(!t||t.hp<=0||!this.isFinalWaveBossRuntimeUnit(t))this.bossSurvivalMinionSpawns=null;
                else for(var n=this.waveRuntime.getBattleElapsedSeconds(); n>=e.nextSpawnTime&&"playing"===this.result;
                )this.tryEnqueueBossSurvivalMinionWave(e),e.nextSpawnTime+=15
            }
        }else this.bossSurvivalMinionSpawns=null
    }
    tryEnqueueBossSurvivalMinionWave(e) {
        if(this.runConfig){
            var t=this.countActiveBossSurvivalMinions(),n=Math.max(0,20-t),i=Math.min(e.referenceCount,n);
            if(!(i<=0)){
                var r=e.spawnedWaveCount+1,s=this.dynamicWaveFactory.createBossSurvivalMinionWaveEvent(this.runConfig,e.referenceWaveEvent,r,i);
                s&&(this.waveRuntime.enqueueSupplementalMonsterWave(s,this.waveRuntime.getCurrentWaveIndex()),e.spawnedWaveCount=r)
            }
        }
    }
    getBossSurvivalReferenceWaveEvent() {
        var e,t=this.waveGroup;
        if(!t)return null;
        var n=this.waveRuntime.getCurrentWaveIndex()-1;
        return n<=0?null:null!=(e=t.events[n-1])?e:null
    }
    getWaveEventSpawnCount(e) {
        var t,n;
        return Math.max(0,Math.floor(Math.max(e.count,null!=(t=null==(n=e.spawnSequence)?void 0:n.length)?t:0)))
    }
    countActiveBossSurvivalMinions() {
        for(var e,n=0,i=t(this.units); !(e=i()).done;
        ){
            var r=e.value;
            "monster"===r.side&&r.hp>0&&!0===r.bossSustainSpawn&&(n+=1)
        }return n
    }
    spawnMonsterWaveEvent(e,t) {
        var n=this.configs.getMonster(e.monsterId);
        this.spawnMonster(n,e,t)
    }
    showMonsterSpawnWarning(e,t) {
        this.events.emit(c.MonsterSpawnWarning,{
            event:e,spawnCell:t
        })
    }
    spawnBossMinions(e,t,n,i,r) {
        for(var s,a,o,l,u=this.configs.getMonster(t),c=null!=(s=null==(a=e.path)?void 0:a[0])?s:e.cell,h={
            time:this.waveRuntime.getBattleElapsedSeconds(),monsterId:t,count:n,intervalMs:0,spawnGroup:"player_side",stats:{
                hp:i,coreDamage:1,moveSpeedPercent:this.applyRunCycleMoveSpeedPercent(r),label:"怪"
            },notes:"Boss "+(null!=(o=null!=(l=e.bossName)?l:e.bossId)?o:e.uid)+" 召唤 "+t+" x"+n
        },d=[],p=0; p<Math.max(0,Math.floor(n));
        p+=1)d.push(this.spawnMonster(u,h,c));
        return d
    }
    spawnHyakkiYagyoGhost(e,t) {
        var n=this.configs.getMonster(I),i=this.spawnMonster(n,e,t.cell,{
            targetCore:this.playerCore,path:t.path.length>=2?t.path:this.routePathfinder.findRoutePath(t.cell,this.playerCore.cell),routeIdentity:t.routeIdentity,spawnStyle:"emerge"
        });
        return this.noteHyakkiYagyoGhostSpawned(i),i
    }
    spawnRouteGhost(e,t) {
        var n=this.configs.getMonster(G);
        return this.spawnMonster(n,e,t.cell,{
            targetCore:this.playerCore,path:t.path.length>=2?t.path:this.routePathfinder.findRoutePath(t.cell,this.playerCore.cell),routeIdentity:t.routeIdentity,spawnStyle:"emerge"
        })
    }
    spawnMonster(e,t,i,r) {
        var s,a,o,l,u,h,d,p,g,m,f,v,y,C,S;
        void 0===r&&(r={

        });
        var U=null!=(s=null!=(a=t.stats.label)?a:"boss_text"===e.assetKey?"boss":e.assetKey)?s:e.role,w="boss"===U||e.id===O?null!=(o=null!=(l=t.bossId?this.configs.getBoss(t.bossId):null)?l:this.configs.getBossByTrialOrder(null==(u=this.runConfig)?void 0:u.trialOrder))?o:this.configs.getBossByOrder(1):null,R=null!=(h=r.targetCore)?h:this.getMonsterTargetCoreForSpawn(i),B=w?Math.max(.1,w.hpStageMul*w.hpPersonalMul):1,P=Math.max(1,Math.floor(t.stats.hp*B)),H=V(this.runConfig)?.5:1,x=w?this.applyRunCycleMoveSpeedPercent(w.moveSpeedPercent*H):null!=(d=t.stats.moveSpeedPercent)?d:100,E=null!=(p=null!=(g=t.stats.riceReward)?g:null==w?void 0:w.riceReward)?p:t.stats.label?void 0:e.riceReward,T=this.huaguoshanDefenseRules.getRouteForSpawn(this.mapConfig,i),b=null!=(m=null!=(f=r.path)?f:null==T?void 0:T.cells.map((function(e){
            return n({

            },e)
        })))?m:this.routePathfinder.findRoutePath(i,R.cell),W=null!=(v=b[b.length-1])?v:R.cell,I="emerge"!==r.spawnStyle&&e.jumpOnSpawn?this.routePathfinder.findWallJumpTarget(i,b,W,null!=(y=e.jumpMaxDistance)?y:3):void 0,D=I?b.findIndex((function(e){
            return M.sameCell(e,I)
        })):void 0,G=ue({
            uid:this.nextUid++,config:e,event:t,spawnCell:i,targetCore:R,path:b,routeIdentity:null!=(C=null!=(S=r.routeIdentity)?S:k(b))?C:void 0,monsterLabel:U,hp:P,moveSpeedPercent:x,riceReward:E,bossConfig:w,wallJumpTargetCell:I,wallJumpPathIndex:D,spawnStyle:r.spawnStyle
        });
        return this.applyTestBossControlPreviewSkills(G),this.applyMonsterOnSpawnSkills(G,e),this.units.push(G),this.unitsByUid.set(G.uid,G),this.waveRuntime.markMonsterSpawned(),this.statistics.recordMonsterSpawned(G,this.waveRuntime.getCurrentWaveIndex(),this.waveRuntime.getBattleElapsedSeconds()),this.tryStartBossSurvivalMinionSpawns(G),this.events.emit(c.UnitSummoned,{
            unit:G
        }),G
    }
    applyRunCycleMoveSpeedPercent(e) {
        return this.runConfig?Math.max(1,Math.floor(e*x(this.runConfig))):Math.max(1,Math.floor(e))
    }
    applyTestBossControlPreviewSkills(e) {
        var t;
        (null==(t=this.runConfig)?void 0:t.chapterId)===pe&&this.isBossRuntimeUnit(e)&&(e.bossSkillIds=[].concat(ye))
    }
    applyMonsterOnSpawnSkills(e,n) {
        for(var i,r=t(null!=(s=n.skillIds)?s:[]); !(i=r()).done;
        ){
            var s,a=i.value,o=this.configs.getMonsterSkill(a);
            "onSpawn"===o.trigger&&("shield"===o.effect&&this.applyMonsterSpawnShield(e,o))
        }
    }
    applyMonsterSpawnShield(e,t) {
        var n,i=this.getMonsterSkillNumberParam(t,"shield",0),r=e.maxHp*this.getMonsterSkillNumberParam(t,"shieldHpRatio",0),s=Math.max(0,Math.floor(i+r));
        s<=0||(e.shieldHp=Math.max(null!=(n=e.shieldHp)?n:0,s))
    }
    getMonsterSkillNumberParam(e,t,n) {
        var i=Number(e.params[t]);
        return Number.isFinite(i)?i:n
    }
    getMonsterTargetCoreForSpawn(e) {
        return M.isEnemySideCell(this.mapConfig,e)?this.enemyCore:this.playerCore
    }
    updateLegacyEnemySpawns(e) {
        var n=this.waveRuntime.getBattleElapsedSeconds()+e;
        if(this.waveRuntime.setBattleElapsedSeconds(n),!(n<.1)){
            this.waveRuntime.setBattleElapsedSeconds(0);
            for(var i,r=this.configs.getUnit(m),s=t(this.mapConfig.enemySpawnCells); !(i=s()).done;
            ){
                var a=i.value,o=this.getMonsterTargetCoreForSpawn(a),l=this.createUnit(r,"monster",a);
                l.targetCoreSide=o.side,l.path=this.routePathfinder.findRoutePath(a,o.cell),l.pathIndex=0,l.spawnJumpTimer=K
            }
        }
    }
    updateEnemyMovement(e) {
        this.monsterMovement.update(e)
    }
    getEnlistCost(e) {
        return f+e*v
    }
    checkResult() {
        if("playing"===this.result){
            var e=P.resolve({
                playerCoreHp:this.playerCore.hp,allWavesCleared:this.areAllWavesCleared()
            });
            e&&this.finishBattle(e)
        }
    }
    tryWinAfterFinalBossKilled(e) {
        "playing"!==this.result||V(this.runConfig)||this.playerCore.hp<=0||!this.isFinalWaveBossRuntimeUnit(e)||(this.bossSurvivalMinionSpawns=null,this.finishBattle("win"))
    }
    finishBattle(e) {
        if("playing"===this.result){
            if(V(this.runConfig)){
                var t,n,i=this.areAllWavesCleared()?null!=(t=null==(n=this.waveGroup)?void 0:n.events.length)?t:0:Math.max(0,this.waveRuntime.getCurrentWaveIndex()-1),r=this.huaguoshanDefenseRules.config.reward;
                this.rewardGold=Math.min(r.finalGoldCap,Math.floor(this.huaguoshanDefenseRules.calculateBaseReward(i)*this.rewardGoldMultiplier))
            }this.result=e,this.bossSurvivalMinionSpawns=null,this.weaponSkills.clearTimers(),this.hitScheduler.clear(),this.statistics.complete(e,this.rice,this.waveRuntime.getBattleElapsedSeconds());
            var s=this.getSnapshot();
            s.statistics&&this.statistics.logConsoleReport(s.statistics),"lose"!==e?this.events.emit(c.BattleWin,s):this.events.emit(c.BattleLose,s)
        }
    }
    areAllWavesCleared() {
        return this.waveRuntime.areAllWavesCleared(this.hasActivePlayerTargetMonsters())&&this.hyakkiYagyo.isCleared()
    }
    hasActivePlayerTargetMonsters() {
        return this.units.some((function(e){
            return"monster"===e.side&&"player"===e.targetCoreSide&&e.hp>0
        }))
    }
    createUnit(e,t,n,i) {
        var r=ce({
            uid:null!=i?i:this.nextUid++,config:e,side:t,cell:n
        });
        return this.units.push(r),this.unitsByUid.set(r.uid,r),"player"===r.side&&(this.playerUnitsByCell.set(M.key(r.cell),r),this.markHeroComposeAttackersDirty()),this.events.emit(c.UnitSummoned,{
            unit:r
        }),r
    }
    createPlayerUnitFromHand(e,t,n) {
        if(!this.canRestorePlayerHeroFromHand(e,n))return null;
        var i=void 0===n?void 0:this.consumePlayerHeroIdentity(e,n);
        return void 0!==n&&null===i?null:this.createUnit(this.getPlayerUnitConfigForCurrentRun(e),"player",t,null!=i?i:void 0)
    }
    canRestorePlayerHeroFromHand(e,t) {
        return void 0===t||Number.isInteger(t)&&t>0&&!this.unitsByUid.has(t)&&this.reservedPlayerHeroConfigIdByUid.get(t)===e
    }
    consumePlayerHeroIdentity(e,t) {
        return this.canRestorePlayerHeroFromHand(e,t)?(this.reservedPlayerHeroConfigIdByUid.delete(t),t):null
    }
    reservePlayerHeroIdentity(e) {
        "player"===e.side&&"hero_char"===e.unitClass&&this.reservedPlayerHeroConfigIdByUid.set(e.uid,e.configId)
    }
    canPlacePlayerUnit(e,t) {
        var n;
        return!(!this.isPlayerSideCell(e)||this.runtimeBlockedPlayerCells.has(M.key(e))||this.isOccupied(e,t))&&(!(null==(n=this.mapConfig.startingEmptyCells)||!n.some((function(t){
            return t.x===e.x&&t.y===e.y
        })))||!!this.unlockedPlayerCells.has(M.key(e)))
    }
    canCreateMergedUnit(e) {
        return this.isHuaguoshanScalablePlayerUnitConfig(e)||e.level<=5
    }
    getPlayerUnitConfigForCurrentRun(e) {
        if(V(this.runConfig)){
            var t=Q(e);
            if(t){
                var n=$(this.configs,t.type,t.level);
                if(n)return n
            }var i=this.configs.getUnit(e);
            if(ee(i.type)){
                var r=$(this.configs,i.type,i.level);
                if(r)return r
            }return i
        }return this.configs.getUnit(e)
    }
    getMergedPlayerUnitConfigForCurrentRun(e,t) {
        if(V(this.runConfig)&&ee(e.type)){
            var n=te(this.configs,t);
            if(n)return n
        }return this.configs.getUnit(e.mergeTo)
    }
    isHuaguoshanScalablePlayerUnitConfig(e) {
        return V(this.runConfig)&&ee(e.type)&&null!==Q(e.id)
    }
    isPlayerSideCell(e) {
        return M.isPlayerSideCell(this.mapConfig,e)
    }
    coverBossTargetCell(e) {
        var t=M.key(e);
        if(this.runtimeBlockedPlayerCells.has(t)||this.runtimeBlockedPlayerCells.size>=30||!this.canBossCoverStaticCell(e))return!1;
        var n=this.findPlayerUnitAtCell(e),i=n?this.cloneUnit(n):null;
        return this.runtimeBlockedPlayerCells.add(t),this.unlockPlayerCell(e),n&&this.removeUnit(n.uid),this.markHeroComposeAttackersDirty(),this.emitCoveredPlayerCellsChanged(),i&&this.events.emit(c.UnitRemoved,{
            unit:i,reason:"bossCellCover"
        }),!0
    }
    pickBossCoverTarget(e,t) {
        var n,i;
        if(!this.mapConfig||this.runtimeBlockedPlayerCells.size>=30)return null;
        for(var r=[],s=[],a=[],o=0; o<this.mapConfig.height;
        o+=1)for(var l=0; l<this.mapConfig.width;
        l+=1){
            var u={
                x:l,y:o
            };
            if(this.canBossCoverCandidateCell(u)){
                var c=this.findPlayerUnitAtCell(u),h=c?this.heroComposeRuntime.getGroupIdByUnit(c.uid):null;
                if(!h||!t.has(h)){
                    var d={
                        cell:u,heroComposeGroupId:h
                    };
                    c?h?a.push(d):s.push(d):r.push(d)
                }
            }
        }return null!=(n=null!=(i=this.pickBossCoverTargetFromBucket(r))?i:this.pickBossCoverTargetFromBucket(s))?n:this.pickBossCoverTargetFromBucket(a)
    }
    pickBossCoverTargetFromBucket(e) {
        var t,i;
        if(0===e.length)return null;
        var r=null!=(t=e[Math.max(0,Math.min(e.length-1,Math.floor(this.nextRuleRandom()*e.length)))])?t:e[0];
        return{
            cell:n({

            },r.cell),heroComposeGroupId:null!=(i=r.heroComposeGroupId)?i:null
        }
    }
    canBossCoverCandidateCell(e) {
        return!(!this.canBossCoverStaticCell(e)||!this.isPlayerCellEnabled(e))&&!this.units.some((function(t){
            return"player"!==t.side&&M.sameCell(t.cell,e)
        }))
    }
    canBossCoverStaticCell(e) {
        var n,i,r=this.mapConfig;
        if(!M.isInside(r,e)||!this.isPlayerSideCell(e))return!1;
        if(M.sameCell(e,r.playerCoreCell)||M.sameCell(e,r.enemyCoreCell)||!0===(null==(n=r.playerCoreCells)?void 0:n.some((function(t){
            return M.sameCell(t,e)
        })))||r.playerSpawnCells.some((function(t){
            return M.sameCell(t,e)
        }))||r.enemySpawnCells.some((function(t){
            return M.sameCell(t,e)
        }))||r.blockedCells.some((function(t){
            return M.sameCell(t,e)
        }))||!0===(null==(i=r.guaranteedRoute)?void 0:i.some((function(t){
            return M.sameCell(t,e)
        }))))return!1;
        for(var s,a=t(null!=(o=r.enemyRoutePaths)?o:[]); !(s=a()).done;
        ){
            var o,l=s.value;
            if(M.sameCell(l.spawnCell,e)||M.sameCell(l.targetCell,e)||l.cells.some((function(t){
                return M.sameCell(t,e)
            })))return!1
        }return!0
    }
    emitCoveredPlayerCellsChanged() {
        this.events.emit(c.CoveredPlayerCellsChanged,{
            cells:this.getCoveredPlayerCells()
        })
    }
    isPlayerUnitDisabled(e) {
        return"player"===e.side&&this.runtimeBlockedPlayerCells.has(M.key(e.cell))
    }
    isOccupied(e,t) {
        return this.units.some((function(n){
            return n.uid!==t&&n.cell.x===e.x&&n.cell.y===e.y
        }))
    }
    findPlayerUnitAtCell(e) {
        return this.playerUnitsByCell.get(M.key(e))
    }
    findUnit(e) {
        return this.unitsByUid.get(e)
    }
    cloneUnit(e) {
        return he(e)
    }
    cloneCore(e) {
        return de(e)
    }
    isHeroComposeAttacker(e) {
        return!this.isPlayerUnitDisabled(e)&&this.heroComposeRuntime.isAttacker(e)
    }
    isBossRuntimeUnit(e) {
        return"boss"===e.monsterLabel||e.configId===O||!!e.bossId
    }
    isFinalWaveBossRuntimeUnit(e) {
        return!0===e.spawnedFromFinalWave&&this.isBossRuntimeUnit(e)
    }
    isUnitSilenced(e) {
        var t;
        return(null!=(t=e.silenceTimer)?t:0)>0
    }
    getEffectiveUnitAttack(e) {
        return this.unitStats.getAttack(e)
    }
    getEffectiveUnitRange(e) {
        return this.unitStats.getRange(e)
    }
    getEffectiveUnitAttackSpeed(e) {
        return this.unitStats.getAttackSpeed(e)
    }
    getEffectiveUnitAttackType(e) {
        return this.unitStats.getAttackType(e)
    }
    getEffectiveUnitPierceCount(e) {
        return this.unitStats.getPierceCount(e)
    }
    getEffectiveUnitSplashRadius(e) {
        return this.unitStats.getSplashRadius(e)
    }
    getEffectiveUnitCritChance(e) {
        return this.unitStats.getCritChance(e)
    }
    getEffectiveUnitCritMultiplier(e) {
        return this.unitStats.getCritMultiplier(e)
    }
    removeUnit(e) {
        var t,n=null!=(t=this.unitsByUid.get(e))?t:this.units.find((function(t){
            return t.uid===e
        }));
        if(n){
            var i=this.isHyakkiYagyoGhost(n);
            this.unitsByUid.delete(e),"player"===n.side?this.playerUnitsByCell.delete(M.key(n.cell)):"monster"===n.side&&this.heroComposeRuntime.deleteMonsterContribution(n.uid);
            var r=this.units.findIndex((function(t){
                return t.uid===e
            }));
            if(r>=0)"player"===this.units.splice(r,1)[0].side&&this.markHeroComposeAttackersDirty();
            i&&this.noteHyakkiYagyoGhostRemoved()
        }
    }
    isHyakkiYagyoGhost(e) {
        return(null==e?void 0:e.configId)===I
    }
    noteHyakkiYagyoGhostSpawned(e) {
        if(this.isHyakkiYagyoGhost(e)){
            var t=this.activeHyakkiYagyoGhostCount;
            this.activeHyakkiYagyoGhostCount+=1,0===t&&this.events.emit(c.HyakkiYagyoGhostsStarted,{
                activeCount:this.activeHyakkiYagyoGhostCount
            })
        }
    }
    noteHyakkiYagyoGhostRemoved() {
        var e=this.activeHyakkiYagyoGhostCount;
        this.activeHyakkiYagyoGhostCount=Math.max(0,this.activeHyakkiYagyoGhostCount-1),e>0&&0===this.activeHyakkiYagyoGhostCount&&this.events.emit(c.HyakkiYagyoGhostsCleared,{

        })
    }
    markHeroComposeAttackersDirty() {
        this.heroComposeRuntime.markDirty()
    }
    getHeroComposeGroups() {
        return this.heroComposeRuntime.getGroups()
    }
    getMonsterRouteGridPath() {
        for(var e,n,i,r=t(this.units); !(i=r()).done;
        ){
            var s=i.value;
            if("monster"===s.side&&"player"===s.targetCoreSide&&s.path&&!(s.path.length<2))return s.path.map((function(e){
                return{
                    x:e.x,y:e.y
                }
            }))
        }return null!=(e=null==(n=this.mapConfig)||null==(n=n.guaranteedRoute)?void 0:n.map((function(e){
            return{
                x:e.x,y:e.y
            }
        })))?e:[]
    }
    syncHeroComposeStatistics() {
        this.heroComposeRuntime.syncStatistics()
    }
    getUnitTargetCore(e) {
        return"enemy"===e.targetCoreSide?this.enemyCore:this.playerCore
    }
}

const e = BattleSimulator;
