// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHandController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Color, UITransform, Vec3, tween, UIOpacity, isValid, Tween, Sprite, Node, Label } from 'cc';
import { getNodeChildren, safeOff } from './NodeChildren';
import { HAND_UNIT_VISUALS } from './BattleHandTypes';
import { BattleHandNodeFactory, BattleHandNodeNames } from './BattleHandNodeFactory';
import { BattleHandRules } from './BattleHandRules';
import { BattleHandState } from './BattleHandState';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';
import { loadSpriteFrameAsync } from './BattlePageNodeUtils';
import { SHOVEL_TOOL_CARD_ID, SHOVEL_TOOL_TYPE } from './ShovelToolCard';
import { AdService } from './AdService';
import { AudioManager } from './AudioManager';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const o = asyncToGenerator;
const i = regeneratorRuntime;
const a = cclegacy;
const s = Color;
const r = UITransform;
const d = Vec3;
const l = tween;
const h = UIOpacity;
const u = isValid;
const c = Tween;
const g = Sprite;
const v = Node;
const S = Label;
const p = getNodeChildren;
const f = safeOff;
const m = HAND_UNIT_VISUALS;
const y = BattleHandNodeFactory;
const A = BattleHandNodeNames;
const w = BattleHandRules;
const R = BattleHandState;
const C = BattleLoadoutProvider;
const B = loadSpriteFrameAsync;
const b = SHOVEL_TOOL_CARD_ID;
const N = SHOVEL_TOOL_TYPE;
const k = AdService;
const U = AudioManager;

var x = "HandRoot";
var T = -1001;
var F = 2;
var E = "HandUnitIcon";
var P = "HandUnitSprite";
var H = 5;
var O = "AdShoveButton";
var I = "AdShoveDragHandle";
var M = "AdShoveVisualRoot";
var _ = "AdShoveLightEffect";
var V = "AdShovePreview";
var z = "EmergencyKnockbackButton";
var D = "BattleSpeedButton";
var q = "BattleSpeedIcon";
var K = "textures/battle/board/tile_gold/spriteFrame";
var L = "textures/battle/tools/shove_gold/spriteFrame";
var G = "textures/battle/tools/shove_normal/spriteFrame";
var Y = "textures/ui/common/icon_ad2/spriteFrame";
var W = "textures/battle/effects/light/spriteFrame";
var Z = .7;
var X = 114.4;
var j = 1.0192;
var Q = new s(255,255,255,255);
var J = new s(255,255,255,128);
var $ = new s(185,185,185,230);
var ee = .08;
var te = .08;

export const HAND_ROOT_NODE = "HandRoot";

export const AD_SHOVE_SLOT_INDEX = -1001;

export const AD_SHOVE_COUNT = 2;

export const HAND_UNIT_ICON_PREFIX = "HandUnitIcon";

export const HAND_UNIT_SPRITE_NODE = "HandUnitSprite";

export const HAND_UNIT_SLOT_COUNT = 5;

export const HAND_TIPS_TAP_MOVE_THRESHOLD = 12;

export const YANGZHI_REFRESH_ENTER_DELAY_SECONDS = .08;

