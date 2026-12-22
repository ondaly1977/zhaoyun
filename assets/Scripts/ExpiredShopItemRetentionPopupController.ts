// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ExpiredShopItemRetentionPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Tween, Node, BlockInputEvents, UITransform, Sprite, Label, tween, Vec3, UIOpacity, Button, SpriteFrame, Rect, Size, view, Component } from 'cc';
import { GlobalFontManager } from './GlobalFontManager';
import { AudioManager } from './AudioManager';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { AdService } from './AdService';
import { ExpiredShopItemRetentionService } from './ExpiredShopItemRetentionService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getNodeChildren, safeOff } from './NodeChildren';
import { PopupMask } from './PopupMask';
import { applySpriteFrameFullCanvas, applySpriteFrameAspectFit } from './SpriteFrameFit';
const { ccclass, property } = _decorator;

const e = inheritsLoose;
const i = createForOfIteratorHelperLoose;
const n = asyncToGenerator;
const o = regeneratorRuntime;
const r = _decorator;
const s = Color;
const l = Tween;
const u = Node;
const c = BlockInputEvents;
const p = UITransform;
const d = Sprite;
const h = Label;
const m = tween;
const f = Vec3;
const v = UIOpacity;
const C = Button;
const S = SpriteFrame;
const g = Rect;
const y = Size;
const B = view;
const x = Component;
const w = GlobalFontManager;
const T = AudioManager;
const F = BattleItemTipsDataBuilder;
const b = AdService;
const I = ExpiredShopItemRetentionService;
const R = ResourceLoadCache;
const z = getNodeChildren;
const P = safeOff;
const A = PopupMask;
const E = applySpriteFrameFullCanvas;
const M = applySpriteFrameAspectFit;

var k;
var O = r.ccclass;
var _ = "ContentRoot";
var V = "ExpiredItemToast";
var L = "textures/ui/popups/btn01/spriteFrame";
var N = 720;
var H = 1280;
var D = 70;
var W = -218;
var U = new s(255,245,214,255);
var G = new s(233,246,128,255);
var q = new s(150,142,132,255);
var K = new s(0,0,0,255);

