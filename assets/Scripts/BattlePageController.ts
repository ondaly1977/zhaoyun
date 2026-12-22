// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePageController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Label, Tween, Vec3, tween, isValid, director, Director, Button, UITransform, Sprite, Graphics, Component } from 'cc';
import { BattleConfigRepository } from './BattleConfigRepository';
import { BattleConfigLoader } from './BattleConfigLoader';
import { BattleEvents } from './BattleEvents';
import { MAX_BATTLE_SIMULATOR_DELTA_SECONDS, BattleSimulator } from './BattleSimulator';
import { BattlePerformanceHud } from './BattlePerformanceHud';
import { BattleGridRules } from './BattleGridRules';
import { BattleDirectPlayPreviewWukongPlacer } from './BattleDirectPlayPreviewWukongPlacer';
import { BattleFirstTutorialLayoutPlanner } from './BattleFirstTutorialLayoutPlanner';
import { EventBus } from './EventBus';
import { BattleBoardView } from './BattleBoardView';
import { BattleMapGenerator } from './BattleMapGenerator';
import { BASIC_HAND_UNITS, createBasicSoldierHandUnit, createBasicSoldierLevel5PreloadUnits } from './BattleHandTypes';
import { BattleHandRules } from './BattleHandRules';
import { BattlePageAssets } from './BattlePageAssets';
import { BattleDragDebugLogger } from './BattleDragDebugLogger';
import { BattlePageDragResolver } from './BattlePageDragResolver';
import { BattleBoardDragVisualController } from './BattleBoardDragVisualController';
import { BattleHandDropGuideView } from './BattleHandDropGuideView';
import { BattleHandDragPathView } from './BattleHandDragPathView';
import { BattleSummonAnimator } from './BattleSummonAnimator';
import { BattleHandMergeAnimator } from './BattleHandMergeAnimator';
import { BattleDynamicAssistService } from './BattleDynamicAssistService';
import { BattleHandDrawSystem } from './BattleHandDrawSystem';
import { BattleHeroComposeSystem } from './BattleHeroComposeSystem';
import { HERO_COMPOSE_HERO_CHAR_FEED_EXP } from './BattleHeroComposeExpTracker';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { BattleItemTipsView } from './BattleItemTipsView';
import { getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { BattleNodePool } from './BattleNodePool';
import { UIPrefabPaths } from './UIPrefabPaths';
import { PopupService } from './PopupService';
import { ToastService } from './ToastService';
import { GameFlowState } from './GameFlowState';
import { RunFlowController } from './RunFlowController';
import { SceneKeys } from './SceneKeys';
import { WechatLevelEventReporter } from './WechatLevelEventReporter';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { getRunFlowRoute } from './RunFlowRoutes';
import { RunFlowStepExecutor } from './RunFlowStepExecutor';
import { fadeOutBattleSceneEntryCover } from './BattleSceneEntryCover';
import { safeOff, getNodeChildren, getNodeChildCount } from './NodeChildren';
import { AudioManager } from './AudioManager';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { BattleRuntimeContext } from './BattleRuntimeContext';
import { BattleHudController } from './BattleHudController';
import { BattleSceneFlow } from './BattleSceneFlow';
import { BattleHeroCompositionController } from './BattleHeroCompositionController';
import { BattleAttackSfxController } from './BattleAttackSfxController';
import { BattleDeityController } from './BattleDeityController';
import { BattleCombatEventPresenter } from './BattleCombatEventPresenter';
import { BattleRealmController } from './BattleRealmController';
import { BattleItemEffectController } from './BattleItemEffectController';
import { BattleItemController } from './BattleItemController';
import { BattleRuntimePerformanceMonitor } from './BattleRuntimePerformanceMonitor';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';
import { createEmptyBattleLoadoutSnapshot } from './BattleLoadoutSnapshot';
import { BattleRuntimeRng, createBattleSeededRandom } from './BattleRuntimeRng';
import { BattleHandController, HAND_UNIT_SLOT_COUNT, YANGZHI_REFRESH_ENTER_DELAY_SECONDS, HAND_ROOT_NODE } from './BattleHandController';
import { BattleBoardDragController } from './BattleBoardDragController';
import { BattleDropGuideController } from './BattleDropGuideController';
import { BattleHandDragController } from './BattleHandDragController';
import { BattleShovelToolAnimator } from './BattleShovelToolAnimator';
import { SHOVEL_TOOL_CARD_ID } from './ShovelToolCard';
import { BattleFirstTutorialController } from './BattleFirstTutorialController';
import { BattleFirstTutorialService, FIRST_BATTLE_TUTORIAL_MERGE_SOURCE_SLOT_INDEX, FIRST_BATTLE_TUTORIAL_SHOVEL_UNIT_ID, FIRST_BATTLE_TUTORIAL_SHOVEL_SLOT_INDEX } from './BattleFirstTutorialService';
import { GameAnalytics } from './GameAnalytics';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { isBattleCallOutSystemEnabled, isGoldShovelPantaoRewardEnabled } from './ReleaseFeatureFlags';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { RewardedVideoGamePauseService } from './RewardedVideoGamePauseService';
import { WechatIaaGameplayReporter } from './WechatIaaGameplayReporter';
import { HuaguoshanDefenseRules, isHuaguoshanDefenseRunConfig } from './HuaguoshanDefenseRules';
import { parseHuaguoshanPlayerUnitConfigId, createHuaguoshanPlayerUnitConfig, isHuaguoshanScalablePlayerUnitType, createHuaguoshanBasicSoldierHandUnit, createHuaguoshanBasicSoldierHandUnitFromRuntime } from './HuaguoshanPlayerUnitScaling';
import { CreatorBattleIntegration } from './CreatorBattleIntegration';
import { BattleCallOutController } from './BattleCallOutController';
import { isBattleCallOutUnlockedForCycle } from './BattleCallOutConfig';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const r = initializerDefineProperty;
const i = assertThisInitialized;
const a = createForOfIteratorHelperLoose;
const o = extendsHelper;
const s = asyncToGenerator;
const l = regeneratorRuntime;
const u = cclegacy;
const d = _decorator;
const c = Color;
const h = Node;
const f = Label;
const g = Tween;
const p = Vec3;
const m = tween;
const v = isValid;
const C = director;
const y = Director;
const B = Button;
const R = UITransform;
const S = Sprite;
const w = Graphics;
const P = Component;
const b = BattleConfigRepository;
const T = BattleConfigLoader;
const H = BattleEvents;
const U = MAX_BATTLE_SIMULATOR_DELTA_SECONDS;
const A = BattleSimulator;
const I = BattlePerformanceHud;
const D = BattleGridRules;
const F = BattleDirectPlayPreviewWukongPlacer;
const E = BattleFirstTutorialLayoutPlanner;
const V = EventBus;
const x = BattleBoardView;
const k = BattleMapGenerator;
const L = BASIC_HAND_UNITS;
const M = createBasicSoldierHandUnit;
const N = createBasicSoldierLevel5PreloadUnits;
const W = BattleHandRules;
const G = BattlePageAssets;
const _ = BattleDragDebugLogger;
const O = BattlePageDragResolver;
const q = BattleBoardDragVisualController;
const z = BattleHandDropGuideView;
const K = BattleHandDragPathView;
const J = BattleSummonAnimator;
const Y = BattleHandMergeAnimator;
const j = BattleDynamicAssistService;
const X = BattleHandDrawSystem;
const Z = BattleHeroComposeSystem;
const Q = HERO_COMPOSE_HERO_CHAR_FEED_EXP;
const $ = BattleItemTipsDataBuilder;
const tt = BattleItemTipsView;
const et = getBattleWeaponDefinition;
const nt = BattleNodePool;
const rt = UIPrefabPaths;
const it = PopupService;
const at = ToastService;
const ot = GameFlowState;
const st = RunFlowController;
const lt = SceneKeys;
const ut = WechatLevelEventReporter;
const dt = BATTLE_TEST_CHAPTER_ID;
const ct = getRunFlowRoute;
const ht = RunFlowStepExecutor;
const ft = fadeOutBattleSceneEntryCover;
const gt = safeOff;
const pt = getNodeChildren;
const mt = getNodeChildCount;
const vt = AudioManager;
const Ct = isEditorPrefabEditing;
const yt = BattleRuntimeContext;
const Bt = BattleHudController;
const Rt = BattleSceneFlow;
const St = BattleHeroCompositionController;
const wt = BattleAttackSfxController;
const Pt = BattleDeityController;
const bt = BattleCombatEventPresenter;
const Tt = BattleRealmController;
const Ht = BattleItemEffectController;
const Ut = BattleItemController;
const At = BattleRuntimePerformanceMonitor;
const It = BattleLoadoutProvider;
const Dt = createEmptyBattleLoadoutSnapshot;
const Ft = BattleRuntimeRng;
const Et = createBattleSeededRandom;
const Vt = BattleHandController;
const xt = HAND_UNIT_SLOT_COUNT;
const kt = YANGZHI_REFRESH_ENTER_DELAY_SECONDS;
const Lt = HAND_ROOT_NODE;
const Mt = BattleBoardDragController;
const Nt = BattleDropGuideController;
const Wt = BattleHandDragController;
const Gt = BattleShovelToolAnimator;
const _t = SHOVEL_TOOL_CARD_ID;
const Ot = BattleFirstTutorialController;
const qt = BattleFirstTutorialService;
const zt = FIRST_BATTLE_TUTORIAL_MERGE_SOURCE_SLOT_INDEX;
const Kt = FIRST_BATTLE_TUTORIAL_SHOVEL_UNIT_ID;
const Jt = FIRST_BATTLE_TUTORIAL_SHOVEL_SLOT_INDEX;
const Yt = GameAnalytics;
const jt = DouyinThAnalytics;
const Xt = isBattleCallOutSystemEnabled;
const Zt = isGoldShovelPantaoRewardEnabled;
const Qt = DirectPlayActivationService;
const $t = RewardedVideoGamePauseService;
const te = WechatIaaGameplayReporter;
const ee = HuaguoshanDefenseRules;
const ne = isHuaguoshanDefenseRunConfig;
const re = parseHuaguoshanPlayerUnitConfigId;
const ie = createHuaguoshanPlayerUnitConfig;
const ae = isHuaguoshanScalablePlayerUnitType;
const oe = createHuaguoshanBasicSoldierHandUnit;
const se = createHuaguoshanBasicSoldierHandUnitFromRuntime;
const le = CreatorBattleIntegration;
const ue = BattleCallOutController;
const de = isBattleCallOutUnlockedForCycle;

var ce;
var he;
var fe;
var ge;
var pe;
var me;
var ve;
var Ce;
var ye;
var Be;
var Re;
var Se;
var we;
var Pe;
var be;
var Te;
var He = d.ccclass;
var Ue = d.property;
var Ae = "EffectDragPathLayer";
var Ie = "EffectOverlayAnimationLayer";
var De = "EffectDragObjectLayer";
var Fe = "EffectTipsLayer";
var Ee = "EffectNoticeLayer";
var Ve = "EffectPerformanceHudLayer";
var xe = ((ce={}).EffectDragPathLayer=10,ce.EffectOverlayAnimationLayer=20,ce.EffectDragObjectLayer=30,ce.EffectTipsLayer=40,ce.EffectNoticeLayer=50,ce.EffectPerformanceHudLayer=60,ce);
var ke = "hero_char_wu";
var Le = "hero_char_kong";
var Me = "hero_char_hgs_tangseng_1";
var Ne = "hero_char_hgs_tangseng_2";
var We = [{value:10,weight:0},{value:20,weight:45},{value:30,weight:45},{value:50,weight:10}];
var Ge = {10:new c(93,224,122,255),20:new c(93,224,122,255),30:new c(105,198,255,255),50:new c(255,196,57,255)};
var _e = We.reduce((function(t,e){return t+e.weight}),0);
var Oe = ["TopHudRoot","PantaoRoot","BoardRoot",Lt,"RealmIconRoot","SummonButtonRoot","SkillRoot"];
var qe = ["TopHudRoot","PantaoRoot",Lt,"RealmIconRoot","SummonButtonRoot","ActiveSkillButtonLeft","ActiveSkillIconLeft","ActiveSkillButtonRight","ActiveSkillIconRight","SkillRoot","BattleDamageMvpInfo","BattleDamageMvpRankingLayer"];

@ccclass('BattlePageController')
export class BattlePageController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    backgroundRoot: Node = null;
    @property(Label)
    pantaoLabel: Label = null;
    @property(Label)
    waveLabel: Label = null;
    @property(x)
    boardView: x = null;
    @property(Node)
    summonButtonRoot: Node = null;
    @property(Label)
    summonCostLabel: Label = null;
    constructor() {
        super();
        const e = this;
        this.eventBus=new V,this.assets=new G,this.transientNodePool=new nt,this.configs=new b,this.performanceMonitor=new At({
            emitEvent:function(t,n){
                return e.eventBus.emit(t,n)
            }
        }),this.performanceHud=new I({
            getParent:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ve))?t:e.getEffectRoot()
            }
        }),this.runtimeContext=new yt({
            owner:this,getPageRoot:function(){
                return e.node
            },getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ee))?t:e.getEffectRoot()
            },isAlive:function(){
                return e.isBattlePageAlive()
            }
        }),this.huaguoshanDefenseRules=new ee(this.configs),this.hud=null,this.sceneFlow=null,this.handDrag=null,this.callOutController=null,this.firstBattleTutorial=null,this.firstBattleTutorialLayout=null,this.simulator=null,this.performanceHudDisposer=null,this.analyticsDisposers=[],this.handDrawRng=new Ft,this.mapVariants=[],this.currentMapIndex=0,this.currentRunConfig=ot.getBattleRunConfig(),this.loadoutSnapshot=Dt(),this.currentTrialTitle="",this.isIntroRunning=!1,this.battlePauseReasons=new Set,this.battlePauseActionTargets=[],this.battlePauseSchedulerTargets=[],this.rewardedVideoPauseSessionIds=new Set,this.rewardedVideoPauseRegistrationDisposer=null,this.creatorIntegration=null,this.battleSpeedMultiplier=1,this.summonAnimationSerial=0,this.handDrawCount=0,this.huaguoshanTangSengGuaranteeDrawIndex=null,this.huaguoshanTangSengComboAppeared=!1,this.isDestroyed=!1,this.isLeavingBattle=!1,this.hasDisposedBattleRuntime=!1,this.lobbyEnterPromise=null,this.hasReportedLevelExit=!1,this.hasScheduledIaaLevelEnter=!1,this.monsterSpawnPauseReasons=new Set,this.lastEmergencyKnockbackAvailable=!1,this.douyinCustomerAcquisitionVisibleDisposer=null,this.directPlayActivationDisposer=null,this.hasReportedDirectPlayBattleStart=!1,this.directPlayPreviewHiddenNodeStates=[],this.boardDragVisuals=new q({
            getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(De))?t:e.getEffectRoot()
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },setNodeLayerRecursive:function(t,n){
                return e.setNodeLayerRecursive(t,n)
            },preparePlayerUnitForDrag:function(t,n){
                var r;
                return null==(r=e.boardView)?void 0:r.preparePlayerUnitForDrag(t,n)
            },bringUnitNodeToTop:function(t){
                var n;
                return null==(n=e.boardView)?void 0:n.bringUnitNodeToTop(t)
            },shouldLogDragMove:function(){
                return e.shouldLogBoardDragMove()
            },logDragLayer:function(t,n,r){
                return e.logBoardDragLayer(t,n,r)
            }
        }),this.handDropGuideView=new z({
            getHandRoot:function(){
                return e.getHandRoot()
            },getSlot:function(t){
                return e.getHandUnitSlot(t)
            },getGuideSpriteFrame:function(){
                return e.assets.handDropGuideSpriteFrame
            },ensureGuideSpriteFrame:function(){
                return e.ensureHandDropGuideSpriteFrame()
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },bringDraggingHandUnitToTop:function(){
                return e.getHandDrag().bringDraggingHandUnitToTop()
            }
        }),this.handDragPathView=new K({
            getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ae))?t:e.getEffectRoot()
            },getLineSpriteFrame:function(){
                return e.assets.handDragPathLineSpriteFrame
            },getArrowSpriteFrame:function(){
                return e.assets.handDragPathArrowSpriteFrame
            },getTargetSpriteFrame:function(){
                return e.assets.handDragPathTargetSpriteFrame
            },ensureSpriteFrames:function(){
                return e.ensureHandDragPathSpriteFrames()
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },setNodeLayerRecursive:function(t,n){
                return e.setNodeLayerRecursive(t,n)
            }
        }),this.itemTipsView=new tt({
            getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Fe))?t:e.getEffectRoot()
            },getDismissCaptureRoot:function(){
                return e.node
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },tipsPrefabPath:rt.popups.battleItemTips,dismissOnAnyTouch:!0,passDismissTouchThrough:!0,onDismiss:function(){
                e.hideAttackRangeGuide(),e.battleItems.handleTipsDismiss()
            }
        }),this.freeShovelRuntime=It.createFreeShovelRuntime((function(){
            return e.loadoutSnapshot
        })),this.battleItems=new Ut({
            context:this.runtimeContext,itemTipsView:this.itemTipsView,handDragPathView:this.handDragPathView,hideAttackRangeGuide:function(){
                return e.hideAttackRangeGuide()
            },getWorldPositionFromUiLocation:function(t,n){
                return e.getWorldPositionFromUiLocation(t,n)
            },getHandLocalPositionFromWorld:function(t){
                return e.getHandLocalPositionFromWorld(t)
            },findHandUnitSlotAtPosition:function(t){
                return e.findHandUnitSlotAtPosition(t)
            },getHandUnitSlot:function(t){
                return e.getHandUnitSlot(t)
            },tryRecycleHandUnitAtWorldPosition:function(t){
                return e.tryRecycleHandUnitAtWorldPosition(t)
            },tryUseYangzhiBottle:function(){
                return e.tryUseYangzhiBottle()
            },tryUseActiveItemAtWorldPosition:function(t,n){
                return e.tryUseActiveItemAtWorldPosition(t,n)
            },getLoadoutSnapshot:function(){
                return e.loadoutSnapshot
            }
        }),this.heroComposition=new St({
            configs:this.configs,getSimulator:function(){
                return e.simulator
            },getBoardView:function(){
                return e.boardView
            },itemTipsView:this.itemTipsView,clearDragGuides:function(){
                return e.clearDragGuides()
            },getStatTipsModifiers:function(){
                return e.getBattleItemStatTipsModifiers()
            },getActiveStatBuffItemIds:function(){
                return e.itemEffects.getActiveStatBuffItemIds()
            },getWenquRangeBonus:function(){
                return e.itemEffects.getWenquRangeBonus()
            },getEquippedWeaponIdForHero:function(t){
                return It.getEquippedWeaponIdForHero(e.loadoutSnapshot,t)
            }
        }),this.attackSfx=new wt({
            configs:this.configs,scheduleOnce:function(t,n){
                return e.scheduleBattleOnce(t,n)
            },getHeroUnitIdByUnitUid:function(t){
                return e.heroComposition.getHeroUnitIdByUnitUid(t)
            },getHeroWeaponIdByUnitUid:function(t){
                return e.heroComposition.getWeaponIdByUnitUid(t)
            }
        }),this.deityController=new Pt({
            context:this.runtimeContext,itemTipsView:this.itemTipsView,getSimulator:function(){
                return e.simulator
            },getBoardView:function(){
                return e.boardView
            },getRunConfig:function(){
                return e.currentRunConfig
            },getDeityLevel:function(t){
                return It.getDeityLevel(e.loadoutSnapshot,t)
            },hideAttackRangeGuide:function(){
                return e.hideAttackRangeGuide()
            },onRewardedAdCompleted:function(t){
                return e.recordBattleAssistAdCompleted(t)
            }
        }),this.realmController=new Tt({
            context:this.runtimeContext,configs:this.configs,itemTipsView:this.itemTipsView,hideAttackRangeGuide:function(){
                return e.hideAttackRangeGuide()
            },getRealmDrawProbability:function(t){
                return e.getRealmDrawProbability(t)
            },getVisibleRealms:function(){
                return e.getVisibleRealmsForCurrentRun()
            }
        }),this.itemEffects=new Ht({
            eventBus:this.eventBus,getSimulator:function(){
                return e.simulator
            },getBoardView:function(){
                return e.boardView
            },scheduleOnce:function(t,n){
                return e.scheduleOnce(t,n)
            },playIconPulse:function(t){
                return e.battleItems.playIconPulse(t,!0,false)
            },showPantaoReward:function(t,n){
                return e.battleItems.showPantaoReward(t,n)
            },showStartPantaoTip:function(){

            },setCooldownOverlay:function(t,n,r){
                return e.battleItems.setCooldownOverlay(t,n,r)
            },setItemIconOpacity:function(t,n){
                return e.battleItems.setItemIconOpacity(t,n)
            },tryGrantShovelToHand:function(){
                return e.tryGrantShovelToHand()
            },tryAutoClearRandomGrass:function(){
                return e.tryAutoClearRandomGrass()
            },getClearableGrassCells:function(){
                var t,n;
                return null!=(t=null==(n=e.boardView)?void 0:n.getClearableGrassCells())?t:[]
            },getLoadoutSnapshot:function(){
                return e.loadoutSnapshot
            },trackItemTrigger:function(t,n,r){
                return e.trackBattleItemUse(t,n,r)
            }
        }),this.combatEvents=new bt({
            eventBus:this.eventBus,getBoardView:function(){
                return e.boardView
            },getHud:function(){
                return e.getHud()
            },heroComposition:this.heroComposition,attackSfx:this.attackSfx,getActiveHeroUnitIds:function(){
                var t,n;
                return null!=(t=null==(n=e.simulator)?void 0:n.getActiveHeroUnitIds())?t:[]
            },getSceneFlow:function(){
                return e.getSceneFlow()
            },refreshTangSengAlert:function(){
                return e.refreshTangSengAlert()
            },getBattleItemIconWorldPosition:function(t){
                return e.battleItems.getIconWorldPosition(t)
            },getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ie))?t:e.getEffectRoot()
            },showWeaponDropTip:function(t,n,r){
                return e.battleItems.showWeaponDropTip(t,n,r)
            },isDamageNumbersEnabled:function(){
                return It.isDamageNumbersEnabled()
            },shouldMuteMonsterSpawnSfx:function(){
                return ne(e.currentRunConfig)
            },isHuaguoshanDefenseRun:function(){
                return ne(e.currentRunConfig)
            }
        }),this.handMergeAnimator=new Y({
            assets:this.assets,getHandRoot:function(){
                return e.getHandRoot()
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },acquireNode:function(t,n){
                return e.transientNodePool.acquire(t,n)
            },releaseNode:function(t,n){
                return e.releaseTransientNode(t,n)
            },scheduleOnce:function(t,n){
                return e.scheduleOnce(t,n)
            }
        }),this.hand=new Vt({
            context:this.runtimeContext,assets:this.assets,handMergeAnimator:this.handMergeAnimator,bindUnitDrag:function(t,n,r,i){
                return e.getHandDrag().bindUnitDrag(t,n,r,i)
            },getSummonSourceIcon:function(t){
                return e.realmController.getSummonSourceIcon(t)
            },isCurrentSummonSerial:function(t){
                return t===e.summonAnimationSerial
            },hideAttackRangeGuide:function(){
                return e.hideAttackRangeGuide()
            },hideTips:function(){
                return e.battleItems.hideTips()
            },isDraggingSlot:function(t){
                return e.getHandDrag().getDraggingSlotIndex()===t
            },freeShovel:this.freeShovelRuntime,getRunConfig:function(){
                return e.currentRunConfig
            },getBattleSpeedMultiplier:function(){
                return e.battleSpeedMultiplier
            },setBattleSpeedMultiplier:function(t){
                return e.setBattleSpeedMultiplier(t)
            },shouldHideAdShove:function(){
                var t;
                return!0===(null==(t=e.firstBattleTutorial)?void 0:t.isActive())
            },shouldStrongPromptAdShove:function(){
                return e.shouldStrongPromptAdShove()
            },isHuaguoshanDefenseRun:function(){
                return ne(e.currentRunConfig)
            },hasClearableGrassCells:function(){
                var t,n;
                return(null!=(t=null==(n=e.boardView)?void 0:n.getClearableGrassCells().length)?t:0)>0
            },grantHuaguoshanAdPantaoReward:function(t,n){
                return e.grantHuaguoshanAdPantaoReward(t,n)
            },isEmergencyKnockbackAvailable:function(){
                return e.isEmergencyKnockbackAvailable()
            },executeEmergencyKnockback:function(){
                return e.executeEmergencyKnockback()
            },onRewardedAdCompleted:function(t){
                return e.recordBattleAssistAdCompleted(t)
            }
        }),this.shovelToolAnimator=new Gt({
            assets:this.assets,isAlive:function(){
                return e.isBattlePageAlive()
            },getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ie))?t:e.getEffectRoot()
            },getBoardCellWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getBoardCellWorldPosition(t))?n:null
            },playGrassHorizontalErase:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.boardView)?void 0:i.playGrassHorizontalErase(t,n))&&r
            },clearGrassAtCell:function(t){
                var n;
                return null==(n=e.boardView)?void 0:n.clearGrassAtCell(t)
            },bringHandNodeToEffectRoot:function(t){
                return e.bringHandNodeToEffectRoot(t)
            },setNodeLayerRecursive:function(t,n){
                return e.setNodeLayerRecursive(t,n)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            }
        }),this.dropGuides=new Nt({
            configs:this.configs,hand:this.hand,handDropGuideView:this.handDropGuideView,getBoardView:function(){
                return e.boardView
            },getSimulator:function(){
                return e.simulator
            },getMap:function(){
                var t;
                return null!=(t=e.mapVariants[e.currentMapIndex])?t:null
            },canPlaceBoardUnitIntoHand:function(t,n){
                return e.canPlaceBoardUnitIntoHand(t,n)
            },canSwapBoardUnitIntoHand:function(t,n){
                return e.canSwapBoardUnitIntoHand(t,n)
            }
        }),this.summonAnimator=new J({
            assets:this.assets,getEffectRoot:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ie))?t:e.getEffectRoot()
            },getSummonSourceIcon:function(t){
                return e.realmController.getSummonSourceIcon(t)
            },getHandUnitSlot:function(t){
                return e.getHandUnitSlot(t)
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },scheduleOnce:function(t,n){
                return e.scheduleOnce(t,n)
            },isAlive:function(){
                return e.isBattlePageAlive()
            },isCurrentSummonSerial:function(t){
                return t===e.summonAnimationSerial
            },preloadHandUnitSpriteFrame:function(t){
                return e.hand.loadUnitSpriteFrame(t,(function(){

                }))
            },revealHandUnitInSlot:function(t,n,r){
                return e.hand.revealInSlot(t,n,r)
            },acquireNode:function(t,n){
                return e.transientNodePool.acquire(t,n)
            },releaseNode:function(t,n){
                return e.releaseTransientNode(t,n)
            }
        }),this.dragResolver=new O({
            configs:this.configs,clearDragGuides:function(){
                return e.clearDragGuides()
            },getClearableGrassCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getClearableGrassCellAtWorldPosition(t))?n:null
            },getCoveredPlayerCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getCoveredPlayerCellAtWorldPosition(t))?n:null
            },playShoveClearGrass:function(t,n,r,i){
                return e.playShoveClearGrass(t,n,r,i)
            },getBuildableCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getBuildableCellAtWorldPosition(t))?n:null
            },getBoardCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getBoardCellAtWorldPosition(t))?n:null
            },unlockPlayerCell:function(t){
                return e.clearCoveredOrUnlockPlayerCell(t)
            },isAdShoveSlot:function(t){
                return e.hand.isAdShoveSlot(t)
            },tryBeginAdShoveUse:function(){
                return e.hand.tryBeginAdShoveUse()
            },isGoldShovelUse:function(){
                return e.hand.isGoldShovelUseInProgress()
            },onGoldShovelClear:function(t){
                return e.grantGoldShovelPantaoReward(t)
            },finishAdShoveUse:function(){
                return e.hand.finishAdShoveUse()
            },placePlayerUnitFromHand:function(t,n,r){
                return e.placePlayerUnitFromHandForDrag(t,n,r)
            },mergeHandUnitIntoPlayerUnit:function(t,n,r){
                return e.mergeHandUnitIntoPlayerUnitForDrag(t,n,r)
            },getPlayerUnitAtCell:function(t){
                var n,r;
                return null!=(n=null==(r=e.simulator)?void 0:r.getPlayerUnitAtCell(t))?n:null
            },replacePlayerUnitFromHand:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.simulator)?void 0:i.replacePlayerUnitFromHand(t.id,n,t.runtimeUid))?r:null
            },createHandUnitFromRuntime:function(t){
                return e.createHandUnitFromRuntimeForCurrentRun(t)
            },removePlayerUnitToHand:function(t){
                var n,r;
                return null!=(n=null==(r=e.simulator)?void 0:r.removePlayerUnitToHand(t))?n:null
            },mergeUnits:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.simulator)?void 0:i.mergeUnits(t,n))?r:null
            },swapPlayerUnits:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.simulator)?void 0:i.swapPlayerUnits(t,n))?r:null
            },movePlayerUnitToCell:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.simulator)?void 0:i.movePlayerUnitToCell(t,n))?r:null
            },getRuntimeUnit:function(t){
                var n,r;
                return null!=(n=null==(r=e.simulator)?void 0:r.getUnit(t))?n:null
            },tryRecycleHandUnitIntoBaguaFurnace:function(t){
                return e.tryRecycleHandUnitIntoBaguaFurnace(t)
            },canPlaceBoardUnitIntoHand:function(t,n){
                return e.canPlaceBoardUnitIntoHand(t,n)
            },placeBoardUnitIntoHand:function(t,n){
                return e.placeBoardUnitIntoHand(t,n)
            },canSwapBoardUnitIntoHand:function(t,n){
                return e.canSwapBoardUnitIntoHand(t,n)
            },swapBoardUnitIntoHand:function(t,n,r){
                return e.swapBoardUnitIntoHand(t,n,r)
            },findHandUnitSlotAtLocalPosition:function(t){
                return e.findHandUnitSlotAtPosition(t)
            },getHandLocalPositionFromWorld:function(t){
                return e.getHandLocalPositionFromWorld(t)
            },clearHandSlot:function(t){
                return e.clearHandSlot(t)
            },setHandSlotUnit:function(t,n){
                return e.setHandSlotUnit(t,n)
            },restoreHandSlotNode:function(t,n){
                return e.restoreHandSlotNode(t,n)
            },bindHandUnitDrag:function(t,n,r,i){
                return e.getHandDrag().bindUnitDrag(t,n,r,i)
            },replaceDraggedHandUnitNode:function(t,n){
                return e.replaceDraggedHandUnitNode(t,n)
            },tryMoveOrMergeHandUnit:function(t,n){
                return e.tryMoveOrMergeHandUnit(t,n)
            },resolveHeroCharFeedExp:function(t){
                return e.resolveHeroCharFeedExpDrag(t)
            },canResolveHandUnitDrag:function(t){
                return e.canResolveFirstBattleTutorialHandDrag(t)
            },cleanupBoardDragVisual:function(t,n){
                return e.boardDragVisuals.cleanup(t,n)
            },removeBoardUnit:function(t){
                var n;
                null==(n=e.boardView)||n.removeUnit(t),e.heroComposition.refresh()
            },updateBoardUnit:function(t,n,r){
                var i;
                return null==(i=e.boardView)?void 0:i.updateUnit(t,n,r)
            },onBoardUnitsChanged:function(){
                return e.handleBoardUnitsChanged()
            }
        }),this.boardDrag=new Mt({
            getBoardView:function(){
                return e.boardView
            },getRuntimeUnit:function(t,n){
                var r,i;
                return null!=(r=null==(i=e.simulator)?void 0:i.getUnit(t))?r:n
            },boardDragVisuals:this.boardDragVisuals,dragResolver:this.dragResolver,hideTips:function(){
                return e.battleItems.hideTips()
            },clearDragGuides:function(){
                return e.clearDragGuides()
            },showBoardUnitTips:function(t){
                return e.showBoardUnitTips(t)
            },showBoardUnitDropGuides:function(t){
                return e.dropGuides.showBoardUnitDropGuides(t)
            },getDragPathTargetWorldPosition:function(t){
                return e.getHandDrag().getDragPathTargetWorldPosition(t)
            },showDragPath:function(t,n){
                return e.handDragPathView.show(t,n)
            },updateDragPath:function(t){
                return e.handDragPathView.update(t)
            },hideDragPath:function(){
                return e.handDragPathView.hide()
            },getRangeBonus:function(){
                return e.itemEffects.getWenquRangeBonus()
            },shouldLogDragMove:function(t){
                return e.shouldLogBoardDragMove(t)
            },logDragLayer:function(t,n,r){
                return e.logBoardDragLayer(t,n,r)
            },playPutonSfx:function(){
                return vt.playPutonSfx()
            },canInteractWithBoardUnit:function(){
                return e.canInteractWithFirstBattleTutorialBoardUnit()
            }
        })
    }
    getHud() {
        var t=this;
        return this.hud||(this.hud=new Bt({
            context:this.runtimeContext,assets:this.assets,pantaoLabel:this.pantaoLabel,waveLabel:this.waveLabel,summonButtonRoot:this.summonButtonRoot,summonCostLabel:this.summonCostLabel,getSimulator:function(){
                return t.simulator
            },getRunConfig:function(){
                return t.currentRunConfig
            },getTrialTitle:function(){
                return t.currentTrialTitle
            },getBossNameForWave:function(e){
                return t.getBossNameForWave(e)
            }
        })),this.hud
    }
    getBossNameForWave(t) {
        var e;
        if(ne(this.currentRunConfig))return this.huaguoshanDefenseRules.getBossNameForWave(t);
        var n=this.configs.getBossByTrialOrder(this.currentRunConfig.trialOrder);
        return null!=(e=null==n?void 0:n.name)?e:null
    }
    getSceneFlow() {
        var t=this;
        return this.sceneFlow||(this.sceneFlow=new Rt({
            context:this.runtimeContext,backgroundRoot:this.backgroundRoot,getRunConfig:function(){
                return t.currentRunConfig
            },playBossDefeatBreakEffect:function(){
                var e,n;
                return null!=(e=null==(n=t.boardView)?void 0:n.playBossDefeatBreakEffect())?e:Promise.resolve()
            },showWeaponFragmentRewardTip:function(e){
                var n=et(e.weaponId);
                n&&t.battleItems.showWeaponFragmentRewardTip(n.name,e.fragmentsAdded,n.quality)
            },returnToLobbyAfterResult:function(){
                return t.leaveBattleAfterResult()
            }
        })),this.sceneFlow
    }
    getHandDrag() {
        var t=this;
        return this.handDrag||(this.handDrag=new Wt({
            configs:this.configs,hand:this.hand,handDragPathView:this.handDragPathView,itemTipsView:this.itemTipsView,heroComposition:this.heroComposition,battleItems:this.battleItems,dropGuides:this.dropGuides,dragResolver:this.dragResolver,getBoardView:function(){
                return t.boardView
            },getUnitConfig:function(e){
                return t.getPlayerUnitConfigForCurrentRun(e.id)
            },getRangeBonus:function(){
                return t.itemEffects.getWenquRangeBonus()
            },getStatTipsModifiers:function(){
                return t.getBattleItemStatTipsModifiers()
            },getTipsModeOptions:function(){
                return{
                    heroCharFeedExpEnabled:ne(t.currentRunConfig)
                }
            },clearDragGuides:function(){
                return t.clearDragGuides()
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },bringHandDragNodeToTopLayer:function(e){
                return t.bringHandNodeToEffectRoot(e)
            },playPutonSfx:function(){
                return vt.playPutonSfx()
            },canInteractWithHandUnit:function(e,n){
                return t.canInteractWithFirstBattleTutorialHandUnit(e,n)
            }
        })),this.handDrag
    }
    getPlayerUnitConfigForCurrentRun(t) {
        if(ne(this.currentRunConfig)){
            var e=re(t);
            if(e){
                var n=ie(this.configs,e.type,e.level);
                if(n)return n
            }
        }return this.configs.getUnit(t)
    }
    start() {
        var t=s(l().mark((function t(){
            return l().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return this.registerRewardedVideoPauseHandler(),t.prev=1,t.next=4,this.startBattlePage();
                    case 4:t.next=11;
                    break;
                    case 6:if(t.prev=6,t.t0=t.catch(1),!this.isLeavingBattle&&!this.isDestroyed){
                        t.next=10;
                        break
                    }return t.abrupt("return");
                    case 10:console.error("[BattlePageController] start failed",t.t0);
                    case 11:case"end":return t.stop()
                }
            }),t,this,[[1,6]])
        })));

        return t.apply(this,arguments)
    }
    startBattlePage() {
        var t=s(l().mark((function t(){
            var e,n,r,i,a,o,u,d,c,h,f,g,p,m,v,y,B=this;
            return l().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!Ct()){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:if(this.isBattlePageAlive()){
                        t.next=4;
                        break
                    }return t.abrupt("return");
                    case 4:return C.preloadScene(lt.Lobby),this.handDrawCount=0,this.resetHuaguoshanTangSengGuaranteeState(),X.resetBattleState(),this.handDrawRng.reset(this.currentRunConfig.seed,29),this.isIntroRunning=!0,this.setBattleGameplayVisible(!1),o=this.getHud(),u=this.getSceneFlow(),d=ct(ne(this.currentRunConfig)?"huaguoshanDefenseRun":"normalBattleRun"),c=this.isDirectPlayCustomerAcquisitionRun(),h=!c&&d.steps.some((function(t){
                        return"levelIntro"===t.id&&t.enabled
                    })),(f=h?u.createLevelIntroBaseLayer():null)||this.releaseSceneEntryCoverAfterLocalCoverReady(null),vt.warmupPutonSfx(),u.setupBattleBackground(),o.layoutTopHud(),o.configureLabels(),o.preloadWaveStartTip(),this.hand.ensureBowArrowSpriteFrame(),this.preloadBasicSoldierLevel5HandSprites(),this.assets.ensureHandMergeArrowSpriteFrame((function(){

                    })),this.ensureHandDragPathSpriteFrames(),t.next=29,T.loadAll();
                    case 29:if(g=t.sent,this.isBattlePageAlive()){
                        t.next=32;
                        break
                    }return t.abrupt("return");
                    case 32:return this.configs.load(g),this.loadoutSnapshot=It.createSnapshot(this.currentRunConfig),t.next=36,u.loadCurrentTrialTitle();
                    case 36:if(this.currentTrialTitle=t.sent,this.isBattlePageAlive()){
                        t.next=39;
                        break
                    }return t.abrupt("return");
                    case 39:return this.combatEvents.bind(),this.bindAnalyticsEvents(),this.bindPerformanceHud(),p=ne(this.currentRunConfig),m=p?this.huaguoshanDefenseRules.createMap():this.configs.getMap(this.currentRunConfig.mapId),v=p?m:c?k.generate(m):k.generateRandomFromPool(this.configs.getMaps(),m,this.isHeroWeaponActionTestMode()),this.mapVariants=[v],this.currentMapIndex=0,this.isDirectPlayCustomerAcquisitionRun()||jt.trackEnterLevel({
                        runConfig:this.currentRunConfig,map:v,levelName:this.currentTrialTitle
                    }),o.refreshWaveLabel(),null==(e=this.boardView)||e.setHyakkiYagyoWarningLayerProvider((function(){
                        var t;
                        return null!=(t=B.getEffectRootLayer(Ee))?t:B.getEffectRoot()
                    })),null==(n=this.boardView)||n.setHeroControlCountdownEnabled(!0),null==(r=this.boardView)||r.setEnemyExitSpritePath(v.enemyExitSpritePath),null==(i=this.boardView)||i.setCoreSpritePath(v.coreSpritePath),null==(a=this.boardView)||a.setup(this.configs.getLayout(),v),o.layoutBoardAnchoredControls(),this.bindBoardUnitDrag(),this.lastEmergencyKnockbackAvailable=!1,this.hand.resetAdShoveForNewBattle(),this.hand.resetBattleSpeedForNewBattle(),this.resetHandSlots(),o.scaleBattleControlButtons(),this.battleItems.configureEquippedIcons(),this.bindButtons(),this.realmController.bindTips(),this.battleItems.bindIconTips(),this.realmController.startBreath(),y=new ht(d,{
                        battleEntryGate:function(){

                        },levelIntro:function(){
                            var t=s(l().mark((function t(){
                                return l().wrap((function(t){
                                    for(; ;
                                    )switch(t.prev=t.next){
                                        case 0:if(!c&&B.isBattlePageAlive()){
                                            t.next=2;
                                            break
                                        }return t.abrupt("return");
                                        case 2:return t.next=4,u.playLevelIntroTransition(f,B.currentTrialTitle,{
                                            onReady:function(){
                                                return B.releaseSceneEntryCoverAfterLocalCoverReady(f)
                                            }
                                        });
                                        case 4:case"end":return t.stop()
                                    }
                                }),t)
                            })));
                            return function(){
                                return t.apply(this,arguments)
                            }
                        }(),deitySelect:function(){
                            var t=s(l().mark((function t(){
                                return l().wrap((function(t){
                                    for(; ;
                                    )switch(t.prev=t.next){
                                        case 0:if(B.isBattlePageAlive()){
                                            t.next=2;
                                            break
                                        }return t.abrupt("return");
                                        case 2:return t.next=4,B.deityController.selectIfNeeded();
                                        case 4:case"end":return t.stop()
                                    }
                                }),t)
                            })));
                            return function(){
                                return t.apply(this,arguments)
                            }
                        }(),battle:function(){
                            var t=s(l().mark((function t(){
                                return l().wrap((function(t){
                                    for(; ;
                                    )switch(t.prev=t.next){
                                        case 0:if(B.isBattlePageAlive()){
                                            t.next=2;
                                            break
                                        }return t.abrupt("return");
                                        case 2:return B.setBattleGameplayVisible(!0),u.destroyLevelIntroBaseLayer(f),t.next=6,B.enterBattleRuntime(v,o);
                                        case 6:case"end":return t.stop()
                                    }
                                }),t)
                            })));
                            return function(){
                                return t.apply(this,arguments)
                            }
                        }(),result:function(){

                        }
                    }),t.prev=67,t.next=70,y.run();
                    case 70:return t.prev=70,this.isIntroRunning=!1,t.finish(70);
                    case 73:case"end":return t.stop()
                }
            }),t,this,[[67,,70,73]])
        })));

        return t.apply(this,arguments)
    }
    releaseSceneEntryCoverAfterLocalCoverReady(t) {
        var e=this;
        this.scheduleOnce((function(){
            e.isBattlePageAlive()&&ft(e.node,null!=t&&t.isValid?0:.05,.12)
        }),0)
    }
    setBattleGameplayVisible(t) {
        this.battleItems.setActiveSkillUiVisible(t);
        for(var e=0,n=Oe; e<n.length;
        e++){
            var r=n[e],i=this.node.getChildByName(r);
            i&&(i.active=t)
        }
    }
    enterBattleRuntime(_a0,_a1) {
        var t=s(l().mark((function t(e,n){
            var r,i,a,o,s,u,d,c,h,f,g,p,m,v;
            return l().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(null==(r=this.simulator)||r.dispose(),this.simulator=new A(this.configs,this.eventBus),this.clearMonsterSpawnPauseReasons(),this.heroComposition.clear(),this.attackSfx.clear(),this.firstBattleTutorialLayout=null,o=this.isDirectPlayCustomerAcquisitionRun(),this.simulator.start(this.currentRunConfig.trialId,e,this.currentRunConfig),this.setupCallOutController(),ne(this.currentRunConfig)?(this.setMonsterSpawnPause("huaguoshanPreparation",!0),null==(s=this.boardView)||s.showCorePresentation()):o&&(this.setMonsterSpawnPause("directPlayActivation",!0),this.simulator.setRuntimePlayerCoreInvincible(!0)),u=this.shouldStartFirstBattleTutorial(),this.setFirstBattleTutorialSummonButtonVisible(!u),this.hasReportedLevelExit=!1,this.hasScheduledIaaLevelEnter=!1,o||(this.reportIaaLevelEnterAfterFirstDraw(e),Yt.trackLevelStart({
                        runConfig:this.currentRunConfig,map:e,levelName:this.currentTrialTitle||"第"+Math.max(1,Math.floor(null!=(d=this.currentRunConfig.trialOrder)?d:1))+"难",source:"battle_runtime"
                    }),ut.reportBattleEnter({
                        trialOrder:null!=(c=this.currentRunConfig.trialOrder)?c:this.currentRunConfig.difficulty,trialId:this.currentRunConfig.trialId,levelName:this.currentTrialTitle||"第"+Math.max(1,Math.floor(null!=(h=this.currentRunConfig.trialOrder)?h:1))+"难",chapterId:this.currentRunConfig.chapterId,isTestRun:this.currentRunConfig.isTestRun
                    })),null==(i=this.boardView)||i.setBattleSpeedMultiplier(this.battleSpeedMultiplier),null==(a=this.boardView)||a.preloadThunderStrikeEffect(),this.loadoutSnapshot.equippedPassiveItems.includes("Passive_zhf")&&(null==(f=this.boardView)||f.preloadZhaohunBannerEffect()),this.deityController.applyStartEffects(),this.itemEffects.applyStartItems(),n.setupSummonButtonProgress(),n.refreshSummonCostLabel(),!o){
                        t.next=29;
                        break
                    }return this.hideDirectPlayCustomerAcquisitionPreviewUi(),t.next=26,this.prepareDirectPlayCustomerAcquisitionBattlePreview(e,u);
                    case 26:this.bindDirectPlayActivation(e,n),t.next=35;
                    break;
                    case 29:if(this.startFirstBattleTutorialIfNeeded(e,n),!this.isBattlePageAlive()){
                        t.next=33;
                        break
                    }return t.next=33,null==(g=this.boardView)?void 0:g.playTangSengIntroRun();
                    case 33:this.isBattlePageAlive()&&ne(this.currentRunConfig)&&(null==(p=this.boardView)||p.revealCoreHearts(),this.finishHuaguoshanPreparation()),this.isBattlePageAlive()&&(null==(m=this.boardView)||m.playEnemySpawnIntroBubble());
                    case 35:if(this.isBattlePageAlive()){
                        t.next=37;
                        break
                    }return t.abrupt("return");
                    case 37:ne(this.currentRunConfig)||null==(v=this.boardView)||v.revealCoreHearts(),this.attachCreatorStudio();
                    case 39:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    setupCallOutController() {
        var t,e=this;
        null==(t=this.callOutController)||t.dispose(),this.callOutController=null,Xt()&&de(this.currentRunConfig.currentCycle)&&(this.callOutController=new ue({
            context:this.runtimeContext,getResult:function(){
                var t,n;
                return null!=(t=null==(n=e.simulator)?void 0:n.getResult())?t:null
            },getWaveIndex:function(){
                var t,n;
                return null!=(t=null==(n=e.simulator)?void 0:n.getCurrentWaveIndex())?t:0
            },getWaveTotal:function(){
                var t,n;
                return null!=(t=null==(n=e.simulator)?void 0:n.getWaveTotal())?t:0
            },getAvailableHeroUnitIds:function(){
                var t,n;
                return null!=(t=null==(n=e.simulator)?void 0:n.getActiveHeroUnitIds())?t:[]
            },onSuccess:function(t){
                return e.onBattleCallOutSuccess(t)
            },setBattlePaused:function(t){
                return e.setBattlePaused("callOut",t)
            },getButtonGuideClickCount:function(){
                return It.getBattleCallOutButtonGuideClickCount()
            },recordButtonGuideClick:function(){
                return It.recordBattleCallOutButtonGuideClick()
            }
        }))
    }
    onBattleCallOutSuccess(t) {
        var e,n,r,i=null!=(e=null==(n=this.simulator)?void 0:n.forceFinalWaveByCallOut(t.hpMultiplier))&&e;
        i&&(null==(r=this.boardView)||r.playCallOutBossAnger(),vt.playCallOutBossAngerSfx());
        return i
    }
    attachCreatorStudio() {
        var t=this;
        !this.creatorIntegration&&this.simulator&&this.boardView&&(this.creatorIntegration=new le({
            pageRoot:this.node,configs:this.configs,boardView:this.boardView,getMap:function(){
                var e;
                return null!=(e=t.mapVariants[t.currentMapIndex])?e:null
            },getSimulator:function(){
                return t.simulator
            },getCellAtUiLocation:function(e,n){
                var r,i;
                return null!=(r=null==(i=t.boardView)?void 0:i.getBoardCellAtWorldPosition(t.getWorldPositionFromUiLocation(e,n)))?r:null
            },setPaused:function(e){
                t.setBattlePaused("creator",e)
            },refreshHeroes:function(){
                return t.heroComposition.refresh()
            }
        }),this.creatorIntegration.mount())
    }
    startFirstBattleTutorialIfNeeded(t,e,n) {
        var r,i;
        if(void 0===n&&(n={

        }),this.simulator&&!ne(this.currentRunConfig)&&!this.isHeroWeaponActionTestMode()&&!0!==this.currentRunConfig.isTestRun&&qt.shouldStart(this.currentRunConfig.trialOrder,this.currentRunConfig.currentCycle)){
            var a=null!=(r=this.firstBattleTutorialLayout)?r:this.pickFirstBattleTutorialLayout(t);
            if(!a)return console.warn("[BattlePageController] First battle tutorial skipped because no complete bow/Wukong/shovel layout was available."),this.setFirstBattleTutorialSummonButtonVisible(!0),void e.setFirstBattleTutorialFreeSummon(!1);
            this.setFirstBattleTutorialSummonButtonVisible(!0),e.setFirstBattleTutorialFreeSummon(!0),null==(i=this.firstBattleTutorial)||i.dispose();
            var o=this.isDirectPlayCustomerAcquisitionRun()?"directPlay":"standard";
            this.firstBattleTutorial=this.createFirstBattleTutorialController(o),this.firstBattleTutorialLayout=this.cloneFirstBattleTutorialLayout(a),!1!==n.pauseMonsters&&this.setMonsterSpawnPause("firstBattleTutorial",!0),jt.trackTutorialStart({
                runConfig:this.currentRunConfig
            }),te.reportTutorialStart({
                runConfig:this.currentRunConfig,map:t,levelName:this.currentTrialTitle
            }),this.firstBattleTutorial.start(a),e.refreshSummonCostLabel(),this.playFirstBattleTutorialSummonAppearBounce()
        }
    }
    shouldStartFirstBattleTutorial() {
        return!!this.simulator&&!this.isHeroWeaponActionTestMode()&&!0!==this.currentRunConfig.isTestRun&&qt.shouldStart(this.currentRunConfig.trialOrder,this.currentRunConfig.currentCycle)
    }
    prepareDirectPlayCustomerAcquisitionBattlePreview(_a0,_a1) {
        var t=s(l().mark((function t(e,n){
            var r,i,a;
            return l().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return null==(r=this.boardView)||r.showCorePresentation(),null==(i=this.boardView)||i.revealCoreHearts(),n&&this.reserveFirstBattleTutorialLayout(e),t.next=5,this.waitPageSeconds(1);
                    case 5:if(!this.isDestroyed&&null!=(a=this.node)&&a.isValid&&this.simulator&&!Qt.isAbandoned()){
                        t.next=7;
                        break
                    }return t.abrupt("return");
                    case 7:vt.playTangSengAlertSfx(),this.placeDirectPlayPreviewHero(e)||console.warn("[BattlePageController] Direct-play preview could not place the configured tutorial hero safely."),this.resumeDouyinCustomerAcquisitionMonsterSpawns(),Qt.isActive()&&this.simulator.setRuntimePlayerCoreInvincible(!1),this.refreshTangSengAlert();
                    case 12:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    waitPageSeconds(t) {
        var e=this;
        return new Promise((function(n){
            e.scheduleOnce(n,Math.max(0,t))
        }))
    }
    reserveFirstBattleTutorialLayout(t) {
        if(this.firstBattleTutorialLayout)return this.cloneFirstBattleTutorialLayout(this.firstBattleTutorialLayout);
        var e=this.pickFirstBattleTutorialLayout(t);
        return e&&(this.firstBattleTutorialLayout=this.cloneFirstBattleTutorialLayout(e)),e
    }
    placeDirectPlayPreviewHero(t) {
        var e,n,r=this.simulator,i=this.pickDirectPlayPreviewWukongPlacement(t);
        if(!r||!i)return!1;
        i.shouldUnlock&&(r.unlockPlayerCell(i.wu),r.unlockPlayerCell(i.kong),null==(e=this.boardView)||e.clearGrassAtCell(i.wu),null==(n=this.boardView)||n.clearGrassAtCell(i.kong));
        var a=this.getDirectPlayOpeningHeroUnitIds(),o=r.placePlayerUnitFromHand(a[0],i.wu),s=r.placePlayerUnitFromHand(a[1],i.kong);
        if(!o||!s){
            var l,u;
            if(o)r.removeRuntimeUnit(o.uid),null==(l=this.boardView)||l.removeUnit(o.uid);
            if(s)r.removeRuntimeUnit(s.uid),null==(u=this.boardView)||u.removeUnit(s.uid);
            return this.heroComposition.refresh(),!1
        }return this.heroComposition.refresh(),!0
    }
    pickDirectPlayPreviewWukongPlacement(t) {
        var e=this.simulator;
        return e?F.pick({
            map:t,tutorialReservedCells:this.firstBattleTutorialLayout?[this.firstBattleTutorialLayout.bow,this.firstBattleTutorialLayout.wu,this.firstBattleTutorialLayout.kong,this.firstBattleTutorialLayout.shovel]:[],canPlacePlayerUnit:function(t){
                return e.canPlacePlayerUnitFromHand(t)
            },hasPlayerUnit:function(t){
                return null!==e.getPlayerUnitAtCell(t)
            }
        }):null
    }
    setFirstBattleTutorialSummonButtonVisible(t) {
        var e,n;
        null!=(e=this.summonButtonRoot)&&e.isValid&&(this.summonButtonRoot.active=t,t||(null==(n=this.hud)||n.stopSummonButtonReadyPulse(),g.stopAllByTarget(this.summonButtonRoot),this.summonButtonRoot.setScale(p.ONE)))
    }
    hideDirectPlayCustomerAcquisitionPreviewUi() {
        var t,e,n;
        if(this.isDirectPlayCustomerAcquisitionRun()&&!(this.directPlayPreviewHiddenNodeStates.length>0)){
            var r=this.collectDirectPlayPreviewHiddenNodes();
            this.directPlayPreviewHiddenNodeStates=r.map((function(t){
                return{
                    node:t,active:t.active
                }
            }));
            for(var i,o=a(r); !(i=o()).done;
            ){
                i.value.active=!1
            }null==(t=this.hud)||t.stopSummonButtonReadyPulse(),this.battleItems.hideTips(),this.clearDragGuides(),null==(e=this.boardView)||e.hidePlacementGuide(),null==(n=this.boardView)||n.hideAttackRangeGuide()
        }
    }
    restoreDirectPlayCustomerAcquisitionPreviewUi() {
        var t,e,n,r=this.directPlayPreviewHiddenNodeStates.splice(0);
        if(0!==r.length){
            for(var i,o=a(r); !(i=o()).done;
            ){
                var s=i.value,l=s.node,u=s.active;
                l.isValid&&(l.active=u)
            }!this.isDestroyed&&null!=(t=this.node)&&t.isValid&&(null==(e=this.hud)||e.refreshSummonButtonProgress(),null==(n=this.hud)||n.refreshDamageMvp())
        }
    }
    collectDirectPlayPreviewHiddenNodes() {
        for(var t=[],e=new Set,n=0,r=qe; n<r.length;
        n++){
            var i,a=r[n];
            this.addDirectPlayPreviewHiddenNode(t,e,null!=(i=this.node.getChildByName(a))?i:this.findChildRecursive(this.node,a))
        }return t
    }
    addDirectPlayPreviewHiddenNode(t,e,n) {
        null!=n&&n.isValid&&!e.has(n)&&(e.add(n),t.push(n))
    }
    playFirstBattleTutorialSummonAppearBounce() {
        var t,e=this.summonButtonRoot;
        if(null!=e&&e.isValid){
            null==(t=this.hud)||t.stopSummonButtonReadyPulse(),g.stopAllByTarget(e);
            var n=new p(e.scale.x,e.scale.y,e.scale.z),r=function(t,e){
                return void 0===e&&(e=t),new p(n.x*t,n.y*e,n.z)
            };
            e.setScale(r(.52)),m(e).to(.16,{
                scale:r(1.18)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:r(.94,1.06)
            },{
                easing:"quadInOut"
            }).to(.1,{
                scale:r(1.06,.98)
            },{
                easing:"quadOut"
            }).to(.12,{
                scale:n
            },{
                easing:"sineOut"
            }).start()
        }
    }
    createFirstBattleTutorialController(t) {
        var e=this;
        return new Ot({
            getParent:function(){
                var t;
                return null!=(t=e.getEffectRootLayer(Ee))?t:e.getEffectRoot()
            },getPageRoot:function(){
                return e.node
            },getSummonButtonRoot:function(){
                return e.summonButtonRoot
            },getHandNode:function(t){
                return e.hand.getNode(t)
            },getHandUnit:function(t){
                return e.hand.getUnit(t)
            },getHandSlotWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.hand.getSlot(t))?void 0:r.worldPosition)?n:null
            },findBoardMergeTarget:function(){
                return e.findFirstBattleTutorialBoardMergeTarget()
            },getBoardCellWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getBoardCellWorldPosition(t))?n:null
            },getBoardCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getBoardCellAtWorldPosition(t))?n:null
            },getClearableGrassCellAtWorldPosition:function(t){
                var n,r;
                return null!=(n=null==(r=e.boardView)?void 0:r.getClearableGrassCellAtWorldPosition(t))?n:null
            },ensureTutorialShovelInHand:function(){
                return e.ensureTutorialShovelInHand()
            },ensureTransform:function(t,n,r){
                return e.ensureTransform(t,n,r)
            },setNodeLayerRecursive:function(t,n){
                return e.setNodeLayerRecursive(t,n)
            },getNodeChildCount:function(t){
                return e.getNodeChildCount(t)
            },onSkip:function(){
                return e.skipFirstBattleTutorial()
            },onComplete:function(){
                return e.completeFirstBattleTutorial()
            },onFirstBowPlaced:function(){
                return e.setMonsterSpawnPause("firstBattleTutorial",!1)
            },onTrackStep:function(t){
                return e.trackFirstBattleTutorialStep(t)
            },ensureSummonReady:function(){
                return e.ensureFirstBattleTutorialSummonRice()
            }
        },t)
    }
    trackFirstBattleTutorialStep(t) {
        jt.trackTutorialStep({
            runConfig:this.currentRunConfig,step:t.step,stepIndex:t.stepIndex,action:t.action
        })
    }
    pickFirstBattleTutorialLayout(t) {
        var e,n,r=this,i=this.simulator;
        return i?E.pick({
            map:t,canPlacePlayerUnit:function(e){
                return!r.isFirstBattleTutorialReservedCell(t,e)&&i.canPlacePlayerUnitFromHand(e)
            },clearableGrassCells:null!=(e=null==(n=this.boardView)?void 0:n.getClearableGrassCells())?e:[]
        }):null
    }
    cloneFirstBattleTutorialLayout(t) {
        return{
            bow:o({

            },t.bow),wu:o({

            },t.wu),kong:o({

            },t.kong),shovel:o({

            },t.shovel)
        }
    }
    isFirstBattleTutorialReservedCell(t,e) {
        var n,r;
        if(!D.isInside(t,e))return!0;
        var i=D.key(e);
        return[t.playerCoreCell].concat(null!=(n=t.playerCoreCells)?n:[],[t.enemyCoreCell],t.playerSpawnCells,t.enemySpawnCells,t.blockedCells,null!=(r=t.guaranteedRoute)?r:[]).some((function(t){
            return D.key(t)===i
        }))
    }
    ensureFirstBattleTutorialSummonRice() {
        var t;
        null!=(t=this.firstBattleTutorial)&&t.isActive()&&this.firstBattleTutorial.shouldUseFreeSummon()&&this.getHud().setFirstBattleTutorialFreeSummon(!0)
    }
    applyFirstBattleTutorialHandOverride(t) {
        var e,n,r=null!=(e=null==(n=this.firstBattleTutorial)?void 0:n.getForcedHandUnits())?e:[];
        if(0!==r.length)for(var i,s=a(r); !(i=s()).done;
        ){
            var l=i.value,u=l.slotIndex;
            if(!(u<0||u>=xt)){
                var d=this.getBasicHandUnit(l.unitId);
                if(d){
                    for(; t.length<=u;
                    )t.push(o({

                    },d));
                    t[u]=o({

                    },d)
                }
            }
        }
    }
    getBasicHandUnit(t) {
        var e;
        return null!=(e=L.find((function(e){
            return e.id===t
        })))?e:null
    }
    getDirectPlayOpeningHeroUnitIds() {
        var t=[ke,Le],e=this.currentRunConfig.directPlayOpeningHeroUnitIds;
        if(!this.isDirectPlayCustomerAcquisitionRun()||!e||2!==e.length)return t;
        var n=this.getBasicHandUnit(e[0]),r=this.getBasicHandUnit(e[1]);
        return"hero_char"!==(null==n?void 0:n.unitClass)||"hero_char"!==(null==r?void 0:r.unitClass)?t:[n.id,r.id]
    }
    findFirstBattleTutorialBoardMergeTarget() {
        var t,e,n=null!=(t=null==(e=this.firstBattleTutorialLayout)?void 0:e.bow)?t:null;
        if(!n||!this.simulator)return null;
        var r=this.getFirstBattleTutorialBoardMergeTargetAtSlot(zt,n);
        if(r)return r;
        for(var i=0; i<xt;
        i+=1){
            var a=this.getFirstBattleTutorialBoardMergeTargetAtSlot(i,n);
            if(a)return a
        }return null
    }
    getFirstBattleTutorialBoardMergeTargetAtSlot(t,e) {
        var n,r=this.hand.getUnit(t),i=this.hand.getNode(t);
        return r&&null!=i&&i.isValid&&null!=(n=this.simulator)&&n.canMergeHandUnitIntoPlayerUnit(r.id,e)?{
            sourceSlotIndex:t,cell:o({

            },e)
        }:null
    }
    placePlayerUnitFromHandForDrag(t,e,n) {
        var r,i,a,o=null!=(r=null==(i=this.simulator)?void 0:i.placePlayerUnitFromHand(t.id,e,t.runtimeUid))?r:null;
        o&&(null==(a=this.firstBattleTutorial)||a.onHandUnitPlaced(o,e,n));
        return o
    }
    mergeHandUnitIntoPlayerUnitForDrag(t,e,n) {
        var r,i,a,o=null!=(r=null==(i=this.simulator)?void 0:i.mergeHandUnitIntoPlayerUnit(t,e))?r:null;
        o&&(null==(a=this.firstBattleTutorial)||a.onHandUnitMergedIntoBoard(n,e));
        return o
    }
    canResolveFirstBattleTutorialHandDrag(t) {
        var e,n,r,i=null==(e=null==(n=this.firstBattleTutorial)?void 0:n.canResolveHandUnitDrag(t))||e;
        i||(null==(r=this.firstBattleTutorial)||r.remindCurrentStep());
        return i
    }
    canInteractWithFirstBattleTutorialHandUnit(t,e) {
        var n,r,i,a=null==(n=null==(r=this.firstBattleTutorial)?void 0:r.canInteractWithHandUnit(t,e))||n;
        a||(null==(i=this.firstBattleTutorial)||i.remindCurrentStep());
        return a
    }
    canInteractWithFirstBattleTutorialBoardUnit() {
        var t,e,n,r=null==(t=null==(e=this.firstBattleTutorial)?void 0:e.canInteractWithBoardUnit())||t;
        r||(null==(n=this.firstBattleTutorial)||n.remindCurrentStep());
        return r
    }
    skipFirstBattleTutorial() {
        var t;
        if(null!=(t=this.firstBattleTutorial)&&t.isActive()){
            var e=this.firstBattleTutorial.getCurrentAnalyticsStep();
            jt.trackTutorialFinish({
                runConfig:this.currentRunConfig,step:e.step,stepIndex:e.stepIndex,result:"skip",reason:"skip_button"
            }),qt.markSkipped(),this.finishFirstBattleTutorialRuntime()
        }
    }
    completeFirstBattleTutorial() {
        jt.trackTutorialFinish({
            runConfig:this.currentRunConfig,step:"guide_complete",stepIndex:7,result:"guide_complete"
        }),this.finishFirstBattleTutorialRuntime()
    }
    finishFirstBattleTutorialRuntime() {
        var t,e;
        null==(t=this.firstBattleTutorial)||t.dispose(),this.firstBattleTutorial=null,this.firstBattleTutorialLayout=null,this.setFirstBattleTutorialSummonButtonVisible(!0),null==(e=this.hud)||e.setFirstBattleTutorialFreeSummon(!1),this.setMonsterSpawnPause("firstBattleTutorial",!1),this.getHud().refreshSummonCostLabel(),this.refreshAdShoveButtonSafely()
    }
    ensureTutorialHandUnitVisible(t) {
        var e=this.hand.getUnit(t);
        if(e){
            var n=this.hand.getNode(t);
            n&&v(n,!0)?n.active=!0:this.hand.createUnitInSlot(e,t)
        }
    }
    ensureTutorialShovelInHand() {
        for(var t=0; t<xt;
        t+=1){
            var e;
            if((null==(e=this.hand.getUnit(t))?void 0:e.id)===Kt)return this.ensureTutorialHandUnitVisible(t),t
        }var n=this.getBasicHandUnit(Kt);
        if(!n)return null;
        var r=Jt;
        if(this.hand.getUnit(r)){
            r=-1;
            for(var i=xt-1; i>=0;
            i-=1)if(!this.hand.getUnit(i)){
                r=i;
                break
            }
        }return r<0&&(r=Jt),this.hand.createUnitInSlot(o({

        },n),r),r
    }
    shouldStrongPromptAdShove() {
        var t,e,n,r=this.simulator;
        return!(!r||null!=(t=this.firstBattleTutorial)&&t.isActive()||"playing"!==r.getResult()||(null!=(e=null==(n=this.boardView)?void 0:n.getClearableGrassCells().length)?e:0)<=0)&&r.countPlaceablePlayerCells()<=0
    }
    handleBoardUnitsChanged() {
        this.heroComposition.refresh(),this.refreshAdShoveButtonSafely()
    }
    finishHuaguoshanPreparation() {
        this.setMonsterSpawnPause("huaguoshanPreparation",!1)
    }
    registerRewardedVideoPauseHandler() {
        var t=this;
        this.rewardedVideoPauseRegistrationDisposer||(this.rewardedVideoPauseRegistrationDisposer=$t.registerHandler({
            pauseRewardedVideo:function(e){
                var n;
                !t.isDestroyed&&null!=(n=t.node)&&n.isValid&&(t.rewardedVideoPauseSessionIds.add(e),t.setBattlePaused("rewardedVideo",!0))
            },resumeRewardedVideo:function(e){
                t.rewardedVideoPauseSessionIds.delete(e),t.setBattlePaused("rewardedVideo",t.rewardedVideoPauseSessionIds.size>0)
            }
        }))
    }
    setBattlePaused(t,e) {
        var n=this.isBattlePaused();
        e?this.battlePauseReasons.add(t):this.battlePauseReasons.delete(t);
        var r=this.isBattlePaused();
        n!==r&&this.applyBattlePauseState(r)
    }
    isBattlePaused() {
        return this.battlePauseReasons.size>0
    }
    applyBattlePauseState(t) {
        if(this.isDestroyed||this.isLeavingBattle)this.discardPausedBattleActions();
        else{
            if(t)return this.pauseBattleSchedulers(),void this.pauseBattleTweens();
            this.resumeBattleTweens(),this.resumeBattleSchedulers()
        }
    }
    discardPausedBattleActions() {
        this.battlePauseReasons.clear(),this.battlePauseActionTargets=[];
        for(var t,e=a(this.battlePauseSchedulerTargets); !(t=e()).done;
        ){
            var n=t.value;
            v(n,!0)&&n.unscheduleAllCallbacks()
        }this.battlePauseSchedulerTargets.length=0
    }
    pauseBattleSchedulers() {
        var t=C.getScheduler();
        this.pauseBattleSchedulerTarget(t,this),this.boardView&&this.pauseBattleSchedulerTarget(t,this.boardView)
    }
    pauseBattleSchedulerTarget(t,e) {
        var n=e;
        !e.isValid||this.battlePauseSchedulerTargets.includes(e)||t.isTargetPaused(n)||(t.pauseTarget(n),this.battlePauseSchedulerTargets.push(e))
    }
    resumeBattleSchedulers() {
        for(var t,e=C.getScheduler(),n=a(this.battlePauseSchedulerTargets); !(t=n()).done;
        ){
            var r=t.value;
            null!=r&&r.isValid&&e.resumeTarget(r)
        }this.battlePauseSchedulerTargets.length=0
    }
    pauseBattleTweens() {

    }
    resumeBattleTweens() {
        this.battlePauseActionTargets=[]
    }
    onBattleInteractionForRewardedVideoRecovery() {
        $t.recoverFromBattleInteraction()
    }
    update(t) {
        var e,n,r,i,a,o;
        if(!this.isLeavingBattle){
            var s=this.performanceMonitor.nowMs(),l=this.performanceMonitor.shouldCaptureDetailedFrame(t),u=0;
            if(!this.isBattlePaused()){
                if(!this.isIntroRunning){
                    var d=this.performanceMonitor.nowMs();
                    this.updateSimulatorWithBattleSpeed(t,l),u=this.performanceMonitor.elapsedMsSince(d),this.deityController.update(this.getScaledBattleDelta(t)),this.combatEvents.update(t)
                }this.itemEffects.update(this.getScaledBattleDelta(t)),this.realmController.update(t)
            }null==(e=this.firstBattleTutorial)||e.update(),null==(n=this.callOutController)||n.update(t);
            var c=this.performanceMonitor.elapsedMsSince(s);
            this.performanceMonitor.recordFrame(t,u,c,l?{
                simulator:null!=(r=null==(i=this.simulator)?void 0:i.getRuntimeMetrics())?r:null,board:null!=(a=null==(o=this.boardView)?void 0:o.getRuntimeVisualMetrics())?a:null,pageEffectNodeCount:this.countNodesRecursive(this.getEffectRoot()),pagePool:this.transientNodePool.getStats()
            }:void 0)
        }
    }
    onDestroy() {
        this.isDestroyed=!0,this.trackLevelExit("page_destroy"),this.disposeBattleRuntime()
    }
    disposeBattleRuntime() {
        var t,e,n,r,i,a,o,s,l,u;
        if(!this.hasDisposedBattleRuntime){
            var d;
            if(this.hasDisposedBattleRuntime=!0,this.discardPausedBattleActions(),null==(t=this.rewardedVideoPauseRegistrationDisposer)||t.call(this),this.rewardedVideoPauseRegistrationDisposer=null,this.rewardedVideoPauseSessionIds.clear(),this.battlePauseReasons.delete("rewardedVideo"),null==(e=this.creatorIntegration)||e.dispose(),this.creatorIntegration=null,this.unscheduleAllCallbacks(),this.restoreDirectPlayCustomerAcquisitionPreviewUi(),this.battleItems.dispose(),this.itemEffects.dispose(),this.combatEvents.dispose(),null==(n=this.directPlayActivationDisposer)||n.call(this),this.directPlayActivationDisposer=null,this.clearMonsterSpawnPauseReasons(),this.disposeAnalyticsEvents(),null==(r=this.performanceHudDisposer)||r.call(this),this.performanceHudDisposer=null,this.performanceHud.dispose(),null==(i=this.firstBattleTutorial)||i.dispose(),null==(a=this.callOutController)||a.dispose(),this.callOutController=null,this.firstBattleTutorial=null,this.itemTipsView.dispose(),this.assets.dispose(),this.transientNodePool.clear(),this.performanceMonitor.reset(),this.heroComposition.clear(),this.attackSfx.clear(),this.deityController.dispose(),null==(o=this.simulator)||o.dispose(),this.simulator=null,null!=(s=this.summonButtonRoot)&&s.isValid)gt(this.summonButtonRoot,h.EventType.TOUCH_START,this.onBattleInteractionForRewardedVideoRecovery,this),gt(this.summonButtonRoot,h.EventType.TOUCH_END,this.onClickSummonBlade,this),null==(d=this.hud)||d.stopSummonButtonReadyPulse();
            gt(null==(l=this.boardView)?void 0:l.boardRoot,h.EventType.TOUCH_START,this.onBattleInteractionForRewardedVideoRecovery,this),this.realmController.unbindTips(),this.boardDrag.dispose(),this.boardView&&(this.boardView.onHeroComposeGroupTap=null,this.boardView.onHeroHammerShockwave=null),this.eventBus.clear(),this.handDragPathView.hide(),null==(u=this.handDrag)||u.clear(),this.realmController.stopBreath(),this.runtimeContext.dispose()
        }
    }
    onClickSummonBlade() {
        var t,e,n,r,i,a,o=this;
        if(this.onBattleInteractionForRewardedVideoRecovery(),null==(t=this.firstBattleTutorial)||!t.isActive()||this.firstBattleTutorial.canClickSummon()){
            vt.playClickSfx(),null==(e=this.boardView)||e.hideAttackRangeGuide(),this.ensureFirstBattleTutorialSummonRice();
            var s=!0===(null==(n=this.firstBattleTutorial)?void 0:n.isActive())&&this.firstBattleTutorial.shouldUseFreeSummon();
            if(null!=(r=this.simulator)&&r.trySpendRice(s?0:void 0,{
                countAsPlayerEnlist:!s
            })){
                this.getHud().refreshSummonCostLabel();
                var l=this.hand.suspendGoldShovelRewardsForHandRefresh();
                this.applyBaguaFurnaceHandRefreshRecycle(),this.resetHandSlots(),this.summonAnimationSerial+=1;
                var u=this.summonAnimationSerial,d=0===this.handDrawCount,c=this.buildHandDrawBoardContext(),h=this.isHeroWeaponActionTestMode(),f=h||this.isDirectPlayCustomerAcquisitionRun()?null:X.drawFirstTrialTutorialHand(this.configs,xt,this.currentRunConfig.trialOrder,this.currentRunConfig.currentCycle,this.handDrawCount,c,(function(){
                    return o.handDrawRng.next()
                })),g=h?X.drawHeroWeaponActionTestHand(this.configs,xt,(function(){
                    return o.handDrawRng.next()
                })):null!=f?f:X.drawHand(this.configs,xt,d?2:0,this.currentRunConfig.trialOrder,d,c,(function(){
                    return o.handDrawRng.next()
                }),null!=(i=this.currentRunConfig.dynamicAssist)?i:null);
                this.applyThirdTrialWukongHandOverride(g,d),this.applyFirstBattleTutorialHandOverride(g),this.applyHuaguoshanTangSengComboGuarantee(g,this.handDrawCount),this.applyHuaguoshanHandUnitVisuals(g),this.handDrawCount+=1;
                for(var p=0; p<xt;
                p++){
                    var m=g[p];
                    this.hand.setUnit(p,m);
                    var v=.25*Math.random();
                    this.summonAnimator.animateLotsThenRevealUnit(m,p,v,u)
                }this.hand.restoreGoldShovelRewardsAfterHandRefresh(l),this.realmController.playDrawnSummonSwingEffects(g),null==(a=this.firstBattleTutorial)||a.onSummonAccepted(),s&&this.getHud().setFirstBattleTutorialFreeSummon(!1)
            }
        }else this.firstBattleTutorial.remindCurrentStep()
    }
    canUseBaguaFurnaceRecycle() {
        return this.itemEffects.hasEquippedActive("active_hyb")&&this.battleItems.isItemVisible("active_hyb")
    }
    applyThirdTrialWukongHandOverride(t,e) {
        var n,r;
        if(!(!e||this.isHeroWeaponActionTestMode()||3!==Math.floor(null!=(n=this.currentRunConfig.trialOrder)?n:0)||1!==Math.max(1,Math.floor(null!=(r=this.currentRunConfig.currentCycle)?r:1))||t.length<2)){
            var i=this.getBasicHandUnit(ke),a=this.getBasicHandUnit(Le);
            if(i&&a){
                var s=t.length-1;
                t[t.length-2]=o({

                },i),t[s]=o({

                },a)
            }
        }
    }
    resetHuaguoshanTangSengGuaranteeState() {
        if(this.huaguoshanTangSengComboAppeared=!1,ne(this.currentRunConfig)){
            var t=Et(this.currentRunConfig.seed,1038);
            this.huaguoshanTangSengGuaranteeDrawIndex=1+Math.floor(t()*Math.max(1,4))
        }else this.huaguoshanTangSengGuaranteeDrawIndex=null
    }
    applyHuaguoshanTangSengComboGuarantee(t,e) {
        var n;
        if(!(this.isHeroWeaponActionTestMode()||!ne(this.currentRunConfig)||t.length<2))if(e<=0)this.removeHuaguoshanTangSengCardsFromFirstHand(t);
        else if(!this.huaguoshanTangSengComboAppeared)if(this.hasHuaguoshanTangSengCombo(t))this.huaguoshanTangSengComboAppeared=!0;
        else{
            var r=null!=(n=this.huaguoshanTangSengGuaranteeDrawIndex)?n:4;
            e<1||e>4||e<r||(this.forceHuaguoshanTangSengCombo(t),this.huaguoshanTangSengComboAppeared=!0)
        }
    }
    forceHuaguoshanTangSengCombo(t) {
        var e=this.getBasicHandUnit(Me),n=this.getBasicHandUnit(Ne);
        e&&n&&(t[0]=o({

        },e),t[1]=o({

        },n))
    }
    removeHuaguoshanTangSengCardsFromFirstHand(t) {
        var e=this;
        if(this.hasHuaguoshanTangSengCombo(t))for(var n=0; n<t.length;
        n+=1){
            var r=t[n];
            r.id!==Me&&r.id!==Ne||(t[n]=X.drawSoldier(this.configs,(function(){
                return e.handDrawRng.next()
            })))
        }
    }
    hasHuaguoshanTangSengCombo(t) {
        return t.some((function(t){
            return t.id===Me
        }))&&t.some((function(t){
            return t.id===Ne
        }))
    }
    applyHuaguoshanHandUnitVisuals(t) {
        if(ne(this.currentRunConfig))for(var e=0; e<t.length;
        e+=1)t[e]=this.applyHuaguoshanHandUnitVisual(t[e])
    }
    applyHuaguoshanHandUnitVisual(t) {
        var e;
        return ne(this.currentRunConfig)&&t&&ae(t.type)&&"hero_char"!==t.unitClass&&null!=(e=oe(t.type,t.level))?e:t
    }
    applyBaguaFurnaceHandRefreshRecycle() {
        if(this.simulator&&this.canUseBaguaFurnaceRecycle()){
            for(var t=0,e=0; e<xt;
            e++){
                var n=this.hand.getUnit(e);
                n&&(t+=this.getBaguaFurnaceRecycleReward(n))
            }t<=0||(this.simulator.grantRice(t),this.battleItems.showItemTriggerTip("active_hyb"),this.battleItems.playIconPulse("active_hyb",!1,!1),this.battleItems.showPantaoReward("active_hyb",t),this.trackBattleItemUse("active_hyb","recycle_on_draw",{
                riceReward:t
            }))
        }
    }
    isHeroWeaponActionTestMode() {
        return this.currentRunConfig.chapterId===dt
    }
    tryUseYangzhiBottle() {
        var t=this;
        if(!this.itemEffects.canUseYangzhiBottle(!1))return"unavailable";
        var e=this.hand.suspendGoldShovelRewardsForHandRefresh();
        try{
            for(var n=!1,r=this.buildHandDrawBoardContext(),i=0; i<xt;
            i++){
                var a,o=this.hand.getUnit(i);
                if(o){
                    var s=this.hand.getNode(i);
                    null!=s&&s.isValid&&this.hand.playYangzhiRefreshExit(s),this.discardHandHeroIdentity(o),this.hand.destroyNodeInSlot(i,null!=s?s:null),this.hand.clearSlot(i);
                    var l=Array.from({
                        length:xt
                    },(function(e,n){
                        return t.hand.getUnit(n)
                    })).filter((function(t){
                        return Boolean(t)
                    })),u=this.isHeroWeaponActionTestMode()?X.drawHeroWeaponActionTest(this.configs,(function(){
                        return t.handDrawRng.next()
                    })):X.draw(this.configs,this.currentRunConfig.trialOrder,l,r,(function(){
                        return t.handDrawRng.next()
                    }),null!=(a=this.currentRunConfig.dynamicAssist)?a:null);
                    this.hand.createUnitInSlot(this.applyHuaguoshanHandUnitVisual(u),i,!0,kt),n=!0
                }
            }return n?(vt.playClickSfx(),this.battleItems.hideTips(),this.itemEffects.markYangzhiBottleUsed(),this.trackBattleItemUse("active_yzyjp","refresh_hand"),"used"):"empty"
        }finally{
            this.hand.restoreGoldShovelRewardsAfterHandRefresh(e)
        }
    }
    tryUseActiveItemAtWorldPosition(t,e) {
        return"active_tcl"===t?this.tryUseTaichuTokenAtWorldPosition(e):"active_pgb"===t?this.tryUseJudgeBrushAtWorldPosition(e):"invalid_target"
    }
    tryUseTaichuTokenAtWorldPosition(t) {
        return this.itemEffects.canUseTaichuToken()?this.tryUpgradeHandUnitAtWorldPosition(t)||this.tryUpgradeBoardUnitAtWorldPosition(t)?(vt.playClickSfx(),this.battleItems.hideTips(),this.itemEffects.markTaichuTokenUsed(),this.battleItems.showItemTriggerTip("active_tcl"),this.battleItems.playIconPulse("active_tcl",!1,!1),"used"):"invalid_target":"unavailable"
    }
    tryUseJudgeBrushAtWorldPosition(t) {
        return this.itemEffects.canUseJudgeBrush()?this.tryChangeHandHeroCharAtWorldPosition(t)||this.tryChangeBoardHeroCharAtWorldPosition(t)?(vt.playClickSfx(),this.battleItems.hideTips(),this.itemEffects.markJudgeBrushUsed(),this.battleItems.showItemTriggerTip("active_pgb"),this.battleItems.playIconPulse("active_pgb",!1,!1),"used"):"invalid_target":"unavailable"
    }
    tryUpgradeHandUnitAtWorldPosition(t) {
        var e=this.getHandSlotIndexAtWorldPosition(t);
        if(null===e)return!1;
        var n=this.hand.getUnit(e),r=this.hand.getNode(e),i=n?this.getUpgradedBasicHandUnit(n):null;
        if(!n||!r||!i)return!1;
        var a=r.worldPosition.clone();
        return this.hand.setUnit(e,i),this.hand.replaceUnitNode(e,r,i),this.battleItems.showFloatingTextAtWorldPosition("升级",a),!0
    }
    tryUpgradeBoardUnitAtWorldPosition(t) {
        var e,n=this.getBoardPlayerUnitAtWorldPosition(t);
        if(!n)return!1;
        if("hero_char"===n.unitClass){
            var r,i=this.heroComposition.findByUnitUid(n.uid);
            return!(!i||null==(r=this.simulator)||!r.levelUpHeroComposeGroup(i.groupId))&&(this.heroComposition.refresh(),this.showUpgradeTextAtBoardUnit(n),!0)
        }var a=null==(e=this.simulator)?void 0:e.upgradePlayerUnit(n.uid);
        return!!a&&(this.heroComposition.refresh(),this.showUpgradeTextAtBoardUnit(a),!0)
    }
    tryChangeHandHeroCharAtWorldPosition(t) {
        var e=this.getHandSlotIndexAtWorldPosition(t);
        if(null===e)return!1;
        var n=this.hand.getUnit(e),r=this.hand.getNode(e);
        if(!n||!r||!W.isHeroCharUnit(n))return!1;
        var i=this.pickRandomHeroCharUnit(n.id);
        return!!i&&(this.discardHandHeroIdentity(n),this.hand.setUnit(e,i),this.hand.replaceUnitNode(e,r,i),!0)
    }
    tryChangeBoardHeroCharAtWorldPosition(t) {
        var e,n,r,i=this.getBoardPlayerUnitAtWorldPosition(t);
        if(!i||"hero_char"!==i.unitClass||this.heroComposition.findByUnitUid(i.uid))return!1;
        var a=this.pickRandomHeroCharUnit(i.configId);
        if(!a)return!1;
        var o=null==(e=this.simulator)?void 0:e.replaceBoardUnitWithHand(i.uid,a.id);
        return!!o&&(null==(n=this.boardView)||n.removeUnit(o.removedUnit.uid),null==(r=this.boardView)||r.updateUnit(o.placedUnit,!0),this.heroComposition.refresh(),!0)
    }
    getHandSlotIndexAtWorldPosition(t) {
        var e=this.getHandLocalPositionFromWorld(t);
        return e?this.findHandUnitSlotAtPosition(e):null
    }
    getBoardPlayerUnitAtWorldPosition(t) {
        var e,n,r,i=null==(e=this.boardView)?void 0:e.getBoardCellAtWorldPosition(t);
        return i&&null!=(n=null==(r=this.simulator)?void 0:r.getPlayerUnitAtCell(i))?n:null
    }
    getUpgradedBasicHandUnit(t) {
        if(!W.canUpgrade(t))return null;
        if(ne(this.currentRunConfig)&&ae(t.type))return oe(t.type,t.level+1);
        var e=this.configs.getUnit(t.id);
        if(!e.mergeTo)return null;
        var n=this.configs.getUnit(e.mergeTo);
        return M(n.id,n.type,n.level)
    }
    getMergedHandUnitForCurrentRun(t,e) {
        return W.canMerge(t,e)?ne(this.currentRunConfig)&&ae(t.type)?oe(t.type,t.level+1):W.getMergedUnit(this.configs,t,e):null
    }
    resolveHeroCharFeedExpDrag(t) {
        var e,n,r,i;
        if(!ne(this.currentRunConfig)||!W.isHeroCharUnit(t.unit))return"unhandled";
        var a=null==(e=this.boardView)?void 0:e.getBoardCellAtWorldPosition(t.node.worldPosition);
        if(!a)return"unhandled";
        if(null!=(n=this.simulator)&&n.isPlayerCellCovered(a))return this.battleItems.showFloatingTextAtWorldPosition("需先铲除",t.node.worldPosition),"blocked";
        var o=this.heroComposition.findByCell(a);
        if(!o)return"unhandled";
        var s=null!=(r=null==(i=this.boardView)?void 0:i.getBoardCellWorldPosition(a))?r:t.node.worldPosition;
        if(!this.canHeroCharFeedComposeGroup(t.unit,o))return"unhandled";
        var l=this.simulator;
        return l?l.getHeroComposeExp(o.groupId).level>=l.getHeroComposeMaxLevel()?(this.battleItems.showFloatingTextAtWorldPosition("已满级",s),"blocked"):l.awardHeroComposeGroupExp(o.groupId,Q)?(this.discardHandHeroIdentity(t.unit),this.clearHandSlot(t.slotIndex),t.node.destroy(),this.heroComposition.refresh(),vt.playEvent("battle.hand.merge"),this.battleItems.showFloatingTextAtWorldPosition("+"+Q+"经验",s),"resolved"):(this.battleItems.showFloatingTextAtWorldPosition("已满级",s),"blocked"):"blocked"
    }
    canHeroCharFeedComposeGroup(t,e) {
        var n,r=null!=(n=t.charId)?n:t.type;
        return!!r&&e.recipe.charIds.includes(r)
    }
    createHandUnitFromRuntimeForCurrentRun(t) {
        var e;
        return ne(this.currentRunConfig)&&re(t.configId)&&null!=(e=se(t))?e:W.createFromRuntime(t)
    }
    pickRandomHeroCharUnit(t) {
        var e,n=this,r=L.filter((function(e){
            return W.isHeroCharUnit(e)&&e.id!==t&&n.isHeroCharAllowedForCurrentRun(e)
        }));
        if(0===r.length)return null;
        var i=null!=(e=r[this.handDrawRng.pickIndex(r.length)])?e:r[0];
        return i?o({

        },i):null
    }
    showUpgradeTextAtBoardUnit(t) {
        var e,n=null==(e=this.boardView)?void 0:e.getBoardCellWorldPosition(t.position);
        n&&this.battleItems.showFloatingTextAtWorldPosition("升级",n)
    }
    grantGoldShovelPantaoReward(t) {
        var e,n,r,i;
        if(Zt()){
            var a=this.handDrawRng.range(0,_e),o=(null!=(e=We.find((function(t){
                return(a-=t.weight)<0
            })))?e:We[0]).value;
            null==(n=this.simulator)||n.grantRice(o);
            var s=null==(r=this.boardView)?void 0:r.getBoardCellWorldPosition(t);
            s&&this.battleItems.showPantaoRewardAtPositionWithColor(s,o,null!=(i=Ge[o])?i:Ge[20])
        }
    }
    grantHuaguoshanAdPantaoReward(t,e) {
        if(!ne(this.currentRunConfig)||!this.simulator||"playing"!==this.simulator.getResult())return!1;
        var n=Math.max(1,Math.floor(t));
        return this.simulator.grantRice(n),e?this.battleItems.showPantaoRewardAtPosition(e,n):at.show("蟠桃 +"+n),this.getHud().refreshSummonButtonProgress(),!0
    }
    buildHandDrawBoardContext() {
        var t,e=this.getAllowedHeroRealmsForCurrentRun(),n=this.getHeroCategoryWeightMultiplierForCurrentRun(),r=this.getToolCategoryWeightMultiplierForCurrentRun(),i=this.getHeroComboProgressRatesForCurrentRun(),o=this.getActiveHeroComboCountForCurrentRun(),s=this.getMaxHeroCharsPerHandForCurrentRun(),l=this.getHeroCharPityEnabledForCurrentRun(),u=this.getToolPityEnabledForCurrentRun(),d=this.getExtraHeroCharEntriesForCurrentRun(),c=null==(t=this.simulator)?void 0:t.getSnapshot();
        if(!c)return this.attachHandDrawBoardSpace(this.createHandDrawModeContext(e,n,r,i,o,s,l,u,d));
        var h=c.units.filter((function(t){
            return"player"===t.side&&"hero_char"===t.unitClass
        }));
        if(0===h.length)return this.attachHandDrawBoardSpace(this.createHandDrawModeContext(e,n,r,i,o,s,l,u,d));
        for(var f,g=Z.compose(h,this.configs.getHeroRecipes()),p=new Set,m=[],v=[],C={

        },y=a(g); !(f=y()).done;
        ){
            var B=f.value;
            m.push(B.recipe.heroUnitId);
            for(var R,S=a(B.unitUids); !(R=S()).done;
            ){
                var w=R.value;
                p.add(w)
            }var P,b=this.configs.getUnit(B.recipe.heroUnitId).summonRealm;
            if(b&&!v.includes(b)&&v.push(b),b)C[b]=(null!=(P=C[b])?P:0)+1
        }var T=h.filter((function(t){
            return!p.has(t.uid)
        })).map((function(t){
            return t.type
        })).filter((function(t){
            return"string"==typeof t&&t.length>0
        }));
        return this.attachHandDrawBoardSpace({
            boardHeroCharIds:T,activeHeroUnitIds:m,activeRealms:v,activeRealmHeroCounts:C,allowedHeroRealms:e,heroCategoryWeightMultiplier:n,toolCategoryWeightMultiplier:r,heroComboProgressRates:i,activeHeroComboCount:this.getActiveHeroComboCountForCurrentRun(C),maxHeroCharsPerHand:s,enableHeroCharPity:l,enableToolPity:u,extraHeroCharEntries:d
        })
    }
    attachHandDrawBoardSpace(t) {
        return this.simulator&&(t.placeableEmptyCellCount=this.simulator.countPlaceablePlayerCells()),t
    }
    createHandDrawModeContext(t,e,n,r,i,a,o,s,l) {
        var u={

        };
        return t&&(u.allowedHeroRealms=t),"number"==typeof e&&(u.heroCategoryWeightMultiplier=e),"number"==typeof n&&(u.toolCategoryWeightMultiplier=n),r&&(u.heroComboProgressRates=r),"number"==typeof i&&(u.activeHeroComboCount=i),"number"==typeof a&&(u.maxHeroCharsPerHand=a),"boolean"==typeof o&&(u.enableHeroCharPity=o),"boolean"==typeof s&&(u.enableToolPity=s),l&&l.length>0&&(u.extraHeroCharEntries=l),u
    }
    getAllowedHeroRealmsForCurrentRun() {
        return ["di"];
    }
    getVisibleRealmsForCurrentRun() {
        return this.getAllowedHeroRealmsForCurrentRun()
    }
    getHeroCategoryWeightMultiplierForCurrentRun() {
        var t,e;
        if(ne(this.currentRunConfig))return Math.max(0,null!=(t=null==(e=this.huaguoshanDefenseRules.config.handDraw)?void 0:e.heroCategoryWeightMultiplier)?t:1)
    }
    getHeroComboProgressRatesForCurrentRun() {
        var t;
        if(ne(this.currentRunConfig)&&!(this.handDrawCount<=0)){
            var e=null==(t=this.huaguoshanDefenseRules.config.handDraw)?void 0:t.heroComboProgressRates;
            return Array.isArray(e)?e.map((function(t){
                return Math.max(0,Math.min(1,t))
            })):void 0
        }
    }
    getActiveHeroComboCountForCurrentRun(t) {
        var e;
        if(ne(this.currentRunConfig))return Math.max(0,Math.floor(null!=(e=null==t?void 0:t.di)?e:0))
    }
    getMaxHeroCharsPerHandForCurrentRun() {
        var t;
        if(ne(this.currentRunConfig)){
            var e=null==(t=this.huaguoshanDefenseRules.config.handDraw)?void 0:t.maxHeroCharsPerHand;
            return"number"==typeof e?Math.max(0,Math.floor(e)):void 0
        }
    }
    getToolCategoryWeightMultiplierForCurrentRun() {
        var t,e;
        if(ne(this.currentRunConfig))return Math.max(0,null!=(t=null==(e=this.huaguoshanDefenseRules.config.handDraw)?void 0:e.toolCategoryWeightMultiplier)?t:1)
    }
    getHeroCharPityEnabledForCurrentRun() {
        var t;
        if(ne(this.currentRunConfig))return!1!==(null==(t=this.huaguoshanDefenseRules.config.handDraw)?void 0:t.enableHeroCharPity)
    }
    getToolPityEnabledForCurrentRun() {
        var t;
        if(ne(this.currentRunConfig))return!1!==(null==(t=this.huaguoshanDefenseRules.config.handDraw)?void 0:t.enableToolPity)
    }
    getExtraHeroCharEntriesForCurrentRun() {
        var t;
        if(ne(this.currentRunConfig)){
            var e=null==(t=this.huaguoshanDefenseRules.config.handDraw)?void 0:t.extraHeroCharEntries;
            return Array.isArray(e)?e:void 0
        }
    }
    isHeroCharAllowedForCurrentRun(t) {
        var e;
        if(null!=(e=t.charId)&&e.startsWith("hgs_")&&!ne(this.currentRunConfig))return!1;
        var n=this.getAllowedHeroRealmsForCurrentRun();
        if(!n||0===n.length)return!0;
        if(!t.charId)return!1;
        var r=this.getHeroUnitIdByHeroCharId(t.charId);
        if(!r)return!1;
        var i=this.configs.getUnit(r).summonRealm;
        return!!i&&n.includes(i)
    }
    getHeroUnitIdByHeroCharId(t) {
        var e,n=this.configs.getHeroRecipes().find((function(e){
            return e.charText.length>0&&e.charIds.includes(t)
        }));
        return null!=(e=null==n?void 0:n.heroUnitId)?e:null
    }
    getCurrentHandUnits() {
        for(var t=[],e=0; e<xt;
        e+=1){
            var n=this.hand.getUnit(e);
            n&&t.push(n)
        }return t
    }
    getRealmDrawProbability(t) {
        try{
            var e,n;
            return null!=(n=X.getRealmDrawProbabilities(this.configs,{
                runTrialOrder:this.currentRunConfig.trialOrder,currentHand:this.getCurrentHandUnits(),boardContext:this.buildHandDrawBoardContext(),dynamicAssist:null!=(e=this.currentRunConfig.dynamicAssist)?e:null,random:this.handDrawRng.forkRandomSource(),useTestPools:this.isHeroWeaponActionTestMode()
            })[t])?n:0
        }catch(e){
            return console.warn("[BattlePageController] Failed to calculate realm draw probability: "+t,e),null
        }
    }
    tryGrantShovelToHand() {
        var t=L.find((function(t){
            return t.id===_t
        }));
        if(!t)return!1;
        for(var e=0; e<xt;
        e++)if(!this.hand.getUnit(e))return this.hand.createUnitInSlot(t,e,!0,0),vt.playEvent("battle.hand.gain"),!0;
        return!1
    }
    tryAutoClearRandomGrass() {
        var t,e,n=null!=(t=null==(e=this.boardView)?void 0:e.getClearableGrassCells())?t:[];
        if(0===n.length)return!1;
        var r=this.pickRandomCell(n);
        return this.clearCoveredOrUnlockPlayerCell(r),this.playAutoShovelClearGrass(r),!0
    }
    clearCoveredOrUnlockPlayerCell(t) {
        var e,n;
        null!=(e=this.simulator)&&e.clearCoveredPlayerCell(t)||null==(n=this.simulator)||n.unlockPlayerCell(t)
    }
    pickRandomCell(t) {
        var e;
        return null!=(e=t[this.handDrawRng.pickIndex(t.length)])?e:t[0]
    }
    onSettingsTap(t) {
        var e=this;
        vt.playClickSfx(),(null==t?void 0:t.target)instanceof h&&"PauseButton"!==t.target.name||(this.setBattlePaused("settings",!0),it.openSettingsPopup(this.node,{
            onClose:function(){
                e.setBattlePaused("settings",!1)
            },onSurrender:function(){
                e.leaveBattleToLobby()
            }
        }))
    }
    isBattlePageAlive() {
        var t;
        return!this.isDestroyed&&!this.isLeavingBattle&&!(null==(t=this.node)||!t.isValid)
    }
    leaveBattleToLobby() {
        this.beginBattleExitToLobby("surrender",!1).catch((function(t){
            console.error("[BattlePageController] Failed to surrender and return to lobby.",t)
        }))
    }
    leaveBattleAfterResult() {
        return this.beginBattleExitToLobby("result",!0)
    }
    beginBattleExitToLobby(t,e) {
        var n,r=this;
        return this.lobbyEnterPromise?this.lobbyEnterPromise:this.isDestroyed?Promise.reject(new Error("[BattlePageController] Battle page was destroyed before lobby exit.")):(this.isLeavingBattle=!0,this.enabled=!1,null!=(n=this.boardView)&&n.isValid&&(this.boardView.enabled=!1),this.trackLevelExit(t),this.summonAnimationSerial+=1,this.unscheduleAllCallbacks(),this.discardPausedBattleActions(),g.stopAll(),C.once(y.EVENT_END_FRAME,(function(){
            var t;
            !r.isDestroyed&&null!=(t=r.node)&&t.isValid&&r.prepareForSceneLeave()
        })),this.lobbyEnterPromise=e?st.returnToLobbyAfterBattleResult({
            openShop:!0
        }):st.enterLobby(),this.lobbyEnterPromise)
    }
    prepareForSceneLeave() {
        var t;
        null==(t=this.boardView)||t.prepareForSceneLeave(),this.disposeBattleRuntime(),g.stopAll()
    }
    bindButtons() {
        var t,e,n;
        (null==(t=this.summonButtonRoot)?void 0:t.getComponent(B))&&this.summonButtonRoot&&(this.summonButtonRoot.on(h.EventType.TOUCH_START,this.onBattleInteractionForRewardedVideoRecovery,this),this.summonButtonRoot.on(h.EventType.TOUCH_END,this.onClickSummonBlade,this)),null==(e=this.boardView)||null==(e=e.boardRoot)||e.on(h.EventType.TOUCH_START,this.onBattleInteractionForRewardedVideoRecovery,this);
        var r=this.node.getChildByPath("TopHudRoot/PauseButton");
        null==r||null==(n=r.getComponent(R))||n.setContentSize(48,48),null==r||r.on(h.EventType.TOUCH_END,this.onSettingsTap,this)
    }
    setBattleSpeedMultiplier(t) {
        var e,n=t>=2?2:1;
        this.battleSpeedMultiplier!==n&&(this.battleSpeedMultiplier=n,null==(e=this.boardView)||e.setBattleSpeedMultiplier(n))
    }
    getScaledBattleDelta(t) {
        return Math.max(0,t)*this.battleSpeedMultiplier
    }
    updateSimulatorWithBattleSpeed(t,e) {
        void 0===e&&(e=!1);
        var n=this.simulator;
        if(n){
            var r=this.getScaledBattleDelta(t),i=4*U;
            r=Math.min(r,i);
            for(var a=0; r>1e-6&&a<4;
            ){
                var o=Math.min(r,U);
                n.update(o,e),r-=o,a+=1
            }
        }
    }
    scheduleBattleOnce(t,e) {
        this.scheduleOnce(t,Math.max(0,e)/Math.max(1,this.battleSpeedMultiplier))
    }
    tryRecycleHandUnitAtWorldPosition(t) {
        if(!this.canUseBaguaFurnaceRecycle())return!1;
        var e=this.getHandLocalPositionFromWorld(t),n=e?this.findHandUnitSlotAtPosition(e):null;
        return!(null===n||!this.recycleHandUnit(n))||this.recycleBoardHandUnitAtWorldPosition(t)
    }
    tryRecycleHandUnitIntoBaguaFurnace(t) {
        return!(!t.node.isValid||this.hand.isAdShoveSlot(t.slotIndex)||!this.canUseBaguaFurnaceRecycle()||!this.battleItems.isWorldPositionOnItem(t.node.worldPosition,"active_hyb"))&&(this.discardHandHeroIdentity(t.unit),this.hand.clearSlot(t.slotIndex),t.node.destroy(),this.applyBaguaFurnaceRecycleReward(this.getBaguaFurnaceRecycleReward(t.unit),"recycle_drag"),!0)
    }
    recycleHandUnit(t) {
        var e=this.hand.getUnit(t);
        if(!e||!this.simulator||!this.canUseBaguaFurnaceRecycle())return!1;
        var n=this.getBaguaFurnaceRecycleReward(e);
        return this.discardHandHeroIdentity(e),this.hand.destroyNodeInSlot(t),this.hand.clearSlot(t),this.applyBaguaFurnaceRecycleReward(n,"recycle_hand"),!0
    }
    recycleBoardHandUnitAtWorldPosition(t) {
        var e,n;
        if(!this.simulator||!this.canUseBaguaFurnaceRecycle())return!1;
        var r=null==(e=this.boardView)?void 0:e.getBoardCellAtWorldPosition(t),i=r?this.simulator.getPlayerUnitAtCell(r):null;
        if(!i)return!1;
        var a=this.simulator.removePlayerUnitToHand(i.uid);
        return!!a&&(this.simulator.discardPlayerHeroFromHand(a.configId,a.uid),null==(n=this.boardView)||n.removeUnit(a.uid),this.heroComposition.refresh(),this.applyBaguaFurnaceRecycleReward(this.getBaguaFurnaceRecycleReward(a),"recycle_board"),!0)
    }
    getBaguaFurnaceRecycleReward(t) {
        return Math.max(1,Math.floor(Number(t.level)||1))
    }
    applyBaguaFurnaceRecycleReward(t,e) {
        var n,r=Math.max(1,Math.floor(t));
        null==(n=this.simulator)||n.grantRice(r),this.battleItems.showItemTriggerTip("active_hyb"),this.battleItems.playIconPulse("active_hyb",!1,!1),this.battleItems.showPantaoReward("active_hyb",r),this.battleItems.hideTips(),this.clearDragGuides(),this.trackBattleItemUse("active_hyb",e,{
            riceReward:r
        })
    }
    getWorldPositionFromUiLocation(t,e) {
        var n=this.node.parent,r=null==n?void 0:n.getComponent(R);
        if(!n||!r)return new p(t,e,0);
        var i=r.convertToNodeSpaceAR(new p(t,e,0));
        return r.convertToWorldSpaceAR(i)
    }
    refreshTangSengAlert() {
        var t,e,n;
        if(this.isIntroRunning)return null==(e=this.boardView)||e.setTangSengAlert(!1),void this.refreshEmergencyKnockbackAvailability(!1);
        if(!this.simulator)return null==(n=this.boardView)||n.setTangSengAlert(!1),void this.refreshEmergencyKnockbackAvailability(!1);
        var r=this.simulator.hasMonsterNearPlayerCore(3);
        null==(t=this.boardView)||t.setTangSengAlert(r),this.refreshEmergencyKnockbackAvailability(this.isEmergencyKnockbackAvailable())
    }
    isEmergencyKnockbackAvailable() {
        return!ne(this.currentRunConfig)&&!this.isIntroRunning&&!!this.simulator&&this.simulator.isPlayerCoreUnderLethalMonsterThreat(3)
    }
    refreshEmergencyKnockbackAvailability(t) {
        t!==this.lastEmergencyKnockbackAvailable&&(this.lastEmergencyKnockbackAvailable=t,this.refreshAdShoveButtonSafely())
    }
    refreshAdShoveButtonSafely() {
        this.hand.refreshAdShoveButton().catch((function(t){
            console.warn("[BattlePageController] Failed to refresh ad shove button",t)
        }))
    }
    executeEmergencyKnockback() {
        var t,e,n=null!=(t=null==(e=this.simulator)?void 0:e.emergencyKnockbackPlayerRouteMonstersToSpawn())?t:[];
        return n.length>0&&at.show("退 可无限使用"),this.refreshTangSengAlert(),n.length>0
    }
    resumeDouyinCustomerAcquisitionMonsterSpawns() {
        this.isDirectPlayCustomerAcquisitionRun()&&this.setMonsterSpawnPause("directPlayActivation",!1)
    }
    setMonsterSpawnPause(t,e) {
        e?this.monsterSpawnPauseReasons.add(t):this.monsterSpawnPauseReasons.delete(t),this.syncMonsterSpawnPause()
    }
    clearMonsterSpawnPauseReasons() {
        this.monsterSpawnPauseReasons.clear(),this.syncMonsterSpawnPause()
    }
    syncMonsterSpawnPause() {
        var t;
        null==(t=this.simulator)||t.setMonsterSpawnsPaused(this.monsterSpawnPauseReasons.size>0)
    }
    isDirectPlayCustomerAcquisitionRun() {
        return!0===this.currentRunConfig.directPlayCustomerAcquisition||!0===this.currentRunConfig.directPlayCustomerAcquisitionNewUser||!0===this.currentRunConfig.douyinCustomerAcquisitionNewUser
    }
    bindDirectPlayActivation(t,e) {
        var n,r=this;
        null==(n=this.directPlayActivationDisposer)||n.call(this),this.directPlayActivationDisposer=Qt.onActivated((function(){
            var n;
            null==(n=r.simulator)||n.setRuntimePlayerCoreInvincible(!1),r.restoreDirectPlayCustomerAcquisitionPreviewUi(),r.reportIaaLevelEnterAfterFirstDraw(t),r.reportDirectPlayBattleStart(t),r.startFirstBattleTutorialIfNeeded(t,e,{
                pauseMonsters:!1
            }),r.refreshTangSengAlert()
        }))
    }
    reportDirectPlayBattleStart(t) {
        var e,n;
        if(!this.hasReportedDirectPlayBattleStart&&!Qt.isBusinessActionBlocked()){
            this.hasReportedDirectPlayBattleStart=!0;
            var r=this.currentTrialTitle||"第"+Math.max(1,Math.floor(null!=(e=this.currentRunConfig.trialOrder)?e:1))+"难";
            jt.trackEnterLevel({
                runConfig:this.currentRunConfig,map:t,levelName:r
            }),Yt.trackLevelStart({
                runConfig:this.currentRunConfig,map:t,levelName:r,source:"direct_play_activated"
            }),ut.reportBattleEnter({
                trialOrder:null!=(n=this.currentRunConfig.trialOrder)?n:this.currentRunConfig.difficulty,trialId:this.currentRunConfig.trialId,levelName:r,chapterId:this.currentRunConfig.chapterId,isTestRun:this.currentRunConfig.isTestRun
            })
        }
    }
    bindBoardUnitDrag() {
        var t=this;
        this.boardView&&(this.boardView.onHeroComposeGroupTap=function(e,n){
            t.battleItems.hideTips(n)||t.heroComposition.showGroupTipsById(e)
        },this.boardView.onHeroHammerShockwave=function(e){
            return t.eventBus.emit(H.HeroHammerShockwave,e)
        },this.boardDrag.bind())
    }
    resetHandSlots() {
        var t,e,n;
        this.discardAllHandHeroIdentities(),null==(t=this.handDrag)||t.clear(),this.dropGuides.hideHand(),this.handDragPathView.hide(),null==(e=this.boardView)||e.hidePlacementGuide(),null==(n=this.boardView)||n.hideAttackRangeGuide(),this.hand.resetForNewHand()
    }
    discardAllHandHeroIdentities() {
        for(var t=0; t<xt;
        t+=1){
            var e=this.hand.getUnit(t);
            e&&this.discardHandHeroIdentity(e)
        }
    }
    discardHandHeroIdentity(t) {
        var e;
        W.isHeroCharUnit(t)&&(null==(e=this.simulator)||e.discardPlayerHeroFromHand(t.id,t.runtimeUid))
    }
    showBoardUnitTips(t) {
        try{
            var e,n,r=this.heroComposition.findByUnitUid(t.uid);
            if(r)return void this.heroComposition.showGroupTips(r);
            var i=$.fromRuntimeUnit(this.configs,t,this.getBattleItemStatTipsModifiers(),this.getPlayerUnitConfigForCurrentRun(t.configId),{
                heroCharFeedExpEnabled:ne(this.currentRunConfig)
            });
            this.heroComposition.applyActiveEffectIconsToUnitTips(i);
            var a,o=null!=(e=null==(n=this.boardView)?void 0:n.getBoardCellWorldPosition(t.position))?e:new p(0,0,0);
            if(this.itemTipsView.show(i,o),"hero_char"!==t.unitClass)null==(a=this.boardView)||a.showAttackRangeAtCell(t.position,t.range,this.itemEffects.getWenquRangeBonus())
        }catch(e){
            console.warn("[BattlePageController] Failed to show board unit tips: "+t.configId,e)
        }
    }
    getBattleItemStatTipsModifiers() {
        return{
            attackMultiplier:this.itemEffects.getShenliAttackMultiplier(),attackSpeedMultiplier:this.itemEffects.getJifengAttackSpeedMultiplier(),rangeBonus:this.itemEffects.getWenquRangeBonus()
        }
    }
    playShoveClearGrass(t,e,n,r) {
        var i=this;
        this.shovelToolAnimator.playDraggingShovelClearGrass(t,e,(function(){
            var t;
            n(),null==(t=i.firstBattleTutorial)||t.onShovelGrassCleared(e),i.refreshAdShoveButtonSafely()
        }),r)
    }
    playAutoShovelClearGrass(t) {
        this.shovelToolAnimator.playAutoShovelClearGrass(t)
    }
    bringHandNodeToEffectRoot(t) {
        var e,n=null!=(e=this.getEffectRootLayer(De))?e:this.getEffectRoot();
        n&&t.isValid&&(t.setParent(n,!0),this.setNodeLayerRecursive(t,n.layer),t.setSiblingIndex(this.getNodeChildCount(n)-1))
    }
    clearDragGuides() {
        this.dropGuides.clearAll(),this.handDragPathView.hide()
    }
    getHandLocalPositionFromWorld(t) {
        return this.hand.getLocalPositionFromWorld(t)
    }
    clearHandSlot(t) {
        this.hand.clearPlayableSlot(t)
    }
    setHandSlotUnit(t,e) {
        this.hand.setPlayableSlotUnit(t,e)
    }
    restoreHandSlotNode(t,e) {
        return this.hand.restorePlayableSlotNode(t,e)
    }
    placeBoardUnitIntoHand(t,e) {
        var n=this.hand.getUnit(e);
        if(!n)return this.hand.setUnit(e,t),this.hand.createUnitInSlot(t,e),!0;
        var r=this.getMergedHandUnitForCurrentRun(t,n),i=this.hand.getNode(e);
        return!(!r||!i)&&(vt.playEvent("battle.hand.merge"),this.hand.setUnit(e,r),this.hand.replaceUnitNode(e,i,r),!0)
    }
    canPlaceBoardUnitIntoHand(t,e) {
        var n=this.hand.getUnit(e);
        return!n||!!this.getMergedHandUnitForCurrentRun(t,n)&&!!this.hand.getNode(e)
    }
    tryMoveOrMergeHandUnit(t,e) {
        var n=this;
        if(this.hand.isAdShoveSlot(t.slotIndex))return!1;
        var r=this.hand.getUnit(e);
        if(!r){
            this.hand.clearSlot(t.slotIndex),this.hand.setUnit(e,t.unit),this.hand.attachNodeToRoot(t.node),this.hand.setNode(e,t.node);
            var i=this.hand.getHomePosition(e,t.node);
            return g.stopAllByTarget(t.node),this.getHandDrag().bindUnitDrag(t.node,t.unit,e,i),this.playHandSwapJump(t.node,i,46,(function(){
                t.node.isValid&&(t.node.setPosition(i),n.getHandDrag().bindUnitDrag(t.node,t.unit,e,i))
            })),!0
        }var a=t.allowHandSlotMerge?this.getMergedHandUnitForCurrentRun(t.unit,r):null;
        if(!a)return this.swapHandUnits(t,e);
        var o=this.hand.getNode(e);
        return!(null==o||!o.isValid)&&(vt.playEvent("battle.hand.merge"),this.hand.clearSlot(t.slotIndex),this.hand.setUnit(e,a),t.node.destroy(),this.hand.replaceUnitNode(e,o,a),!0)
    }
    replaceDraggedHandUnitNode(t,e) {
        t.node.destroy(),this.hand.createUnitInSlot(e,t.slotIndex)
    }
    swapHandUnits(t,e) {
        var n=this,r=this.hand.getUnit(e),i=this.hand.getNode(e);
        if(!(t.node.isValid&&r&&null!=i&&i.isValid&&W.isCombatUnit(t.unit)&&W.isCombatUnit(r)))return!1;
        var a=t.slotIndex;
        this.hand.attachNodeToRoot(t.node),this.hand.setUnit(a,r),this.hand.setNode(a,i),this.hand.setUnit(e,t.unit),this.hand.setNode(e,t.node);
        var o=this.hand.getHomePosition(a,i),s=this.hand.getHomePosition(e,t.node);
        return g.stopAllByTarget(i),g.stopAllByTarget(t.node),this.getHandDrag().bindUnitDrag(i,r,a,o),this.getHandDrag().bindUnitDrag(t.node,t.unit,e,s),this.playHandSwapJump(i,o,46,(function(){
            i.isValid&&(i.setPosition(o),n.getHandDrag().bindUnitDrag(i,r,a,o))
        })),this.playHandSwapJump(t.node,s,56,(function(){
            t.node.isValid&&(t.node.setPosition(s),n.getHandDrag().bindUnitDrag(t.node,t.unit,e,s))
        })),!0
    }
    playHandSwapJump(t,e,n,r) {
        var i=t.position.clone(),a=new p(.5*(i.x+e.x),Math.max(i.y,e.y)+n,i.z),o={
            value:0
        };
        m(o).to(.18,{
            value:1
        },{
            easing:"quadOut",onUpdate:function(){
                if(t.isValid){
                    var n=Math.max(0,Math.min(1,o.value)),r=1-n;
                    t.setPosition(new p(r*r*i.x+2*r*n*a.x+n*n*e.x,r*r*i.y+2*r*n*a.y+n*n*e.y,i.z))
                }
            }
        }).call((function(){
            t.isValid&&t.setPosition(e),r()
        })).start()
    }
    canSwapBoardUnitIntoHand(t,e) {
        var n=this.hand.getUnit(e);
        return!!n&&W.isCombatUnit(t)&&W.isCombatUnit(n)&&!this.getMergedHandUnitForCurrentRun(t,n)
    }
    swapBoardUnitIntoHand(t,e,n) {
        var r,i,a=this.hand.getUnit(n),o=this.hand.getNode(n);
        if(!a||!o||!W.isCombatUnit(a))return!1;
        var s=null==(r=this.simulator)?void 0:r.replaceBoardUnitWithHand(t.uid,a.id,a.runtimeUid,!0);
        if(!s)return!1;
        var l=this.createHandUnitFromRuntimeForCurrentRun(s.removedUnit);
        return null==(i=this.boardView)||i.removeUnit(s.removedUnit.uid),this.hand.setUnit(n,l),this.hand.replaceUnitNode(n,o,l),this.heroComposition.refresh(),!0
    }
    hideAttackRangeGuide() {
        var t;
        this.battleItems.hideTips(),null==(t=this.boardView)||t.hideAttackRangeGuide()
    }
    ensureHandDropGuideSpriteFrame() {
        var t=this;
        this.assets.ensureHandDropGuideSpriteFrame((function(){
            return t.refreshHandDropGuideSprites()
        }))
    }
    refreshHandDropGuideSprites() {
        this.dropGuides.refreshHandSprites()
    }
    preloadBasicSoldierLevel5HandSprites() {
        for(var t,e=a(N()); !(t=e()).done;
        ){
            var n=t.value;
            this.hand.loadUnitSpriteFrame(n,(function(){

            }))
        }
    }
    ensureHandDragPathSpriteFrames() {
        var t=this;
        this.assets.ensureHandDragPathSpriteFrames((function(){
            return t.handDragPathView.refreshSprites()
        }))
    }
    findHandUnitSlotAtPosition(t) {
        return this.hand.findSlotAtPosition(t)
    }
    getHandUnitSlot(t) {
        return this.hand.getSlot(t)
    }
    getHandRoot() {
        return this.hand.getRoot()
    }
    findChildRecursive(t,e) {
        if(t.name===e)return t;
        for(var n,r=a(pt(t)); !(n=r()).done;
        ){
            var i=n.value,o=this.findChildRecursive(i,e);
            if(o)return o
        }return null
    }
    getEffectRoot() {
        return this.node.getChildByName("EffectRoot")
    }
    getEffectRootLayer(t) {
        var e,n=this.getEffectRoot();
        if(null==n||!n.isValid)return null;
        var r=n.getChildByName(t);
        if(null==(e=r)||!e.isValid){
            var i,a;
            r=new h(t);
            var o=n.getComponent(R),s=null!=(i=null==o?void 0:o.contentSize.width)?i:720,l=null!=(a=null==o?void 0:o.contentSize.height)?a:1280;
            this.ensureTransform(r,s,l),r.setPosition(new p(0,0,0)),n.addChild(r)
        }return this.setNodeLayerRecursive(r,n.layer),this.normalizeEffectRootLayers(n),r
    }
    normalizeEffectRootLayers(t) {
        var e;
        (void 0===t&&(t=this.getEffectRoot()),null!=(e=t)&&e.isValid)&&pt(t).map((function(t,e){
            var n;
            return{
                child:t,index:e,weight:null!=(n=xe[t.name])?n:25
            }
        })).sort((function(t,e){
            return t.weight-e.weight||t.index-e.index
        })).forEach((function(e,n){
            var r=e.child;
            r.parent===t&&r.getSiblingIndex()!==n&&r.setSiblingIndex(n)
        }))
    }
    bindPerformanceHud() {
        var t,e=this;
        null==(t=this.performanceHudDisposer)||t.call(this),this.performanceHudDisposer=this.eventBus.on(H.BattleRuntimePerformanceSnapshot,(function(t){
            e.performanceHud.render(t)
        }))
    }
    bindAnalyticsEvents() {
        var t=this;
        this.disposeAnalyticsEvents(),this.analyticsDisposers.push(this.eventBus.on(H.WaveChanged,(function(e){
            var n;
            "hyakki_yagyo"!==e.source&&(jt.updateLevelProgress(e.waveIndex),Yt.trackBattleWave({
                runConfig:t.currentRunConfig,map:null!=(n=t.mapVariants[t.currentMapIndex])?n:null,levelName:t.currentTrialTitle,source:"battle_wave",waveIndex:e.waveIndex,waveTotal:e.waveTotal,waveGroupId:e.waveGroupId,isFinalWave:e.isFinalWave,showTip:e.showTip
            }))
        }))),this.analyticsDisposers.push(this.eventBus.on(H.BattleItemTriggered,(function(e){
            var n,r,i;
            jt.recordBattleItemUse(e.itemId),Yt.trackBattleItemTriggered({
                runConfig:t.currentRunConfig,snapshot:null!=(n=null==(r=t.simulator)?void 0:r.getSnapshot())?n:null,map:null!=(i=t.mapVariants[t.currentMapIndex])?i:null,levelName:t.currentTrialTitle,source:"battle_item",itemId:e.itemId,effect:e.effect,target:e.target,label:e.label,riceReward:e.riceReward
            })
        })))
    }
    disposeAnalyticsEvents() {
        for(var t,e=this.analyticsDisposers.splice(0,this.analyticsDisposers.length),n=a(e.reverse()); !(t=n()).done;
        ){
            (0,t.value)()
        }
    }
    trackBattleItemUse(t,e,n) {
        var r,i,a;
        void 0===n&&(n={

        }),jt.recordBattleItemUse(t),Yt.trackBattleItemTriggered({
            runConfig:this.currentRunConfig,snapshot:null!=(r=null==(i=this.simulator)?void 0:i.getSnapshot())?r:null,map:null!=(a=this.mapVariants[this.currentMapIndex])?a:null,levelName:this.currentTrialTitle,source:"battle_item_use",itemId:t,effect:e,riceReward:n.riceReward
        }),te.recordLevelItemUse(t)
    }
    recordBattleAssistAdCompleted(t) {
        var e,n,r;
        if(!this.isHeroWeaponActionTestMode()&&!0!==this.currentRunConfig.directPlayPreviewOnly){
            var i=Math.max(1,Math.floor(null!=(e=null!=(n=this.currentRunConfig.trialOrder)?n:this.currentRunConfig.difficulty)?e:1));
            j.recordAdCompleted(i,t);
            var a=this.simulator?null==(r=this.currentRunConfig.dynamicAssist)?void 0:r.hpMultiplier:void 0,s=j.createRunAssistSnapshot(i);
            this.currentRunConfig=o({

            },this.currentRunConfig,{
                dynamicAssist:void 0===a?s:o({

                },s,{
                    hpMultiplier:a
                })
            })
        }
    }
    trackLevelExit(t) {
        var e,n,r,i,a;
        if(!this.hasReportedLevelExit){
            var o,s=null!=(e=null==(n=this.simulator)?void 0:n.getSnapshot())?e:null;
            if(!s||"playing"===s.result)if(this.hasReportedLevelExit=!0,jt.trackExitLevel(jt.EXIT_TYPES.SURRENDER,{
                runConfig:this.currentRunConfig,snapshot:s,map:null!=(r=null!=(i=this.mapVariants[this.currentMapIndex])?i:null==s?void 0:s.map)?r:null,levelName:this.currentTrialTitle
            }),Yt.trackLevelExit({
                runConfig:this.currentRunConfig,snapshot:s,map:null!=(a=this.mapVariants[this.currentMapIndex])?a:null,levelName:this.currentTrialTitle,source:"battle_page",reason:t
            }),"page_destroy"!==t)te.reportLevelExit({
                runConfig:this.currentRunConfig,snapshot:s,map:null!=(o=this.mapVariants[this.currentMapIndex])?o:null,levelName:this.currentTrialTitle
            })
        }
    }
    reportIaaLevelEnterAfterFirstDraw(t) {
        var e=this;
        this.hasScheduledIaaLevelEnter||(this.hasScheduledIaaLevelEnter=!0,C.once(y.EVENT_AFTER_DRAW,(function(){
            !e.isDestroyed&&e.simulator&&te.reportLevelEnter({
                runConfig:e.currentRunConfig,map:t,levelName:e.currentTrialTitle
            })
        })))
    }
    shouldLogBoardDragMove(t) {
        return false
    }
    logBoardDragLayer(t,e,n) {
        var r,i;
        _.logBoardDragLayer(false,t,e,n,{
            pageRoot:this.node,boardRoot:null!=(r=null==(i=this.boardView)?void 0:i.boardRoot)?r:null,handRoot:this.getHandRoot(),effectRoot:this.getEffectRoot()
        })
    }
    setNodeLayerRecursive(t,e) {
        t.layer=e;
        for(var n,r=a(pt(t)); !(n=r()).done;
        ){
            var i=n.value;
            this.setNodeLayerRecursive(i,e)
        }
    }
    releaseTransientNode(t,e) {
        var n;
        this.isDestroyed||null==(n=this.transientNodePool)||n.release(t,e)
    }
    ensureTransform(t,e,n) {
        var r=t.getComponent(R);
        return r||(r=t.addComponent(R)),r.setContentSize(e,n),r
    }
    setLabelOutline(t,e,n) {
        t.enableOutline=!0,t.outlineColor=n,t.outlineWidth=e
    }
    removeConflictingRenderable(t,e) {
        var n=e.includes(f),r=e.includes(S),i=e.includes(w),a=t.getComponent(S),o=t.getComponent(f),s=t.getComponent(w);
        a&&!r&&t.removeComponent(a),o&&!n&&t.removeComponent(o),s&&!i&&t.removeComponent(s)
    }
    getNodeChildCount(t) {
        return null!=t&&t.isValid&&mt(t)||1
    }
    countNodesRecursive(t) {
        if(null==t||!t.isValid)return 0;
        for(var e,n=1,r=a(pt(t)); !(e=r()).done;
        ){
            var i=e.value;
            n+=this.countNodesRecursive(i)
        }return n
    }
}

const e = BattlePageController;
