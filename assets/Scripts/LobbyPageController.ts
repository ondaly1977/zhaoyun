// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LobbyPageController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Label, Node, Sprite, director, Director, UITransform, view, instantiate, sys, input, Input, Button, Graphics, Vec3, UIOpacity, Tween, tween, BlockInputEvents, SpriteFrame, Rect, Size, Component } from 'cc';
import { AppStartupPreloader } from './AppStartupPreloader';
import { GameFlowState } from './GameFlowState';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { RunFlowController } from './RunFlowController';
import { COIN_CHANGED_EVENT, CoinService } from './CoinService';
import { COIN2_CHANGED_EVENT } from './Coin2Service';
import { BlessingWheelService } from './BlessingWheelService';
import { CLOUD_SAVE_RESTORED_EVENT, CloudSaveService } from './CloudSaveService';
import { DailyRunService, DAILY_RUN_CHANGED_EVENT } from './DailyRunService';
import { DailyResetService } from './DailyResetService';
import { DEITY_LEVELS_CHANGED_EVENT, DeityUpgradeService } from './DeityUpgradeService';
import { GameSettingsService } from './GameSettingsService';
import { MoneyTreeService } from './MoneyTreeService';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';
import { ShopItemService } from './ShopItemService';
import { AVATAR_SYSTEM_CHANGED_EVENT, AvatarService } from './AvatarService';
import { WEAPON_INVENTORY_CHANGED_EVENT, WeaponInventoryService } from './WeaponInventoryService';
import { ExpiredShopItemRetentionService } from './ExpiredShopItemRetentionService';
import { StaminaService, STAMINA_CHANGED_EVENT } from './StaminaService';
import { EightyOneTrialConfigLoader } from './EightyOneTrialConfigLoader';
import { EightyOneTrialRepository } from './EightyOneTrialRepository';
import { PopupService } from './PopupService';
import { LobbyTitleRouteView } from './LobbyTitleRouteView';
import { DouyinFeedRevisitService } from './DouyinFeedRevisitService';
import { shouldAutoStartDouyinCustomerAcquisitionFromLobby, shouldFastStartDouyinCustomerAcquisitionFromVisibleLobby } from './DouyinCustomerAcquisitionFlow';
import { isDirectPlayCustomerAcquisitionFirstVisibleLevelAvailable, getDirectPlayCustomerAcquisitionStart } from './DirectPlayCustomerAcquisitionFlow';
import { PlatformSDK } from './PlatformSDK';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { AudioManager } from './AudioManager';
import { GlobalEventBus } from './EventBus';
import { safeOff, getNodeChildren, getNodeChildCount } from './NodeChildren';
import { isEditorOrDevelopmentRuntime, isEditorPrefabEditing } from './EditorRuntimeGuard';
import { resetRuntimeEditorNodeIds } from './RuntimeNodeIds';
import { BattleEntryLoadingIndicator } from './BattleEntryLoadingIndicator';
import { ResourceLoadCache } from './ResourceLoadCache';
import { SidebarRewardController } from './SidebarRewardController';
import { DouyinFollowController } from './DouyinFollowController';
import { DesktopShortcutController } from './DesktopShortcutController';
import { GameCenterController } from './GameCenterController';
import { resolveLobbyLogoSpritePath } from './LobbyLogoAssets';
import { PlaythroughHudView } from './PlaythroughHudView';
import { PlaythroughRankingEntryController } from './PlaythroughRankingEntryController';
import { showLobbyRedPointNotice, hideLobbyRedPointNotice } from './LobbyRedPointNotice';
import { applySpriteFrameFullCanvas, applySpriteFrameAspectFit } from './SpriteFrameFit';
import { HuaguoshanDefenseEntryController } from './HuaguoshanDefenseEntryController';
import { isAvatarSystemEnabled, isForceLobbyOnStartupEnabled, isLobbyExtraEntriesEnabled, isMoneyTreeEnabled, isShopEnabled } from './ReleaseFeatureFlags';
import { CreatorProgressService, isCreatorModeEnabled, CREATOR_MAX_CYCLE } from './CreatorProgressService';
const { ccclass, property } = _decorator;

const n = inheritsLoose;
const i = initializerDefineProperty;
const a = assertThisInitialized;
const r = createForOfIteratorHelperLoose;
const o = asyncToGenerator;
const s = regeneratorRuntime;
const l = cclegacy;
const u = _decorator;
const h = Color;
const d = Label;
const c = Node;
const p = Sprite;
const m = director;
const y = Director;
const f = UITransform;
const b = view;
const g = instantiate;
const C = sys;
const v = input;
const S = Input;
const T = Button;
const L = Graphics;
const B = Vec3;
const k = UIOpacity;
const w = Tween;
const R = tween;
const N = BlockInputEvents;
const x = SpriteFrame;
const P = Rect;
const F = Size;
const A = Component;
const M = AppStartupPreloader;
const E = GameFlowState;
const I = EIGHTY_ONE_TRIAL_MAX_ORDER;
const WEB_LEVEL_SELECTOR_MAX_ORDER = 2;
const V = RunFlowController;
const O = COIN_CHANGED_EVENT;
const D = CoinService;
const z = COIN2_CHANGED_EVENT;
const H = BlessingWheelService;
const W = CLOUD_SAVE_RESTORED_EVENT;
const _ = CloudSaveService;
const G = DailyRunService;
const q = DAILY_RUN_CHANGED_EVENT;
const U = DailyResetService;
const X = DEITY_LEVELS_CHANGED_EVENT;
const Y = DeityUpgradeService;
const K = GameSettingsService;
const Z = MoneyTreeService;
const J = PlayerRecordService;
const j = PlayerSaveService;
const Q = ShopItemService;
const $ = AVATAR_SYSTEM_CHANGED_EVENT;
const tt = AvatarService;
const et = WEAPON_INVENTORY_CHANGED_EVENT;
const nt = WeaponInventoryService;
const it = ExpiredShopItemRetentionService;
const at = StaminaService;
const rt = STAMINA_CHANGED_EVENT;
const ot = EightyOneTrialConfigLoader;
const st = EightyOneTrialRepository;
const lt = PopupService;
const ut = LobbyTitleRouteView;
const ht = DouyinFeedRevisitService;
const dt = shouldAutoStartDouyinCustomerAcquisitionFromLobby;
const ct = shouldFastStartDouyinCustomerAcquisitionFromVisibleLobby;
const pt = isDirectPlayCustomerAcquisitionFirstVisibleLevelAvailable;
const mt = getDirectPlayCustomerAcquisitionStart;
const yt = PlatformSDK;
const ft = DouyinThAnalytics;
const bt = AudioManager;
const gt = GlobalEventBus;
const Ct = safeOff;
const vt = getNodeChildren;
const St = getNodeChildCount;
const Tt = isEditorOrDevelopmentRuntime;
const Lt = isEditorPrefabEditing;
const Bt = resetRuntimeEditorNodeIds;
const kt = BattleEntryLoadingIndicator;
const wt = ResourceLoadCache;
const Rt = SidebarRewardController;
const Nt = DouyinFollowController;
const xt = DesktopShortcutController;
const Pt = GameCenterController;
const Ft = resolveLobbyLogoSpritePath;
const At = PlaythroughHudView;
const Mt = PlaythroughRankingEntryController;
const Et = showLobbyRedPointNotice;
const It = hideLobbyRedPointNotice;
const Vt = applySpriteFrameFullCanvas;
const Ot = applySpriteFrameAspectFit;
const Dt = HuaguoshanDefenseEntryController;
const zt = isAvatarSystemEnabled;
const Ht = isMoneyTreeEnabled;
const Wt = CreatorProgressService;
const _t = isCreatorModeEnabled;
const Gt = CREATOR_MAX_CYCLE;

var qt;
var Ut;
var Xt;
var Yt;
var Kt;
var Zt;
var Jt;
var jt;
var Qt;
var $t;
var te;
var ee;
var ne;
var ie;
var ae;
var re;
var oe;
var se;
var le;
var ue;
var he;
var de = u.ccclass;
var ce = u.property;
var pe = 2042;
var me = 1560;
var ye = 720;
var fe = "textures/backgrounds/loby_top/spriteFrame";
var be = "textures/backgrounds/loby_bottom/spriteFrame";
var ge = 1054;
var Ce = "BackgroundBottom";
var ve = "BackgroundTopLoopSegment";
var Se = "BackgroundBottomLoopSegment";
var Te = "LobbyLandmarkRoot";
var Le = [{spritePath:"textures/backgrounds/loby_text_3/spriteFrame",offsetX:760,y:222,scale:.86},{spritePath:"textures/backgrounds/loby_text_4/spriteFrame",offsetX:2120,y:230,scale:.8},{spritePath:"textures/backgrounds/loby_text_5/spriteFrame",offsetX:3480,y:218,scale:.84}];
var Be = "LobbyCraneRoot";
var ke = "textures/backgrounds/bird/spriteFrame";
var we = .07;
var Re = Math.round(3696/68);
var Ne = [{startX:-22,startY:22,endX:-84,endY:18,scale:.95,duration:.68,delay:0},{startX:16,startY:-6,endX:-34,endY:36,scale:.7,duration:.74,delay:.06},{startX:-8,startY:-26,endX:16,endY:-20,scale:1.08,duration:.7,delay:.12},{startX:30,startY:16,endX:58,endY:24,scale:.8,duration:.78,delay:.18},{startX:-34,startY:2,endX:88,endY:-8,scale:.98,duration:.72,delay:.24}];
var xe = Array.from({length:9},(function(t,e){return"textures/backgrounds/run/"+(e+1)+"/spriteFrame"}));
var Pe = "MasterShadow";
var Fe = "MasterChaserRoot";
var Ae = ["Logo","MasterTalk",Pe,Fe,"Master"];
var Me = [{label:"怪",path:"textures/battle/units/enemy_01/spriteFrame",x:-160,y:-178,width:98,height:98,scale:1,delay:0},{label:"妖",path:"textures/battle/units/enemy_03/spriteFrame",x:-258,y:-205,width:98,height:98,scale:1,delay:.26}];
var Ee = "textures/ui/common/bg_black01/spriteFrame";
var Ie = new h(255,244,218,255);
var Ve = "textures/ui/common/tipsbg02/spriteFrame";
var Oe = 400;
var De = 57;
var ze = .94;
var He = .14;
var We = new h(176,86,82,255);
var _e = new h(0,0,0,255);
var Ge = "textures/ui/common/pantao/spriteFrame";
var qe = new h(255,246,206,255);
var Ue = .85;
var Xe = "LobbyAvatarEntry";
var Ye = "AnnouncementButton";
var Ke = "AnnouncementIcon";
var Ze = "AnnouncementRedPoint";
var Je = "textures/ui/common/redpoint/spriteFrame";
var je = "cdyyg_lobby_announcement_read_20260825_huaguoshan_avatar";
var Qe = .18;
var $e = "JingdongLobbyAgeIcon";
var tn = "WheelButton";
var en = "WheelRedPoint";
var nn = "ShopButton";
var an = "ShopRedPoint";
var rn = "DeityAtlasButton";
var on = "DeityAtlasRedPoint";
var sn = "BagButton";
var ln = "BagRedPoint";
var un = ["ShopIcon","DeityAtlasIcon","BagIcon","WheelIcon","MoneyTreeIcon"];
var hn = "TestBattleButton";
var dn = 150;
var cn = 56;
var pn = "TestTrialButtonRoot";
var mn = "SecondCycleTestButton";
var yn = dn;
var fn = cn;
var bn = ["StartButton","ShopButton",rn,sn,"WheelButton",Ye,"MoneyTreeButton","StaminaRoot","StaminaAddButton","PauseButton",Xe,hn,pn];
var LOBBY_EXTRA_ENTRY_NODES = ["ShopButton","DeityAtlasButton","BagButton","WheelButton","MoneyTreeButton","AnnouncementButton","DesktopShortcutEntry","PlaythroughRankingEntry"];

