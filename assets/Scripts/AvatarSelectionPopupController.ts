// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AvatarSelectionPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, UIOpacity, Tween, Node, UITransform, BlockInputEvents, Mask, ScrollView, Sprite, Button, Label, SpriteFrame, Rect, Size, tween, Vec3, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { GlobalFontManager } from './GlobalFontManager';
import { BattleItemTipsView } from './BattleItemTipsView';
import { AdService } from './AdService';
import { AvatarService } from './AvatarService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getNodeChildren, safeOff } from './NodeChildren';
import { PopupMask } from './PopupMask';
import { applySpriteFrameFullCanvas, applySpriteFrameAspectFit } from './SpriteFrameFit';
import { TitlelessPopupPanel } from './TitlelessPopupPanel';
import { ToastService } from './ToastService';
import { UIPrefabPaths } from './UIPrefabPaths';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = extendsHelper;
const i = asyncToGenerator;
const o = regeneratorRuntime;
const a = _decorator;
const l = Color;
const s = UIOpacity;
const d = Tween;
const c = Node;
const u = UITransform;
const h = BlockInputEvents;
const p = Mask;
const C = ScrollView;
const v = Sprite;
const f = Button;
const S = Label;
const m = SpriteFrame;
const T = Rect;
const g = Size;
const y = tween;
const b = Vec3;
const k = Component;
const w = AudioManager;
const A = GlobalFontManager;
const P = BattleItemTipsView;
const z = AdService;
const E = AvatarService;
const B = ResourceLoadCache;
const x = getNodeChildren;
const F = safeOff;
const M = PopupMask;
const N = applySpriteFrameFullCanvas;
const V = applySpriteFrameAspectFit;
const R = TitlelessPopupPanel;
const L = ToastService;
const O = UIPrefabPaths;

var I;
var H = a.ccclass;
var U = "ContentRoot";
var G = "CloseButton";
var _ = "AvatarSkinTabBar";
var K = "AvatarTabButton";
var W = "SkinTabButton";
var D = "AvatarGridViewport";
var q = "AvatarGridRoot";
var Q = 140;
var j = 148;
var J = 596;
var Z = 666+28*(Math.ceil(4.5)-1);
var X = 699.6;
var Y = 1.1*(Z+40);
var $ = 118;
var ee = Y/2-36;
var te = 226;
var ne = -Y/2-42-18;
var ie = Y/2+66;
var oe = "头像已经更换";
var re = "皮肤已经更换";
var ae = "头像未解锁";
var le = "textures/ui/common/icon_ad/spriteFrame";
var se = new l(176,176,176,255);
var de = new l(255,239,190,255);
var ce = new l(97,244,103,255);
var ue = new l(32,20,16,255);
var he = new l(255,78,78,255);

