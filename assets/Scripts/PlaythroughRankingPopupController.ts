// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlaythroughRankingPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Button, BlockInputEvents, UITransform, Sprite, Tween, tween, Vec3, Label, Mask, ScrollView, Graphics, view, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { GlobalFontManager } from './GlobalFontManager';
import { PlatformAccountService } from './PlatformAccountService';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff, getNodeChildren } from './NodeChildren';
import { applySpriteFrameFullCanvas, applySpriteFrameFullCanvasAspectFit } from './SpriteFrameFit';
import { PopupMask } from './PopupMask';
import { PlaythroughRankingService } from './PlaythroughRankingService';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const o = createForOfIteratorHelperLoose;
const a = _decorator;
const r = Color;
const i = Node;
const s = Button;
const l = BlockInputEvents;
const d = UITransform;
const h = Sprite;
const p = Tween;
const u = tween;
const c = Vec3;
const m = Label;
const w = Mask;
const g = ScrollView;
const f = Graphics;
const R = view;
const y = Component;
const v = AudioManager;
const C = GlobalFontManager;
const T = PlatformAccountService;
const b = ResourceLoadCache;
const S = safeOff;
const k = getNodeChildren;
const B = applySpriteFrameFullCanvas;
const P = applySpriteFrameFullCanvasAspectFit;
const F = PopupMask;
const V = PlaythroughRankingService;

var L;
var z = a.ccclass;
var N = "ContentRoot";
var I = "RankingRowsRoot";
var E = "CloseButton";
var A = "RankingBoardTabs";
var M = "textures/Playthrough/bg_ranking/spriteFrame";
var x = "textures/ui/popups/close/spriteFrame";
var O = 663;
var _ = 868;
var H = Math.round(166.4);
var K = [{name:"RankingImmortal_02",path:"textures/Immortal/Immortal02/spriteFrame",x:-142,scale:.96,delay:0},{name:"RankingImmortal_03",path:"textures/Immortal/Immortal03/spriteFrame",x:0,scale:.94,delay:.18},{name:"RankingImmortal_04",path:"textures/Immortal/Immortal04/spriteFrame",x:142,scale:.96,delay:.36}];
var G = 542;
var U = 632;
var D = -126;
var W = 85.12;
var q = new r(252,248,238,248);
var J = new r(36,34,33,255);
var j = new r(20,20,20,255);
var Q = new r(52,52,48,235);
var X = new r(255,244,206,255);
var Y = new r(255,250,224,255);
var Z = new r(238,219,198,255);
var $ = new r(43,31,23,255);
var ee = ["textures/battle/board/tile_blue/spriteFrame","textures/battle/board/tile_yellow/spriteFrame","textures/battle/board/tile_purple/spriteFrame"];
var te = [{boardType:"global",name:"GlobalRankingTabButton",label:"总榜",x:-162},{boardType:"province",name:"ProvinceRankingTabButton",label:"省榜",x:162}];

