// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ResultPageController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Label, Button, view, UITransform, Sprite, Graphics, Vec3, tween, Tween, UIOpacity, Component } from 'cc';
import { BattleFirstTutorialService } from './BattleFirstTutorialService';
import { RunFlowController } from './RunFlowController';
import { AudioManager } from './AudioManager';
import { GlobalFontManager } from './GlobalFontManager';
import { isResultPageRewardRedesignEnabled, isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
import { Coin2Service } from './Coin2Service';
import { CoinService } from './CoinService';
import { ShopItemService } from './ShopItemService';
import { TitleService } from './TitleService';
import { WeaponFragmentService } from './WeaponFragmentService';
import { EIGHTY_ONE_TRIAL_CHAPTER_ID, EIGHTY_ONE_TRIAL_MAX_ORDER, HUAGUOSHAN_DEFENSE_CHAPTER_ID } from './BattleModeConstants';
import { getBattleWeaponDefinition, BATTLE_WEAPON_QUALITY_LABELS, BATTLE_WEAPON_TYPE_LABELS } from './BattleWeaponCatalog';
import { BattleAssetPaths } from './BattleAssetPaths';
import { BattleItemTipsView } from './BattleItemTipsView';
import { getHeroWeaponAttackBonus } from './HeroWeaponStats';
import { EightyOneTrialProgressService } from './EightyOneTrialProgressService';
import { getNodeChildren, safeOff } from './NodeChildren';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { ResourceLoadCache } from './ResourceLoadCache';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { UIPrefabPaths } from './UIPrefabPaths';
import { AdService } from './AdService';
import { DouyinFeedRevisitService } from './DouyinFeedRevisitService';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { GameAnalytics } from './GameAnalytics';
import { HuaguoshanDefenseRecordService } from './HuaguoshanDefenseRecordService';
import { HuaguoshanDefenseRankingService } from './HuaguoshanDefenseRankingService';
import { ExpiredShopItemRetentionService } from './ExpiredShopItemRetentionService';
import { WechatIaaGameplayReporter } from './WechatIaaGameplayReporter';
import { isCreatorModeEnabled, CreatorProgressService } from './CreatorProgressService';
import { ToastService } from './ToastService';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const a = initializerDefineProperty;
const i = assertThisInitialized;
const r = createForOfIteratorHelperLoose;
const s = extendsHelper;
const o = asyncToGenerator;
const l = regeneratorRuntime;
const u = cclegacy;
const d = _decorator;
const h = Color;
const c = Node;
const g = Label;
const R = Button;
const p = view;
const m = UITransform;
const f = Sprite;
const w = Graphics;
const v = Vec3;
const C = tween;
const b = Tween;
const y = UIOpacity;
const T = Component;
const x = BattleFirstTutorialService;
const S = RunFlowController;
const _ = AudioManager;
const I = GlobalFontManager;
const N = isResultPageRewardRedesignEnabled;
const A = Coin2Service;
const F = CoinService;
const B = ShopItemService;
const L = TitleService;
const P = WeaponFragmentService;
const M = EIGHTY_ONE_TRIAL_CHAPTER_ID;
const D = EIGHTY_ONE_TRIAL_MAX_ORDER;
const k = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const E = getBattleWeaponDefinition;
const O = BATTLE_WEAPON_QUALITY_LABELS;
const W = BATTLE_WEAPON_TYPE_LABELS;
const H = BattleAssetPaths;
const z = BattleItemTipsView;
const V = getHeroWeaponAttackBonus;
const q = EightyOneTrialProgressService;
const G = getNodeChildren;
const U = safeOff;
const K = isEditorPrefabEditing;
const j = ResourceLoadCache;
const X = applySpriteFrameAspectFit;
const Y = UIPrefabPaths;
const J = AdService;
const Z = DouyinFeedRevisitService;
const Q = DouyinThAnalytics;
const $ = GameAnalytics;
const ee = HuaguoshanDefenseRecordService;
const te = HuaguoshanDefenseRankingService;
const ne = ExpiredShopItemRetentionService;
const ae = WechatIaaGameplayReporter;
const ie = isCreatorModeEnabled;
const re = CreatorProgressService;
const se = ToastService;

var oe;
var le;
var ue;
var de;
var he;
var ce;
var ge;
var Re;
var pe;
var me;
var fe;
var we;
var ve;
var Ce;
var be;
var ye;
var Te;
var xe;
var Se;
var _e = d.ccclass;
var Ie = d.property;
var Ne = 720;
var Ae = 1560;
var Fe = {win:"textures/backgrounds/bg_battle06/spriteFrame",lose:"textures/backgrounds/bg_lose/spriteFrame"};
var Be = "PassTrialLabel";
var Le = "BubbleText";
var Pe = "BattleDamageMvpInfo";
var Me = "ResultDamageMvpInfo";
var De = "ResultDamageMvpBackground";
var ke = "ResultDamageMvpIcon";
var Ee = "ResultDamageMvpLabel";
var Oe = .8;
var We = new h(0,0,0,77);
var He = new h(255,238,190,255);
var ze = new h(0,0,0,255);
var Ve = {blade:"如意金箍棒",spear:"降妖宝杖",bow:"紧箍咒",hammer:"九齿钉耙",hero_wukong:"悟空",hero_di_bajie:"八戒",hero_di_lijing:"李靖",hero_di_shaseng:"沙僧",hero_di_weizheng:"魏征",hero_tian_change:"嫦娥",hero_tian_nezha:"哪吒",hero_tian_yangjian:"杨戬",hero_youming_mamian:"马面",hero_youming_mengpo:"孟婆",hero_youming_niutou:"牛头",hero_niuma:"牛马",hero_wangpo:"王婆",hero_youming_yanwang:"阎王",hero_hgs_tangseng:"唐僧",eq_skill_weapon_swk_jgb_high:"金箍破阵",eq_skill_weapon_bajie_boss_slam:"九齿旋风",eq_skill_weapon_shaseng_quicksand_rift:"流沙卷浪",eq_skill_weapon_weizheng_arrow_rain:"天刑箭雨",eq_skill_weapon_lijing_pagoda_barrage:"天王箭雨",eq_skill_weapon_change_moonfall:"月刃流光",eq_skill_weapon_nezha_fire_wheel_path:"风火巡天",eq_skill_weapon_yangjian_heaven_spear_rain:"三尖枪雨",eq_skill_weapon_yanwang_talisman_curse:"阎罗符令",eq_skill_weapon_mengpo_soup_curse:"忘川汤引",eq_skill_weapon_mamian_ghost_fire:"幽冥鬼火",eq_skill_weapon_niutou_hellfire:"地府冥焰",eq_skill_weapon_niuma_online_overtime:"在线加班",eq_skill_weapon_wangpo_watermelon_bombs:"王婆卖瓜",eq_skill_weapon_tangseng_woodfish_barrage:"木鱼功德",eq_skill_weapon_tangseng_golden_body_crossing:"金光护体",eq_skill_weapon_tangseng_chant_speeddown:"紧箍诵咒",youming_huangquan_ghost_road:"黄泉鬼道",dijie_route_suppression:"地界镇道",tianjie_hand_attack_blessing:"天界祝攻",active_hyb:"八卦炉",active_yzyjp:"玉净瓶",active_tcl:"太初令",active_pgb:"判官笔",Passive_zhf:"招魂幡",Passive_zjhl:"紫金葫芦"};
var qe = "HuaguoshanResultState";
var Ge = "ResultRedesignHuaguoshanSleepVisual";
var Ue = "ResultRedesignHuaguoshanStats";
var Ke = "ResultRedesignHuaguoshanNewRecord";
var je = new h(55,226,72,255);
var Xe = new h(0,0,0,255);
var Ye = "WeaponFragmentRewardRoot";
var Je = 198;
var Ze = 54;
var Qe = new h(0,0,0,255);
var $e = "ResultRedesignRoot";
var et = "ResultRedesignRewardRoot";
var tt = "ResultRedesignFragmentGrid";
var nt = "ResultRedesignCoinRewardLabel";
var at = "ResultRedesignCoin2RewardLabel";
var it = "ResultRedesignCoinRewardIcon";
var rt = new h(255,239,190,255);
var st = new h(244,94,82,255);
var ot = new h(34,21,18,255);
var lt = new h(0,0,0,96);
var ut = Math.ceil(61.6);
var dt = Math.ceil(21.6);
var ht = 520;
var ct = 64.8;
var gt = new h(0,0,0,88);
var Rt = 132;
var pt = 122;
var mt = new h(55,226,72,255);
var ft = {blue:new h(78,212,255,255),purple:new h(196,105,255,255),orange:new h(255,173,42,255),gray:new h(255,239,190,255)};

@ccclass('ResultPageController')
export class ResultPageController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    backgroundNode: Node = null;
    @property(Node)
    winState: Node = null;
    @property(Node)
    loseState: Node = null;
    @property(Label)
    rewardLabel: Label = null;
    @property(Label)
    coinLabel: Label = null;
    @property(Node)
    coinInfoRoot: Node = null;
    @property(Node)
    rewardCoinNode: Node = null;
    @property(Node)
    claimRewardButton: Node = null;
    constructor() {
        super();
        const t = this;
        this.rewardAmount=20,this.state="win",this.progressContext=null,this.isSetup=!1,this.isClaimingReward=!1,this.isDoubleRewardPending=!1,this.hasDoubledReward=!1,this.coin2RewardAmount=0,this.isResultRedesignActive=!1,this.hasPlayedEnterAnimation=!1,this.hasRecordedBattleProgress=!1,this.weaponRewardSummary="",this.weaponRewardResult=null,this.avatarRewardResult=null,this.huaguoshanRecordResult=null,this.isDestroyed=!1,this.returnToLobbyAfterResult=null,this.itemTipsView=new z({
            getEffectRoot:function(){
                return t.node
            },getDismissCaptureRoot:function(){
                return t.node
            },ensureTransform:function(e,n,a){
                return t.ensureResultTransform(e,n,a)
            },getNodeChildCount:function(e){
                return G(e).length
            },tipsPrefabPath:Y.popups.battleItemTips,dismissOnAnyTouch:!0,passDismissTouchThrough:!0,onDismiss:function(){

            }
        })
    }
    start() {
        K()||(this.fitBackgroundHeight(),this.setupTouchBlocker(),this.bindButtons(),this.isSetup||this.setup("win",this.rewardAmount))
    }
    onEnable() {
        K()||(this.fitBackgroundHeight(),this.setupTouchBlocker())
    }
    onDestroy() {
        var e,t,n;
        (this.isDestroyed=!0,null!=(e=this.claimRewardButton)&&e.isValid)&&U(null==(n=this.claimRewardButton.getComponent(R))?void 0:n.node,R.EventType.CLICK,this.onClaimReward,this);
        var a,i=this.getDoubleRewardButton();
        null!=i&&i.isValid&&U(null==(a=i.getComponent(R))?void 0:a.node,R.EventType.CLICK,this.onDoubleReward,this);
        this.itemTipsView.dispose(),null!=(t=this.node)&&t.isValid&&this.stopTweensRecursive(this.node)
    }
    setup(e,t,n,a) {
        var i,r;
        void 0===t&&(t=20),this.isSetup=!0,this.state=e,this.rewardAmount=Math.min(null!=(i=null==n?void 0:n.rewardCap)?i:Number.MAX_SAFE_INTEGER,Math.max(0,t)),this.progressContext=null!=n?n:null,this.returnToLobbyAfterResult=null!=a?a:null,this.isResultRedesignActive=this.shouldUseResultRedesign(),this.coin2RewardAmount=this.isResultRedesignActive?this.getInitialCoin2RewardAmount(n):0,this.hasRecordedBattleProgress=!1,this.hasDoubledReward=!1,this.isDoubleRewardPending=!1,this.weaponRewardSummary="",this.weaponRewardResult=null,this.avatarRewardResult=null!=(r=null==n?void 0:n.avatarRewardResult)?r:null,this.huaguoshanRecordResult=null,this.itemTipsView.hide(),this.destroyWeaponFragmentRewardRoot(),this.destroyResultRedesignRoot(),this.destroyHuaguoshanResultState(),this.setDoubleRewardButtonInteractable(this.hasDoubleableReward());
        var s=this.isHuaguoshanResult();
        this.winState&&(this.winState.active=!this.isResultRedesignActive&&!s&&"win"===e),this.loseState&&(this.loseState.active=!this.isResultRedesignActive&&!s&&"lose"===e),this.setLegacyRewardRootActive(!this.isResultRedesignActive),this.applyResultBackground(e),s?_.playHuaguoshanResultSfx():_.playResultSfx(e),this.removeWinWordNodes(),this.recordBattleProgress(),this.setDoubleRewardButtonInteractable(this.hasDoubleableReward()),this.hideBattleHudDamageMvpInfo(),this.isResultRedesignActive?this.setupResultRedesignState():(this.refreshResultNoticeText(),this.refreshResultDamageMvpInfo(),this.setupHuaguoshanResultState(),this.refreshWeaponFragmentRewardNodes()),this.refreshRewardLabel(),this.refreshCoinLabel(),this.applyResultButtonLayout(),this.playEnterAnimation()
    }
    onDoubleReward() {
        var e=o(l().mark((function e(){
            var t,n,a,i,r;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!(this.isClaimingReward||this.isDoubleRewardPending||this.hasDoubledReward)&&this.hasDoubleableReward()){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return _.playClickSfx(),this.isDoubleRewardPending=!0,this.setDoubleRewardButtonInteractable(!1),this.setClaimButtonInteractable(!1),$.trackResultDoubleReward({
                        state:this.state,rewardAmount:this.rewardAmount,doubledReward:!1,stage:"request",progressContext:this.progressContext
                    }),e.next=9,J.showRewardedVideo("double_reward");
                    case 9:if(a=e.sent,this.isDoubleRewardPending=!1,!this.isDestroyed&&this.node.isValid){
                        e.next=13;
                        break
                    }return e.abrupt("return");
                    case 13:if($.trackResultDoubleReward({
                        state:this.state,rewardAmount:this.rewardAmount,doubledReward:!1,stage:"result",success:a,reason:a?"completed":"not_completed",progressContext:this.progressContext
                    }),a){
                        e.next=19;
                        break
                    }return this.setDoubleRewardButtonInteractable(!0),this.setClaimButtonInteractable(!0),J.wasLastRewardedVideoLoadFailure()||se.show("请看完整视频后领取奖励"),e.abrupt("return");
                    case 19:return this.hasDoubledReward=!0,this.rewardAmount=Math.min(null!=(t=null==(n=this.progressContext)?void 0:n.rewardCap)?t:Number.MAX_SAFE_INTEGER,2*this.rewardAmount),this.isResultRedesignActive&&(this.coin2RewardAmount=Math.min(null!=(i=null==(r=this.progressContext)?void 0:r.coin2RewardCap)?i:Number.MAX_SAFE_INTEGER,2*this.coin2RewardAmount)),this.applyWeaponRewardBonus(),$.trackResultDoubleReward({
                        state:this.state,rewardAmount:this.rewardAmount,doubledReward:!0,stage:"applied",success:!0,progressContext:this.progressContext
                    }),this.refreshRewardLabel(),this.refreshResultRedesignRewardValues(),J.reportRewardedVideoRewardGranted("double_reward"),e.next=29,this.claimCurrentReward(!1);
                    case 29:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    onClaimReward() {
        var e=o(l().mark((function e(){
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.isClaimingReward){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return e.next=4,this.claimCurrentReward(!0);
                    case 4:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    claimCurrentReward(_a0) {
        var e=o(l().mark((function e(t){
            var n,a,i,r,s,o;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.isClaimingReward){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return t&&_.playClickSfx(),this.isClaimingReward=!0,this.itemTipsView.hide(),this.setClaimButtonInteractable(!1),this.setDoubleRewardButtonInteractable(!1),this.playCoinsChime(),e.prev=8,e.next=11,Z.syncSubscribeOnRewardClaim({
                        result:this.state,chapterId:null==(n=this.progressContext)?void 0:n.chapterId,isTestRun:!0===(null==(a=this.progressContext)?void 0:a.isTestRun),isCreator:ie(),isHuaguoshan:this.isHuaguoshanResult(),directPlayPreviewOnly:!0===(null==(i=this.progressContext)?void 0:i.directPlayPreviewOnly),preserveMainlineProgress:!0===(null==(r=this.progressContext)?void 0:r.preserveMainlineProgress)
                    });
                    case 11:if(!this.isDestroyed&&this.node.isValid){
                        e.next=13;
                        break
                    }return e.abrupt("return");
                    case 13:return e.next=15,this.playClaimCoinFly();
                    case 15:if(!this.isDestroyed&&this.node.isValid){
                        e.next=17;
                        break
                    }return e.abrupt("return");
                    case 17:return this.rewardAmount>0&&(F.add(this.rewardAmount),this.refreshCoinLabel()),this.isResultRedesignActive&&this.coin2RewardAmount>0&&A.add(this.coin2RewardAmount),this.queueExpiredItemRetentionPopupIfNeeded(),$.trackResultRewardClaim({
                        state:this.state,rewardAmount:this.rewardAmount,doubledReward:this.hasDoubledReward,stage:"claim",success:!0,progressContext:this.progressContext
                    }),e.next=23,this.wait(180);
                    case 23:if(!this.isDestroyed&&this.node.isValid){
                        e.next=25;
                        break
                    }return e.abrupt("return");
                    case 25:return e.next=27,this.fadeInSceneCover();
                    case 27:if(!this.isDestroyed&&this.node.isValid){
                        e.next=29;
                        break
                    }return e.abrupt("return");
                    case 29:return o=null!=(s=this.returnToLobbyAfterResult)?s:function(){
                        return S.returnToLobbyAfterBattleResult({
                            openShop:!0
                        })
                    },e.next=32,o();
                    case 32:e.next=41;
                    break;
                    case 34:e.prev=34,e.t0=e.catch(8),this.isClaimingReward=!1,this.setClaimButtonInteractable(!0),this.setDoubleRewardButtonInteractable(!this.hasDoubledReward&&this.hasDoubleableReward()),$.trackResultRewardClaim({
                        state:this.state,rewardAmount:this.rewardAmount,doubledReward:this.hasDoubledReward,stage:"claim_failed",success:!1,reason:e.t0 instanceof Error?e.t0.message:"unknown",progressContext:this.progressContext
                    }),console.error("[ResultPageController] Failed to return to lobby.",e.t0);
                    case 41:case"end":return e.stop()
                }
            }),e,this,[[8,34]])
        })));

        return e.apply(this,arguments)
    }
    queueExpiredItemRetentionPopupIfNeeded() {
        var e,t;
        if(null==(e=this.progressContext)||!e.isTestRun){
            var n=ne.createOfferFromSnapshot(null==(t=this.progressContext)?void 0:t.loadoutSnapshot),a=null!=n?n:this.createExpiredItemRetentionPreviewOffer();
            a&&ne.queuePendingOffer(a,!n)
        }
    }
    createExpiredItemRetentionPreviewOffer() {
        return null
    }
    playCoinsChime() {
        for(var e=0,t=0; t<5;
        t+=1)0!==t?(e+=.08+.12*Math.random(),this.scheduleOnce((function(){
            _.playCoinsSfx()
        }),e)):_.playCoinsSfx()
    }
    recordBattleProgress() {
        var e;
        if(!this.hasRecordedBattleProgress&&null!=(e=this.progressContext)&&e.chapterId)if(this.hasRecordedBattleProgress=!0,this.progressContext.directPlayPreviewOnly)S.clearBattleRunConfig();
        else{
            if(this.progressContext.isTestRun)return this.recordCreatorTestRunProgress(),void S.clearBattleRunConfig();
            if(B.clearOfferRound(),this.isHuaguoshanResult()){
                var t;
                this.huaguoshanRecordResult=ee.recordRun(this.progressContext.clearedThisRun,null!=(t=this.progressContext.elapsedSeconds)?t:0),this.huaguoshanRecordResult.isNewDailyWaveRecord&&te.uploadNewDailyBestIfAuthorized().catch((function(e){
                    return console.warn("[ResultPageController] Failed to upload Huaguoshan daily best.",e)
                }));
                var n=this.progressContext.weaponRewardResult,a=void 0!==n?n:P.grantHuaguoshanDefenseRewards(this.progressContext.clearedThisRun);
                a&&(this.applyWeaponRewardResult(a),this.refreshCoinLabel())
            }else{
                if(this.progressContext.chapterId===M&&this.progressContext.trialId){
                    var i,r,s,o,l,u=this.progressContext.weaponRewardResult,d=void 0!==u?u:"win"===this.state?P.grantTrialAttemptRewards(this.getProgressTrialOrder()):null;
                    if(d&&(this.applyWeaponRewardResult(d),this.refreshCoinLabel()),"win"===this.state){
                        if(!this.progressContext.preserveMainlineProgress)if(q.recordClearById(this.progressContext.trialId,3),L.recordClearedOrder(null!=(i=this.progressContext.trialOrder)?i:this.getOrderFromTrialId(this.progressContext.trialId)),this.refreshResultNoticeText(),this.isFirstCycleFirstTrial())x.markCompleted(),ae.reportTutorialFinish({
                            runConfig:{
                                chapterId:this.progressContext.chapterId,difficulty:this.progressContext.difficulty,trialId:this.progressContext.trialId,trialOrder:this.progressContext.trialOrder,currentCycle:this.progressContext.currentCycle,isTestRun:this.progressContext.isTestRun
                            },levelName:"第"+(null!=(r=this.progressContext.trialOrder)?r:1)+"难"
                        }),Q.trackTutorialFinish({
                            levelName:null!=(s=this.progressContext.trialOrder)?s:1,progress:null!=(o=null!=(l=this.progressContext.clearedThisRun)?l:this.progressContext.totalWaves)?o:0,step:"first_trial_clear",stepIndex:8,result:"first_trial_clear"
                        })
                    }else this.progressContext.preserveMainlineProgress||q.recordFailureById(this.progressContext.trialId)
                }S.clearBattleRunConfig()
            }
        }
    }
    recordCreatorTestRunProgress() {
        var e,t;
        if("win"===this.state&&ie()){
            var n=re.getSelection(),a=Math.max(1,Math.min(D,Math.floor(Number(null==(e=this.progressContext)?void 0:e.trialOrder)||n.trialOrder||1))),i=Math.max(1,Math.floor(Number(null==(t=this.progressContext)?void 0:t.currentCycle)||n.currentCycle||1));
            a>=D?re.setSelection({
                trialOrder:1,currentCycle:i+1
            }):re.setSelection({
                trialOrder:a+1,currentCycle:i
            })
        }
    }
    applyWeaponRewardResult(e) {
        this.weaponRewardResult=e.rewards.length>0?e:null,this.weaponRewardSummary=this.formatWeaponRewardSummary(e)
    }
    applyWeaponRewardBonus() {
        if(this.weaponRewardResult){
            var e=P.grantBonusRewards(this.weaponRewardResult);
            0!==e.rewards.length&&(this.weaponRewardResult=this.mergeWeaponRewardResults(this.weaponRewardResult,e),this.weaponRewardSummary=this.formatWeaponRewardSummary(this.weaponRewardResult),this.refreshCoinLabel(),this.refreshWeaponRewardDisplays())
        }
    }
    hasDoubleableReward() {
        var e,t;
        return this.rewardAmount>0||this.isResultRedesignActive&&this.coin2RewardAmount>0||(null!=(e=null==(t=this.weaponRewardResult)?void 0:t.totalFragmentsAdded)?e:0)>0
    }
    mergeWeaponRewardResults(e,t) {
        var n=new Map,a=function(e){
            var t=n.get(e.weaponId);
            t?(t.fragmentsAdded+=e.fragmentsAdded,t.currentFragments=e.currentFragments,t.requiredFragments=e.requiredFragments,t.unlocked=t.unlocked||e.unlocked,t.coinReward+=e.coinReward):n.set(e.weaponId,s({

            },e))
        };
        e.rewards.forEach(a),t.rewards.forEach(a);
        var i=[].concat(n.values());
        return{
            trialOrder:e.trialOrder,rewards:i,unlockedWeapons:i.filter((function(e){
                return e.unlocked
            })),totalFragmentsAdded:i.reduce((function(e,t){
                return e+t.fragmentsAdded
            }),0),totalCoinReward:i.reduce((function(e,t){
                return e+t.coinReward
            }),0)
        }
    }
    getProgressTrialOrder() {
        var e;
        return this.progressContext?Math.max(0,Math.floor(Number(this.progressContext.trialOrder)||this.getOrderFromTrialId(null!=(e=this.progressContext.trialId)?e:""))):0
    }
    isFirstCycleFirstTrial() {
        var e;
        return 1===Math.max(1,Math.floor(Number(null==(e=this.progressContext)?void 0:e.currentCycle)||1))&&1===this.getProgressTrialOrder()
    }
    getOrderFromTrialId(e) {
        var t=/^trial_(\d+)$/.exec(e);
        return t?Math.max(0,Math.floor(Number(t[1]))):0
    }
    fitBackgroundHeight() {
        var e,t,n=p.getVisibleSize(),a=n.width||Ne,i=n.height||Ae,r=Math.max(a/Ne,i/Ae),s=Ne*r,o=Ae*r;
        null==(e=this.node.getComponent(m))||e.setContentSize(Math.max(s,a),Math.max(o,i)),null==(t=this.backgroundNode)||null==(t=t.getComponent(m))||t.setContentSize(s,o)
    }
    applyResultBackground(e) {
        var t,n=this,a=null==(t=this.backgroundNode)?void 0:t.getComponent(f),i=this.getResultBackgroundPath(e);
        a&&i&&j.loadSpriteFrame(i,(function(e,t){
            !n.isDestroyed&&n.node.isValid&&a.node.isValid&&(!e&&t?(a.spriteFrame=t,a.sizeMode=f.SizeMode.CUSTOM,a.trim=!1,n.fitBackgroundHeight()):console.error("[ResultPageController] Failed to load result background: "+i,e))
        }))
    }
    getResultBackgroundPath(e) {
        var t;
        return("win"===e||this.isHuaguoshanResult())&&null!=(t=this.progressContext)&&t.battleBackgroundPath?this.progressContext.battleBackgroundPath:Fe[e]
    }
    setClaimButtonInteractable(e) {
        var t,n=null==(t=this.claimRewardButton)?void 0:t.getComponent(R);
        n&&(n.interactable=e)
    }
    setDoubleRewardButtonInteractable(e) {
        var t,n=null==(t=this.getDoubleRewardButton())?void 0:t.getComponent(R);
        n&&(n.interactable=e)
    }
    setupTouchBlocker() {
        var e=this.node.getChildByName("TouchBlocker"),t=null==e?void 0:e.getComponent(m),n=null==e?void 0:e.getComponent(w);
        if(e&&t&&n){
            var a=p.getVisibleSize();
            t.setContentSize(a.width||Ne,a.height||1280),n.clear(),n.fillColor=new h(0,0,0,120),n.rect(-t.width/2,-t.height/2,t.width,t.height),n.fill(),e.setSiblingIndex(1)
        }
    }
    refreshCoinLabel() {
        this.coinLabel&&(this.coinLabel.string=""+F.getCurrent())
    }
    refreshRewardLabel() {
        this.rewardLabel&&(this.applyRewardDisplaySize(),this.rewardLabel.string="x "+this.rewardAmount)
    }
    applyRewardDisplaySize() {
        var e,t;
        this.rewardLabel&&(this.rewardLabel.fontSize=42,this.rewardLabel.lineHeight=48,null==(t=this.rewardLabel.node.getComponent(m))||t.setContentSize(185,70));
        null==(e=this.rewardCoinNode)||null==(e=e.getComponent(m))||e.setContentSize(86,86)
    }
    bindButtons() {
        var e,t,n=null==(e=this.claimRewardButton)?void 0:e.getComponent(R);
        n&&(U(n.node,R.EventType.CLICK,this.onClaimReward,this),n.node.on(R.EventType.CLICK,this.onClaimReward,this));
        var a=null==(t=this.getDoubleRewardButton())?void 0:t.getComponent(R);
        a&&(U(a.node,R.EventType.CLICK,this.onDoubleReward,this),a.node.on(R.EventType.CLICK,this.onDoubleReward,this))
    }
    getDoubleRewardButton() {
        var e=this.node.getChildByName("DoubleRewardButton");
        return e&&!isRewardedAdRewardsEnabled()&&(e.active=!1),e
    }
    applyResultButtonLayout() {
        if(this.isResultRedesignActive){
            var e=this.getDoubleRewardButton();
            if(e){
                this.ensureResultTransform(e,343,118),e.setPosition(new v(0,-386,0)),this.applyResultButtonLabel(e,"DoubleRewardLabel","双倍奖励");
                var t=e.getChildByName("AdIcon");
                if(t){
                    this.ensureResultTransform(t,60,60),t.setPosition(new v(-96,0,0));
                    var n=t.getComponent(f);
                    null!=n&&n.spriteFrame&&X(n,n.spriteFrame,60,60)
                }e.setSiblingIndex(Math.max(0,G(this.node).length-2))
            }this.claimRewardButton&&(this.ensureResultTransform(this.claimRewardButton,343,118),this.claimRewardButton.setPosition(new v(0,-522,0)),this.applyResultButtonLabel(this.claimRewardButton,"ClaimRewardLabel","领取奖励"),this.claimRewardButton.setSiblingIndex(Math.max(0,G(this.node).length-1)))
        }
    }
    applyResultButtonLabel(e,t,n) {
        var a=e.getChildByName(t),i=null==a?void 0:a.getComponent(g);
        if(i&&a){
            var r="DoubleRewardLabel"===t;
            this.ensureResultTransform(a,r?210:303,118),a.setPosition(new v(r?40:0,2,0)),i.string=n,i.fontSize=44,i.lineHeight=58,i.horizontalAlign=g.HorizontalAlign.CENTER,i.verticalAlign=g.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=g.Overflow.SHRINK,i.isBold=!0,i.color=h.WHITE,i.enableOutline=!0,i.outlineColor=new h(0,0,0,255),i.outlineWidth=4,I.applyToLabel(i)
        }
    }
    playEnterAnimation() {
        var e=this;
        if(!this.hasPlayedEnterAnimation)if(this.hasPlayedEnterAnimation=!0,this.setClaimButtonInteractable(!1),this.isResultRedesignActive)this.playResultRedesignEnterAnimation();
        else{
            var t=this.findActiveResultNode(["HuaguoshanResultTitle","WinTitle","LoseTitle"]),n=this.findActiveResultNode(["WinMaster","WinShadow"]),a=this.findActiveResultNodes(["LoseHotpot","LoseShadow","LoseBubble"]),i=this.findActiveResultNodes(["HuaguoshanResultStats","DemonLabel","BubbleText"]),r=this.findActiveResultNode(["PassTrialLabel"]),s=this.findActiveResultNode([Me]),o=this.node.getChildByName("RewardRoot"),l=this.node.getChildByName(Ye),u=this.node.getChildByName("DoubleRewardButton"),d=this.claimRewardButton;
            this.animateDropIn(t,95,0),"win"!==this.state||this.isHuaguoshanResult()||this.animatePassageCertificateSmashIn(n,.1),a.forEach((function(t,n){
                return e.animateFloatIn(t,.07*n+.1)
            })),this.animatePopIn(r,.22),i.forEach((function(t,n){
                return e.animatePopIn(t,.055*n+.28)
            })),this.animatePopIn(s,.34),this.animatePopIn(o,.42),this.animatePopIn(l,.5),this.animateSlideUp(u,.58,(function(){
                e.hasDoubleableReward()&&!e.hasDoubledReward&&J.reportRewardedPlacementVisible("double_reward")
            })),this.animateSlideUp(d,.68,(function(){
                return e.setClaimButtonInteractable(!0)
            })),"lose"!==this.state||this.isHuaguoshanResult()||this.startLoseMonsterDance(.62)
        }
    }
    playResultRedesignEnterAnimation() {
        var e,t,n=this,a=this.node.getChildByName($e),i=this.findActiveResultNode([Ue,"ResultRedesignWinTitle","ResultRedesignLoseTitle"]),r=this.findActiveResultNode([Ge,"ResultRedesignPassCertificate","ResultRedesignLoseVisual"]),s=this.findActiveResultNode(["ResultRedesignPassCertificate"]),o=this.findActiveResultNodes(["ResultRedesignLoseDemon_0","ResultRedesignLoseDemon_1","ResultRedesignLoseDemon_2"]),l=this.findActiveResultNode(["ResultRedesignMvp"]),u=null!=(e=null==a?void 0:a.getChildByName(et))?e:null,d=null!=(t=null==a?void 0:a.getChildByName(tt))?t:null,h=this.getDoubleRewardButton(),c=this.claimRewardButton;
        if(this.animateDropIn(i,70,0),this.animatePopIn(r,.12),s){
            var g=s.position.clone();
            this.scheduleOnce((function(){
                s.isValid&&n.startPassageCertificateFloatLoop(s,g,0)
            }),.42)
        }o.forEach((function(e,t){
            return n.animatePopIn(e,.22+.05*t)
        })),"lose"!==this.state||this.isHuaguoshanResult()||this.scheduleOnce((function(){
            return n.startResultRedesignLoseDemonDance()
        }),.62),this.animatePopIn(l,.22),this.animatePopIn(u,.34),this.animatePopIn(d,.45),this.animateSlideUp(h,.58,(function(){
            n.hasDoubleableReward()&&!n.hasDoubledReward&&J.reportRewardedPlacementVisible("double_reward")
        })),this.animateSlideUp(c,.68,(function(){
            return n.setClaimButtonInteractable(!0)
        }))
    }
    removeWinWordNodes() {
        for(var e=0,t=["WinWord_Wu","WinWord_Kong","WinWord_Neng","WinWord_Jing","WuLabel","KongLabel","NengLabel","JingLabel"]; e<t.length;
        e++){
            var n,a=t[e];
            null==(n=this.findNodeByName(this.node,a))||n.destroy()
        }
    }
    refreshResultNoticeText() {
        if(!this.isHuaguoshanResult()){
            var e=this.weaponRewardSummary||this.formatAvatarRewardSummary();
            if("win"===this.state)return e?void this.setLabelText(Be,e):void this.setLabelText(Be,"拿到通关文牒!\n继续取经");
            "lose"===this.state&&(this.setLoseBubbleVisible(!1),this.setNoticeLabelActive(Le,!0),e?this.setLabelText(Le,e):this.setLabelText(Le,"师傅被妖怪抓走了\n大师兄再来一次吧"))
        }
    }
    isHuaguoshanResult() {
        var e;
        return(null==(e=this.progressContext)?void 0:e.chapterId)===k
    }
    isHuaguoshanNewRecord() {
        var e,t;
        return!0===(null==(e=this.huaguoshanRecordResult)?void 0:e.isNewWaveRecord)||!0===(null==(t=this.huaguoshanRecordResult)?void 0:t.isNewTimeRecord)
    }
    getHuaguoshanResultTitlePath() {
        return this.isHuaguoshanNewRecord()?"textures/ui/common/pic_hgs2/spriteFrame":"textures/ui/common/pic_hgs/spriteFrame"
    }
    setupHuaguoshanResultState() {
        var e,t,n,a,i=this.node.getChildByName("StateRoot");
        if(this.destroyHuaguoshanResultState(),this.isHuaguoshanResult()&&i){
            var r=new c(qe);
            this.ensureResultTransform(r,620,520),r.setPosition(new v(0,70,0));
            var s=new c("HuaguoshanResultTitle");
            this.ensureResultTransform(s,561,300),s.setPosition(new v(0,150,0));
            var o=s.addComponent(f);
            o.sizeMode=f.SizeMode.CUSTOM,r.addChild(s),j.loadSpriteFrame(this.getHuaguoshanResultTitlePath(),(function(e,t){
                !e&&t&&s.isValid?X(o,t,561,300):console.warn("[ResultPageController] Failed to load Huaguoshan result title.",e)
            }));
            var l=new c("HuaguoshanResultStats");
            this.ensureResultTransform(l,580,210),l.setPosition(new v(0,-75,0));
            var u=l.addComponent(g),d=Math.max(0,Math.floor(null!=(e=null==(t=this.progressContext)?void 0:t.clearedThisRun)?e:0)),R=Math.max(0,Math.floor(null!=(n=null==(a=this.progressContext)?void 0:a.elapsedSeconds)?n:0));
            u.string="成功抵御 "+d+" 波\n坚守 "+this.formatDuration(R),u.fontSize=42,u.lineHeight=56,u.horizontalAlign=g.HorizontalAlign.CENTER,u.verticalAlign=g.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=g.Overflow.SHRINK,u.color=new h(255,239,190,255),u.enableOutline=!0,u.outlineColor=new h(48,25,18,255),u.outlineWidth=3,r.addChild(l),this.isHuaguoshanNewRecord()&&this.createHuaguoshanNewRecordLabel(r,Ke,-164),i.addChild(r),this.setResultLayerRecursive(r,i.layer)
        }
    }
    shouldUseResultRedesign() {
        return N()
    }
    getInitialCoin2RewardAmount(e) {
        var t,n;
        if((null==e?void 0:e.chapterId)===k)return 0;
        var a="win"===this.state?20:5,i=null!=(t=null==e?void 0:e.coin2RewardAmount)?t:a,r=Math.max(0,Math.floor(Number(i)||0));
        return Math.min(null!=(n=null==e?void 0:e.coin2RewardCap)?n:Number.MAX_SAFE_INTEGER,r)
    }
    setLegacyRewardRootActive(e) {
        var t=this.node.getChildByName("RewardRoot");
        t&&(t.active=e)
    }
    destroyResultRedesignRoot() {
        var e;
        null==(e=this.node.getChildByName($e))||e.destroy()
    }
    destroyHuaguoshanResultState() {
        var e;
        null==(e=this.node.getChildByName("StateRoot"))||null==(e=e.getChildByName(qe))||e.destroy()
    }
    setupResultRedesignState() {
        this.destroyResultRedesignRoot();
        var e=new c($e);
        this.ensureResultTransform(e,720,1120),e.setPosition(new v(0,100,0)),this.node.addChild(e);
        var t=this.getDoubleRewardButton();
        null!=t&&t.isValid&&e.setSiblingIndex(t.getSiblingIndex()),this.setResultLayerRecursive(e,this.node.layer),this.createResultRedesignTop(e),this.createResultRedesignMvp(e),this.createResultRedesignRewardBars(e),this.createResultRedesignFragmentGrid(e),this.refreshResultRedesignRewardValues()
    }
    createResultRedesignTop(e) {
        if(this.isHuaguoshanResult())this.createHuaguoshanResultRedesignTop(e);
        else{
            if("win"===this.state)return this.createResultRedesignLabel(e,"ResultRedesignWinTitle","拿到通关文牒!",0,378,560,110,63,78,rt,4),void this.createResultRedesignSprite(e,"ResultRedesignPassCertificate","textures/ui/common/ts_laugh/spriteFrame",0,234,320,190);
            this.createResultRedesignLabel(e,"ResultRedesignLoseTitle","师傅被妖怪抓走了",0,376,560,110,63,78,st,4),this.createResultRedesignSprite(e,"ResultRedesignLoseVisual","textures/ui/common/ts_fire/spriteFrame",0,194,226,222),this.createResultRedesignLoseDemonLabels(e)
        }
    }
    createHuaguoshanResultRedesignTop(e) {
        var t,n,a,i,r=Math.max(0,Math.floor(null!=(t=null==(n=this.progressContext)?void 0:n.clearedThisRun)?t:0)),s=Math.max(0,Math.floor(null!=(a=null==(i=this.progressContext)?void 0:i.elapsedSeconds)?a:0));
        this.createResultRedesignSprite(e,Ge,this.getHuaguoshanResultTitlePath(),0,168,392.7,210),this.createResultRedesignLabel(e,Ue,"成功抵御 "+r+" 波\n坚守 "+this.formatDuration(s),0,404,620,140,42,52,rt,4),this.isHuaguoshanNewRecord()&&this.createHuaguoshanNewRecordLabel(e,Ke,318)
    }
    createResultRedesignLoseDemonLabels(e) {
        var t=this;
        [-148,0,148].forEach((function(n,a){
            var i=.8*n,r=194+.8*(56+(1===a?-16:0)-194);
            t.createResultRedesignSprite(e,"ResultRedesignLoseDemon_"+a,"textures/battle/units/enemy_01/spriteFrame",i,r,64,64)
        }))
    }
    createHuaguoshanNewRecordLabel(e,t,n) {
        return this.createResultRedesignLabel(e,t,"新纪录！",0,n,260,58,40,52,je,4,Xe)
    }
    createResultRedesignMvp(e) {
        if("win"===this.state&&!this.isHuaguoshanResult()){
            var t=new c("ResultRedesignMvp");
            this.ensureResultTransform(t,500,54),t.setPosition(new v(0,92,0)),e.addChild(t);
            var n=t.addComponent(w);
            n.fillColor=lt,n.roundRect(-250,-27,500,54,6),n.fill(),this.createResultRedesignSprite(t,"ResultRedesignMvpIcon",H.ui.mvp,-142,0,ut,dt).setSiblingIndex(1);
            var a=this.getResultTopDamageSource();
            this.createResultRedesignLabel(t,"ResultRedesignMvpLabel","伤害最高:"+(a?this.formatResultDamageMvpSourceLabel(a):"暂无"),58,0,330,54,30,40,He,3)
        }
    }
    createResultRedesignRewardBars(e) {
        var t=new c(et),n=this.coin2RewardAmount>0;
        this.ensureResultTransform(t,ht,n?148:ct),t.setPosition(new v(0,-36,0)),e.addChild(t),this.createResultRedesignRewardBar(t,"ResultRedesignCoinReward","textures/ui/common/coin/spriteFrame","金币",nt,this.rewardAmount,n?37:0,it),n&&this.createResultRedesignRewardBar(t,"ResultRedesignCoin2Reward","textures/ui/common/coin2/spriteFrame","玉酒",at,this.coin2RewardAmount,-37)
    }
    createResultRedesignRewardBar(e,t,n,a,i,r,s,o) {
        void 0===o&&(o="ResultRedesignRewardIcon");
        var l=new c(t);
        this.ensureResultTransform(l,ht,ct),l.setPosition(new v(0,s,0)),e.addChild(l);
        var u=l.addComponent(w);
        u.fillColor=gt,u.roundRect(-260,-32.4,ht,ct,28.8),u.fill(),this.createResultRedesignSprite(l,o,n,-156,0,62,62),this.createResultRedesignLabel(l,"RewardNameLabel",a,-42,0,130,ct,34,44,rt,4),this.createResultRedesignLabel(l,i,""+r,96,0,100,ct,34,44,rt,4)
    }
    createResultRedesignFragmentGrid(e) {
        var t=this.getResultFragmentRewardItems();
        if(0!==t.length){
            var n=new c(tt);
            this.ensureResultTransform(n,660,308),n.setPosition(new v(0,-246,0)),e.addChild(n);
            var a=t.slice(0,5),i=t.slice(5,10);
            this.layoutResultFragmentRewardRow(n,a,i.length>0?77:0),i.length>0&&this.layoutResultFragmentRewardRow(n,i,-77)
        }
    }
    refreshResultRedesignFragmentGrid() {
        var e,t=this.node.getChildByName($e);
        null==t||null==(e=t.getChildByName(tt))||e.destroy(),t&&this.createResultRedesignFragmentGrid(t)
    }
    layoutResultFragmentRewardRow(e,t,n) {
        var a=this,i=t.length;
        if(!(i<=0)){
            var r=-(i*Rt)/2+66;
            t.forEach((function(t,i){
                var s=a.createResultFragmentRewardItem(t);
                s.setPosition(new v(r+i*Rt,n,0)),e.addChild(s)
            }))
        }
    }
    createResultFragmentRewardItem(e) {
        var t=new c("ResultFragmentReward_"+e.id);
        this.ensureResultTransform(t,144,166);
        var n=new c("FragmentCard");
        this.ensureResultTransform(n,pt,pt),n.setPosition(new v(0,26,0)),t.addChild(n),this.createResultFragmentCardBackground(n);
        var a="weapon"===e.kind?142:88,i="weapon"===e.kind?10:11,r=this.createResultRedesignSprite(n,"FragmentIcon",e.iconPath,0,i,a,a);
        return"weapon"===e.kind&&r.setRotationFromEuler(0,0,-45),this.createResultFragmentBadge(n),e.unlocked&&this.createResultFragmentNewLabel(n,this.getResultFragmentRewardUnlockText(e)),this.createResultRedesignLabel(n,"FragmentProgressLabel",e.current+"/"+e.required,0,-45,86,32,26,32,rt,1),this.createResultRedesignLabel(t,"FragmentNameLabel",this.getResultFragmentRewardLabel(e),0,-84,126,70,29,36,e.color,2),"weapon"===e.kind&&this.bindWeaponRewardTips(t,e.id),t
    }
    createResultFragmentNewLabel(e,t) {
        this.createResultRedesignLabel(e,"FragmentNewWeaponLabel",t,28,52,92,30,25,30,mt,3).outlineColor=h.BLACK
    }
    createResultFragmentCardBackground(e) {
        var t=new c("FragmentCardBackground");
        this.ensureResultTransform(t,pt,pt),t.setPosition(v.ZERO),t.setSiblingIndex(0);
        var n=t.addComponent(f);
        n.sizeMode=f.SizeMode.CUSTOM,n.type=f.Type.SLICED,j.loadSpriteFrame("textures/ui/popups/wheel_slot3/spriteFrame",(function(e,a){
            t.isValid&&!e&&a&&(n.spriteFrame=a)
        })),e.addChild(t)
    }
    createResultFragmentBadge(e) {
        this.createResultRedesignSprite(e,"FragmentBadge","textures/ui/common/suipian/spriteFrame",-44,52,28,28)
    }
    getResultFragmentRewardItems() {
        var e,t,n=this,a=this.createAvatarFragmentRewardGridItem(),i=(null!=(e=null==(t=this.weaponRewardResult)?void 0:t.rewards)?e:[]).filter((function(e){
            return e.fragmentsAdded>0||e.unlocked
        })).map((function(e){
            return n.createWeaponFragmentRewardGridItem(e)
        })).filter((function(e){
            return!!e
        }));
        return[].concat(a?[a]:[],i).slice(0,10)
    }
    createWeaponFragmentRewardGridItem(e) {
        var t=E(e.weaponId);
        return null!=t&&t.iconPath?{
            id:t.id,kind:"weapon",name:t.name,amount:Math.max(0,Math.floor(e.fragmentsAdded)),current:Math.max(0,Math.floor(e.currentFragments)),required:Math.max(1,Math.floor(e.requiredFragments)),iconPath:t.iconPath,color:e.unlocked?mt:this.getWeaponFragmentRewardTextColor(t.id),unlocked:e.unlocked
        }:null
    }
    createAvatarFragmentRewardGridItem() {
        var e=this.avatarRewardResult;
        return!e||e.fragmentsAdded<=0?null:{
            id:e.avatarId,kind:"avatar",name:e.avatarName,amount:Math.max(0,Math.floor(e.fragmentsAdded)),current:Math.max(0,Math.floor(e.currentFragments)),required:Math.max(1,Math.floor(e.requiredFragments)),iconPath:e.iconPath,color:e.unlocked?mt:rt,unlocked:e.unlocked
        }
    }
    getResultFragmentRewardLabel(e) {
        return e.unlocked?e.name+"\n"+this.getResultFragmentRewardUnlockText(e):e.name+"\n"+this.getResultFragmentRewardFragmentText(e)+" x"+e.amount
    }
    getResultFragmentRewardUnlockText(e) {
        switch(e.kind){
            case"weapon":return"新武器";
            case"avatar":return"新头像";
            case"skin":return"新皮肤";
            case"character":return"新武将";
            default:return"新奖励"
        }
    }
    getResultFragmentRewardFragmentText(e) {
        switch(e.kind){
            case"avatar":return"头像碎片";
            case"skin":return"皮肤碎片";
            case"character":return"武将碎片";
            default:return"碎片"
        }
    }
    refreshResultRedesignRewardValues() {
        var e,t,n=null==(e=this.findNodeByName(this.node,nt))?void 0:e.getComponent(g);
        n&&(n.string=""+this.rewardAmount);
        var a=null==(t=this.findNodeByName(this.node,at))?void 0:t.getComponent(g);
        a&&(a.string=""+this.coin2RewardAmount)
    }
    createResultRedesignSprite(e,t,n,a,i,r,s) {
        var o=new c(t);
        this.ensureResultTransform(o,r,s),o.setPosition(new v(a,i,0));
        var l=o.addComponent(f);
        return l.sizeMode=f.SizeMode.CUSTOM,e.addChild(o),j.loadSpriteFrame(n,(function(e,t){
            o.isValid&&(!e&&t?X(l,t,r,s):console.warn("[ResultPageController] Failed to load result redesign sprite.",n,e))
        })),o
    }
    createResultRedesignLabel(e,t,n,a,i,r,s,o,l,u,d,R) {
        void 0===R&&(R=ot);
        var p=new c(t);
        this.ensureResultTransform(p,r,s),p.setPosition(new v(a,i,0));
        var m=p.addComponent(g);
        return m.string=n,m.fontSize=o,m.lineHeight=l,m.horizontalAlign=g.HorizontalAlign.CENTER,m.verticalAlign=g.VerticalAlign.CENTER,m.enableWrapText=!1,m.overflow=g.Overflow.SHRINK,m.isBold=!0,m.color=new h(u.r,u.g,u.b,u.a),d>0&&(m.enableOutline=!0,m.outlineColor=R,m.outlineWidth=d),I.applyToLabel(m),e.addChild(p),m
    }
    refreshWeaponFragmentRewardNodes() {
        var e=this;
        this.destroyWeaponFragmentRewardRoot();
        var t=this.getResultFragmentRewardItems().slice(0,3);
        if(0!==t.length){
            var n=new c(Ye);
            this.ensureResultTransform(n,620,96),n.setPosition(new v(0,-309,0)),this.node.addChild(n),this.setResultLayerRecursive(n,this.node.layer);
            var a=-(t.length*Je+12*(t.length-1))/2+99;
            t.forEach((function(t,i){
                var r=e.createLegacyFragmentRewardItem(t);
                r.setPosition(new v(a+210*i,0,0)),n.addChild(r),e.setResultLayerRecursive(r,n.layer)
            }))
        }
    }
    refreshWeaponRewardDisplays() {
        this.isResultRedesignActive?this.refreshResultRedesignFragmentGrid():(this.refreshResultNoticeText(),this.refreshWeaponFragmentRewardNodes())
    }
    refreshResultDamageMvpInfo() {
        var e,t,n,a=this.ensureResultDamageMvpInfo();
        if(a){
            var i="win"===this.state&&!this.isHuaguoshanResult();
            if(a.active=i,i){
                var r=this.getResultTopDamageSource(),s=null==(e=a.getChildByName(Ee))?void 0:e.getComponent(g);
                s&&(s.string="伤害最高:"+(r?this.formatResultDamageMvpSourceLabel(r):"暂无"),this.layoutResultDamageMvpInfo(a,s.string)),a.setPosition(new v(0,64,0)),a.setSiblingIndex(this.winState?Math.max(0,this.winState.children.length-1):a.getSiblingIndex()),this.setResultLayerRecursive(a,null!=(t=null==(n=this.winState)?void 0:n.layer)?t:this.node.layer)
            }
        }
    }
    ensureResultDamageMvpInfo() {
        var e,t,n=this.winState;
        if(!n)return null;
        var a=n.getChildByName(Me);
        a||(a=new c(Me),n.addChild(a)),this.ensureResultTransform(a,540,52),a.setPosition(new v(0,64,0)),this.getOrCreateResultChild(a,De).setSiblingIndex(0);
        var i=this.getOrCreateResultChild(a,ke),r=null!=(e=i.getComponent(f))?e:i.addComponent(f),s=this.getResultMvpIconSize(r.spriteFrame,77,27);
        this.ensureResultTransform(i,s.width,s.height),r.sizeMode=f.SizeMode.CUSTOM,this.loadResultDamageMvpIcon(r,i);
        var o=this.getOrCreateResultChild(a,Ee),l=null!=(t=o.getComponent(g))?t:o.addComponent(g);
        return l.fontSize=28,l.lineHeight=36,l.horizontalAlign=g.HorizontalAlign.CENTER,l.verticalAlign=g.VerticalAlign.CENTER,l.enableWrapText=!1,l.overflow=g.Overflow.SHRINK,l.isBold=!0,l.color=He,l.enableOutline=!0,l.outlineColor=ze,l.outlineWidth=3,I.applyToLabel(l),this.layoutResultDamageMvpInfo(a,l.string||"伤害最高:暂无"),a
    }
    layoutResultDamageMvpInfo(e,t) {
        var n=e.getChildByName(ke),a=e.getChildByName(Ee),i=e.getChildByName(De);
        if(n&&a&&i){
            var r=n.getComponent(f),s=this.getResultMvpIconSize(null==r?void 0:r.spriteFrame,77,27),o=this.getResultDamageMvpLabelWidth(t,s.width),l=s.width+8+o,u=l+34,d=Math.min(540,Math.ceil(1.5*u));
            this.ensureResultTransform(e,540,52),this.ensureResultTransform(n,s.width,s.height),this.ensureResultTransform(a,o,42),this.ensureResultTransform(i,d,42);
            var h=-l/2;
            n.setPosition(new v(h+s.width/2,0,0)),a.setPosition(new v(h+s.width+8+o/2,0,0)),i.setPosition(v.ZERO),this.drawResultDamageMvpBackground(i,d,42)
        }
    }
    getResultDamageMvpLabelWidth(e,t) {
        void 0===t&&(t=77);
        var n=Array.from(e).reduce((function(e,t){
            return e+(/^[\x00-\xff]$/.test(t)?.62:1)
        }),0),a=Math.ceil(28*n)+8,i=Math.max(118,360-t-8);
        return Math.max(118,Math.min(i,a))
    }
    drawResultDamageMvpBackground(e,t,n) {
        var a,i=null!=(a=e.getComponent(w))?a:e.addComponent(w);
        i.clear(),i.fillColor=We,i.roundRect(-t/2,-n/2,t,n,5),i.fill()
    }
    getOrCreateResultChild(e,t) {
        var n=e.getChildByName(t);
        return n||(n=new c(t),e.addChild(n)),n
    }
    loadResultDamageMvpIcon(e,t) {
        var n=this;
        e.spriteFrame||j.loadSpriteFrame(H.ui.mvp,(function(a,i){
            if(!a&&i&&t.isValid){
                e.spriteFrame=i,e.sizeMode=f.SizeMode.CUSTOM;
                var r=n.getResultMvpIconSize(i,77,27);
                n.ensureResultTransform(t,r.width,r.height);
                var s=t.parent;
                if(null!=s&&s.isValid){
                    var o,l=(null==(o=s.getChildByName(Ee))||null==(o=o.getComponent(g))?void 0:o.string)||"伤害最高:暂无";
                    n.layoutResultDamageMvpInfo(s,l)
                }
            }else console.warn("[ResultPageController] Failed to load result damage MVP icon.",a)
        }))
    }
    getResultMvpIconSize(e,t,n) {
        var a,i,r,s,o=(null==e||null==(a=e.originalSize)?void 0:a.width)||(null==e||null==(i=e.rect)?void 0:i.width)||t,l=(null==e||null==(r=e.originalSize)?void 0:r.height)||(null==e||null==(s=e.rect)?void 0:s.height)||n;
        return{
            width:Math.max(1,Math.ceil(o*Oe)),height:Math.max(1,Math.ceil(l*Oe))
        }
    }
    getResultTopDamageSource() {
        var e,t;
        return(null!=(e=null==(t=this.progressContext)?void 0:t.damageSources)?e:[]).reduce((function(e,t){
            var n=Number.isFinite(t.damage)?t.damage:0;
            return n<=0?e:!e||n>e.damage?t:e
        }),null)
    }
    formatResultDamageMvpSourceLabel(e) {
        var t,n,a,i=(e.label||e.key).trim();
        if(!i)return"暂无";
        var r=i.replace(/_lv\d+$/i,""),s=null!=(t=r.split(":").pop())?t:r;
        return null!=(n=null!=(a=Ve[r])?a:Ve[s])?n:s
    }
    hideBattleHudDamageMvpInfo() {
        var e=this.node.parent;
        if(e){
            var t=this.findNodeByName(e,Pe);
            t&&t!==this.findNodeByName(this.node,Pe)&&(t.active=!1)
        }
    }
    destroyWeaponFragmentRewardRoot() {
        var e;
        null==(e=this.node.getChildByName(Ye))||e.destroy()
    }
    createLegacyFragmentRewardItem(e) {
        var t=new c("FragmentReward_"+e.kind+"_"+e.id);
        this.ensureResultTransform(t,Je,92);
        var n=new c("WeaponFragmentIcon");
        this.ensureResultTransform(n,Ze,Ze),n.setPosition(new v(0,22,0)),n.addComponent(f).sizeMode=f.SizeMode.CUSTOM,t.addChild(n),this.loadLegacyFragmentRewardIcon(n,e);
        var a=new c("WeaponFragmentLabel");
        this.ensureResultTransform(a,198,34),a.setPosition(new v(0,-30,0));
        var i=a.addComponent(g);
        return i.string=this.getLegacyFragmentRewardText(e),i.fontSize=22,i.lineHeight=27,i.horizontalAlign=g.HorizontalAlign.CENTER,i.verticalAlign=g.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=g.Overflow.SHRINK,i.isBold=!0,i.color=e.unlocked?mt:e.color,i.enableOutline=!0,i.outlineColor=e.unlocked?h.BLACK:Qe,i.outlineWidth=3,t.addChild(a),"weapon"===e.kind&&this.bindWeaponRewardTips(t,e.id),t
    }
    bindWeaponRewardTips(e,t) {
        var n,a=this,i=null!=(n=e.getComponent(R))?n:e.addComponent(R);
        i.transition=R.Transition.NONE,i.interactable=!0,e.on(R.EventType.CLICK,(function(){
            return a.showWeaponRewardTips(t,e)
        }),this)
    }
    showWeaponRewardTips(e,t) {
        var n=this.buildWeaponRewardTipsData(e);
        n&&(_.playClickSfx(),this.itemTipsView.show(n,t.worldPosition))
    }
    buildWeaponRewardTipsData(e) {
        var t,n,a,i,r=E(e);
        if(!r)return null;
        var s=null==(t=this.weaponRewardResult)?void 0:t.rewards.find((function(e){
            return e.weaponId===r.id
        })),o=P.getProgress(r.id),l=Math.max(0,Math.floor(null!=(n=null==s?void 0:s.requiredFragments)?n:o.requiredFragments)),u=Math.max(0,Math.floor(null!=(a=null==s?void 0:s.currentFragments)?a:o.currentFragments)),d=Math.max(0,Math.floor(null!=(i=null==s?void 0:s.fragmentsAdded)?i:0)),h=this.getWeaponRewardTipsTone(r.quality),c=[{
            label:"品质",value:O[r.quality],tone:h
        },{
            label:"类型",value:W[r.weaponType],tone:"white"
        },{
            label:"武器攻击",value:""+V(r.id),tone:"green"
        },{
            label:r.exclusiveHeroId?"专属武将":"适用",value:this.getWeaponRewardTargetText(r),tone:r.exclusiveHeroId?"orange":"blue"
        }];
        return r.secondaryStatText&&c.push({
            label:"武器特性",value:r.secondaryStatText,tone:h
        }),l>0&&c.push({
            label:d>0?"本次碎片":"碎片",value:d>0?"+"+d+" · "+u+"/"+l:u+"/"+l,tone:d>0?"orange":"muted"
        }),null!=s&&s.unlocked&&c.push({
            label:"合成奖励",value:"+"+s.coinReward+"金币",tone:"orange"
        }),{
            title:r.name,subtitle:O[r.quality]+" · "+W[r.weaponType],iconPath:r.iconPath,quality:this.getWeaponRewardTipsQuality(r.quality),stats:c,description:this.getWeaponRewardTipsDescription(r,u,l),descriptionTone:r.exclusiveHeroId?"orange":"muted",layoutVariant:"weapon"
        }
    }
    getWeaponRewardTipsDescription(e,t,n) {
        var a=this.getWeaponRewardTargetText(e),i=e.exclusiveHeroId?e.name+" 是"+a+"专属武器，解锁后可在战斗中装备到对应武将身上。":e.name+" 是通用"+W[e.weaponType]+"，解锁后可给适用武将装备。";
        return n<=0?i:i+"\n当前碎片 "+t+"/"+n+"。"
    }
    getWeaponRewardTargetText(e) {
        var t,n;
        if(e.exclusiveHeroId)return null!=(n=Ve[e.exclusiveHeroId])?n:"专属武将";
        var a=(null!=(t=e.recommendedHeroIds)?t:[]).map((function(e){
            var t;
            return null!=(t=Ve[e])?t:""
        })).filter((function(e){
            return!!e
        }));
        return a.length>0?a.join("、"):W[e.weaponType]+"武将"
    }
    getWeaponRewardTipsQuality(e) {
        return"gray"===e?"blue":e
    }
    getWeaponRewardTipsTone(e) {
        return"gray"===e?"muted":e
    }
    loadLegacyFragmentRewardIcon(e,t) {
        var n;
        if("weapon"!==t.kind){
            var a=null!=(n=e.getComponent(f))?n:e.addComponent(f);
            j.loadSpriteFrame(t.iconPath,(function(n,i){
                !n&&i&&e.isValid?X(a,i,Ze,Ze):console.warn("[ResultPageController] Failed to load avatar fragment reward icon.",t.iconPath,n)
            }))
        }else this.loadWeaponFragmentRewardIcon(e,t.id)
    }
    loadWeaponFragmentRewardIcon(e,t) {
        var n,a=E(t),i=null==a?void 0:a.iconPath;
        if(i){
            e.setRotationFromEuler(0,0,"magic"===a.weaponType?-12:-30);
            var r=null!=(n=e.getComponent(f))?n:e.addComponent(f);
            j.loadSpriteFrame(i,(function(t,n){
                !t&&n&&e.isValid?X(r,n,Ze,Ze):console.warn("[ResultPageController] Failed to load weapon fragment reward icon.",i,t)
            }))
        }
    }
    getLegacyFragmentRewardText(e) {
        return e.unlocked?e.name+" "+this.getResultFragmentRewardUnlockText(e):""+e.name+this.getResultFragmentRewardFragmentText(e)+"x"+e.amount
    }
    getWeaponFragmentRewardTextColor(e) {
        var t,n,a,i=null!=(t=null==(n=E(e))?void 0:n.quality)?t:"gray",r=null!=(a=ft[i])?a:ft.gray;
        return new h(r.r,r.g,r.b,r.a)
    }
    formatDuration(e) {
        var t=Math.max(0,Math.floor(e)),n=Math.floor(t/60),a=t%60;
        return String(n).padStart(2,"0")+":"+String(a).padStart(2,"0")
    }
    ensureResultTransform(e,t,n) {
        var a,i=null!=(a=e.getComponent(m))?a:e.addComponent(m);
        return i.setContentSize(t,n),i
    }
    setResultLayerRecursive(e,t) {
        e.layer=t;
        for(var n,a=r(G(e)); !(n=a()).done;
        ){
            var i=n.value;
            this.setResultLayerRecursive(i,t)
        }
    }
    setLabelText(e,t) {
        var n,a=null==(n=this.findNodeByName(this.node,e))?void 0:n.getComponent(g);
        a&&(a.string=t)
    }
    formatAvatarRewardSummary() {
        var e=this.avatarRewardResult;
        return!e||e.fragmentsAdded<=0?"":e.unlocked?"解锁新头像!\n"+e.avatarName:"获得武将头像碎片 +"+e.fragmentsAdded+"\n继续取经"
    }
    formatWeaponRewardSummary(e) {
        if(!e.rewards.length)return"";
        if(1===e.unlockedWeapons.length){
            var t=e.unlockedWeapons[0];
            return"合成"+t.weaponName+"!\n金币 +"+t.coinReward
        }return e.unlockedWeapons.length>1?"合成"+e.unlockedWeapons.length+"件神兵!\n金币 +"+e.totalCoinReward:e.totalFragmentsAdded>0?"获得神兵碎片 +"+e.totalFragmentsAdded+"\n"+("lose"===this.state?"整备再战":"继续取经"):""
    }
    setNoticeLabelActive(e,t) {
        var n=this.findNodeByName(this.node,e);
        n&&(n.active=t)
    }
    setLoseBubbleVisible(e) {
        var t=this.findNodeByName(this.node,"LoseBubble");
        t&&(t.active=e)
    }
    startPassageCertificateFloatLoop(e,t,n) {
        e.isValid&&(e.setPosition(t),e.setScale(v.ONE),C(e).delay(n).repeatForever(C().to(.675,{
            position:new v(t.x,t.y+10,t.z)
        },{
            easing:"sineInOut"
        }).to(.675,{
            position:new v(t.x,t.y-10,t.z)
        },{
            easing:"sineInOut"
        })).start())
    }
    animatePassageCertificateSmashIn(e,t) {
        var n=this;
        if(e){
            var a=e.position.clone();
            this.prepareAnimatedNode(e,0),b.stopAllByTarget(e),e.setPosition(new v(a.x,a.y+250,a.z)),e.setScale(new v(1.62,1.62,1)),C(e).delay(t).to(.18,{
                position:a,scale:new v(.94,.86,1)
            },{
                easing:"quadIn"
            }).to(.09,{
                position:new v(a.x,a.y+16,a.z),scale:new v(1.07,1.1,1)
            },{
                easing:"quadOut"
            }).to(.1,{
                position:a,scale:new v(.99,.99,1)
            },{
                easing:"sineInOut"
            }).to(.07,{
                scale:v.ONE
            },{
                easing:"quadOut"
            }).call((function(){
                return n.startPassageCertificateFloatLoop(e,a,.12)
            })).start(),this.fadeNode(e,255,t,.06)
        }
    }
    animateDropIn(e,t,n) {
        if(e){
            var a=e.position.clone();
            this.prepareAnimatedNode(e,0),e.setPosition(new v(a.x,a.y+t,a.z)),e.setScale(new v(.96,.96,1)),C(e).delay(n).to(.34,{
                position:a,scale:new v(1.05,1.05,1)
            },{
                easing:"backOut"
            }).to(.1,{
                scale:v.ONE
            },{
                easing:"quadOut"
            }).start(),this.fadeNode(e,255,n,.16)
        }
    }
    animateFloatIn(e,t) {
        if(e){
            var n=e.position.clone();
            this.prepareAnimatedNode(e,0),e.setPosition(new v(n.x,n.y-34,n.z)),e.setScale(new v(.92,.92,1)),C(e).delay(t).to(.32,{
                position:n,scale:v.ONE
            },{
                easing:"backOut"
            }).start(),this.fadeNode(e,255,t,.18)
        }
    }
    animatePopIn(e,t) {
        e&&(this.prepareAnimatedNode(e,0),e.setScale(new v(.72,.72,1)),C(e).delay(t).to(.18,{
            scale:new v(1.12,1.12,1)
        },{
            easing:"backOut"
        }).to(.08,{
            scale:v.ONE
        },{
            easing:"quadOut"
        }).start(),this.fadeNode(e,255,t,.08))
    }
    animateSlideUp(e,t,n) {
        if(e){
            var a=e.position.clone();
            this.prepareAnimatedNode(e,0),e.setPosition(new v(a.x,a.y-56,a.z)),e.setScale(new v(.96,.96,1)),C(e).delay(t).to(.26,{
                position:a,scale:new v(1.04,1.04,1)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:v.ONE
            },{
                easing:"quadOut"
            }).call((function(){
                return null==n?void 0:n()
            })).start(),this.fadeNode(e,255,t,.14)
        }else null==n||n()
    }
    prepareAnimatedNode(e,t) {
        var n;
        b.stopAllByTarget(e),(null!=(n=e.getComponent(y))?n:e.addComponent(y)).opacity=t
    }
    fadeNode(e,t,n,a) {
        var i,r=null!=(i=e.getComponent(y))?i:e.addComponent(y);
        b.stopAllByTarget(r),C(r).delay(n).to(a,{
            opacity:t
        },{
            easing:"quadOut"
        }).start()
    }
    findActiveResultNode(e) {
        var t;
        return null!=(t=this.findActiveResultNodes(e)[0])?t:null
    }
    findActiveResultNodes(e) {
        for(var t,n=[],a=r(e); !(t=a()).done;
        ){
            var i=t.value,s=this.findNodeByName(this.node,i);
            null!=s&&s.activeInHierarchy&&n.push(s)
        }return n
    }
    findNodeByName(e,t) {
        if(e.name===t)return e;
        for(var n,a=r(G(e)); !(n=a()).done;
        ){
            var i=n.value,s=this.findNodeByName(i,t);
            if(s)return s
        }return null
    }
    startLoseMonsterDance(e) {
        var t=this;
        this.findActiveResultNodes(["LoseMonster_0","LoseMonster_1","LoseMonster_2"]).forEach((function(n,a){
            return t.startSideHopDance(n,a,e,18,14)
        }))
    }
    startResultRedesignLoseDemonDance() {
        var e=this;
        this.findActiveResultNodes(["ResultRedesignLoseDemon_0","ResultRedesignLoseDemon_1","ResultRedesignLoseDemon_2"]).forEach((function(t,n){
            return e.startSideHopDance(t,n,0,16,18)
        }))
    }
    startSideHopDance(e,t,n,a,i) {
        var r=e.position.clone(),s=t%2==0?1:-1,o=1===t?i+4:i,l=1===t?a+4:a;
        b.stopAllByTarget(e),C(e).delay(n+.12*t).repeatForever(C().to(.18,{
            position:new v(r.x+s*l,r.y+o,r.z),scale:new v(1.08,.94,1)
        },{
            easing:"quadOut"
        }).to(.16,{
            position:new v(r.x,r.y,r.z),scale:v.ONE
        },{
            easing:"quadIn"
        }).to(.18,{
            position:new v(r.x-s*l,r.y+o,r.z),scale:new v(.94,1.08,1)
        },{
            easing:"quadOut"
        }).to(.16,{
            position:new v(r.x,r.y,r.z),scale:v.ONE
        },{
            easing:"quadIn"
        })).start()
    }
    playClaimCoinFly() {
        var e=o(l().mark((function e(){
            var t,n,a,i,r,s,o;
            return l().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(n=this.getClaimCoinFlySourceNode(),a=this.getNodePositionInResultRoot(n),i=this.getNodePositionInResultRoot(this.coinInfoRoot),r=null==n||null==(t=n.getComponent(f))?void 0:t.spriteFrame){
                        e.next=6;
                        break
                    }return e.abrupt("return");
                    case 6:for(s=[],o=0; o<7;
                    o+=1)s.push(this.playSingleCoinFly(o,a,i,r));
                    return e.next=10,Promise.all(s);
                    case 10:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getClaimCoinFlySourceNode() {
        return this.isResultRedesignActive?this.findNodeByName(this.node,it):this.rewardCoinNode
    }
    playSingleCoinFly(e,t,n,a) {
        var i=this;
        return new Promise((function(r){
            var s,o,l=new c("ClaimFlyCoin_"+e);
            i.node.addChild(l),l.setPosition(t),l.addComponent(m).setContentSize(54,54);
            var u=l.addComponent(f);
            u.spriteFrame=a,u.sizeMode=f.SizeMode.CUSTOM;
            var d=null!=(s=[-72,-38,12,54,82,-16,38][e])?s:0,h=null!=(o=[34,76,96,58,18,-18,-36][e])?o:0,g=new v(t.x+d,t.y+h,0),R=new v(n.x-62,n.y,0);
            C(l).delay(.035*e).to(.18,{
                position:g,scale:new v(1.12,1.12,1)
            },{
                easing:"quadOut"
            }).to(.42,{
                position:R,scale:new v(.55,.55,1)
            },{
                easing:"quadIn"
            }).call((function(){
                l.destroy(),r()
            })).start()
        }))
    }
    getNodePositionInResultRoot(e) {
        if(!e)return v.ZERO.clone();
        for(var t=0,n=0,a=e; a&&a!==this.node;
        )t+=a.position.x,n+=a.position.y,a=a.parent;
        return new v(t,n,0)
    }
    wait(e) {
        var t=this;
        return new Promise((function(n){
            !t.isDestroyed&&t.node.isValid?t.scheduleOnce(n,e/1e3):n()
        }))
    }
    fadeInSceneCover() {
        var e=this;
        return new Promise((function(t){
            var n,a,i;
            if(!e.isDestroyed&&e.node.isValid){
                var r=new c("SceneTransitionCover");
                e.node.addChild(r);
                var s=null==(n=e.node.getComponent(m))?void 0:n.contentSize;
                r.addComponent(m).setContentSize(null!=(a=null==s?void 0:s.width)?a:Ne,null!=(i=null==s?void 0:s.height)?i:Ae),r.addComponent(f).color=new h(0,0,0,255);
                var o=r.addComponent(y);
                o.opacity=0,C(o).to(.32,{
                    opacity:255
                },{
                    easing:"quadInOut"
                }).call((function(){
                    return t()
                })).start()
            }else t()
        }))
    }
    stopTweensRecursive(e) {
        if(null!=e&&e.isValid){
            b.stopAllByTarget(e);
            var t=e.getComponent(y);
            t&&b.stopAllByTarget(t);
            for(var n,a=r(G(e)); !(n=a()).done;
            ){
                var i=n.value;
                this.stopTweensRecursive(i)
            }
        }
    }
}

const t = ResultPageController;
