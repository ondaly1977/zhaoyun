// @ts-nocheck
// 逆向生成自 chunks:///_virtual/StaminaPopupController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Label, Node, Button, UITransform, UIOpacity, Tween, tween, Graphics, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { AdService } from './AdService';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { PlatformSDK } from './PlatformSDK';
import { STAMINA_CHANGED_EVENT, StaminaService } from './StaminaService';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { safeOff, getNodeChildren } from './NodeChildren';
import { GlobalEventBus } from './EventBus';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
const { ccclass, property } = _decorator;

const i = inheritsLoose;
const n = initializerDefineProperty;
const a = assertThisInitialized;
const r = createForOfIteratorHelperLoose;
const o = asyncToGenerator;
const s = regeneratorRuntime;
const l = cclegacy;
const d = _decorator;
const h = Color;
const u = Label;
const c = Node;
const f = Button;
const m = UITransform;
const p = UIOpacity;
const g = Tween;
const v = tween;
const w = Graphics;
const R = Component;
const C = AudioManager;
const b = AdService;
const S = DouyinThAnalytics;
const T = PlatformSDK;
const y = STAMINA_CHANGED_EVENT;
const P = StaminaService;
const x = isEditorPrefabEditing;
const V = safeOff;
const N = getNodeChildren;
const L = GlobalEventBus;

var A;
var B;
var E;
var k;
var M;
var H = d.ccclass;
var I = d.property;
var _ = "体力已满";
var O = 230;
var F = "RewardStatusLabel";
var D = new h(255,237,198,255);
var z = new h(48,32,12,255);