@ccclass('AvatarSelectionPopupController')
export class AvatarSelectionPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.options=null,this.currentTab="avatar",this.refreshSerial=0,this.skinUnlockPending=!1,this.hasReportedSkinUnlockPlacementVisible=!1,this.itemTipsView=new P({
            getEffectRoot:function(){
                return t.node
            },ensureTransform:function(e,n,i){
                return t.ensureTransform(e,n,i)
            },getNodeChildCount:function(e){
                return x(null!=e?e:null).length
            },tipsPrefabPath:O.popups.battleItemTips,onDismiss:function(){

            },dismissOnAnyTouch:!0
        }),this.onClose=function(){
            var e;
            w.playClickSfx(),null==(e=t.options)||null==e.onClose||e.onClose(),t.node.destroy()
        }
    }
    setup(e) {
        this.options=null!=e?e:null,this.rebuildShell(),this.refreshGrid(),this.playEnter()
    }
    onDestroy() {
        this.unbindButtons(),this.itemTipsView.dispose();
        var e=this.node.getComponent(s);
        e&&d.stopAllByTarget(e)
    }
    rebuildShell() {
        var e;
        this.unbindButtons(),null==(e=this.node.getChildByName(U))||e.destroy();
        var t=new c(U);
        t.layer=this.node.layer,t.addComponent(u).setContentSize(X,Y),t.addComponent(h),t.setPosition(0,80,20),this.node.addChild(t),this.bindStopPropagation(t),R.create(t,{
            name:"AvatarSelectionPanel",width:X,height:Y,z:0
        }).setSiblingIndex(0);
        var n=new c(D);
        n.layer=t.layer,n.addComponent(u).setContentSize(J,Z),n.setPosition(0,0,2),n.addComponent(p).type=p.Type.GRAPHICS_RECT;
        var i=n.addComponent(C);
        i.horizontal=!1,i.vertical=!0,i.inertia=!0,i.cancelInnerEvents=!0,t.addChild(n),n.active=!0;
        var o=new c(q);
        o.layer=t.layer;
        var r=o.addComponent(u);
        r.setContentSize(J,Z),r.setAnchorPoint(.5,1),o.setPosition(0,Z/2,0),n.addChild(o),i.content=o,this.createTabBar(t),this.createCloseButton(t),this.createTitle(t),this.setLayerRecursive(t,this.node.layer),M.ensure(this.node),this.bindButtons()
    }
    createTabBar(e) {
        var t=new c(_);
        t.layer=e.layer,t.addComponent(u).setContentSize(478,84),t.setPosition(0,ne,5),e.addChild(t);
        this.createTabButton(t,K,"头像",-126,"avatar"),this.createTabButton(t,W,"皮肤",126,"skin"),this.refreshTabButtons()
    }
    createTabButton(e,t,n,i,o) {
        var r=this,a=new c(t);
        a.layer=e.layer,a.addComponent(u).setContentSize(te,84),a.setPosition(i,0,0),a.addComponent(v).sizeMode=v.SizeMode.CUSTOM;
        var l=a.addComponent(f);
        l.transition=f.Transition.SCALE,l.zoomScale=.96,a.on(f.EventType.CLICK,(function(){
            return r.switchTab(o)
        }),this),e.addChild(a);
        var s=new c("Label");
        s.layer=e.layer,s.addComponent(u).setContentSize(206,76),s.setPosition(0,2,1);
        var d=s.addComponent(S);
        d.string=n,d.fontSize=38,d.lineHeight=48,d.horizontalAlign=S.HorizontalAlign.CENTER,d.verticalAlign=S.VerticalAlign.CENTER,d.enableWrapText=!1,d.overflow=S.Overflow.SHRINK,d.isBold=!0,d.color=this.currentTab===o?de:se,d.enableOutline=!0,d.outlineColor=ue,d.outlineWidth=3,A.applyToLabel(d),a.addChild(s)
    }
    refreshTabButtons() {
        this.refreshTabButton(K,"avatar"),this.refreshTabButton(W,"skin")
    }
    refreshTabButton(e,t) {
        var n,i,o=this,r=null==(n=this.findContentChild(_))?void 0:n.getChildByName(e);
        if(null!=r&&r.isValid){
            var a=this.currentTab===t,l=r.getComponent(v);
            l&&B.loadSpriteFrame(a?"textures/ui/popups/btn02/spriteFrame":"textures/ui/popups/btn01/spriteFrame",(function(e,n){
                !e&&n&&r.isValid&&l.isValid&&o.currentTab===t===a&&(l.spriteFrame=n,l.type=v.Type.SLICED,l.sizeMode=v.SizeMode.CUSTOM,l.trim=!1)
            }));
            var s=null==(i=r.getChildByName("Label"))?void 0:i.getComponent(S);
            s&&(s.color=a?de:se)
        }
    }
    createTitle(e) {
        var t=new c("AvatarSelectionTitle");
        t.layer=e.layer,t.addComponent(u).setContentSize(360,86),t.setPosition(0,ie,4);
        var n=t.addComponent(S);
        n.string="选择头像",n.fontSize=48,n.lineHeight=62,n.horizontalAlign=S.HorizontalAlign.CENTER,n.verticalAlign=S.VerticalAlign.CENTER,n.enableWrapText=!1,n.overflow=S.Overflow.SHRINK,n.isBold=!0,n.color=new l(255,239,190,255),n.enableOutline=!0,n.outlineColor=ue,n.outlineWidth=4,A.applyToLabel(n),e.addChild(t)
    }
    createCloseButton(e) {
        var t=new c(G);
        t.layer=e.layer,t.addComponent(u).setContentSize(91,98),t.setPosition(313.8,ee,6);
        var n=t.addComponent(f);
        n.transition=f.Transition.SCALE,n.zoomScale=1.08;
        var i=t.addComponent(v);
        i.sizeMode=v.SizeMode.CUSTOM,e.addChild(t),B.loadSpriteFrame("textures/ui/popups/close/spriteFrame",(function(e,n){
            !e&&n&&t.isValid&&i.isValid&&N(i,n)
        }))
    }
    refreshGrid() {
        var e=i(o().mark((function e(){
            var t,n,i,r,a=this;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t=++this.refreshSerial,"skin"!==this.currentTab){
                        e.next=4;
                        break
                    }return this.refreshSkinGrid(),e.abrupt("return");
                    case 4:return e.next=6,E.getProgressList();
                    case 6:if(n=e.sent,t===this.refreshSerial&&this.node.isValid){
                        e.next=9;
                        break
                    }return e.abrupt("return");
                    case 9:if(null!=(i=this.findGridContent())&&i.isValid){
                        e.next=12;
                        break
                    }return e.abrupt("return");
                    case 12:x(i).forEach((function(e){
                        e.removeFromParent(),e.destroy()
                    })),null==(r=i.getComponent(u))||r.setContentSize(J,this.getGridContentHeight(n.length)),n.forEach((function(e,t){
                        var n=t%4,o=Math.floor(t/4),r=a.createAvatarCell(e);
                        r.setPosition(144*n-216,-94-176*o,0),i.addChild(r),a.setLayerRecursive(r,i.layer)
                    }));
                    case 16:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    refreshSkinGrid() {
        var e=this,t=this.findGridContent();
        if(null!=t&&t.isValid){
            x(t).forEach((function(e){
                e.removeFromParent(),e.destroy()
            }));
            var n=E.getSkinProgressList();
            isRewardedAdRewardsEnabled()&&n.some((function(e){
                return!e.unlocked
            }))?this.hasReportedSkinUnlockPlacementVisible||(this.hasReportedSkinUnlockPlacementVisible=!0,z.reportRewardedPlacementVisible("skin_unlock")):this.hasReportedSkinUnlockPlacementVisible=!1;
            var i=t.getComponent(u);
            null==i||i.setContentSize(J,this.getGridContentHeight(n.length)),n.forEach((function(n,i){
                var o=i%4,r=Math.floor(i/4),a=e.createSkinCell(n);
                a.setPosition(144*o-216,-94-176*r,0),t.addChild(a),e.setLayerRecursive(a,t.layer)
            }))
        }
    }
    getGridContentHeight(e) {
        var t=Math.max(1,Math.ceil(e/4)),n=t*j+28*Math.max(0,t-1);
        return Math.max(Z,20+n+12)
    }
    createAvatarCell(e) {
        var t=this,n=new c("AvatarCell_"+e.id);
        n.layer=this.node.layer,n.addComponent(u).setContentSize(Q,j);
        var i=n.addComponent(f);
        return i.transition=f.Transition.SCALE,i.zoomScale=e.unlocked?1.06:1.02,n.on(f.EventType.CLICK,(function(){
            return t.onAvatarTap(e,n)
        }),this),this.createSlotBackground(n,e),this.createAvatarIcon(n,e),this.createSelectedFrame(n,e),this.createProgressLabel(n,e),this.createNameLabel(n,e),n
    }
    createSkinCell(e) {
        var t=this,n=new c("SkinCell_"+e.id);
        n.layer=this.node.layer,n.addComponent(u).setContentSize(Q,j);
        var i=n.addComponent(f);
        return i.transition=f.Transition.SCALE,i.zoomScale=e.unlocked?1.06:1.02,n.on(f.EventType.CLICK,(function(){
            return t.onSkinTap(e)
        }),this),this.createSlotBackground(n,e),this.createSkinPreview(n,e),this.createSelectedFrame(n,e),this.createSkinStatusLabel(n,e),this.createSkinNameLabel(n,e),n
    }
    createSlotBackground(e,t) {
        var n=new c("SlotBackground");
        n.layer=e.layer,n.addComponent(u).setContentSize(128,128),n.setPosition(0,20,0);
        var i=n.addComponent(v);
        i.sizeMode=v.SizeMode.CUSTOM,e.addChild(n),B.loadSpriteFrame(t.unlocked?"textures/ui/popups/wheel_slot2/spriteFrame":"textures/ui/popups/wheel_slot3/spriteFrame",(function(e,t){
            !e&&t&&n.isValid&&i.isValid&&N(i,t)
        }))
    }
    createAvatarIcon(e,t) {
        var n=new c("AvatarIcon");
        n.layer=e.layer,n.addComponent(u).setContentSize(98,98),n.setPosition(0,20,1);
        var i=n.addComponent(v);
        i.sizeMode=v.SizeMode.CUSTOM,i.grayscale=!t.unlocked,e.addChild(n),B.loadSpriteFrame(t.iconPath,(function(e,o){
            !e&&o&&n.isValid&&i.isValid&&(i.grayscale=!t.unlocked,V(i,o,98,98))
        }))
    }
    createSkinPreview(e,t) {
        var n=this,i=new c("SkinPreview");
        i.layer=e.layer,i.addComponent(u).setContentSize($,$),i.setPosition(0,32,1);
        var o=i.addComponent(v);
        o.sizeMode=v.SizeMode.CUSTOM,o.grayscale=!t.unlocked,e.addChild(i),B.loadSpriteFrame(t.runSheetPath,(function(e,r){
            if(!e&&r&&i.isValid&&o.isValid){
                var a=n.createFirstFullGridFrame(r,6,1);
                o.grayscale=!t.unlocked,V(o,a,$,$)
            }
        }))
    }
    createFirstFullGridFrame(e,t,n) {
        var i,o,r=(null==(i=e.texture)?void 0:i.width)||e.originalSize.width||e.rect.width,a=(null==(o=e.texture)?void 0:o.height)||e.originalSize.height||e.rect.height,l=r/Math.max(1,t),s=a/Math.max(1,n),d=new m;
        return d.texture=e.texture,d.rect=new T(0,0,l,s),d.originalSize=new g(l,s),d.packable=!1,d
    }
    createSelectedFrame(e,t) {
        var n=new c("SelectedFrame");
        n.layer=e.layer,n.active=t.selected,n.addComponent(u).setContentSize(143,143),n.setPosition(0,20,3);
        var i=n.addComponent(v);
        i.sizeMode=v.SizeMode.CUSTOM,e.addChild(n),B.loadSpriteFrame("textures/ui/common/line_03/spriteFrame",(function(e,t){
            !e&&t&&n.isValid&&i.isValid&&N(i,t)
        }))
    }
    createProgressLabel(e,t) {
        var n=new c("ProgressLabel");
        n.layer=e.layer,n.addComponent(u).setContentSize(140,30),n.setPosition(0,-27,4);
        var i=n.addComponent(S);
        i.string=this.getProgressText(t),i.fontSize=22,i.lineHeight=27,i.horizontalAlign=S.HorizontalAlign.CENTER,i.verticalAlign=S.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=S.Overflow.SHRINK,i.isBold=!0,i.color=t.selected?ce:t.unlocked?de:se,i.enableOutline=!0,i.outlineColor=ue,i.outlineWidth=2,A.applyToLabel(i),e.addChild(n)
    }
    createNameLabel(e,t) {
        var n=new c("AvatarNameLabel");
        n.layer=e.layer,n.addComponent(u).setContentSize(140,42),n.setPosition(0,-59,4);
        var i=n.addComponent(S);
        i.string=t.name,i.fontSize=31,i.lineHeight=39,i.horizontalAlign=S.HorizontalAlign.CENTER,i.verticalAlign=S.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=S.Overflow.SHRINK,i.isBold=!0,i.color=t.selected?ce:t.unlocked?de:se,i.enableOutline=!0,i.outlineColor=ue,i.outlineWidth=2,A.applyToLabel(i),e.addChild(n)
    }
    createSkinStatusLabel(e,t) {
        if(t.unlocked||t.selected){
            var n=new c("SkinStatusLabel");
            n.layer=e.layer,n.addComponent(u).setContentSize(140,30),n.setPosition(0,-27,4);
            var i=n.addComponent(S);
            i.string=t.selected?"使用中":"已解锁",i.fontSize=22,i.lineHeight=27,i.horizontalAlign=S.HorizontalAlign.CENTER,i.verticalAlign=S.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=S.Overflow.SHRINK,i.isBold=!0,i.color=t.selected?ce:t.unlocked?de:se,i.enableOutline=!0,i.outlineColor=ue,i.outlineWidth=2,A.applyToLabel(i),e.addChild(n)
        }else this.createSkinAdIcon(e)
    }
    createSkinAdIcon(e) {
        var t=new c("SkinAdIcon");
        t.layer=e.layer,t.addComponent(u).setContentSize(30,30),t.setPosition(0,-27,4);
        var n=t.addComponent(v);
        n.sizeMode=v.SizeMode.CUSTOM,e.addChild(t),B.loadSpriteFrame(le,(function(e,i){
            !e&&i&&t.isValid&&n.isValid?V(n,i,30,30):e&&console.warn("[AvatarSelectionPopupController] Failed to load skin ad icon: "+le,e)
        }))
    }
    createSkinNameLabel(e,t) {
        var n=new c("SkinNameLabel");
        n.layer=e.layer,n.addComponent(u).setContentSize(140,42),n.setPosition(0,-59,4);
        var i=n.addComponent(S);
        i.string=t.name,i.fontSize=31,i.lineHeight=39,i.horizontalAlign=S.HorizontalAlign.CENTER,i.verticalAlign=S.VerticalAlign.CENTER,i.enableWrapText=!1,i.overflow=S.Overflow.SHRINK,i.isBold=!0,i.color=t.selected?ce:t.unlocked?de:se,i.enableOutline=!0,i.outlineColor=ue,i.outlineWidth=2,A.applyToLabel(i),e.addChild(n)
    }
    getProgressText(e) {
        return e.selected?"使用中":e.unlocked?"已解锁":void 0!==e.unlockTrialOrder?e.unlockTrialOrder+"关解锁":e.currentFragments+"/"+e.requiredFragments
    }
    onAvatarTap(e,t) {
        w.playClickSfx();
        var n=this.selectUnlockedAvatarForTap(e);
        e.unlocked?!e.selected&&n.selected&&L.show(oe,{
            y:0
        }):L.show(ae,{
            y:0,color:he
        }),this.itemTipsView.show(this.buildAvatarTipsData(n),t.worldPosition)
    }
    selectUnlockedAvatarForTap(e) {
        var t;
        return!e.unlocked||e.selected?e:E.selectAvatar(e.id)?(null==(t=this.options)||null==t.onSelected||t.onSelected(e.id),this.refreshGrid(),n({

        },e,{
            selected:!0
        })):e
    }
    onSkinTap(_a0) {
        var e=i(o().mark((function e(t){
            var n,i,r,a,l;
            return o().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(w.playClickSfx(),!this.skinUnlockPending){
                        e.next=3;
                        break
                    }return e.abrupt("return");
                    case 3:if(t.unlocked||!isRewardedAdRewardsEnabled()){
                        e.next=24;
                        break
                    }return this.skinUnlockPending=!0,this.refreshGrid(),e.prev=6,e.next=9,z.showRewardedVideo("skin_unlock",{
                        skinId:t.id
                    });
                    case 9:if(a=e.sent,null!=(i=this.node)&&i.isValid){
                        e.next=12;
                        break
                    }return e.abrupt("return");
                    case 12:if(a){
                        e.next=15;
                        break
                    }return z.wasLastRewardedVideoLoadFailure()||L.show("完整观看广告后即可解锁皮肤",{
                        y:0
                    }),e.abrupt("return");
                    case 15:if(E.unlockSkin(t.id)){
                        e.next=17;
                        break
                    }return e.abrupt("return");
                    case 17:z.reportRewardedVideoRewardGranted("skin_unlock"),null==(r=this.options)||null==r.onSelected||r.onSelected(t.id),L.show(re,{
                        y:0
                    });
                    case 20:return e.prev=20,null!=(l=this.node)&&l.isValid&&(this.skinUnlockPending=!1,this.refreshGrid()),e.finish(20);
                    case 23:return e.abrupt("return");
                    case 24:if(E.selectSkin(t.id)){
                        e.next=26;
                        break
                    }return e.abrupt("return");
                    case 26:null==(n=this.options)||null==n.onSelected||n.onSelected(t.id),L.show(t.selected?"当前正在使用":re,{
                        y:0
                    }),this.refreshGrid();
                    case 29:case"end":return e.stop()
                }
            }),e,this,[[6,,20,23]])
        })));

        return e.apply(this,arguments)
    }
    buildAvatarTipsData(e) {
        var t=Math.max(0,Math.floor(e.requiredFragments)),n=Math.max(0,Math.floor(e.currentFragments)),i=e.selected?"使用中":e.unlocked?"已解锁":"未解锁",o=void 0!==e.unlockTrialOrder?e.unlockTrialOrder+"关"+(e.unlocked?"已解锁":"解锁"):t>0?n+"/"+t:"默认解锁";
        return{
            title:e.name,subtitle:e.subtitle,iconPath:e.iconPath,quality:this.getAvatarTipsQuality(e),stats:[{
                label:"状态",value:i,tone:e.unlocked?"green":"muted"
            },{
                label:void 0!==e.unlockTrialOrder?"解锁":"碎片",value:o,tone:e.unlocked?"green":"yellow"
            },{
                label:"难度",value:this.getAvatarDifficultyText(e),tone:this.getAvatarTipsQuality(e)
            }],experience:t>0?{
                current:Math.min(n,t),max:t,label:"解锁进度 "+Math.min(n,t)+" / "+t
            }:void 0,description:e.description,descriptionTone:"muted",actions:[this.createAvatarTipsAction(e)]
        }
    }
    createAvatarTipsAction(e) {
        var t=this,n=e.selected,i=e.unlocked;
        return{
            id:"select_avatar",label:n?"使用中":i?"使用":"未解锁",enabled:i&&!n,onTrigger:function(){
                var n;
                e.unlocked?E.selectAvatar(e.id)&&(null==(n=t.options)||null==n.onSelected||n.onSelected(e.id),L.show(oe,{
                    y:0
                }),t.itemTipsView.hide(),t.refreshGrid()):L.show(ae,{
                    y:0,color:he
                })
            }
        }
    }
    getAvatarTipsQuality(e) {
        return e.order>=19?"red":e.order>=13?"orange":e.order>=7?"purple":"blue"
    }
    getAvatarDifficultyText(e) {
        return void 0!==e.unlockTrialOrder?"关卡":e.requiredFragments<=0?"默认":e.order>=19?"传说":e.order>=13?"稀有":e.order>=7?"精英":"普通"
    }
    bindButtons() {
        var e,t=this.node.getChildByName(M.nodeName);
        null==t||t.on(c.EventType.TOUCH_END,this.onClose,this),null==(e=this.findContentChild(G))||e.on(f.EventType.CLICK,this.onClose,this)
    }
    unbindButtons() {
        var e=this.node.getChildByName(M.nodeName);
        F(e,c.EventType.TOUCH_END,this.onClose,this),F(this.findContentChild(G),f.EventType.CLICK,this.onClose,this)
    }
    switchTab(e) {
        this.currentTab!==e&&(w.playClickSfx(),this.currentTab=e,this.refreshTabContentVisibility(),this.refreshTabButtons(),this.refreshGrid())
    }
    refreshTabContentVisibility() {
        var e=this.node.getChildByName(U),t=null==e?void 0:e.getChildByName(D);
        null!=t&&t.isValid&&(t.active=!0)
    }
    playEnter() {
        var e,t=this.node.getChildByName(U);
        if(null!=t&&t.isValid){
            t.setScale(.94,.94,1);
            var n=null!=(e=t.getComponent(s))?e:t.addComponent(s);
            n.opacity=0,d.stopAllByTarget(t),d.stopAllByTarget(n),y(t).to(.12,{
                scale:new b(1,1,1)
            },{
                easing:"backOut"
            }).start(),y(n).to(.12,{
                opacity:255
            }).start()
        }
    }
    findContentChild(e) {
        var t,n;
        return null!=(t=null==(n=this.node.getChildByName(U))?void 0:n.getChildByName(e))?t:null
    }
    findGridContent() {
        var e,t;
        return null!=(e=null==(t=this.node.getChildByName(U))||null==(t=t.getChildByName(D))?void 0:t.getChildByName(q))?e:null
    }
    ensureTransform(e,t,n) {
        var i,o=null!=(i=e.getComponent(u))?i:e.addComponent(u);
        return o.setContentSize(t,n),o
    }
    bindStopPropagation(e) {
        F(e,c.EventType.TOUCH_START,this.stopTouchPropagation,this),F(e,c.EventType.TOUCH_END,this.stopTouchPropagation,this),e.on(c.EventType.TOUCH_START,this.stopTouchPropagation,this),e.on(c.EventType.TOUCH_END,this.stopTouchPropagation,this)
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
    setLayerRecursive(e,t) {
        var n=this;
        e.layer=t,x(e).forEach((function(e){
            return n.setLayerRecursive(e,t)
        }))
    }
}

const r = AvatarSelectionPopupController;
