// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DesktopShortcutController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Button, UITransform, Sprite, Node, view, BlockInputEvents, Label, Vec3, UIOpacity, Tween, tween, Graphics, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { JingdongDesktopRewardService, JINGDONG_DESKTOP_REWARD_COIN } from './JingdongDesktopRewardService';
import { PlatformSDK } from './PlatformSDK';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
import { PopupMask } from './PopupMask';
import { TitlelessPopupPanel } from './TitlelessPopupPanel';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const n = asyncToGenerator;
const i = regeneratorRuntime;
const a = _decorator;
const r = Color;
const s = Button;
const l = UITransform;
const d = Sprite;
const u = Node;
const h = view;
const c = BlockInputEvents;
const p = Label;
const m = Vec3;
const g = UIOpacity;
const C = Tween;
const y = tween;
const f = Graphics;
const S = Component;
const v = AudioManager;
const w = DouyinThAnalytics;
const b = DirectPlayActivationService;
const T = JingdongDesktopRewardService;
const P = JINGDONG_DESKTOP_REWARD_COIN;
const A = PlatformSDK;
const x = ResourceLoadCache;
const k = safeOff;
const E = PopupMask;
const B = TitlelessPopupPanel;

var M;
var R = a.ccclass;
var z = "DesktopShortcutEntry";
var L = "DesktopShortcutRedPoint";
var D = 500;
var N = new r(255,245,214,255);
var J = new r(255,210,91,255);
var I = new r(255,222,145,255);
var O = new r(0,0,0,255);