@ccclass('StaminaPopupController')
export class StaminaPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Label)
    staminaValueLabel: Label = null;
    constructor() {
        super();
        const t = this;
        this.closeCallback=null,this.videoRewardPending=!1,this.shareRewardPending=!1,this.toastNode=null,this.toastLabel=null,this.rewardStatusLabel=null,this.hasReportedVideoPlacementVisible=!1,this.staminaChangeHandler=function(){
            return t.refresh()
        },this.rewardStatusRefreshHandler=function(){
            return t.refresh()
        }
    }
    setup(e) {
        var t;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null
    }
    start() {
        if(!x()){
            this.refresh(),this.schedule(this.rewardStatusRefreshHandler,1),L.on(y,this.staminaChangeHandler),this.bindButton(this.node.getChildByName("ScreenDim"),this.onClose),this.bindButton(this.node.getChildByName("CloseButton"),this.onClose),this.bindButton(this.findChild("VideoButton"),this.onVideoReward),this.bindButton(this.findChild("ShareButton"),this.onShareReward);
            var e=this.node.getChildByName("ContentRoot");
            null==e||e.on(c.EventType.TOUCH_START,this.stopTouchPropagation,this),null==e||e.on(c.EventType.TOUCH_END,this.stopTouchPropagation,this)
        }
    }
    onDestroy() {
        var e=this.node.getChildByName("ContentRoot");
        V(e,c.EventType.TOUCH_START,this.stopTouchPropagation,this),V(e,c.EventType.TOUCH_END,this.stopTouchPropagation,this),this.unschedule(this.rewardStatusRefreshHandler),L.off(y,this.staminaChangeHandler)
    }
    onVideoReward() {
        this.handleVideoReward()
    }
    handleVideoReward() {
        var e=o(s().mark((function e(){
            var t;
            return s().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.videoRewardPending){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(C.playClickSfx(),this.canStartReward("video")){
                        e.next=5;
                        break
                    }return e.abrupt("return");
                    case 5:return S.trackVisitFunction(S.FUNCTIONS.STAMINA_VIDEO),this.videoRewardPending=!0,this.refresh(),t=!1,e.prev=9,e.next=12,b.showRewardedVideo("stamina");
                    case 12:t=e.sent,e.next=18;
                    break;
                    case 15:e.prev=15,e.t0=e.catch(9),console.warn("[StaminaPopupController] Failed to show stamina rewarded video.",e.t0);
                    case 18:return e.prev=18,this.videoRewardPending=!1,this.node.isValid&&this.refresh(),e.finish(18);
                    case 22:if(this.node.isValid){
                        e.next=24;
                        break
                    }return e.abrupt("return");
                    case 24:if(t){
                        e.next=27;
                        break
                    }return b.wasLastRewardedVideoLoadFailure()||this.showToast("视频未完成，未获得体力"),e.abrupt("return");
                    case 27:this.claimStaminaReward("video")&&b.reportRewardedVideoRewardGranted("stamina");
                    case 28:case"end":return e.stop()
                }
            }),e,this,[[9,15,18,22]])
        })));

        return e.apply(this,arguments)
    }
    onShareReward() {
        this.handleShareReward()
    }
    handleShareReward() {
        var e=o(s().mark((function e(){
            var t;
            return s().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.shareRewardPending){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(C.playClickSfx(),this.canStartReward("share")){
                        e.next=5;
                        break
                    }return e.abrupt("return");
                    case 5:return S.trackVisitFunction(S.FUNCTIONS.STAMINA_SHARE),this.shareRewardPending=!0,this.refresh(),t=!1,e.prev=9,e.next=12,this.withTimeout(T.shareAppMessage({
                        title:"四圣试禅心",desc:"帮我补充体力，一起闯关",query:{
                            source:"stamina_share"
                        }
                    }),8e3,!1);
                    case 12:t=e.sent,e.next=18;
                    break;
                    case 15:e.prev=15,e.t0=e.catch(9),console.warn("[StaminaPopupController] Failed to share stamina reward.",e.t0);
                    case 18:return e.prev=18,this.shareRewardPending=!1,this.node.isValid&&this.refresh(),e.finish(18);
                    case 22:if(this.node.isValid){
                        e.next=24;
                        break
                    }return e.abrupt("return");
                    case 24:if(t){
                        e.next=27;
                        break
                    }return this.showToast("分享成功才能获得奖励"),e.abrupt("return");
                    case 27:this.claimStaminaReward("share");
                    case 28:case"end":return e.stop()
                }
            }),e,this,[[9,15,18,22]])
        })));

        return e.apply(this,arguments)
    }
    withTimeout(e,t,i) {
        var n=this;
        return new Promise((function(a,r){
            var o=!1,s=function(){
                o||(o=!0,console.warn("[StaminaPopupController] Share result timed out. Using fallback result."),a(i))
            };
            n.scheduleOnce(s,t/1e3),e.then((function(e){
                o||(o=!0,n.unschedule(s),a(e))
            })).catch((function(e){
                o||(o=!0,n.unschedule(s),r(e))
            }))
        }))
    }
    refresh() {
        var e=P.getCurrent(),t=P.maxStamina;
        this.staminaValueLabel&&(this.staminaValueLabel.enableWrapText=!1,this.staminaValueLabel.overflow=u.Overflow.SHRINK,this.staminaValueLabel.string=e+"/"+t);
        var i=Math.min(20,Math.max(0,t-e)),n=P.getRewardAvailability("video"),a=P.getRewardAvailability("share"),r=T.getCapabilities().share,o=this.videoRewardPending||this.shareRewardPending,s=e>=t,l=P.getNextRecoveryRemainingMs();
        this.setRewardButton("VideoButton","VideoLabel",this.getRewardButtonText("video",i,n,s),!o&&!s&&n.canClaim),this.findChild("VideoButton").active=isRewardedAdRewardsEnabled(),this.setRewardButton("ShareButton","ShareLabel",r?this.getRewardButtonText("share",i,a,s):"当前系统不支持分享",r&&!o&&!s&&a.canClaim),this.setRewardStatusText(this.getRewardStatusText(s,o,n,a,r,l)),this.reportVideoPlacementVisibleIfEligible(n,s)
    }
    isStaminaFull() {
        return P.getCurrent()>=P.maxStamina
    }
    getRewardButtonText(e,t,i,n) {
        return n||t<=0?_:"video"===e&&this.videoRewardPending||"share"===e&&this.shareRewardPending?"处理中":"video_limit"===i.reason?"广告已用完":"share_limit"===i.reason?"分享已用完":"video"===e?"看广告 +20":"分享 +"+t
    }
    canStartReward(e) {
        if("video"===e&&!isRewardedAdRewardsEnabled())return!1;
        if("share"===e&&!T.getCapabilities().share)return this.showToast("当前系统暂不支持分享"),!1;
        if(this.isStaminaFull())return this.refresh(),this.showToast(_),!1;
        var t=P.getRewardAvailability(e);
        return!!t.canClaim||(this.refresh(),this.showToast(this.getRewardBlockedText(t)),!1)
    }
    claimStaminaReward(e) {
        var t=P.getCurrent();
        if(t>=P.maxStamina)return this.refresh(),this.showToast(_),!1;
        if(!P.recordRewardClaim(e))return this.refresh(),this.showToast(this.getRewardBlockedText(P.getRewardAvailability(e))),!1;
        var i=P.add(20),n=Math.max(0,i-t);
        return this.refresh(),this.showToast(n>0?"体力 +"+n:_),n>0
    }
    reportVideoPlacementVisibleIfEligible(e,t) {
        !isRewardedAdRewardsEnabled()||t||this.videoRewardPending||!e.canClaim?this.hasReportedVideoPlacementVisible=!1:this.hasReportedVideoPlacementVisible||(this.hasReportedVideoPlacementVisible=!0,b.reportRewardedPlacementVisible("stamina"))
    }
    getRewardBlockedText(e) {
        return"video_limit"===e.reason?"广告次数已用完，"+this.formatRemainingTime(e.remainingResetMs)+"后重置":"share_limit"===e.reason?"分享次数已用完，"+this.formatRemainingTime(e.remainingResetMs)+"后重置":"暂不可领取"
    }
    getRewardStatusText(e,t,i,n,a,r) {
        if(e)return _;
        if(t)return"领取处理中";
        var o=r>0?"下点体力 "+this.formatRemainingTime(r):"体力恢复中";
        return a?"video_limit"===i.reason&&"share_limit"===n.reason?o+"，广告"+this.formatRemainingTime(i.remainingResetMs)+"后重置，分享"+this.formatRemainingTime(n.remainingResetMs)+"后重置":"video_limit"===i.reason?o+"，广告"+this.formatRemainingTime(i.remainingResetMs)+"后重置":"share_limit"===n.reason?o+"，分享"+this.formatRemainingTime(n.remainingResetMs)+"后重置":o+"，广告"+i.videoClaimsInWindow+"/"+i.videoLimit+"，分享"+n.shareClaimsInWindow+"/"+n.shareLimit:"video_limit"===i.reason?o+"，广告"+this.formatRemainingTime(i.remainingResetMs)+"后重置":o+"，广告"+i.videoClaimsInWindow+"/"+i.videoLimit
    }
    formatRemainingTime(e) {
        var t=Math.max(0,Math.ceil(e/1e3)),i=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60;
        return i>0?i+":"+(""+n).padStart(2,"0")+":"+(""+a).padStart(2,"0"):n+":"+(""+a).padStart(2,"0")
    }
    setRewardButton(e,t,i,n) {
        var a=this.findChild(e),r=null==a?void 0:a.getComponent(f);
        r&&(r.interactable=n),this.setLabelText(t,i)
    }
    setRewardStatusText(e) {
        var t=this.getRewardStatusLabel();
        t&&(t.string=e)
    }
    getRewardStatusLabel() {
        var e,t,i;
        if(null!=(e=this.rewardStatusLabel)&&e.isValid)return this.rewardStatusLabel;
        var n=null!=(t=this.node.getChildByName("ContentRoot"))?t:this.node,a=null==(i=n.getChildByName(F))?void 0:i.getComponent(u);
        if(a)return this.rewardStatusLabel=a,a;
        var r=new c(F);
        r.layer=n.layer,r.addComponent(m).setContentSize(560,38),r.setPosition(0,-282,0);
        var o=r.addComponent(u);
        return o.string="",o.fontSize=24,o.lineHeight=38,o.color=D,o.horizontalAlign=u.HorizontalAlign.CENTER,o.verticalAlign=u.VerticalAlign.CENTER,o.enableWrapText=!1,o.overflow=u.Overflow.SHRINK,o.enableOutline=!0,o.outlineColor=z,o.outlineWidth=2,n.addChild(r),r.setSiblingIndex(N(n).length-1),this.rewardStatusLabel=o,o
    }
    setLabelText(e,t) {
        var i,n=null==(i=this.findChild(e))?void 0:i.getComponent(u);
        n&&(n.enableWrapText=!1,n.overflow=u.Overflow.SHRINK,n.string=t)
    }
    showToast(e) {
        var t,i=this.getToastNode();
        if(i&&this.toastLabel){
            this.toastLabel.string=e,i.active=!0;
            var n=null!=(t=i.getComponent(p))?t:i.addComponent(p);
            g.stopAllByTarget(n),n.opacity=255,v(n).delay(1.1).to(.18,{
                opacity:0
            }).call((function(){
                i.isValid&&(i.active=!1)
            })).start()
        }else console.warn("[StaminaPopupController] "+e)
    }
    getToastNode() {
        var e,t;
        if(null!=(e=this.toastNode)&&e.isValid)return this.toastNode;
        var i=null!=(t=this.node.getChildByName("ContentRoot"))?t:this.node,n=new c("Toast");
        n.layer=i.layer,n.active=!1,n.addComponent(m).setContentSize(O,54);
        var a=n.addComponent(w);
        a.fillColor=new h(0,0,0,185),a.roundRect(-115,-27,O,54,14),a.fill(),n.addComponent(p).opacity=255;
        var r=new c("ToastLabel");
        r.layer=i.layer,r.addComponent(m).setContentSize(206,54);
        var o=r.addComponent(u);
        return o.string="",o.fontSize=28,o.lineHeight=34,o.color=new h(255,255,255,255),o.horizontalAlign=u.HorizontalAlign.CENTER,o.verticalAlign=u.VerticalAlign.CENTER,o.enableWrapText=!1,o.overflow=u.Overflow.SHRINK,r.setPosition(0,0,0),n.addChild(r),i.addChild(n),n.setSiblingIndex(N(i).length-1),n.setPosition(0,-258,0),this.toastNode=n,this.toastLabel=o,n
    }
    onClose() {
        var e;
        C.playClickSfx(),null==(e=this.closeCallback)||e.call(this),this.closeCallback=null,this.node.removeFromParent(),this.node.destroy()
    }
    bindButton(e,t) {
        var i=null==e?void 0:e.getComponent(f);
        i&&i.node.on(f.EventType.CLICK,t,this)
    }
    findChild(e) {
        return function t(i){
            if(i.name===e)return i;
            for(var n,a=r(N(i)); !(n=a()).done;
            ){
                var o=t(n.value);
                if(o)return o
            }return null
        }(this.node)
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
}

const t = StaminaPopupController;