@ccclass('PlaythroughRankingPopupController')
export class PlaythroughRankingPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.options=null,this.backgroundFrame=null,this.closeButtonFrame=null,this.rowFrames=new Map,this.boardTabFrames=new Map,this.boardTabSprites=new Map,this.boardTabLabels=new Map,this.immortalFrames=new Map,this.immortalNodes=[],this.rowsRoot=null,this.topRowsScrollView=null,this.topRowsContent=null,this.topRowViews=[],this.selfRowView=null,this.renderedRowsKey="",this.currentBoardType="global",this.currentSnapshot=null,this.syncVersion=0,this.pendingBoardType=null,this.isAwaitingAuthorization=!1,this.resetTopRowsScroll=function(){
            var e;
            null!=(e=t.topRowsScrollView)&&e.isValid&&t.topRowsScrollView.scrollToTop(0)
        },this.onGlobalTabTap=function(){
            t.switchBoardType("global")
        },this.onProvinceTabTap=function(){
            t.switchBoardType("province")
        },this.onCloseTap=function(){
            var e;
            null==(e=t.options)||null==e.onClose||e.onClose(),t.node.isValid&&t.node.destroy()
        }
    }
    setup(e) {
        this.options=null!=e?e:null,this.node.name="PlaythroughRankingPopup",this.ensureRootTransform(),this.currentBoardType="global",this.pendingBoardType=null,this.isAwaitingAuthorization=!1,this.currentSnapshot=V.getSnapshot(this.currentBoardType),this.rebuild(),this.refreshRankingSnapshot(),C.applyToCurrentScene().catch((function(e){
            console.error("[PlaythroughRankingPopupController] Failed to apply custom font.",e)
        }))
    }
    onDestroy() {
        var e,t;
        this.syncVersion+=1,this.unschedule(this.resetTopRowsScroll),this.stopImmortalTweens(),this.clearRowViewReferences();
        var o=this.node.getChildByName(F.nodeName);
        S(o,i.EventType.TOUCH_END,this.onCloseTap,this),S(this.node.getChildByPath("ContentRoot/CloseButton"),null!=(e=null==(t=s.EventType)?void 0:t.CLICK)?e:"click",this.onCloseTap,this),this.unbindBoardTabs()
    }
    rebuild() {
        this.unschedule(this.resetTopRowsScroll),this.stopImmortalTweens(),this.unbindBoardTabs(),this.clearRowViewReferences(),this.boardTabSprites.clear(),this.boardTabLabels.clear();
        for(var e,t=o(k(this.node)); !(e=t()).done;
        ){
            var n=e.value;
            n.removeFromParent(),n.destroy()
        }var a=new i(N);
        a.layer=this.node.layer,a.addComponent(l),a.addComponent(d).setContentSize(O,_),a.setPosition(0,-42,0),this.node.addChild(a),this.createBackground(a),this.createImmortals(a),this.createRows(a),this.createBoardTabs(a),this.createCloseButton(a);
        var r=F.ensure(this.node);
        S(r,i.EventType.TOUCH_END,this.onCloseTap,this),r.on(i.EventType.TOUCH_END,this.onCloseTap,this)
    }
    createBackground(e) {
        var t=this,o=new i("RankingBackground");
        o.layer=e.layer,o.addComponent(d).setContentSize(O,_);
        var n=o.addComponent(h);
        n.sizeMode=h.SizeMode.CUSTOM,e.addChild(o),o.setSiblingIndex(0),this.backgroundFrame?B(n,this.backgroundFrame):b.loadSpriteFrame(M,(function(e,o){
            t.node.isValid&&n.isValid&&(!e&&o?(t.backgroundFrame=o,B(n,o)):console.warn("[PlaythroughRankingPopupController] Failed to load background: "+M,e))
        }))
    }
    createImmortals(e) {
        var t=this,o=new i("RankingImmortalRoot");
        o.layer=e.layer,o.addComponent(d).setContentSize(460,H+14),o.setPosition(0,505,0),e.addChild(o);
        for(var n=function(){
            var n=r[a],s=new i(n.name); s.layer=e.layer,s.addComponent(d).setContentSize(H,H),s.setPosition(n.x,0,0),s.setScale(n.scale,n.scale,1);
            var l=s.addComponent(h);
            l.sizeMode=h.SizeMode.CUSTOM,o.addChild(s),t.immortalNodes.push(s);
            var p=t.immortalFrames.get(n.path);
            p?P(l,p,H,H):b.loadSpriteFrame(n.path,(function(e,o){
                s.isValid&&l.isValid&&(!e&&o?(t.immortalFrames.set(n.path,o),P(l,o,H,H)):console.warn("[PlaythroughRankingPopupController] Failed to load immortal: "+n.path,e))
            })),t.startImmortalBreath(s,n.scale,n.delay)
        },a=0,r=K;
        a<r.length;
        a++)n()
    }
    startImmortalBreath(e,t,o) {
        var n=e.position.y;
        p.stopAllByTarget(e),u(e).delay(o).repeatForever(u().to(.82,{
            position:new c(e.position.x,n+7,e.position.z),scale:new c(1.045*t,1.045*t,1)
        },{
            easing:"sineInOut"
        }).to(.82,{
            position:new c(e.position.x,n,e.position.z),scale:new c(t,t,1)
        },{
            easing:"sineInOut"
        })).start()
    }
    stopImmortalTweens() {
        for(var e,t=o(this.immortalNodes); !(e=t()).done;
        ){
            var n=e.value;
            n.isValid&&p.stopAllByTarget(n)
        }this.immortalNodes.length=0
    }
    createRows(e) {
        var t;
        this.removeStaleRowsRoots(e);
        var o=new i(I);
        o.layer=e.layer,o.addComponent(d).setContentSize(G,_),e.addChild(o),this.rowsRoot=o,this.createTopRowsScrollView(o),this.renderRows(null!=(t=this.currentSnapshot)?t:V.getSnapshot(this.currentBoardType))
    }
    clearRowViewReferences() {
        this.rowsRoot=null,this.topRowsScrollView=null,this.topRowsContent=null,this.topRowViews.length=0,this.selfRowView=null,this.renderedRowsKey=""
    }
    removeStaleRowsRoots(e,t) {
        for(var n,a=o(k(e)); !(n=a()).done;
        ){
            var r=n.value;
            r.name===I&&r!==t&&(r.removeFromParent(),r.destroy())
        }
    }
    createCloseButton(e) {
        var t,o,n=this,a=new i(E);
        a.layer=e.layer,a.addComponent(d).setContentSize(91,98),a.setPosition(278,377,2);
        var r=a.addComponent(h);
        r.sizeMode=h.SizeMode.CUSTOM;
        var l=a.addComponent(s);
        l.transition=s.Transition.SCALE,l.zoomScale=.94,a.on(null!=(t=null==(o=s.EventType)?void 0:o.CLICK)?t:"click",this.onCloseTap,this),e.addChild(a),this.closeButtonFrame?B(r,this.closeButtonFrame):b.loadSpriteFrame(x,(function(e,t){
            n.node.isValid&&a.isValid&&r.isValid&&(!e&&t?(n.closeButtonFrame=t,B(r,t)):console.warn("[PlaythroughRankingPopupController] Failed to load close button: "+x,e))
        }))
    }
    refreshRows() {
        var e,t,o=this.node.getChildByName(N);
        if(null!=o&&o.isValid){
            if(null==(e=this.rowsRoot)||!e.isValid||this.rowsRoot.parent!==o)return this.removeStaleRowsRoots(o),this.clearRowViewReferences(),void this.createRows(o);
            this.removeStaleRowsRoots(o,this.rowsRoot),this.renderRows(null!=(t=this.currentSnapshot)?t:V.getSnapshot(this.currentBoardType))
        }
    }
    refreshRankingSnapshot() {
        var e=this,t=this.syncVersion+1,o=this.currentBoardType;
        this.syncVersion=t,V.getSyncedSnapshot(o).then((function(o){
            e.node.isValid&&t===e.syncVersion&&o.boardType===e.currentBoardType&&(e.currentSnapshot=o,e.refreshRows())
        })).catch((function(e){
            console.warn("[PlaythroughRankingPopupController] Failed to sync ranking.",e)
        }))
    }
    createBoardTabs(e) {
        var t=new i(A);
        t.layer=e.layer,t.addComponent(d).setContentSize(O,W),t.setPosition(0,-504,0),e.addChild(t);
        for(var o=0,n=te; o<n.length;
        o++){
            var a=n[o],r=new i(a.name);
            r.layer=e.layer,r.addComponent(d).setContentSize(240,W),r.setPosition(a.x,0,0);
            var l=r.addComponent(h);
            l.sizeMode=h.SizeMode.CUSTOM,l.type=h.Type.SLICED;
            var p=r.addComponent(s);
            p.transition=s.Transition.SCALE,p.zoomScale=.94,r.on(s.EventType.CLICK,"global"===a.boardType?this.onGlobalTabTap:this.onProvinceTabTap,this);
            var u=new i("Label");
            u.layer=e.layer,u.addComponent(d).setContentSize(212,73.12);
            var c=u.addComponent(m);
            c.string=a.label,c.fontSize=32,c.lineHeight=39,c.horizontalAlign=m.HorizontalAlign.CENTER,c.verticalAlign=m.VerticalAlign.CENTER,c.enableWrapText=!1,c.overflow=m.Overflow.SHRINK,c.enableOutline=!0,c.outlineColor=$,c.outlineWidth=3,C.applyToLabel(c),r.addChild(u),t.addChild(r),this.boardTabSprites.set(a.boardType,l),this.boardTabLabels.set(a.boardType,c)
        }this.refreshBoardTabs()
    }
    refreshBoardTabs() {
        for(var e=0,t=te; e<t.length;
        e++){
            var o=t[e],n=this.currentBoardType===o.boardType,a=this.boardTabLabels.get(o.boardType);
            null!=a&&a.isValid&&(a.color=n?Y:Z);
            var r=this.boardTabSprites.get(o.boardType);
            null!=r&&r.isValid&&this.refreshBoardTabFrame(o.boardType,r)
        }
    }
    refreshBoardTabFrame(e,t) {
        var o=this,n=this.getBoardTabFramePath(this.currentBoardType===e),a=this.boardTabFrames.get(n);
        a?t.spriteFrame=a:b.loadSpriteFrame(n,(function(a,r){
            !a&&r&&t.isValid?(o.boardTabFrames.set(n,r),o.getBoardTabFramePath(o.currentBoardType===e)===n&&(t.spriteFrame=r)):a&&console.warn("[PlaythroughRankingPopupController] Failed to load board tab frame: "+n,a)
        }))
    }
    getBoardTabFramePath(e) {
        return e?"textures/ui/popups/btn02/spriteFrame":"textures/ui/popups/btn01/spriteFrame"
    }
    unbindBoardTabs() {
        var e=this.node.getChildByPath("ContentRoot/RankingBoardTabs");
        S(null==e?void 0:e.getChildByName("GlobalRankingTabButton"),s.EventType.CLICK,this.onGlobalTabTap,this),S(null==e?void 0:e.getChildByName("ProvinceRankingTabButton"),s.EventType.CLICK,this.onProvinceTabTap,this)
    }
    switchBoardType(e) {
        this.currentBoardType!==e&&(V.isEditorWebPreviewEnabled()||T.getCachedRankingUserProfile()?this.applyBoardType(e):this.requestPlatformAuthorizationBeforeSwitch(e))
    }
    requestPlatformAuthorizationBeforeSwitch(e) {
        var t=this;
        if(this.pendingBoardType=e,!this.isAwaitingAuthorization){
            this.isAwaitingAuthorization=!0;
            T.requestRankingUserProfile().catch((function(){
                return T.createAnonymousProfile()
            })).then((function(){
                return function(){
                    if(t.node.isValid){
                        t.isAwaitingAuthorization=!1;
                        var e=t.pendingBoardType;
                        t.pendingBoardType=null,e&&e!==t.currentBoardType&&t.applyBoardType(e)
                    }
                }()
            }))
        }
    }
    applyBoardType(e) {
        v.playClickSfx(),this.currentBoardType=e,this.currentSnapshot=V.getSnapshot(e),this.refreshBoardTabs(),this.refreshRows(),this.refreshRankingSnapshot()
    }
    createTopRowsScrollView(e) {
        var t=new i("TopRankingScrollView");
        t.layer=e.layer,t.addComponent(d).setContentSize(G,U),t.setPosition(0,0,0),e.addChild(t),t.addComponent(w).type=w.Type.GRAPHICS_RECT;
        var o=t.addComponent(g);
        o.horizontal=!1,o.vertical=!0,o.inertia=!0,o.cancelInnerEvents=!0;
        var n=new i("TopRankingScrollContent");
        n.layer=e.layer;
        var a=n.addComponent(d);
        a.setContentSize(G,U),a.setAnchorPoint(.5,1),n.setPosition(0,316,0),t.addChild(n),o.content=n,this.topRowsScrollView=o,this.topRowsContent=n
    }
    getTopRowsContentHeight(e) {
        if(e<=0)return U;
        var t=97*e+8*Math.max(0,e-1);
        return Math.max(U,t+10)
    }
    renderRows(e) {
        var t=this.rowsRoot,o=this.topRowsContent;
        if(null!=t&&t.isValid&&null!=o&&o.isValid){
            var n=this.getRowsRenderKey(e);
            if(n!==this.renderedRowsKey){
                var a=e.topEntries,r=o.getComponent(d);
                null==r||r.setContentSize(G,this.getTopRowsContentHeight(a.length));
                for(var i=0; i<a.length;
                i+=1){
                    var s=a[i],l=this.topRowViews[i];
                    l&&l.node.isValid||(l=this.createRow(s,0,!1),o.addChild(l.node),this.topRowViews[i]=l);
                    var h=-53.5-105*i;
                    this.updateRow(l,s,h)
                }for(var p=a.length; p<this.topRowViews.length;
                p+=1){
                    var u=this.topRowViews[p];
                    null!=u&&u.node.isValid&&(u.node.active=!1)
                }this.selfRowView&&this.selfRowView.node.isValid?this.updateRow(this.selfRowView,e.selfEntry,-374):(this.selfRowView=this.createRow(e.selfEntry,-374,!0),t.addChild(this.selfRowView.node)),this.renderedRowsKey=n,this.scheduleTopRowsScrollReset()
            }
        }
    }
    getRowsRenderKey(e) {
        var t=function(e){
            return[e.rank,e.playerName,e.provinceName,e.titleName,e.cycle,e.trialOrder]
        };
        return JSON.stringify([e.boardType,e.topEntries.map(t),t(e.selfEntry)])
    }
    scheduleTopRowsScrollReset() {
        this.unschedule(this.resetTopRowsScroll),this.scheduleOnce(this.resetTopRowsScroll,0)
    }
    createRow(e,t,o) {
        var n=new i(o?"SelfRankingRow":"RankingRow_"+e.rank);
        n.layer=this.node.layer;
        var a=o?62:97;
        n.addComponent(d).setContentSize(G,a);
        var r,s=o?j:J,l=this.createLabel(n,"RankLabel","",-244,52,s,28),h=null;
        o?r=this.createLabel(n,"NameLabel","",D,167,s,27):(r=this.createLabel(n,"NameLabel","",D,167,s,25,20,30),h=this.createLabel(n,"ProvinceLabel","",D,167,s,22,-20,28));
        var p={
            node:n,isSelfRow:o,rankLabel:l,nameLabel:r,provinceLabel:h,titleLabel:this.createLabel(n,"TitleLabel","",38,126,s,27),progressLabel:this.createLabel(n,"ProgressLabel","",178,144,s,27),framePath:void 0,frameBackground:null,frameSprite:null,graphics:null
        };
        return this.updateRow(p,e,t),p
    }
    updateRow(e,t,o) {
        var n,a;
        e.node.name=e.isSelfRow?"SelfRankingRow":"RankingRow_"+(null!=(n=t.rank)?n:"Unranked"),e.node.setPosition(0,o,0),e.node.active=!0,e.rankLabel.string=null===t.rank?"未上榜":""+t.rank,e.nameLabel.string=e.isSelfRow?this.formatSelfDisplayName(t):this.getPlayerName(t),e.provinceLabel&&(e.provinceLabel.string=this.getProvinceName(t)),e.titleLabel.string=t.titleName,e.progressLabel.string=V.formatProgress(t),this.updateRowBackground(e,null!=(a=t.rank)?a:0)
    }
    getPlayerName(e) {
        return("string"==typeof e.playerName?e.playerName.trim():"")||"匿名玩家"
    }
    getProvinceName(e) {
        return("string"==typeof e.provinceName?e.provinceName.trim():"")||"广东"
    }
    formatSelfDisplayName(e) {
        var t=this.getPlayerName(e),o=this.getProvinceName(e);
        return t.endsWith("("+o+")")||t.endsWith("（"+o+"）")?t:t+"("+o+")"
    }
    updateRowBackground(e,t) {
        var o,n=this,a=this.getTopRowFramePath(t);
        if(e.framePath!==a){
            e.framePath=a;
            var r,i=e.isSelfRow?62:97;
            if(!a)return null!=(r=e.frameBackground)&&r.isValid&&(e.frameBackground.active=!1),void this.drawRow(this.ensureRowGraphics(e),e.isSelfRow?X:Q,e.isSelfRow,i);
            var s=this.ensureRowFrameBackground(e,i),l=s.background,d=s.sprite;
            l.active=!0,null!=(o=e.graphics)&&o.isValid&&e.graphics.clear();
            var h=this.rowFrames.get(a);
            h?d.spriteFrame=h:(d.spriteFrame=null,b.loadSpriteFrame(a,(function(t,o){
                if(e.node.isValid&&l.isValid&&d.isValid&&e.framePath===a){
                    if(t||!o)return console.warn("[PlaythroughRankingPopupController] Failed to load row frame: "+a,t),e.framePath=null,l.active=!1,void n.drawRow(n.ensureRowGraphics(e),e.isSelfRow?X:Q,e.isSelfRow,i);
                    n.rowFrames.set(a,o),d.spriteFrame=o
                }
            })))
        }
    }
    ensureRowFrameBackground(e,t) {
        var o,n;
        if(null!=(o=e.frameBackground)&&o.isValid&&null!=(n=e.frameSprite)&&n.isValid)return{
            background:e.frameBackground,sprite:e.frameSprite
        };
        var a=new i("RowFrameBackground");
        a.layer=e.node.layer,a.addComponent(d).setContentSize(G,t);
        var r=a.addComponent(h);
        return r.sizeMode=h.SizeMode.CUSTOM,r.type=h.Type.SLICED,e.node.addChild(a),a.setSiblingIndex(0),e.frameBackground=a,e.frameSprite=r,{
            background:a,sprite:r
        }
    }
    ensureRowGraphics(e) {
        var t,o;
        if(null!=(t=e.graphics)&&t.isValid)return e.graphics;
        var n=null!=(o=e.node.getComponent(f))?o:e.node.addComponent(f);
        return e.graphics=n,n
    }
    drawRow(e,t,o,n) {
        var a=-271,r=-n/2;
        e.clear(),e.fillColor=q,e.rect(a,r,G,n),e.fill(),e.lineWidth=o?5:4,e.strokeColor=Q,e.rect(a,r,G,n),e.stroke(),e.lineWidth=o?3:2,e.strokeColor=t,e.rect(a+5,r+5,532,n-10),e.stroke()
    }
    createLabel(e,t,o,n,a,r,s,l,h) {
        void 0===l&&(l=0),void 0===h&&(h=42);
        var p=new i(t);
        p.layer=e.layer,p.setPosition(new c(n,l,0)),p.addComponent(d).setContentSize(a,h);
        var u=p.addComponent(m);
        return u.string=o,u.fontSize=s,u.lineHeight=s+8,u.color=r,u.horizontalAlign=m.HorizontalAlign.CENTER,u.verticalAlign=m.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=m.Overflow.SHRINK,e.addChild(p),u
    }
    getTopRowFramePath(e) {
        var t;
        return null!=(t=ee[e-1])?t:null
    }
    ensureRootTransform() {
        var e,t=R.getVisibleSize();
        (null!=(e=this.node.getComponent(d))?e:this.node.addComponent(d)).setContentSize(Math.max(720,t.width||720),Math.max(1080,t.height||1080))
    }
}

const n = PlaythroughRankingPopupController;
