// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MoneyTreePopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Vec3, Color, Tween, UIOpacity, Label, Button, Sprite, view, instantiate, UITransform, tween, Node, SpriteFrame, Rect, Size, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { isMoneyTreeEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { AdService } from './AdService';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
import { COIN_CHANGED_EVENT, CoinService } from './CoinService';
import { MONEY_TREE_CHANGED_EVENT, MoneyTreeService } from './MoneyTreeService';
import { getNodeChildCount, safeOff } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupMask } from './PopupMask';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = createForOfIteratorHelperLoose;
const i = asyncToGenerator;
const o = regeneratorRuntime;
const s = _decorator;
const r = Vec3;
const l = Color;
const u = Tween;
const h = UIOpacity;
const d = Label;
const c = Button;
const g = Sprite;
const p = view;
const f = instantiate;
const C = UITransform;
const m = tween;
const b = Node;
const y = SpriteFrame;
const v = Rect;
const B = Size;
const S = Component;
const w = AudioManager;
const k = isMoneyTreeEnabled;
const F = GlobalEventBus;
const R = AdService;
const L = COIN_CHANGED_EVENT;
const x = CoinService;
const T = MONEY_TREE_CHANGED_EVENT;
const A = MoneyTreeService;
const N = getNodeChildCount;
const P = safeOff;
const I = ResourceLoadCache;
const O = isEditorPrefabEditing;
const V = PopupMask;

var H;
var M = s.ccclass;
var z = "ShakeButtonLabel";
var E = "ShakeAdIcon";
var q = "textures/battle/effects/coin/spriteFrame";
var _ = "textures/ui/popups/btn02/spriteFrame";
var D = new r(-297,395,40);
var G = .85;
var W = Math.round(390);
var K = W-54;
var Z = new l(112,255,96,255);
var U = new l(240,226,196,255);
var j = new l(255,216,73,255);
var Y = -186;
var $ = [{x:-170,y:166,size:30,frameOffset:0,rotation:-8},{x:-112,y:136,size:43,frameOffset:3,rotation:6},{x:-210,y:72,size:27,frameOffset:6,rotation:-12},{x:-142,y:40,size:39,frameOffset:1,rotation:8},{x:-70,y:88,size:32,frameOffset:4,rotation:-4},{x:-20,y:184,size:48,frameOffset:2,rotation:4},{x:46,y:150,size:34,frameOffset:5,rotation:-6},{x:106,y:112,size:45,frameOffset:0,rotation:9},{x:174,y:74,size:31,frameOffset:3,rotation:-10},{x:218,y:32,size:26,frameOffset:6,rotation:12},{x:-34,y:28,size:37,frameOffset:1,rotation:-7},{x:56,y:24,size:47,frameOffset:4,rotation:5},{x:122,y:-18,size:29,frameOffset:7,rotation:-5},{x:-82,y:-26,size:33,frameOffset:2,rotation:7}];

