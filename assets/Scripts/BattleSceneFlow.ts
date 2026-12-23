// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSceneFlow.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Node, BlockInputEvents, UIOpacity, Graphics, Color, instantiate, UITransform, view, Vec3, Label, Tween, tween, SpriteFrame, Rect, Size, Sprite, screen } from 'cc';
import { ResultPageController } from './ResultPageController';
import { UIPrefabPaths } from './UIPrefabPaths';
import { EightyOneTrialConfigLoader } from './EightyOneTrialConfigLoader';
import { EightyOneTrialRepository } from './EightyOneTrialRepository';
import { HUAGUOSHAN_DEFENSE_CHAPTER_ID, EIGHTY_ONE_TRIAL_CHAPTER_ID, BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { BattleAssetPaths } from './BattleAssetPaths';
import { loadSpriteFrameAsync } from './BattlePageNodeUtils';
import { ResourceLoadCache } from './ResourceLoadCache';
import { WechatLevelEventReporter } from './WechatLevelEventReporter';
import { GameAnalytics } from './GameAnalytics';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { WechatIaaGameplayReporter } from './WechatIaaGameplayReporter';
import { JingdongAssignmentService } from './JingdongAssignmentService';
import { BattleDynamicAssistService } from './BattleDynamicAssistService';
import { BattleRemoteControlService } from './BattleRemoteControlService';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';
import { AvatarService } from './AvatarService';

const t = asyncToGenerator;
const r = regeneratorRuntime;
const n = cclegacy;
const a = Node;
const i = BlockInputEvents;
const s = UIOpacity;
const o = Graphics;
const l = Color;
const u = instantiate;
const c = UITransform;
const d = view;
const h = Vec3;
const p = Label;
const g = Tween;
const f = tween;
const v = SpriteFrame;
const w = Rect;
const m = Size;
const R = Sprite;
const y = screen;
const x = ResultPageController;
const I = UIPrefabPaths;
const S = EightyOneTrialConfigLoader;
const C = EightyOneTrialRepository;
const P = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const T = EIGHTY_ONE_TRIAL_CHAPTER_ID;
const B = BATTLE_TEST_CHAPTER_ID;
const b = BattleAssetPaths;
const L = loadSpriteFrameAsync;
const k = ResourceLoadCache;
const F = WechatLevelEventReporter;
const A = GameAnalytics;
const O = DouyinThAnalytics;
const E = WechatIaaGameplayReporter;
const N = JingdongAssignmentService;
const z = BattleDynamicAssistService;
const M = BattleRemoteControlService;
const _ = BattleLoadoutProvider;

var W = "BattleBackgroundImage";
var D = [{from:1,to:4},{from:5,to:9},{from:10,to:13},{from:14,to:17},{from:18,to:22},{from:23,to:28},{from:29,to:34},{from:35,to:39},{from:40,to:44},{from:45,to:49},{from:50,to:53},{from:54,to:58},{from:59,to:63},{from:64,to:68},{from:69,to:72},{from:73,to:76},{from:77,to:81}];
var G = D.length;
var V = "LevelIntroTransition";
var U = .08;
var H = 1.85;
var q = [{name:"LevelIntroChaserGuai",path:"textures/battle/units/enemy_01/spriteFrame",x:-132,y:-8,width:88,height:88},{name:"LevelIntroChaserYao",path:"textures/battle/units/enemy_03/spriteFrame",x:-226,y:-24,width:92,height:92}];
var Y = [{name:"LevelIntroChaserBing",path:"textures/battle/units_hgs/xg_04/spriteFrame",x:-132,y:-8,width:88,height:88},{name:"LevelIntroChaserChong",path:"textures/battle/units_hgs/xg_03/spriteFrame",x:-226,y:-24,width:92,height:92}];
var K = [.35,1.2];

export class BattleSceneFlow {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.trialRepository=new C,this.resultPageNode=null,this.resultPageShowSerial=0,this.reportedResultKeys=new Set,this.levelIntroTransitionActive=false,this.battleBackgroundOriginalColor=null,this.deps=e,this.preloadResultPage()
    }
    createLevelIntroBaseLayer() {
        var e=this.deps.context.pageRoot.getChildByName(V);
        this.setLevelIntroBattleBackgroundTint(false);
        null==e||e.destroy();
        var t=this.getLevelIntroSize(),r=new a(V);
        this.deps.context.ensureTransform(r,t.width,t.height),r.addComponent(i),r.addComponent(s).opacity=255;
        var n=new a("LevelIntroMask");
        this.deps.context.ensureTransform(n,t.width,t.height);
        var u=n.addComponent(o);
        return u.fillColor=new l(0,0,0,255),u.rect(-t.width/2,-t.height/2,t.width,t.height),u.fill(),r.addChild(n),this.deps.context.pageRoot.addChild(r),r.setSiblingIndex(this.deps.context.getNodeChildCount(this.deps.context.pageRoot)-1),this.setLevelIntroBattleBackgroundTint(true),r
    }
    playLevelIntroTransition(_a0,_a1,_a2) {
        var e=t(r().mark((function e(t,n,a){
            var i,o,l,u,c,d,h,p,g,f,v;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===a&&(a={

                    }),null!=(i=t)&&i.isValid||(t=this.createLevelIntroBaseLayer()),t.setSiblingIndex(this.deps.context.getNodeChildCount(this.deps.context.pageRoot)-1),(u=null!=(o=t.getComponent(s))?o:t.addComponent(s)).opacity=255,c=this.getLevelIntroSize(),d=this.deps.getRunConfig(),h=this.getTrialOrder(d),p=d.chapterId===P?"无尽擂台":d.chapterId===B||d.isTestRun?"测试关卡":this.formatTrialOrder(h),e.next=11,Promise.all([this.createLevelIntroRunGroup(c.width),this.createLevelIntroBackground(t,c.width,c.height)]);
                    case 11:return g=e.sent,f=g[0],v=this.createLevelIntroTextGroup(t,p,n||"取经路上",c.width),f&&t.isValid&&t.addChild(f),null==a.onReady||a.onReady(),e.next=18,this.runLevelIntroTween(t,u,f,v,c.width,null!=(l=a.keepCoverAfterTransition)&&l);
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    destroyLevelIntroBaseLayer(e) {
        var t=null!=e&&e.isValid?e:this.deps.context.pageRoot.getChildByName(V);
        null!=t&&t.isValid&&t.destroy(),this.setLevelIntroBattleBackgroundTint(false)
    }
    setLevelIntroBattleBackgroundTint(e) {
        var t=this.deps.backgroundRoot&&this.deps.backgroundRoot.getChildByName(W),r=t&&t.getComponent(R);
        if(e){
            this.levelIntroTransitionActive||(this.levelIntroTransitionActive=true,r&&(this.battleBackgroundOriginalColor=r.color.clone(),r.color=new l(0,0,0,255)))
        }else{
            this.levelIntroTransitionActive=false,r&&this.battleBackgroundOriginalColor&&(r.color=this.battleBackgroundOriginalColor),this.battleBackgroundOriginalColor=null
        }
    }
    setupBattleBackground() {
        var e=this;
        if(this.deps.backgroundRoot){
            var t=this.getBattleBackgroundPath();
            k.loadSpriteFrame(t,(function(r,n){
                e.deps.context.isAlive()&&(!r&&n?e.applyBattleBackground(n):console.warn("[BattleSceneFlow] Failed to load battle background: "+t,r))
            }))
        }
    }
    getBattleBackgroundPath() {
        return this.deps.getRunConfig().chapterId===P?"textures/backgrounds/bg_battle_hgs/spriteFrame":""+b.backgrounds.battlePrefix+this.getBattleBackgroundId()+"/spriteFrame"
    }
    getBattleBackgroundId() {
        var e=this.deps.getRunConfig(),t=this.getTrialOrder(e),r=D.findIndex((function(e){
            return t>=e.from&&t<=e.to
        }));
        return r>=0?String(r+1).padStart(2,"0"):String((t-1)%G+1).padStart(2,"0")
    }
    loadCurrentTrialTitle() {
        var e=t(r().mark((function e(){
            var t,n,a;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if((t=this.deps.getRunConfig()).chapterId!==B){
                        e.next=3;
                        break
                    }return e.abrupt("return","技能测试关");
                    case 3:if(t.chapterId!==P){
                        e.next=5;
                        break
                    }return e.abrupt("return","花果山擂台赛");
                    case 5:return n=this.getTrialOrder(t),e.prev=6,e.t0=this.trialRepository,e.next=10,S.loadAll();
                    case 10:return e.t1=e.sent,e.t0.load.call(e.t0,e.t1),a=t.trialId?this.trialRepository.getById(t.trialId):this.trialRepository.getByOrder(n),e.abrupt("return",a.title);
                    case 16:return e.prev=16,e.t2=e.catch(6),console.warn("[BattleSceneFlow] Failed to load current trial title.",e.t2),e.abrupt("return","第"+n+"难");
                    case 20:case"end":return e.stop()
                }
            }),e,this,[[6,16]])
        })));

        return e.apply(this,arguments)
    }
    showResultPage(e,t) {
        var r=++this.resultPageShowSerial;
        this.showResultPageWithPreparedRewards(r,e,t)
    }
    showResultPageWithPreparedRewards(_a0,_a1,_a2) {
        var e=t(r().mark((function e(t,n,a){
            var i,s;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return i=this.prepareWeaponFragmentRewards(n,a),e.next=3,this.prepareAvatarFragmentReward(n,a);
                    case 3:if(s=e.sent,t===this.resultPageShowSerial&&this.deps.context.isAlive()){
                        e.next=6;
                        break
                    }return e.abrupt("return");
                    case 6:if(!this.shouldPlayBossDefeatBreakBeforeResult(n)){
                        e.next=9;
                        break
                    }return this.showResultPageAfterBossDefeatBreak(t,n,a,i,s),e.abrupt("return");
                    case 9:this.showResultPageAfterWeaponFragmentTips(t,n,a,i,s);
                    case 10:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    showResultPageAfterBossDefeatBreak(_a0,_a1,_a2,_a3,_a4) {
        var e=t(r().mark((function e(t,n,a,i,s){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,this.playBossDefeatBreakEffectSafely();
                    case 2:if(t===this.resultPageShowSerial&&this.deps.context.isAlive()){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:return e.next=6,this.presentWeaponFragmentRewards(i);
                    case 6:if(t===this.resultPageShowSerial&&this.deps.context.isAlive()){
                        e.next=8;
                        break
                    }return e.abrupt("return");
                    case 8:this.showResultPageNow(n,a,i,s);
                    case 9:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    shouldPlayBossDefeatBreakBeforeResult(e) {
        return"win"===e&&!this.resultPageNode&&!!this.deps.playBossDefeatBreakEffect
    }
    playBossDefeatBreakEffectSafely() {
        var e=t(r().mark((function e(){
            var t,n;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,null==(t=(n=this.deps).playBossDefeatBreakEffect)?void 0:t.call(n);
                    case 3:e.next=8;
                    break;
                    case 5:e.prev=5,e.t0=e.catch(0),console.warn("[BattleSceneFlow] Failed to play boss defeat break effect.",e.t0);
                    case 8:case"end":return e.stop()
                }
            }),e,this,[[0,5]])
        })));

        return e.apply(this,arguments)
    }
    showResultPageNow(e,t,r,n) {
        var a,i=this,s=this.deps.getRunConfig(),o=null!=(a=t.trialOrder)?a:this.getTrialOrder(s);
        this.loadCurrentTrialTitle().then((function(r){
            var n,a;
            F.reportBattleExit({
                trialOrder:o,trialId:null!=(n=t.trialId)?n:s.trialId,levelName:r,chapterId:t.chapterId,isTestRun:!0===t.isTestRun||!0===s.isTestRun,result:e,clearedThisRun:t.clearedThisRun,totalWaves:t.totalWaves,waveIndex:t.waveIndex,elapsedSeconds:null==(a=t.statistics)?void 0:a.elapsedSeconds
            }),i.reportResultAnalyticsOnce(e,t,r)
        }));
        var l=function(a){
            var o,l,u,c,d,h;
            null==(o=a.getComponent(x))||o.setup(e,t.rewardGold,{
                chapterId:t.chapterId,difficulty:t.difficulty,trialId:null!=(l=t.trialId)?l:s.trialId,trialOrder:null!=(u=t.trialOrder)?u:i.getTrialOrder(s),currentCycle:s.currentCycle,isTestRun:!0===t.isTestRun||!0===s.isTestRun,clearedThisRun:t.clearedThisRun,totalWaves:t.totalWaves,battleBackgroundPath:i.getBattleBackgroundPath(),elapsedSeconds:null!=(c=null==(d=t.statistics)?void 0:d.elapsedSeconds)?c:0,rewardCap:!0===s.directPlayPreviewOnly?0:s.chapterId===P?200:void 0,loadoutSnapshot:s.loadoutSnapshot,damageSources:null==(h=t.statistics)?void 0:h.damageSources,directPlayPreviewOnly:!0===s.directPlayPreviewOnly||void 0,preserveMainlineProgress:!0===s.preserveMainlineProgress||void 0,weaponRewardResult:r,avatarRewardResult:n
            },i.deps.returnToLobbyAfterResult)
        };
        this.resultPageNode?l(this.resultPageNode):this.loadResultPagePrefab((function(e,t){
            if(i.deps.context.isAlive())if(!e&&t)if(i.resultPageNode)l(i.resultPageNode);
            else{
                var r=u(t);
                i.deps.context.pageRoot.addChild(r),i.resultPageNode=r,l(r)
            }else console.error("[BattleSceneFlow] Failed to load ResultPage prefab.",e)
        }))
    }
    prepareWeaponFragmentRewards(e,t) {
        var r,n,a=this.deps.getRunConfig(),i=t.chapterId===P||a.chapterId===P;
        return"win"===e||i?!0===t.isTestRun||!0===a.isTestRun||!0===a.directPlayPreviewOnly?null:i?_.grantHuaguoshanDefenseWeaponFragmentRewards(t.clearedThisRun):t.chapterId!==T&&a.chapterId!==T?null:(null!=(r=t.trialId)?r:a.trialId)?_.grantTrialWeaponFragmentAttemptRewards(null!=(n=t.trialOrder)?n:this.getTrialOrder(a)):null:null
    }
    prepareAvatarFragmentReward(_a0,_a1) {
        var e=t(r().mark((function e(t,n){
            var a;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if("win"===t){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:if(a=this.deps.getRunConfig(),!0!==n.isTestRun&&!0!==a.isTestRun&&n.chapterId!==B&&a.chapterId!==B&&!0!==a.directPlayPreviewOnly){
                        e.next=5;
                        break
                    }return e.abrupt("return",null);
                    case 5:return e.prev=5,e.next=8,_.grantSuccessfulBattleAvatarFragmentReward();
                    case 8:return e.abrupt("return",e.sent);
                    case 11:return e.prev=11,e.t0=e.catch(5),console.warn("[BattleSceneFlow] Failed to grant avatar fragment reward.",e.t0),e.abrupt("return",null);
                    case 15:case"end":return e.stop()
                }
            }),e,this,[[5,11]])
        })));

        return e.apply(this,arguments)
    }
    showResultPageAfterWeaponFragmentTips(_a0,_a1,_a2,_a3,_a4) {
        var e=t(r().mark((function e(t,n,a,i,s){
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,this.presentWeaponFragmentRewards(i);
                    case 2:if(t===this.resultPageShowSerial&&this.deps.context.isAlive()){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:this.showResultPageNow(n,a,i,s);
                    case 5:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    presentWeaponFragmentRewards(_a0) {
        var e=t(r().mark((function e(t){
            var n,a,i=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(0!==(a=null!=(n=null==t?void 0:t.rewards.filter((function(e){
                        return e.fragmentsAdded>0
                    })))?n:[]).length){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:return a.forEach((function(e,t){
                        i.deps.context.scheduleOnce((function(){
                            i.deps.context.isAlive()&&(null==i.deps.showWeaponFragmentRewardTip||i.deps.showWeaponFragmentRewardTip(e))
                        }),.45*t)
                    })),e.next=6,this.wait(.95+.45*(a.length-1));
                    case 6:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    wait(e) {
        var t=this;
        return new Promise((function(r){
            t.deps.context.scheduleOnce(r,Math.max(0,e))
        }))
    }
    reportResultAnalyticsOnce(e,t,r) {
        var n,a,i,s,o=[e,null!=(n=t.trialId)?n:"",null!=(a=t.trialOrder)?a:"",t.currentTotalWave,null!=(i=null==(s=t.statistics)?void 0:s.elapsedSeconds)?i:""].join(":");
        this.reportedResultKeys.has(o)||(this.reportedResultKeys.add(o),O.trackExitLevel("win"===e?O.EXIT_TYPES.SUCCESS:O.EXIT_TYPES.FAIL,{
            runConfig:this.deps.getRunConfig(),snapshot:t,levelName:r
        }),A.trackLevelResult({
            runConfig:this.deps.getRunConfig(),snapshot:t,levelName:r,source:"battle_result",result:e
        }),E.reportLevelResult(e,{
            runConfig:this.deps.getRunConfig(),snapshot:t,map:t.map,levelName:r
        }),N.reportFirstTrialClear({
            state:e,runConfig:this.deps.getRunConfig(),snapshot:t
        }),A.trackBattleItemSummary({
            runConfig:this.deps.getRunConfig(),snapshot:t,levelName:r,source:"battle_result"
        }),this.recordDynamicAssistBattleResult(e,t))
    }
    recordDynamicAssistBattleResult(e,t) {
        var r,n,a=this.deps.getRunConfig();
        !0!==t.isTestRun&&!0!==a.isTestRun&&a.chapterId!==B&&a.chapterId!==P&&!0!==a.directPlayPreviewOnly&&!0!==a.preserveMainlineProgress&&(M.recordBattleResult({
            trialOrder:null!=(r=t.trialOrder)?r:this.getTrialOrder(a),dynamicAssist:a.dynamicAssist,remoteControl:a.remoteControl
        },e),"win"===e&&M.refreshPolicy("battle_clear"),z.recordBattleResult({
            trialOrder:null!=(n=t.trialOrder)?n:this.getTrialOrder(a),result:e,progressPercent:this.calculateProgressPercent(t)
        }))
    }
    calculateProgressPercent(e) {
        var t=Number(e.totalWaves)||0;
        if(t<=0)return 0;
        var r=Math.max(0,Number(e.clearedThisRun)||0);
        return Math.round(r/t*1e3)/10
    }
    preloadResultPage() {
        var e=this;
        k.loadPrefab(I.pages.result,(function(t){
            t&&e.deps.context.isAlive()&&console.warn("[BattleSceneFlow] Failed to preload ResultPage prefab.",t)
        }))
    }
    loadResultPagePrefab(e,t) {
        var r=this;
        void 0===t&&(t=0),k.loadPrefab(I.pages.result,(function(n,a){
            if(n||!a)if(t>=K.length||!r.deps.context.isAlive())e(null!=n?n:new Error("[BattleSceneFlow] ResultPage prefab not found."),null);
            else{
                var i=K[t];
                console.warn("[BattleSceneFlow] ResultPage prefab load failed, retrying in "+i+"s.",n),r.deps.context.scheduleOnce((function(){
                    r.loadResultPagePrefab(e,t+1)
                }),i)
            }else e(null,a)
        }))
    }
    getTrialOrder(e) {
        return Math.max(1,Math.floor(Number(e.trialOrder)||1))
    }
    getLevelIntroSize() {
        var e,t,r=this.deps.context.pageRoot.getComponent(c),n=d.getVisibleSize(),a=this.getWideScreenReferenceWidth();
        return{
            width:Math.max(720,a,n.width,null!=(e=null==r?void 0:r.width)?e:720,720),height:Math.max(1800,n.height,null!=(t=null==r?void 0:r.height)?t:0,1560)
        }
    }
    createLevelIntroTextGroup(e,t,r,n) {
        var i;
        null==(i=e.getChildByName("LevelIntroTextGroup"))||i.destroy();
        var o=new a("LevelIntroTextGroup");
        return this.deps.context.ensureTransform(o,n,180),o.setPosition(new h(n/2+260,0,0)),o.addComponent(s).opacity=0,e.addChild(o),this.createLevelIntroLabel(o,"LevelIntroTrialLabel",t,126,36,new l(255,235,190,255),n),this.createLevelIntroLabel(o,"LevelIntroTitleLabel",r,54,58,new l(245,229,204,255),n),o
    }
    createLevelIntroLabel(e,t,r,n,i,s,o) {
        var u;
        null==(u=e.getChildByName(t))||u.destroy();
        var c=new a(t);
        this.deps.context.ensureTransform(c,o,i+18),c.setPosition(new h(0,n,0));
        var d=c.addComponent(p);
        d.string=r,d.fontSize=i,d.lineHeight=i+8,d.color=s,d.horizontalAlign=p.HorizontalAlign.CENTER,d.verticalAlign=p.VerticalAlign.CENTER,this.deps.context.setLabelOutline(d,4,new l(0,0,0,255)),e.addChild(c)
    }
    createLevelIntroBackground(_a0,_a1,_a2) {
        var e=t(r().mark((function e(t,n,i){
            var s,o,l,u,c,d,p,g,f;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return null==(s=t.getChildByName("LevelIntroBackground"))||s.destroy(),o=this.getLevelIntroBackgroundPath(),e.next=4,L(o,"[BattleSceneFlow] Failed to load level intro background");
                    case 4:if((l=e.sent)&&this.deps.context.isAlive()&&t.isValid){
                        e.next=7;
                        break
                    }return e.abrupt("return");
                    case 7:u=new a("LevelIntroBackground"),c=this.getLevelIntroBackgroundSourceSize(l),d=Math.max(n/c.width,i/c.height),p=c.width*d,g=c.height*d,u.setPosition(new h(0,0,0)),(f=u.addComponent(R)).sizeMode=R.SizeMode.CUSTOM,f.spriteFrame=l,this.deps.context.ensureTransform(u,p,g),t.addChild(u),u.setSiblingIndex(1);
                    case 19:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getLevelIntroBackgroundPath() {
        return this.deps.getRunConfig().chapterId===P?"textures/backgrounds/bg_battle04/spriteFrame":"textures/backgrounds/loading/spriteFrame"
    }
    getLevelIntroBackgroundSourceSize(e) {
        return{
            width:e.originalSize.width||e.rect.width||720,height:e.originalSize.height||e.rect.height||1560
        }
    }
    createLevelIntroRunGroup(_a0) {
        var e=t(r().mark((function e(t){
            var n,i,s,o,l,u,c,d;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,L(this.getLevelIntroRunSpritePath(),"[BattleSceneFlow] Failed to load sprite frame");
                    case 2:if((s=e.sent)&&this.deps.context.isAlive()){
                        e.next=5;
                        break
                    }return e.abrupt("return",null);
                    case 5:return o=this.getLevelIntroRunFrames(s),l=this.getLevelIntroRunVisualSize(null!=(n=o[0])?n:s),u=new a("LevelIntroRunGroup"),this.deps.context.ensureTransform(u,l.width+340,l.height),u.setPosition(new h(-t/2-340,-164,0)),e.next=12,this.createLevelIntroChasers(u);
                    case 12:return c=new a("LevelIntroTangSeng"),this.deps.context.ensureTransform(c,l.width,l.height),c.setPosition(new h(0,0,0)),(d=c.addComponent(R)).spriteFrame=null!=(i=o[0])?i:s,d.sizeMode=R.SizeMode.CUSTOM,d.trim=!1,this.startLevelIntroRunFrameLoop(c,d,o),u.addChild(c),e.abrupt("return",u);
                    case 22:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getLevelIntroRunSpritePath() {
        return this.deps.getRunConfig().chapterId===P?"textures/battle/units_hgs/houzi_run/spriteFrame":(AvatarService.getSelectedSkinRunSheetPath()||"textures/ui/common/ts_run/spriteFrame")
    }
    getLevelIntroRunFrames(e) {
        return this.deps.getRunConfig().chapterId!==P?this.createFullGridSequenceFrames(e,6,1):this.createFullGridSequenceFrames(e,3,1)
    }
    getLevelIntroRunVisualSize(e) {
        return this.deps.getRunConfig().chapterId!==P?{
            width:142,height:195
        }:{
            width:e.originalSize.width||e.rect.width||142,height:e.originalSize.height||e.rect.height||195
        }
    }
    startLevelIntroRunFrameLoop(e,t,r) {
        if(!(r.length<=1)){
            var n=0;
            e.once(a.EventType.NODE_DESTROYED,(function(){
                return g.stopAllByTarget(t)
            })),f(t).repeatForever(f(t).delay(.12).call((function(){
                t.isValid&&e.isValid&&(n=(n+1)%r.length,t.spriteFrame=r[n])
            }))).start()
        }
    }
    createFullGridSequenceFrames(e,t,r) {
        var n,a,i=[];
        if(t<=0||r<=0)return i;
        for(var s=((null==(n=e.texture)?void 0:n.width)||e.originalSize.width||e.rect.width)/t,o=((null==(a=e.texture)?void 0:a.height)||e.originalSize.height||e.rect.height)/r,l=0; l<r;
        l+=1)for(var u=0; u<t;
        u+=1){
            var c=new v;
            c.texture=e.texture,c.rect=new w(u*s,l*o,s,o),c.originalSize=new m(s,o),c.packable=!1,i.push(c)
        }return i
    }
    createLevelIntroChasers(_a0) {
        var e=t(r().mark((function e(n){
            var i=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,Promise.all(this.getLevelIntroChaserConfigs().map(t(r().mark((function e(t){
                        var s,o,l;
                        return r().wrap((function(e){
                            for(; ;
                            )switch(e.prev=e.next){
                                case 0:return e.next=2,L(t.path,"[BattleSceneFlow] Failed to load chaser sprite frame");
                                case 2:if((s=e.sent)&&i.deps.context.isAlive()&&n.isValid){
                                    e.next=5;
                                    break
                                }return e.abrupt("return");
                                case 5:o=new a(t.name),i.deps.context.ensureTransform(o,t.width,t.height),o.setPosition(new h(t.x,t.y,0)),(l=o.addComponent(R)).spriteFrame=s,l.sizeMode=R.SizeMode.CUSTOM,n.addChild(o);
                                case 12:case"end":return e.stop()
                            }
                        }),e)
                    })))));
                    case 2:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    getLevelIntroChaserConfigs() {
        return this.deps.getRunConfig().chapterId===P?Y:q
    }
    runLevelIntroTween(e,t,r,n,a,i) {
        var o=this;
        return new Promise((function(l){
            if(e.isValid&&t.isValid){
                var u=function(){
                    if(i)return o.clearLevelIntroPresentation(e),t.opacity=255,void l();
                    e.isValid&&e.destroy(),o.setLevelIntroBattleBackgroundTint(false),l()
                };
                if(i?f(t).delay(2.23).call(u).start():f(t).delay(1.9300000000000002).to(.3,{
                    opacity:0
                },{
                    easing:"quadInOut"
                }).call(u).start(),null!=r&&r.isValid&&f(r).delay(U).to(H,{
                    position:new h(a/2+360,-164,0)
                },{
                    easing:"quadInOut"
                }).start(),null!=n&&n.isValid){
                    var c,d=null!=(c=n.getComponent(s))?c:n.addComponent(s);
                    g.stopAllByTarget(n),g.stopAllByTarget(d),f(d).delay(.02).to(.38*.65,{
                        opacity:255
                    },{
                        easing:"quadOut"
                    }).start(),f(n).delay(.02).to(.38,{
                        position:new h(0,0,0)
                    },{
                        easing:"backOut"
                    }).start()
                }
            }else l()
        }))
    }
    clearLevelIntroPresentation(e) {
        var t,r;
        null==(t=e.getChildByName("LevelIntroTextGroup"))||t.destroy(),null==(r=e.getChildByName("LevelIntroRunGroup"))||r.destroy()
    }
    formatTrialOrder(e) {
        return"第"+this.formatChineseNumber(Math.max(1,Math.floor(e)))+"难"
    }
    formatChineseNumber(e) {
        var t=["零","一","二","三","四","五","六","七","八","九"];
        if(e<=10)return 10===e?"十":t[e];
        if(e<20)return"十"+t[e%10];
        if(e<100){
            var r=e%10;
            return t[Math.floor(e/10)]+"十"+(r>0?t[r]:"")
        }return String(e)
    }
    applyBattleBackground(e) {
        var t,r,n,i,s,o=this.deps.backgroundRoot;
        if(o){
            var l=this.deps.context.pageRoot.getComponent(c),u=null!=(t=o.getComponent(c))?t:o.addComponent(c),p=d.getVisibleSize(),g=this.getWideScreenReferenceWidth(),f=Math.max(720,g,p.width,null!=(r=null==l?void 0:l.contentSize.width)?r:0,u.contentSize.width),v=p.width>p.height?p.height:Math.max(1560,p.height,null!=(n=null==l?void 0:l.contentSize.height)?n:0,u.contentSize.height);
            u.setContentSize(f,v);
            var w=o.getChildByName(W);
            w||(w=new a(W),o.addChild(w)),w.setPosition(new h(0,0,0));
            var m=null!=(i=w.getComponent(c))?i:w.addComponent(c),y=null!=(s=w.getComponent(R))?s:w.addComponent(R);
            y.sizeMode=R.SizeMode.CUSTOM,y.spriteFrame=e,y.color=new Color(150,150,150,255),this.levelIntroTransitionActive&&(this.battleBackgroundOriginalColor=y.color.clone(),y.color=new Color(0,0,0,255)),m.setContentSize(f,v),w.setSiblingIndex(0)
        }
    }
    getWideScreenReferenceWidth() {
        var e=y.windowSize;
        if(e.width>0&&e.height>0)return e.width/e.height*1280;
        var t=d.getVisibleSize();
        return t.width>0&&t.height>0?t.width/t.height*1280:720
    }
}

const e = BattleSceneFlow;