@ccclass('ExpiredShopItemRetentionPopupController')
export class ExpiredShopItemRetentionPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const e = this;
        this.options=null,this.mascotSprite=null,this.mascotFrames=[],this.coinButton=null,this.coinButtonLabel=null,this.coinButtonIcon=null,this.isBusy=!1,this.isClosed=!1,this.playBlinkOnce=function(){
            var t;
            null==(t=e.mascotSprite)||!t.isValid||e.mascotFrames.length<2||(e.mascotSprite.spriteFrame=e.mascotFrames[1],e.scheduleOnce((function(){
                var t;
                null!=(t=e.mascotSprite)&&t.isValid&&e.mascotFrames[0]&&(e.mascotSprite.spriteFrame=e.mascotFrames[0])
            }),.12))
        }
    }
    setup(t) {
        this.options=t,this.node.name="ExpiredShopItemRetentionPopup",this.ensureRootTransform(),this.rebuild(),this.refreshCoinButtonState(),w.applyToCurrentScene().catch((function(t){
            console.error("[ExpiredShopItemRetentionPopupController] Failed to apply custom font.",t)
        }))
    }
    onDestroy() {
        this.unscheduleAllCallbacks(),l.stopAllByTarget(this.node),this.stopTweensRecursive(this.node);
        for(var t,e=i(z(this.node)); !(t=e()).done;
        ){
            var n=t.value;
            P(n,u.EventType.TOUCH_START,this.stopTouchPropagation,this),P(n,u.EventType.TOUCH_END,this.stopTouchPropagation,this)
        }
    }
    rebuild() {
        for(var t,e=i(z(this.node)); !(t=e()).done;
        ){
            t.value.destroy()
        }var n=new u(_);
        n.layer=this.node.layer,n.addComponent(c),n.addComponent(p).setContentSize(N,800),n.setScale(this.getContentScale(),this.getContentScale(),1),this.node.addChild(n),n.on(u.EventType.TOUCH_START,this.stopTouchPropagation,this),n.on(u.EventType.TOUCH_END,this.stopTouchPropagation,this),this.createPanel(n),this.createTopDecor(n),this.createMessage(n),this.createItemArea(n),this.createButtons(n),this.createToastHost(n),A.ensure(this.node)
    }
    createPanel(t) {
        this.createSpriteNode(t,"ExpiredItemPanel",622,352,0,140,"textures/ui/popups/tixing_bg/spriteFrame").setSiblingIndex(0)
    }
    createTopDecor(t) {
        this.createSpriteNode(t,"ExpiredItemBox",92,84,-232,293,"textures/ui/popups/tixing_box/spriteFrame");
        var e=new u("ExpiredItemMascot");
        e.layer=t.layer,e.addComponent(p).setContentSize(148,228),e.setPosition(238,326,0),this.mascotSprite=e.addComponent(d),this.mascotSprite.sizeMode=d.SizeMode.CUSTOM,this.mascotSprite.trim=!1,t.addChild(e),this.loadMascotFrames()
    }
    createMessage(t) {
        var e=this.createLabel(t,"ExpiredItemMessage","小圣,您的道具已经到期,需要回收天庭",540,54,29,38);
        e.color=G,e.node.setPosition(0,176,1)
    }
    createItemArea(t) {
        var e,i=null==(e=this.options)?void 0:e.offer;
        if(i){
            var n=new u("ExpiredItemArea");
            n.layer=t.layer,n.addComponent(p).setContentSize(500,150),n.setPosition(0,66,1),t.addChild(n);
            var o=i.active.length>0,a=i.passive.length>0;
            if(o&&a){
                return this.createItemRow(n,i.active,"active",44),void this.createItemRow(n,i.passive,"passive",-44)
            }o&&this.createItemRow(n,i.active,"active",0),a&&this.createItemRow(n,i.passive,"passive",0)
        }
    }
    createItemRow(t,e,i,n) {
        var o=e.length;
        if(!(o<=0))for(var a=-(o*D+10*Math.max(0,o-1))/2+35,r=0; r<e.length;
        r+=1){
            var s=e[r],l=a+80*r,c=new u(("active"===i?"Active":"Passive")+"ExpiredItem_"+r);
            c.layer=t.layer,c.addComponent(p).setContentSize(D,D),c.setPosition(l,n,0),t.addChild(c),this.createSpriteNode(c,"IconBg",D,D,0,0,"active"===i?"textures/ui/common/btn_skill_Active/spriteFrame":"textures/ui/common/btn_skill_Passive/spriteFrame").setSiblingIndex(0);
            var h=new u("Icon");
            h.layer=c.layer,h.addComponent(p).setContentSize(55,55),h.setPosition(0,0,1);
            var m=h.addComponent(d);
            m.sizeMode=d.SizeMode.CUSTOM,c.addChild(h),this.loadItemIcon(s,m)
        }
    }
    createButtons(t) {
        var e,i,n,o,a=this;
        this.createTextButton(t,{
            name:"DismissButton",text:"放弃",x:-146,y:-145,width:276,height:98,bgPath:L,onClick:function(){
                return a.onDismiss()
            },fontSize:48,outlineWidth:5
        });
        var r=this.createTextButton(t,{
            name:"CoinRetainButton",text:""+(null!=(e=null==(i=this.options)?void 0:i.offer.price)?e:I.retainPrice),x:146,y:-145,width:276,height:98,bgPath:L,onClick:function(){
                return a.onRetainWithCoins()
            },fontSize:48,outlineWidth:5
        });
        this.coinButton=r,this.coinButtonLabel=null!=(n=null==(o=r.getChildByName("Label"))?void 0:o.getComponent(h))?n:null,this.coinButtonIcon=this.createSpriteNode(r,"CoinIcon",65,65,-70,2,"textures/ui/common/coin/spriteFrame");
        var s=this.createTextButton(t,{
            name:"AdRetainButton",text:"给我留下",x:0,y:-293,width:310,height:104,bgPath:"textures/ui/popups/btn_yellow/spriteFrame",onClick:function(){
                a.onRetainWithAd()
            },fontSize:41,labelOffsetX:29,outlineWidth:5
        });
        this.createSpriteNode(s,"AdIcon",58,58,-98,2,"textures/ui/common/icon_ad/spriteFrame");
        var l=this.createSpriteNode(t,"ValueBubble",102,61,80,W,"textures/ui/popups/tixing_paopao/spriteFrame");
        l.setPosition(80,W,20),l.setSiblingIndex(Math.max(0,z(t).length-1)),this.startValueBubbleBounce(l)
    }
    startValueBubbleBounce(t) {
        l.stopAllByTarget(t),t.setScale(1,1,1),m(t).repeatForever(m().to(.22,{
            position:new f(80,-208,20),scale:new f(1.14,1.14,1)
        },{
            easing:"quadOut"
        }).to(.12,{
            position:new f(80,-220,20),scale:new f(.96,.96,1)
        },{
            easing:"quadInOut"
        }).to(.16,{
            position:new f(80,W,20),scale:new f(1,1,1)
        },{
            easing:"backOut"
        }).delay(.85)).start()
    }
    createToastHost(t) {
        var e=new u(V);
        e.layer=t.layer,e.addComponent(p).setContentSize(520,44),e.setPosition(0,-370,20),e.active=!1;
        var i=e.addComponent(h);
        i.fontSize=24,i.lineHeight=32,i.horizontalAlign=h.HorizontalAlign.CENTER,i.verticalAlign=h.VerticalAlign.CENTER,i.color=U,i.enableOutline=!0,i.outlineColor=K,i.outlineWidth=3,w.applyToLabel(i),e.addComponent(v).opacity=0,t.addChild(e)
    }
    onRetainWithAd() {
        var t=n(o().mark((function t(){
            var e,i,n,a;
            return o().wrap((function(t){
                for(; ;
                )switch(t.prev=t.next){
                    case 0:if((n=null==(e=this.options)?void 0:e.offer)&&!this.isBusy&&!this.isClosed){
                        t.next=3;
                        break
                    }return t.abrupt("return");
                    case 3:if(T.playClickSfx(),null==(i=this.options)||!i.previewOnly){
                        t.next=7;
                        break
                    }return this.close("ad_retained"),t.abrupt("return");
                    case 7:return this.setBusy(!0),t.next=10,b.showRewardedVideo("expired_item_retention");
                    case 10:if(a=t.sent,this.node.isValid&&!this.isClosed){
                        t.next=13;
                        break
                    }return t.abrupt("return");
                    case 13:if(a){
                        t.next=17;
                        break
                    }return this.showToast("广告未完整观看"),this.setBusy(!1),t.abrupt("return");
                    case 17:I.retainForRewardedAd(n),b.reportRewardedVideoRewardGranted("expired_item_retention"),this.close("ad_retained");
                    case 20:case"end":return t.stop()
                }
            }),t,this)
        })));

        return t.apply(this,arguments)
    }
    onRetainWithCoins() {
        var t,e,i=null==(t=this.options)?void 0:t.offer;
        if(i&&!this.isBusy&&!this.isClosed){
            if(!I.canAfford(i))return this.refreshCoinButtonState(),void this.showToast("金币不足");
            if(T.playClickSfx(),null!=(e=this.options)&&e.previewOnly)this.close("coin_retained");
            else{
                if(!I.retainWithCoins(i))return this.refreshCoinButtonState(),void this.showToast("金币不足");
                this.close("coin_retained")
            }
        }
    }
    onDismiss() {
        var t,e,i=null==(t=this.options)?void 0:t.offer;
        !i||this.isBusy||this.isClosed||(T.playClickSfx(),null!=(e=this.options)&&e.previewOnly||I.markDismissed(i),this.close("dismissed"))
    }
    close(t) {
        var e,i;
        if(!this.isClosed){
            this.isClosed=!0;
            var n=null!=(e=null==(i=this.options)?void 0:i.onClose)?e:null;
            this.options=null,this.node.removeFromParent(),this.node.destroy(),null==n||n(t)
        }
    }
    refreshCoinButtonState() {
        var t,e,i,n,o,a,r,s,l,u=this,c=null==(t=this.options)?void 0:t.offer,p=null==(e=this.coinButton)?void 0:e.getComponent(C),h=!!c&&I.canAfford(c);
        p&&(p.interactable=h&&!this.isBusy);
        var m=null!=(i=null==(n=this.coinButton)?void 0:n.getComponent(v))?i:null==(o=this.coinButton)?void 0:o.addComponent(v);
        m&&(m.opacity=h?255:150),this.coinButtonLabel&&(this.coinButtonLabel.color=h?U:q);
        var f=null!=(a=null==(r=this.coinButtonIcon)?void 0:r.getComponent(v))?a:null==(s=this.coinButtonIcon)?void 0:s.addComponent(v);
        f&&(f.opacity=h?255:140);
        var S=null==(l=this.coinButton)?void 0:l.getComponent(d);
        S&&!h?this.loadSpriteFrame("textures/ui/popups/btn01_gray/spriteFrame",(function(t){
            S.isValid&&u.applyButtonSpriteFrame(S,t)
        })):S&&h&&this.loadSpriteFrame(L,(function(t){
            S.isValid&&u.applyButtonSpriteFrame(S,t)
        }))
    }
    setBusy(t) {
        this.isBusy=t;
        for(var e,n=i(z(this.node.getChildByName(_))); !(e=n()).done;
        ){
            var o=e.value.getComponent(C);
            o&&(o.interactable=!t)
        }this.refreshCoinButtonState()
    }
    showToast(t) {
        var e=this.node.getChildByPath("ContentRoot/"+V),i=null==e?void 0:e.getComponent(h),n=null==e?void 0:e.getComponent(v);
        e&&i&&n&&(l.stopAllByTarget(n),e.active=!0,i.string=t,n.opacity=255,m(n).delay(1.05).to(.22,{
            opacity:0
        }).call((function(){
            e.isValid&&(e.active=!1)
        })).start())
    }
    createTextButton(t,e) {
        var i,n,o,a=this,r=new u(e.name);
        r.layer=t.layer,r.addComponent(p).setContentSize(e.width,e.height),r.setPosition(e.x,e.y,10);
        var s=r.addComponent(d);
        s.sizeMode=d.SizeMode.CUSTOM;
        var l=r.addComponent(C);
        return l.transition=C.Transition.SCALE,l.zoomScale=.94,r.addComponent(v),r.on(C.EventType.CLICK,e.onClick,this),t.addChild(r),this.loadSpriteFrame(e.bgPath,(function(t){
            s.isValid&&a.applyButtonSpriteFrame(s,t)
        })),this.createLabel(r,"Label",e.text,e.width-28,e.height-10,null!=(i=e.fontSize)?i:40,e.fontSize?e.fontSize+8:50,null!=(n=e.outlineWidth)?n:4).node.setPosition(null!=(o=e.labelOffsetX)?o:0,2,1),r
    }
    applyButtonSpriteFrame(t,e) {
        t.spriteFrame=e,t.sizeMode=d.SizeMode.CUSTOM,t.type=d.Type.SLICED,t.trim=!1
    }
    createLabel(t,e,i,n,o,a,r,s) {
        void 0===s&&(s=3);
        var l=new u(e);
        l.layer=t.layer,l.addComponent(p).setContentSize(n,o);
        var c=l.addComponent(h);
        return c.string=i,c.fontSize=a,c.lineHeight=r,c.color=U,c.horizontalAlign=h.HorizontalAlign.CENTER,c.verticalAlign=h.VerticalAlign.CENTER,c.enableWrapText=!1,c.overflow=h.Overflow.SHRINK,c.enableOutline=!0,c.outlineColor=K,c.outlineWidth=s,w.applyToLabel(c),t.addChild(l),c
    }
    createSpriteNode(t,e,i,n,o,a,r) {
        var s=new u(e);
        s.layer=t.layer,s.addComponent(p).setContentSize(i,n),s.setPosition(o,a,1);
        var l=s.addComponent(d);
        return l.sizeMode=d.SizeMode.CUSTOM,t.addChild(s),this.loadSpriteFrame(r,(function(t){
            s.isValid&&l.isValid&&E(l,t)
        })),s
    }
    loadItemIcon(t,e) {
        var i=F.getBattleItemIconPath(t);
        i&&this.loadSpriteFrame(i,(function(t){
            e.isValid&&M(e,t,55,55)
        }))
    }
    loadMascotFrames() {
        var t=this;
        this.loadSpriteFrame("textures/ui/popups/tixing/spriteFrame",(function(e){
            var i;
            t.node.isValid&&null!=(i=t.mascotSprite)&&i.isValid&&(t.mascotFrames=t.createFullGridFrames(e,2,1),t.mascotFrames.length<=0?E(t.mascotSprite,e):(t.mascotSprite.spriteFrame=t.mascotFrames[0],t.mascotSprite.trim=!1,t.startBlinkAnimation()))
        }))
    }
    createFullGridFrames(t,e,i) {
        var n,o,a,r,s,l,u=[],c=null!=(n=null!=(o=null==(a=t.texture)?void 0:a.width)?o:t.originalSize.width)?n:t.rect.width,p=null!=(r=null!=(s=null==(l=t.texture)?void 0:l.height)?s:t.originalSize.height)?r:t.rect.height;
        if(c<=0||p<=0||e<=0||i<=0)return u;
        for(var d=c/e,h=p/i,m=0; m<i;
        m+=1)for(var f=0; f<e;
        f+=1){
            var v=new S;
            v.texture=t.texture,v.rect=new g(f*d,m*h,d,h),v.originalSize=new y(d,h),v.packable=!1,u.push(v)
        }return u
    }
    startBlinkAnimation() {
        !this.mascotSprite||this.mascotFrames.length<2||(this.unschedule(this.playBlinkOnce),this.schedule(this.playBlinkOnce,2.4))
    }
    loadSpriteFrame(t,e) {
        R.loadSpriteFrame(t,(function(i,n){
            !i&&n?e(n):console.warn("[ExpiredShopItemRetentionPopupController] Failed to load sprite frame: "+t,i)
        }))
    }
    ensureRootTransform() {
        var t,e=B.getVisibleSize();
        (null!=(t=this.node.getComponent(p))?t:this.node.addComponent(p)).setContentSize(e.width||N,e.height||H)
    }
    getContentScale() {
        var t=B.getVisibleSize(),e=(t.width||N)/N,i=(t.height||H)/H;
        return Math.min(1,e,i)
    }
    stopTouchPropagation(t) {
        t.propagationStopped=!0
    }
    stopTweensRecursive(t) {
        l.stopAllByTarget(t);
        var e=t.getComponent(v);
        e&&l.stopAllByTarget(e);
        for(var n,o=i(z(t)); !(n=o()).done;
        ){
            var a=n.value;
            this.stopTweensRecursive(a)
        }
    }
}

const a = ExpiredShopItemRetentionPopupController;