@ccclass('LobbyPageController')
export class LobbyPageController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Label)
    staminaLabel: Label = null;
    @property(Label)
    coinLabel: Label = null;
    @property(Node)
    startButton: Node = null;
    @property(Node)
    staminaRoot: Node = null;
    @property(Node)
    background: Node = null;
    @property(Node)
    master: Node = null;
    @property(Node)
    masterTalk: Node = null;
    @property(Node)
    energyFlyRoot: Node = null;
    @property(Sprite)
    logoSprite: Sprite = null;
    constructor() {
        super();
        const e = this;
        this.isStarting=!1,this.isStartSprint=!1,this.chapterProgressLabel=null,this.trialRepository=new st,this.titleRoute=new ut({
            isDestroyed:function(){
                return e.isDestroyed
            },getCurrentCycle:function(){
                return e.getDisplayedCycle()
            },getCurrentTrialOrder:function(){
                return e.getDisplayedTrialOrder()
            },getTrialTitle:function(t){
                return e.getTrialTitle(t)
            }
        }),this.playthroughHudView=new At({
            getParent:function(){
                return e.node
            },getCurrentCycle:function(){
                return e.getDisplayedCycle()
            },isAlive:function(){
                return!e.isDestroyed&&e.node.isValid
            },getRootPosition:function(){
                return e.getLobbyPlaythroughHudPosition()
            }
        }),this.trialConfigLoaded=!1,this.masterFrames=[],this.masterFrameTimer=0,this.masterFrameIndex=0,this.masterRunSheetPath="",this.masterRunSheetLoadSerial=0,this.chaserRoot=null,this.chaserNodes=[],this.chaserShadows=[],this.masterShadow=null,this.backgroundLayers=[{
            key:"top",spritePath:fe,sourceHeight:875,verticalOffset:342.5,scrollSpeed:28,segmentNodePrefix:ve,baseNode:null,segments:[],scrollOffset:0,loopWidth:0,segmentWidth:0,segmentStartX:0
        },{
            key:"bottom",spritePath:be,sourceHeight:ge,verticalOffset:-253,scrollSpeed:42,segmentNodePrefix:Se,baseNode:null,segments:[],scrollOffset:0,loopWidth:0,segmentWidth:0,segmentStartX:0
        }],this.lobbyLandmarkRoot=null,this.lobbyLandmarkTrackLoopCount=0,this.lobbyLandmarkBaseScale=Number.NaN,this.lobbyLandmarkNodes=[],this.lobbyCraneRoot=null,this.lobbyCraneFrames=[],this.lobbyCraneStates=[],this.lobbyCraneSpawnTimer=0,this.lobbyCraneSerial=0,this.isLayeredLobbyBackgroundReady=!1,this.backgroundLayoutWidth=0,this.backgroundLayoutHeight=0,this.activeBackgroundLayersScratch=[],this.backgroundVisibleSizeScratch={
            width:0,height:0
        },this.chaserRunTime=0,this.isDestroyed=!1,this.startTransitionCover=null,this.battleEntryLoadingIndicator=new kt({
            getCover:function(){
                return e.startTransitionCover
            },isAlive:function(){
                return!e.isDestroyed&&e.node.isValid
            },scheduleOnce:function(t,n){
                return e.scheduleOnce(t,n)
            },unschedule:function(t){
                return e.unschedule(t)
            }
        }),this.masterTalkMotionState=null,this.masterShadowBreathState=null,this.masterShadowOpacity=null,this.chaserShadowSpriteFrame=null,this.masterMotionTime=0,this.masterBreathTime=0,this.testBattleButton=null,this.testTrialButtonRoot=null,this.testStaminaButton=null,this.avatarEntryNode=null,this.avatarIconSprite=null,this.avatarIconFramePath="",this.hiddenResetTapCount=0,this.hiddenResetFirstTapAt=0,this.staminaInsufficientTipNode=null,this.staminaInsufficientTipSerial=0,this.staminaCostTipNode=null,this.staminaCostTipSerial=0,this.douyinCustomerAcquisitionFastStartDisposer=null,this.staminaChangeHandler=function(){
            return e.refresh()
        },this.dailyRunChangeHandler=function(){
            return e.refresh()
        },this.cloudSaveRestoredHandler=function(){
            e.refresh(),e.refreshMasterSkinSequence()
        },this.coinChangeHandler=function(){
            return e.refresh()
        },this.coin2ChangeHandler=function(){
            return e.refresh()
        },this.deityLevelsChangedHandler=function(){
            return e.refresh()
        },this.weaponInventoryChangeHandler=function(){
            return e.refresh()
        },this.avatarSystemChangedHandler=function(){
            e.refreshAvatarEntry(),e.refreshMasterSkinSequence()
        },this.staminaRecoveryRefreshHandler=function(){
            at.getCurrent()<at.maxStamina&&e.refresh()
        }
    }
    start() {
        var t=o(s().mark((function t(){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.prev=0,t.next=3,this.startLobbyPage();
                    case 3:t.next=8;
                    break;
                    case 5:t.prev=5,t.t0=t.catch(0),console.error("[LobbyPageController] Lobby page startup failed.",t.t0);
                    case 8:case"end":return t.stop()
                }
            }),t,this,[[0,5]])
        })));

        return t.apply(this,arguments)
    }
    startLobbyPage() {
        this.hideExtraLobbyEntries();
        var t=o(s().mark((function t(){
            var e,n=this;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!Lt()){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:return U.ensureToday(),t.next=5,this.setupLobbyBackground();
                    case 5:if(!this.isDestroyed){
                        t.next=7;
                        break
                    }return t.abrupt("return");
                    case 7:return this.adaptBackground(),this.setupScrollingBackground(),this.configureResourceCountLabels(),this.scaleResourceBars(),this.layoutTopLeftHud(),this.applyLobbyCenterContentOffset(),this.scaleMainStartButton(),this.applyLobbyEntryIconFullCanvases(),this.ensureAnnouncementEntry(),this.bindButtons(),gt.on(rt,this.staminaChangeHandler),gt.on(q,this.dailyRunChangeHandler),gt.on(W,this.cloudSaveRestoredHandler),gt.on(O,this.coinChangeHandler),gt.on(z,this.coin2ChangeHandler),gt.on(X,this.deityLevelsChangedHandler),gt.on(et,this.weaponInventoryChangeHandler),gt.on($,this.avatarSystemChangedHandler),this.schedule(this.staminaRecoveryRefreshHandler,1),this.bindHiddenResetGesture(),this.refresh(),t.next=30,this.waitForNextDraw();
                    case 30:if(!this.isDestroyed){
                        t.next=32;
                        break
                    }return t.abrupt("return");
                    case 32:return this.preloadBattleEntryAfterLobbyInteractive(),this.mountDeferredLobbyEntries(),this.setupLobbyLandmarks(),e=this.setupMasterSequence(),t.next=38,Promise.all([this.setupLobbyCranes(),this.setupLobbyLogo()]);
                    case 38:if(!this.isDestroyed){
                        t.next=40;
                        break
                    }return t.abrupt("return");
                    case 40:return t.next=42,this.setupMasterChasers();
                    case 42:if(!this.isDestroyed){
                        t.next=44;
                        break
                    }return t.abrupt("return");
                    case 44:return t.next=46,e;
                    case 46:if(!this.isDestroyed){
                        t.next=48;
                        break
                    }return t.abrupt("return");
                    case 48:return this.startMasterShadowBreath(),this.startMasterTalkUrgentMotion(),t.next=52,this.loadTrialConfigs();
                    case 52:if(!this.isDestroyed){
                        t.next=54;
                        break
                    }return t.abrupt("return");
                    case 54:this.refresh(),this.isCreatorMode()||ht.storeFeedDataIfSubscribed("lobby_enter"),e=V.consumeOpenShopAfterBattleResult(),!isShopEnabled()||!e?this.scheduleDouyinCustomerAcquisitionAutoStart():this.scheduleOnce((function(){
                        !n.isDestroyed&&n.node.isValid&&lt.openShopPopup(n.node,{
                            source:"after_battle",onClose:function(){
                                return n.refresh()
                            },onOpened:function(){
                                return n.showPendingExpiredItemRetentionPopup()
                            }
                        })
                    }),.05);
                    case 58:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    mountDeferredLobbyEntries() {
        var t,e=this;
        this.setupJingdongLobbyAgeIcon(),this.configureHeroWeaponActionTestEntry(),(null!=(t=this.node.getComponent(Dt))?t:this.node.addComponent(Dt)).setupStaminaPresentation({
            showInsufficient:function(t){
                return e.showStaminaInsufficientTip(t)
            },playCost:function(t){
                return e.playHuaguoshanStaminaCostPresentation(t)
            }
        }),null!=this.node.getComponent(Rt)||this.node.addComponent(Rt),null!=this.node.getComponent(Nt)||this.node.addComponent(Nt),!isLobbyExtraEntriesEnabled()||null!=this.node.getComponent(xt)||this.node.addComponent(xt),null!=this.node.getComponent(Pt)||this.node.addComponent(Pt),!isLobbyExtraEntriesEnabled()||null!=this.node.getComponent(Mt)||this.node.addComponent(Mt)
    }
    hideExtraLobbyEntries() {
        if(isLobbyExtraEntriesEnabled())return;
        for(var t=0; t<LOBBY_EXTRA_ENTRY_NODES.length; t+=1){
            var e=this.node.getChildByName(LOBBY_EXTRA_ENTRY_NODES[t]);
            null!=e&&e.isValid&&(e.active=!1)
        }
    }
    waitForNextDraw() {
        return new Promise((function(t){
            m.once(y.EVENT_AFTER_DRAW,(function(){
                return t()
            }))
        }))
    }
    preloadBattleEntryAfterLobbyInteractive() {
        var t=function(){
            return M.preloadDeferred("lobby")
        };
        M.preloadBattleEntry().then((function(){
            return t()
        }),(function(e){
            return console.warn("[LobbyPageController] Battle entry warm-up failed.",e),t()
        })).catch((function(t){
            console.warn("[LobbyPageController] Deferred lobby preload failed.",t)
        }))
    }
    configureResourceCountLabels() {
        this.applyResourceLabelPolicy(this.staminaLabel),this.applyResourceLabelPolicy(this.coinLabel)
    }
    showPendingExpiredItemRetentionPopup() {
        var t=this;
        if(!this.isDestroyed&&this.node.isValid){
            var e=it.consumePendingOffer();
            e&&lt.openExpiredShopItemRetentionPopup(this.node,{
                offer:e.offer,previewOnly:e.previewOnly,onClose:function(){
                    return t.refresh()
                }
            })
        }
    }
    setupLobbyLogo() {
        var t=o(s().mark((function t(){
            var e,n,i,a,r,o,l;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(a=null!=(e=null!=(n=this.logoSprite)?n:null==(i=this.node.getChildByName("Logo"))?void 0:i.getComponent(p))?e:null){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:if((r=a.node).active=!1,a.spriteFrame=null,a.enabled=!1,o=Ft()){
                        t.next=10;
                        break
                    }return t.abrupt("return");
                    case 10:return t.next=12,this.loadSpriteFrameWithFallback(o);
                    case 12:if(l=t.sent,!this.isDestroyed&&r.isValid&&a.isValid&&l){
                        t.next=15;
                        break
                    }return t.abrupt("return");
                    case 15:Vt(a,l),a.enabled=!0,r.active=!0;
                    case 18:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    applyLobbyCenterContentOffset() {
        var t=this;
        Ae.forEach((function(e){
            var n=t.safeGetChildByName(t.node,e);
            null!=n&&n.isValid&&n.setPosition(n.position.x,n.position.y+130,n.position.z)
        }))
    }
    applyLobbyEntryIconFullCanvases() {
        var t=this;
        un.forEach((function(e){
            var n,i=t.findDescendantByName(t.node,e),a=null!=(n=null==i?void 0:i.getComponent(p))?n:null;
            a&&(a.sizeMode=p.SizeMode.CUSTOM,a.trim=!1,a.spriteFrame&&Vt(a,a.spriteFrame))
        }))
    }
    setupJingdongLobbyAgeIcon() {
        var t,e,n,i=this,a=this.node.getChildByName($e);
        if("jingdong"===yt.current.name){
            var r=null!=a&&a.isValid?a:new c($e);
            if(null==a||!a.isValid)r.layer=this.node.layer,r.addComponent(f).setContentSize(50,65),r.addComponent(p).sizeMode=p.SizeMode.CUSTOM,this.node.addChild(r),wt.loadSpriteFrame("textures/ui/common/shiling/spriteFrame",(function(t,e){
                if(!t&&e&&!i.isDestroyed&&r.isValid){
                    var n=r.getComponent(p);
                    n&&(n.spriteFrame=e)
                }else console.warn("[LobbyPageController] Failed to load Jingdong age icon.",t)
            }));
            var o=b.getVisibleSize(),s=null==(t=this.node.getComponent(f))?void 0:t.contentSize,l=Math.max(null!=(e=null==s?void 0:s.width)?e:0,o.width||ye),u=Math.max(null!=(n=null==s?void 0:s.height)?n:0,o.height||me);
            r.setPosition(l/2-24-25,u/2-28-32.5,48),r.setSiblingIndex(this.node.children.length-1)
        }else null==a||a.destroy()
    }
    setupLobbyBackground() {
        var t=o(s().mark((function t(){
            var e,n,i,a,r,o,l,u,h;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(e=this.background,n=null==e?void 0:e.getComponent(p),null!=e&&e.isValid&&n){
                        t.next=4;
                        break
                    }return t.abrupt("return");
                    case 4:return i=this.backgroundLayers[0],a=this.backgroundLayers[1],i.baseNode=e,t.next=9,Promise.all([this.loadSpriteFrameWithFallback(i.spritePath),this.loadSpriteFrameWithFallback(a.spritePath)]);
                    case 9:if(r=t.sent,o=r[0],l=r[1],!this.isDestroyed&&e.isValid&&n.isValid){
                        t.next=14;
                        break
                    }return t.abrupt("return");
                    case 14:if(o&&l){
                        t.next=17;
                        break
                    }return console.warn("[LobbyPageController] Failed to load required layered lobby backgrounds.",{
                        topPath:i.spritePath,topLoaded:Boolean(o),bottomPath:a.spritePath,bottomLoaded:Boolean(l)
                    }),t.abrupt("return");
                    case 17:if(u=this.ensureLobbyBottomBackgroundNode(),h=null==u?void 0:u.getComponent(p),null!=u&&u.isValid&&h){
                        t.next=22;
                        break
                    }return console.warn("[LobbyPageController] Failed to create the lobby bottom background layer."),t.abrupt("return");
                    case 22:this.applyLobbyBackgroundFrame(n,o),this.applyLobbyBackgroundFrame(h,l),a.baseNode=u,this.isLayeredLobbyBackgroundReady=!0;
                    case 26:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    applyLobbyBackgroundFrame(t,e) {
        Vt(t,e)
    }
    ensureLobbyBottomBackgroundNode() {
        var t=this.background,e=null==t?void 0:t.parent;
        if(null==t||!t.isValid||null==e||!e.isValid)return null;
        var n=e.getChildByName(Ce);
        if(null!=n&&n.isValid)return n;
        var i=g(t);
        return i.name=Ce,i.setParent(e),i.setSiblingIndex(t.getSiblingIndex()+1),i
    }
    isWebRuntime() {
        return!0===C.isBrowser||C.platform===C.Platform.DESKTOP_BROWSER||C.platform===C.Platform.MOBILE_BROWSER
    }
    getDisplayedCycle() {
        return this.isCreatorMode()?Wt.getSelection().currentCycle:G.getCurrentCycle()
    }
    getDisplayedTrialOrder() {
        return this.isCreatorMode()?Wt.getSelection().trialOrder:this.isWebRuntime()||G.getCurrentCycle()>1?G.getCurrentTrialOrder(I):J.getHighestTrialOrder()
    }
    getTrialTitle(t) {
        if(!this.trialConfigLoaded)return null;
        try{
            return this.trialRepository.getByOrder(t).title
        }catch(t){
            return null
        }
    }
    isCreatorMode() {
        return _t()
    }
    applyResourceLabelPolicy(t) {
        t&&(t.enableWrapText=!1,t.overflow=d.Overflow.SHRINK)
    }
    scaleResourceBars() {
        var t,e,n=null!=(t=this.staminaRoot)?t:this.node.getChildByName("StaminaRoot");
        null==n||n.setScale(Ue,Ue,1),null==(e=this.node.getChildByName("CoinRoot"))||e.setScale(Ue,Ue,1)
    }
    scaleMainStartButton() {
        var t,e=null!=(t=this.startButton)?t:this.node.getChildByName("StartButton");
        null!=e&&e.isValid&&e.setScale(1.08,1.08,1)
    }
    layoutTopLeftHud() {
        var t,e=b.getVisibleSize(),n=this.node.getComponent(f),i=e.width||(null==n?void 0:n.width)||ye,a=e.height||(null==n?void 0:n.height)||me;
        if(!(i<=0||a<=0)){
            var r=-i/2+34,o=a/2-51;
            o-=this.placeNodeLeftTop(this.safeGetChildByName(this.node,"PauseButton"),r,o)+36;
            this.destroyAvatarEntry(),o-=this.placeNodeLeftTop(null!=(t=this.staminaRoot)?t:this.safeGetChildByName(this.node,"StaminaRoot"),r,o)+16,this.placeNodeLeftTop(this.safeGetChildByName(this.node,"CoinRoot"),r,o)
        }
    }
    placeNodeLeftTop(t,e,n) {
        if(null==t||!t.isValid)return 0;
        var i=t.getComponent(f);
        if(!i)return 0;
        var a=i.width*Math.abs(t.scale.x),r=i.height*Math.abs(t.scale.y);
        return t.setPosition(e+a*i.anchorX,n-r*(1-i.anchorY),t.position.z),r
    }
    update(t) {
        this.updateScrollingBackground(t),this.updateLobbyCranes(t),this.updateMasterSequence(t)
    }
    onDestroy() {
        var t;
        this.isDestroyed=!0,this.stopLobbyTweens(),this.masterFrames=[],this.backgroundLayers.forEach((function(t){
            t.segments.length=0,t.baseNode=null
        })),this.destroyLobbyLandmarks(),this.destroyLobbyCranes(),this.chaserRoot=null,this.chaserNodes.length=0,this.chaserShadows.length=0,this.detachButtonListener(this.startButton,this.onStartGame),this.detachButtonListener(null!=(t=this.staminaRoot)?t:this.safeGetChildByName(this.node,"StaminaRoot"),this.onStaminaTap),this.detachButtonListener(this.findStaminaAddButton(),this.onStaminaTap),this.detachButtonListener(this.safeGetChildByName(this.node,"ShopButton"),this.onShopTap),this.detachButtonListener(this.safeGetChildByName(this.node,rn),this.onDeityAtlasTap),this.detachButtonListener(this.safeGetChildByName(this.node,sn),this.onBagTap),this.detachButtonListener(this.safeGetChildByName(this.node,"WheelButton"),this.onWheelTap),this.detachButtonListener(this.avatarEntryNode,this.onAvatarTap),this.hideShopOfferNotice(),this.hideWheelRedPoint(this.safeGetChildByName(this.node,tn)),this.hideDeityUpgradeNotice(),this.hideBagNewWeaponNotice(),this.hideAnnouncementNotice(this.safeGetChildByName(this.node,Ye)),this.detachButtonListener(this.safeGetChildByName(this.node,Ye),this.onAnnouncementTap),this.detachButtonListener(this.testBattleButton,this.onTestBattleButtonTap),this.detachButtonListener(this.testStaminaButton,this.onTestStaminaTap),this.removeTestTrialButtons(),gt.off(rt,this.staminaChangeHandler),gt.off(q,this.dailyRunChangeHandler),gt.off(W,this.cloudSaveRestoredHandler),gt.off(O,this.coinChangeHandler),gt.off(z,this.coin2ChangeHandler),gt.off(X,this.deityLevelsChangedHandler),gt.off(et,this.weaponInventoryChangeHandler),gt.off($,this.avatarSystemChangedHandler),this.unschedule(this.staminaRecoveryRefreshHandler),Ct(this.safeGetChildByName(this.node,"PauseButton"),c.EventType.TOUCH_END,this.onSettingsTap,this),v.off(S.EventType.TOUCH_END,this.onHiddenResetTouchEnd,this),this.disposeDouyinCustomerAcquisitionFastStartWatcher(),this.destroyStaminaInsufficientTip(),this.destroyStaminaCostTip(),this.titleRoute.destroy(),this.playthroughHudView.dispose(),this.destroyAvatarEntry(),this.unregisterHeroWeaponActionTestEntry()
    }
    configureHeroWeaponActionTestEntry() {
        if(!this.isDevelopmentToolsEnabled())return this.removeTestTrialButtons(),this.removeTestBattleButton(),this.removeTestStaminaButton(),void this.unregisterHeroWeaponActionTestEntry();
        this.createTestBattleButton(),this.createTestTrialButtons(),this.createTestStaminaButton(),this.registerHeroWeaponActionTestEntry()
    }
    registerHeroWeaponActionTestEntry() {
        var t=this;
        globalThis.cdyygHeroWeaponTest=function(e){
            var n=Math.floor(Number(e));
            (n>0?t.enterTrialTestBattle(n):t.enterHeroWeaponActionTestBattle()).catch((function(t){
                console.error("[LobbyPageController] Failed to enter test battle.",t)
            }))
        }
    }
    unregisterHeroWeaponActionTestEntry() {
        var t=globalThis;
        t.cdyygHeroWeaponTest&&delete t.cdyygHeroWeaponTest
    }
    enterHeroWeaponActionTestBattle() {
        var t=o(s().mark((function t(){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(this.isDevelopmentToolsEnabled()&&!this.isDestroyed&&!this.isStarting){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:return this.isStarting=!0,bt.playClickSfx(),t.next=6,V.startBattle("heroWeaponActionTest");
                    case 6:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    enterTrialTestBattle(_a0,_a1) {
        var t=o(s().mark((function t(e,n){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(void 0===n&&(n=1),this.isDevelopmentToolsEnabled()&&!this.isDestroyed&&!this.isStarting){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:return this.isStarting=!0,bt.playClickSfx(),t.next=7,V.startBattle("trialTest",{
                        trialOrder:e,currentCycle:n
                    });
                    case 7:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    createTestBattleButton() {
        var t,e,n,i,a=this.node.getChildByName(hn);
        if(null!=a&&a.isValid)return this.testBattleButton=a,a.active=!0,this.layoutTestBattleButton(a),this.layoutTestTrialButtons(),this.detachButtonListener(a,this.onTestBattleButtonTap),void a.on(null!=(n=null==T||null==(i=T.EventType)?void 0:i.CLICK)?n:"click",this.onTestBattleButtonTap,this);
        var r=new c(hn);
        r.layer=this.node.layer;
        var o=r.addComponent(f);
        o.setContentSize(dn,cn),o.setAnchorPoint(.5,.5);
        var s=r.addComponent(L);
        s.fillColor=new h(40,36,44,220),s.roundRect(-75,-28,dn,cn,12),s.fill(),s.strokeColor=new h(255,216,138,230),s.lineWidth=2,s.roundRect(-74,-27,148,54,11),s.stroke();
        var l=new c("Label");
        l.layer=this.node.layer,l.addComponent(f).setContentSize(130,cn);
        var u=l.addComponent(d);
        u.string="测试关卡",u.fontSize=25,u.lineHeight=30,u.color=new h(255,238,196,255),u.horizontalAlign=d.HorizontalAlign.CENTER,u.verticalAlign=d.VerticalAlign.CENTER,u.overflow=d.Overflow.SHRINK,r.addChild(l);
        var p=r.addComponent(T);
        p.transition=T.Transition.SCALE,p.zoomScale=.94,r.on(null!=(t=null==T||null==(e=T.EventType)?void 0:e.CLICK)?t:"click",this.onTestBattleButtonTap,this),this.node.addChild(r),r.setSiblingIndex(this.node.children.length-1),this.layoutTestBattleButton(r),this.testBattleButton=r,this.layoutTestTrialButtons()
    }
    createTestTrialButtons() {
        this.removeTestTrialButtons();
        var t=new c(pn);
        t.layer=this.node.layer,t.addComponent(f),t.addChild(this.createSecondCycleTestButtonNode()),this.node.addChild(t),t.setSiblingIndex(this.node.children.length-1),this.testTrialButtonRoot=t,this.layoutTestTrialButtons()
    }
    createSecondCycleTestButtonNode() {
        var t,e,n=new c(mn);
        n.layer=this.node.layer;
        var i=n.addComponent(f);
        i.setContentSize(yn,fn),i.setAnchorPoint(.5,.5);
        var a=n.addComponent(L);
        a.fillColor=new h(44,41,54,222),a.roundRect(-75,-28,yn,fn,10),a.fill(),a.strokeColor=new h(162,218,255,230),a.lineWidth=2,a.roundRect(-74,-27,148,54,9),a.stroke();
        var r=new c("Label");
        r.layer=this.node.layer,r.addComponent(f).setContentSize(132,fn);
        var o=r.addComponent(d);
        o.string="二周目",o.fontSize=23,o.lineHeight=28,o.color=new h(232,246,255,255),o.horizontalAlign=d.HorizontalAlign.CENTER,o.verticalAlign=d.VerticalAlign.CENTER,o.overflow=d.Overflow.SHRINK,n.addChild(r);
        var s=n.addComponent(T);
        return s.transition=T.Transition.SCALE,s.zoomScale=.94,n.on(null!=(t=null==T||null==(e=T.EventType)?void 0:e.CLICK)?t:"click",this.onSecondCycleButtonTap,this),n
    }
    removeTestBattleButton() {
        var t=this.node.getChildByName(hn);
        null!=t&&t.isValid?(this.detachButtonListener(t,this.onTestBattleButtonTap),t.active=!1,t.removeFromParent(),t.destroy(),this.testBattleButton=null):this.testBattleButton=null
    }
    createTestStaminaButton() {
        var t=this.node.getChildByName("StaminaTestButton"),ev=null!=T&&null!=T.EventType&&null!=T.EventType.CLICK?T.EventType.CLICK:"click";
        if(null!=t&&t.isValid)this.testStaminaButton=t,t.active=!0,this.layoutTestTrialButtons(),this.detachButtonListener(t,this.onTestStaminaTap),t.on(ev,this.onTestStaminaTap,this);
        else{
            t=new c("StaminaTestButton"),t.layer=this.node.layer;
            var e=t.addComponent(f);
            e.setContentSize(150,54),e.setAnchorPoint(.5,.5);
            var n=t.addComponent(L);
            n.fillColor=new h(40,36,44,220),n.roundRect(-75,-27,150,54,12),n.fill(),n.strokeColor=new h(179,231,196,230),n.lineWidth=2,n.roundRect(-74,-26,148,52,11),n.stroke();
            var i=new c("Label");
            i.layer=this.node.layer,i.addComponent(f).setContentSize(132,54);
            var a=i.addComponent(d);
            a.string="加体力 +20",a.fontSize=22,a.lineHeight=28,a.color=new h(232,255,236,255),a.horizontalAlign=d.HorizontalAlign.CENTER,a.verticalAlign=d.VerticalAlign.CENTER,a.overflow=d.Overflow.SHRINK,t.addChild(i);
            var r=t.addComponent(T);
            r.transition=T.Transition.SCALE,r.zoomScale=.94;
            t.on(ev,this.onTestStaminaTap,this),this.node.addChild(t),t.setSiblingIndex(this.node.children.length-1),this.testStaminaButton=t,this.layoutTestTrialButtons()
        }
    }
    removeTestStaminaButton() {
        var t,e=null!=(t=this.testStaminaButton)&&t.isValid?this.testStaminaButton:this.node.getChildByName("StaminaTestButton");
        this.testStaminaButton=null,null!=e&&e.isValid&&(this.detachButtonListener(e,this.onTestStaminaTap),e.removeFromParent(),e.destroy())
    }
    onTestStaminaTap() {
        if(this.isDevelopmentToolsEnabled()&&!this.isDestroyed){
            bt.playClickSfx();
            var t=at.getCurrent(),e=at.add(20);
            this.refresh(),console.info("[LobbyPageController] 测试加体力："+t+" -> "+e)
        }
    }
    removeTestTrialButtons() {
        var t,e=null!=(t=this.testTrialButtonRoot)&&t.isValid?this.testTrialButtonRoot:this.node.getChildByName(pn);
        this.testTrialButtonRoot=null,null!=e&&e.isValid&&(e.removeFromParent(),e.destroy())
    }
    layoutTestBattleButton(t) {
        var e=this.getTestBattleButtonPosition();
        t.setPosition(e)
    }
    getTestBattleButtonPosition() {
        var t,e,n=this.node.getComponent(f),i=b.getVisibleSize(),a=Math.max(null!=(t=null==n?void 0:n.width)?t:0,i.width||ye),r=Math.max(null!=(e=null==n?void 0:n.height)?e:0,i.height||me);
        return new B(a/2-34-75,-r/2+30+28,20)
    }
    layoutTestTrialButtons() {
        var t,e=this.testTrialButtonRoot;
        if(null!=e&&e.isValid){
            var n=this.getTestBattleButtonPosition(),i=n.x-75-10-75,a=e.getComponent(f);
            null==a||a.setContentSize(yn,fn),null==a||a.setAnchorPoint(.5,.5),e.setPosition(i,n.y,n.z),null==(t=e.getChildByName(mn))||t.setPosition(0,0,0),this.testStaminaButton&&this.testStaminaButton.isValid&&this.testStaminaButton.setPosition(i-160,n.y,n.z)
        }
    }
    onTestBattleButtonTap() {
        var t=this;
        this.enterHeroWeaponActionTestBattle().catch((function(e){
            t.isStarting=!1,console.error("[LobbyPageController] Failed to enter test battle.",e)
        }))
    }
    onSecondCycleButtonTap() {
        !this.isDevelopmentToolsEnabled()||this.isDestroyed||this.isStarting||(bt.playClickSfx(),G.setCurrentProgress(1,2,I),V.clearBattleRunConfig(),this.refresh())
    }
    adaptBackground() {
        var t,e=this;
        if(null!=(t=this.background)&&t.isValid){
            var n=this.getLobbyBackgroundVisibleSize();
            if(!(n.height<=0)){
                var i=Math.max(1,n.height/me);
                this.getActiveLobbyBackgroundLayers().forEach((function(t){
                    var a=t.baseNode,r=null==a?void 0:a.getComponent(f);
                    null!=a&&a.isValid&&r&&(r.setContentSize(pe,e.getLobbyBackgroundLayerSourceHeight(t)),a.setScale(i,i,1),t.segmentWidth=Math.max(1,pe*i-1),t.segmentStartX=e.getLobbyBackgroundSegmentStartX(n.width,t.segmentWidth),t.loopWidth=2*t.segmentWidth)
                })),this.backgroundLayoutWidth=n.width,this.backgroundLayoutHeight=n.height
            }
        }
    }
    getActiveLobbyBackgroundLayers() {
        var t;
        if(this.backgroundLayers[0].baseNode=null!=(t=this.background)&&t.isValid?this.background:null,this.activeBackgroundLayersScratch.length=0,!this.isLayeredLobbyBackgroundReady)return this.activeBackgroundLayersScratch;
        for(var e,n=r(this.backgroundLayers); !(e=n()).done;
        ){
            var i,a=e.value;
            null!=(i=a.baseNode)&&i.isValid&&this.activeBackgroundLayersScratch.push(a)
        }return this.activeBackgroundLayersScratch
    }
    getLobbyBackgroundLayerSourceHeight(t) {
        return t.sourceHeight
    }
    getLobbyBackgroundLayerVerticalOffset(t) {
        return t.verticalOffset
    }
    getLobbyBackgroundLayerScrollSpeed(t) {
        return t.scrollSpeed
    }
    getLobbyBackgroundVisibleSize() {
        var t,e,n=this.node.getComponent(f),i=b.getVisibleSize();
        return this.backgroundVisibleSizeScratch.width=Math.max(i.width||0,null!=(t=null==n?void 0:n.width)?t:0,ye),this.backgroundVisibleSizeScratch.height=Math.max(i.height||0,null!=(e=null==n?void 0:n.height)?e:0,me),this.backgroundVisibleSizeScratch
    }
    getLobbyBackgroundSegmentStartX(t,e) {
        var n=Math.max(1,e),i=2*n;
        return-Math.ceil(Math.max(t,n)/i)*n
    }
    getLobbyBackgroundSegmentCount(t,e) {
        var n=Math.max(1,e),i=Math.max(4,Math.ceil(t/n)+3);
        return i%2==0?i:i+1
    }
    setupScrollingBackground(t) {
        var e,n=this;
        if(void 0===t&&(t=!0),null!=(e=this.background)&&e.isValid){
            var i=this.getActiveLobbyBackgroundLayers();
            if(0!==i.length){
                i.some((function(t){
                    return t.segmentWidth<=0||t.loopWidth<=0
                }))&&this.adaptBackground(),this.removeRuntimeBackgroundLoopSegments();
                var a=this.background.parent;
                if(null!=a&&a.isValid){
                    var r=this.background.getSiblingIndex();
                    i.forEach((function(e){
                        var i=e.baseNode,r=null==i?void 0:i.getComponent(f);
                        if(null!=i&&i.isValid&&r){
                            e.segments.length=0,t?e.scrollOffset=0:e.loopWidth>0&&(e.scrollOffset%=e.loopWidth),n.configureBackgroundLoopSegment(e,i,0,r),e.segments.push(i);
                            for(var o=n.getLobbyBackgroundSegmentCount(n.backgroundLayoutWidth,e.segmentWidth),s=1; s<o;
                            s+=1){
                                var l=g(i);
                                Bt(l,"runtime-lobby-bg-"+e.key+"-"+s),l.name=e.segmentNodePrefix+"_"+s,l.setParent(a),n.configureBackgroundLoopSegment(e,l,s,r),e.segments.push(l)
                            }
                        }
                    })),this.getLobbyBackgroundSegments(i).forEach((function(t,e){
                        return t.setSiblingIndex(r+e)
                    }))
                }
            }
        }
    }
    setupLobbyLandmarks() {
        this.rebuildLobbyLandmarksIfNeeded(),this.updateLobbyLandmarks()
    }
    rebuildLobbyLandmarksIfNeeded() {
        var t=this,e=this.getLobbyLandmarkBackgroundLayer();
        if(e&&0!==e.segments.length&&0!==Le.length){
            var n=this.ensureLobbyLandmarkRoot();
            if(n){
                var i=this.getLobbyLandmarkTrackLoopCount(e),a=i*Le.length;
                if(this.lobbyLandmarkTrackLoopCount!==i||n.children.length!==a){
                    vt(n).forEach((function(t){
                        return t.destroy()
                    })),this.lobbyLandmarkNodes.length=0,this.lobbyLandmarkTrackLoopCount=i,this.lobbyLandmarkBaseScale=Number.NaN;
                    for(var r=function(e){
                        Le.forEach((function(i,a){
                            var r=t.createLobbyLandmarkNode(e,a,i); n.addChild(r),t.lobbyLandmarkNodes.push(r)
                        }))
                    },o=0;
                    o<i;
                    o+=1)r(o);
                    n.active=!0
                }else{
                    var s;
                    this.lobbyLandmarkNodes.length!==a&&(this.lobbyLandmarkNodes.length=0,(s=this.lobbyLandmarkNodes).push.apply(s,vt(n))),n.active=!0
                }
            }
        }else this.destroyLobbyLandmarks()
    }
    ensureLobbyLandmarkRoot() {
        var t,e,n,i=null==(t=this.background)?void 0:t.parent;
        if(null==i||!i.isValid)return null;
        if(null!=(e=this.lobbyLandmarkRoot)&&e.isValid&&this.lobbyLandmarkRoot.parent===i)return this.lobbyLandmarkRoot.active=!0,this.lobbyLandmarkRoot;
        var a=null!=(n=this.lobbyLandmarkRoot)&&n.isValid?this.lobbyLandmarkRoot:i.getChildByName(Te),r=null!=a&&a.isValid?a:new c(Te);
        return null!=a&&a.isValid||i.addChild(r),this.layoutLobbyOverlayRoot(r,i),this.lobbyLandmarkRoot=r,this.placeLobbyLandmarkRootAboveBackground(r),r
    }
    createLobbyLandmarkNode(t,e,n) {
        var i,a,r=this,o=new c("LobbyLandmark_"+t+"_"+e);
        o.layer=null!=(i=null==(a=this.background)?void 0:a.layer)?i:this.node.layer;
        var s=o.addComponent(f);
        return s.setContentSize(128,129),s.setAnchorPoint(.5,.5),o.addComponent(p).sizeMode=p.SizeMode.CUSTOM,wt.loadSpriteFrame(n.spritePath,(function(t,e){
            if(!t&&e){
                if(!r.isDestroyed&&o.isValid){
                    var i=o.getComponent(p);
                    i&&Vt(i,e)
                }
            }else console.warn("[LobbyPageController] Failed to load lobby landmark sprite: "+n.spritePath,t)
        })),o
    }
    updateLobbyLandmarks() {
        var t,e=this.getLobbyLandmarkBackgroundLayer();
        if(e&&0!==e.segments.length){
            this.rebuildLobbyLandmarksIfNeeded();
            var n=this.lobbyLandmarkRoot;
            if(null!=n&&n.isValid){
                var i=Math.abs((null==(t=e.baseNode)?void 0:t.scale.y)||1),a=!Number.isFinite(this.lobbyLandmarkBaseScale)||Math.abs(this.lobbyLandmarkBaseScale-i)>1e-4;
                a&&(this.lobbyLandmarkBaseScale=i);
                for(var r=this.getLobbyBackgroundLayerVerticalOffset(e)*i,o=e.segmentStartX-e.scrollOffset,s=this.lobbyLandmarkTrackLoopCount,l=0; l<s;
                l+=1)for(var u=o+l*e.loopWidth,h=0; h<Le.length;
                h+=1){
                    var d=Le[h],c=l*Le.length+h,p=this.lobbyLandmarkNodes[c];
                    if(null!=p&&p.isValid){
                        if(a){
                            var m=d.scale*i;
                            p.setScale(m,m,1)
                        }p.setPosition(u+d.offsetX*i,r+d.y*i,1),p.active||(p.active=!0)
                    }
                }
            }
        }else{
            var y;
            null!=(y=this.lobbyLandmarkRoot)&&y.isValid&&(this.lobbyLandmarkRoot.active=!1)
        }
    }
    placeLobbyLandmarkRootAboveBackground(t) {
        var e=t.parent;
        if(null!=e&&e.isValid){
            var n=-1;
            this.getLobbyBackgroundSegments().forEach((function(t){
                null!=t&&t.isValid&&(n=Math.max(n,t.getSiblingIndex()))
            })),n>=0&&t.setSiblingIndex(n+1)
        }
    }
    getLobbyLandmarkBackgroundLayer() {
        var t;
        if(!this.isLayeredLobbyBackgroundReady)return null;
        var e=this.backgroundLayers[1];
        return null!=(t=e.baseNode)&&t.isValid?e:null
    }
    getLobbyLandmarkTrackLoopCount(t) {
        return Math.max(2,Math.ceil(t.segments.length/2)+1)
    }
    destroyLobbyLandmarks() {
        var t=this.lobbyLandmarkRoot;
        this.lobbyLandmarkRoot=null,this.lobbyLandmarkTrackLoopCount=0,this.lobbyLandmarkBaseScale=Number.NaN,this.lobbyLandmarkNodes.length=0,null!=t&&t.isValid&&t.destroy()
    }
    setupLobbyCranes() {
        var t=o(s().mark((function t(){
            var e,n;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(e=this.ensureLobbyCraneRoot()){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:return t.next=5,this.loadSpriteFrameWithFallback(ke);
                    case 5:if(n=t.sent,!this.isDestroyed&&e.isValid){
                        t.next=8;
                        break
                    }return t.abrupt("return");
                    case 8:if(n){
                        t.next=11;
                        break
                    }return console.warn("[LobbyPageController] Failed to load lobby crane sprite sheet: "+ke),t.abrupt("return");
                    case 11:if(this.lobbyCraneFrames=this.createFullGridSequenceFrames(n,4,4),0!==this.lobbyCraneFrames.length){
                        t.next=15;
                        break
                    }return console.warn("[LobbyPageController] Failed to slice lobby crane sprite sheet: "+ke),t.abrupt("return");
                    case 15:this.lobbyCraneSpawnTimer=this.randomRange(1.8,4.2);
                    case 16:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    ensureLobbyCraneRoot() {
        var t,e,n,i=null==(t=this.background)?void 0:t.parent;
        if(null==i||!i.isValid)return null;
        if(null!=(e=this.lobbyCraneRoot)&&e.isValid&&this.lobbyCraneRoot.parent===i)return this.lobbyCraneRoot.active=!0,this.lobbyCraneRoot;
        var a=null!=(n=this.lobbyCraneRoot)&&n.isValid?this.lobbyCraneRoot:i.getChildByName(Be),r=null!=a&&a.isValid?a:new c(Be);
        return null!=a&&a.isValid||i.addChild(r),this.layoutLobbyOverlayRoot(r,i),r.active=!0,this.lobbyCraneRoot=r,this.placeLobbyCraneRootBehindBottomLayer(r),r
    }
    layoutLobbyOverlayRoot(t,e) {
        var n,i,a,r,o;
        void 0===e&&(e=null!=(o=null==t?void 0:t.parent)?o:null);
        if(null!=t&&t.isValid&&null!=(n=e)&&n.isValid){
            t.layer=null!=(i=null==(a=this.background)?void 0:a.layer)?i:e.layer;
            var s=null!=(r=t.getComponent(f))?r:t.addComponent(f),l=this.getLobbyBackgroundVisibleSize();
            s.setContentSize(l.width,l.height),s.setAnchorPoint(.5,.5),t.setPosition(0,0,0)
        }
    }
    placeLobbyCraneRootBehindBottomLayer(t) {
        var e=t.parent;
        if(null!=e&&e.isValid){
            var n=this.backgroundLayers[1],i=Number.POSITIVE_INFINITY;
            if(n.segments.forEach((function(t){
                null!=t&&t.isValid&&(i=Math.min(i,t.getSiblingIndex()))
            })),Number.isFinite(i))t.setSiblingIndex(i);
            else{
                var a=this.backgroundLayers[0],r=-1;
                a.segments.forEach((function(t){
                    null!=t&&t.isValid&&(r=Math.max(r,t.getSiblingIndex()))
                })),r>=0&&t.setSiblingIndex(r+1)
            }
        }
    }
    updateLobbyCranes(t) {
        if(!this.isDestroyed&&0!==this.lobbyCraneFrames.length)if(this.isStarting)this.destroyLobbyCranes();
        else{
            var e=this.ensureLobbyCraneRoot();
            if(e){
                var n=Math.max(0,t);
                this.lobbyCraneSpawnTimer-=n,this.lobbyCraneSpawnTimer<=0&&(this.spawnLobbyCraneBatch(e),this.lobbyCraneSpawnTimer=this.randomRange(5.6,9.4)),this.advanceLobbyCranes(n)
            }
        }
    }
    spawnLobbyCraneBatch(t) {
        for(var e=Math.random()<.3?2:1,n=Math.random()<.5?1:-1,i=Math.random()<.42?-n:n,a=0,r=0; r<e;
        r+=1){
            var o=0===r?n:i;
            this.spawnLobbyCrane(t,a,o),a+=this.randomRange(.42,1.15)
        }
    }
    spawnLobbyCrane(t,e,n) {
        var i,a,r,o;
        if(t.isValid&&0!==this.lobbyCraneFrames.length){
            var s=null!=(i=null==(a=t.getComponent(f))?void 0:a.contentSize)?i:this.getLobbyBackgroundVisibleSize(),l=s.width/2,u=s.height/6,h=s.height/2,d=Math.max(1,h-u),m=this.randomRange(62,90),y=n>=0?1:-1,b=y>0?-1:1,g=b*(l+.5*m+this.randomRange(16,76)),C=-b*(l+.5*m+this.randomRange(16,76)),v=u-this.randomRange(.34*d,.58*d),S=Math.min(h+m,u+this.randomRange(.28*d,.55*d)),T=(g+C)/2+this.randomRange(-.18*s.width,.18*s.width),L=Math.min(h+m,(v+S)/2+this.randomRange(.03*d,.14*d)),B=this.lobbyCraneSerial++,w=new c("LobbyCrane_"+B);
            w.layer=t.layer,w.setPosition(g,v,0);
            var R=w.addComponent(f);
            R.setContentSize(m,m),R.setAnchorPoint(.5,.5);
            var N=w.addComponent(p);
            N.sizeMode=p.SizeMode.CUSTOM;
            var x=B%this.lobbyCraneFrames.length;
            N.spriteFrame=null!=(r=null!=(o=this.lobbyCraneFrames[x])?o:this.lobbyCraneFrames[0])?r:null;
            var P=w.addComponent(k);
            P.opacity=0,t.addChild(w),this.lobbyCraneStates.push({
                node:w,sprite:N,opacity:P,frames:this.lobbyCraneFrames,duration:this.randomRange(6.6,9.2),startX:g,startY:v,endX:C,endY:S,controlX:T,controlY:L,swayX:this.randomRange(22,46),swayCycles:this.randomRange(1.35,2.05),bobY:this.randomRange(4,12),baseAngle:this.randomRange(-1.5,1.5),directionScaleX:y>0?1:-1,maxOpacity:this.randomRange(160,225),age:-Math.max(0,e),frameTimer:0,frameIndex:x
            })
        }
    }
    advanceLobbyCranes(t) {
        for(var e=this.lobbyCraneStates.length-1; e>=0;
        e-=1){
            var n=this.lobbyCraneStates[e];
            if(n.node.isValid&&n.sprite.isValid&&n.opacity.isValid)if(n.age+=t,n.age<0)0!==n.opacity.opacity&&(n.opacity.opacity=0);
            else if(n.age>=n.duration)n.node.destroy(),this.lobbyCraneStates.splice(e,1);
            else{
                this.advanceLobbyCraneFrame(n,t);
                var i=this.clamp(n.age/n.duration,0,1),a=i*i*(3-2*i),r=1-a,o=Math.sin(i*Math.PI),s=Math.sin(i*Math.PI*2*n.swayCycles)*n.swayX*o,l=Math.sin(i*Math.PI*4)*n.bobY*o,u=r*r*n.startX+2*r*a*n.controlX+a*a*n.endX,h=r*r*n.startY+2*r*a*n.controlY+a*a*n.endY,d=2*r*(n.controlX-n.startX)+2*a*(n.endX-n.controlX),c=2*r*(n.controlY-n.startY)+2*a*(n.endY-n.controlY),p=180*Math.atan2(c,Math.max(1,Math.abs(d)))/Math.PI,m=this.clamp((p-36)*n.directionScaleX,-8,8),y=u+s,f=h+l,b=1+.025*Math.sin(2.1*n.age);
                n.node.setPosition(y,f,0),n.node.setScale(n.directionScaleX*b,b,1),n.node.angle=n.baseAngle+m+2*Math.sin(2.4*n.age);
                var g=Math.round(n.maxOpacity*this.getLobbyCraneOpacityRatio(n));
                n.opacity.opacity!==g&&(n.opacity.opacity=g)
            }else this.lobbyCraneStates.splice(e,1)
        }
    }
    advanceLobbyCraneFrame(t,e) {
        var n,i;
        if(!(t.frames.length<=1||(t.frameTimer+=e,t.frameTimer<we))){
            for(; t.frameTimer>=we;
            )t.frameTimer-=we,t.frameIndex=(t.frameIndex+1)%t.frames.length;
            t.sprite.spriteFrame=null!=(n=null!=(i=t.frames[t.frameIndex])?i:t.frames[0])?n:t.sprite.spriteFrame
        }
    }
    getLobbyCraneOpacityRatio(t) {
        var e=.22*t.duration,n=.34*t.duration;
        return t.age<e?this.clamp(t.age/Math.max(.001,e),0,1):t.age>t.duration-n?this.clamp((t.duration-t.age)/Math.max(.001,n),0,1):1
    }
    destroyLobbyCranes(t) {
        void 0===t&&(t=!1),this.lobbyCraneStates.forEach((function(t){
            t.node.isValid&&t.node.destroy()
        })),this.lobbyCraneStates.length=0,this.lobbyCraneSpawnTimer=this.randomRange(1.8,4.2),t&&(this.lobbyCraneFrames=[]);
        var e=this.lobbyCraneRoot;
        this.lobbyCraneRoot=null,null!=e&&e.isValid&&e.destroy()
    }
    getLobbyBackgroundSegments(t) {
        void 0===t&&(t=this.getActiveLobbyBackgroundLayers());
        var e=[];
        return t.forEach((function(t){
            return e.push.apply(e,t.segments)
        })),e
    }
    removeRuntimeBackgroundLoopSegments() {
        var t,e=null==(t=this.background)?void 0:t.parent;
        if(null!=e&&e.isValid){
            var n=new Set;
            this.backgroundLayers.forEach((function(t){
                var e;
                null!=(e=t.baseNode)&&e.isValid&&n.add(t.baseNode)
            })),vt(e).forEach((function(t){
                t.isValid&&!n.has(t)&&("BackgroundLoopCopy"===t.name||t.name.startsWith("BackgroundLoopSegment_")||t.name.startsWith("BackgroundTopLoopSegment_")||t.name.startsWith("BackgroundBottomLoopSegment_"))&&(t.removeFromParent(),t.destroy())
            }))
        }
    }
    configureBackgroundLoopSegment(t,e,n,i) {
        var a,r,o,s,l;
        e.active=!0,e.layer=null!=(a=null==(r=this.background)?void 0:r.layer)?a:e.layer;
        var u=null!=(o=e.getComponent(f))?o:e.addComponent(f);
        u.setContentSize(pe,this.getLobbyBackgroundLayerSourceHeight(t)),u.setAnchorPoint(i.anchorX,i.anchorY);
        var h=e.getComponent(p),d=null==(s=t.baseNode)?void 0:s.getComponent(p);
        h&&null!=d&&d.spriteFrame&&this.applyLobbyBackgroundFrame(h,d.spriteFrame);
        var c=Math.abs((null==(l=t.baseNode)?void 0:l.scale.y)||1),m=t.segmentWidth||Math.max(1,pe*c-1),y=n%2==0?c:-c;
        e.setScale(y,c,1),e.setPosition(t.segmentStartX+n*m,this.getLobbyBackgroundLayerVerticalOffset(t)*c,0),t.loopWidth=2*m
    }
    ensureAvatarEntry() {
        var t;
        if(!zt())return this.destroyAvatarEntry(),null;
        if(null!=(t=this.avatarEntryNode)&&t.isValid)return this.avatarEntryNode.active=!0,this.refreshAvatarEntry(),this.avatarEntryNode;
        var e=new c(Xe);
        e.layer=this.node.layer;
        var n=e.addComponent(f);
        n.setContentSize(88,88),n.setAnchorPoint(.5,.5);
        var i=e.addComponent(T);
        i.transition=T.Transition.SCALE,i.zoomScale=1.08,this.node.addChild(e),e.setSiblingIndex(Math.max(0,St(this.node)-1));
        var a=new c("LobbyAvatarFrame");
        a.layer=e.layer,a.addComponent(f).setContentSize(88,88),a.setPosition(0,0,0);
        var r=a.addComponent(p);
        r.sizeMode=p.SizeMode.CUSTOM,e.addChild(a);
        var o=new c("LobbyAvatarIcon");
        o.layer=e.layer,o.addComponent(f).setContentSize(75,75),o.setPosition(0,0,1);
        var s=o.addComponent(p);
        return s.sizeMode=p.SizeMode.CUSTOM,e.addChild(o),this.avatarEntryNode=e,this.avatarIconSprite=s,this.loadAvatarEntryFrame(r,a),this.refreshAvatarEntry(),e
    }
    destroyAvatarEntry() {
        var t;
        null!=(t=this.avatarEntryNode)&&t.isValid&&(this.detachButtonListener(this.avatarEntryNode,this.onAvatarTap),this.avatarEntryNode.destroy()),this.avatarEntryNode=null,this.avatarIconSprite=null,this.avatarIconFramePath=""
    }
    loadAvatarEntryFrame(t,e) {
        wt.loadSpriteFrame("textures/ui/common/head_bg/spriteFrame",(function(n,i){
            !n&&i&&e.isValid&&t.isValid?Vt(t,i):n&&console.warn("[LobbyPageController] Failed to load avatar frame.",n)
        }))
    }
    refreshAvatarEntry() {
        var t=this;
        if(zt()){
            var e=this.avatarEntryNode,n=this.avatarIconSprite;
            if(null!=e&&e.isValid&&null!=n&&n.isValid){
                e.active=!0;
                var i=tt.getSelectedAvatarIconPath();
                this.avatarIconFramePath===i&&n.spriteFrame||(this.avatarIconFramePath=i,wt.loadSpriteFrame(i,(function(a,r){
                    !a&&r&&e.isValid&&n.isValid&&t.avatarIconFramePath===i?(n.grayscale=!1,Ot(n,r,75,75)):a&&console.warn("[LobbyPageController] Failed to load avatar icon.",a)
                })))
            }
        }else this.destroyAvatarEntry()
    }
    bindButtons() {
        var t,e,n,i,a,r;
        if(null!=(t=this.startButton)&&t.isValid){
            var o,s,l=null!=(o=null==T||null==(s=T.EventType)?void 0:s.CLICK)?o:"click",u=this.getButtonComponent(this.startButton);
            if(!u)return;
            u.node.on(l,this.onStartGame,this)
        }var h,p,m=this.getButtonComponent(this.node.getChildByName("ShopButton"));
        m&&m.node.on(null!=(h=null==T||null==(p=T.EventType)?void 0:p.CLICK)?h:"click",this.onShopTap,this);
        var y,f,b=this.getButtonComponent(this.node.getChildByName(rn));
        b&&b.node.on(null!=(y=null==T||null==(f=T.EventType)?void 0:f.CLICK)?y:"click",this.onDeityAtlasTap,this);
        var g,C,v=this.getButtonComponent(this.node.getChildByName(sn));
        v&&v.node.on(null!=(g=null==T||null==(C=T.EventType)?void 0:C.CLICK)?g:"click",this.onBagTap,this);
        var S,L,B=this.getButtonComponent(this.node.getChildByName("WheelButton"));
        B&&B.node.on(null!=(S=null==T||null==(L=T.EventType)?void 0:L.CLICK)?S:"click",this.onWheelTap,this);
        var k,w,R=this.getButtonComponent(null!=(e=this.staminaRoot)?e:this.node.getChildByName("StaminaRoot"));
        R&&R.node.on(null!=(k=null==T||null==(w=T.EventType)?void 0:w.CLICK)?k:"click",this.onStaminaTap,this);
        var N,x,P=this.getButtonComponent(this.findStaminaAddButton());
        P&&P.node.on(null!=(N=null==T||null==(x=T.EventType)?void 0:x.CLICK)?N:"click",this.onStaminaTap,this);
        var F,A,M=this.getButtonComponent(null!=(n=this.avatarEntryNode)?n:this.node.getChildByName(Xe));
        M&&M.node.on(null!=(F=null==T||null==(A=T.EventType)?void 0:A.CLICK)?F:"click",this.onAvatarTap,this);
        null==(i=this.node.getChildByName("PauseButton"))||i.on(c.EventType.TOUCH_END,this.onSettingsTap,this),this.startTransitionCover=null!=(a=this.node.getChildByName("StartTransitionCover"))?a:this.startTransitionCover;
        var E=this.node.getChildByName("ChapterProgress");
        this.chapterProgressLabel=null!=(r=null==E?void 0:E.getComponent(d))?r:null,this.applyChapterProgressLabelStyle(),this.titleRoute.setup(this.node),this.refresh()
    }
    ensureAnnouncementEntry() {
        if(!isLobbyExtraEntriesEnabled())return;
        var t,e,n,i,a,r,o,s,l=this.node.getChildByName(Ye);
        null!=(t=l)&&t.isValid||((l=new c(Ye)).layer=this.node.layer,this.node.addChild(l));
        var u=null!=(e=l.getComponent(f))?e:l.addComponent(f);
        u.setContentSize(88,88),u.setAnchorPoint(.5,.5);
        var h=null!=(n=l.getComponent(T))?n:l.addComponent(T);
        h.transition=T.Transition.SCALE,h.zoomScale=1.08;
        var d=l.getChildByName(Ke);
        null!=(i=d)&&i.isValid||((d=new c(Ke)).layer=l.layer,l.addChild(d)),(null!=(a=d.getComponent(f))?a:d.addComponent(f)).setContentSize(76,76),(null!=(r=d.getComponent(p))?r:d.addComponent(p)).sizeMode=p.SizeMode.CUSTOM,l.active=!0,l.setPosition(292,52,0),l.setSiblingIndex(Math.max(0,St(this.node)-1)),this.detachButtonListener(l,this.onAnnouncementTap),l.on(null!=(o=null==T||null==(s=T.EventType)?void 0:s.CLICK)?o:"click",this.onAnnouncementTap,this),this.loadAnnouncementIcon(l),this.refreshAnnouncementNotice(l)
    }
    loadAnnouncementIcon(t) {
        var e=t.getChildByName(Ke),n=null==e?void 0:e.getComponent(p);
        null!=e&&e.isValid&&n&&wt.loadSpriteFrame("textures/ui/common/gonggao/spriteFrame",(function(t,i){
            !t&&i&&e.isValid?n.spriteFrame=i:console.warn("[LobbyPageController] Failed to load announcement icon.",t)
        }))
    }
    refreshAnnouncementNotice(t) {
        this.hasReadAnnouncement()?this.hideAnnouncementNotice(t):(this.ensureAnnouncementRedPoint(t),this.startAnnouncementSwing(t))
    }
    hasReadAnnouncement() {
        return!0===j.readPermanent(je,!1)
    }
    markAnnouncementRead() {
        j.writePermanent(je,!0)
    }
    ensureAnnouncementRedPoint(t) {
        var e,n,i,a=t.getChildByName(Ze);
        null!=(e=a)&&e.isValid||((a=new c(Ze)).layer=t.layer,t.addChild(a));
        var r=null!=(n=a.getComponent(f))?n:a.addComponent(f);
        r.setContentSize(28,28),r.setAnchorPoint(.5,.5),a.setPosition(30,30,0),a.setSiblingIndex(Math.max(0,St(t)-1));
        var o=null!=(i=a.getComponent(p))?i:a.addComponent(p);
        o.sizeMode=p.SizeMode.CUSTOM,a.active=!0,wt.loadSpriteFrame(Je,(function(t,e){
            var n;
            !t&&e&&null!=(n=a)&&n.isValid?o.spriteFrame=e:console.warn("[LobbyPageController] Failed to load announcement red point.",t)
        }))
    }
    startAnnouncementSwing(t) {
        w.stopAllByTarget(t),t.setRotationFromEuler(0,0,0),R(t).repeatForever(R(t).to(Qe,{
            eulerAngles:new B(0,0,-8)
        },{
            easing:"sineInOut"
        }).to(.36,{
            eulerAngles:new B(0,0,8)
        },{
            easing:"sineInOut"
        }).to(Qe,{
            eulerAngles:B.ZERO
        },{
            easing:"sineInOut"
        }).delay(.72)).start()
    }
    hideAnnouncementNotice(t) {
        if(null!=t&&t.isValid){
            w.stopAllByTarget(t),t.setRotationFromEuler(0,0,0);
            var e=t.getChildByName(Ze);
            null!=e&&e.isValid&&(e.active=!1)
        }
    }
    refreshWheelFreeDrawNotice() {
        var t=this.safeGetChildByName(this.node,tn);
        null!=t&&t.isValid&&(H.hasDailyFreeDraw()?this.ensureWheelRedPoint(t):this.hideWheelRedPoint(t))
    }
    ensureWheelRedPoint(t) {
        Et(t,{
            nodeName:en,spritePath:Je,size:28,edgeInset:8,warningContext:"LobbyPageController/Wheel"
        })
    }
    hideWheelRedPoint(t) {
        It(t,en)
    }
    refreshDeityUpgradeNotice() {
        var t=this.safeGetChildByName(this.node,rn);
        null!=t&&t.isValid&&(Y.hasUpgradeableDeity()?Et(t,{
            nodeName:on,spritePath:Je,size:28,edgeInset:8,warningContext:"LobbyPageController/DeityAtlas"
        }):this.hideDeityUpgradeNotice())
    }
    hideDeityUpgradeNotice() {
        It(this.safeGetChildByName(this.node,rn),on)
    }
    refreshBagNewWeaponNotice() {
        var t=this.safeGetChildByName(this.node,sn);
        null!=t&&t.isValid&&(nt.hasNewWeapons()?Et(t,{
            nodeName:ln,spritePath:Je,size:28,edgeInset:8,warningContext:"LobbyPageController/Bag"
        }):this.hideBagNewWeaponNotice())
    }
    hideBagNewWeaponNotice() {
        It(this.safeGetChildByName(this.node,sn),ln)
    }
    refreshShopOfferNotice() {
        var t=this.safeGetChildByName(this.node,nn);
        null!=t&&t.isValid&&(Q.hasAvailableOffer(D.getCurrent())?Et(t,{
            nodeName:an,spritePath:Je,size:28,edgeInset:8,warningContext:"LobbyPageController/Shop"
        }):this.hideShopOfferNotice())
    }
    hideShopOfferNotice() {
        It(this.safeGetChildByName(this.node,nn),an)
    }
    scheduleDouyinCustomerAcquisitionAutoStart() {
        var t=this;
        if(isForceLobbyOnStartupEnabled())return;
        pt()&&dt()&&(this.bindDouyinCustomerAcquisitionFastStartWatcher(),this.tryFastStartDouyinCustomerAcquisitionBattle()||this.scheduleOnce((function(){
            t.isDestroyed||t.isStarting||!t.node.isValid||pt()&&dt()&&t.startGame({
                fast:ct(),playClickSfx:!1
            }).catch((function(e){
                t.isStarting=!1,t.setStartButtonInteractable(!0),t.setLobbyRootOpacity(255),console.error("[LobbyPageController] Failed to auto start Douyin customer acquisition battle.",e)
            }))
        }),.2))
    }
    bindDouyinCustomerAcquisitionFastStartWatcher() {
        var t=this;
        this.douyinCustomerAcquisitionFastStartDisposer||(this.douyinCustomerAcquisitionFastStartDisposer=yt.onFeedDirectStatusChange((function(e){
            t.isDestroyed||t.isStarting||!t.node.isValid||pt()&&ct(e)&&t.startGame({
                fast:!0,playClickSfx:!1
            })
        })))
    }
    disposeDouyinCustomerAcquisitionFastStartWatcher() {
        var t;
        null==(t=this.douyinCustomerAcquisitionFastStartDisposer)||t.call(this),this.douyinCustomerAcquisitionFastStartDisposer=null
    }
    tryFastStartDouyinCustomerAcquisitionBattle() {
        return!(!pt()||!ct())&&(this.startGame({
            fast:!0,playClickSfx:!1
        }),!0)
    }
    applyChapterProgressLabelStyle() {
        this.chapterProgressLabel&&(this.chapterProgressLabel.enableOutline=!0,this.chapterProgressLabel.outlineColor=h.BLACK,this.chapterProgressLabel.color=Ie,this.chapterProgressLabel.outlineWidth<=0&&(this.chapterProgressLabel.outlineWidth=2))
    }
    bindHiddenResetGesture() {
        v.off(S.EventType.TOUCH_END,this.onHiddenResetTouchEnd,this),this.isHiddenResetGestureEnabled()&&v.on(S.EventType.TOUCH_END,this.onHiddenResetTouchEnd,this)
    }
    isHiddenResetGestureEnabled() {
        return this.isDevelopmentToolsEnabled()
    }
    isDevelopmentToolsEnabled() {
        return Tt()
    }
    onHiddenResetTouchEnd(t) {
        if(this.isHiddenResetTap(t)){
            var e=Date.now();
            if(e-this.hiddenResetFirstTapAt>1300)return this.hiddenResetFirstTapAt=e,void(this.hiddenResetTapCount=1);
            this.hiddenResetTapCount+=1,this.hiddenResetTapCount<3||(this.resetHiddenResetTapSequence(),this.resetAllGameDataForTest())
        }else this.resetHiddenResetTapSequence()
    }
    isHiddenResetTap(t) {
        if(this.isDestroyed||this.isStarting||!this.node.isValid||!this.isTouchFromLobbyPage(t))return!1;
        var e=this.node.getComponent(f);
        if(!e)return!1;
        var n=t.getUILocation();
        return!!this.isInHiddenResetHotZone(e,n.x,n.y)&&!this.isTouchInsideHiddenResetBlockedNode(n.x,n.y)
    }
    isInHiddenResetHotZone(t,e,n) {
        var i=t.convertToNodeSpaceAR(new B(e,n,0)),a=t.contentSize,r=a.width*(1-t.anchorX),o=-a.height*t.anchorY;
        return i.x>=r-260&&i.x<=r&&i.y>=o&&i.y<=o+320
    }
    isTouchFromLobbyPage(t) {
        var e=t.target;
        return!(e instanceof c)||this.isNodeSelfOrDescendantOf(e,this.node)
    }
    isNodeSelfOrDescendantOf(t,e) {
        for(var n=t; n;
        ){
            if(n===e)return!0;
            n=n.parent
        }return!1
    }
    isTouchInsideHiddenResetBlockedNode(t,e) {
        for(var n=0,i=bn; n<i.length;
        n++){
            var a=i[n],r="StaminaAddButton"===a?this.findStaminaAddButton():this.safeGetChildByName(this.node,a);
            if(this.isUiPointInsideNode(t,e,r))return!0
        }return!1
    }
    isUiPointInsideNode(t,e,n) {
        var i=null==n?void 0:n.getComponent(f);
        if(null==n||!n.isValid||!n.activeInHierarchy||!i)return!1;
        var a=i.convertToNodeSpaceAR(new B(t,e,0)),r=i.contentSize,o=-r.width*i.anchorX,s=r.width*(1-i.anchorX),l=-r.height*i.anchorY,u=r.height*(1-i.anchorY);
        return a.x>=o&&a.x<=s&&a.y>=l&&a.y<=u
    }
    resetHiddenResetTapSequence() {
        this.hiddenResetTapCount=0,this.hiddenResetFirstTapAt=0
    }
    resetAllGameDataForTest() {
        if(this.isDevelopmentToolsEnabled()){
            E.resetRuntimeState();
            var t=j.removeAllGameData();
            K.resetRuntimeCacheForTest(),ht.resetRuntimeStateForTest(),Ht()&&Z.resetRuntimeStateForTest(),U.ensureToday(),this.refresh(),console.warn("[LobbyPageController] Hidden test reset cleared "+t.length+" save keys.")
        }
    }
    setupMasterChasers() {
        var t=o(s().mark((function t(){
            var e,n,i,a,r,o=this;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return a=this.master,this.chaserRoot=null!=(e=null==a?void 0:a.getChildByName(Fe))?e:this.node.getChildByName(Fe),this.chaserNodes.length=0,this.chaserShadows.length=0,(n=this.chaserNodes).push.apply(n,vt(null!=(i=this.chaserRoot)?i:null)),t.next=7,this.loadSpriteFrameWithFallback("textures/battle/board/tile_shadow/spriteFrame");
                    case 7:r=t.sent,this.chaserShadowSpriteFrame=r,this.chaserNodes.forEach((function(t,e){
                        var n,i,a,s;
                        if(t.isValid){
                            var l=Me[e%Me.length];
                            t.setScale(null!=(n=null==l?void 0:l.scale)?n:1,null!=(i=null==l?void 0:l.scale)?i:1,1),t.setPosition(null!=(a=null==l?void 0:l.x)?a:0,null!=(s=null==l?void 0:l.y)?s:0,0),t.setSiblingIndex(e),o.chaserShadows[e]=o.ensureChaserShadow(t,e,r)
                        }else o.chaserShadows[e]=null
                    }));
                    case 10:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    ensureChaserShadow(t,e,n) {
        var i,a,r,o,s="ChaserShadow_"+e,l=t.getChildByName(s);
        null!=(i=l)&&i.isValid||(l=new c(s),t.addChild(l),l.setSiblingIndex(0)),l.active=!0,l.layer=t.layer,(null!=(a=l.getComponent(f))?a:l.addComponent(f)).setContentSize(86,22),l.setPosition(0,-58,0);
        var u=null!=(r=l.getComponent(p))?r:l.addComponent(p);
        return u.sizeMode=p.SizeMode.CUSTOM,u.color=h.BLACK,n&&(u.spriteFrame=n),(null!=(o=l.getComponent(k))?o:l.addComponent(k)).opacity=135,l
    }
    setupMasterSequence() {
        var t=o(s().mark((function t(){
            var e,n,i;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(null!=(i=this.master)&&i.isValid){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:return this.masterShadow=null!=(e=null==(n=this.master)?void 0:n.getChildByName(Pe))?e:this.node.getChildByName(Pe),t.next=6,this.refreshMasterSkinSequence(!0);
                    case 6:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    refreshMasterSkinSequence(_a0) {
        var t=o(s().mark((function t(e){
            var n,i,a,r,o,l,u=this;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(void 0===e&&(e=!1),null!=(n=this.master)&&n.isValid&&!this.isDestroyed){
                        t.next=4;
                        break
                    }return t.abrupt("return");
                    case 4:if(i=tt.getSelectedSkinRunSheetPath(),e||i!==this.masterRunSheetPath||!(this.masterFrames.length>0)){
                    //case 4:if(i="textures/run/run05/spriteFrame",e||i!==this.masterRunSheetPath||!(this.masterFrames.length>0)){
                        t.next=7;
                        break
                    }return t.abrupt("return");
                    case 7:return a=++this.masterRunSheetLoadSerial,t.next=10,this.loadSpriteFrameWithFallback(i);
                    case 10:if(r=t.sent,a===this.masterRunSheetLoadSerial&&!this.isDestroyed&&n.isValid){
                        t.next=13;
                        break
                    }return t.abrupt("return");
                    case 13:if(0!==(o=r?this.createFullGridSequenceFrames(r,6,1):[]).length){
                        t.next=21;
                        break
                    }return t.next=17,Promise.all(xe.map((function(t){
                        return u.loadSpriteFrameWithFallback(t)
                    })));
                    case 17:if(l=t.sent,a===this.masterRunSheetLoadSerial&&!this.isDestroyed&&n.isValid){
                        t.next=20;
                        break
                    }return t.abrupt("return");
                    case 20:o=l.filter((function(t){
                        return null!==t
                    }));
                    case 21:this.masterRunSheetPath=r?i:"",this.masterFrames=o,this.masterFrameTimer=0,this.masterFrameIndex=0,this.applyMasterFrame(0);
                    case 26:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    startMasterShadowBreath() {
        var t,e,n,i,a,r;
        if(null==(t=this.master)||!t.isValid)return this.masterShadowBreathState=null,void(this.masterShadowOpacity=null);
        this.masterBreathTime=0;
        var o=this.master.getComponent(f);
        this.masterShadowBreathState={
            baseScale:this.master.scale.clone(),basePosition:this.master.position.clone(),anchorY:null!=(e=null==o||null==(n=o.anchorPoint)?void 0:n.y)?e:.5,height:null!=(i=null==o?void 0:o.contentSize.height)?i:0,opacity:255
        };
        var s=null!=(a=this.masterShadow)&&a.isValid?this.masterShadow:this.master;
        this.masterShadowOpacity=null!=(r=s.getComponent(k))?r:s.addComponent(k)
    }
    startMasterTalkUrgentMotion() {
        var t,e,n,i=null!=(t=null==(e=this.masterTalk)?void 0:e.position)?t:B.ZERO;
        this.masterTalkMotionState={
            scale:1,baseX:i.x,baseY:i.y,x:0,y:0
        },null==(n=this.masterTalk)||n.setPosition(this.masterTalkMotionState.baseX,this.masterTalkMotionState.baseY,0)
    }
    loadTrialConfigs() {
        var t=o(s().mark((function t(){
            var e;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!this.trialConfigLoaded){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:return t.prev=2,t.next=5,ot.loadAll();
                    case 5:e=t.sent,this.trialRepository.load(e),this.trialConfigLoaded=!0,this.refresh(),t.next=14;
                    break;
                    case 11:t.prev=11,t.t0=t.catch(2),console.error("[LobbyPageController] Failed to load trial configs.",t.t0);
                    case 14:case"end":return t.stop()
                }
            }),t,this,[[2,11]])
        })));

        return t.apply(this,arguments)
    }
    refresh() {
        if(this.staminaLabel&&(this.staminaLabel.string=at.getCurrent()+"/"+at.maxStamina),this.coinLabel&&(this.coinLabel.string=""+D.getCurrent()),this.chapterProgressLabel){
            var t=J.getHighestTrialOrder(),e=Math.max(1,t);
            this.chapterProgressLabel.string=Math.min(e,I)+" / "+I,e>=I&&(this.chapterProgressLabel.string=I+" / "+I)
        }this.titleRoute.refresh(),this.playthroughHudView.refresh(),this.refreshShopOfferNotice(),this.refreshWheelFreeDrawNotice(),this.refreshDeityUpgradeNotice(),this.refreshBagNewWeaponNotice(),this.refreshAvatarEntry(),this.bringStartTransitionCoverToFrontIfNeeded()
    }
    getLobbyPlaythroughHudPosition() {
        return new B(0,557.194,30)
    }
    updateScrollingBackground(t) {
        var e;
        if(null!=(e=this.background)&&e.isValid){
            this.refreshScrollingBackgroundLayoutIfNeeded();
            for(var n=this.getActiveLobbyBackgroundLayers(),i=0; i<n.length;
            i+=1){
                var a,r=n[i];
                if(!(0===r.segments.length||r.loopWidth<=0)){
                    r.scrollOffset+=this.getLobbyBackgroundLayerScrollSpeed(r)*t,r.scrollOffset%=r.loopWidth;
                    for(var o=r.segmentStartX-r.scrollOffset,s=Math.abs((null==(a=r.baseNode)?void 0:a.scale.y)||1),l=this.getLobbyBackgroundLayerVerticalOffset(r)*s,u=0; u<r.segments.length;
                    u+=1){
                        var h=r.segments[u];
                        null!=h&&h.isValid&&h.setPosition(o+u*r.segmentWidth,l,0)
                    }
                }
            }this.updateLobbyLandmarks()
        }
    }
    refreshScrollingBackgroundLayoutIfNeeded() {
        var t,e,n=this.getLobbyBackgroundVisibleSize(),i=Math.abs(n.width-this.backgroundLayoutWidth)>=1,a=Math.abs(n.height-this.backgroundLayoutHeight)>=1;
        (i||a)&&(this.adaptBackground(),this.setupScrollingBackground(!1),this.layoutLobbyOverlayRoot(this.lobbyLandmarkRoot),null!=(t=this.lobbyLandmarkRoot)&&t.isValid&&this.placeLobbyLandmarkRootAboveBackground(this.lobbyLandmarkRoot),this.layoutLobbyOverlayRoot(this.lobbyCraneRoot),null!=(e=this.lobbyCraneRoot)&&e.isValid&&this.placeLobbyCraneRootBehindBottomLayer(this.lobbyCraneRoot))
    }
    updateMasterSequence(t) {
        var e,n,i;
        if(null!=(e=this.master)&&e.isValid){
            if(!this.isStartSprint&&this.masterTalkMotionState&&null!=(n=this.masterTalk)&&n.isValid&&(this.masterMotionTime+=t,this.masterTalkMotionState.x=6*Math.sin(this.masterMotionTime),this.masterTalkMotionState.scale=1+(Math.sin(2*this.masterMotionTime)>0?1.08-1:.96-1),this.masterTalk.setScale(this.masterTalkMotionState.scale,this.masterTalkMotionState.scale,1),this.masterTalk.setPosition(this.masterTalkMotionState.baseX+this.masterTalkMotionState.x,this.masterTalkMotionState.baseY+this.masterTalkMotionState.y,0)),this.masterFrames.length>0){
                this.masterFrameTimer+=t;
                var a=Math.floor(this.masterFrameTimer/.084)%this.masterFrames.length;
                a!==this.masterFrameIndex&&(this.masterFrameIndex=a,this.applyMasterFrame(a))
            }if(this.updateChaserRunMotion(t),this.masterShadowBreathState){
                this.masterBreathTime+=t;
                var r=.5*(Math.sin(1.5*this.masterBreathTime)+1),o=this.masterShadowBreathState.baseScale.x*(1.015+(.99-1.015)*r),s=this.masterShadowBreathState.baseScale.y*(.94+(1.04-.94)*r);
                if(this.masterShadowBreathState.opacity=.75+.12*Math.sin(1.2*this.masterBreathTime),this.master.setScale(o,s,this.masterShadowBreathState.baseScale.z),this.master.setPosition(this.masterShadowBreathState.basePosition.x,this.masterShadowBreathState.basePosition.y+this.masterShadowBreathState.anchorY*this.masterShadowBreathState.height*(s-this.masterShadowBreathState.baseScale.y),this.masterShadowBreathState.basePosition.z),null!=(i=this.masterShadowOpacity)&&i.isValid){
                    var l=Math.round(255*this.masterShadowBreathState.opacity);
                    this.masterShadowOpacity.opacity!==l&&(this.masterShadowOpacity.opacity=l)
                }
            }
        }
    }
    updateChaserRunMotion(t) {
        var e;
        if(null!=(e=this.chaserRoot)&&e.isValid){
            this.chaserRunTime+=t;
            for(var n=0; n<this.chaserNodes.length;
            n+=1){
                var i,a=this.chaserNodes[n];
                if(a.isValid){
                    var r=Me[n%Me.length],o=null!=(i=null==r?void 0:r.scale)?i:1,s=14*this.chaserRunTime+n*Math.PI*.65,l=Math.sin(s),u=Math.abs(l),h=o*(1+.08*u),d=o*(1-.1*u);
                    a.setScale(h,d,1),a.setRotationFromEuler(0,0,8*l);
                    var c=this.chaserShadows[n];
                    null!=c&&c.isValid&&c.setScale(1+.16*u,1-.1*u,1)
                }
            }
        }
    }
    setStartButtonInteractable(t) {
        var e=this.getButtonComponent(this.startButton);
        e&&(e.interactable=t)
    }
    setLobbyOpacity(t) {
        var e=Math.min(255,Math.max(0,Math.round(t))),n=function(t){
            if(null!=t&&t.isValid){
                var n=t.getComponent(k);
                n?n.opacity=e:(null!=t.getComponent(k)||t.addComponent(k),t.getComponent(k).opacity=e)
            }
        };
        n(this.master),n(this.masterTalk),n(this.chaserRoot);
        var i=this.getLobbyBackgroundSegments();
        i.length>0?i.forEach(n):n(this.background)
    }
    setLobbyRootOpacity(t) {
        var e,n;
        null!=(e=this.node)&&e.isValid&&((null!=(n=this.node.getComponent(k))?n:this.node.addComponent(k)).opacity=Math.min(255,Math.max(0,Math.round(t))))
    }
    hideLobbyForFastStart() {
        this.stopLobbyTweens(),this.destroyStaminaInsufficientTip(),this.destroyStaminaCostTip(),this.setLobbyRootOpacity(0),this.setLobbyOpacity(0)
    }
    fadeOutToBlack() {
        var t=o(s().mark((function t(){
            var e;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(e=this.ensureStartTransitionCover()){
                        t.next=3;
                        break
                    }return t.abrupt("return",Promise.resolve());
                    case 3:return t.next=5,this.ensureStartTransitionCoverSprite(e);
                    case 5:if(t.sent&&!this.isDestroyed&&e.isValid){
                        t.next=8;
                        break
                    }return t.abrupt("return",Promise.resolve());
                    case 8:return this.bringStartTransitionCoverToFront(e),t.abrupt("return",new Promise((function(t){
                        var n,i=null!=(n=e.getComponent(k))?n:e.addComponent(k);
                        i.opacity=0,w.stopAllByTarget(i),R(i).to(.78,{
                            opacity:255
                        },{
                            easing:"quadInOut"
                        }).call((function(){
                            i.opacity=255,t()
                        })).start()
                    })));
                    case 10:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    fadeOutLobby() {
        var t=this;
        return new Promise((function(e){
            t.setStartButtonInteractable(!1),e()
        }))
    }
    detachButtonListener(t,e) {
        var n,i;
        if(null!=t&&t.isValid){
            var a=this.getButtonComponent(t);
            if(a){
                var r=null!=(n=null==T||null==(i=T.EventType)?void 0:i.CLICK)?n:"click";
                Ct(a.node,r,e,this)
            }
        }
    }
    findStaminaAddButton() {
        var t,e,n=null!=(t=this.staminaRoot)?t:this.safeGetChildByName(this.node,"StaminaRoot");
        return null!=(e=this.safeGetChildByName(n,"StaminaAddButton"))?e:this.safeGetChildByName(this.node,"StaminaAddButton")
    }
    safeGetChildByName(t,e) {
        if(null==t||!t.isValid)return null;
        try{
            return t.getChildByName(e)
        }catch(t){
            return null
        }
    }
    findDescendantByName(t,e) {
        if(null==t||!t.isValid)return null;
        var n=this.safeGetChildByName(t,e);
        if(null!=n&&n.isValid)return n;
        for(var i,a=r(vt(t)); !(i=a()).done;
        ){
            var o=i.value,s=this.findDescendantByName(o,e);
            if(null!=s&&s.isValid)return s
        }return null
    }
    getButtonComponent(t) {
        var e;
        return null!=t&&t.isValid?null!=(e=t.getComponent(T))?e:t.getComponent("cc.Button"):null
    }
    playRunStartTransition() {
        var t=o(s().mark((function t(){
            var e,n,i,a,r,o,l,u,h,d,c,p,m,y,g,C=this;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(null!=(o=null!=(e=null==(n=this.master)?void 0:n.getChildByName("RunNode"))?e:this.master)&&o.isValid){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:if(l=[o],u=null!=(i=this.masterShadow)?i:this.node.getChildByName(Pe),h=this.masterTalk,null!=u&&u.isValid&&u!==o&&l.push(u),null!=h&&h.isValid&&h!==o&&l.push(h),null!=(a=this.chaserRoot)&&a.isValid?l.push(this.chaserRoot):vt(null!=(d=this.chaserRoot)?d:null).forEach((function(t){
                        t.isValid&&l.push(t)
                    })),l.forEach((function(t,e){
                        t.isValid&&t.setSiblingIndex(99990+e)
                    })),c=o.getComponent(f),p=.62,c){
                        t.next=16;
                        break
                    }return t.next=15,Promise.resolve();
                    case 15:return t.abrupt("return");
                    case 16:return m=b.getVisibleSize().width||(null==(r=this.node.getComponent(f))?void 0:r.width)||ye,y=l.reduce((function(t,e){
                        var n,i=e.getComponent(f),a=(null!=(n=null==i?void 0:i.width)?n:0)*e.scale.x,r=m/2+a/2-e.position.x+24;
                        return Math.max(t,r)
                    }),520),g=l.map((function(t){
                        return{
                            node:t,x:t.position.x,y:t.position.y
                        }
                    })),t.abrupt("return",new Promise((function(t){
                        var e,n=null!=(e=g[0])?e:null;
                        l.forEach((function(e,i){
                            var a=g[i],r=new B(a.x+y,a.y+6,0);
                            e!==(null==n?void 0:n.node)?R(e).to(p,{
                                position:r
                            },{
                                easing:"quadOut"
                            }).start():R(e).to(p,{
                                position:r
                            },{
                                easing:"quadOut"
                            }).call((function(){
                                c.setContentSize(.75*c.width,.75*c.height),C.refresh(),t()
                            })).start()
                        }))
                    })));
                    case 20:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    resetLobbyIdleMotionsForTransition() {
        var t,e,n,i;
        (this.masterTalkMotionState&&(this.masterTalkMotionState=null),this.resetMasterBreathTransform(),this.isStartSprint=!0,this.setLobbyOpacity(255),null!=(t=this.startTransitionCover)&&t.isValid)&&((null!=(i=this.startTransitionCover.getComponent(k))?i:this.startTransitionCover.addComponent(k)).opacity=0);
        null!=(e=this.master)&&e.isValid&&w.stopAllByTarget(this.master),null!=(n=this.masterTalk)&&n.isValid&&w.stopAllByTarget(this.masterTalk),this.stopLobbyTweens()
    }
    stopLobbyTweens() {
        this.masterTalkMotionState=null,this.resetMasterBreathTransform(),this.destroyLobbyCranes();
        var t=this.getLobbyBackgroundSegments();
        [].concat(t,[this.master,this.masterTalk,this.masterShadow,this.chaserRoot]).forEach((function(t){
            null!=t&&t.isValid&&w.stopAllByTarget(t)
        }))
    }
    resetMasterBreathTransform() {
        var t,e=this.masterShadowBreathState;
        this.masterShadowBreathState=null,this.masterShadowOpacity=null,e&&null!=(t=this.master)&&t.isValid&&(this.master.setScale(e.baseScale),this.master.setPosition(e.basePosition))
    }
    onStartGame() {
        var t=o(s().mark((function t(){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.next=2,this.startGame({
                        playClickSfx:!0
                    });
                    case 2:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    startGame(_a0) {
        var t=o(s().mark((function t(e){
            var n,i,a,r,o,l,u;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(void 0===e&&(e={

                    }),(null==(n=e.playClickSfx)||n)&&bt.playClickSfx(),!this.isStarting){
                        t.next=4;
                        break
                    }return t.abrupt("return");
                    case 4:if(!this.isCreatorMode()){
                        t.next=10;
                        break
                    }return this.isStarting=!0,this.setStartButtonInteractable(!1),this.resetLobbyIdleMotionsForTransition(),this.playStartTransition({
                        creatorSelection:Wt.getSelection()
                    }),t.abrupt("return");
                    case 10:if(i=mt(),a=null!==i,r=!0===(null==i?void 0:i.isLocalNewUser),o=null==i?void 0:i.trialOrder,l=null==i?void 0:i.customization,u=a,this.isStarting=!0,this.disposeDouyinCustomerAcquisitionFastStartWatcher(),this.setStartButtonInteractable(!1),e.fast&&a&&this.hideLobbyForFastStart(),u||at.consumeStartCost()){
                        t.next=27;
                        break
                    }return this.isStarting=!1,this.setStartButtonInteractable(!0),this.setLobbyRootOpacity(255),this.refresh(),this.showStaminaInsufficientTip(),t.abrupt("return");
                    case 27:if(!e.fast||!a){
                        t.next=31;
                        break
                    }return t.next=30,this.startBattleImmediately({
                        trialOrderOverride:o,directPlayCustomerAcquisitionNewUser:r,directPlayCustomerAcquisition:a,directPlayCustomization:l,directPlayFreeStart:u
                    });
                    case 30:return t.abrupt("return");
                    case 31:this.refresh(),this.resetLobbyIdleMotionsForTransition(),this.playCoinsChime(),this.playStartTransition({
                        trialOrderOverride:o,directPlayCustomerAcquisitionNewUser:r,directPlayCustomerAcquisition:a,directPlayCustomization:l,directPlayFreeStart:u
                    });
                    case 35:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    onShopTap() {
        if(!isShopEnabled())return;
        var t=this;
        bt.playClickSfx(),ft.trackVisitFunction(ft.FUNCTIONS.SHOP),lt.openShopPopup(this.node,{
            source:"lobby",onClose:function(){
                return t.refresh()
            }
        })
    }
    onDeityAtlasTap() {
        var t=this;
        bt.playClickSfx(),ft.trackVisitFunction(ft.FUNCTIONS.DEITY),lt.openDeityAtlasPopup(this.node,{
            onClose:function(){
                return t.refresh()
            }
        })
    }
    onBagTap() {
        var t=this;
        bt.playClickSfx(),ft.trackVisitFunction(ft.FUNCTIONS.BAG),lt.openWeaponHallPopup(this.node,{
            onClose:function(){
                return t.refresh()
            }
        })
    }
    onWheelTap() {
        var t=this;
        bt.playClickSfx(),ft.trackVisitFunction(ft.FUNCTIONS.WHEEL),lt.openBlessingWheelPopup(this.node,{
            onClose:function(){
                return t.refresh()
            }
        })
    }
    onAnnouncementTap() {
        var t=this,e=this.node.getChildByName(Ye);
        this.markAnnouncementRead(),this.hideAnnouncementNotice(e),bt.playClickSfx(),lt.openGameAnnouncementPopup(this.node,{
            onClose:function(){
                return t.refresh()
            }
        })
    }
    onStaminaTap() {
        var t=this;
        bt.playClickSfx(),ft.trackVisitFunction(ft.FUNCTIONS.STAMINA),lt.openStaminaPopup(this.node,{
            onClose:function(){
                return t.refresh()
            }
        })
    }
    onAvatarTap() {
        var t=this;
        zt()&&(bt.playClickSfx(),lt.openAvatarSelectionPopup(this.node,{
            onSelected:function(){
                t.refreshAvatarEntry(),t.refreshMasterSkinSequence()
            },onClose:function(){
                t.refreshAvatarEntry(),t.refreshMasterSkinSequence()
            }
        }))
    }
    onSettingsTap(t) {
        bt.playClickSfx(),(null==t?void 0:t.target)instanceof c&&"PauseButton"!==t.target.name||(ft.trackVisitFunction(ft.FUNCTIONS.SETTINGS),lt.openSettingsPopup(this.node,this.createLobbySettingsOptions()))
    }
    createLobbySettingsOptions() {
        var t=this,e={
            onClose:function(){
                return t.refresh()
            }
        };
        return this.isWebRuntime()?(e.levelSelector={
            currentOrder:this.isCreatorMode()?Wt.getSelection().trialOrder:G.getCurrentTrialOrder(I),maxOrder:WEB_LEVEL_SELECTOR_MAX_ORDER,options:this.createWebLevelSelectorOptions(),onSelect:function(e){
                return t.onWebLevelSelected(e)
            }
        },e.cycleSelector={
            currentCycle:this.isCreatorMode()?Wt.getSelection().currentCycle:G.getCurrentCycle(),maxCycle:Gt,options:this.createWebCycleSelectorOptions(),onSelect:function(e){
                return t.onWebCycleSelected(e)
            }
        },e):(e.playerDisplayIdProvider=function(){
            return _.getDisplayId()
        },e)
    }
    createWebCycleSelectorOptions() {
        return Array.from({
            length:Gt
        },(function(t,e){
            var n=e+1;
            return{
                cycle:n,label:"第"+n+"周目"
            }
        }))
    }
    createWebLevelSelectorOptions() {
        var t=this.trialRepository.getAll();
        return t.length>0?t.filter((function(t){
            return t.order<=WEB_LEVEL_SELECTOR_MAX_ORDER
        })).map((function(t){
            return{
                order:t.order,label:"第"+t.order+"关 "+t.title
            }
        })):Array.from({
            length:WEB_LEVEL_SELECTOR_MAX_ORDER
        },(function(t,e){
            var n=e+1;
            return{
                order:n,label:"第"+n+"关"
            }
        }))
    }
    onWebLevelSelected(t) {
        var e=Math.max(1,Math.min(WEB_LEVEL_SELECTOR_MAX_ORDER,Math.floor(Number(t)||1)));
        this.isCreatorMode()?Wt.setTrialOrder(e):G.setCurrentProgress(e,G.getCurrentCycle(),I),V.clearBattleRunConfig(),this.refresh()
    }
    onWebCycleSelected(t) {
        var e=Math.max(1,Math.floor(Number(t)||1));
        this.isCreatorMode()?Wt.setCurrentCycle(e):G.setCurrentProgress(G.getCurrentTrialOrder(I),e,I),V.clearBattleRunConfig(),this.refresh()
    }
    showStaminaInsufficientTip(t) {
        var e=this,n=null==t?void 0:t.clone(),i=++this.staminaInsufficientTipSerial;
        wt.loadSpriteFrame(Ve,(function(t,a){
            i===e.staminaInsufficientTipSerial&&!e.isDestroyed&&e.node.isValid&&(!t&&a?e.createStaminaInsufficientTip(a,n):console.warn("[LobbyPageController] Failed to load stamina tip background: "+Ve,t))
        }))
    }
    createStaminaInsufficientTip(t,e) {
        var n=this;
        if(!this.isDestroyed&&this.node.isValid){
            this.destroyStaminaInsufficientTip();
            var i=this.getStaminaTipPosition(e),a=new c("StaminaInsufficientTip");
            a.layer=this.node.layer;
            var r=a.addComponent(f);
            r.setContentSize(Oe,De),a.setPosition(i.x,i.y+-14,0),a.setScale(ze,ze,1);
            var o=a.addComponent(p);
            o.sizeMode=p.SizeMode.CUSTOM,o.type=p.Type.SLICED,o.spriteFrame=t,r.setContentSize(Oe,De);
            var s=a.addComponent(k);
            s.opacity=0;
            var l=new c("StaminaInsufficientTipLabel");
            l.layer=a.layer,l.addComponent(f).setContentSize(320,De),l.setPosition(B.ZERO);
            var u=l.addComponent(d);
            u.string="体力不足",u.fontSize=28,u.lineHeight=34,u.color=We,u.horizontalAlign=d.HorizontalAlign.CENTER,u.verticalAlign=d.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=d.Overflow.SHRINK,u.enableOutline=!0,u.outlineColor=_e,u.outlineWidth=2,a.addChild(l),this.node.addChild(a),a.setSiblingIndex(Math.max(0,St(this.node)-1)),this.staminaInsufficientTipNode=a,R(s).to(He,{
                opacity:255
            },{
                easing:"quadOut"
            }).delay(1).to(.22,{
                opacity:0
            },{
                easing:"quadIn"
            }).start(),R(a).to(He,{
                position:i,scale:new B(1,1,1)
            },{
                easing:"backOut"
            }).delay(1).to(.22,{
                position:new B(i.x,i.y+24,0)
            },{
                easing:"quadIn"
            }).call((function(){
                n.staminaInsufficientTipNode===a&&(n.staminaInsufficientTipNode=null),a.destroy()
            })).start()
        }
    }
    getStaminaTipPosition(t) {
        var e,n=this.node.getComponent(f);
        if(t&&n){
            var i=n.convertToNodeSpaceAR(t);
            return new B(i.x,i.y+165,0)
        }var a=null!=(e=this.startButton)?e:this.safeGetChildByName(this.node,"StartButton");
        return null!=a&&a.isValid?new B(a.position.x,a.position.y+165,0):new B(0,-250,0)
    }
    destroyStaminaInsufficientTip() {
        var t=this.staminaInsufficientTipNode;
        if(this.staminaInsufficientTipNode=null,null!=t&&t.isValid){
            w.stopAllByTarget(t);
            var e=t.getComponent(k);
            e&&w.stopAllByTarget(e),t.destroy()
        }
    }
    showStaminaCostTip(t) {
        var e=this,n=null==t?void 0:t.clone(),i=++this.staminaCostTipSerial;
        wt.loadSpriteFrame(Ve,(function(t,a){
            i===e.staminaCostTipSerial&&!e.isDestroyed&&e.node.isValid&&(!t&&a?wt.loadSpriteFrame(Ge,(function(t,r){
                i===e.staminaCostTipSerial&&!e.isDestroyed&&e.node.isValid&&(!t&&r||console.warn("[LobbyPageController] Failed to load stamina cost tip icon: "+Ge,t),e.createStaminaCostTip(a,null!=r?r:null,n))
            })):console.warn("[LobbyPageController] Failed to load stamina cost tip background: "+Ve,t))
        }))
    }
    createStaminaCostTip(t,e,n) {
        var i=this;
        if(!this.isDestroyed&&this.node.isValid){
            this.destroyStaminaCostTip();
            var a=this.getStaminaTipPosition(n),r=new c("StaminaCostTip");
            r.layer=this.node.layer;
            var o=r.addComponent(f);
            o.setContentSize(Oe,De),r.setPosition(a.x,a.y+-14,0),r.setScale(ze,ze,1);
            var s=r.addComponent(p);
            s.sizeMode=p.SizeMode.CUSTOM,s.type=p.Type.SLICED,s.spriteFrame=t,o.setContentSize(Oe,De);
            var l=r.addComponent(k);
            if(l.opacity=0,e){
                var u=new c("StaminaCostTipIcon");
                u.layer=r.layer,u.addComponent(f).setContentSize(44,44),u.setPosition(-84,0,0);
                var h=u.addComponent(p);
                h.spriteFrame=e,h.sizeMode=p.SizeMode.CUSTOM,r.addChild(u)
            }var m=new c("StaminaCostTipLabel");
            m.layer=r.layer,m.addComponent(f).setContentSize(220,De),m.setPosition(38,0,0);
            var y=m.addComponent(d);
            y.string="体力 -"+at.startCost,y.fontSize=28,y.lineHeight=34,y.color=qe,y.horizontalAlign=d.HorizontalAlign.CENTER,y.verticalAlign=d.VerticalAlign.CENTER,y.enableWrapText=!1,y.overflow=d.Overflow.SHRINK,y.enableOutline=!0,y.outlineColor=_e,y.outlineWidth=2,r.addChild(m),this.node.addChild(r),r.setSiblingIndex(Math.max(0,St(this.node)-1)),this.staminaCostTipNode=r,R(l).to(He,{
                opacity:245
            },{
                easing:"quadOut"
            }).delay(.48).to(.18,{
                opacity:0
            },{
                easing:"quadIn"
            }).start(),R(r).to(He,{
                position:a,scale:new B(1,1,1)
            },{
                easing:"backOut"
            }).delay(.48).to(.18,{
                position:new B(a.x,a.y+24,0)
            },{
                easing:"quadIn"
            }).call((function(){
                i.staminaCostTipNode===r&&(i.staminaCostTipNode=null),r.destroy()
            })).start()
        }
    }
    destroyStaminaCostTip() {
        var t=this.staminaCostTipNode;
        if(this.staminaCostTipNode=null,null!=t&&t.isValid){
            w.stopAllByTarget(t);
            var e=t.getComponent(k);
            e&&w.stopAllByTarget(e),t.destroy()
        }
    }
    playHuaguoshanStaminaCostPresentation(_a0) {
        var t=o(s().mark((function t(e){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return this.showStaminaCostTip(e),t.next=3,this.playStaminaFlyAnimation(e);
                    case 3:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    playStartTransition(_a0,_a1) {
        var t=o(s().mark((function t(e,n){
            var i,a,r,o,l,u,h,d;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return void 0===e&&(e={

                    }),i=e.creatorSelection,a=!i&&!0!==e.directPlayFreeStart,r=M.preloadBattleEntry().then((function(){
                        return null
                    }),(function(t){
                        return t
                    })),t.prev=4,this.isStartSprint=!0,o=null!=n?n:this.fadeOutToBlack(),a&&this.showStaminaCostTip(),this.bringStartTransitionCoverToFrontIfNeeded(),l=this.fadeOutLobby(),t.next=12,this.delaySeconds(0);
                    case 12:return u=a?this.playStaminaFlyAnimation():Promise.resolve(),t.next=15,o;
                    case 15:return this.battleEntryLoadingIndicator.schedule(),t.next=18,Promise.all([r,l,u]);
                    case 18:if(h=t.sent,!(d=h[0])){
                        t.next=22;
                        break
                    }throw d;
                    case 22:if(this.battleEntryLoadingIndicator.cancel(),!i){
                        t.next=28;
                        break
                    }return t.next=26,V.startBattle("trialTest",{
                        trialOrder:i.trialOrder,currentCycle:i.currentCycle
                    });
                    case 26:t.next=30;
                    break;
                    case 28:return t.next=30,V.startBattle("normal",{
                        trialOrder:e.trialOrderOverride,directPlayCustomerAcquisitionNewUser:!0===e.directPlayCustomerAcquisitionNewUser,directPlayCustomerAcquisition:!0===e.directPlayCustomerAcquisition,directPlayCustomization:e.directPlayCustomization
                    });
                    case 30:t.next=42;
                    break;
                    case 32:t.prev=32,t.t0=t.catch(4),this.battleEntryLoadingIndicator.cancel(),a&&at.add(at.startCost),this.refresh(),this.isStarting=!1,this.isStartSprint=!1,this.setStartButtonInteractable(!0),this.setLobbyOpacity(255),console.error("[LobbyPageController] Failed to play start transition.",t.t0);
                    case 42:case"end":return t.stop()
                }
            }),t,this,[[4,32]])
        })));

        return t.apply(this,arguments)
    }
    startBattleImmediately(_a0) {
        var t=o(s().mark((function t(e){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return void 0===e&&(e={

                    }),t.prev=1,this.battleEntryLoadingIndicator.schedule(),t.next=5,M.preloadBattleEntry();
                    case 5:return this.battleEntryLoadingIndicator.cancel(),t.next=8,V.startBattle("normal",{
                        trialOrder:e.trialOrderOverride,directPlayCustomerAcquisitionNewUser:!0===e.directPlayCustomerAcquisitionNewUser,directPlayCustomerAcquisition:!0===e.directPlayCustomerAcquisition,directPlayCustomization:e.directPlayCustomization
                    });
                    case 8:t.next=21;
                    break;
                    case 10:t.prev=10,t.t0=t.catch(1),this.battleEntryLoadingIndicator.cancel(),!0!==e.directPlayFreeStart&&at.add(at.startCost),this.refresh(),this.isStarting=!1,this.isStartSprint=!1,this.setStartButtonInteractable(!0),this.setLobbyRootOpacity(255),this.setLobbyOpacity(255),console.error("[LobbyPageController] Failed to fast start Douyin customer acquisition battle.",t.t0);
                    case 21:case"end":return t.stop()
                }
            }),t,this,[[1,10]])
        })));

        return t.apply(this,arguments)
    }
    delaySeconds(t) {
        var e=this;
        return new Promise((function(n){
            e.scheduleOnce(n,Math.max(0,t))
        }))
    }
    ensureStartTransitionCover() {
        // 隐藏开始游戏的黑色过渡遮罩（StartTransitionCover），不再创建/显示
        return null;
        var t;
        if(null!=(t=this.startTransitionCover)&&t.isValid){
            var e,n=this.startTransitionCover,i=null!=(e=n.getComponent(k))?e:n.addComponent(k),a=n.getComponent(p),r=n.getComponent(L);
            return null!=n.getComponent(N)||n.addComponent(N),a&&(a.enabled=!0,a.sizeMode=p.SizeMode.CUSTOM),r&&(r.enabled=!1),this.resizeStartTransitionCover(n),i.opacity=0,n.active=!0,n.setParent(this.node),n.setPosition(0,0,999),this.applyStartTransitionCoverLayer(n),this.bringStartTransitionCoverToFront(n),n
        }var o=this.node.getChildByName("StartTransitionCover");
        if(null!=o&&o.isValid){
            var s;
            this.startTransitionCover=o;
            var l=null!=(s=o.getComponent(k))?s:o.addComponent(k),u=o.getComponent(p),h=o.getComponent(L);
            return null!=o.getComponent(N)||o.addComponent(N),u&&(u.enabled=!0,u.sizeMode=p.SizeMode.CUSTOM),h&&(h.enabled=!1),this.resizeStartTransitionCover(o),l.opacity=0,o.active=!0,o.setPosition(o.position.x,o.position.y,999),this.applyStartTransitionCoverLayer(o),this.bringStartTransitionCoverToFront(o),o
        }var d=new c("StartTransitionCover");
        d.setParent(this.node),d.addComponent(N);
        var m=d.addComponent(f),y=this.getStartTransitionCoverSize();
        return m.setContentSize(y.width,y.height),d.addComponent(p).sizeMode=p.SizeMode.CUSTOM,d.addComponent(k).opacity=0,d.setPosition(0,0,999),this.applyStartTransitionCoverLayer(d),this.startTransitionCover=d,this.bringStartTransitionCoverToFront(d),d
    }
    bringStartTransitionCoverToFrontIfNeeded() {
        var t,e,n=null!=(t=this.startTransitionCover)&&t.isValid?this.startTransitionCover:this.node.getChildByName("StartTransitionCover");
        if(null!=n&&n.isValid&&n.active){
            var i=n.getComponent(k);
            !this.isStarting&&(null!=(e=null==i?void 0:i.opacity)?e:0)<=0||(this.startTransitionCover=n,this.bringStartTransitionCoverToFront(n))
        }
    }
    bringStartTransitionCoverToFront(t) {
        null!=t&&t.isValid&&t.parent===this.node&&(t.setPosition(t.position.x,t.position.y,999),t.setSiblingIndex(Math.max(0,St(this.node)-1)),this.applyStartTransitionCoverLayer(t))
    }
    applyStartTransitionCoverLayer(t) {
        var e=this.node.layer;
        !function t(n){
            n.layer=e;
            for(var i,a=r(vt(n)); !(i=a()).done;
            ){
                t(i.value)
            }
        }(t)
    }
    resizeStartTransitionCover(t) {
        var e,n=null!=(e=t.getComponent(f))?e:t.addComponent(f),i=this.getStartTransitionCoverSize();
        n.setContentSize(i.width,i.height)
    }
    ensureStartTransitionCoverSprite(_a0) {
        var t=o(s().mark((function t(e){
            var n,i,a;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if((i=e.getComponent(L))&&(i.enabled=!1),(a=null!=(n=e.getComponent(p))?n:e.addComponent(p)).enabled=!0,a.sizeMode=p.SizeMode.CUSTOM,a.spriteFrame){
                        t.next=9;
                        break
                    }return t.next=8,this.loadSingleSpriteFrame(Ee);
                    case 8:a.spriteFrame=t.sent;
                    case 9:if(a.spriteFrame){
                        t.next=12;
                        break
                    }return console.warn("[LobbyPageController] Failed to load start transition cover sprite: "+Ee),t.abrupt("return",null);
                    case 12:return t.abrupt("return",a);
                    case 13:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    getStartTransitionCoverSize() {
        var t,e,n=b.getVisibleSize(),i=this.node.getComponent(f);
        return{
            width:Math.max(1440,n.width,null!=(t=null==i?void 0:i.width)?t:0,ye),height:Math.max(2200,n.height,null!=(e=null==i?void 0:i.height)?e:0,me)
        }
    }
    redrawBlackCover(t,e,n,i) {
        void 0===i&&(i=255),t.clear(),t.fillColor=new h(0,0,0,Math.max(0,Math.min(255,Math.round(i)))),t.rect(-e/2,-n/2,e,n),t.fill()
    }
    playStaminaFlyAnimation(_a0) {
        var t=o(s().mark((function t(e){
            var n,i,a,r,o,l,u,h,d,c,p,m,y,b,g,C,v,S,T;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(o=this.node.getComponent(f),l=null!=(n=this.staminaRoot)?n:this.node.getChildByName("StaminaRoot"),u=null!=(i=this.startButton)?i:this.node.getChildByName("StartButton"),h=null==l?void 0:l.getComponent(f),d=null!=(a=this.energyFlyRoot)?a:this.node.getChildByName("StartEnergyFlyRoot"),c=null!=(r=null==e?void 0:e.clone())?r:null!=u&&u.isValid?u.getWorldPosition().clone():null,o&&h&&l&&d&&c){
                        t.next=9;
                        break
                    }return console.warn("[LobbyPageController] Start transition nodes are not ready."),t.abrupt("return");
                    case 9:p=o.convertToNodeSpaceAR(l.getWorldPosition()),m=o.convertToNodeSpaceAR(c),y=[],b=0;
                    case 13:if(!(b<5)){
                        t.next=27;
                        break
                    }if(g=Ne[b],C=this.getFlyingEnergyIcon(d,b)){
                        t.next=18;
                        break
                    }return t.abrupt("continue",24);
                    case 18:v=new B(p.x+g.startX,p.y+g.startY,0),S=new B(m.x+g.endX,m.y+g.endY,0),T=new B((v.x+S.x)/2+(b%2==0?-42:38),Math.max(v.y,S.y)+64+10*b,0),C.setPosition(v.x,v.y,v.z),C.setScale(g.scale,g.scale,1),y.push(this.animateFlyingEnergyIcon(C,v,T,S,g.scale,g.duration,g.delay));
                    case 24:b+=1,t.next=13;
                    break;
                    case 27:return t.next=29,Promise.all(y);
                    case 29:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    getFlyingEnergyIcon(t,e) {
        var n,i,a=t.getChildByName("StartEnergyFly_"+e);
        return a?(w.stopAllByTarget(a),a.active=!0,a.setPosition(0,0,0),a.setScale(1,1,1),null==(n=a.getComponent(f))||n.setContentSize(Re,88),(null!=(i=a.getComponent(k))?i:a.addComponent(k)).opacity=255,a):null
    }
    animateFlyingEnergyIcon(t,e,n,i,a,r,o) {
        var s=this;
        return new Promise((function(l){
            if(null!=t&&t.isValid){
                var u=t.getComponent(k);
                if(u){
                    var h=!1,d={
                        t:0
                    },c=function(){
                        h||(h=!0,null!=t&&t.isValid&&(w.stopAllByTarget(t),w.stopAllByTarget(d),t.active=!1),l())
                    };
                    R(d).delay(o).to(r,{
                        t:1
                    },{
                        easing:"quadInOut",onUpdate:function(){
                            if(null==t||!t.isValid)return w.stopAllByTarget(d),void c();
                            s.updateBezierNode(t,e,n,i,a,d.t),u.opacity=Math.round(255*(1-Math.max(0,d.t-.72)/.28))
                        }
                    }).call(c).start()
                }else l()
            }else l()
        }))
    }
    updateBezierNode(t,e,n,i,a,r) {
        if(t&&t.isValid){
            var o=1-r,s=o*o*e.x+2*o*r*n.x+r*r*i.x,l=o*o*e.y+2*o*r*n.y+r*r*i.y,u=a*(1+.15*Math.sin(r*Math.PI));
            t.setPosition(s,l,0),t.setScale(u,u,1)
        }
    }
    playCoinsChime() {
        for(var t=this,e=0,n=0; n<5;
        n+=1)0!==n?(e+=.08+.12*Math.random(),this.scheduleOnce((function(){
            !t.isDestroyed&&t.node.isValid&&bt.playCoinsSfx()
        }),e)):bt.playCoinsSfx()
    }
    loadSingleSpriteFrame(_a0) {
        var t=o(s().mark((function t(e){
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.abrupt("return",new Promise((function(t){
                        wt.loadSpriteFrame(e,(function(e,n){
                            t(!e&&n?n:null)
                        }))
                    })));
                    case 1:case"end":return t.stop()
                }
            }),t)
        })));

        return t.apply(this,arguments)
    }
    loadSpriteFrameWithFallback(_a0) {
        var t=o(s().mark((function t(e){
            var n;
            return s().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:return t.next=2,this.loadSingleSpriteFrame(e);
                    case 2:if(!(n=t.sent)){
                        t.next=5;
                        break
                    }return t.abrupt("return",n);
                    case 5:return t.abrupt("return",this.loadSingleSpriteFrame(e+".png"));
                    case 6:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    createFullGridSequenceFrames(t,e,n) {
        var i,a,r=[];
        if(e<=0||n<=0)return r;
        for(var o=((null==(i=t.texture)?void 0:i.width)||t.originalSize.width||t.rect.width)/e,s=((null==(a=t.texture)?void 0:a.height)||t.originalSize.height||t.rect.height)/n,l=0; l<n;
        l+=1)for(var u=0; u<e;
        u+=1){
            var h=new x;
            h.texture=t.texture,h.rect=new P(u*o,l*s,o,s),h.originalSize=new F(o,s),h.packable=!1,r.push(h)
        }return r
    }
    randomRange(t,e) {
        return t+Math.random()*Math.max(0,e-t)
    }
    clamp(t,e,n) {
        return Math.min(n,Math.max(e,t))
    }
    applyMasterFrame(t) {
        var e;
        if(null!=(e=this.master)&&e.isValid&&0!==this.masterFrames.length){
            var n=(t%this.masterFrames.length+this.masterFrames.length)%this.masterFrames.length,i=this.masterFrames[n],a=this.master.getComponent(p);
            a&&(a.spriteFrame=i)
        }
    }
}

const e = LobbyPageController;
