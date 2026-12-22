// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ShopPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, asyncToGenerator, regeneratorRuntime, extendsHelper } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Label, UITransform, view, Vec3, UIOpacity, Tween, tween, Sprite, Button, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { BattleItemTipsView } from './BattleItemTipsView';
import { getNodeChildCount, safeOff } from './NodeChildren';
import { COIN_CHANGED_EVENT, CoinService } from './CoinService';
import { GlobalEventBus } from './EventBus';
import { ShopItemService } from './ShopItemService';
import { UIPrefabPaths } from './UIPrefabPaths';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { ResourceLoadCache } from './ResourceLoadCache';
import { AdService } from './AdService';
import { ANALYTICS_PARAMS } from './AnalyticsKeys';
import { openConfirmDialog } from './ConfirmDialog';
import { GameAnalytics } from './GameAnalytics';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = asyncToGenerator;
const o = regeneratorRuntime;
const i = extendsHelper;
const r = _decorator;
const s = Color;
const l = Node;
const u = Label;
const d = UITransform;
const c = view;
const h = Vec3;
const p = UIOpacity;
const f = Tween;
const m = tween;
const g = Sprite;
const C = Button;
const v = Component;
const y = AudioManager;
const S = BattleItemTipsDataBuilder;
const T = BattleItemTipsView;
const B = getNodeChildCount;
const I = safeOff;
const R = COIN_CHANGED_EVENT;
const b = CoinService;
const N = GlobalEventBus;
const w = ShopItemService;
const A = UIPrefabPaths;
const P = isEditorPrefabEditing;
const O = applySpriteFrameAspectFit;
const k = ResourceLoadCache;
const E = AdService;
const F = ANALYTICS_PARAMS;
const x = openConfirmDialog;
const _ = GameAnalytics;
const L = DouyinThAnalytics;

var D;
var V = r.ccclass;
var H = F;
var G = {active:"textures/ui/common/btn_skill_Active/spriteFrame",passive:"textures/ui/common/btn_skill_Passive/spriteFrame"};
var z = {blue:new s(105,198,255,255),purple:new s(185,116,255,255),orange:new s(255,164,45,255),red:new s(255,78,78,255)};
var M = "KindLabel";
var K = "textures/ui/popups/btn02/spriteFrame";
var U = "AdIcon";
var W = "DailyEffectNote";
var q = new s(170,170,170,255);
var X = "NameLabel";