export class BattleHandController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.state=new R(H),this.adShoveRemaining=F,this.adShoveUnlocked=!1,this.adShoveAdPending=!1,this.hasReportedAdShovePlacementVisible=!1,this.pendingAdShoveRewardReport=!1,this.adShoveUseInProgress=!1,this.adShoveUseKind=null,this.adShoveRefreshSerial=0,this.adShoveRewardFlightStates=new Map,this.goldShovelRewardsSuspendedForHandRefresh=!1,this.emergencyKnockbackAdPending=!1,this.hasReportedEmergencyKnockbackPlacementVisible=!1,this.deps=e
    }
    resetAdShoveForNewBattle() {
        this.stopAllAdShoveRewardFlights(),this.adShoveRemaining=F,this.adShoveUnlocked=!1,this.adShoveAdPending=!1,this.pendingAdShoveRewardReport=!1,this.adShoveUseInProgress=!1,this.adShoveUseKind=null,this.adShoveRefreshSerial+=1,this.goldShovelRewardsSuspendedForHandRefresh=!1,this.emergencyKnockbackAdPending=!1,this.hasReportedEmergencyKnockbackPlacementVisible=!1
    }
    resetBattleSpeedForNewBattle() {
        this.deps.setBattleSpeedMultiplier(1)
    }
    resetForNewHand() {
        this.state.reset();
        var e=this.getRoot();
        if(e){
            this.bindSlotAttackRangeDismiss(e),this.restoreSlotsAndRemoveBorders(e);
            for(var n,o=t(p(e)); !(n=o()).done;
            ){
                var i=n.value;
                i.name.startsWith(E)&&i.destroy()
            }this.refreshAdShoveButtonSafely(),this.refreshBattleSpeedButtonSafely()
        }
    }
    getUnit(e) {
        return this.state.getUnit(e)
    }
    setUnit(e,t) {
        this.state.setUnit(e,t)
    }
    getNode(e) {
        var t=this.state.getNode(e);
        return t&&!t.isValid?(this.state.setNode(e,null),null):t
    }
    setNode(e,t) {
        this.state.setNode(e,t)
    }
    attachNodeToRoot(e) {
        var t=this.getRoot();
        t&&null!=e&&e.isValid&&(e.parent!==t&&(e.setParent(t,!0),this.deps.context.setNodeLayerRecursive(e,t.layer)),e.setSiblingIndex(this.deps.context.getNodeChildCount(t)-1),this.bringHandControlsToFront())
    }
    getNodes() {
        return this.state.getNodes()
    }
    clearSlot(e) {
        this.stopAdShoveRewardFlight(e),this.state.clearSlot(e),this.tryMoveAdShoveRewardsToEmptyHandSlots()
    }
    clearPlayableSlot(e) {
        this.isAdShoveSlot(e)||(this.stopAdShoveRewardFlight(e),this.state.clearSlot(e),this.tryMoveAdShoveRewardsToEmptyHandSlots())
    }
    suspendGoldShovelRewardsForHandRefresh() {
        var e=this.adShoveUnlocked?Math.max(0,Math.floor(this.adShoveRemaining)):0;
        this.adShoveUnlocked&&(this.adShoveUnlocked=!1,this.adShoveRemaining=F,this.destroyAdShoveButton());
        for(var t=0; t<H;
        t+=1){
            var n=this.state.getUnit(t);
            n&&w.isGoldShoveUnit(n)&&(e+=1,this.destroyNodeInSlot(t),this.state.clearSlot(t))
        }return e>0&&(this.goldShovelRewardsSuspendedForHandRefresh=!0),e
    }
    restoreGoldShovelRewardsAfterHandRefresh(e) {
        var t=Math.max(0,Math.floor(e));
        if(this.goldShovelRewardsSuspendedForHandRefresh=!1,!(t<=0)){
            var n=this.adShoveUnlocked?Math.max(0,Math.floor(this.adShoveRemaining)):0;
            this.adShoveUnlocked=!0,this.adShoveRemaining=n+t,this.refreshAdShoveButtonSafely()
        }
    }
    setPlayableSlotUnit(e,t) {
        this.isAdShoveSlot(e)||this.state.setUnit(e,t)
    }
    restorePlayableSlotNode(e,t) {
        return null!=t&&t.isValid?this.isAdShoveSlot(e)?(this.attachNodeToRoot(t),null):(this.destroyNodeInSlot(e,t),this.attachNodeToRoot(t),this.state.setNode(e,t),this.getHomePosition(e,t)):null
    }
    getSlotIndexForNode(e) {
        if(null==e||!e.isValid)return null;
        for(var t=0; t<H;
        t+=1)if(this.getNode(t)===e)return t;
        return null
    }
    animateFromRealmIcon(e,t,n) {
        var o,i=this;
        null!=(o=this.state.getNode(t))&&o.isValid||this.deps.isDraggingSlot(t)||this.loadUnitSpriteFrame(e,(function(o){
            var a,s,h,u,c,g=i.getRoot(),v=i.deps.getSummonSourceIcon(e),S=null==g?void 0:g.getChildByName("HandSlot_"+t);
            if(g&&v&&S&&(null==(a=i.state.getNode(t))||!a.isValid)&&!i.deps.isDraggingSlot(t)){
                var p=v.worldPosition,f=null!=(s=null==(h=g.getComponent(r))?void 0:h.convertToNodeSpaceAR(p))?s:new d(0,72,0),m=new d(f.x,f.y+72,0),y=i.createIconNode(e,o,t);
                y.setPosition(m);
                var A=null!=(u=y.getComponent(r))?u:i.deps.context.ensureTransform(y,54,54),w=S.getComponent(r),R=null!=(c=null==w?void 0:w.contentSize.height)?c:86,C=new d(S.position.x+i.getUnitOffsetX(e),i.getUnitHomeY(S.position.y,R,A.contentSize.height,e),0),B=new d(.5*(m.x+C.x),Math.max(m.y,C.y)+120,0);
                y.setScale(new d(.08,.08,1)),g.addChild(y),y.setSiblingIndex(i.deps.context.getNodeChildCount(g)-1),i.bringHandControlsToFront();
                var b={
                    t:0
                };
                l(b).delay(n).to(.5,{
                    t:1
                },{
                    easing:"quadOut",onUpdate:function(){
                        i.updateUnitFlight(y,m,B,C,b.t)
                    }
                }).call((function(){
                    y.isValid&&(y.setPosition(C),y.setScale(d.ONE)),i.deps.isDraggingSlot(t)?y.destroy():(i.destroyNodeInSlot(t,y),i.state.setNode(t,y),i.deps.bindUnitDrag(y,e,t,C))
                })).start()
            }
        }))
    }
    revealInSlot(e,t,n) {
        var o,i=this;
        null!=(o=this.state.getNode(t))&&o.isValid||this.deps.isDraggingSlot(t)||this.loadUnitSpriteFrame(e,(function(o){
            var a,s,u,c,g=i.getRoot(),v=i.getSlot(t);
            if(g&&v&&i.deps.isCurrentSummonSerial(n)&&(null==(a=i.state.getNode(t))||!a.isValid)&&!i.deps.isDraggingSlot(t)){
                var S=i.createIconNode(e,o,t),p=null!=(s=S.getComponent(r))?s:i.deps.context.ensureTransform(S,54,54),f=v.getComponent(r),m=null!=(u=null==f?void 0:f.contentSize.height)?u:86,y=new d(v.position.x+i.getUnitOffsetX(e),i.getUnitHomeY(v.position.y,m,p.contentSize.height,e),0);
                S.setPosition(y),S.setScale(new d(.55,.55,1));
                var A=null!=(c=S.getComponent(h))?c:S.addComponent(h);
                A.opacity=0,g.addChild(S),S.setSiblingIndex(i.deps.context.getNodeChildCount(g)-1),i.bringHandControlsToFront(),l(A).to(.08,{
                    opacity:255
                },{
                    easing:"quadOut"
                }).start(),l(S).to(.1,{
                    scale:new d(1.14,1.14,1)
                },{
                    easing:"backOut"
                }).to(.08,{
                    scale:new d(.94,.94,1)
                },{
                    easing:"quadInOut"
                }).to(.08,{
                    scale:d.ONE
                },{
                    easing:"quadOut"
                }).call((function(){
                    i.deps.isDraggingSlot(t)?S.destroy():(i.destroyNodeInSlot(t,S),i.state.setNode(t,S),i.deps.bindUnitDrag(S,e,t,y))
                })).start()
            }
        }))
    }
    refreshAdShoveButton() {
        var e=o(i().mark((function e(){
            var t,n,o,a,s,r,d,l,h,u,c,g,S,p,f,m,y,A,w,R;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t=++this.adShoveRefreshSerial,n=this.getRoot()){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:if(!this.adShoveUseInProgress&&!this.goldShovelRewardsSuspendedForHandRefresh){
                        e.next=6;
                        break
                    }return e.abrupt("return");
                    case 6:if(!this.tryMoveAdShoveRewardsToEmptyHandSlots()){
                        e.next=8;
                        break
                    }return e.abrupt("return");
                    case 8:if(this.destroyAdShoveButton(),this.destroyEmergencyKnockbackButton(),!isRewardedAdRewardsEnabled()||!this.deps.isEmergencyKnockbackAvailable()){
                        e.next=14;
                        break
                    }return e.next=13,this.refreshEmergencyKnockbackButton(n,t);
                    case 13:return e.abrupt("return");
                    case 14:if(this.hasReportedEmergencyKnockbackPlacementVisible=!1,!this.deps.shouldHideAdShove()){
                        e.next=18;
                        break
                    }return this.hasReportedAdShovePlacementVisible=!1,e.abrupt("return");
                    case 18:if(o=this.getFreeShovelCount(),a=o>0,!isRewardedAdRewardsEnabled()&&!a&&!this.adShoveUnlocked){
                        return this.hasReportedAdShovePlacementVisible=!1,e.abrupt("return")
                    }if(s=isRewardedAdRewardsEnabled()&&!a&&!this.adShoveUnlocked&&this.shouldOfferHuaguoshanPantaoAdReward(),!((r=s?100:a?o:this.adShoveRemaining)<=0)){
                        e.next=25;
                        break
                    }return this.hasReportedAdShovePlacementVisible=!1,e.abrupt("return");
                    case 25:return d=s?"textures/battle/tools/peach_ad/spriteFrame":a?G:L,l=!a&&!this.adShoveUnlocked,h=!s&&!a&&this.deps.shouldStrongPromptAdShove(),u=a,c=l||u||h?B(W,"[BattleHandController] Failed to load ad shove light effect frame"):Promise.resolve(null),e.next=33,Promise.all([B(K,"[BattleHandController] Failed to load ad shove sprite frame"),B(d,"[BattleHandController] Failed to load ad shove sprite frame"),B(Y,"[BattleHandController] Failed to load ad shove sprite frame"),c]);
                    case 33:if(g=e.sent,S=g[0],p=g[1],f=g[2],m=g[3],t===this.adShoveRefreshSerial&&!this.goldShovelRewardsSuspendedForHandRefresh&&this.deps.context.isAlive()&&n.isValid&&S&&p&&f&&!(r<=0)&&!this.adShoveUseInProgress){
                        e.next=40;
                        break
                    }return e.abrupt("return");
                    case 40:if(l||(this.hasReportedAdShovePlacementVisible=!1),y=!l&&this.canStartAdShoveDrag(),(A=this.createAdShoveButtonNode(S,p,f,m,l,y?null:r,u,h,s?72:62,s?72:54,s?0:2)).setPosition(this.getAdShoveButtonPosition()),n.addChild(A),A.setSiblingIndex(this.deps.context.getNodeChildCount(n)-1),this.playAdShoveIconAppear(A),a||this.adShoveUnlocked){
                        e.next=51;
                        break
                    }return this.hasReportedAdShovePlacementVisible||(this.hasReportedAdShovePlacementVisible=!0,k.reportRewardedPlacementVisible("ad_shovel")),A.on(v.EventType.TOUCH_END,this.onAdShoveAdRequested,this),e.abrupt("return");
                    case 51:if(y){
                        e.next=53;
                        break
                    }return e.abrupt("return");
                    case 53:(w=this.createAdShoveDragNode(p,r)).setPosition(A.position.x,A.position.y+2,0),n.addChild(w),w.setSiblingIndex(this.deps.context.getNodeChildCount(n)-1),this.playAdShoveIconAppear(w),u&&this.startAdShovePromptDragBounce(w),R=this.createAdShoveUnit(),this.deps.bindUnitDrag(w,R,T,w.position.clone()),this.pendingAdShoveRewardReport&&(this.pendingAdShoveRewardReport=!1,k.reportRewardedVideoRewardGranted("ad_shovel"));
                    case 62:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    refreshEmergencyKnockbackButton(_a0,_a1) {
        var e=o(i().mark((function e(t,n){
            var o,a,s,r,d,l;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.emergencyKnockbackAdPending){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return e.next=4,Promise.all([B(K,"[BattleHandController] Failed to load emergency knockback tile frame"),B("textures/battle/effects/back/spriteFrame","[BattleHandController] Failed to load emergency knockback icon frame"),B(Y,"[BattleHandController] Failed to load emergency knockback ad icon frame"),B(W,"[BattleHandController] Failed to load emergency knockback light effect frame")]);
                    case 4:if(o=e.sent,a=o[0],s=o[1],r=o[2],d=o[3],n===this.adShoveRefreshSerial&&!this.goldShovelRewardsSuspendedForHandRefresh&&this.deps.context.isAlive()&&t.isValid&&this.deps.isEmergencyKnockbackAvailable()&&a&&s&&r){
                        e.next=11;
                        break
                    }return e.abrupt("return");
                    case 11:(l=this.createEmergencyKnockbackButtonNode(a,s,r,d,!0,!1)).setPosition(this.getAdShoveButtonPosition()),t.addChild(l),l.setSiblingIndex(this.deps.context.getNodeChildCount(t)-1),this.playEmergencyKnockbackButtonAppear(l),this.hasReportedEmergencyKnockbackPlacementVisible||(this.hasReportedEmergencyKnockbackPlacementVisible=!0,k.reportRewardedPlacementVisible("emergency_knockback")),l.on(v.EventType.TOUCH_END,this.onEmergencyKnockbackAdRequested,this);
                    case 18:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    tryBeginAdShoveUse() {
        return!this.adShoveUseInProgress&&(this.getFreeShovelCount()>0?!!this.deps.freeShovel.consumeFreeShovel()&&(this.adShoveUseInProgress=!0,this.adShoveUseKind="free",!0):!(!this.adShoveUnlocked||this.adShoveRemaining<=0)&&(this.adShoveRemaining=Math.max(0,this.adShoveRemaining-1),this.adShoveRemaining<=0&&(this.adShoveUnlocked=!1,this.adShoveRemaining=F),this.adShoveUseInProgress=!0,this.adShoveUseKind="gold",!0))
    }
    canStartAdShoveDrag() {
        return!this.adShoveUseInProgress&&(this.getFreeShovelCount()>0||this.adShoveUnlocked&&this.adShoveRemaining>0)
    }
    finishAdShoveUse() {
        this.adShoveUseInProgress&&(this.adShoveUseInProgress=!1,this.adShoveUseKind=null,this.tryMoveAdShoveRewardsToEmptyHandSlots()||this.refreshAdShoveButtonSafely())
    }
    isAdShoveSlot(e) {
        return e===T
    }
    isGoldShovelUseInProgress() {
        return this.adShoveUseInProgress&&"gold"===this.adShoveUseKind
    }
    loadUnitSpriteFrame(e,t) {
        this.deps.assets.loadHandUnitSpriteFrame(e,t)
    }
    createUnitInSlot(e,t,n,o) {
        var i=this;
        void 0===n&&(n=!1),void 0===o&&(o=0),this.state.setUnit(t,e),this.loadUnitSpriteFrame(e,(function(a){
            var s=i.getRoot();
            if(s&&i.isSameUnit(i.state.getUnit(t),e)){
                var r=i.createIconNode(e,a,t),d=i.getHomePosition(t,r);
                r.setPosition(d),n||i.destroyNodeInSlot(t),s.addChild(r),i.bringHandControlsToFront(),i.state.setNode(t,r),i.deps.bindUnitDrag(r,e,t,d),n&&i.playYangzhiRefreshEnter(r,o)
            }
        }))
    }
    replaceDraggedUnitNode(e,t) {
        this.createUnitInSlot(t,e)
    }
    replaceUnitNode(e,t,n) {
        var o=this;
        this.state.setUnit(e,n);
        var i=this.getHomePosition(e,t);
        this.loadUnitSpriteFrame(n,(function(a){
            var s=o.getRoot();
            if(s&&o.isSameUnit(o.state.getUnit(e),n)){
                var r=o.state.getNode(e);
                if(!r||r===t||!r.isValid){
                    var d=o.createIconNode(n,a,e);
                    d.setPosition(i),s.addChild(d),o.bringHandControlsToFront(),o.destroyNodeInSlot(e,d),o.state.setNode(e,d),o.deps.bindUnitDrag(d,n,e,i),o.deps.handMergeAnimator.play(d)
                }
            }
        }))
    }
    destroyNodeInSlot(e,n) {
        void 0===n&&(n=null),this.stopAdShoveRewardFlight(e,n);
        var o=new Set,i=this.state.getNode(e);
        i&&i!==n&&o.add(i);
        var a=this.getRoot();
        if(a)for(var s,r=E+"_"+e+"_",d=t(p(a)); !(s=d()).done;
        ){
            var l=s.value;
            l!==n&&l.name.startsWith(r)&&o.add(l)
        }for(var h,c=t(o); !(h=c()).done;
        ){
            var g=h.value;
            u(g,!0)&&(this.stopTweensRecursive(g),g.destroy())
        }
    }
    playYangzhiRefreshExit(e) {
        var t;
        c.stopAllByTarget(e);
        var n=null!=(t=e.getComponent(h))?t:e.addComponent(h);
        n.opacity=255,l(e).to(.12,{
            scale:new d(.55,.55,1)
        },{
            easing:"quadIn"
        }).call((function(){
            e.isValid&&e.destroy()
        })).start(),l(n).to(.12,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    playYangzhiRefreshEnter(e,t) {
        var n;
        void 0===t&&(t=ee),c.stopAllByTarget(e);
        var o=null!=(n=e.getComponent(h))?n:e.addComponent(h);
        o.opacity=0,e.setScale(new d(.55,.55,1)),l(o).delay(t).to(te,{
            opacity:255
        },{
            easing:"quadOut"
        }).start(),l(e).delay(t).to(.1,{
            scale:new d(1.14,1.14,1)
        },{
            easing:"backOut"
        }).to(te,{
            scale:new d(.94,.94,1)
        },{
            easing:"quadInOut"
        }).to(te,{
            scale:d.ONE
        },{
            easing:"quadOut"
        }).start()
    }
    getLocalPositionFromWorld(e) {
        var t=this.getRoot(),n=null==t?void 0:t.getComponent(r);
        return n?n.convertToNodeSpaceAR(e):null
    }
    findSlotAtPosition(e) {
        for(var t=0; t<H;
        t+=1){
            var n=this.getSlot(t),o=null==n?void 0:n.getComponent(r);
            if(n&&o){
                var i=o.contentSize,a=i.width,s=i.height,d=n.position.x-a/2,l=n.position.x+a/2,h=n.position.y-s/2,u=n.position.y+s/2;
                if(e.x>=d&&e.x<=l&&e.y>=h&&e.y<=u)return t
            }
        }return null
    }
    getHomePosition(e,t) {
        var n,o,i,a,s=this.getSlot(e),l=null!=t&&t.isValid?t.getComponent(r):null,h=null!=s&&s.isValid?s.getComponent(r):null,u=null!=(n=null==h?void 0:h.contentSize.height)?n:86,c=null!=(o=null==l?void 0:l.contentSize.height)?o:54,g=this.state.getUnit(e);
        return new d((null!=(i=null==s?void 0:s.position.x)?i:0)+this.getUnitOffsetX(g),this.getUnitHomeY(null!=(a=null==s?void 0:s.position.y)?a:0,u,c,g),0)
    }
    getSlot(e) {
        var t,n;
        return null!=(t=null==(n=this.getRoot())?void 0:n.getChildByName("HandSlot_"+e))?t:null
    }
    getRoot() {
        return this.deps.context.pageRoot.getChildByName(x)
    }
    getDragPathStartWorldPosition(e) {
        var t,n=null==(t=this.getRoot())?void 0:t.getComponent(r);
        return n?n.convertToWorldSpaceAR(e):new d(e.x,e.y,e.z)
    }
    ensureBowArrowSpriteFrame() {
        var e=this;
        this.deps.assets.ensureHandBowArrowSpriteFrame((function(){
            return e.refreshBowReadyArrows()
        }))
    }
    refreshBowReadyArrows() {
        if(this.deps.assets.handBowArrowSpriteFrame)for(var e,n=t(this.state.getNodes()); !(e=n()).done;
        ){
            var o,i,a=e.value,s=null==a||null==(o=a.getChildByName(P))?void 0:o.getChildByName("HandBowReadyArrow");
            if(s){
                var r=null!=(i=s.getComponent(g))?i:s.addComponent(g);
                r.spriteFrame=this.deps.assets.handBowArrowSpriteFrame,r.sizeMode=g.SizeMode.CUSTOM,s.setSiblingIndex(this.deps.context.getNodeChildCount(s.parent)-1)
            }
        }
    }
    destroyAdShoveButton() {
        var e=this.getRoot();
        if(e)for(var n,o=E+"_"+T+"_",i=t(p(e)); !(n=i()).done;
        ){
            var a=n.value;
            (a.name===O||a.name===I||a.name.startsWith(o))&&this.destroyAdShoveControlNode(a)
        }
    }
    destroyAdShoveControlNode(e) {
        f(e,v.EventType.TOUCH_END,this.onAdShoveAdRequested,this),this.stopTweensRecursive(e),e.removeFromParent(),e.destroy()
    }
    stopTweensRecursive(e) {
        c.stopAllByTarget(e);
        var n=e.getComponent(h);
        n&&c.stopAllByTarget(n);
        for(var o,i=t(p(e)); !(o=i()).done;
        ){
            var a=o.value;
            this.stopTweensRecursive(a)
        }
    }
    destroyEmergencyKnockbackButton() {
        var e=this.getRoot();
        if(e){
            var t=e.getChildByName(z);
            f(t,v.EventType.TOUCH_END,this.onEmergencyKnockbackAdRequested,this),this.stopAdShoveLightEffect(t),null==t||t.destroy()
        }
    }
    destroyBattleSpeedButton() {
        var e,t=this.getRoot();
        t&&(f(t.getChildByName(D),v.EventType.TOUCH_END,this.onBattleSpeedRequested,this),null==(e=t.getChildByName(D))||e.destroy())
    }
    stopAdShoveLightEffect(e) {
        var t;
        null!=e&&e.isValid&&c.stopAllByTarget(e);
        var n=null==e?void 0:e.getChildByName(M),o=null!=(t=null==n?void 0:n.getChildByName(_))?t:null==e?void 0:e.getChildByName(_);
        null!=o&&o.isValid&&c.stopAllByTarget(o);
        var i=null==o?void 0:o.getComponent(h);
        i&&c.stopAllByTarget(i),null!=n&&n.isValid&&(c.stopAllByTarget(n),n.setScale(d.ONE))
    }
    bringHandControlsToFront() {
        var e=this.getRoot();
        if(e)for(var t=0,n=[e.getChildByName(D),e.getChildByName(O),e.getChildByName(z),this.findAdShoveDragNode(e)]; t<n.length;
        t++){
            var o=n[t];
            null!=o&&o.isValid&&o.setSiblingIndex(this.deps.context.getNodeChildCount(e)-1)
        }
    }
    findAdShoveDragNode(e) {
        var t,n=e.getChildByName(I);
        if(null!=n&&n.isValid)return n;
        var o=E+"_"+T+"_";
        return null!=(t=p(e).find((function(e){
            return e.isValid&&e.name.startsWith(o)
        })))?t:null
    }
    createAdShoveButtonNode(e,t,n,o,i,a,s,l,h,u,c) {
        var S,p;
        void 0===l&&(l=!1),void 0===h&&(h=62),void 0===u&&(u=54),void 0===c&&(c=2);
        var f=null==(S=this.getSlot(H-1))?void 0:S.getComponent(r),m=null!=(p=null==f?void 0:f.contentSize)?p:{
            width:86,height:86
        },y=new v(O);
        this.deps.context.ensureTransform(y,m.width,m.height);
        var A=new v(M);
        this.deps.context.ensureTransform(A,m.width,m.height),y.addChild(A);
        var w=new v("AdShoveTile"),R=1.2*m.width,C=m.height,B=this.deps.context.ensureTransform(w,R,C),b=w.addComponent(g);
        if(b.type=g.Type.SLICED,b.sizeMode=g.SizeMode.CUSTOM,b.spriteFrame=e,B.setContentSize(R,C),A.addChild(w),o&&A.addChild(this.createAdShoveLightEffectNode(o,A,s,l)),i){
            var N=new v(V);
            this.deps.context.ensureTransform(N,h,u),N.setPosition(new d(0,c,0));
            var k=N.addComponent(g);
            k.spriteFrame=t,k.sizeMode=g.SizeMode.CUSTOM,A.addChild(N)
        }if(i){
            var U=new v("AdIcon");
            this.deps.context.ensureTransform(U,46,36),U.setPosition(new d(-30,30,0)),U.setScale(new d(Z,Z,1));
            var x=U.addComponent(g);
            x.spriteFrame=n,x.sizeMode=g.SizeMode.CUSTOM,A.addChild(U)
        }return this.shouldShowAdShoveCount(a)&&A.addChild(this.createAdShoveCountNode(a,-20,2,4,30)),y
    }
    createEmergencyKnockbackButtonNode(e,t,n,o,i,a) {
        var s,l,h=null==(s=this.getSlot(H-1))?void 0:s.getComponent(r),u=null!=(l=null==h?void 0:h.contentSize)?l:{
            width:86,height:86
        },c=new v(z);
        this.deps.context.ensureTransform(c,u.width,u.height);
        var S=new v(M);
        this.deps.context.ensureTransform(S,u.width,u.height),c.addChild(S);
        var p=new v("EmergencyKnockbackTile"),f=1.2*u.width,m=u.height,y=this.deps.context.ensureTransform(p,f,m),A=p.addComponent(g);
        A.type=g.Type.SLICED,A.sizeMode=g.SizeMode.CUSTOM,A.spriteFrame=e,y.setContentSize(f,m),S.addChild(p),o&&S.addChild(this.createAdShoveLightEffectNode(o,S,a));
        var w=new v("EmergencyKnockbackIcon"),R=this.deps.context.ensureTransform(w,46,76);
        w.setPosition(new d(0,1,0));
        var C=w.addComponent(g);
        if(C.spriteFrame=t,C.sizeMode=g.SizeMode.CUSTOM,R.setContentSize(46,76),S.addChild(w),i&&n){
            var B=new v("AdIcon");
            this.deps.context.ensureTransform(B,46,36),B.setPosition(new d(-30,30,0)),B.setScale(new d(Z,Z,1));
            var b=B.addComponent(g);
            b.spriteFrame=n,b.sizeMode=g.SizeMode.CUSTOM,S.addChild(B)
        }return S.addChild(this.createEmergencyKnockbackTextNode()),c
    }
    createEmergencyKnockbackTextNode() {
        var e=new v("EmergencyKnockbackText");
        this.deps.context.ensureTransform(e,55,50),e.setPosition(new d(29,-24,0));
        var t=e.addComponent(S);
        return t.string="退",t.fontSize=41,t.lineHeight=48,t.color=new s(255,255,255,255),t.horizontalAlign=S.HorizontalAlign.CENTER,t.verticalAlign=S.VerticalAlign.CENTER,this.deps.context.setLabelOutline(t,4,new s(0,0,0,255)),e
    }
    playEmergencyKnockbackButtonAppear(e) {
        c.stopAllByTarget(e),e.setScale(new d(.24,.24,1)),l(e).to(.08,{
            scale:new d(1.22,.82,1)
        },{
            easing:"quadOut"
        }).to(.1,{
            scale:new d(.9,1.18,1)
        },{
            easing:"quadInOut"
        }).to(.1,{
            scale:new d(1.08,.96,1)
        },{
            easing:"quadOut"
        }).to(.14,{
            scale:d.ONE
        },{
            easing:"backOut"
        }).start()
    }
    playAdShoveIconAppear(e) {
        var t,n,o=null!=(t=e.getChildByName(P))?t:null==(n=e.getChildByName(M))?void 0:n.getChildByName(V);
        null!=o&&o.isValid&&(c.stopAllByTarget(o),o.setScale(new d(.24,.24,1)),l(o).to(.08,{
            scale:new d(1.22,.82,1)
        },{
            easing:"quadOut"
        }).to(.1,{
            scale:new d(.9,1.18,1)
        },{
            easing:"quadInOut"
        }).to(.1,{
            scale:new d(1.08,.96,1)
        },{
            easing:"quadOut"
        }).to(.14,{
            scale:d.ONE
        },{
            easing:"backOut"
        }).start())
    }
    createAdShoveLightEffectNode(e,t,n,o) {
        void 0===n&&(n=!1),void 0===o&&(o=!1);
        var i=new v(_),a=this.deps.context.ensureTransform(i,X,X);
        i.setPosition(new d(0,2,0)),i.setScale(new d(.72,.72,1)),i.angle=0;
        var s=i.addComponent(g);
        s.sizeMode=g.SizeMode.CUSTOM,s.spriteFrame=e,a.setContentSize(X,X);
        var r=i.addComponent(h);
        return r.opacity=0,this.startAdShoveLightEffect(i,r,t,n,o),i
    }
    startAdShoveLightEffect(e,t,n,o,i) {
        var a=this;
        void 0===o&&(o=!1),void 0===i&&(i=!1),c.stopAllByTarget(e),c.stopAllByTarget(t),c.stopAllByTarget(n);
        var s=o?.08:1.5,r=o?.18:i?.38:15,h=o?.2:i?.24:.46,u=o?.16:i?.18:.42,g=o?.26:i?.2:.72,v=i?Math.min(255,Math.round(192)):128,S=i?Math.min(255,Math.round(144)):96,p=o?1.34:i?1.27:1.18,f=o?1.04:i?1:.94,m=o?1.48:i?1.4:1.3,y=2*r,A=2*h,w=2*u,R=2*g;
        l(e).delay(s).repeatForever(l().call((function(){
            e.setScale(new d(.72,.72,1)),e.angle=0,a.playAdShoveLightButtonBounce(n,o)
        })).to(A,{
            scale:new d(p,p,1),angle:-120
        },{
            easing:"quadOut"
        }).to(w,{
            scale:new d(f,f,1),angle:-210
        },{
            easing:"quadInOut"
        }).to(R,{
            scale:new d(m,m,1),angle:-360
        },{
            easing:"quadOut"
        }).delay(y)).start(),l(t).delay(s).repeatForever(l().call((function(){
            t.opacity=0
        })).to(A,{
            opacity:v
        },{
            easing:"quadOut"
        }).to(w,{
            opacity:S
        },{
            easing:"quadInOut"
        }).to(R,{
            opacity:0
        },{
            easing:"quadIn"
        }).delay(y)).start()
    }
    playAdShoveLightButtonBounce(e,t) {
        void 0===t&&(t=!1),c.stopAllByTarget(e);
        var n=e.position.clone(),o=2*(t?.3:1),i=t?76:0,a=t?34:0;
        e.setScale(d.ONE),e.setPosition(n),e.setRotationFromEuler(0,0,0),l(e).to(.12*o,{
            position:new d(n.x-.36*a,n.y-.16*i,n.z),scale:t?new d(1.42,.5,1):new d(1.16,.84,1),eulerAngles:t?new d(0,0,-12):d.ZERO
        },{
            easing:"quadIn"
        }).to(.14*o,{
            position:new d(n.x+.72*a,n.y+1.34*i,n.z),scale:t?new d(.52,1.92,1):new d(.9,1.16,1),eulerAngles:t?new d(0,0,14):d.ZERO
        },{
            easing:"quadOut"
        }).delay(t?.035:0).to(.14*o*(t?.62:1),{
            position:new d(n.x+a,n.y-.34*i,n.z),scale:t?new d(1.72,.36,1):new d(1.08,.96,1),eulerAngles:t?new d(0,0,-14):d.ZERO
        },{
            easing:"quadIn"
        }).delay(t?.055:0).to(.2*o,{
            position:n,scale:d.ONE,eulerAngles:d.ZERO
        },{
            easing:t?"elasticOut":"backOut"
        }).start()
    }
    startAdShovePromptDragBounce(e) {
        c.stopAllByTarget(e);
        var t=e.position.clone();
        e.setScale(d.ONE),e.setPosition(t),e.setRotationFromEuler(0,0,0),l(e).delay(.08).repeatForever(l().call((function(){
            e.setPosition(t),e.setScale(d.ONE),e.setRotationFromEuler(0,0,0)
        })).to(.072,{
            position:new d(t.x-15.12,t.y-14.72,t.z),scale:new d(1.5,.46,1),eulerAngles:new d(0,0,-13)
        },{
            easing:"quadIn"
        }).to(.084,{
            position:new d(t.x+30.24,t.y+123.28,t.z),scale:new d(.48,2,1),eulerAngles:new d(0,0,15)
        },{
            easing:"quadOut"
        }).delay(.035).to(.05208,{
            position:new d(t.x+42,t.y-92*.4,t.z),scale:new d(1.82,.34,1),eulerAngles:new d(0,0,-15)
        },{
            easing:"quadIn"
        }).delay(.055).to(.12,{
            position:t,scale:d.ONE,eulerAngles:d.ZERO
        },{
            easing:"elasticOut"
        }).delay(.06)).start()
    }
    createBattleSpeedButtonNode(e,t,n) {
        var o,i,a=null==(o=this.getSlot(H-1))?void 0:o.getComponent(r),s=null!=(i=null==a?void 0:a.contentSize)?i:{
            width:86,height:86
        },l=new v(D);
        this.deps.context.ensureTransform(l,s.width,s.height),l.setScale(new d(.8,.8,1));
        var h=new v("BattleSpeedTile"),u=s.width*j,c=s.height*j,S=this.deps.context.ensureTransform(h,u,c),p=h.addComponent(g);
        p.sizeMode=g.SizeMode.CUSTOM,p.spriteFrame=e,S.setContentSize(u,c),p.color=n?Q:J,l.addChild(h);
        var f=new v(q),m=50.176,y=50.176,A=this.deps.context.ensureTransform(f,m,y),w=f.addComponent(g);
        return w.sizeMode=g.SizeMode.CUSTOM,w.spriteFrame=t,A.setContentSize(m,y),w.color=n?Q:$,l.addChild(f),l
    }
    createAdShoveDragNode(e,t) {
        var n=new v(I);
        this.deps.context.ensureTransform(n,62,54);
        var o=new v(P);
        this.deps.context.ensureTransform(o,62,54);
        var i=o.addComponent(g);
        return i.spriteFrame=e,i.sizeMode=g.SizeMode.CUSTOM,n.addChild(o),this.shouldShowAdShoveCount(t)&&n.addChild(this.createAdShoveCountNode(t,-28)),n
    }
    shouldShowAdShoveCount(e) {
        return null!==e&&e>1
    }
    createAdShoveCountNode(e,t,n,o,i) {
        void 0===t&&(t=-26),void 0===n&&(n=1),void 0===o&&(o=3),void 0===i&&(i=24);
        var a=new v("AdShoveCount");
        this.deps.context.ensureTransform(a,42*n,24*n),a.setPosition(new d(i,t,0));
        var r=a.addComponent(S);
        return r.string="x"+e,r.fontSize=22*n,r.lineHeight=24*n,r.color=new s(255,255,255,255),r.horizontalAlign=S.HorizontalAlign.CENTER,r.verticalAlign=S.VerticalAlign.CENTER,this.deps.context.setLabelOutline(r,o,new s(0,0,0,255)),a
    }
    onAdShoveAdRequested() {
        this.handleAdShoveAdRequested()
    }
    onEmergencyKnockbackAdRequested() {
        this.handleEmergencyKnockbackAdRequested()
    }
    onBattleSpeedRequested() {
        this.handleBattleSpeedRequested()
    }
    handleAdShoveAdRequested() {
        var e=o(i().mark((function e(){
            var t,n,o,a,s;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.deps.hideTips(),isRewardedAdRewardsEnabled()&&!(this.adShoveAdPending||this.adShoveUnlocked||this.getFreeShovelCount()>0||this.deps.shouldHideAdShove())){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:return this.adShoveAdPending=!0,e.next=6,k.showRewardedVideo("ad_shovel");
                    case 6:if(o=e.sent,this.adShoveAdPending=!1,o){
                        e.next=10;
                        break
                    }return e.abrupt("return");
                    case 10:if(!this.shouldOfferHuaguoshanPantaoAdReward()){
                        e.next=15;
                        break
                    }return this.deps.grantHuaguoshanAdPantaoReward(100,this.getAdShoveButtonWorldPosition())&&(null==(a=(s=this.deps).onRewardedAdCompleted)||a.call(s,"ad_shovel"),k.reportRewardedVideoRewardGranted("ad_shovel"),this.hasReportedAdShovePlacementVisible=!1),this.refreshAdShoveButtonSafely(),e.abrupt("return");
                    case 15:this.adShoveUnlocked=!0,this.adShoveRemaining=F,null==(t=(n=this.deps).onRewardedAdCompleted)||t.call(n,"ad_shovel"),this.pendingAdShoveRewardReport=!0,this.tryMoveAdShoveRewardsToEmptyHandSlots()||this.refreshAdShoveButtonSafely();
                    case 20:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    handleEmergencyKnockbackAdRequested() {
        var e=o(i().mark((function e(){
            var t,n,o;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.deps.hideTips(),isRewardedAdRewardsEnabled()&&!this.emergencyKnockbackAdPending&&this.deps.isEmergencyKnockbackAvailable()){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:return this.emergencyKnockbackAdPending=!0,e.next=6,k.showRewardedVideo("emergency_knockback");
                    case 6:if(t=e.sent,this.emergencyKnockbackAdPending=!1,t){
                        e.next=11;
                        break
                    }return this.refreshAdShoveButtonSafely(),e.abrupt("return");
                    case 11:this.deps.executeEmergencyKnockback()&&(null==(n=(o=this.deps).onRewardedAdCompleted)||n.call(o,"emergency_knockback"),k.reportRewardedVideoRewardGranted("emergency_knockback"),this.hasReportedEmergencyKnockbackPlacementVisible=!1),this.refreshAdShoveButtonSafely();
                    case 13:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    handleBattleSpeedRequested() {
        var e=o(i().mark((function e(){
            var t;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.deps.hideTips(),this.isBattleSpeedButtonVisible()){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:t=this.deps.getBattleSpeedMultiplier()>=2?1:2,this.deps.setBattleSpeedMultiplier(t),this.refreshBattleSpeedButtonSafely(!0);
                    case 6:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    refreshAdShoveButtonSafely() {
        this.refreshAdShoveButton().catch((function(e){
            console.warn("[BattleHandController] Failed to refresh ad shove button",e)
        }))
    }
    refreshBattleSpeedButtonSafely(e) {
        void 0===e&&(e=!1),this.refreshBattleSpeedButton(e).catch((function(e){
            console.warn("[BattleHandController] Failed to refresh battle speed button",e)
        }))
    }
    refreshBattleSpeedButton(_a0) {
        var e=o(i().mark((function e(t){
            var n,o,a,s,r,d,l;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===t&&(t=!1),n=this.getRoot()){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:if(this.destroyBattleSpeedButton(),this.isBattleSpeedButtonVisible()){
                        e.next=7;
                        break
                    }return e.abrupt("return");
                    case 7:return o=this.deps.getBattleSpeedMultiplier()>=2,a=o?"textures/ui/common/x2_text/spriteFrame":"textures/ui/common/x2_gray_text/spriteFrame",e.next=11,Promise.all([B("textures/ui/common/btn_skill_Passive/spriteFrame","[BattleHandController] Failed to load battle speed tile frame"),B(a,"[BattleHandController] Failed to load battle speed icon frame")]);
                    case 11:if(s=e.sent,r=s[0],d=s[1],this.deps.context.isAlive()&&n.isValid&&r&&d){
                        e.next=16;
                        break
                    }return e.abrupt("return");
                    case 16:(l=this.createBattleSpeedButtonNode(r,d,o)).setPosition(this.getBattleSpeedButtonPosition()),n.addChild(l),l.setSiblingIndex(this.deps.context.getNodeChildCount(n)-1),l.on(v.EventType.TOUCH_END,this.onBattleSpeedRequested,this),t&&this.playBattleSpeedIconFeedback(l,o);
                    case 22:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    playBattleSpeedIconFeedback(e,t) {
        var n,o=e.getChildByName(q);
        if(null!=o&&o.isValid){
            c.stopAllByTarget(o),o.setScale(d.ONE),o.setRotationFromEuler(0,0,t?-10:8);
            var i=t?1.46:1.26;
            l(o).to(.08,{
                scale:new d(i,i,1),eulerAngles:new d(0,0,t?10:-8)
            },{
                easing:"backOut"
            }).to(.08,{
                scale:new d(.88,.88,1),eulerAngles:new d(0,0,t?-7:6)
            },{
                easing:"quadInOut"
            }).to(.08,{
                scale:new d(1.14,1.14,1),eulerAngles:new d(0,0,t?4:-4)
            },{
                easing:"quadOut"
            }).to(.1,{
                scale:d.ONE,eulerAngles:d.ZERO
            },{
                easing:"backOut"
            }).start();
            var a=null!=(n=o.getComponent(h))?n:o.addComponent(h);
            c.stopAllByTarget(a),a.opacity=t?185:255,l(a).to(.06,{
                opacity:t?255:165
            },{
                easing:"quadOut"
            }).to(.12,{
                opacity:255
            },{
                easing:"quadIn"
            }).start()
        }
    }
    getAdShoveButtonPosition() {
        return new d(274,-120,0)
    }
    getBattleSpeedButtonPosition() {
        return new d(-304,84,0)
    }
    shouldOfferHuaguoshanPantaoAdReward() {
        return this.deps.isHuaguoshanDefenseRun()&&!this.deps.hasClearableGrassCells()
    }
    isBattleSpeedButtonVisible() {
        return C.isBattleSpeedButtonVisible(this.deps.getRunConfig())
    }
    getAdShoveButtonWorldPosition() {
        var e,t,n=null==(e=this.getRoot())?void 0:e.getComponent(r);
        return null!=(t=null==n?void 0:n.convertToWorldSpaceAR(this.getAdShoveButtonPosition()))?t:null
    }
    tryMoveAdShoveRewardsToEmptyHandSlots() {
        if(!this.adShoveUnlocked||this.adShoveUseInProgress)return!1;
        var e=this.findEmptyHandSlotIndexes(this.adShoveRemaining);
        if(e.length<=0||this.adShoveRemaining<=0)return!1;
        for(var t=0; t<e.length&&this.adShoveRemaining>0;
        t+=1){
            var n=e[t],o=this.createAdShoveHandRewardUnit();
            this.consumeAdShoveRewardCharge(),this.state.setUnit(n,o),this.playAdShoveRewardToHandSlot(o,n,.08*t)
        }return!0
    }
    playAdShoveRewardToHandSlot(e,t,n) {
        var o=this;
        this.loadUnitSpriteFrame(e,(function(i){
            var a=o.getRoot(),s=o.getSlot(t);
            if(a&&s&&o.isSameUnit(o.state.getUnit(t),e)&&!o.deps.isDraggingSlot(t)){
                var r=o.createIconNode(e,i,t),h=o.getHomePosition(t,r),u=o.getAdShoveButtonPosition();
                r.setPosition(u),r.setScale(new d(.08,.08,1)),r.setRotationFromEuler(0,0,-12),a.addChild(r),r.setSiblingIndex(o.deps.context.getNodeChildCount(a)-1),o.state.setNode(t,r),o.reportPendingAdShoveRewardGranted(),U.playEvent("battle.hand.gain");
                var c={
                    t:0
                };
                o.adShoveRewardFlightStates.set(t,{
                    node:r,tweenState:c
                }),l(c).delay(n).to(.62,{
                    t:1
                },{
                    easing:"linear",onUpdate:function(){
                        if(!o.canUpdateAdShoveRewardFlight(t,r,c,e))return o.stopAdShoveRewardFlight(t),o.destroyInvalidAdShoveRewardFlightNode(r),void o.refreshAdShoveButtonSafely();
                        o.updateAdShoveRewardRocketFlight(r,u,h,c.t)
                    }
                }).call((function(){
                    return o.canUpdateAdShoveRewardFlight(t,r,c,e)?(o.clearAdShoveRewardFlight(t,c),r.setPosition(h),r.setScale(new d(1.16,.86,1)),r.setRotationFromEuler(0,0,-3),o.deps.isDraggingSlot(t)?(r.destroy(),o.isSameUnit(o.state.getUnit(t),e)&&o.state.clearSlot(t),void o.refreshAdShoveButtonSafely()):void l(r).to(.05,{
                        scale:new d(1.22,.82,1),eulerAngles:new d(0,0,-2)
                    },{
                        easing:"quadOut"
                    }).to(.12,{
                        scale:d.ONE,eulerAngles:d.ZERO
                    },{
                        easing:"quadOut"
                    }).call((function(){
                        if(r.isValid){
                            if(o.deps.isDraggingSlot(t))return r.destroy(),o.isSameUnit(o.state.getUnit(t),e)&&o.state.clearSlot(t),void o.refreshAdShoveButtonSafely();
                            r.setPosition(h),r.setScale(d.ONE),r.setRotationFromEuler(0,0,0),o.destroyNodeInSlot(t,r),o.state.setNode(t,r),o.deps.bindUnitDrag(r,e,t,h),o.bringHandControlsToFront(),o.refreshAdShoveButtonSafely()
                        }else o.refreshAdShoveButtonSafely()
                    })).start()):(o.stopAdShoveRewardFlight(t),o.destroyInvalidAdShoveRewardFlightNode(r),void o.refreshAdShoveButtonSafely())
                })).start()
            }else o.refreshAdShoveButtonSafely()
        }))
    }
    canUpdateAdShoveRewardFlight(e,t,n,o) {
        var i=this.adShoveRewardFlightStates.get(e);
        return(null==i?void 0:i.node)===t&&i.tweenState===n&&u(t,!0)&&u(t.parent,!0)&&this.state.getNode(e)===t&&this.isSameUnit(this.state.getUnit(e),o)&&!this.deps.isDraggingSlot(e)
    }
    stopAdShoveRewardFlight(e,t) {
        void 0===t&&(t=null);
        var n=this.adShoveRewardFlightStates.get(e);
        !n||t&&n.node===t||(c.stopAllByTarget(n.tweenState),this.adShoveRewardFlightStates.delete(e))
    }
    stopAllAdShoveRewardFlights() {
        for(var e,n=t(this.adShoveRewardFlightStates.values()); !(e=n()).done;
        ){
            var o=e.value;
            c.stopAllByTarget(o.tweenState)
        }this.adShoveRewardFlightStates.clear()
    }
    clearAdShoveRewardFlight(e,t) {
        var n=this.adShoveRewardFlightStates.get(e);
        (null==n?void 0:n.tweenState)===t&&this.adShoveRewardFlightStates.delete(e)
    }
    destroyInvalidAdShoveRewardFlightNode(e) {
        u(e,!0)&&(this.stopTweensRecursive(e),e.removeFromParent(),e.destroy())
    }
    findEmptyHandSlotIndexes(e) {
        for(var t=[],n=Math.max(0,Math.floor(e)),o=0; o<H&&(this.state.getUnit(o)||this.getNode(o)||this.deps.isDraggingSlot(o)||(t.push(o),!(t.length>=n)));
        o+=1);
        return t
    }
    consumeAdShoveRewardCharge() {
        this.adShoveRemaining=Math.max(0,this.adShoveRemaining-1),this.adShoveRemaining>0||(this.adShoveUnlocked=!1,this.adShoveRemaining=F)
    }
    createAdShoveHandRewardUnit() {
        return n({

        },this.createAdShoveUnit(),{
            shovelVariant:"gold",spritePath:L
        })
    }
    reportPendingAdShoveRewardGranted() {
        this.pendingAdShoveRewardReport&&(this.pendingAdShoveRewardReport=!1,k.reportRewardedVideoRewardGranted("ad_shovel"))
    }
    createAdShoveUnit() {
        return{
            id:b,unitClass:"tool",level:1,type:N,spritePath:this.getFreeShovelCount()>0?G:L,sourceWidth:62,sourceHeight:54
        }
    }
    getFreeShovelCount() {
        return Math.max(0,Math.floor(this.deps.freeShovel.getFreeShovelCount()))
    }
    createIconNode(e,t,n) {
        var o,i=this,a=null==(o=this.getSlot(n))?void 0:o.getComponent(r),s=a?{
            width:a.contentSize.width,height:a.contentSize.height
        }:null,d=y.createIconNode(e,t,n,s,this.deps.assets.handBowArrowSpriteFrame,(function(){
            return i.ensureBowArrowSpriteFrame()
        }));
        return this.playHandUnitSpriteSheetAnimation(d,e),d
    }
    playHandUnitSpriteSheetAnimation(e,t) {
        var n,o,i=this.deps.assets.getHandUnitAnimationFrames(t);
        if(!(i.length<=1)){
            var a=this.getHandUnitSpriteComponent(e,t);
            if(a){
                var s=0;
                a.spriteFrame=null!=(n=i[0])?n:a.spriteFrame;
                var r=Math.max(.05,null!=(o=t.animationFrameSeconds)?o:.42);
                c.stopAllByTarget(a),l(a).repeatForever(l(a).delay(r).call((function(){
                    var t,n;
                    e.isValid&&a.isValid&&a.node.isValid?(s=(s+1)%i.length,a.spriteFrame=null!=(t=null!=(n=i[s])?n:i[0])?t:a.spriteFrame):c.stopAllByTarget(a)
                }))).start()
            }
        }
    }
    getHandUnitSpriteComponent(e,t) {
        var n,o,i,a=e.getChildByName(A.sprite),s=null==a?void 0:a.getChildByName(A.body);
        return s?w.isHeroCharUnit(t)?null!=(o=null==(i=s.getChildByName(A.fullCanvasSprite))?void 0:i.getComponent(g))?o:null:null!=(n=s.getComponent(g))?n:null:null
    }
    updateUnitFlight(e,t,n,o,i) {
        var a=Math.max(0,Math.min(1,i)),s=1-a,r=s*s*t.x+2*s*a*n.x+a*a*o.x,l=s*s*t.y+2*s*a*n.y+a*a*o.y,h=.08+.92*a;
        e.setPosition(new d(r,l,0)),e.setScale(new d(h,h,1))
    }
    updateAdShoveRewardRocketFlight(e,t,n,o) {
        if(u(e,!0)){
            var i=Math.max(0,Math.min(1,o)),a=1-Math.pow(1-i,1.34),s=n.x>=t.x?1:-1,r=t.x+(n.x-t.x)*a,l=t.y+(n.y-t.y)*i,h=220*Math.sin(Math.PI*i),c=r+Math.sin(Math.PI*i)*Math.sin(Math.PI*i)*44*s,g=l+h,v=i<.18?.08+i/.18*.92:1,S=i<.54?Math.sin(Math.PI*Math.min(1,i/.54)):0,p=Math.max(0,(i-.78)/.22),f=p*p,m=v*(1-.14*S+.16*f),y=v*(1+.26*S-.14*f),A=16*i-8-8*p;
            e.setPosition(new d(c,g,0)),e.setScale(new d(m,y,1)),e.setRotationFromEuler(0,0,A)
        }
    }
    bindSlotAttackRangeDismiss(e) {
        for(var t=0; t<H;
        t++){
            var n=e.getChildByName("HandSlot_"+t);
            f(n,v.EventType.TOUCH_START,this.deps.hideAttackRangeGuide),null==n||n.on(v.EventType.TOUCH_START,this.deps.hideAttackRangeGuide)
        }
    }
    restoreSlotsAndRemoveBorders(e) {
        for(var t=0; t<H;
        t++){
            var n,o=e.getChildByName("HandSlot_"+t);
            if(o){
                o.active=!0;
                var i=o.getComponent(g);
                i&&(i.enabled=!0,i.sizeMode=g.SizeMode.CUSTOM,i.color=new s(255,255,255,255)),null==(n=o.getChildByName("HandSlotBorder"))||n.destroy()
            }
        }
    }
    getUnitHomeY(e,t,n,o) {
        return o&&w.isCombatUnit(o)&&!w.isHeroCharUnit(o)&&m[o.type]?e-t/2+10+n/2+this.getUnitOffsetY(o):e+this.getUnitOffsetY(o)
    }
    isSameUnit(e,t) {
        return!!e&&e.id===t.id&&e.level===t.level&&e.type===t.type&&e.shovelVariant===t.shovelVariant&&e.spritePath===t.spritePath
    }
    getUnitOffsetX(e) {
        return e&&w.isCombatUnit(e),0
    }
    getUnitOffsetY(e) {
        return e&&w.isCombatUnit(e),0
    }
}

const e = BattleHandController;