@ccclass('DesktopShortcutController')
export class DesktopShortcutController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const e = this;
        this.entry=null,this.entryRedPoint=null,this.toast=null,this.toastLabel=null,this.modal=null,this.modalPanel=null,this.modalState=null,this.modalAddButton=null,this.modalAddButtonLabel=null,this.modalClaimButton=null,this.modalClaimButtonLabel=null,this.rewardCoinNode=null,this.shortcutExists=!1,this.shortcutStatusKnown=!1,this.revisitPopupShownThisSession=!1,this.isAdding=!1,this.isClaiming=!1,this.onEntryTap=function(){
            if(!e.isAdding&&!b.isBusinessActionBlocked())return T.isJingdong()?(v.playClickSfx(),void e.openJingdongDesktopPopup()):void e.requestDesktopShortcut()
        },this.onModalAddTap=function(){
            e.requestDesktopShortcut()
        },this.onModalClaimTap=n(i().mark((function t(){
            var n,o;
            return i().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!e.isClaiming){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:if("guide"!==(n=e.getJingdongPopupState())){
                        t.next=7;
                        break
                    }return v.playClickSfx(),e.showToast("请从手机桌面图标进入游戏后领取"),t.abrupt("return");
                    case 7:if("claimed"!==n){
                        t.next=9;
                        break
                    }return t.abrupt("return");
                    case 9:if(e.isClaiming=!0,v.playClickSfx(),e.setModalClaimButtonState("领取中",!1),t.prev=12,(o=T.claimDailyRevisitReward()).claimed){
                        t.next=22;
                        break
                    }if("already_claimed"!==o.reason){
                        t.next=19;
                        break
                    }return e.refreshEntryRedPoint(),e.refreshJingdongPopupContent(!0),t.abrupt("return");
                    case 19:return e.showToast("请从手机桌面图标进入游戏后领取"),e.setModalClaimButtonState("领取",!0),t.abrupt("return");
                    case 22:return v.playCoinsSfx(),t.next=25,e.playCoinFlyAnimation();
                    case 25:e.refreshEntryRedPoint(),e.refreshJingdongPopupContent(!0),e.showToast("每日礼包 +"+o.amount+"金币");
                    case 28:return t.prev=28,e.isClaiming=!1,t.finish(28);
                    case 31:case"end":return t.stop()
                }
            }),t,null,[[12,28,31]])
        }))),this.onModalCloseTap=function(){
            v.playClickSfx(),e.destroyModal()
        },this.onModalShadeTap=function(){
            e.isAdding||e.isClaiming||e.destroyModal()
        },this.jingdongDesktopRewardWatchHandler=function(){
            e.refreshEntryRedPoint(),e.refreshJingdongPopupContent(),e.maybeAutoOpenJingdongPopup()
        },this.maybeAutoOpenJingdongPopup=function(){
            T.isJingdong()&&!b.isBusinessActionBlocked()&&(T.canClaimToday()?e.revisitPopupShownThisSession||(e.revisitPopupShownThisSession=!0,e.openJingdongDesktopPopup()):e.revisitPopupShownThisSession=!1)
        }
    }
    start() {
        !b.isBusinessActionBlocked()&&this.shouldShowEntry()&&(this.createEntry(),A.current.capabilities.shortcut&&this.refreshShortcutState(),T.isJingdong()&&(this.refreshEntryRedPoint(),this.startJingdongDesktopRewardWatcher(),this.scheduleOnce(this.maybeAutoOpenJingdongPopup,.35)))
    }
    onDestroy() {
        var t,e,n;
        this.unschedule(this.jingdongDesktopRewardWatchHandler),this.unschedule(this.maybeAutoOpenJingdongPopup),this.destroyModal(),k(this.entry,null!=(t=null==(e=s.EventType)?void 0:e.CLICK)?t:"click",this.onEntryTap,this),this.entry=null,this.entryRedPoint=null,null!=(n=this.toast)&&n.isValid&&this.toast.destroy(),this.toast=null,this.toastLabel=null
    }
    createEntry() {
        var t=this.node.getChildByName(z);
        if(null!=t&&t.isValid){
            var e;
            this.entry=t,null==(e=t.getComponent(l))||e.setContentSize(this.getEntrySize(),this.getEntrySize()),this.layoutEntry(t),this.bindEntry(t);
            var n=t.getComponent(d);
            return n&&this.loadSprite(this.getEntryIconPath(),n),void this.createJingdongEntryRedPoint(t)
        }var i=new u(z);
        i.layer=this.node.layer;
        var o=i.addComponent(l);
        o.setContentSize(this.getEntrySize(),this.getEntrySize()),o.setAnchorPoint(.5,.5);
        var a=i.addComponent(d);
        a.sizeMode=d.SizeMode.CUSTOM;
        var r=i.addComponent(s);
        r.transition=s.Transition.SCALE,r.zoomScale=.92,this.bindEntry(i),this.node.addChild(i),i.setSiblingIndex(this.node.children.length-1),this.layoutEntry(i),this.loadSprite(this.getEntryIconPath(),a),this.createJingdongEntryRedPoint(i),this.entry=i
    }
    getEntryIconPath() {
        return T.isJingdong()?"textures/ui/popups/celan_icon_daily/spriteFrame":"textures/ui/common/desktop/spriteFrame"
    }
    getEntrySize() {
        return T.isJingdong()?96:73
    }
    createJingdongEntryRedPoint(t) {
        if(T.isJingdong()){
            var e=t.getChildByName(L);
            if(null!=e&&e.isValid)this.entryRedPoint=e;
            else{
                var n=new u(L);
                n.layer=t.layer,n.addComponent(l).setContentSize(28,28),n.setPosition(40,40,2);
                var i=n.addComponent(d);
                i.sizeMode=d.SizeMode.CUSTOM,t.addChild(n),this.loadSprite("textures/ui/common/redpoint/spriteFrame",i),this.entryRedPoint=n
            }
        }
    }
    refreshEntryRedPoint() {
        var t;
        null!=(t=this.entryRedPoint)&&t.isValid&&(this.entryRedPoint.active=!T.hasClaimedToday())
    }
    bindEntry(t) {
        var e,n,i=null!=(e=null==(n=s.EventType)?void 0:n.CLICK)?e:"click";
        k(t,i,this.onEntryTap,this),t.on(i,this.onEntryTap,this)
    }
    layoutEntry(t) {
        var e,n=h.getVisibleSize(),i=this.node.getComponent(l),o=Math.max(null!=(e=null==i?void 0:i.width)?e:0,n.width||720),a=this.node.getChildByName("SidebarRewardEntry"),r=null!=a&&a.isValid&&a.active?a.position.y:138;
        t.setPosition(-o/2+88,r-86,31)
    }
    refreshShortcutState() {
        var t=n(i().mark((function t(){
            var e,n;
            return i().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(!b.isBusinessActionBlocked()){
                        t.next=2;
                        break
                    }return t.abrupt("return");
                    case 2:return t.next=4,A.checkDesktopShortcut();
                    case 4:if(n=t.sent,this.shortcutStatusKnown=!0,this.shortcutExists=n.exists&&!0!==n.needUpdate,null!=(e=this.entry)&&e.isValid){
                        t.next=9;
                        break
                    }return t.abrupt("return");
                    case 9:if(!T.isJingdong()){
                        t.next=13;
                        break
                    }return this.entry.active=!0,this.refreshModalAddButtonState(),t.abrupt("return");
                    case 13:this.entry.active=n.supported&&(!n.exists||!0===n.needUpdate);
                    case 14:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    openJingdongDesktopPopup() {
        var t,e,n;
        if(T.isJingdong())if(null!=(t=this.modal)&&t.isValid)this.refreshJingdongPopupContent();
        else{
            var i=new u("DesktopShortcutModal");
            i.layer=this.node.layer;
            var o=h.getVisibleSize(),a=this.node.getComponent(l),r=Math.max(null!=(e=null==a?void 0:a.width)?e:0,o.width||720),s=Math.max(null!=(n=null==a?void 0:a.height)?n:0,o.height||1280);
            i.addComponent(l).setContentSize(r,s),this.node.addChild(i),i.setSiblingIndex(this.node.children.length-1),this.modal=i;
            var d=B.create(i,{
                name:"DesktopShortcutPanel",width:622,height:840
            });
            d.addComponent(c);
            var p=Math.min(1,(r-56)/622,(s-120)/840);
            d.setScale(p,p,1),this.modalPanel=d;
            var m=E.ensure(i);
            k(m,u.EventType.TOUCH_END,this.onModalShadeTap,this),m.on(u.EventType.TOUCH_END,this.onModalShadeTap,this),this.refreshJingdongPopupContent(!0)
        }
    }
    refreshJingdongPopupContent(t) {
        void 0===t&&(t=!1);
        var e=this.modalPanel;
        if(null!=e&&e.isValid){
            var n=this.getJingdongPopupState();
            if(t||this.modalState!==n){
                for(var i=0,o=[].concat(e.children); i<o.length;
                i++){
                    o[i].destroy()
                }this.modalState=n,this.modalAddButton=null,this.modalAddButtonLabel=null,this.modalClaimButton=null,this.modalClaimButtonLabel=null,this.rewardCoinNode=null,this.createPopupTitle(e),this.createCloseButton(e),"guide"===n?this.createGuideContent(e):this.createRewardContent(e,n)
            }else this.refreshModalAddButtonState()
        }
    }
    getJingdongPopupState() {
        return T.hasClaimedToday()?"claimed":T.canClaimToday()?"claimable":"guide"
    }
    createPopupTitle(t) {
        this.createLabel(t,{
            name:"Title",text:"每日礼包",width:360,height:78,x:0,y:354,fontSize:50,lineHeight:62,color:J,outlineColor:O,outlineWidth:5
        })
    }
    createGuideContent(t) {
        this.createStepLabel(t,"Step1","1. 点击按钮“添加桌面”",270);
        var e=this.createActionButton(t,{
            name:"AddDesktopButton",text:"添加桌面",x:0,y:202,path:"textures/ui/popups/btn_yellow/spriteFrame",onTap:this.onModalAddTap
        });
        this.modalAddButton=e.button,this.modalAddButtonLabel=e.label,this.refreshModalAddButtonState(),this.createStepLabel(t,"Step2","2. 从手机桌面图标进入游戏",119),this.createGameIdentity(t,44),this.createStepLabel(t,"Step3","3. 领取每日奖励",-102),this.createCoinRewardNode(t,-190),this.createLabel(t,{
            name:"GuideHint",text:"需从桌面图标进入游戏后领取",width:500,height:42,x:0,y:-307,fontSize:25,lineHeight:34,color:I,outlineColor:O,outlineWidth:3
        })
    }
    createRewardContent(t,e) {
        this.createStepLabel(t,"RevisitStep","claimed"===e?"1. 今日已从桌面进入游戏":"1. 已从桌面图标进入游戏",235),this.createGameIdentity(t,145),this.createStepLabel(t,"RewardStep","2. 领取每日奖励",30),this.createCoinRewardNode(t,-82),this.createLabel(t,{
            name:"RewardHint",text:"claimed"===e?"今日已领取，明日再来":"桌面回访任务已完成",width:500,height:48,x:0,y:-176,fontSize:28,lineHeight:38,color:I,outlineColor:O,outlineWidth:3
        });
        var n=this.createActionButton(t,{
            name:"ClaimButton",text:"claimed"===e?"已领取":"领取",x:0,y:-285,path:"claimed"===e?"textures/ui/popups/btn01_gray/spriteFrame":"textures/ui/popups/btn03/spriteFrame",onTap:this.onModalClaimTap
        });
        n.button.interactable="claimed"!==e,this.modalClaimButton=n.button,this.modalClaimButtonLabel=n.label
    }
    createStepLabel(t,e,n,i) {
        this.createLabel(t,{
            name:e,text:n,width:510,height:52,x:12,y:i,fontSize:30,lineHeight:40,color:N,outlineColor:O,outlineWidth:3,align:p.HorizontalAlign.LEFT
        })
    }
    createGameIdentity(t,e) {
        var n=new u("GameDesktopIcon");
        n.layer=t.layer,n.addComponent(l).setContentSize(92,92),n.setPosition(0,e,2);
        var i=n.addComponent(d);
        i.sizeMode=d.SizeMode.CUSTOM,t.addChild(n),this.loadSprite("textures/ui/common/icon_tgwzl_desktop/spriteFrame",i,!0),this.createLabel(t,{
            name:"GameDesktopName",text:"取经路上全是妖",width:260,height:36,x:0,y:e-64,fontSize:25,lineHeight:32,color:r.WHITE,outlineColor:O,outlineWidth:2
        })
    }
    createCoinRewardNode(t,e) {
        var n=new u("DesktopReward");
        n.layer=t.layer,n.addComponent(l).setContentSize(250,112),n.setPosition(0,e,4),t.addChild(n);
        var i=new u("DesktopRewardCoin");
        i.layer=t.layer,i.addComponent(l).setContentSize(104,104),i.setPosition(-52,0,1);
        var o=i.addComponent(d);
        o.sizeMode=d.SizeMode.CUSTOM,n.addChild(i),this.loadSprite("textures/ui/common/coin/spriteFrame",o),this.rewardCoinNode=i,this.createLabel(n,{
            name:"DesktopRewardAmount",text:"x"+P,width:150,height:68,x:64,y:0,fontSize:48,lineHeight:60,color:r.WHITE,outlineColor:O,outlineWidth:4
        })
    }
    createActionButton(t,e) {
        var n,i,o=new u(e.name);
        o.layer=t.layer,o.addComponent(l).setContentSize(244,88),o.setPosition(e.x,e.y,5);
        var a=o.addComponent(d);
        a.sizeMode=d.SizeMode.CUSTOM,a.type=d.Type.SLICED;
        var h=o.addComponent(s);
        return h.transition=s.Transition.SCALE,h.zoomScale=.94,o.on(null!=(n=null==(i=s.EventType)?void 0:i.CLICK)?n:"click",e.onTap,this),t.addChild(o),this.loadSprite(e.path,a),{
            button:h,label:this.createLabel(o,{
                name:"Label",text:e.text,width:218,height:80,x:0,y:3,fontSize:39,lineHeight:49,color:r.WHITE,outlineColor:O,outlineWidth:4
            })
        }
    }
    createCloseButton(t) {
        var e,n,i=new u("CloseButton");
        i.layer=t.layer,i.addComponent(l).setContentSize(64,64),i.setPosition(264,372,8);
        var o=i.addComponent(d);
        o.sizeMode=d.SizeMode.CUSTOM;
        var a=i.addComponent(s);
        a.transition=s.Transition.SCALE,a.zoomScale=.9,i.on(null!=(e=null==(n=s.EventType)?void 0:n.CLICK)?e:"click",this.onModalCloseTap,this),t.addChild(i),this.loadSprite("textures/ui/popups/close/spriteFrame",o)
    }
    requestDesktopShortcut() {
        var t=this;
        if(!this.isAdding&&!b.isBusinessActionBlocked()){
            if(!A.current.capabilities.shortcut)return v.playClickSfx(),void this.showToast("当前环境不支持");
            this.isAdding=!0,this.setModalAddButtonState("添加中",!1);
            var e=A.addDesktopShortcut();
            v.playClickSfx(),"douyin"===A.current.name&&w.trackVisitFunction(w.FUNCTIONS.DESKTOP_SHORTCUT),this.showToast("添加中"),e.then((function(e){
                var n;
                if(t.isAdding=!1,e.success)return t.shortcutExists=!0,t.shortcutStatusKnown=!0,t.showToast(T.isJingdong()?"添加成功，请从桌面图标进入游戏领取":"添加成功"),!T.isJingdong()&&null!=(n=t.entry)&&n.isValid&&(t.entry.active=!1),void t.setModalAddButtonState("已添加",!1);
                t.refreshModalAddButtonState(),t.showToast(t.getFailureToast(e.reason))
            }),(function(){
                t.isAdding=!1,t.refreshModalAddButtonState(),t.showToast("添加失败，请稍后重试")
            }))
        }
    }
    refreshModalAddButtonState() {
        var t;
        null!=(t=this.modalAddButton)&&t.isValid&&(A.current.capabilities.shortcut?this.shortcutStatusKnown&&this.shortcutExists?this.setModalAddButtonState("已添加",!1):this.setModalAddButtonState("添加桌面",!this.isAdding):this.setModalAddButtonState("暂不支持",!1))
    }
    setModalAddButtonState(t,e) {
        var n,i;
        null!=(n=this.modalAddButtonLabel)&&n.isValid&&(this.modalAddButtonLabel.string=t),null!=(i=this.modalAddButton)&&i.isValid&&(this.modalAddButton.interactable=e)
    }
    setModalClaimButtonState(t,e) {
        var n,i;
        null!=(n=this.modalClaimButtonLabel)&&n.isValid&&(this.modalClaimButtonLabel.string=t),null!=(i=this.modalClaimButton)&&i.isValid&&(this.modalClaimButton.interactable=e)
    }
    getFailureToast(t) {
        return"user_gesture_required"===t?"请点击图标添加":"api_unavailable"===t?"当前环境不支持":"添加失败，请稍后重试"
    }
    shouldShowEntry() {
        var t=A.current;
        return"jingdong"===t.name||(t.capabilities.shortcut||"local"===t.name)
    }
    startJingdongDesktopRewardWatcher() {
        this.schedule(this.jingdongDesktopRewardWatchHandler,.75)
    }
    playCoinFlyAnimation() {
        var t=n(i().mark((function t(){
            var e,n,o,a,r,s,h,c,p=this;
            return i().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if(n=this.getPositionInRoot(this.rewardCoinNode),o=this.node.getChildByName("CoinRoot"),a=this.getPositionInRoot(o),(r=null==(e=this.rewardCoinNode)||null==(e=e.getComponent(d))?void 0:e.spriteFrame)&&o){
                        t.next=8;
                        break
                    }return t.next=7,this.wait(250);
                    case 7:return t.abrupt("return");
                    case 8:s=[],h=i().mark((function t(e){
                        return i().wrap((function(t){
                            for(; ;
                            )switch(t.prev=t.next){
                                case 0:s.push(new Promise((function(t){
                                    var i,o,s=new u("DesktopRewardFlyCoin_"+e);
                                    s.layer=p.node.layer,s.addComponent(l).setContentSize(58,58);
                                    var h=s.addComponent(d);
                                    h.spriteFrame=r,h.sizeMode=d.SizeMode.CUSTOM,p.node.addChild(s),s.setSiblingIndex(p.node.children.length-1),s.setPosition(n);
                                    var c=null!=(i=[-76,-42,-12,28,68,46,2][e])?i:0,g=null!=(o=[24,72,96,82,42,-2,-28][e])?o:0,C=new m(n.x+c,n.y+g,40),f=new m(a.x-48,a.y,40);
                                    y(s).delay(.035*e).to(.18,{
                                        position:C,scale:new m(1.12,1.12,1)
                                    },{
                                        easing:"quadOut"
                                    }).to(.42,{
                                        position:f,scale:new m(.5,.5,1)
                                    },{
                                        easing:"quadIn"
                                    }).call((function(){
                                        s.destroy(),t()
                                    })).start()
                                })));
                                case 1:case"end":return t.stop()
                            }
                        }),t)
                    })),c=0;
                    case 11:if(!(c<7)){
                        t.next=16;
                        break
                    }return t.delegateYield(h(c),"t0",13);
                    case 13:c+=1,t.next=11;
                    break;
                    case 16:return t.next=18,Promise.all(s);
                    case 18:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    getPositionInRoot(t) {
        var e;
        if(!t)return m.ZERO.clone();
        var n=this.node.getComponent(l);
        return null!=(e=null==n?void 0:n.convertToNodeSpaceAR(t.getWorldPosition()))?e:m.ZERO.clone()
    }
    wait(t) {
        var e=this;
        return new Promise((function(n){
            return e.scheduleOnce(n,t/1e3)
        }))
    }
    createLabel(t,e) {
        var n,i,o=new u(e.name);
        o.layer=t.layer,o.addComponent(l).setContentSize(e.width,e.height),o.setPosition(e.x,e.y,1);
        var a=o.addComponent(p);
        a.string=e.text,a.fontSize=e.fontSize,a.lineHeight=e.lineHeight,a.color=e.color,a.horizontalAlign=null!=(n=e.align)?n:p.HorizontalAlign.CENTER,a.verticalAlign=p.VerticalAlign.CENTER,a.enableWrapText=!0===e.wrap,a.overflow=p.Overflow.SHRINK;
        var s,d=null!=(i=e.outlineWidth)?i:0;
        d>0&&(a.enableOutline=!0,a.outlineColor=null!=(s=e.outlineColor)?s:r.BLACK,a.outlineWidth=d);
        return t.addChild(o),a
    }
    destroyModal() {
        var t;
        if(null==(t=this.modal)||!t.isValid)return this.modal=null,this.modalPanel=null,void this.clearModalReferences();
        var e=this.modal.getChildByName(E.nodeName);
        k(e,u.EventType.TOUCH_END,this.onModalShadeTap,this),this.modal.destroy(),this.modal=null,this.modalPanel=null,this.clearModalReferences()
    }
    clearModalReferences() {
        this.modalState=null,this.modalAddButton=null,this.modalAddButtonLabel=null,this.modalClaimButton=null,this.modalClaimButtonLabel=null,this.rewardCoinNode=null
    }
    showToast(t) {
        var e,n=this.getToastNode();
        if(n&&this.toastLabel){
            this.toastLabel.string=t,n.active=!0,n.setSiblingIndex(this.node.children.length-1);
            var i=null!=(e=n.getComponent(g))?e:n.addComponent(g);
            C.stopAllByTarget(i),i.opacity=255,y(i).delay(1.1).to(.22,{
                opacity:0
            }).call((function(){
                n.isValid&&(n.active=!1)
            })).start()
        }
    }
    getToastNode() {
        var t;
        if(null!=(t=this.toast)&&t.isValid)return this.toast;
        var e=new u("DesktopShortcutToast");
        e.layer=this.node.layer,e.active=!1;
        var n=e.addComponent(l);
        n.setContentSize(D,58),n.setAnchorPoint(.5,.5);
        var i=e.addComponent(f);
        i.fillColor=new r(0,0,0,185),i.roundRect(-250,-29,D,58,12),i.fill(),e.addComponent(g).opacity=255;
        var o=new u("ToastLabel");
        o.layer=this.node.layer,o.addComponent(l).setContentSize(468,58);
        var a=o.addComponent(p);
        return a.fontSize=27,a.lineHeight=34,a.color=r.WHITE,a.enableOutline=!0,a.outlineColor=r.BLACK,a.outlineWidth=2,a.horizontalAlign=p.HorizontalAlign.CENTER,a.verticalAlign=p.VerticalAlign.CENTER,a.overflow=p.Overflow.SHRINK,e.addChild(o),this.node.addChild(e),e.setSiblingIndex(this.node.children.length-1),e.setPosition(0,-236,80),this.toast=e,this.toastLabel=a,e
    }
    loadSprite(t,e,n) {
        void 0===n&&(n=!1),x.loadSpriteFrame(t,(function(i,o){
            if(e.node.isValid)return i||!o?n?void(e.node.active=!1):void console.warn("[DesktopShortcutController] Failed to load sprite: "+t,i):void(e.spriteFrame=o)
        }))
    }
}

const o = DesktopShortcutController;