@ccclass('ShopPopupController')
export class ShopPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.offers=[],this.purchasedInCurrentRound=!1,this.hasExistingOfferRound=!1,this.purchasePending=!1,this.isDestroyed=!1,this.closeCallback=null,this.analyticsSource="shop_popup",this.hasTrackedOpen=!1,this.hasTrackedClose=!1,this.itemIconFrames=new Map,this.itemBgFrames=new Map,this.propagationBoundNodes=new WeakSet,this.itemTipsView=new T({
            getEffectRoot:function(){
                return t.getTipsRoot()
            },getDismissCaptureRoot:function(){
                return t.node
            },ensureTransform:function(e,n,o){
                return t.ensureTransform(e,n,o)
            },getNodeChildCount:function(e){
                return B(e)
            },tipsPrefabPath:A.popups.battleItemTips,dismissOnAnyTouch:!0,passDismissTouchThrough:!0,onDismiss:function(){

            }
        }),this.shopCoinLabel=null,this.coinChangeHandler=null,this.shopAdButtonFrame=null,this.loadingShopAdButtonFrame=!1,this.hasReportedRewardedPlacementVisible=!1
    }
    setup(e) {
        var t,n;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null,this.analyticsSource=null!=(n=null==e?void 0:e.source)?n:"shop_popup"
    }
    start() {
        P()||(this.bindPopupButtons(),this.loadOrCreateOfferRound(),this.trackShopOpen(),this.refreshGoods(),this.refreshSlots(),this.setupShopCoinDisplay(),this.ensureDailyEffectNote())
    }
    onDestroy() {
        this.isDestroyed=!0,this.trackShopClose(),this.itemTipsView.dispose(),this.coinChangeHandler&&(N.off(R,this.coinChangeHandler),this.coinChangeHandler=null)
    }
    bindPopupButtons() {
        var e,t;
        this.bindButton(this.node.getChildByName("ScreenDim"),this.onClose),this.bindButton(this.node.getChildByName("CloseButton"),this.onClose),null==(e=this.getContentRoot())||e.on(l.EventType.TOUCH_START,this.stopTouchPropagation,this),null==(t=this.getContentRoot())||t.on(l.EventType.TOUCH_END,this.stopTouchPropagation,this)
    }
    loadOrCreateOfferRound() {
        var e=w.getOfferRound();
        this.hasExistingOfferRound=!!e;
        var t=null!=e?e:w.getOrCreateOfferRound();
        this.offers=t.offers,this.purchasedInCurrentRound=t.purchased
    }
    refreshGoods() {
        for(var e=this,t=b.getCurrent(),n=!1,o=function(o){
            var i=e.getGoodsNode(o),a=e.offers[o]; if(!i||!a)return i&&(i.active=!1),1;
            if("rewarded_ad"===a.payType&&!isRewardedAdRewardsEnabled())return i.active=!1,1;
            i.active=!0;
            var r=S.fromBattleItemId(a.itemId);
            e.setGoodsNameLabel(i,r.title,r.quality);
            var s="active"===a.kind?"主动":"被动";
            e.setLabel(i,"DescLabel",r.subtitle),e.setGoodsKindLabel(i,s),e.ensureDarkTextOutline(i,"NameLabel"),e.ensureDarkTextOutline(i,"DescLabel"),e.ensureDarkTextOutline(i,M);
            var l="coin"===a.payType&&t<a.price;
            e.setButtonState(i,a,e.purchasedInCurrentRound,e.purchasePending,l),n=n||"rewarded_ad"===a.payType&&!e.purchasedInCurrentRound&&!e.purchasePending,e.applyIconBgForGoods(i,a.kind),e.bindButton(i.getChildByName("BuyButton"),(function(){
                return e.onBuyOffer(o)
            })),e.bindButton(i.getChildByName("InfoHitArea"),(function(){
                return e.showItemTips(a.itemId,i)
            })),e.loadIcon(a.itemId,(function(t){
                var n,o=null==(n=i.getChildByName("Icon"))?void 0:n.getComponent(g);
                null!=o&&o.isValid&&e.setIconFrame(o,t)
            }))
        },i=0;
        i<3;
        i+=1)o(i);
        this.reportRewardedPlacementVisibleIfNeeded(n)
    }
    refreshSlots() {
        var e=w.getEquipped();
        this.refreshSlotRow("active",e.active),this.refreshSlotRow("passive",e.passive)
    }
    refreshSlotRow(e,t) {
        for(var n=this,o="active"===e?w.maxActiveItems:w.maxPassiveItems,i=function(){
            var o,i=n.getSlot(e,a); if(!i)return 1;
            var r=null!=(o=t[a])?o:null;
            i.itemId=r;
            var s=n.ensureBagSlotNameLabel(i.node);
            i.iconBg&&(i.iconBg.active=!!r),i.icon&&(i.icon.node.active=!!r,i.icon.spriteFrame=null),s&&n.setBagSlotNameLabel(s,r),i.deleteButton&&(i.deleteButton.active=!!r,n.bindStopPropagation(i.deleteButton)),n.bindButton(i.node,(function(){
                return n.onSlotTap(i)
            })),n.bindButton(i.deleteButton,(function(){
                return n.onDeleteSlot(i)
            })),r&&n.loadIcon(r,(function(e){
                var t;
                null!=(t=i.icon)&&t.isValid&&i.itemId===r&&n.setIconFrame(i.icon,e)
            }))
        },a=0;
        a<o;
        a+=1)i()
    }
    ensureBagSlotNameLabel(e) {
        var t=e.getChildByName(X);
        if(!t){
            (t=new l(X)).layer=e.layer,e.addChild(t),this.ensureTransform(t,96,28),t.setPosition(0,-27,0);
            var n=t.addComponent(u);
            n.horizontalAlign=u.HorizontalAlign.CENTER,n.verticalAlign=u.VerticalAlign.CENTER,n.enableWrapText=!1,n.overflow=u.Overflow.SHRINK,this.ensureDarkTextOutline(e,X)
        }t.layer=e.layer,this.ensureTransform(t,96,28),t.setPosition(0,-27,t.position.z),t.setSiblingIndex(Math.max(0,B(e)-1));
        var o=t.getComponent(u);
        return o&&(o.fontSize=23,o.lineHeight=27,o.horizontalAlign=u.HorizontalAlign.CENTER,o.verticalAlign=u.VerticalAlign.CENTER,o.enableWrapText=!1,o.overflow=u.Overflow.SHRINK,o.enableOutline=!0,o.outlineColor=s.BLACK,o.outlineWidth=2),o
    }
    setBagSlotNameLabel(e,t) {
        var n;
        if(e.node.active=!!t,t){
            var o=S.fromBattleItemId(t);
            e.string=o.title,e.color=null!=(n=z[o.quality])?n:s.WHITE
        }else e.string=""
    }
    setupShopCoinDisplay() {
        var e,t=this,n=this.getContentRoot();
        if(n){
            var o=n.getChildByName("CoinRoot");
            this.layoutShopCoinDisplay(o);
            var i=null==o||null==(e=o.getChildByName("CoinLabel"))?void 0:e.getComponent(u);
            if(i){
                this.shopCoinLabel=i,i.string=""+b.getCurrent();
                this.coinChangeHandler=function(e){
                    var n,o;
                    null!=(n=t.shopCoinLabel)&&n.isValid&&(t.shopCoinLabel.string=""+e),null!=(o=t.node)&&o.isValid&&t.refreshGoods()
                },N.on(R,this.coinChangeHandler)
            }
        }
    }
    layoutShopCoinDisplay(e) {
        var t,n;
        if(null!=e&&e.isValid){
            var o=e.getComponent(d);
            if(o){
                var i=c.getVisibleSize(),a=this.node.getComponent(d),r=i.width||(null==a?void 0:a.width)||720,s=i.height||(null==a?void 0:a.height)||1280;
                if(!(r<=0||s<=0)){
                    var l=o.width*Math.abs(e.scale.x),u=o.height*Math.abs(e.scale.y),p=-r/2+34+l*o.anchorX,f=s/2-51-u*(1-o.anchorY),m=null!=(t=null==(n=e.parent)?void 0:n.position)?t:h.ZERO;
                    e.setPosition(p-m.x,f-m.y,e.position.z)
                }
            }
        }
    }
    ensureDailyEffectNote() {
        var e=this.node.getChildByName(W);
        if(!e){
            (e=new l(W)).layer=this.node.layer,this.node.addChild(e),this.ensureTransform(e,360,34);
            var t=e.addComponent(u);
            t.fontSize=24,t.lineHeight=30,t.horizontalAlign=u.HorizontalAlign.CENTER,t.verticalAlign=u.VerticalAlign.CENTER,t.overflow=u.Overflow.SHRINK,t.enableWrapText=!1
        }e.setPosition(new h(0,-472,0)),e.setSiblingIndex(Math.max(0,B(this.node)-1));
        var n=e.getComponent(u);
        n&&(n.string="(道具仅当日生效)",n.color=q)
    }
    onBuyOffer(_a0) {
        var e=n(o().mark((function e(t){
            var n,a,r,s;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(y.playClickSfx(),!this.purchasePending){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:if(n=this.offers[t]){
                        e.next=6;
                        break
                    }return e.abrupt("return");
                    case 6:if("rewarded_ad"===n.payType&&!isRewardedAdRewardsEnabled())return e.abrupt("return");if(L.trackVisitFunction("rewarded_ad"===n.payType?L.FUNCTIONS.SHOP_AD_ITEM:L.FUNCTIONS.SHOP_COIN_ITEM),_.trackShopItemClick(this.createShopOfferAnalyticsInput(n,t)),!this.purchasedInCurrentRound){
                        e.next=12;
                        break
                    }return this.showToast("已售完"),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!1,reason:"sold_out"
                    })),e.abrupt("return");
                    case 12:if(w.canEquip(n.kind)){
                        e.next=16;
                        break
                    }return this.showToast("active"===n.kind?"主动道具已满，请先删除":"被动道具已满，请先删除"),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!1,reason:"active"===n.kind?"active_full":"passive_full"
                    })),e.abrupt("return");
                    case 16:if("rewarded_ad"!==n.payType){
                        e.next=32;
                        break
                    }return this.purchasePending=!0,this.refreshGoods(),e.next=21,E.showRewardedVideo("shop_item",((a={

                    })[H.ITEM_ID]=n.itemId,a));
                    case 21:if(s=e.sent,!this.isDestroyed&&null!=(r=this.node)&&r.isValid){
                        e.next=24;
                        break
                    }return e.abrupt("return");
                    case 24:if(this.purchasePending=!1,s){
                        e.next=30;
                        break
                    }return E.wasLastRewardedVideoLoadFailure()||this.showToast("看完广告后领取"),this.refreshGoods(),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!1,reason:"ad_not_completed"
                    })),e.abrupt("return");
                    case 30:e.next=36;
                    break;
                    case 32:if(!(b.getCurrent()<n.price)){
                        e.next=36;
                        break
                    }return this.showToast("金币不足"),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!1,reason:"coin_not_enough"
                    })),e.abrupt("return");
                    case 36:if(this.claimOffer(n)){
                        e.next=40;
                        break
                    }return this.refreshGoods(),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!1,reason:"claim_failed"
                    })),e.abrupt("return");
                    case 40:"coin"===n.payType&&b.spend(n.price),this.purchasedInCurrentRound=!0,w.markOfferRoundPurchased(),y.playCoinsSfx(),this.refreshGoods(),this.refreshSlots(),"rewarded_ad"===n.payType&&E.reportRewardedVideoRewardGranted("shop_item"),_.trackShopPurchaseResult(i({

                    },this.createShopOfferAnalyticsInput(n,t),{
                        success:!0
                    }));
                    case 48:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    claimOffer(e) {
        return w.canEquip(e.kind)?!!w.equip(e.itemId,e.kind)||(this.showToast("道具已拥有"),!1):(this.showToast("active"===e.kind?"主动道具已满，请先删除":"被动道具已满，请先删除"),!1)
    }
    reportRewardedPlacementVisibleIfNeeded(e) {
        e?this.hasReportedRewardedPlacementVisible||(this.hasReportedRewardedPlacementVisible=!0,E.reportRewardedPlacementVisible("shop_item")):this.hasReportedRewardedPlacementVisible=!1
    }
    onSlotTap(e) {
        e.itemId&&(y.playClickSfx(),this.showItemTips(e.itemId,e.node))
    }
    onDeleteSlot(e) {
        var t=this;
        if(e.itemId){
            y.playClickSfx();
            var n=e.itemId,o=S.fromBattleItemId(n).title;
            this.itemTipsView.hide(),x(this.node,{
                message:"确定删除"+o+"？",confirmText:"确定",cancelText:"取消",onConfirm:function(){
                    w.remove(n),_.trackShopItemRemove(n,t.analyticsSource),t.refreshSlots()
                }
            })
        }
    }
    showItemTips(e,t) {
        var n=S.fromBattleItemId(e);
        this.itemTipsView.show(n,t.worldPosition)
    }
    showToast(e) {
        var t,n=this.node.getChildByName("Toast"),o=null==n||null==(t=n.getChildByName("ToastLabel"))?void 0:t.getComponent(u),i=null==n?void 0:n.getComponent(p);
        n&&o&&i?(o.string=e,n.active=!0,i.opacity=255,f.stopAllByTarget(i),m(i).delay(1.35).to(.18,{
            opacity:0
        }).call((function(){
            n.isValid&&(n.active=!1)
        })).start()):console.warn("[ShopPopupController] "+e)
    }
    onClose() {
        var e;
        y.playClickSfx(),this.trackShopClose(),null==(e=this.closeCallback)||e.call(this),this.closeCallback=null,this.node.removeFromParent(),this.node.destroy()
    }
    trackShopOpen() {
        this.hasTrackedOpen||(this.hasTrackedOpen=!0,_.trackShopOpen({
            source:this.analyticsSource,offers:this.offers,hasExistingRound:this.hasExistingOfferRound,purchasedInRound:this.purchasedInCurrentRound
        }))
    }
    trackShopClose() {
        !this.hasTrackedClose&&this.hasTrackedOpen&&(this.hasTrackedClose=!0,_.trackShopClose({
            source:this.analyticsSource,offers:this.offers,hasExistingRound:this.hasExistingOfferRound,purchasedInRound:this.purchasedInCurrentRound
        }))
    }
    createShopOfferAnalyticsInput(e,t) {
        return{
            source:this.analyticsSource,offers:this.offers,hasExistingRound:this.hasExistingOfferRound,purchasedInRound:this.purchasedInCurrentRound,offer:e,index:t
        }
    }
    getGoodsNode(e) {
        var t,n;
        return null!=(t=null==(n=this.getContentRoot())||null==(n=n.getChildByName("GoodsListRoot"))?void 0:n.getChildByName("GoodsItem_"+e))?t:null
    }
    getSlot(e,t) {
        var n,o,i,a,r,s,l="active"===e?"ActiveSlotsRoot":"PassiveSlotsRoot",u=null!=(n=null==(o=this.getContentRoot())||null==(o=o.getChildByName("BagGridRoot"))||null==(o=o.getChildByName(l))?void 0:o.getChildByName(("active"===e?"Active":"Passive")+"Slot_"+t))?n:null;
        return u?{
            node:u,iconBg:null!=(i=u.getChildByName("IconBg"))?i:null,icon:null!=(a=null==(r=u.getChildByName("Icon"))?void 0:r.getComponent(g))?a:null,deleteButton:null!=(s=u.getChildByName("DeleteButton"))?s:null,itemId:null
        }:null
    }
    setButtonState(e,t,n,o,i) {
        var a,r,s,l,u,d,c,h=e.getChildByName("BuyButton"),p=null==h?void 0:h.getComponent(C),f=null==h?void 0:h.getChildByName("PriceRoot"),m=null==h?void 0:h.getChildByName("SoldOutLabel"),v=null==h||null==(a=h.getChildByName("ButtonBg"))?void 0:a.getComponent(g),y=null!=(r=null==v||null==(s=v.node.getChildByName("NormalFrameRef"))||null==(s=s.getComponent(g))?void 0:s.spriteFrame)?r:null,S=null!=(l=null==v||null==(u=v.node.getChildByName("RewardedAdFrameRef"))||null==(u=u.getComponent(g))?void 0:u.spriteFrame)?l:null,T=null!=(d=null==v||null==(c=v.node.getChildByName("SoldOutFrameRef"))||null==(c=c.getComponent(g))?void 0:c.spriteFrame)?d:null,B=n||o||i;
        if(p&&(p.interactable=!n&&!o),f&&(f.active=!n,this.setPriceRoot(f,t)),m&&(m.active=n),v){
            var I,R=!B&&"rewarded_ad"===t.payType,b=R&&null!=(I=null!=S?S:this.shopAdButtonFrame)?I:y;
            v.spriteFrame=B?null!=T?T:v.spriteFrame:null!=b?b:v.spriteFrame,v.type=R&&this.isLargerThanShopAdButton(v.node)?g.Type.SLICED:g.Type.SIMPLE,B||"rewarded_ad"!==t.payType||S||this.shopAdButtonFrame||this.loadShopAdButtonFrame()
        }
    }
    isLargerThanShopAdButton(e) {
        var t=e.getComponent(d),n=null==t?void 0:t.contentSize;
        return!!n&&(n.width>148||n.height>87)
    }
    loadShopAdButtonFrame() {
        var e=this;
        this.loadingShopAdButtonFrame||(this.loadingShopAdButtonFrame=!0,k.loadSpriteFrame(K,(function(t,n){
            var o;
            e.loadingShopAdButtonFrame=!1,!t&&n?(e.shopAdButtonFrame=n,null!=(o=e.node)&&o.isValid&&e.refreshGoods()):console.warn("[ShopPopupController] Failed to load shop rewarded-ad button frame: "+K,t)
        })))
    }
    setPriceRoot(e,t) {
        var n,o="rewarded_ad"===t.payType,i=e.getChildByName("CoinIcon"),a=null==(n=e.getChildByName("PriceLabel"))?void 0:n.getComponent(u);
        i&&(i.active=!o),a&&(a.node.active=!o,a.enableWrapText=!1,a.overflow=u.Overflow.SHRINK,a.string=""+t.price);
        var r=this.ensureShopAdIcon(e);
        r.active=o,o&&this.loadShopAdIcon(r)
    }
    ensureShopAdIcon(e) {
        var t=e.getChildByName(U);
        t||((t=new l(U)).layer=e.layer,e.addChild(t),this.ensureTransform(t,52,41),t.setPosition(h.ZERO),t.addComponent(g).sizeMode=g.SizeMode.CUSTOM);
        return t
    }
    loadShopAdIcon(e) {
        var t,n=null!=(t=e.getComponent(g))?t:e.addComponent(g);
        n.spriteFrame||k.loadSpriteFrame("textures/ui/common/icon_ad/spriteFrame",(function(t,o){
            !t&&o&&e.isValid&&n.isValid&&(n.spriteFrame=o,n.sizeMode=g.SizeMode.CUSTOM)
        }))
    }
    setLabel(e,t,n) {
        var o,i=null==(o=e.getChildByName(t))?void 0:o.getComponent(u);
        i&&(i.string=n)
    }
    setGoodsNameLabel(e,t,n) {
        var o,i,a=null==(o=e.getChildByName("NameLabel"))?void 0:o.getComponent(u);
        a&&(a.string=t,a.color=null!=(i=z[n])?i:s.WHITE)
    }
    setGoodsKindLabel(e,t) {
        var n,o,i=e.getChildByName(M),a=e.getChildByName("IconBg");
        if(!i){
            (i=new l(M)).layer=e.layer,e.addChild(i),this.ensureTransform(i,92,28);
            var r=i.addComponent(u);
            r.fontSize=20,r.lineHeight=24,r.horizontalAlign=u.HorizontalAlign.CENTER,r.verticalAlign=u.VerticalAlign.CENTER,r.overflow=u.Overflow.SHRINK,r.color=s.WHITE
        }i.layer=e.layer,i.active=!0,i.setPosition(new h(null!=(n=null==a?void 0:a.position.x)?n:-232.856,(null!=(o=null==a?void 0:a.position.y)?o:2)+-48,i.position.z));
        var d=i.getComponent(u);
        d&&(d.string=t),i.setSiblingIndex(Math.max(0,B(e)-1))
    }
    ensureDarkTextOutline(e,t) {
        var n,o=null==(n=e.getChildByName(t))?void 0:n.getComponent(u);
        o&&(o.enableOutline=!0,o.outlineColor=s.BLACK,o.outlineWidth=2)
    }
    loadIcon(e,t) {
        var n=this,o=this.itemIconFrames.get(e);
        if(o)t(o);
        else{
            var i=S.fromBattleItemId(e);
            i.iconPath&&k.loadSpriteFrame(i.iconPath,(function(o,a){
                !o&&a?(n.itemIconFrames.set(e,a),t(a)):console.warn("[ShopPopupController] Failed to load item icon.",e,i.iconPath,o)
            }))
        }
    }
    setIconFrame(e,t) {
        var n,o=null==(n=e.node.getComponent(d))?void 0:n.contentSize;
        O(e,t,null==o?void 0:o.width,null==o?void 0:o.height)
    }
    applyIconBgForGoods(e,t) {
        var n,o=this,i=null==(n=e.getChildByName("IconBg"))?void 0:n.getComponent(g);
        if(null!=i&&i.isValid){
            var a=this.itemBgFrames.get(t);
            a?i.spriteFrame=a:k.loadSpriteFrame(G[t],(function(n,a){
                !n&&a&&e.isValid&&i.isValid&&(o.itemBgFrames.set(t,a),i.spriteFrame=a)
            }))
        }
    }
    getContentRoot() {
        return this.node.getChildByName("ContentRoot")
    }
    getTipsRoot() {
        var e;
        return null!=(e=this.node.getChildByName("TipsRoot"))?e:this.node
    }
    bindButton(e,t) {
        var n=null==e?void 0:e.getComponent(C);
        n&&(I(n.node,C.EventType.CLICK),n.node.on(C.EventType.CLICK,t,this))
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
    bindStopPropagation(e) {
        this.propagationBoundNodes.has(e)||(this.propagationBoundNodes.add(e),e.on(l.EventType.TOUCH_START,this.stopTouchPropagation,this),e.on(l.EventType.TOUCH_END,this.stopTouchPropagation,this))
    }
    ensureTransform(e,t,n) {
        var o=e.getComponent(d);
        return o||(o=e.addComponent(d)),o.setContentSize(t,n),o
    }
}

const a = ShopPopupController;