@ccclass('MoneyTreePopupController')
export class MoneyTreePopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.closeCallback=null,this.treeNode=null,this.hangingCoinRoot=null,this.coinFlyRoot=null,this.coinRoot=null,this.coinLabel=null,this.shakeButton=null,this.shakeButtonSprite=null,this.shakeButtonLabel=null,this.shakeAdIcon=null,this.doubleClaimButton=null,this.doubleClaimButtonSprite=null,this.doubleClaimButtonLabel=null,this.doubleClaimAdIcon=null,this.progressLabel=null,this.dailyLabel=null,this.rewardLabel=null,this.toastNode=null,this.toastLabel=null,this.coinSpriteFrame=null,this.coinSequenceFrames=[],this.coinSequenceLoadFailed=!1,this.hangingCoinNodes=[],this.hangingCoinFrameIndex=0,this.lastHangingCoinCount=-1,this.shakeButtonFreeFrame=null,this.shakeButtonAdFrame=null,this.requestedShakeButtonFramePath="",this.busy=!1,this.rewardRevealActive=!1,this.claimButtonsVisible=!1,this.destroyed=!1,this.toastSerial=0,this.reportedAdEntryPhase="",this.preserveHangingCoinsForShake=!1,this.moneyTreeChangedHandler=function(e){
            return t.refresh(e)
        },this.coinChangedHandler=function(e){
            return t.refreshCoinLabel(e)
        },this.advanceHangingCoinFrames=function(){
            t.coinSequenceFrames.length&&(t.hangingCoinFrameIndex=(t.hangingCoinFrameIndex+1)%t.coinSequenceFrames.length,t.hangingCoinNodes.forEach((function(e,n){
                if(null!=e&&e.isValid&&e.active){
                    var i=e.getComponent(g);
                    if(i){
                        var o,a=null!=(o=$[n])?o:$[0];
                        i.spriteFrame=t.coinSequenceFrames[(t.hangingCoinFrameIndex+a.frameOffset)%t.coinSequenceFrames.length]
                    }
                }
            })))
        },this.onShakeTap=i(o().mark((function e(){
            var n;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(k()){
                        e.next=3;
                        break
                    }return t.showToast("功能暂未开放"),e.abrupt("return");
                    case 3:if(!t.busy){
                        e.next=5;
                        break
                    }return e.abrupt("return");
                    case 5:if(w.playClickSfx(),!((n=A.getSnapshot()).pendingReward>0)){
                        e.next=10;
                        break
                    }return t.claimReward(!1),e.abrupt("return");
                    case 10:if(n.eligible){
                        e.next=13;
                        break
                    }return t.skipCooldownWithAd(),e.abrupt("return");
                    case 13:t.startShake();
                    case 14:case"end":return e.stop()
                }
            }),e)
        }))),this.onDoubleClaimTap=function(){
            !t.busy&&A.getSnapshot().pendingReward>0&&(w.playClickSfx(),t.claimReward(!0))
        },this.onClose=function(){
            if(!t.busy){
                w.playClickSfx();
                var e=t.closeCallback;
                t.closeCallback=null,t.node.destroy(),null==e||e()
            }
        }
    }
    setup(e) {
        var t;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null
    }
    start() {
        if(!O()){
            var e;
            if(!k())return this.node.destroy(),null==(e=this.closeCallback)||e.call(this),void(this.closeCallback=null);
            this.bindNodes();
            var t=V.ensure(this.node);
            this.bindButton(t,this.onClose),this.bindButton(this.node.getChildByPath("ContentRoot/CloseButton"),this.onClose),this.bindButton(this.node.getChildByPath("ContentRoot/ShakeButton"),this.onShakeTap),F.on(T,this.moneyTreeChangedHandler),F.on(L,this.coinChangedHandler),this.layoutCoinHud(),this.refreshCoinLabel(),this.loadCoinFrame(),this.refresh(A.getSnapshot())
        }
    }
    onDestroy() {
        var e,t,i,o,a;
        this.destroyed=!0,F.off(T,this.moneyTreeChangedHandler),F.off(L,this.coinChangedHandler),this.unbindButton(this.node.getChildByName(V.nodeName),this.onClose),this.unbindButton(this.node.getChildByPath("ContentRoot/CloseButton"),this.onClose),this.unbindButton(this.node.getChildByPath("ContentRoot/ShakeButton"),this.onShakeTap),this.unbindButton(null!=(e=null==(t=this.doubleClaimButton)?void 0:t.node)?e:null,this.onDoubleClaimTap),null!=(i=this.treeNode)&&i.isValid&&u.stopAllByTarget(this.treeNode),null!=(o=this.hangingCoinRoot)&&o.isValid&&u.stopAllByTarget(this.hangingCoinRoot);
        for(var s,r=n(this.hangingCoinNodes); !(s=r()).done;
        ){
            var l=s.value;
            null!=l&&l.isValid&&u.stopAllByTarget(l)
        }if(this.unschedule(this.advanceHangingCoinFrames),null!=(a=this.toastNode)&&a.isValid){
            var d=this.toastNode.getComponent(h);
            d&&u.stopAllByTarget(d)
        }
    }
    bindNodes() {
        var e,t,n,i,o,a,s,r,l,u,h,p,f,C,m,b;
        this.treeNode=this.node.getChildByPath("ContentRoot/TreeSprite"),this.hangingCoinRoot=this.node.getChildByPath("ContentRoot/HangingCoinRoot"),this.coinFlyRoot=this.node.getChildByPath("ContentRoot/CoinFlyRoot"),this.coinRoot=this.node.getChildByName("CoinRoot"),this.coinLabel=null!=(e=null==(t=this.coinRoot)||null==(t=t.getChildByName("CoinLabel"))?void 0:t.getComponent(d))?e:null;
        var y=this.node.getChildByPath("ContentRoot/ShakeButton");
        this.shakeButton=null!=(n=null==y?void 0:y.getComponent(c))?n:null,this.shakeButtonSprite=null!=(i=null==y?void 0:y.getComponent(g))?i:null,this.shakeButtonFreeFrame=null!=(o=null==(a=this.shakeButtonSprite)?void 0:a.spriteFrame)?o:null,this.shakeButtonLabel=null!=(s=null==(r=this.node.getChildByPath("ContentRoot/ShakeButton/ShakeButtonLabel"))?void 0:r.getComponent(d))?s:null,this.shakeAdIcon=this.node.getChildByPath("ContentRoot/ShakeButton/ShakeAdIcon"),this.ensureDoubleClaimButton(null!=y?y:null),this.progressLabel=null!=(l=null==(u=this.node.getChildByPath("ContentRoot/ProgressLabel"))?void 0:u.getComponent(d))?l:null,this.dailyLabel=null!=(h=null==(p=this.node.getChildByPath("ContentRoot/DailyLabel"))?void 0:p.getComponent(d))?h:null,this.rewardLabel=null!=(f=null==(C=this.node.getChildByPath("ContentRoot/RewardLabel"))?void 0:C.getComponent(d))?f:null,this.toastNode=this.node.getChildByPath("ContentRoot/Toast"),this.toastLabel=null!=(m=null==(b=this.toastNode)||null==(b=b.getChildByName("ToastLabel"))?void 0:b.getComponent(d))?m:null
    }
    layoutCoinHud() {
        var e=this.coinRoot;
        if(null!=e&&e.isValid){
            var t=p.getVisibleSize(),n=-(t.width||720)/2+34,i=(t.height||1280)/2-51-68-36-49.3-16;
            e.setScale(G,G,1),e.setPosition(n+80.75,i-24.65,e.position.z)
        }
    }
    refreshCoinLabel(e) {
        var t;
        void 0===e&&(e=x.getCurrent()),null!=(t=this.coinLabel)&&t.isValid&&(this.coinLabel.enableWrapText=!1,this.coinLabel.overflow=d.Overflow.SHRINK,this.coinLabel.string=""+Math.max(0,Math.floor(e)))
    }
    ensureDoubleClaimButton(e) {
        var t,n,i;
        if(null!=e&&e.parent){
            var o=e.parent.getChildByName("DoubleClaimButton");
            null!=(t=o)&&t.isValid||((o=f(e)).name="DoubleClaimButton",e.parent.addChild(o)),o.active=!1,this.doubleClaimButton=o.getComponent(c),this.doubleClaimButtonSprite=o.getComponent(g),this.doubleClaimButtonLabel=null!=(n=null==(i=o.getChildByName(z))?void 0:i.getComponent(d))?n:null,this.doubleClaimAdIcon=o.getChildByName(E),this.bindButton(o,this.onDoubleClaimTap)
        }
    }
    refresh(e) {
        if(void 0===e&&(e=A.getSnapshot()),!this.destroyed){
            var t=e.pendingReward>0,n=!e.eligible&&!t,i=this.rewardRevealActive&&this.busy;
            this.dailyLabel&&(this.dailyLabel.node.active=!t&&!n,this.dailyLabel.string=t?"":e.eligible?"摇落一袋金币后即可领取":""),this.progressLabel&&(this.progressLabel.node.active=!t,this.progressLabel.string=t?"":e.eligible?"摇钱树已经成熟，快来摇一摇！":"在线 "+this.formatTime(e.remainingSeconds)+" 后可摇",this.progressLabel.fontSize=n?42:25,this.progressLabel.lineHeight=n?50:30,this.progressLabel.color=n?Z:U),this.refreshTextLayout(n,t),this.rewardLabel&&(this.rewardLabel.node.active=t||n&&e.todayClaimedCoins>0,this.rewardLabel.color=j,t&&!this.busy?this.rewardLabel.string="获得 "+e.pendingReward+" 金币":n&&e.todayClaimedCoins>0&&(this.rewardLabel.string="今天已领取 "+e.todayClaimedCoins+" 金币")),this.shakeButtonLabel&&(i?this.shakeButtonLabel.string="正在摇动...":t?this.shakeButtonLabel.string="普通领取":n?this.shakeButtonLabel.string="跳过等待":e.eligible?this.shakeButtonLabel.string="摇一摇":this.shakeButtonLabel.string=this.formatTime(e.remainingSeconds),this.shakeButtonLabel.node.setPosition(0,this.shakeButtonLabel.node.position.y,this.shakeButtonLabel.node.position.z),this.shakeAdIcon&&(this.shakeAdIcon.active=n&&!i)),this.refreshShakeButtonFrame(n),this.refreshActionButtons(e.pendingReward,n,i),this.refreshHangingCoins(e),this.shakeButton&&(this.shakeButton.interactable=!this.busy),this.reportRewardedPlacementVisible(!this.busy&&e.pendingReward>0?"double_claim":this.busy||e.eligible?"":"skip_cooldown")
        }
    }
    refreshTextLayout(e,t) {
        var n,i,o;
        null==(n=this.rewardLabel)||n.node.setPosition(0,t?-236:e?-196:Y,0),null==(i=this.progressLabel)||i.node.setPosition(0,e?-282:-222,0),null==(o=this.dailyLabel)||o.node.setPosition(0,e?-300:-262,0)
    }
    refreshActionButtons(e,t,n) {
        var i,o,a,s,l=e>0&&!n,h=l&&!this.claimButtonsVisible,d=null==(i=this.shakeButton)?void 0:i.node;
            if(null!=d&&d.isValid){
            d.active=!n||isRewardedAdRewardsEnabled();
            u.stopAllByTarget(d),d.setScale(r.ONE),this.shakeButtonSprite&&(this.shakeButtonSprite.enabled=!n);
            var c=d.getComponent(C);
            null==c||c.setContentSize(l?W:t?350:300,94),d.setPosition(0,n?-398:l?-356:t?-400:-352,0)
        }this.shakeButtonLabel&&(this.shakeButtonLabel.fontSize=l?32:36,null==(s=this.shakeButtonLabel.getComponent(C))||s.setContentSize(l?K:t?304:254,62),this.shakeButtonLabel.node.setPosition(0,l?4:0,this.shakeButtonLabel.node.position.z),this.centerButtonIconTextGroup(this.shakeAdIcon,this.shakeButtonLabel));
        var g=null==(o=this.doubleClaimButton)?void 0:o.node;
        if(null!=g&&g.isValid){
            if(g.active=l&&isRewardedAdRewardsEnabled(),!g.active)return u.stopAllByTarget(g),g.setScale(r.ONE),void(this.claimButtonsVisible=!1);
            var p;
            if(u.stopAllByTarget(g),g.setScale(r.ONE),null==(a=g.getComponent(C))||a.setContentSize(W,94),g.setPosition(0,-466,0),this.refreshClaimButtonFrames(),this.doubleClaimButtonLabel)this.doubleClaimButtonLabel.string="看视频领取",this.doubleClaimButtonLabel.fontSize=32,this.doubleClaimButtonLabel.node.setPosition(0,4,0),null==(p=this.doubleClaimButtonLabel.getComponent(C))||p.setContentSize(K,62);
            this.doubleClaimAdIcon&&(this.doubleClaimAdIcon.active=!0),this.centerButtonIconTextGroup(this.doubleClaimAdIcon,this.doubleClaimButtonLabel),this.doubleClaimButton&&(this.doubleClaimButton.interactable=!this.busy),h&&this.playClaimButtonsPop(),this.claimButtonsVisible=!0
        }else this.claimButtonsVisible=l
    }
    playClaimButtonsPop() {
        var e,t,n,i;
        [null!=(e=null==(t=this.shakeButton)?void 0:t.node)?e:null,null!=(n=null==(i=this.doubleClaimButton)?void 0:i.node)?n:null].forEach((function(e,t){
            null!=e&&e.isValid&&(u.stopAllByTarget(e),e.setScale(.56,.56,1),m(e).delay(.05*t).to(.18,{
                scale:new r(1.08,1.08,1)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:r.ONE
            },{
                easing:"quadOut"
            }).start())
        }))
    }
    centerButtonIconTextGroup(e,t) {
        var n,i,o=null==t?void 0:t.node;
        if(null!=o&&o.isValid)if(null!=e&&e.isValid&&e.active){
            var a=this.estimateButtonTextWidth(t.string,t.fontSize),s=null!=(n=null==(i=e.getComponent(C))?void 0:i.contentSize.width)?n:42,r=-(s+10+a)/2;
            e.setPosition(r+s/2,e.position.y,e.position.z),o.setPosition(r+s+10+a/2,o.position.y,o.position.z)
        }else o.setPosition(0,o.position.y,o.position.z)
    }
    estimateButtonTextWidth(e,t) {
        for(var i,o=0,a=n(e); !(i=a()).done;
        ){
            var s=i.value;
            0===s.trim().length?o+=.35:/^[\x00-\x7F]$/.test(s)?o+=.56:o+=1
        }return Math.max(1,Math.ceil(o*t+8))
    }
    refreshHangingCoins(e) {
        this.preserveHangingCoinsForShake&&e.pendingReward>0||this.applyHangingCoinCount(this.getHangingCoinCount(e))
    }
    getHangingCoinCount(e) {
        if(e.pendingReward>0)return 0;
        if(e.eligible)return 14;
        var t=Math.max(0,Math.min(1,e.progressSeconds/A.onlineSecondsPerChance));
        return t<=0?0:Math.max(2,Math.min(14,Math.ceil(14*t)))
    }
    applyHangingCoinCount(e) {
        var t;
        if(null!=(t=this.hangingCoinRoot)&&t.isValid&&this.coinSequenceFrames.length){
            this.ensureHangingCoinNodes();
            for(var n=Math.max(0,Math.min(14,e)),i=0; i<this.hangingCoinNodes.length;
            i+=1){
                var o=this.hangingCoinNodes[i];
                if(null!=o&&o.isValid){
                    var a=i<n,s=o.active;
                    o.active=a,a&&!s&&(o.setScale(.25,.25,1),u.stopAllByTarget(o),m(o).to(.16,{
                        scale:r.ONE
                    },{
                        easing:"backOut"
                    }).start())
                }
            }this.lastHangingCoinCount=n,this.advanceHangingCoinFrames()
        }else this.lastHangingCoinCount=e
    }
    ensureHangingCoinNodes() {
        var e;
        if(null!=(e=this.hangingCoinRoot)&&e.isValid&&this.coinSequenceFrames.length)for(; this.hangingCoinNodes.length<14;
        ){
            var t,n=this.hangingCoinNodes.length,i=null!=(t=$[n])?t:$[0],o=new b("HangingCoin_"+n);
            o.layer=this.hangingCoinRoot.layer,o.active=!1,o.addComponent(C).setContentSize(i.size,i.size);
            var a=o.addComponent(g);
            a.spriteFrame=this.coinSequenceFrames[i.frameOffset%this.coinSequenceFrames.length],a.sizeMode=g.SizeMode.CUSTOM,this.hangingCoinRoot.addChild(o),o.setPosition(i.x,i.y,10),o.setRotationFromEuler(0,0,i.rotation),this.hangingCoinNodes.push(o)
        }
    }
    refreshShakeButtonFrame(e) {
        var t=this,n=this.shakeButtonSprite;
        if(null!=n&&n.isValid){
            var i=e?_:"textures/ui/popups/btn01/spriteFrame";
            this.requestedShakeButtonFramePath=i;
            var o=e?this.shakeButtonAdFrame:this.shakeButtonFreeFrame;
            o?n.spriteFrame=o:I.loadSpriteFrame(i,(function(o,a){
                !o&&a&&n.isValid&&t.requestedShakeButtonFramePath===i&&(e?t.shakeButtonAdFrame=a:t.shakeButtonFreeFrame=a,n.spriteFrame=a)
            }))
        }
    }
    refreshClaimButtonFrames() {
        var e,t=this;
        null!=(e=this.shakeButtonSprite)&&e.isValid&&this.shakeButtonFreeFrame&&(this.shakeButtonSprite.spriteFrame=this.shakeButtonFreeFrame);
        var n=this.doubleClaimButtonSprite;
        null!=n&&n.isValid&&(this.shakeButtonAdFrame?n.spriteFrame=this.shakeButtonAdFrame:I.loadSpriteFrame(_,(function(e,i){
            !e&&i&&n.isValid&&(t.shakeButtonAdFrame=i,n.spriteFrame=i)
        })))
    }
    startShake() {
        var e=i(o().mark((function e(){
            var t,n;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.busy=!0,this.rewardRevealActive=!0,this.preserveHangingCoinsForShake=!0,this.refresh(),(t=A.startShake()).success&&t.reward){
                        e.next=12;
                        break
                    }return this.busy=!1,this.rewardRevealActive=!1,this.preserveHangingCoinsForShake=!1,this.refresh(t.snapshot),this.showToast(null!=(n=t.message)?n:"摇钱失败，请稍后重试"),e.abrupt("return");
                    case 12:return e.next=14,this.playRewardRevealAnimation(t.reward);
                    case 14:this.preserveHangingCoinsForShake=!1,this.rewardRevealActive=!1,this.busy=!1,this.refresh(t.snapshot);
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    claimReward(_a0) {
        var e=i(o().mark((function e(t){
            var n,i;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.busy&&(!t||isRewardedAdRewardsEnabled())){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(this.busy=!0,this.refresh(),!t){
                        e.next=13;
                        break
                    }return e.next=7,R.showRewardedVideo("money_tree",{
                        flow:"double_claim"
                    });
                    case 7:if(e.sent){
                        e.next=13;
                        break
                    }return this.busy=!1,this.refresh(),R.wasLastRewardedVideoLoadFailure()||this.showToast("完整观看广告后才能领取双倍金币"),e.abrupt("return");
                    case 13:if((n=A.claimPendingReward(t?2:1)).success&&n.reward){
                        e.next=19;
                        break
                    }return this.busy=!1,this.refresh(n.snapshot),this.showToast(null!=(i=n.message)?i:"领取失败，请稍后重试"),e.abrupt("return");
                    case 19:this.rewardLabel&&(this.rewardLabel.string="今天已领取 "+n.snapshot.todayClaimedCoins+" 金币"),this.showToast("金币 +"+n.reward),t&&R.reportRewardedVideoRewardGranted("money_tree"),this.busy=!1,this.refresh(n.snapshot);
                    case 24:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    skipCooldownWithAd() {
        var e=i(o().mark((function e(){
            var t,n;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(isRewardedAdRewardsEnabled()){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return this.busy=!0,this.refresh(),e.next=4,R.showRewardedVideo("money_tree",{
                        flow:"skip_cooldown"
                    });
                    case 4:if(e.sent){
                        e.next=10;
                        break
                    }return this.busy=!1,this.refresh(),R.wasLastRewardedVideoLoadFailure()||this.showToast("完整观看广告后即可跳过等待"),e.abrupt("return");
                    case 10:if(t=A.skipCooldown(),this.busy=!1,this.refresh(t.snapshot),t.success){
                        e.next=16;
                        break
                    }return this.showToast(null!=(n=t.message)?n:"跳过等待失败"),e.abrupt("return");
                    case 16:R.reportRewardedVideoRewardGranted("money_tree"),this.showToast("已跳过等待，可立即摇一摇");
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    reportRewardedPlacementVisible(e) {
        this.reportedAdEntryPhase!==e&&(this.reportedAdEntryPhase=e,e&&isRewardedAdRewardsEnabled()&&R.reportRewardedPlacementVisible("money_tree"))
    }
    playRewardRevealAnimation(_a0) {
        var e=i(o().mark((function e(t){
            var n;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return this.rewardLabel&&(this.rewardLabel.string=""),w.playCoinsSfx(),e.next=4,this.playTreeShake();
                    case 4:return e.next=6,this.playHangingCoinsFlyToCoinBar();
                    case 6:e.sent||this.playCoinDrops(),this.rewardLabel&&(this.rewardLabel.string="获得 "+t+" 金币",n=this.rewardLabel.node,this.rewardLabel.color=j,n.setPosition(0,-236,0),n.setScale(.55,.55,1),m(n).to(.18,{
                        scale:r.ONE
                    },{
                        easing:"backOut"
                    }).start());
                    case 9:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    playTreeShake() {
        var e,t=this,n=this.treeNode;
        return null!=n&&n.isValid?(u.stopAllByTarget(n),null!=(e=this.hangingCoinRoot)&&e.isValid&&(u.stopAllByTarget(this.hangingCoinRoot),this.hangingCoinRoot.setRotationFromEuler(0,0,0)),n.setRotationFromEuler(0,0,0),new Promise((function(e){
            var i;
            m(n).to(.08,{
                eulerAngles:new r(0,0,-8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,9)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,-8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,-6)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,5)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:r.ZERO
            },{
                easing:"sineOut"
            }).call((function(){
                return e()
            })).start(),null!=(i=t.hangingCoinRoot)&&i.isValid&&m(t.hangingCoinRoot).to(.08,{
                eulerAngles:new r(0,0,-8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,9)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,-8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,8)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,-6)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:new r(0,0,5)
            },{
                easing:"sineInOut"
            }).to(.12,{
                eulerAngles:r.ZERO
            },{
                easing:"sineOut"
            }).start()
        }))):Promise.resolve()
    }
    playHangingCoinsFlyToCoinBar() {
        var e=i(o().mark((function e(){
            var t,n,i,a,s,r=this;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t=this.coinFlyRoot,n=null==t?void 0:t.getComponent(C),null!=t&&t.isValid&&n&&this.hangingCoinNodes.length){
                        e.next=4;
                        break
                    }return e.abrupt("return",!1);
                    case 4:if((i=this.hangingCoinNodes.filter((function(e){
                        return(null==e?void 0:e.isValid)&&e.active
                    }))).length){
                        e.next=7;
                        break
                    }return e.abrupt("return",!1);
                    case 7:return a=this.getCoinBarTargetInFlyRoot(n),s=i.map((function(e,i){
                        return r.playSingleHangingCoinFly(e,i,t,n,a)
                    })),this.hangingCoinNodes=[],this.lastHangingCoinCount=0,e.next=13,Promise.all(s);
                    case 13:return e.abrupt("return",!0);
                    case 14:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    playSingleHangingCoinFly(e,t,n,i,o) {
        return new Promise((function(a){
            var s,l;
            if(e.isValid){
                var h=i.convertToNodeSpaceAR(e.getWorldPosition()),d=e.scale.clone();
                u.stopAllByTarget(e),e.parent=n,e.active=!0,e.setSiblingIndex(Math.max(0,N(n)-1)),e.setPosition(h),e.setScale(d);
                var c=10*(t%5-2),g=58+t%4*8,p=new r(h.x+c,h.y-g,30),f=null!=(s=[-8,4,-16,12,0,-10,8][t%7])?s:0,C=null!=(l=[0,7,-5,4,-8,3,-3][t%7])?l:0,b=new r(o.x+f,o.y+C,o.z);
                m(e).delay(.035*t).to(.16,{
                    position:p,scale:new r(1.08,1.08,1)
                },{
                    easing:"quadIn"
                }).to(.52,{
                    position:b,scale:new r(.35,.35,1),eulerAngles:new r(0,0,31*t-240)
                },{
                    easing:"quadInOut"
                }).call((function(){
                    e.isValid&&e.destroy(),a()
                })).start()
            }else a()
        }))
    }
    getCoinBarTargetInFlyRoot(e) {
        var t=this.getSceneRoot(),n=this.findDescendantByName(t,"CoinIcon"),i=this.findDescendantByName(t,"CoinRoot"),o=null!=n?n:i;
        if(null!=o&&o.isValid){
            var a=e.convertToNodeSpaceAR(o.getWorldPosition());
            return a.z=40,a
        }return D.clone()
    }
    getSceneRoot() {
        for(var e=this.node; null!=(t=e)&&t.parent;
        ){
            var t;
            e=e.parent
        }return e
    }
    findDescendantByName(e,t) {
        if(null==e||!e.isValid)return null;
        if(e.name===t)return e;
        for(var i,o=n(e.children); !(i=o()).done;
        ){
            var a=i.value,s=this.findDescendantByName(a,t);
            if(s)return s
        }return null
    }
    playCoinDrops() {
        var e=this,t=this.node.getChildByPath("ContentRoot/CoinRainRoot");
        if(null!=t&&t.isValid&&this.coinSpriteFrame){
            for(var n=0,i=[].concat(t.children); n<i.length;
            n++){
                i[n].destroy()
            }for(var o=function(){
                var n=new b("FallingCoin_"+a); n.layer=t.layer,n.addComponent(C).setContentSize(44,44);
                var i=n.addComponent(g);
                i.spriteFrame=e.coinSpriteFrame,i.sizeMode=g.SizeMode.CUSTOM,t.addChild(n);
                var o=380*Math.random()-190,s=172+130*Math.random(),l=o+(116*Math.random()-58),u=-245-54*Math.random(),h=.55+.45*Math.random();
                n.setPosition(o,s,5),n.setScale(h,h,1),m(n).delay(.045*a).by(.18,{
                    position:new r(.25*(l-o),42+34*Math.random(),0)
                },{
                    easing:"sineOut"
                }).to(.62+.16*Math.random(),{
                    position:new r(l,u,5),eulerAngles:new r(0,0,300*Math.random()-150)
                },{
                    easing:"quadIn"
                }).call((function(){
                    return n.destroy()
                })).start()
            },a=0;
            a<11;
            a+=1)o()
        }
    }
    loadCoinFrame() {
        var e=this;
        I.loadSpriteFrame("textures/ui/common/coin/spriteFrame",(function(t,n){
            t||!n||e.destroyed||(e.coinSpriteFrame=n,e.useStaticCoinFallbackIfNeeded())
        })),I.loadSpriteFrame(q,(function(t,n){
            if(t||!n||e.destroyed)return e.coinSequenceLoadFailed=!0,void e.useStaticCoinFallbackIfNeeded();
            e.coinSequenceFrames=e.createFullGridSequenceFrames(n,4,2),e.unschedule(e.advanceHangingCoinFrames),e.coinSequenceFrames.length&&(e.schedule(e.advanceHangingCoinFrames,1/12),e.applyHangingCoinCount(e.getHangingCoinCount(A.getSnapshot())))
        }))
    }
    useStaticCoinFallbackIfNeeded() {
        this.coinSequenceLoadFailed&&!this.coinSequenceFrames.length&&this.coinSpriteFrame&&(console.warn("[MoneyTreePopupController] Failed to load "+q+"; using static coin fallback."),this.coinSequenceFrames=[this.coinSpriteFrame],this.unschedule(this.advanceHangingCoinFrames),this.applyHangingCoinCount(this.getHangingCoinCount(A.getSnapshot())))
    }
    createFullGridSequenceFrames(e,t,n) {
        var i,o,a=[];
        if(t<=0||n<=0)return a;
        for(var s=((null==(i=e.texture)?void 0:i.width)||e.originalSize.width||e.rect.width)/t,r=((null==(o=e.texture)?void 0:o.height)||e.originalSize.height||e.rect.height)/n,l=0; l<n;
        l+=1)for(var u=0; u<t;
        u+=1){
            var h=new y;
            h.texture=e.texture,h.rect=new v(u*s,l*r,s,r),h.originalSize=new B(s,r),h.packable=!1,a.push(h)
        }return a
    }
    showToast(e) {
        var t,n,i=this;
        if(null!=(t=this.toastNode)&&t.isValid&&this.toastLabel){
            var o=++this.toastSerial;
            this.toastLabel.string=e,this.toastNode.active=!0,this.toastNode.setSiblingIndex(Math.max(0,N(this.toastNode.parent)-1));
            var a=null!=(n=this.toastNode.getComponent(h))?n:this.toastNode.addComponent(h);
            u.stopAllByTarget(a),a.opacity=0,m(a).to(.14,{
                opacity:255
            }).delay(1.1).to(.2,{
                opacity:0
            }).call((function(){
                var e;
                o===i.toastSerial&&null!=(e=i.toastNode)&&e.isValid&&(i.toastNode.active=!1)
            })).start()
        }
    }
    bindButton(e,t) {
        var n=null==e?void 0:e.getComponent(c);
        n&&(P(n.node,c.EventType.CLICK,t,this),n.node.on(c.EventType.CLICK,t,this))
    }
    unbindButton(e,t) {
        P(e,c.EventType.CLICK,t,this)
    }
    formatTime(e) {
        var t=Math.max(0,Math.ceil(e)),n=t%60;
        return Math.floor(t/60).toString().padStart(2,"0")+":"+n.toString().padStart(2,"0")
    }
}

const a = MoneyTreePopupController;
