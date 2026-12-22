// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardView.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Vec3, Sprite, UIOpacity, tween, Label, Tween, UITransform, Component } from 'cc';
import { BattleBoardAssetPreloader } from './BattleBoardAssetPreloader';
import { BattleBoardAssets } from './BattleBoardAssets';
import { BattleGridRules } from './BattleGridRules';
import { BattleEnemyAmbientAnimator, BattleBoardTweens } from './BattleBoardTweens';
import { BattleBoardGeometry } from './BattleBoardGeometry';
import { BattleBoardAttackAnimator } from './BattleBoardAttackAnimator';
import { BattleBoardEffectsView } from './BattleBoardEffectsView';
import { BattleBoardEffectsLayerController } from './BattleBoardEffectsLayerController';
import { BattleBossTextVisualView, BOSS_TEXT_VISUAL_NODE } from './BattleBossTextVisualView';
import { BattleHuaguoshanBossSpineView, HUAGUOSHAN_BOSS_SPINE_VISUAL_NODE } from './BattleHuaguoshanBossSpineView';
import { BattleBossStatusBubbleView, BOSS_STATUS_BUBBLE_HP_TEXT_GAP, BOSS_STATUS_BUBBLE_HEIGHT } from './BattleBossStatusBubbleView';
import { BattleBoardGrassEraseAnimator } from './BattleBoardGrassEraseAnimator';
import { BattleBoardHammerShockwaveView } from './BattleBoardHammerShockwaveView';
import { BattleBoardCoreView } from './BattleBoardCoreView';
import { BattleEnemyHpBarView, BOSS_HP_TEXT_Y, BOSS_HP_TEXT_HEIGHT, ENEMY_HP_BAR_Y } from './BattleEnemyHpBarView';
import { BattleEnemyAbsorbAnimator } from './BattleEnemyAbsorbAnimator';
import { BattleEnemySpawnAnimator } from './BattleEnemySpawnAnimator';
import { BattleEnemySpawnArrowHintView } from './BattleEnemySpawnArrowHintView';
import { BattleHyakkiYagyoWarningView } from './BattleHyakkiYagyoWarningView';
import { BattleEnemySpriteAnimationTicker } from './BattleEnemySpriteAnimationTicker';
import { BattleCellChangePulseView } from './BattleCellChangePulseView';
import { ENEMY_EXIT_LAYER_NODE } from './BattleEnemyExitView';
import { BattlePlayerUnitViewController } from './BattlePlayerUnitViewController';
import { BattleBoardGuideView } from './BattleBoardGuideView';
import { BattleBoardStaticLayersView } from './BattleBoardStaticLayersView';
import { BattleTangSengIntroRunner } from './BattleTangSengIntroRunner';
import { BattleBoardGrassController } from './BattleBoardGrassController';
import { BattleSkillEffectView } from './BattleSkillEffectView';
import { BattleNodePool } from './BattleNodePool';
import { BattleMonsterNodePool } from './BattleMonsterNodePool';
import { EMERGENCY_KNOCKBACK_HAND_PRESS_SECONDS, EMERGENCY_KNOCKBACK_STEP_SECONDS, EMERGENCY_KNOCKBACK_STEP_REST_SECONDS, EMERGENCY_KNOCKBACK_STEP_PAUSE_SECONDS } from './BattleConstants';
import { BattleWeaponSkillView } from './BattleWeaponSkillView';
import { BattleSkillAssetPreloader } from './BattleSkillAssetPreloader';
import { BattleFactionSynergyView } from './BattleFactionSynergyView';
import { BattleBoardNodeLifecycle } from './BattleBoardNodeLifecycle';
import { BattleBoardRandom } from './BattleBoardRandom';
import { BattleSkillVisualBudget } from './BattleSkillVisualBudget';
import { BattleBoardTileLayerView } from './BattleBoardTileLayerView';
import { BattleBoardUnitDepthSorter, UNIT_NODE_PREFIX } from './BattleBoardUnitDepthSorter';
import { BattlePlayerLevelBadgeView } from './BattlePlayerLevelBadgeView';
import { BattleEnemyUnitView, ENEMY_SHADOW_NODE, ENEMY_SPRITE_NODE, BOSS_MONSTER_APPEAR_Y_OFFSET, BOSS_HP_BAR_TOP_PADDING } from './BattleEnemyUnitView';
import { hasBattleUnitGridPositionChanged, copyBattleRuntimeUnitForBoard, cloneBattleRuntimeUnitForBoard } from './BattleBoardRuntimeUnitSnapshot';
import { BattleHeroComposeFrameView, HERO_DEFAULT_WEAPON_NODE } from './BattleHeroComposeFrameView';
import { BattleHeroDefaultWeaponView } from './BattleHeroDefaultWeaponView';
import { HUAGUOSHAN_DEFENSE_MAP_ID } from './BattleModeConstants';
import { getNodeChildren, getNodeChildCount } from './NodeChildren';
import { loadSpriteFrameAsync } from './BattlePageNodeUtils';
import { AudioManager } from './AudioManager';
import { TANGSENG_HERO_UNIT_ID } from './TangSengHero';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const r = initializerDefineProperty;
const i = assertThisInitialized;
const s = createForOfIteratorHelperLoose;
const o = extendsHelper;
const a = asyncToGenerator;
const l = regeneratorRuntime;
const u = cclegacy;
const c = _decorator;
const h = Color;
const d = Node;
const f = Vec3;
const g = Sprite;
const p = UIOpacity;
const m = tween;
const y = Label;
const C = Tween;
const S = UITransform;
const B = Component;
const v = BattleBoardAssetPreloader;
const k = BattleBoardAssets;
const U = BattleGridRules;
const w = BattleEnemyAmbientAnimator;
const P = BattleBoardTweens;
const b = BattleBoardGeometry;
const E = BattleBoardAttackAnimator;
const N = BattleBoardEffectsView;
const F = BattleBoardEffectsLayerController;
const A = BattleBossTextVisualView;
const H = BOSS_TEXT_VISUAL_NODE;
const T = BattleHuaguoshanBossSpineView;
const R = HUAGUOSHAN_BOSS_SPINE_VISUAL_NODE;
const V = BattleBossStatusBubbleView;
const L = BOSS_STATUS_BUBBLE_HP_TEXT_GAP;
const D = BOSS_STATUS_BUBBLE_HEIGHT;
const x = BattleBoardGrassEraseAnimator;
const O = BattleBoardHammerShockwaveView;
const M = BattleBoardCoreView;
const W = BattleEnemyHpBarView;
const I = BOSS_HP_TEXT_Y;
const _ = BOSS_HP_TEXT_HEIGHT;
const G = ENEMY_HP_BAR_Y;
const K = BattleEnemyAbsorbAnimator;
const z = BattleEnemySpawnAnimator;
const q = BattleEnemySpawnArrowHintView;
const Y = BattleHyakkiYagyoWarningView;
const j = BattleEnemySpriteAnimationTicker;
const J = BattleCellChangePulseView;
const X = ENEMY_EXIT_LAYER_NODE;
const Z = BattlePlayerUnitViewController;
const Q = BattleBoardGuideView;
const $ = BattleBoardStaticLayersView;
const ee = BattleTangSengIntroRunner;
const te = BattleBoardGrassController;
const ne = BattleSkillEffectView;
const re = BattleNodePool;
const ie = BattleMonsterNodePool;
const se = EMERGENCY_KNOCKBACK_HAND_PRESS_SECONDS;
const oe = EMERGENCY_KNOCKBACK_STEP_SECONDS;
const ae = EMERGENCY_KNOCKBACK_STEP_REST_SECONDS;
const le = EMERGENCY_KNOCKBACK_STEP_PAUSE_SECONDS;
const ue = BattleWeaponSkillView;
const ce = BattleSkillAssetPreloader;
const he = BattleFactionSynergyView;
const de = BattleBoardNodeLifecycle;
const fe = BattleBoardRandom;
const ge = BattleSkillVisualBudget;
const pe = BattleBoardTileLayerView;
const me = BattleBoardUnitDepthSorter;
const ye = UNIT_NODE_PREFIX;
const Ce = BattlePlayerLevelBadgeView;
const Se = BattleEnemyUnitView;
const Be = ENEMY_SHADOW_NODE;
const ve = ENEMY_SPRITE_NODE;
const ke = BOSS_MONSTER_APPEAR_Y_OFFSET;
const Ue = BOSS_HP_BAR_TOP_PADDING;
const we = hasBattleUnitGridPositionChanged;
const Pe = copyBattleRuntimeUnitForBoard;
const be = cloneBattleRuntimeUnitForBoard;
const Ee = BattleHeroComposeFrameView;
const Ne = HERO_DEFAULT_WEAPON_NODE;
const Fe = BattleHeroDefaultWeaponView;
const Ae = HUAGUOSHAN_DEFENSE_MAP_ID;
const He = getNodeChildren;
const Te = getNodeChildCount;
const Re = loadSpriteFrameAsync;
const Ve = AudioManager;
const Le = TANGSENG_HERO_UNIT_ID;

var De;
var xe;
var Oe;
var Me;
var We;
var Ie = c.ccclass;
var _e = c.property;
var Ge = 1.18;
var Ke = .16;
var ze = "BossCellCoverCastNameEcho";
var qe = "BossCellCoverCastNameLabel";
var Ye = new h(214,39,32,255);
var je = new h(20,12,10,255);
var Je = .36;
var Xe = [{xRatio:-.42,yRatio:.42,scale:.82,frameOffset:0},{xRatio:.04,yRatio:.82,scale:1.08,frameOffset:1},{xRatio:.48,yRatio:.52,scale:.66,frameOffset:2}];

@ccclass('BattleBoardView')
export class BattleBoardView extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    boardRoot: Node = null;
    constructor() {
        super();
        const t = this;
        this.onPlayerUnitDragStart=null,this.onPlayerUnitDragMove=null,this.onPlayerUnitDragEnd=null,this.onHeroComposeGroupTap=null,this.onHeroHammerShockwave=null,this.assets=new k,this.assetPreloader=new v({
            assets:this.assets,renderBoard:function(){
                return t.requestBoardRender()
            },renderGroundDecorationLayer:function(){
                return t.renderGroundDecorationLayer()
            },renderEnemyExitLayer:function(){
                return t.renderEnemyExitLayer()
            },renderHuaguoshanDrumLayer:function(){
                return t.renderHuaguoshanDrumLayer()
            },bringDividerToTop:function(){
                return t.bringDividerToTop()
            },renderTangSengLayer:function(){
                return t.coreView.renderTangSengLayer()
            },renderAllCoreHearts:function(){
                return t.coreView.renderAllHearts()
            },refreshEnemyVisuals:function(e){
                return t.refreshEnemyVisuals(e)
            },refreshPlacementSprites:function(){
                return t.guides.refreshPlacementSprites()
            },refreshBowReadyArrows:function(){
                return t.playerUnits.refreshBowReadyArrows()
            },refreshHeroCharSleepVisuals:function(){
                return t.playerUnits.refreshHeroCharSleepVisuals()
            },refreshPlayerUnitVisuals:function(e){
                return t.playerUnits.refreshPlayerUnitVisuals(e)
            },refreshUnitShadows:function(){
                return t.refreshUnitShadows()
            },refreshEnemyHpBars:function(){
                return t.refreshEnemyHpBars()
            }
        }),this.transientNodePool=new re,this.monsterNodePool=new ie,this.skillVisualBudget=new ge,this.enemyAmbientAnimator=new w,this.enemySpriteAnimationTicker=new j({
            schedule:function(e,n){
                return t.schedule(e,t.getBattleVisualDelay(n))
            },unschedule:function(e){
                return t.unschedule(e)
            }
        }),this.unitDepthSorter=new me({
            getRuntimeUnit:function(e){
                var n;
                return null!=(n=t.runtimeUnits.get(e))?n:null
            },getBoardPosition:function(e,n){
                return t.getBoardPosition(e,n)
            }
        }),this.bossTextVisuals=new A({
            isBossUnit:function(e){
                return t.enemyUnits.isBossUnit(e)
            },getBossPreviewCharSpriteFrames:function(e){
                return t.assets.getBossPreviewCharSpriteFrames(e)
            },ensureBossPreviewCharSpriteFrames:function(e){
                return t.assetPreloader.ensureBossPreviewCharSpriteFrames(e)
            },getBossWeaponSpriteFrame:function(e){
                return t.assets.getHeroBattleWeaponSpriteFrame(void 0,e)
            },ensureBossWeaponSpriteFrame:function(e){
                return t.assets.ensureHeroBattleWeaponSpriteFrame((function(){
                    return t.refreshEnemyVisuals()
                }),void 0,e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },getChild:function(e,n){
                return t.getChild(e,n)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            }
        }),this.huaguoshanBossSpines=new T({
            getSkeletonData:function(e){
                return t.assets.getHuaguoshanBossSkeletonData(e)
            },ensureSkeletonData:function(e){
                return t.assetPreloader.ensureHuaguoshanBossSkeletonData(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getChild:function(e,n){
                return t.getChild(e,n)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },getBattleSpeedMultiplier:function(){
                return t.battleSpeedMultiplier
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            }
        }),this.enemyUnits=new Se({
            ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getUnitShadowSpriteFrame:function(){
                return t.assets.unitShadowSpriteFrame
            },ensureUnitShadowSpriteFrame:function(){
                return t.assetPreloader.ensureUnitShadowSpriteFrame()
            },getEnemySpriteFrame:function(e){
                return t.assets.getEnemySpriteFrame(e)
            },ensureEnemySpriteFrame:function(e){
                return t.assetPreloader.ensureEnemySpriteFrame(e)
            },getBossPreviewCharSpriteFrames:function(e){
                return t.assets.getBossPreviewCharSpriteFrames(e)
            },ensureBossPreviewCharSpriteFrames:function(e){
                return t.assetPreloader.ensureBossPreviewCharSpriteFrames(e)
            }
        }),this.tileLayers=new pe({
            getBoardRoot:function(){
                return t.boardRoot
            },getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getBoardVisualWidth:function(){
                return t.getBoardVisualWidth()
            },getBoardVisualHeight:function(){
                return t.getBoardVisualHeight()
            },getGroundDecorationSpriteFrames:function(){
                return t.assets.groundDecorationSpriteFrames
            },getBaseTileSpriteFrame:function(){
                return t.assets.baseTileSpriteFrame
            },getOverlayTileSpriteFrame:function(e,n){
                return t.getOverlayTileSpriteFrame(e,n)
            },getCellVisualType:function(e){
                return t.getCellVisualType(e)
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },createSeededRandom:function(e){
                return fe.createSeededRandom(e)
            },hideAttackRangeGuide:function(){
                return t.hideAttackRangeGuide()
            }
        }),this.enemyHpBars=new W((function(e,n,r){
            return t.ensureTransform(e,n,r)
        }),(function(e,n){
            return t.getChild(e,n)
        }),(function(){
            return t.assets.enemyHpBlackSpriteFrame
        }),(function(){
            return t.assets.enemyHpRedSpriteFrame
        }),(function(){
            return t.assets.enemyHpShieldSpriteFrame
        }),(function(){
            return t.assets.enemyHpWhiteSpriteFrame
        }),(function(){
            return t.assets.enemyHpBarPrefab
        })),this.enemySpawn=new z({
            getCellHeight:function(){
                var e,n;
                return null!=(e=null==(n=t.layout)?void 0:n.cellHeight)?e:0
            },getChild:function(e,n){
                return t.getChild(e,n)
            },isBossUnit:function(e){
                return t.isBossUnit(e)
            },shouldUseBreathingShadow:function(e){
                return!t.isHyakkiGhostUnit(e)
            },startEnemyRocking:function(e){
                return t.enemyAmbientAnimator.startRocking(e)
            },stopEnemyRocking:function(e){
                return t.enemyAmbientAnimator.stopRocking(e)
            },startEnemyShadowBreathing:function(e){
                return t.enemyAmbientAnimator.startShadowBreathing(e)
            },stopEnemyShadowBreathing:function(e){
                return t.enemyAmbientAnimator.stopShadowBreathing(e)
            }
        }),this.enemyAbsorb=new K({
            getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },cancelUnitAttackByUid:function(e){
                return t.attacks.cancelUnitAttackByUid(e)
            },stopUnitEffects:function(e){
                return t.skillEffects.stopUnitEffects(e)
            },removeUnit:function(e){
                return t.removeUnit(e)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },playEnemyDeathSmokeAtWorld:function(e,n){
                return t.effects.playEnemyDeathSmokeAtWorld(e,n)
            }
        }),this.levelBadges=new Ce({
            getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getUnitCells:function(e){
                return t.getUnitBadgeCells(e)
            },getCellMetrics:function(){
                var e,n,r,i,s,o,a,l;
                return{
                    width:null!=(e=null==(n=t.layout)?void 0:n.cellWidth)?e:96,height:null!=(r=null==(i=t.layout)?void 0:i.cellHeight)?r:96,gapX:null!=(s=null==(o=t.layout)?void 0:o.cellGapX)?s:0,gapY:null!=(a=null==(l=t.layout)?void 0:l.cellGapY)?a:0
                }
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            }
        }),this.effectsLayerController=new F({
            hasBoardContext:function(){
                return!!t.boardRoot&&!!t.layout&&!!t.map
            },getBoardRoot:function(){
                return t.boardRoot
            },getBoardWidth:function(){
                var e,n;
                return null!=(e=null==(n=t.layout)?void 0:n.computedBoardWidth)?e:0
            },getBoardHeight:function(){
                return t.getBoardHeight()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            }
        }),this.hyakkiYagyoWarning=new Y({
            getLayer:function(){
                var e;
                return null!=(e=null==t.hyakkiYagyoWarningLayerProvider?void 0:t.hyakkiYagyoWarningLayerProvider())?e:t.effectsLayerController.getBoardUiLayer()
            },getWarningAnchorPosition:function(e){
                return t.getHyakkiYagyoWarningAnchorPosition(e)
            },getBoardWidth:function(){
                var e,n;
                return null!=(e=null==(n=t.layout)?void 0:n.computedBoardWidth)?e:0
            },getBoardHeight:function(){
                return t.getBoardHeight()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },getBattleVisualDelay:function(e){
                return t.getBattleVisualDelay(e)
            }
        }),this.playerUnits=new Z({
            getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getUnitEntries:function(){
                return Array.from(t.unitNodes.entries())
            },getRuntimeUnit:function(e){
                var n;
                return null!=(n=t.runtimeUnits.get(e))?n:null
            },getUnitsLayer:function(){
                return t.unitsLayer
            },getUnitPosition:function(e){
                return t.getUnitPosition(e)
            },getUnitCells:function(e){
                return t.getUnitBadgeCells(e)
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },getCellSize:function(){
                var e,n,r,i;
                return{
                    width:null!=(e=null==(n=t.layout)?void 0:n.cellWidth)?e:0,height:null!=(r=null==(i=t.layout)?void 0:i.cellHeight)?r:0
                }
            },getPlayerUnitSpriteFrame:function(e){
                var n;
                return null!=(n=t.assets.playerUnitSpriteFrames.get(e))?n:null
            },getPlayerUnitAnimationFrames:function(e){
                var n;
                return null!=(n=t.assets.playerUnitAnimationFrames.get(e))?n:[]
            },getBowArrowSpriteFrame:function(){
                return t.assets.bowArrowSpriteFrame
            },getSleepZSpriteFrame:function(){
                return t.assets.sleepZSpriteFrame
            },getUnitShadowSpriteFrame:function(){
                return t.assets.unitShadowSpriteFrame
            },ensurePlayerUnitSpriteFrame:function(e){
                return t.assetPreloader.ensurePlayerUnitSpriteFrame(e)
            },ensureBowArrowSpriteFrame:function(){
                return t.assetPreloader.ensureBowArrowSpriteFrame()
            },ensureSleepZSpriteFrame:function(){
                return t.assetPreloader.ensureSleepZSpriteFrame()
            },ensureUnitShadowSpriteFrame:function(){
                return t.assetPreloader.ensureUnitShadowSpriteFrame()
            },getHeroComposeLevel:function(e){
                var n;
                return null!=(n=t.heroComposeLevelsByUid.get(e.uid))?n:1
            },isHeroComposeAttacker:function(e){
                return t.composedHeroCharUids.has(e.uid)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },unschedule:function(e){
                return t.unschedule(e)
            },onDragStart:function(e,n,r){
                return null==t.onPlayerUnitDragStart?void 0:t.onPlayerUnitDragStart(e,n,r)
            },onDragMove:function(e,n,r){
                return null==t.onPlayerUnitDragMove?void 0:t.onPlayerUnitDragMove(e,n,r)
            },onDragEnd:function(e,n,r){
                return null==t.onPlayerUnitDragEnd?void 0:t.onPlayerUnitDragEnd(e,n,r)
            }
        }),this.guides=new Q({
            getBoardRoot:function(){
                return t.boardRoot
            },getLayout:function(){
                return t.layout
            },getBoardHeight:function(){
                return t.getBoardHeight()
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },getAddTileSpriteFrame:function(){
                return t.assets.addTileSpriteFrame
            },ensureAddTileSpriteFrame:function(){
                return t.assetPreloader.ensureAddTileSpriteFrame()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },placeBelowUnits:function(e){
                return t.placeBoardGuideBelowUnits(e)
            }
        }),this.staticLayers=new $({
            getBoardRoot:function(){
                return t.boardRoot
            },getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getBoardHeight:function(){
                return t.getBoardHeight()
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },getBoardGridLineRects:function(){
                return t.getBoardGridLineRects()
            },getDividerSegments:function(){
                return t.getDividerSegments()
            },getDividerJointRects:function(){
                return t.getDividerJointRects()
            },getCoreHp:function(e){
                return t.coreView.getHp(e)
            },getHeartSpriteFrame:function(){
                return t.assets.heartSpriteFrame
            },getEnemyExitSpriteFrame:function(){
                return t.assets.enemyExitSpriteFrame
            },getCoreSpriteFrame:function(){
                return t.assets.coreSpriteFrame
            },getTangSengSpriteFrame:function(){
                return t.assets.tangsengSpriteFrame
            },getTangSengAlertSpriteFrame:function(){
                return t.assets.tangsengAlertSpriteFrame
            },getTangSengAttackSpriteFrame:function(){
                return t.assets.tangsengAttackSpriteFrame
            },getDangerousTextSpriteFrame:function(){
                return t.assets.dangerousTextSpriteFrame
            },getEnemySpawnBubbleTextSpriteFrame:function(){
                return t.assets.enemySpawnBubbleTextSpriteFrame
            },getTangSengWarningBubbleTextSpriteFrame:function(){
                return t.assets.tangsengWarningBubbleTextSpriteFrame
            },getCallOutBossAngerBubbleSpriteFrame:function(){
                return t.assets.callOutBossAngerBubbleSpriteFrame
            },getHuaguoshanDrumFrames:function(){
                return t.assets.huaguoshanDrumFrames
            },ensureHeartSpriteFrame:function(){
                return t.assetPreloader.ensureHeartSpriteFrame()
            },ensureEnemyExitSpriteFrame:function(){
                return t.assetPreloader.ensureEnemyExitSpriteFrame()
            },ensureCoreSpriteFrame:function(){
                return t.assetPreloader.ensureCoreSpriteFrame()
            },ensureTangSengSpriteFrame:function(){
                return t.assetPreloader.ensureTangSengSpriteFrame()
            },ensureTangSengAlertSpriteFrame:function(){
                return t.assetPreloader.ensureTangSengAlertSpriteFrame()
            },ensureTangSengAttackSpriteFrame:function(e){
                return t.assetPreloader.ensureTangSengAttackSpriteFrame(e)
            },ensureDangerousTextSpriteFrame:function(){
                return t.assetPreloader.ensureDangerousTextSpriteFrame()
            },ensureEnemySpawnBubbleTextSpriteFrame:function(e){
                return t.assetPreloader.ensureEnemySpawnBubbleTextSpriteFrame(e)
            },ensureTangSengWarningBubbleTextSpriteFrame:function(e){
                return t.assetPreloader.ensureTangSengWarningBubbleTextSpriteFrame(e)
            },ensureCallOutBossAngerBubbleSpriteFrame:function(e){
                return t.assetPreloader.ensureCallOutBossAngerBubbleSpriteFrame(e)
            },ensureHuaguoshanDrumFrames:function(e){
                return t.assetPreloader.ensureHuaguoshanDrumFrames(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },placeBoardNodeBelowUnits:function(e){
                return t.placeBoardNodeBelowUnits(e)
            },getBoardUiLayer:function(){
                return t.effectsLayerController.getBoardUiLayer()
            },hasUnitsLayer:function(){
                var e;
                return!(null==(e=t.unitsLayer)||!e.isValid)
            },schedule:function(e,n){
                return t.schedule(e,n)
            },unschedule:function(e){
                return t.unschedule(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            }
        }),this.coreView=new M({
            staticLayers:this.staticLayers,getBoardRoot:function(){
                return t.boardRoot
            },getTangSengIntroLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },hasHeartSpriteFrame:function(){
                return!!t.assets.heartSpriteFrame
            }
        }),this.tangSengIntro=new ee({
            getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getIntroLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getTangSengRunSpriteFrame:function(){
                return t.assets.tangsengRunSpriteFrame
            },getTangSengRunSpriteFrames:function(){
                return t.assets.tangsengRunFrames
            },getTangSengWarningBubbleTextSpriteFrame:function(){
                return t.assets.tangsengWarningBubbleTextSpriteFrame
            },ensureTangSengRunSpriteFrame:function(){
                return t.assetPreloader.ensureTangSengRunSpriteFrame()
            },ensureTangSengWarningBubbleTextSpriteFrame:function(){
                return t.assetPreloader.ensureTangSengWarningBubbleTextSpriteFrame()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getBoardPosition:function(e){
                return t.getBoardPosition(e)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },scheduleOnceRealtime:function(e,n){
                return t.scheduleOnce(e,Math.max(0,n))
            },setCoreTangSengVisible:function(e){
                var n;
                return null==(n=t.coreView)||null==n.setTangSengVisibleFromIntro?void 0:n.setTangSengVisibleFromIntro(e)
            }
        }),this.tangSengIntroLoopSerial=null,this.heroDefaultWeapons=new Fe({
            isAlive:function(){
                return t.isBattleBoardAlive()
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getHeroUnitId:function(e){
                var n;
                return null!=(n=t.heroComposeHeroUnitIdsByUid.get(e.uid))?n:null
            },getWeaponId:function(e){
                var n;
                return null!=(n=t.heroComposeWeaponIdsByUid.get(e.uid))?n:null
            },getSpriteFrame:function(e,n){
                return t.assets.getHeroBattleWeaponSpriteFrame(null!=e?e:void 0,n)
            },ensureSpriteFrame:function(e,n,r){
                return t.assets.ensureHeroBattleWeaponSpriteFrame(r,null!=e?e:void 0,n)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            }
        }),this.attacks=new E({
            isAlive:function(){
                return t.isBattleBoardAlive()
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getPlayerUnitPivot:function(e){
                return t.playerUnits.getPivot(e)
            },stopPlayerUnitIdle:function(e,n){
                return t.playerUnits.stopIdle(e,n)
            },restartPlayerUnitIdle:function(e,n){
                return t.playerUnits.restartIdle(e,n)
            },getPlayerUnitPivotIdlePosition:function(e){
                return t.playerUnits.getPivotIdlePosition(e)
            },getUnitAttackHitPosition:function(e){
                return t.getUnitAttackHitPosition(e)
            },getUnitPosition:function(e){
                return t.getUnitPosition(e)
            },getCellSize:function(){
                var e,n,r,i;
                return{
                    width:null!=(e=null==(n=t.layout)?void 0:n.cellWidth)?e:96,height:null!=(r=null==(i=t.layout)?void 0:i.cellHeight)?r:96
                }
            },resetLevelBadgeNode:function(e){
                return t.levelBadges.reset(e)
            },ensureHeroDefaultWeaponNode:function(e){
                return t.heroDefaultWeapons.ensure(e)
            },getHeroComposeHeroUnitId:function(e){
                var n;
                return null!=(n=t.heroComposeHeroUnitIdsByUid.get(e.uid))?n:null
            },getHeroComposeWeaponId:function(e){
                var n;
                return null!=(n=t.heroComposeWeaponIdsByUid.get(e.uid))?n:null
            },getHeroDefaultWeaponBasePosition:function(e,n){
                return t.heroDefaultWeapons.getBasePosition(n)
            },restartHeroDefaultWeaponIdle:function(e){
                return t.restartHeroDefaultWeaponIdleSafely(e)
            },bringUnitNodeToTop:function(e){
                return t.bringUnitNodeToTop(e)
            },setPlayerUnitSpriteMirror:function(e,n){
                return t.playerUnits.setSpriteMirror(e,n)
            },getBowReadyArrowNode:function(e){
                return t.playerUnits.getBowReadyArrowNode(e)
            },getBowArrowStartPosition:function(e){
                return t.playerUnits.getBowArrowStartPosition(e)
            },ensureBowArrowSpriteFrame:function(){
                return t.assetPreloader.ensureBowArrowSpriteFrame()
            },getBowArrowSpriteFrame:function(){
                return t.assets.bowArrowSpriteFrame
            },createBowArrowNode:function(){
                return t.playerUnits.createBowArrowNode()
            },getKnifeHitSpriteFrame:function(){
                return t.assets.knifeHitSpriteFrame
            },ensureKnifeHitSpriteFrame:function(){
                return t.assets.ensureKnifeHitSpriteFrame((function(){

                }))
            },getSpearThrustHitFrames:function(){
                return t.assets.spearThrustHitFrames
            },ensureSpearThrustHitFrames:function(e){
                return t.assets.ensureSpearThrustHitFrames(e)
            },getWeaponArcSwingFrames:function(){
                return t.assets.weaponArcSwingFrames
            },ensureWeaponArcSwingFrames:function(e){
                return t.assets.ensureWeaponArcSwingFrames(e)
            },getHeroDiWeaponOrbitCircleSpriteFrame:function(){
                return t.assets.heroDiWeaponOrbitCircleSpriteFrame
            },ensureHeroDiWeaponOrbitCircleSpriteFrame:function(e){
                return t.assets.ensureHeroDiWeaponOrbitCircleSpriteFrame(e)
            },getYanwangTalismanProjectileFrames:function(){
                return t.assets.yanwangTalismanProjectileFrames
            },ensureYanwangTalismanProjectileFrames:function(e){
                return t.assets.ensureYanwangTalismanProjectileFrames(e)
            },getMengpoSoupProjectileFrames:function(){
                return t.assets.mengpoSoupProjectileFrames
            },ensureMengpoSoupProjectileFrames:function(e){
                return t.assets.ensureMengpoSoupProjectileFrames(e)
            },getMamianGhostFireProjectileFrames:function(){
                return t.assets.mamianGhostFireProjectileFrames
            },ensureMamianGhostFireProjectileFrames:function(e){
                return t.assets.ensureMamianGhostFireProjectileFrames(e)
            },getNiutouHellfireProjectileFrames:function(){
                return t.assets.niutouHellfireProjectileFrames
            },ensureNiutouHellfireProjectileFrames:function(e){
                return t.assets.ensureNiutouHellfireProjectileFrames(e)
            },getChangeMoonProjectileFrames:function(){
                return t.assets.changeMoonProjectileFrames
            },ensureChangeMoonProjectileFrames:function(e){
                return t.assets.ensureChangeMoonProjectileFrames(e)
            },getNiumaKeyboardProjectileFrames:function(){
                return t.assets.niumaKeyboardProjectileFrames
            },ensureNiumaKeyboardProjectileFrames:function(e){
                return t.assets.ensureNiumaKeyboardProjectileFrames(e)
            },getWangpoWatermelonProjectileFrames:function(){
                return t.assets.wangpoWatermelonProjectileFrames
            },ensureWangpoWatermelonProjectileFrames:function(e){
                return t.assets.ensureWangpoWatermelonProjectileFrames(e)
            },getAttackEffectsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },getBattleVisualDelay:function(e){
                return t.getBattleVisualDelay(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },acquireNode:function(e,n){
                return t.transientNodePool.acquire(e,n)
            },releaseNode:function(e,n){
                return t.transientNodePool.release(e,n)
            },getActiveNodeCount:function(e){
                return t.transientNodePool.getActiveCount(e)
            },emitEvent:function(e,n){
                return null==t.onHeroHammerShockwave?void 0:t.onHeroHammerShockwave(n)
            }
        }),this.hammerShockwave=new O({
            assets:this.assets,getLayout:function(){
                return t.layout
            },getUnitsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getBoardRoot:function(){
                return t.boardRoot
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },acquireNode:function(e,n){
                return t.transientNodePool.acquire(e,n)
            },releaseNode:function(e,n){
                return t.transientNodePool.release(e,n)
            },getActiveNodeCount:function(e){
                return t.transientNodePool.getActiveCount(e)
            }
        }),this.effects=new N({
            assets:this.assets,getLayout:function(){
                return t.layout
            },getUnitsLayer:function(){
                return t.effectsLayerController.getLayer()
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getUnitPosition:function(e){
                return t.getUnitPosition(e)
            },getEnemyRockRootY:function(){
                return t.getEnemyRockRootY()
            },getChild:function(e,n){
                return t.getChild(e,n)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },ensureEnemyDeathSmokeFrames:function(){
                return t.assetPreloader.ensureEnemyDeathSmokeFrames()
            },ensureHuaguoshanEnemyDeathBlackSpriteFrame:function(e){
                return t.assets.ensureHuaguoshanEnemyDeathBlackSpriteFrame(e)
            },ensureEnemyHitBloodFrames:function(){
                return t.assetPreloader.ensureEnemyHitBloodFrames()
            },ensureImpactHitFrames:function(e){
                return t.assets.ensureImpactHitFrames(e)
            },ensurePantaoSpriteFrame:function(e){
                return t.assets.ensurePantaoSpriteFrame(e)
            },getBattleVisualDelay:function(e){
                return t.getBattleVisualDelay(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },acquireNode:function(e,n){
                return t.transientNodePool.acquire(e,n)
            },releaseNode:function(e,n){
                return t.transientNodePool.release(e,n)
            },getActiveNodeCount:function(e){
                return t.transientNodePool.getActiveCount(e)
            },startEnemyRocking:function(e){
                return t.enemyAmbientAnimator.startRocking(e)
            },stopEnemyRocking:function(e){
                return t.enemyAmbientAnimator.stopRocking(e)
            }
        }),this.skillEffects=new ne({
            assets:this.assets,getLayout:function(){
                return t.layout
            },getUnitsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getRuntimeUnit:function(e){
                var n;
                return null!=(n=t.runtimeUnits.get(e))?n:null
            },getUnitPosition:function(e){
                return t.getUnitPosition(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },acquireNode:function(e,n){
                return t.transientNodePool.acquire(e,n)
            },releaseNode:function(e,n){
                return t.transientNodePool.release(e,n)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },startEnemyRocking:function(e){
                return t.enemyAmbientAnimator.startRocking(e)
            },stopEnemyRocking:function(e){
                return t.enemyAmbientAnimator.stopRocking(e)
            }
        }),this.grassErase=new x({
            assets:this.assets,getLayout:function(){
                return t.layout
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },createTileSpriteNode:function(e,n){
                return t.createTileSpriteNode(e,n)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            }
        }),this.grass=new te({
            getBoardRoot:function(){
                return t.boardRoot
            },getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getEmptyTileSpriteFrame:function(e){
                return t.getEmptyTileSpriteFrame(e)
            },getEnemyEmptyTileSpriteFrame:function(){
                return t.assets.enemyEmptyTileSpriteFrame
            },getGrassTileSpriteFrame:function(){
                return t.assets.grassTileSpriteFrame
            },getCellFromLocalPosition:function(e){
                return t.getCellFromLocalPosition(e)
            },getCellVisualType:function(e){
                return t.getCellVisualType(e)
            },isPlayerSideCell:function(e){
                return t.isPlayerSideCell(e)
            },createTileSpriteNode:function(e,n){
                return t.createTileSpriteNode(e,n)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },eraseAnimator:this.grassErase
        }),this.weaponSkills=new ue({
            getUnitsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getBoardVisualWidth:function(){
                return t.getBoardVisualWidth()
            },getBoardHeight:function(){
                return t.getBoardHeight()
            },getBoardPosition:function(e){
                return t.getBoardPosition(e)
            },getTangSengPosition:function(){
                return t.coreView.getTangSengPosition()
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getUnitTextNode:function(e){
                return t.getChild(t.unitNodes.get(e),"PlayerUnitVisual")
            },getComposeTextNode:function(e){
                return t.heroComposeFrames.getComposeTextNodeForUnitUid(e)
            },getUnitGridPosition:function(e){
                var n;
                return null==(n=t.runtimeUnits.get(e))?void 0:n.position
            },getMonsterRouteGridPath:function(){
                return t.getBajieMonsterRouteGridPath()
            },getOwnerProjectileStartPosition:function(e){
                return t.getWeaponSkillProjectileStartPosition(e)
            },getProjectileSpriteFrame:function(e,n){
                return t.getWeaponSkillProjectileSpriteFrame(e,n)
            },ensureProjectileSpriteFrame:function(e,n,r){
                return t.ensureWeaponSkillProjectileSpriteFrame(e,n,r)
            },getBattleVisualDelay:function(e){
                return t.getBattleVisualDelay(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },getSkillVisualBudget:function(){
                return t.skillVisualBudget
            }
        }),this.skillAssetPreloader=new ce({
            assets:this.assets,weaponSkills:this.weaponSkills
        }),this.bossStatusBubbles=new V({
            getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getRuntimeUnit:function(e){
                var n;
                return null!=(n=t.runtimeUnits.get(e))?n:null
            },getBubbleSpriteFrame:function(e){
                return t.assets.getBossStatusBubbleSpriteFrame(e)
            },ensureBubbleSpriteFrame:function(e,n){
                return t.assets.ensureBossStatusBubbleSpriteFrame(e,n)
            },getBubbleY:function(e){
                var n,r;
                return e&&t.isBossUnit(e)?t.getBossStatusBubbleY(e):.5*(null!=(n=null==(r=t.layout)?void 0:r.cellHeight)?n:96)+32
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },getCellSize:function(){
                var e,n,r,i;
                return{
                    width:null!=(e=null==(n=t.layout)?void 0:n.cellWidth)?e:0,height:null!=(r=null==(i=t.layout)?void 0:i.cellHeight)?r:0
                }
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },getChild:function(e,n){
                return t.getChild(e,n)
            }
        }),this.spawnArrowHints=new q({
            getMap:function(){
                return t.map
            },getEffectsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getEnemySpawnArrowSpriteFrame:function(){
                return t.assets.enemySpawnArrowSpriteFrame
            },ensureEnemySpawnArrowSpriteFrame:function(e){
                return t.assets.ensureEnemySpawnArrowSpriteFrame(e)
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },getCellWidth:function(){
                var e,n;
                return null!=(e=null==(n=t.layout)?void 0:n.cellWidth)?e:0
            },getCellHeight:function(){
                var e,n;
                return null!=(e=null==(n=t.layout)?void 0:n.cellHeight)?e:0
            },getBoardVisualWidth:function(){
                return t.getBoardVisualWidth()
            },getBoardVisualHeight:function(){
                return t.getBoardVisualHeight()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            }
        }),this.cellChangePulse=new J({
            getLayout:function(){
                return t.layout
            },getLayer:function(){
                return t.effectsLayerController.getLayer()
            },getSpriteFrame:function(){
                return t.assets.cellChangeTileSpriteFrame
            },ensureSpriteFrame:function(e){
                return t.assets.ensureCellChangeTileSpriteFrame(e)
            },getCellPosition:function(e){
                return t.getCellPosition(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },setNodeLayerRecursive:function(e,n){
                return t.setNodeLayerRecursive(e,n)
            },acquireNode:function(e,n){
                return t.transientNodePool.acquire(e,n)
            },releaseNode:function(e,n){
                return t.transientNodePool.release(e,n)
            }
        }),this.layout=null,this.map=null,this.runtimeBlockedCells=new Set,this.bossCellCoverActiveKeys=new Set,this.bossCellCoverSmokeNodes=new Map,this.bossCellCoverCastNameNodes=new Map,this.bossCellCoverSmokeTokens=new WeakMap,this.bossCellCoverBossCastTokens=new Map,this.bossSkillEffectNodes=new Map,this.nextBossCellCoverBossCastToken=0,this.unitsLayer=null,this.heroControlCountdownEnabled=!1,this.unitNodes=new Map,this.composedHeroCharUids=new Set,this.pendingHeroCharActivationUids=new Set,this.heroComposeHeroUnitIdsByUid=new Map,this.heroComposeWeaponIdsByUid=new Map,this.heroComposeLevelsByUid=new Map,this.heroComposeCellsByUid=new Map,this.runtimeUnits=new Map,this.runtimeUnitSnapshotBackBuffers=new Map,this.monsterKnockbackVisualUids=new Set,this.unitPositionScratch=new f,this.heroCharActivationFlushScheduled=!1,this.weaponSkillVisualCursorSeconds=0,this.heroComposeFrames=new Ee({
            getLayout:function(){
                return t.layout
            },getUnitNode:function(e){
                var n;
                return null!=(n=t.unitNodes.get(e))?n:null
            },getBoardPosition:function(e){
                return t.layout&&t.map?t.getBoardPosition(e):null
            },getFixedFrameLayer:function(){
                return t.effectsLayerController.getGuideLayer()
            },getPresentationLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },getNodeChildCount:function(e){
                return t.getNodeChildCount(e)
            },getFrameSpriteFrame:function(e){
                return t.assets.getHeroComposeFrameSpriteFrame(e)
            },ensureFrameSpriteFrame:function(e,n){
                return t.assets.ensureHeroComposeFrameSpriteFrame(e,n)
            },getWeaponSpriteFrame:function(e,n){
                return t.assets.getHeroBattleWeaponSpriteFrame(e,n)
            },ensureWeaponSpriteFrame:function(e,n,r){
                return t.assets.ensureHeroBattleWeaponSpriteFrame(r,e,n)
            },getComposeEffectFrames:function(){
                return t.assets.heroComposeEffectFrames
            },ensureComposeEffectFrames:function(e){
                return t.assets.ensureHeroComposeEffectFrames(e)
            },getComposeTextSpriteFrame:function(){
                return t.assets.heroComposeTextSpriteFrame
            },ensureComposeTextSpriteFrame:function(e){
                return t.assets.ensureHeroComposeTextSpriteFrame(e)
            },getLevelUpArrowSpriteFrame:function(){
                return t.assets.levelUpArrowSpriteFrame
            },ensureLevelUpArrowSpriteFrame:function(e){
                return t.assets.ensureLevelUpArrowSpriteFrame(e)
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            },onGroupTap:function(e,n){
                return null==t.onHeroComposeGroupTap?void 0:t.onHeroComposeGroupTap(e,n)
            }
        }),this.factionSynergies=new he({
            getBoardRoot:function(){
                return t.boardRoot
            },getLayout:function(){
                return t.layout
            },getMap:function(){
                return t.map
            },getBoardPosition:function(e){
                return t.getBoardPosition(e)
            },getEffectsLayer:function(){
                return t.effectsLayerController.getCombatEffectsLayer()
            },ensureTransform:function(e,n,r){
                return t.ensureTransform(e,n,r)
            },placeBelowUnits:function(e){
                return t.placeBoardNodeBelowUnits(e)
            },scheduleOnce:function(e,n){
                return t.scheduleOnceBattle(e,n)
            }
        }),this.groundDecorationSeed=1,this.battleSpeedMultiplier=1,this.nextBossCellCoverSmokeToken=0,this.bossDefeatBreakEffectPromise=null,this.hyakkiYagyoWarningLayerProvider=null,this.isDisposing=!1,this.hasDisposedRuntime=!1,this.unitDepthOrderDirty=!1,this.boardRenderRequested=!1,this.boardRenderScheduled=!1,this.flushRequestedBoardRender=function(){
            t.boardRenderScheduled=!1,!t.boardRenderRequested||t.isDisposing||t.hasDisposedRuntime||t.renderBoard()
        }
    }
    setup(e,t) {
        this.clearEnemySpriteAnimations(),this.enemyAmbientAnimator.clear(),this.playerUnits.clearIdleCallbacks(),this.attacks.reset(),this.bossDefeatBreakEffectPromise=null,this.layout=e,this.map=t,t.id===Ae?(this.assets.useHuaguoshanBoardTile(),this.assets.useHuaguoshanRunSprite()):(this.assets.chooseRandomBoardTileVariant(),this.assets.useDefaultTangSengRunSprite()),this.runtimeBlockedCells.clear(),this.stopAllBossCellCoverCasts(),this.groundDecorationSeed=fe.createGroundDecorationSeed(t),this.hyakkiYagyoWarning.preload(),this.releaseAllEnemyHpBars(),this.unitNodes.clear(),this.levelBadges.clear(),this.composedHeroCharUids.clear(),this.pendingHeroCharActivationUids.clear(),this.heroCharActivationFlushScheduled=!1,this.heroComposeHeroUnitIdsByUid.clear(),this.heroComposeWeaponIdsByUid.clear(),this.heroComposeLevelsByUid.clear(),this.heroComposeCellsByUid.clear(),this.bossTextVisuals.clearRequestedAssets(),this.cellChangePulse.clear(),this.runtimeUnits.clear(),this.runtimeUnitSnapshotBackBuffers.clear(),this.monsterKnockbackVisualUids.clear(),this.enemyAbsorb.clear(),this.skillVisualBudget.reset(),this.weaponSkillVisualCursorSeconds=0,this.weaponSkills.clearCastNames(),this.heroComposeFrames.clear(),this.factionSynergies.clear(),this.hyakkiYagyoWarning.clear(),this.grass.reset(),this.monsterNodePool.clear(),this.unitsLayer=null,this.unitDepthOrderDirty=!1,this.boardRenderRequested=!1,this.boardRenderScheduled=!1,this.unschedule(this.flushRequestedBoardRender),this.effectsLayerController.reset(),this.spawnArrowHints.reset(),this.coreView.reset(),this.coreView.setHideCorePresentationDuringIntro(t.id!==Ae),this.guides.reset(),this.assetPreloader.preloadInitialAssets(),t.id===Ae&&(this.assetPreloader.preloadHuaguoshanEnemySpriteFrames(),this.assetPreloader.preloadHuaguoshanBossSkeletonData()),this.skillAssetPreloader.preloadInitialSkillAssets(),this.renderBoard()
    }
    setEnemyExitSpritePath(e) {
        this.assets.setEnemyExitSpritePath(e)
    }
    setHyakkiYagyoWarningLayerProvider(e) {
        this.hyakkiYagyoWarningLayerProvider=e
    }
    setCoreSpritePath(e) {
        this.assets.setCoreSpritePath(e)
    }
    showCorePresentation() {
        this.coreView.setTangSengVisible(!0)
    }
    setBattleSpeedMultiplier(e) {
        var t=e>=2?2:1;
        this.battleSpeedMultiplier!==t&&(this.battleSpeedMultiplier=t,this.enemySpriteAnimationTicker.reschedule())
    }
    setHeroControlCountdownEnabled(e) {
        this.heroControlCountdownEnabled=e
    }
    setRuntimeBlockedCells(e) {
        for(var t,n=new Set(this.runtimeBlockedCells),r=new Set(e.map((function(e){
            return U.key(e)
        }))),i=[],o=s(n); !(t=o()).done;
        ){
            var a=t.value;
            r.has(a)||i.push(U.parseKey(a))
        }for(var l,u=s(r); !(l=u()).done;
        ){
            var c=l.value;
            n.has(c)||i.push(U.parseKey(c))
        }this.runtimeBlockedCells.clear();
        for(var h,d=s(r); !(h=d()).done;
        ){
            var f=h.value;
            this.runtimeBlockedCells.add(f)
        }this.tileLayers.refreshCells(i)
    }
    setRuntimeMapTopology(e) {
        this.map=e,this.renderBoard()
    }
    prepareForSceneLeave() {
        this.isDisposing=!0,this.disposeRuntime()
    }
    onDestroy() {
        this.isDisposing=!0,this.disposeRuntime()
    }
    lateUpdate() {
        this.flushPendingUnitDepthOrder()
    }
    update(e) {
        this.enemyAmbientAnimator.update(e),this.weaponSkills.update(e)
    }
    disposeRuntime() {
        var e;
        if(!this.hasDisposedRuntime){
            this.hasDisposedRuntime=!0,null==(e=this.tangSengIntro)||e.cancelActivePlay(),this.stopTangSengIntroLoop(),this.clearEnemySpriteAnimations(),this.enemyAmbientAnimator.clear(),this.unscheduleAllCallbacks(),this.attacks.reset(),this.onPlayerUnitDragStart=null,this.onPlayerUnitDragMove=null,this.onPlayerUnitDragEnd=null,this.onHeroComposeGroupTap=null;
            for(var t,n=s(this.unitNodes.entries()); !(t=n()).done;
            ){
                var r=t.value,i=r[0],o=r[1];
                this.playerUnits.stopIdle(i,o),de.stopTweensRecursive(o),this.releaseEnemyHpBar(o)
            }this.assets.dispose(),this.guides.destroy(),this.weaponSkills.destroy(),this.enemyAbsorb.clear(),this.transientNodePool.clear(),this.monsterNodePool.clear(),this.skillVisualBudget.reset(),this.unitNodes.clear(),this.levelBadges.clear(),this.composedHeroCharUids.clear(),this.pendingHeroCharActivationUids.clear(),this.heroCharActivationFlushScheduled=!1,this.heroComposeHeroUnitIdsByUid.clear(),this.heroComposeWeaponIdsByUid.clear(),this.heroComposeLevelsByUid.clear(),this.heroComposeCellsByUid.clear(),this.runtimeUnits.clear(),this.runtimeUnitSnapshotBackBuffers.clear(),this.monsterKnockbackVisualUids.clear(),this.unitDepthOrderDirty=!1,this.boardRenderRequested=!1,this.boardRenderScheduled=!1,this.heroComposeFrames.clear(),this.factionSynergies.destroy(),this.hyakkiYagyoWarning.clear(),this.stopAllBossCellCoverCasts(),this.playerUnits.clearIdleCallbacks(),this.enemyHpBars.clear(),de.stopTweensRecursive(this.node)
        }
    }
    setCoreHp(e,t,n) {
        this.coreView.setHp(e,t,n)
    }
    setPlayerCoreHp(e,t) {
        this.setCoreHp("player",e,t)
    }
    setTangSengAlert(e) {
        this.coreView.setTangSengAlert(e)
    }
    playTangSengAttack() {
        this.coreView.playTangSengAttack()
    }
    syncUnits(e) {
        if(this.boardRoot&&this.layout&&this.map){
            for(var t=new Set(e.map((function(e){
                return e.uid
            }))),n=0,r=Array.from(this.unitNodes.entries()); n<r.length;
            n++){
                var i=r[n],o=i[0],a=i[1];
                t.has(o)||(this.skillEffects.stopUnitEffects(o),this.stopEnemySpriteAnimation(o),this.monsterKnockbackVisualUids.delete(o),this.enemyAbsorb.cancel(o),this.releaseEnemyHpBar(a),this.releaseUnitNode(o,a),this.levelBadges.destroy(o),this.playerUnits.clearHeroControlCountdown(o),this.unitNodes.delete(o),this.runtimeUnits.delete(o),this.runtimeUnitSnapshotBackBuffers.delete(o))
            }for(var l,u=s(e); !(l=u()).done;
            ){
                var c=l.value,h=this.shouldSyncUnitStatusEffects(c);
                this.upsertUnitNode(c,!1),h&&this.syncUnitStatusEffects(c)
            }this.requestUnitDepthOrderNormalization()
        }
    }
    updateUnit(e,t,n) {
        if(void 0===t&&(t=!0),this.boardRoot&&this.layout&&this.map){
            var r=this.shouldSyncUnitStatusEffects(e);
            this.upsertUnitNode(e,t,n),r&&this.syncUnitStatusEffects(e),this.requestUnitDepthOrderNormalization()
        }
    }
    updateUnits(e,t,n) {
        if(void 0===t&&(t=!1),this.boardRoot&&this.layout&&this.map&&0!==e.length){
            "emergency_knockback"===n&&this.playEmergencyKnockbackHands(e);
            for(var r,i="emergency_knockback"===n?void 0:n,o=s(e); !(r=o()).done;
            ){
                var a=r.value,l=this.shouldSyncUnitStatusEffects(a);
                this.upsertUnitNode(a,t,i),l&&this.syncUnitStatusEffects(a)
            }this.requestUnitDepthOrderNormalization()
        }
    }
    playEmergencyKnockbackHands(e) {
        var t=this;
        this.playEmergencyKnockbackHandsAsync(e).catch((function(n){
            console.warn("[BattleBoardView] Failed to play emergency knockback hand",n),t.finishEmergencyKnockbackUnits(e)
        }))
    }
    playEmergencyKnockbackHandsAsync(_a0) {
        var e=a(l().mark((function e(t){
            var n,r,i,o,a,u,c,h,d;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(0!==(r=this.collectEmergencyKnockbackRouteGroups(t)).length){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:if(null!=(i=this.effectsLayerController.getCombatEffectsLayer())&&i.isValid){
                        e.next=7;
                        break
                    }return this.finishEmergencyKnockbackUnits(t),e.abrupt("return");
                    case 7:return e.next=9,Promise.all([Re("textures/battle/effects/back/spriteFrame","[BattleBoardView] Failed to load emergency knockback hand frame"),Re("textures/battle/effects/back_paopao/spriteFrame","[BattleBoardView] Failed to load emergency knockback bubble frame")]);
                    case 9:if(o=e.sent,a=o[0],u=o[1],a&&null!=(n=this.boardRoot)&&n.isValid&&this.layout&&this.map&&i.isValid){
                        e.next=15;
                        break
                    }return this.finishEmergencyKnockbackUnits(t),e.abrupt("return");
                    case 15:for(c=s(r); !(h=c()).done;
                    )d=h.value,this.playEmergencyKnockbackRoutePush(i,a,d,u);
                    case 16:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    collectEmergencyKnockbackRouteGroups(e) {
        for(var t,n=[],r=new Map,i=s(e); !(t=i()).done;
        ){
            var o=t.value;
            if("monster"===o.side&&"player"===o.targetCoreSide&&o.path&&!(o.path.length<2)){
                var a=o.path.map((function(e){
                    return e.x+","+e.y
                })).join("|"),l=r.get(a);
                l||(l={
                    path:o.path.map((function(e){
                        return{
                            x:e.x,y:e.y
                        }
                    })),units:[]
                },r.set(a,l),n.push(l)),l.units.push(o)
            }
        }return n
    }
    playEmergencyKnockbackRoutePush(e,t,n,r) {
        var i=this,s=n.path;
        if(!(s.length<2)&&this.layout&&this.map){
            var o=s.slice().reverse().map((function(e){
                return i.getBoardPosition(e)
            }));
            if(!(o.length<2)){
                var a=new d("EmergencyKnockbackHand");
                this.ensureTransform(a,74,122).setContentSize(74,122),a.setPosition(o[0]),a.setScale(new f(.82,.82,1)),a.angle=0;
                var l=a.addComponent(g);
                l.spriteFrame=t,l.sizeMode=g.SizeMode.CUSTOM;
                var u=a.addComponent(p);
                u.opacity=255;
                var c=r?this.createEmergencyKnockbackBubbleNode(r):null;
                c&&a.addChild(c.node),e.addChild(a),this.setNodeLayerRecursive(a,e.layer),a.setSiblingIndex(this.getNodeChildCount(e)-1);
                for(var h=se,y=m(a).to(this.getBattleVisualDelay(se),{
                    scale:new f(Ge,Ge,1)
                },{
                    easing:"backOut"
                }).call((function(){
                    return i.playEmergencyKnockbackBubblePop(c)
                })),C=1; C<o.length;
                C+=1){
                    var S=o[C],B=C<o.length-1;
                    h+=oe,y=y.call((function(){
                        return Ve.playEmergencyKnockbackSfx()
                    })).to(this.getBattleVisualDelay(oe),{
                        position:S
                    },{
                        easing:"quadOut"
                    }).call((function(){
                        return i.playEmergencyKnockbackBubblePop(c)
                    })),B&&(h+=2*ae+le,y=y.to(this.getBattleVisualDelay(ae),{
                        scale:new f(.96,.96,1)
                    },{
                        easing:"quadOut"
                    }).delay(this.getBattleVisualDelay(le)).to(this.getBattleVisualDelay(ae),{
                        scale:new f(Ge,Ge,1)
                    },{
                        easing:"backOut"
                    }))
                }y.to(this.getBattleVisualDelay(Ke),{
                    scale:new f(.82,.82,1)
                },{
                    easing:"quadIn"
                }).call((function(){
                    a.isValid&&a.destroy()
                })).start(),m(u).delay(this.getBattleVisualDelay(Math.max(.12,h-Ke))).to(this.getBattleVisualDelay(Ke),{
                    opacity:0
                },{
                    easing:"quadIn"
                }).start()
            }
        }
    }
    createEmergencyKnockbackBubbleNode(e) {
        var t=new d("EmergencyKnockbackBubble");
        this.ensureTransform(t,75,65).setContentSize(75,65),t.setPosition(new f(18,66,0)),t.setScale(new f(.66,.66,1));
        var n=t.addComponent(g);
        n.spriteFrame=e,n.sizeMode=g.SizeMode.CUSTOM;
        var r=t.addComponent(p);
        r.opacity=0;
        var i=new d("EmergencyKnockbackBubbleText");
        this.ensureTransform(i,44,38).setContentSize(44,38),i.setPosition(new f(3,5,0));
        var s=i.addComponent(y);
        return s.string="退",s.fontSize=31,s.lineHeight=34,s.color=new h(36,24,16,255),s.horizontalAlign=y.HorizontalAlign.CENTER,s.verticalAlign=y.VerticalAlign.CENTER,t.addChild(i),{
            node:t,opacity:r
        }
    }
    playEmergencyKnockbackBubblePop(e) {
        e&&e.node.isValid&&(C.stopAllByTarget(e.node),C.stopAllByTarget(e.opacity),e.opacity.opacity=255,e.node.setScale(new f(.72,.72,1)),m(e.node).to(this.getBattleVisualDelay(.12),{
            scale:new f(1.22,1.22,1)
        },{
            easing:"backOut"
        }).to(this.getBattleVisualDelay(.16),{
            scale:f.ONE
        },{
            easing:"quadInOut"
        }).delay(this.getBattleVisualDelay(.28)).to(this.getBattleVisualDelay(.12),{
            scale:new f(.92,.92,1)
        },{
            easing:"quadIn"
        }).start(),m(e.opacity).delay(this.getBattleVisualDelay(.56)).to(this.getBattleVisualDelay(.12),{
            opacity:0
        },{
            easing:"quadIn"
        }).start())
    }
    getVec2Distance(e,t) {
        var n=t.x-e.x,r=t.y-e.y;
        return Math.sqrt(n*n+r*r)
    }
    refreshUnitState(e,t,n) {
        if(void 0===t&&(t=!1),this.boardRoot&&this.layout&&this.map){
            var r=this.shouldSyncUnitStatusEffects(e);
            this.upsertUnitNode(e,t,n),r&&this.syncUnitStatusEffects(e)
        }
    }
    setHeroComposeGroups(e) {
        var t=new Set(this.composedHeroCharUids),n=new Map(this.heroComposeLevelsByUid),r=new Set;
        this.composedHeroCharUids.clear(),this.heroComposeHeroUnitIdsByUid.clear(),this.heroComposeWeaponIdsByUid.clear(),this.heroComposeLevelsByUid.clear(),this.heroComposeCellsByUid.clear();
        for(var i,a=s(e); !(i=a()).done;
        )for(var l,u,c=i.value,h=Math.max(1,Math.floor(null!=(l=c.level)?l:1)),d=s(c.unitUids); !(u=d()).done;
        ){
            var f,g=u.value;
            this.composedHeroCharUids.add(g);
            var p=n.get(g);
            (!t.has(g)||void 0!==p&&h>p)&&r.add(g),c.heroUnitId&&this.heroComposeHeroUnitIdsByUid.set(g,c.heroUnitId),this.heroComposeWeaponIdsByUid.set(g,null!=(f=c.weaponId)?f:null),this.heroComposeLevelsByUid.set(g,h),this.heroComposeCellsByUid.set(g,c.cells.map((function(e){
                return o({

                },e)
            })))
        }for(var m,y=s(r); !(m=y()).done;
        ){
            var C=m.value;
            this.pendingHeroCharActivationUids.add(C)
        }for(var S=0,B=Array.from(this.pendingHeroCharActivationUids); S<B.length;
        S++){
            var v=B[S];
            this.composedHeroCharUids.has(v)||this.pendingHeroCharActivationUids.delete(v)
        }this.playerUnits.refreshHeroCharVisuals(),this.heroComposeFrames.render(e),this.playerUnits.refreshHeroCharSleepVisuals(),this.playerUnits.refreshHeroControlCountdowns(),this.schedulePendingHeroCharActivationFlush()
    }
    removeUnit(e,t) {
        var n=this;
        if(void 0===t&&(t=0),t>0)this.scheduleOnceBattle((function(){
            return n.removeUnit(e)
        }),t);
        else{
            this.attacks.cancelUnitAttackByUid(e),this.skillEffects.stopUnitEffects(e),this.stopEnemySpriteAnimation(e),this.stopBossCellCoverBossCast(e),this.enemyAbsorb.cancel(e),this.monsterKnockbackVisualUids.delete(e);
            var r=this.unitNodes.get(e);
            r&&(this.playerUnits.clearHeroControlCountdown(e),this.playerUnits.stopIdle(e,r),this.releaseEnemyHpBar(r),this.releaseUnitNode(e,r),this.levelBadges.destroy(e),this.unitNodes.delete(e),this.runtimeUnits.delete(e),this.runtimeUnitSnapshotBackBuffers.delete(e),this.requestUnitDepthOrderNormalization())
        }
    }
    playEnemyAbsorbToWorld(e,t,n) {
        this.enemyAbsorb.play(e,t,n)
    }
    bringUnitNodeToTop(e) {
        var t,n;
        null!=e&&e.isValid&&null!=(t=this.unitsLayer)&&t.isValid&&null!=(n=this.boardRoot)&&n.isValid&&(e.parent!==this.unitsLayer&&e.setParent(this.unitsLayer,!0),this.syncNodeLayerToBoard(e),this.effectsLayerController.normalizeBoardLayers(),null===me.getUnitUidFromNode(e)?e.setSiblingIndex(this.getNodeChildCount(this.unitsLayer)-1):this.normalizeUnitDepthOrder())
    }
    syncNodeLayerToBoard(e) {
        var t;
        null!=e&&e.isValid&&null!=(t=this.boardRoot)&&t.isValid&&this.setNodeLayerRecursive(e,this.boardRoot.layer)
    }
    preparePlayerUnitForDrag(e,t) {
        null!=t&&t.isValid&&"player"===e.side&&(this.attacks.cancelUnitAttack(e),C.stopAllByTarget(t),t.setPosition(this.getUnitPosition(e)),this.playerUnits.stopIdle(e.uid,t),this.playerUnits.resetVisualState(e,t))
    }
    playUnitAttack(e,t,n) {
        this.attacks.playUnitAttack(e,null!=t?t:null,n)
    }
    playTangSengIntroRun() {
        this.stopTangSengIntroLoop();
        var e=this.coreView.beginTangSengIntro();
        return this.showPreSpawnRouteArrowHints(),this.playTangSengIntroRunSafely(e)
    }
    playTangSengIntroRunSafely(_a0) {
        var e=a(l().mark((function e(t){
            var n,r;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,null==(n=this.tangSengIntro)||null==n.play?void 0:n.play();
                    case 3:return e.prev=3,this.isBattleBoardAlive()&&(null==(r=this.coreView)||null==r.finishTangSengIntro||r.finishTangSengIntro(t)),e.finish(3);
                    case 6:case"end":return e.stop()
                }
            }),e,this,[[0,,3,6]])
        })));

        return e.apply(this,arguments)
    }
    playEnemySpawnIntroBubble() {
        this.coreView.playEnemySpawnIntroBubble()
    }
    playCallOutBossAnger(e) {
        var t;
        null!=(t=this.node)&&t.isValid&&this.staticLayers.playCallOutBossAnger(e)
    }
    startTangSengIntroLoop() {
        var e=this;
        if(null===this.tangSengIntroLoopSerial){
            var t=this.coreView,n=this.tangSengIntro;
            if(t&&n){
                var r=t.beginTangSengIntro();
                this.tangSengIntroLoopSerial=r,n.startLoop().then((function(t){
                    var n;
                    null!=(n=e.node)&&n.isValid&&(t||e.tangSengIntroLoopSerial!==r||e.stopTangSengIntroLoop())
                }))
            }
        }
    }
    stopTangSengIntroLoop() {
        var e;
        null==(e=this.tangSengIntro)||null==e.stopLoop||e.stopLoop();
        var t,n=this.tangSengIntroLoopSerial;
        (this.tangSengIntroLoopSerial=null,null!==n)&&(null==(t=this.coreView)||null==t.finishTangSengIntro||t.finishTangSengIntro(n))
    }
    finishTangSengIntroLoopToCore() {
        var e=a(l().mark((function e(){
            var t,n,r,i;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(null!==(t=this.tangSengIntroLoopSerial)){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:return this.tangSengIntroLoopSerial=null,e.prev=4,e.next=7,null==(n=this.tangSengIntro)||null==n.finishLoopToCore?void 0:n.finishLoopToCore();
                    case 7:return e.prev=7,null!=(r=this.node)&&r.isValid&&(null==(i=this.coreView)||null==i.finishTangSengIntro||i.finishTangSengIntro(t)),e.finish(7);
                    case 10:case"end":return e.stop()
                }
            }),e,this,[[4,,7,10]])
        })));

        return e.apply(this,arguments)
    }
    showBossStatusBubble(e) {
        this.bossStatusBubbles.show(e),"buff"===e.variant&&"狂暴"===e.text&&this.playBossEnrageShake(e.unitUid),!this.heroControlCountdownEnabled||"debuff"!==e.variant||"沉默"!==e.text&&"虚弱"!==e.text&&"威压"!==e.text||this.playerUnits.showHeroControlCountdown(e.unitUid,e.text,e.durationSeconds,e.targetCells)
    }
    playBossSkillCast(e) {
        if(void 0===e)for(var t,n=s(this.runtimeUnits.entries()); !(t=n()).done;
        ){
            var r=t.value,i=r[0],o=r[1];
            if(this.isBossUnit(o)){
                var a=this.unitNodes.get(i);
                a&&(this.syncBossVisual(o,a),this.huaguoshanBossSpines.playAttack(o,a)||this.bossTextVisuals.playSkillCast(o,a))
            }
        }else{
            var l=this.runtimeUnits.get(e),u=this.unitNodes.get(e);
            l&&u&&this.isBossUnit(l)&&(this.syncBossVisual(l,u),this.huaguoshanBossSpines.playAttack(l,u)||this.bossTextVisuals.playSkillCast(l,u))
        }
    }
    playBossCellCoverBossCast(e,t) {
        var n=this,r=++this.nextBossCellCoverBossCastToken;
        this.bossCellCoverBossCastTokens.set(e,r),this.playBossCellCoverBossCastLoop(e,r),this.startBossSkillEffect(e,r),this.scheduleOnceBattle((function(){
            n.bossCellCoverBossCastTokens.get(e)===r&&n.stopBossCellCoverBossCast(e)
        }),Math.max(0,t))
    }
    stopBossCellCoverBossCast(e) {
        this.bossCellCoverBossCastTokens.delete(e),this.stopBossSkillEffect(e);
        var t=this.runtimeUnits.get(e),n=this.unitNodes.get(e);
        t&&n&&this.isBossUnit(t)&&(this.syncBossVisual(t,n),this.huaguoshanBossSpines.stopLoopingAttack(t,n))
    }
    playBossCellCoverBossCastLoop(e,t) {
        var n=this;
        if(this.bossCellCoverBossCastTokens.get(e)===t){
            var r=this.runtimeUnits.get(e),i=this.unitNodes.get(e);
            r&&i&&this.isBossUnit(r)&&(this.syncBossVisual(r,i),this.huaguoshanBossSpines.playLoopingAttack(r,i)||(this.bossTextVisuals.playSkillCast(r,i),this.scheduleOnceBattle((function(){
                n.playBossCellCoverBossCastLoop(e,t)
            }),.62)))
        }
    }
    startBossSkillEffect(e,t) {
        var n=this;
        if(this.stopBossSkillEffect(e),this.assetPreloader.ensureBossSkillEffectFrames(),0!==this.assets.bossSkillEffectFrames.length){
            var r=this.runtimeUnits.get(e),i=this.unitNodes.get(e);
            if(r&&null!=i&&i.isValid&&this.isBossUnit(r)){
                var s=this.createBossSkillEffectNode(r,i);
                i.addChild(s),s.setSiblingIndex(Math.max(0,this.getNodeChildCount(i)-1)),this.setNodeLayerRecursive(s,i.layer),this.bossSkillEffectNodes.set(e,s),Xe.forEach((function(r,i){
                    var o=s.getChildByName("BossSkillEffectPiece_"+i),a=null==o?void 0:o.getComponent(g);
                    o&&a&&n.playBossSkillEffectFrame(e,s,o,a,r.frameOffset,t)
                }))
            }
        }else this.scheduleOnceBattle((function(){
            n.bossCellCoverBossCastTokens.get(e)===t&&n.startBossSkillEffect(e,t)
        }),.12)
    }
    createBossSkillEffectNode(e,t) {
        var n,r,i,s,o,a=new d("BossSkillEffect"),l=null!=(n=this.assets.bossSkillEffectFrames[0])?n:null,u=Math.max(1,null!=(r=null==l?void 0:l.originalSize.width)?r:1),c=Math.max(1,null!=(i=null==l?void 0:l.originalSize.height)?i:1),h=this.getBossVisualHeight(e,t),m=Math.max(96,1.16*h),y=m*u/c,C=Math.max(y,null!=(s=null==(o=t.getComponent(S))?void 0:o.width)?s:y),B=Math.max(C,1.8*y);
        this.ensureTransform(a,B+y,h+m),a.setPosition(new f(0,.5*Math.max(0,h),0));
        for(var v=0; v<Xe.length;
        v+=1){
            var k=Xe[v],U=new d("BossSkillEffectPiece_"+v),w=y*k.scale,P=m*k.scale;
            this.ensureTransform(U,w,P),U.setPosition(new f(B*k.xRatio,m*(k.yRatio-.5),0)),U.addComponent(p).opacity=235;
            var b=U.addComponent(g);
            b.spriteFrame=l,b.sizeMode=g.SizeMode.CUSTOM,a.addChild(U)
        }return a
    }
    playBossSkillEffectFrame(e,t,n,r,i,s) {
        var o=this;
        if(t.isValid&&n.isValid&&this.bossCellCoverBossCastTokens.get(e)===s&&this.bossSkillEffectNodes.get(e)===t&&0!==this.assets.bossSkillEffectFrames.length){
            var a=this.assets.bossSkillEffectFrames;
            r.spriteFrame=a[i%a.length],this.scheduleOnceBattle((function(){
                return o.playBossSkillEffectFrame(e,t,n,r,i+1,s)
            }),.08)
        }
    }
    stopBossSkillEffect(e) {
        var t=this.bossSkillEffectNodes.get(e);
        this.bossSkillEffectNodes.delete(e),null!=t&&t.isValid&&(de.stopTweensRecursive(t),t.removeFromParent(),t.destroy())
    }
    playBossCellCoverCast(e,t) {
        var n=this;
        if(this.boardRoot&&this.layout&&this.map&&this.isBattleBoardAlive()){
            var r=U.key(e);
            if(this.stopBossCellCoverCast(e),this.bossCellCoverActiveKeys.add(r),this.assetPreloader.ensureBossCellCoverSmokeFrames(),0!==this.assets.bossCellCoverSmokeFrames.length){
                var i=this.boardRoot.getChildByName("Cell_"+e.x+"_"+e.y);
                if(null!=i&&i.isValid){
                    var s=new d("BossCellCoverSmoke"),o=1.45*Math.max(this.layout.cellWidth,this.layout.cellHeight);
                    this.ensureTransform(s,o,o);
                    var a=new d("BossCellCoverSmokeSprite");
                    this.ensureTransform(a,o,o),a.addComponent(p).opacity=230;
                    var l=a.addComponent(g);
                    s.addChild(a),i.addChild(s),s.setPosition(f.ZERO),s.setScale(new f(.18,.18,1)),s.setSiblingIndex(Math.max(0,this.getNodeChildCount(i)-1)),this.setNodeLayerRecursive(s,i.layer);
                    var u=++this.nextBossCellCoverSmokeToken;
                    this.bossCellCoverSmokeNodes.set(r,s),this.bossCellCoverSmokeTokens.set(s,u),this.playBossCellCoverSmokeFrame(r,s,l,0,u),this.playBossCellCoverSmokeAppear(s),this.playBossCellCoverCastName(e,t,r,u),this.scheduleOnceBattle((function(){
                        n.bossCellCoverSmokeNodes.get(r)===s&&n.bossCellCoverSmokeTokens.get(s)===u&&n.stopBossCellCoverCast(e)
                    }),Math.max(0,t))
                }
            }else this.scheduleOnceBattle((function(){
                n.bossCellCoverActiveKeys.has(r)&&n.playBossCellCoverCast(e,t)
            }),.12)
        }
    }
    playBossCellCoverSmokeAppear(e) {
        C.stopAllByTarget(e),m(e).to(.16,{
            scale:new f(1.22,1.22,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:new f(.94,1.08,1)
        },{
            easing:"quadInOut"
        }).to(.08,{
            scale:f.ONE
        },{
            easing:"quadOut"
        }).repeatForever(m().to(.42,{
            scale:new f(1.5,1.5,1)
        },{
            easing:"sineInOut"
        }).to(.34,{
            scale:new f(.92,1.08,1)
        },{
            easing:"sineInOut"
        }).to(.34,{
            scale:f.ONE
        },{
            easing:"sineInOut"
        })).start()
    }
    playBossCellCoverCastName(e,t,n,r) {
        var i=this,s=this.effectsLayerController.getCombatEffectsLayer();
        if(null!=s&&s.isValid&&this.layout&&this.map){
            this.stopBossCellCoverCastName(n);
            var o=this.createBossCellCoverCastNameNode(t);
            o.setPosition(this.getCellPosition(e)),s.addChild(o),o.setSiblingIndex(Math.max(0,this.getNodeChildCount(s)-1)),this.setNodeLayerRecursive(o,s.layer),this.bossCellCoverCastNameNodes.set(n,o),this.scheduleOnceBattle((function(){
                var e=i.bossCellCoverSmokeNodes.get(n);
                i.bossCellCoverCastNameNodes.get(n)===o&&e&&i.bossCellCoverSmokeTokens.get(e)===r&&i.stopBossCellCoverCastName(n)
            }),Math.max(0,t))
        }
    }
    createBossCellCoverCastNameNode(e) {
        var t=new d("BossCellCoverCastName");
        this.ensureTransform(t,184,58),t.setPosition(new f(0,0,0)),t.setScale(new f(.54,.54,1)),t.addComponent(p).opacity=255;
        var n=this.createBossCellCoverCastNameLabelNode(ze);
        return n.addComponent(p).opacity=170,t.addChild(n),t.addChild(this.createBossCellCoverCastNameLabelNode(qe)),this.playBossCellCoverCastNameTimeline(t,e),t
    }
    createBossCellCoverCastNameLabelNode(e) {
        var t=new d(e);
        this.ensureTransform(t,184,58);
        var n=t.addComponent(y);
        return n.string="地脉封印",n.fontSize=34,n.lineHeight=38,n.horizontalAlign=y.HorizontalAlign.CENTER,n.verticalAlign=y.VerticalAlign.CENTER,n.color=Ye,n.enableWrapText=!1,n.overflow=y.Overflow.SHRINK,n.enableOutline=!0,n.outlineColor=je,n.outlineWidth=3,t
    }
    playBossCellCoverCastNameTimeline(e,t) {
        var n,r=e.getComponent(p),i=this.getChild(e,ze),s=null!=(n=null==i?void 0:i.getComponent(p))?n:null,o=this.getChild(e,qe),a=Math.max(.4,t),l=Math.max(0,a-Je);
        m(e).to(.18,{
            scale:new f(1.28,1.28,1)
        },{
            easing:"backOut"
        }).to(.1,{
            scale:new f(.94,.94,1)
        },{
            easing:"quadInOut"
        }).to(.08,{
            scale:f.ONE
        },{
            easing:"quadOut"
        }).delay(l).to(.16,{
            scale:new f(1.18,1.18,1)
        },{
            easing:"quadOut"
        }).start(),o&&(o.setScale(f.ONE),m(o).delay(Je).repeatForever(m().to(.3,{
            scale:new f(1.16,1.16,1)
        },{
            easing:"sineInOut"
        }).to(.26,{
            scale:new f(.94,.94,1)
        },{
            easing:"sineInOut"
        }).to(.26,{
            scale:f.ONE
        },{
            easing:"sineInOut"
        })).start()),i&&s&&(i.setScale(new f(.86,.86,1)),m(i).to(.46,{
            scale:new f(1.38,1.38,1)
        },{
            easing:"quadOut"
        }).start(),m(s).to(.46,{
            opacity:0
        }).start()),r&&m(r).delay(Je+l).to(.16,{
            opacity:0
        }).start()
    }
    stopBossCellCoverCast(e) {
        var t=U.key(e);
        this.bossCellCoverActiveKeys.delete(t),this.stopBossCellCoverCastName(t);
        var n=this.bossCellCoverSmokeNodes.get(t);
        this.bossCellCoverSmokeNodes.delete(t),null!=n&&n.isValid&&(de.stopTweensRecursive(n),n.removeFromParent(),n.destroy())
    }
    stopBossCellCoverCastName(e) {
        var t=this.bossCellCoverCastNameNodes.get(e);
        this.bossCellCoverCastNameNodes.delete(e),null!=t&&t.isValid&&(de.stopTweensRecursive(t),t.removeFromParent(),t.destroy())
    }
    playBossDefeatBreakEffect(e) {
        var t=this;
        if(this.bossDefeatBreakEffectPromise)return this.bossDefeatBreakEffectPromise;
        for(var n,r=e?this.collectBossDefeatBreakTargetsForUnit(e):this.collectBossDefeatBreakTargets(),i=!1,o=s(r); !(n=o()).done;
        ){
            var a=n.value,l=a.unit,u=a.node;
            this.huaguoshanBossSpines.isSpineBoss(l)||(i=this.bossTextVisuals.playDefeatBreak(l,u)||i)
        }if(!i)return Promise.resolve();
        var c=this.waitUnscaledSeconds(1.2).then((function(){
            t.bossDefeatBreakEffectPromise===c&&(t.bossDefeatBreakEffectPromise=null)
        }));
        return this.bossDefeatBreakEffectPromise=c,c
    }
    collectBossDefeatBreakTargets() {
        for(var e,t=[],n=s(this.runtimeUnits.entries()); !(e=n()).done;
        ){
            var r=e.value,i=r[0],o=r[1];
            if(this.isBossUnit(o)){
                var a=this.unitNodes.get(i);
                null!=a&&a.isValid&&t.push({
                    unit:o,node:a
                })
            }
        }var l=t.filter((function(e){
            return!0===e.unit.spawnedFromFinalWave
        }));
        return l.length>0?l:t
    }
    collectBossDefeatBreakTargetsForUnit(e) {
        if(!this.isBossUnit(e))return[];
        var t=this.unitNodes.get(e.uid);
        return null!=t&&t.isValid?[{
            unit:e,node:t
        }]:[]
    }
    playBossEnrageShake(e) {
        var t=this.runtimeUnits.get(e),n=this.unitNodes.get(e);
        t&&n&&this.isBossUnit(t)&&(this.syncBossVisual(t,n),this.huaguoshanBossSpines.playEnrageShake(t,n)||this.bossTextVisuals.playEnrageShake(t,n))
    }
    getBossStatusBubbleY(e) {
        return this.getBossHpBarCenterY(e)+I+_/2+L+D/2
    }
    revealCoreHearts() {
        this.coreView.revealHearts()
    }
    getRuntimeVisualMetrics() {
        var e=this.effectsLayerController.getCombatEffectsLayer(),t=this.effectsLayerController.getLayer();
        return{
            boardNodeCount:this.countNodesRecursive(this.boardRoot),unitNodeCount:this.unitNodes.size,combatEffectNodeCount:this.countNodesRecursive(e),statusEffectNodeCount:t===e?0:this.countNodesRecursive(t),transientPool:this.transientNodePool.getStats(),monsterPool:this.monsterNodePool.getStats(),weaponSkillPools:this.weaponSkills.getRuntimeVisualMetrics(),skillVisualBudget:this.skillVisualBudget.getSnapshot()
        }
    }
    getBajieMonsterRouteGridPath() {
        for(var e,t,n,r=s(this.runtimeUnits.values()); !(n=r()).done;
        ){
            var i=n.value;
            if("monster"===i.side&&"player"===i.targetCoreSide&&i.path&&!(i.path.length<2))return i.path.map((function(e){
                return{
                    x:e.x,y:e.y
                }
            }))
        }return null!=(e=null==(t=this.map)||null==(t=t.guaranteedRoute)?void 0:t.map((function(e){
            return{
                x:e.x,y:e.y
            }
        })))?e:[]
    }
    showFloatingDamage(e,t,n) {
        void 0===n&&(n=!1),this.effects.showFloatingDamage(e,t,n)
    }
    showPantaoReward(e,t) {
        this.effects.showPantaoReward(e,t)
    }
    playEnemyHitReaction(e) {
        this.effects.playEnemyHitReaction(e)
    }
    playEnemyHitBlood(e,t) {
        this.effects.playEnemyHitBlood(e,t)
    }
    playImpactHitEffect(e) {
        this.effects.playImpactHitEffect(e)
    }
    playHammerHitEffect(e) {
        this.effects.playHammerHitEffect(e)
    }
    playSpearHitEffect(e) {
        this.effects.playSpearHitEffect(e)
    }
    playCriticalHitEffect(e) {
        this.effects.playCriticalHitEffect(e)
    }
    playThunderStrikeEffect(e) {
        this.effects.playThunderStrikeEffect(e)
    }
    preloadThunderStrikeEffect() {
        this.assets.ensureThunderStrikeEffectFrames((function(){

        }))
    }
    playZhaohunBannerEffect(e) {
        this.effects.playZhaohunBannerEffect(e)
    }
    preloadZhaohunBannerEffect() {
        this.assets.ensureZhaohunBannerEffectFrames((function(){

        }))
    }
    playBowHitEffect(e) {
        this.effects.playBowHitEffect(e)
    }
    playEnemyDeathSmoke(e) {
        this.effects.playEnemyDeathSmoke(e)
    }
    playBossDeathSmoke(e) {
        this.effects.playBossDeathSmoke(e)
    }
    playHuaguoshanEnemyDeathBlack(e) {
        this.effects.playHuaguoshanEnemyDeathBlack(e)
    }
    showStunText(e) {
        this.effects.showStunText(e)
    }
    showBattleItemText(e,t) {
        this.effects.showStatusText(e,t)
    }
    playWeaponSkillProjectiles(e) {
        var t=this,n=Date.now()/1e3,r=Math.max(n,this.weaponSkillVisualCursorSeconds),i=Math.min(r,n+.45),s=Math.max(0,i-n);
        this.weaponSkillVisualCursorSeconds=i+.05,s<=.001?this.weaponSkills.play(e):this.scheduleOnceBattle((function(){
            var n;
            null!=(n=t.node)&&n.isValid&&t.weaponSkills.play(e)
        }),s)
    }
    getWeaponSkillProjectileSpriteFrame(e,t) {
        var n,r;
        return"hero_niuma"===e?t&&"nm_05"!==t?this.assets.getHeroBattleWeaponSpriteFrame(e,t):null!=(n=this.assets.niumaKeyboardProjectileFrames[0])?n:this.assets.getHeroBattleWeaponSpriteFrame(e,t):"hero_wangpo"===e?t?this.assets.getHeroBattleWeaponSpriteFrame(e,t):null!=(r=this.assets.wangpoWatermelonProjectileFrames[0])?r:null:this.assets.getHeroDefaultWeaponSpriteFrame(e)
    }
    ensureWeaponSkillProjectileSpriteFrame(e,t,n) {
        return"hero_niuma"===e?t&&"nm_05"!==t?void this.assets.ensureHeroBattleWeaponSpriteFrame(n,e,t):void this.assets.ensureNiumaKeyboardProjectileFrames(n):"hero_wangpo"===e?t?void this.assets.ensureHeroBattleWeaponSpriteFrame(n,e,t):void this.assets.ensureWangpoWatermelonProjectileFrames(n):void this.assets.ensureHeroDefaultWeaponSpriteFrame(n,e)
    }
    playWeaponDropFlight(e,t) {
        var n,r,i,s=this;
        if(!this.boardRoot||!this.layout||!this.map)return!1;
        var o=this.effectsLayerController.getCombatEffectsLayer();
        if(null==o||!o.isValid)return!1;
        var a=null!=(n=this.assets.getHeroBattleWeaponSpriteFrame(e.targetHeroUnitId,e.equippedWeaponId))?n:this.assets.getHeroBattleWeaponSpriteFrame(void 0,e.equippedWeaponId);
        if(!a)return this.assets.ensureHeroBattleWeaponSpriteFrame((function(){
            var n;
            null!=(n=s.node)&&n.isValid&&s.playWeaponDropFlight(e,t)||t()
        }),e.targetHeroUnitId,e.equippedWeaponId),!0;
        var l=this.getBoardPosition(e.sourcePosition),u=this.getHeroComposeDropTargetPosition(e.targetCells);
        if(!u)return!1;
        var c=new d("WeaponDropFly_"+e.equippedWeaponId);
        this.ensureTransform(c,58,58),c.setPosition(new f(l.x,l.y+34,0)),c.setScale(new f(.68,.68,1));
        var h=null!=(r=c.getComponent(g))?r:c.addComponent(g);
        h.spriteFrame=a,h.sizeMode=g.SizeMode.CUSTOM;
        var y=null!=(i=c.getComponent(p))?i:c.addComponent(p);
        y.opacity=255,o.addChild(c),this.setNodeLayerRecursive(c,o.layer),c.setSiblingIndex(Math.max(0,this.getNodeChildCount(o)-1));
        var C=new f(u.x,u.y+34*.35,0);
        return m(c).to(this.getBattleVisualDelay(.46),{
            position:C,scale:new f(.94,.94,1)
        },{
            easing:"quadInOut"
        }).call((function(){
            s.playWeaponDropArrivePulse(e.targetCells),t()
        })).to(this.getBattleVisualDelay(.12),{
            scale:new f(1.18,1.18,1)
        },{
            easing:"quadOut"
        }).call((function(){
            c.isValid&&c.destroy()
        })).start(),m(y).delay(this.getBattleVisualDelay(.46)).to(this.getBattleVisualDelay(.12),{
            opacity:0
        },{
            easing:"quadOut"
        }).start(),!0
    }
    playHeroHammerShockwave(e) {
        this.hammerShockwave.play(e)
    }
    playFactionSynergy(e) {
        this.factionSynergies.play(e)
    }
    playSkillEffectOnUnit(e,t) {
        this.skillEffects.playOnUnit(e,t)
    }
    syncUnitStatusEffects(e) {
        this.skillEffects.syncUnitStatusEffects(e)
    }
    shouldSyncUnitStatusEffects(e) {
        var t=this.runtimeUnits.get(e.uid);
        return this.hasSynchronizedStatusEffect(e)||this.hasSynchronizedStatusEffect(t)
    }
    hasSynchronizedStatusEffect(e) {
        var t,n;
        return(null!=(t=null==e?void 0:e.stunTimer)?t:0)>0||(null!=(n=null==e?void 0:e.burnTimer)?n:0)>0
    }
    clearGrassAtWorldPosition(e) {
        return this.grass.clearAtWorldPosition(e)
    }
    getClearableGrassCellAtWorldPosition(e) {
        return this.grass.getClearableCellAtWorldPosition(e)
    }
    getCoveredPlayerCellAtWorldPosition(e) {
        var t=this.grass.getBoardCellAtWorldPosition(e);
        return t&&this.isPlayerSideCell(t)&&this.runtimeBlockedCells.has(U.key(t))?t:null
    }
    playGrassHorizontalErase(e,t) {
        return this.grass.playHorizontalErase(e,t)
    }
    clearGrassAtCell(e) {
        return this.grass.clearAtCell(e)
    }
    getClearableGrassCells() {
        return this.grass.getClearableCells()
    }
    getBuildableCellAtWorldPosition(e) {
        return this.grass.getBuildableCellAtWorldPosition(e)
    }
    getBoardCellAtWorldPosition(e) {
        return this.grass.getBoardCellAtWorldPosition(e)
    }
    getBoardCellWorldPosition(e) {
        var t,n=null==(t=this.boardRoot)?void 0:t.getComponent(S);
        return n&&this.layout&&this.map?n.convertToWorldSpaceAR(this.getCellPosition(e)):null
    }
    getHyakkiYagyoWarningAnchorPosition(e) {
        var t,n=null==(t=this.boardRoot)?void 0:t.getComponent(S),r=e.getComponent(S);
        if(!n||!r)return null;
        var i=n.convertToWorldSpaceAR(f.ZERO);
        return r.convertToNodeSpaceAR(i)
    }
    showPlacementGuideAtWorldPosition(e) {
        var t=this.getBuildableCellAtWorldPosition(e);
        return t&&this.boardRoot&&this.layout?(this.showPlacementGuideAtCell(t),t):(this.hidePlacementGuide(),null)
    }
    showPlacementGuideAtCell(e) {
        this.guides.showPlacementAtCell(e)
    }
    showPlacementGuidesAtCells(e) {
        this.guides.showPlacementAtCells(e)
    }
    showAttackRangeAtCell(e,t,n) {
        void 0===n&&(n=0),this.boardRoot&&this.layout&&this.showAttackRangeAtLocalPosition(this.getCellPosition(e),t,n)
    }
    showAttackRangeAtWorldPosition(e,t,n) {
        var r;
        if(void 0===n&&(n=0),this.boardRoot&&this.layout){
            var i=null==(r=this.boardRoot.getComponent(S))?void 0:r.convertToNodeSpaceAR(e);
            i&&this.showAttackRangeAtLocalPosition(i,t,n)
        }
    }
    hideAttackRangeGuide() {
        this.guides.hideAttackRange()
    }
    showRangeBuffGuide(e,t) {
        var n=this;
        this.boardRoot&&this.layout&&this.guides.showRangeBuffAtLocalPositions(e.filter((function(e){
            return"player"===e.side
        })).map((function(e){
            return{
                position:n.getUnitPosition(e),baseRange:e.range,bonusRange:t
            }
        })))
    }
    hideRangeBuffGuide() {
        this.guides.hideRangeBuff()
    }
    showAttackRangeAtLocalPosition(e,t,n) {
        void 0===n&&(n=0),this.guides.showAttackRangeAtLocalPosition(e,t,n)
    }
    hidePlacementGuide() {
        this.guides.hidePlacement()
    }
    requestBoardRender() {
        this.isDisposing||this.hasDisposedRuntime||(this.boardRenderRequested=!0,this.boardRenderScheduled||(this.boardRenderScheduled=!0,this.scheduleOnce(this.flushRequestedBoardRender,0)))
    }
    renderBoard() {
        if(this.boardRenderRequested=!1,this.boardRoot&&this.layout&&this.map){
            this.stopAllBossCellCoverCasts();
            var e=Array.from(this.runtimeUnits.values());
            this.releaseRenderedUnitNodesForBoardRebuild();
            var t=this.tangSengIntro.detachForBoardRebuild();
            try{
                if(this.destroyBoardChildren(),this.effectsLayerController.reset(),this.spawnArrowHints.reset(),this.ensureTransform(this.boardRoot,this.getBoardVisualWidth(),this.getBoardVisualHeight()),!this.assetPreloader.areBoardTileSpriteFramesReady())return;
                this.guides.reset(),this.tileLayers.renderGroundDecorationLayer(this.groundDecorationSeed),this.tileLayers.renderCells(),this.renderEnemyExitLayer(),this.renderHuaguoshanDrumLayer(),this.unitsLayer=this.createUnitsLayer(),this.boardRoot.addChild(this.unitsLayer),this.effectsLayerController.createAndAttach(),this.placeEnemyExitLayerBelowUnits(),this.effectsLayerController.bringToTop();
                for(var n=0,r=e; n<r.length;
                n++){
                    var i=r[n];
                    this.upsertUnitNode(i,!1),this.hasSynchronizedStatusEffect(i)&&this.syncUnitStatusEffects(i)
                }this.normalizeUnitDepthOrder(),this.coreView.renderTangSengLayer(),this.coreView.renderAllHearts(),this.effectsLayerController.normalizeBoardLayers(),this.setNodeLayerRecursive(this.boardRoot,this.boardRoot.layer)
            }finally{
                this.tangSengIntro.restoreAfterBoardRebuild(t)
            }
        }
    }
    releaseRenderedUnitNodesForBoardRebuild() {
        for(var e,t=s(this.unitNodes.entries()); !(e=t()).done;
        ){
            var n=e.value,r=n[0],i=n[1];
            this.skillEffects.stopUnitEffects(r),this.stopEnemySpriteAnimation(r),this.playerUnits.stopIdle(r,i),this.releaseEnemyHpBar(i),this.releaseUnitNode(r,i),this.levelBadges.destroy(r)
        }this.unitNodes.clear()
    }
    destroyBoardChildren() {
        de.destroyChildren(this.boardRoot)
    }
    playBossCellCoverSmokeFrame(e,t,n,r,i) {
        var s=this;
        if(t.isValid&&this.bossCellCoverActiveKeys.has(e)&&this.bossCellCoverSmokeNodes.get(e)===t&&this.bossCellCoverSmokeTokens.get(t)===i&&0!==this.assets.bossCellCoverSmokeFrames.length){
            var o=this.assets.bossCellCoverSmokeFrames;
            n.spriteFrame=o[r%o.length],this.scheduleOnceBattle((function(){
                return s.playBossCellCoverSmokeFrame(e,t,n,r+1,i)
            }),.07)
        }
    }
    stopAllBossCellCoverCasts() {
        for(var e=0,t=Array.from(this.bossCellCoverBossCastTokens.keys()); e<t.length;
        e++){
            var n=t[e];
            this.stopBossCellCoverBossCast(n)
        }for(var r=0,i=Array.from(this.bossSkillEffectNodes.keys()); r<i.length;
        r++){
            var s=i[r];
            this.stopBossSkillEffect(s)
        }var o=Array.from(this.bossCellCoverSmokeNodes.values()),a=Array.from(this.bossCellCoverCastNameNodes.values());
        this.bossCellCoverActiveKeys.clear(),this.bossCellCoverSmokeNodes.clear(),this.bossCellCoverCastNameNodes.clear();
        for(var l=0,u=o; l<u.length;
        l++){
            var c=u[l];
            null!=c&&c.isValid&&(de.stopTweensRecursive(c),c.removeFromParent(),c.destroy())
        }for(var h=0,d=a; h<d.length;
        h++){
            var f=d[h];
            null!=f&&f.isValid&&(de.stopTweensRecursive(f),f.removeFromParent(),f.destroy())
        }
    }
    playEnemySpawnArrowHintAtCell(e) {
        this.spawnArrowHints.playSpawnArrowHintForCell(e)
    }
    playHyakkiYagyoWarning(e) {
        this.hyakkiYagyoWarning.play(e)
    }
    clearHyakkiYagyoWarning() {
        this.hyakkiYagyoWarning.clear()
    }
    showPreSpawnRouteArrowHints() {
        this.spawnArrowHints.showPreSpawnRouteArrowHints()
    }
    hidePreSpawnRouteArrowHints() {
        this.spawnArrowHints.hidePreSpawnRouteArrowHints()
    }
    createTileSpriteNode(e,t) {
        return this.tileLayers.createTileSpriteNode(e,t)
    }
    playCellChangePulse(e) {
        this.cellChangePulse.play(e)
    }
    getOverlayTileSpriteFrame(e,t) {
        return"starting_empty"===t?this.getEmptyTileSpriteFrame(e):"enemy_area"===t||"blocked"===t||"player_area"===t?this.assets.grassTileSpriteFrame:null
    }
    getEmptyTileSpriteFrame(e) {
        return this.assets.emptyTileSpriteFrame
    }
    getCellPosition(e) {
        return this.getBoardPosition(e)
    }
    getBoardPosition(e,t) {
        return b.getBoardPosition(this.layout,this.map,e,t)
    }
    getHeroComposeDropTargetPosition(e) {
        var t=this;
        if(0===e.length)return null;
        var n=e.map((function(e){
            return t.getBoardPosition(e)
        })).reduce((function(e,t){
            return e.x+=t.x,e.y+=t.y,e.z+=t.z,e
        }),new f(0,0,0));
        return new f(n.x/e.length,n.y/e.length,n.z/e.length)
    }
    playWeaponDropArrivePulse(e) {
        for(var t,n=s(e); !(t=n()).done;
        ){
            var r=t.value;
            this.cellChangePulse.play(r)
        }
    }
    getCellFromLocalPosition(e) {
        return this.layout&&this.map?b.getCellFromLocalPosition(this.layout,this.map,e):null
    }
    getPlayerUnitCells() {
        for(var e,t=[],n=s(this.runtimeUnits.values()); !(e=n()).done;
        ){
            var r,i=e.value;
            if(!("player"!==i.side||i.hp<=0)){
                var o=null!=(r=i.position)?r:i.cell;
                t.push({
                    x:o.x,y:o.y
                })
            }
        }return t
    }
    getUnitBadgeCells(e) {
        var t,n=this.heroComposeCellsByUid.get(e.uid);
        if(null!=n&&n.length)return n.map((function(e){
            return o({

            },e)
        }));
        var r=null!=(t=e.position)?t:e.cell;
        return[{
            x:r.x,y:r.y
        }]
    }
    getBoardHeight() {
        return this.layout&&this.map?b.getBoardHeight(this.layout,this.map):0
    }
    getBoardVisualWidth() {
        return b.getBoardVisualWidth(this.layout,0)
    }
    getBoardVisualHeight() {
        return b.getBoardVisualHeight(this.layout,this.map,0)
    }
    getBoardGridLineRects() {
        return b.getBoardGridLineRects(this.layout,this.map,4)
    }
    renderEnemyExitLayer() {
        this.staticLayers.renderEnemyExitLayer(),this.placeEnemyExitLayerBelowUnits()
    }
    renderHuaguoshanDrumLayer() {
        this.staticLayers.renderHuaguoshanDrumLayer()
    }
    renderGroundDecorationLayer() {
        var e;
        null!=(e=this.boardRoot)&&e.isValid&&this.layout&&this.map&&(this.tileLayers.renderGroundDecorationLayer(this.groundDecorationSeed),this.effectsLayerController.normalizeBoardLayers())
    }
    placeEnemyExitLayerBelowUnits() {
        var e,t=null==(e=this.boardRoot)?void 0:e.getChildByName(X);
        null!=t&&t.isValid&&this.placeBoardNodeBelowUnits(t)
    }
    bringDividerToTop() {
        this.staticLayers.bringDividerToTop()
    }
    createUnitsLayer() {
        var e,t=new d("UnitsLayer");
        return null!=(e=this.boardRoot)&&e.isValid&&(t.layer=this.boardRoot.layer),this.ensureTransform(t,this.layout.computedBoardWidth,this.getBoardHeight()),t.setPosition(new f(0,0,0)),t
    }
    placeBoardGuideBelowUnits(e) {
        this.effectsLayerController.placeInGuideLayer(e)
    }
    placeBoardNodeBelowUnits(e) {
        var t,n;
        if(null!=(t=this.boardRoot)&&t.isValid&&e.isValid){
            if(this.setNodeLayerRecursive(e,this.boardRoot.layer),null==(n=this.unitsLayer)||!n.isValid||e.parent!==this.boardRoot||this.unitsLayer.parent!==this.boardRoot)return e.setSiblingIndex(Math.max(0,this.getNodeChildCount(this.boardRoot)-1)),void this.effectsLayerController.normalizeBoardLayers();
            var r=e.getSiblingIndex(),i=this.unitsLayer.getSiblingIndex(),s=r<i?i-1:i;
            e.setSiblingIndex(Math.max(0,s)),this.effectsLayerController.normalizeBoardLayers()
        }
    }
    upsertUnitNode(e,t,n) {
        var r,i,s,o,a,l=null!=(r=this.unitsLayer)?r:this.createUnitsLayer();
        this.unitsLayer||(this.unitsLayer=l,this.boardRoot.addChild(l),this.effectsLayerController.createAndAttach(),this.bringDividerToTop());
        var u=this.unitNodes.get(e.uid);
        u&&!u.isValid&&(this.unitNodes.delete(e.uid),u=void 0);
        var c=null!=(i=this.runtimeUnits.get(e.uid))?i:null,h="player"===e.side&&!!c&&we(c,e),d="player"===e.side&&(!c&&t||h),f="monster"===e.side&&(!c||c.hp!==e.hp||c.maxHp!==e.maxHp||(null!=(s=c.shieldHp)?s:0)!==(null!=(o=e.shieldHp)?o:0)),g=this.getUnitPosition(e,u&&!n?this.unitPositionScratch:void 0);
        if(this.storeRuntimeUnitSnapshot(e,c),!u)return u=this.createUnitNode(e),this.syncNodeLayerToBoard(u),u.setPosition(g),l.addChild(u),this.unitNodes.set(e.uid,u),"monster"===e.side?(this.hidePreSpawnRouteArrowHints(),this.enemySpawn.playSpawnFadeIn(u,e),this.enemySpawn.syncJumpOpacity(u,e),this.enemySpawn.syncJumpShadow(u,e),this.syncHyakkiGhostHopVisual(e,u,c),this.startEnemySpriteAnimation(e,u),this.syncBossSpriteFacing(e,u,c),this.isBossUnit(e)||"emerge"===e.monsterSpawnStyle||this.staticLayers.playEnemyExitPulse(e.cell)):t&&P.startPlayerUnitDropBounce(u),void("monster"!==e.side&&(this.levelBadges.upsert(e),this.ensurePlayerUnitVisualSpriteFrame(e),this.playerUnits.syncActiveVisuals(e,u),this.schedulePendingHeroCharActivationFlush(),d&&this.playCellChangePulse(e.cell)));
        if(u.parent!==l&&u.setParent(l,!0),h&&(this.attacks.cancelUnitAttack(e),this.playerUnits.resetVisualState(e,u)),u.layer!==this.boardRoot.layer&&this.syncNodeLayerToBoard(u),this.syncUnitNodePosition(u,e,g,n),"monster"!==e.side||(null!=(a=e.spawnJumpTimer)?a:0)<=0&&"emerge"!==e.monsterSpawnStyle){
            var p=u.scale;
            (Math.abs(p.x-1)>1e-4||Math.abs(p.y-1)>1e-4||Math.abs(p.z-1)>1e-4)&&u.setScale(1,1,1)
        }this.enemySpawn.syncJumpOpacity(u,e),this.enemySpawn.syncJumpShadow(u,e),"monster"===e.side?(this.syncHyakkiGhostHopVisual(e,u,c),this.syncBossVisual(e,u,c),this.syncBossSpriteFacing(e,u,c)):d&&this.playCellChangePulse(e.cell),f&&this.updateEnemyHpBar(u,e),"player"===e.side&&(this.levelBadges.upsert(e),this.ensurePlayerUnitVisualSpriteFrame(e),this.playerUnits.syncActiveVisuals(e,u),this.playerUnits.bindDrag(u,e),this.schedulePendingHeroCharActivationFlush())
    }
    ensurePlayerUnitVisualSpriteFrame(e) {
        if("player"===e.side){
            var t=this.playerUnits.getSpriteKey(e);
            this.assets.playerUnitSpriteFrames.has(t)||this.assetPreloader.ensurePlayerUnitSpriteFrame(t)
        }
    }
    storeRuntimeUnitSnapshot(e,t) {
        var n=this.runtimeUnitSnapshotBackBuffers.get(e.uid),r=n&&n!==t?Pe(n,e):be(e);
        t&&t!==r?this.runtimeUnitSnapshotBackBuffers.set(e.uid,t):this.runtimeUnitSnapshotBackBuffers.delete(e.uid),this.runtimeUnits.set(e.uid,r)
    }
    schedulePendingHeroCharActivationFlush() {
        var e=this;
        0===this.pendingHeroCharActivationUids.size||this.heroCharActivationFlushScheduled||(this.heroCharActivationFlushScheduled=!0,this.scheduleOnceBattle((function(){
            e.heroCharActivationFlushScheduled=!1,e.playPendingHeroCharActivations()
        }),.05))
    }
    playPendingHeroCharActivations() {
        for(var e=0,t=Array.from(this.pendingHeroCharActivationUids); e<t.length;
        e++){
            var n=t[e];
            if(this.composedHeroCharUids.has(n)){
                var r=this.runtimeUnits.get(n),i=this.unitNodes.get(n);
                r&&"player"===r.side&&"hero_char"===r.unitClass?null!=i&&i.isValid&&this.playerUnits.playHeroCharActivation(n)&&this.pendingHeroCharActivationUids.delete(n):this.pendingHeroCharActivationUids.delete(n)
            }else this.pendingHeroCharActivationUids.delete(n)
        }
    }
    syncUnitNodePosition(e,t,n,r) {
        var i=this;
        if("monster"!==t.side)return"swap_jump"===r?void this.playPlayerUnitSwapJump(e,t,n):void e.setPosition(n);
        if("knockback"===r||"emergency_knockback_hit"===r)if(C.stopAllByTarget(e),e.setScale(1,1,1),this.monsterKnockbackVisualUids.add(t.uid),"emergency_knockback_hit"!==r)m(e).to(this.getBattleVisualDelay(.12),{
            position:n
        },{
            easing:"quadOut"
        }).call((function(){
            i.monsterKnockbackVisualUids.delete(t.uid);
            var n=i.runtimeUnits.get(t.uid);
            n&&e.isValid&&e.setPosition(i.getUnitPosition(n))
        })).start();
        else{
            var s=this.createEmergencyKnockbackUnitPushMotion(t);
            s?this.playEmergencyKnockbackUnitPushMotion(s):this.finishEmergencyKnockbackUnitPushByUnit(t)
        }else this.monsterKnockbackVisualUids.has(t.uid)||e.setPosition(n)
    }
    playPlayerUnitSwapJump(e,t,n) {
        var r=this;
        C.stopAllByTarget(e);
        var i=e.position.clone(),s=new f(.5*(i.x+n.x),Math.max(i.y,n.y)+34,i.z);
        m(e).to(this.getBattleVisualDelay(.081),{
            position:s
        },{
            easing:"quadOut"
        }).to(this.getBattleVisualDelay(.099),{
            position:n
        },{
            easing:"quadIn"
        }).call((function(){
            var n=r.runtimeUnits.get(t.uid);
            n&&e.isValid&&e.setPosition(r.getUnitPosition(n))
        })).start()
    }
    createEmergencyKnockbackUnitPushMotion(e) {
        var t=this,n=this.unitNodes.get(e.uid);
        if(null==n||!n.isValid||!e.path||e.path.length<2)return null;
        for(var r=e.path.map((function(n){
            return t.getUnitPositionAtGridPosition(e,n)
        })),i=this.findNearestEmergencyKnockbackRouteIndex(r,n.position),s=[n.position.clone()],o=Math.min(i-1,r.length-1); o>=0;
        o-=1)s.push(r[o].clone());
        var a=this.dedupeEmergencyKnockbackPositions(s);
        return a.length<2?null:{
            node:n,unit:e,positions:a,startDelaySeconds:0
        }
    }
    playEmergencyKnockbackUnitPushMotion(e) {
        var t=this,n=.35*oe,r=oe-n,i=e.node;
        this.monsterKnockbackVisualUids.add(e.unit.uid),C.stopAllByTarget(i);
        for(var s=m(i).delay(this.getBattleVisualDelay(e.startDelaySeconds)),o=1; o<e.positions.length;
        o+=1){
            var a=e.positions[o-1],l=e.positions[o],u=o<e.positions.length-1;
            s=s.to(this.getBattleVisualDelay(n),{
                position:this.getEmergencyKnockbackStepImpulsePosition(a,l),scale:new f(1.1,.9,1)
            },{
                easing:"quadOut"
            }).to(this.getBattleVisualDelay(r),{
                position:l,scale:f.ONE
            },{
                easing:"backOut"
            }),u&&(s=s.delay(this.getBattleVisualDelay(le)))
        }s.call((function(){
            return t.finishEmergencyKnockbackUnitPushMotion(e)
        })).start()
    }
    findNearestEmergencyKnockbackRouteIndex(e,t) {
        for(var n=0,r=Number.POSITIVE_INFINITY,i=0; i<e.length;
        i+=1){
            var s=this.getVec2Distance(e[i],t);
            s<r&&(n=i,r=s)
        }return n
    }
    getEmergencyKnockbackStepImpulsePosition(e,t) {
        var n=this.getVec2Distance(e,t);
        if(n<=.001)return t.clone();
        var r=Math.min(18,.35*n);
        return new f(e.x+(t.x-e.x)/n*r,e.y+(t.y-e.y)/n*r,e.z)
    }
    dedupeEmergencyKnockbackPositions(e) {
        for(var t,n=[],r=s(e); !(t=r()).done;
        ){
            var i=t.value,o=n[n.length-1];
            (!o||this.getVec2Distance(o,i)>1)&&n.push(i.clone())
        }return n
    }
    finishEmergencyKnockbackUnitPushMotion(e) {
        this.finishEmergencyKnockbackUnitPushByUnit(e.unit)
    }
    finishEmergencyKnockbackUnits(e) {
        for(var t,n=s(e); !(t=n()).done;
        ){
            var r=t.value;
            this.finishEmergencyKnockbackUnitPushByUnit(r)
        }
    }
    finishEmergencyKnockbackUnitPushByUnit(e) {
        this.monsterKnockbackVisualUids.delete(e.uid);
        var t=this.runtimeUnits.get(e.uid),n=this.unitNodes.get(e.uid);
        t&&null!=n&&n.isValid&&(n.setPosition(this.getUnitPosition(t)),n.setScale(f.ONE))
    }
    syncHyakkiGhostHopVisual(e,t,n) {
        if(this.isHyakkiGhostUnit(e)){
            var r=t.getComponent(p);
            if(!(r&&r.opacity<245)){
                var i=this.getChild(t,"EnemyRockRoot");
                if(null!=i&&i.isValid){
                    var s=this.getEnemyRockRootY(),o=this.getHyakkiGhostHopPhase(e),a=Math.max(0,Math.sin(Math.PI*o)),l=this.getHyakkiGhostLandingWeight(o),u=this.getMonsterMoveDirectionX(e,n),c=8*(u>0?-1:u<0?1:0)*(.35+.65*a),h=1+.08*l-.015*a,d=1-.09*l+.025*a;
                    i.setPosition(0,s+18*a-3*l,0),i.setRotationFromEuler(0,0,c),i.setScale(h,d,1);
                    var f=t.getChildByName(Be);
                    if(null!=f&&f.isValid){
                        var g=1-.28*a;
                        f.setScale(g+.12*l,.92*g+.07*l,1)
                    }
                }
            }
        }
    }
    resetHyakkiGhostHopVisual(e,t) {
        if(this.isHyakkiGhostUnit(e)){
            var n=this.getChild(t,"EnemyRockRoot");
            null!=n&&n.isValid&&(C.stopAllByTarget(n),n.setPosition(0,this.getEnemyRockRootY(),0),n.setRotationFromEuler(0,0,0),n.setScale(f.ONE));
            var r=t.getChildByName(Be);
            null!=r&&r.isValid&&(C.stopAllByTarget(r),r.setScale(f.ONE))
        }
    }
    getHyakkiGhostHopPhase(e) {
        var t=e.uid%11*.073,n=1.18*(Date.now()/1e3)*Math.max(1,this.battleSpeedMultiplier)+t;
        return n-Math.floor(n)
    }
    getHyakkiGhostLandingWeight(e) {
        var t=Math.min(e,1-e);
        return Math.max(0,1-t/.16)
    }
    isHyakkiGhostUnit(e) {
        return"鬼"===(null==e?void 0:e.monsterLabel)||"enemy_04"===(null==e?void 0:e.monsterAssetKey)
    }
    createUnitNode(e) {
        var t,n=this.shouldPoolMonsterUnit(e),r=!n,i=n?this.monsterNodePool.acquire(this.getMonsterNodePoolVisualKey(e),e.uid,(function(){
            return r=!0,new d(""+ye+e.uid)
        })):null,s=null!=(t=null==i?void 0:i.node)?t:new d(""+ye+e.uid),o=Math.min(this.layout.cellWidth,this.layout.cellHeight)-12;
        if(this.ensureTransform(s,o,o),"monster"===e.side){
            if(!(!r&&this.preparePooledMonsterNode(s,e,o,!0===(null==i?void 0:i.canReuseVisual)))){
                r||de.destroyChildren(s),s.addChild(this.createEnemyShadowNode());
                var a=this.createEnemyRockRoot(o,this.isBossUnit(e));
                this.isBossUnit(e)||a.addChild(this.createEnemyVisualNode(o,e)),s.addChild(a)
            }this.syncBossVisual(e,s);
            var l=this.createEnemyHpBarNode(e);
            this.positionEnemyHpBar(l,e,s),s.addChild(l),this.isHyakkiGhostUnit(e)&&this.resetHyakkiGhostHopVisual(e,s),this.isHyakkiGhostUnit(e)||this.enemyAmbientAnimator.startShadowBreathing(s.getChildByName(Be))
        }else{
            var u=this.playerUnits.syncShadowNode(e,s);
            u&&u.setSiblingIndex(0),s.addChild(this.playerUnits.createVisualNode(e)),"player"===e.side&&this.playerUnits.bindDrag(s,e)
        }return s
    }
    releaseUnitNode(e,t) {
        var n;
        if(this.monsterKnockbackVisualUids.delete(e),null!=t&&t.isValid){
            this.enemyAmbientAnimator.stopUnitNode(t),this.enemySpawn.resetUnitNode(t),this.weaponSkills.releaseAttachedUnitEffects(t),this.effects.releaseAttachedUnitEffects(t);
            var r=null!=(n=this.runtimeUnits.get(e))?n:null;
            r&&this.shouldPoolMonsterUnit(r)?this.monsterNodePool.release(t):t.destroy()
        }
    }
    shouldPoolMonsterUnit(e) {
        return"monster"===e.side&&!this.isBossUnit(e)
    }
    getMonsterNodePoolVisualKey(e) {
        var t,n;
        return null!=(t=null!=(n=e.monsterLabel)?n:e.monsterAssetKey)?t:e.configId
    }
    preparePooledMonsterNode(e,t,n,r) {
        var i;
        this.enemySpawn.resetUnitNode(e),this.weaponSkills.releaseAttachedUnitEffects(e),this.effects.releaseAttachedUnitEffects(e);
        var s=this.getChild(e,Be),o=this.getChild(e,"EnemyRockRoot"),a=this.getChild(o,"EnemyVisual");
        if(null==s||!s.isValid||null==o||!o.isValid||null==(i=a)||!i.isValid)return!1;
        s.active=!0,this.enemyUnits.resetShadowNode(s),this.ensureTransform(o,n,n),o.setPosition(new f(0,this.enemyUnits.getRockRootY(n),0)),o.setScale(f.ONE),o.setRotationFromEuler(0,0,0);
        var l=this.getChild(a,ve);
        return r&&(null!=l&&l.isValid||!this.assets.getEnemySpriteFrame(t.monsterLabel))?(a.active=!0,a.setPosition(f.ZERO),a.setScale(f.ONE),a.setRotationFromEuler(0,0,0),null!=l&&l.isValid||this.assetPreloader.ensureEnemySpriteFrame(t.monsterLabel)):(a.removeFromParent(),a.destroy(),a=this.createEnemyVisualNode(n,t),o.addChild(a)),!0
    }
    createEnemyShadowNode() {
        return this.enemyUnits.createShadowNode()
    }
    getUnitPosition(e,t) {
        var n;
        return this.getUnitPositionAtGridPosition(e,null!=(n=e.position)?n:e.cell,t)
    }
    getUnitPositionAtGridPosition(e,t,n) {
        var r=this.getBoardPosition(t,n);
        if("monster"!==e.side)return r;
        if(this.isBossUnit(e))return r.y=r.y-this.layout.cellHeight/2+ke,r;
        var i=Math.min(this.layout.cellWidth,this.layout.cellHeight)-12,s=r.y-i/2+6;
        return r.y=s+this.enemySpawn.getRouteJumpVisualOffsetY(e),r
    }
    getUnitAttackHitPosition(e) {
        var t=this.getUnitPosition(e);
        if("monster"!==e.side)return t;
        var n=Math.min(this.layout.cellWidth,this.layout.cellHeight)-12;
        return t.y+=n/2,t
    }
    getWeaponSkillProjectileStartPosition(e) {
        var t,n,r=this.runtimeUnits.get(e),i=this.unitsLayer;
        if(!r||null==i||!i.isValid)return null;
        if(this.heroComposeHeroUnitIdsByUid.get(e)===Le)return null;
        var s=this.unitNodes.get(e),o=null!=(t=null!=(n=null==s?void 0:s.getChildByName(Ne))?n:this.heroDefaultWeapons.ensure(r))?t:null,a=i.getComponent(S),l=null==o?void 0:o.getComponent(S);
        if(null!=o&&o.isValid&&a&&l){
            var u=l.convertToWorldSpaceAR(new f(0,16,0));
            return a.convertToNodeSpaceAR(u)
        }return this.playerUnits.getBowArrowStartPosition(r)
    }
    createEnemyRockRoot(e,t) {
        return this.enemyUnits.createRockRoot(e,t)
    }
    getEnemyRockRootY() {
        var e=Math.min(this.layout.cellWidth,this.layout.cellHeight)-12;
        return this.enemyUnits.getRockRootY(e)
    }
    createEnemyVisualNode(e,t) {
        return this.enemyUnits.createVisualNode(e,t)
    }
    normalizeUnitDepthOrder() {
        this.layout&&this.map&&this.unitDepthSorter.normalize(this.unitsLayer)
    }
    requestUnitDepthOrderNormalization() {
        this.unitDepthOrderDirty=!0
    }
    flushPendingUnitDepthOrder() {
        this.isDisposing||this.hasDisposedRuntime?this.unitDepthOrderDirty=!1:this.unitDepthOrderDirty&&(this.unitDepthOrderDirty=!1,this.normalizeUnitDepthOrder())
    }
    isBossUnit(e) {
        var t;
        if("uid"in e)return this.enemyUnits.isBossUnit(e);
        var n=me.getUnitUidFromNode(e),r=null!==n&&null!=(t=this.runtimeUnits.get(n))?t:null;
        return!!r&&this.enemyUnits.isBossUnit(r)
    }
    createEnemyHpBarNode(e) {
        return this.enemyHpBars.create(e)
    }
    positionEnemyHpBar(e,t,n) {
        void 0===n&&(n=null),this.isBossUnit(t)&&e.setPosition(0,this.getBossHpBarCenterY(t,n),0)
    }
    getBossHpBarCenterY(e,t) {
        return void 0===t&&(t=null),this.getBossVisualHeight(e,t)+Ue
    }
    updateEnemyHpBar(e,t) {
        var n=this.getChild(e,"EnemyHpBar");
        n||(n=this.createEnemyHpBarNode(t),this.positionEnemyHpBar(n,t,e),e.addChild(n)),this.enemyHpBars.update(n,t)
    }
    releaseEnemyHpBar(e) {
        var t=this.getChild(e,"EnemyHpBar");
        t&&this.enemyHpBars.release(t)
    }
    releaseAllEnemyHpBars() {
        for(var e,t=s(this.unitNodes.values()); !(e=t()).done;
        ){
            var n=e.value;
            this.releaseEnemyHpBar(n)
        }
    }
    refreshUnitShadows() {
        for(var e,t=s(this.unitNodes.entries()); !(e=t()).done;
        ){
            var n,r=e.value,i=r[0],o=r[1],a=this.runtimeUnits.get(i);
            if(a)if("monster"!==a.side){
                var l=this.playerUnits.syncShadowNode(a,o);
                if(l){
                    var u=null!=(n=l.getComponent(g))?n:l.addComponent(g);
                    u.spriteFrame=this.assets.unitShadowSpriteFrame,u.sizeMode=g.SizeMode.CUSTOM,l.setSiblingIndex(0)
                }
            }else{
                var c,h,d=null!=(c=this.getChild(o,Be))?c:this.createEnemyShadowNode();
                d.parent||o.addChild(d);
                var f=null!=(h=d.getComponent(g))?h:d.addComponent(g);
                f.spriteFrame=this.assets.unitShadowSpriteFrame,f.sizeMode=g.SizeMode.CUSTOM,d.setSiblingIndex(0),this.isHyakkiGhostUnit(a)?this.resetHyakkiGhostHopVisual(a,o):this.enemyAmbientAnimator.startShadowBreathing(d)
            }
        }
    }
    refreshEnemyHpBars() {
        for(var e,t=s(this.unitNodes.entries()); !(e=t()).done;
        ){
            var n=e.value,r=n[0],i=n[1],o=this.runtimeUnits.get(r);
            if(o&&"monster"===o.side){
                this.releaseEnemyHpBar(i);
                var a=this.createEnemyHpBarNode(o);
                this.positionEnemyHpBar(a,o,i),i.addChild(a)
            }
        }
    }
    refreshEnemyVisuals(e) {
        for(var t,n=Math.min(this.layout.cellWidth,this.layout.cellHeight)-12,r=s(this.unitNodes.entries()); !(t=r()).done;
        ){
            var i=t.value,o=i[0],a=i[1],l=this.runtimeUnits.get(o);
            if(!e||(null==l?void 0:l.monsterLabel)===e)if(l&&this.isBossUnit(l)){
                this.syncBossVisual(l,a);
                var u=this.getChild(a,"EnemyHpBar");
                u&&this.positionEnemyHpBar(u,l,a)
            }else{
                var c=this.getChild(a,"EnemyRockRoot"),h=this.getChild(c,"EnemyVisual");
                if(h&&(this.stopEnemySpriteAnimation(o),h.removeFromParent(),h.destroy(),c.addChild(this.createEnemyVisualNode(n,l)),l)){
                    var d=this.getChild(a,"EnemyHpBar");
                    d&&this.positionEnemyHpBar(d,l,a),this.startEnemySpriteAnimation(l,a),this.syncBossSpriteFacing(l,a,null),this.isHyakkiGhostUnit(l)&&this.resetHyakkiGhostHopVisual(l,a)
                }
            }
        }
    }
    syncBossVisual(e,t,n) {
        var r;
        if(void 0===n&&(n=null),this.isBossUnit(e)){
            var i,s=this.getMonsterMoveDirectionX(e,n);
            if(this.huaguoshanBossSpines.sync(e,t,s))null==(i=this.getChild(t,H))||i.destroy();
            else null==(r=this.getChild(t,R))||r.destroy(),this.bossTextVisuals.sync(e,t)
        }
    }
    getBossVisualHeight(e,t) {
        var n,r;
        void 0===t&&(t=null);
        var i=null!=(n=null!=(r=t)?r:this.unitNodes.get(e.uid))?n:null,s=this.huaguoshanBossSpines.getVisualHeight(e,i);
        return s>0?Math.max(G,s):this.bossTextVisuals.getVisualHeight(e,i,G)
    }
    syncBossSpriteFacing(e,t,n) {
        if(this.isBossUnit(e)&&"boss"!==e.monsterLabel){
            var r=this.getMonsterMoveDirectionX(e,n);
            if(0!==r){
                var i=this.getEnemySpriteNode(t);
                if(i){
                    var s=i.scale,o=Math.max(1e-4,Math.abs(s.x||1));
                    i.setScale(r>0?-o:o,s.y,s.z)
                }
            }
        }
    }
    getMonsterMoveDirectionX(e,t) {
        var n;
        if(t){
            var r=e.position.x-t.position.x;
            if(Math.abs(r)>.001)return r
        }var i=e.path;
        if(!i||i.length<2)return 0;
        var s=i[Math.min((null!=(n=e.pathIndex)?n:0)+1,i.length-1)];
        if(!s)return 0;
        var o=s.x-e.position.x;
        return Math.abs(o)>.001?o:0
    }
    getEnemySpriteNode(e) {
        return this.getChild(this.getChild(this.getChild(e,"EnemyRockRoot"),"EnemyVisual"),ve)
    }
    startEnemySpriteAnimation(e,t) {
        var n;
        if(this.stopEnemySpriteAnimation(e.uid),"monster"===e.side){
            var r=this.assets.getEnemyAnimationFrames(e.monsterLabel);
            if(!(r.length<=1)){
                var i=this.getEnemySpriteNode(t),s=null!=(n=null==i?void 0:i.getComponent(g))?n:null;
                s&&null!=i&&i.isValid&&this.enemySpriteAnimationTicker.start(e.uid,t,i,s,r)
            }
        }
    }
    stopEnemySpriteAnimation(e) {
        this.enemySpriteAnimationTicker.stop(e)
    }
    clearEnemySpriteAnimations() {
        this.enemySpriteAnimationTicker.clear()
    }
    getDividerSegments() {
        return b.getDividerSegments(this.layout,this.map,4)
    }
    getDividerJointRects() {
        return b.getDividerJointRects(this.layout,this.map,4)
    }
    getCellVisualType(e) {
        var t,n,r,i=this.map;
        return this.runtimeBlockedCells.has(U.key(e))?"blocked":this.grass.isCleared(e)?"starting_empty":U.sameCell(e,i.playerCoreCell)||null!=(t=i.playerCoreCells)&&t.some((function(t){
            return U.sameCell(e,t)
        }))?"player_core":i.enemySpawnCells.some((function(t){
            return U.sameCell(e,t)
        }))?"enemy_spawn":null!=(n=i.startingEmptyCells)&&n.some((function(t){
            return U.sameCell(e,t)
        }))?"starting_empty":i.blockedCells.some((function(t){
            return U.sameCell(e,t)
        }))?"blocked":null!=(r=i.guaranteedRoute)&&r.some((function(t){
            return U.sameCell(e,t)
        }))?"route":"player_area"
    }
    isPlayerSideCell(e) {
        return!!this.map&&U.isPlayerSideCell(this.map,e)
    }
    scheduleOnceBattle(e,t) {
        this.scheduleOnce(e,this.getBattleVisualDelay(t))
    }
    restartHeroDefaultWeaponIdleSafely(e) {
        var t;
        this.isBattleBoardAlive()&&(null==(t=this.heroDefaultWeapons)||t.restartIdle(e))
    }
    isBattleBoardAlive() {
        var e;
        return!this.isDisposing&&!(null==(e=this.node)||!e.isValid)
    }
    waitUnscaledSeconds(e) {
        var t=this;
        return new Promise((function(n){
            var r,i=Math.max(0,e);
            null==(r=t.node)||!r.isValid||i<=0?n():t.scheduleOnce(n,i)
        }))
    }
    getBattleVisualDelay(e) {
        return Math.max(0,e)/Math.max(1,this.battleSpeedMultiplier)
    }
    ensureTransform(e,t,n) {
        var r=e.getComponent(S);
        return r||(r=e.addComponent(S)),r.setContentSize(t,n),r
    }
    setNodeLayerRecursive(e,t) {
        e.layer=t;
        for(var n,r=s(He(e)); !(n=r()).done;
        ){
            var i=n.value;
            this.setNodeLayerRecursive(i,t)
        }
    }
    countNodesRecursive(e) {
        if(null==e||!e.isValid)return 0;
        for(var t,n=1,r=s(He(e)); !(t=r()).done;
        ){
            var i=t.value;
            n+=this.countNodesRecursive(i)
        }return n
    }
    getNodeChildCount(e) {
        return null!=e&&e.isValid&&Te(e)||1
    }
    getChild(e,t) {
        var n;
        return null!=e&&e.isValid&&null!=(n=He(e).find((function(e){
            return e.name===t
        })))?n:null
    }
}

const t = BattleBoardView;
