// @ts-nocheck
// 逆向生成自 chunks:///_virtual/SettingsPopupController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, Sprite, SpriteFrame, Label, UITransform, Vec3, Button, UIOpacity, Tween, tween, Mask, Layout, ScrollView, sys, Graphics, view, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupMask } from './PopupMask';
import { safeOff, getNodeChildCount } from './NodeChildren';
import { GameSettingsService } from './GameSettingsService';
const { ccclass, property } = _decorator;

const o = inheritsLoose;
const l = initializerDefineProperty;
const i = assertThisInitialized;
const n = createForOfIteratorHelperLoose;
const r = extendsHelper;
const a = cclegacy;
const s = _decorator;
const c = Color;
const u = Node;
const d = Sprite;
const h = SpriteFrame;
const p = Label;
const v = UITransform;
const f = Vec3;
const b = Button;
const C = UIOpacity;
const y = Tween;
const m = tween;
const S = Mask;
const g = Layout;
const L = ScrollView;
const w = sys;
const T = Graphics;
const O = view;
const A = Component;
const R = AudioManager;
const D = isEditorPrefabEditing;
const x = PopupMask;
const V = safeOff;
const E = getNodeChildCount;
const I = GameSettingsService;

var B;
var N;
var U;
var z;
var M;
var P;
var k;
var W;
var H;
var K;
var _;
var F;
var G;
var j;
var q;
var Y;
var J;
var Z;
var $;
var Q = s.ccclass;
var X = s.property;
var ee = "WebCycleSelectorRoot";
var te = "WebCycleDropdownList";
var oe = "WebLevelSelectorRoot";
var le = "WebLevelDropdownList";
var ie = 540;
var ne = 70;
var re = 110;
var ae = 330;
var se = 56;
var ce = 330;
var ue = 252;
var de = 46;
var he = new c(255,248,224,255);
var pe = new c(255,244,208,255);
var ve = new c(201,190,164,255);
var fe = new c(43,38,31,214);
var be = new c(66,58,43,236);
var Ce = new c(181,149,91,245);
var ye = new c(32,28,23,246);
var me = new c(62,54,40,238);
var Se = new c(112,87,46,246);
var ge = new c(119,96,58,200);
var Le = -182.532;
var we = new c(78,65,50,235);
var Te = new c(190,155,98,240);
var Oe = new c(255,244,214,255);
var Ae = /^\d{12,32}$/;
var Re = "WebMusicVolumeSlider";
var De = "WebSfxVolumeSlider";
var xe = -18;
var Ve = 185;
var Ee = 14;
var Ie = new c(48,43,35,230);
var Be = new c(227,178,91,250);
var Ne = new c(255,242,206,255);
var Ue = new c(123,86,42,255);
var ze = new c(255,244,214,255);

@ccclass('SettingsPopupController')
export class SettingsPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    screenDim: Node = null;
    @property(Node)
    contentRoot: Node = null;
    @property(Sprite)
    damageCheck: Sprite = null;
    @property(Sprite)
    musicToggle: Sprite = null;
    @property(Sprite)
    sfxToggle: Sprite = null;
    @property(SpriteFrame)
    toggleOnFrame: SpriteFrame = null;
    @property(SpriteFrame)
    toggleOffFrame: SpriteFrame = null;
    @property(Label)
    uidLabel: Label = null;
    constructor() {
        super();
        this.showDamageNumbers=!0,this.musicEnabled=!0,this.sfxEnabled=!0,this.musicVolume=1,this.sfxVolume=1,this.closeCallback=null,this.surrenderCallback=null,this.battleActionButtonsVisible=!1,this.cycleSelectorOptions=null,this.levelSelectorOptions=null,this.playerDisplayId=null,this.playerDisplayIdProvider=null,this.selectedLevelOrder=1,this.selectedCycle=1,this.cycleSelectorOpen=!1,this.levelSelectorOpen=!1,this.cycleSelectorValueLabel=null,this.cycleSelectorArrowLabel=null,this.levelSelectorValueLabel=null,this.levelSelectorArrowLabel=null,this.uidCopyButton=null,this.uidToast=null,this.uidToastLabel=null,this.musicSlider=null,this.sfxSlider=null,this.hasStarted=!1,this.uidRequestSerial=0
    }
    setup(e) {
        var t,o,l,i,n,r,a;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null,this.surrenderCallback=null!=(o=null==e?void 0:e.onSurrender)?o:null,this.battleActionButtonsVisible=!(null==e||!e.onSurrender),this.cycleSelectorOptions=this.normalizeCycleSelectorOptions(null==e?void 0:e.cycleSelector),this.levelSelectorOptions=this.normalizeLevelSelectorOptions(null==e?void 0:e.levelSelector),this.playerDisplayId=this.normalizeDisplayId(null==e?void 0:e.playerDisplayId),this.playerDisplayIdProvider=null!=(l=null==e?void 0:e.playerDisplayIdProvider)?l:null,this.selectedCycle=null!=(i=null==(n=this.cycleSelectorOptions)?void 0:n.currentCycle)?i:1,this.selectedLevelOrder=null!=(r=null==(a=this.levelSelectorOptions)?void 0:a.currentOrder)?r:1,this.cycleSelectorOpen=!1,this.levelSelectorOpen=!1,this.refreshBattleActionButtons(),this.hasStarted&&(this.rebuildCycleSelector(),this.rebuildLevelSelector(),this.refreshUidLabel())
    }
    start() {
        var e,t,o,l,i,n,r,a,s;
        D()||(this.showDamageNumbers=I.isDamageNumbersEnabled(),this.musicEnabled=R.isMusicEnabled(),this.sfxEnabled=R.isSfxEnabled(),this.musicVolume=R.getMusicVolume(),this.sfxVolume=R.getSfxVolume(),this.screenDim=x.ensure(this.node),this.refreshBattleActionButtons(),this.hasStarted=!0,this.refresh(),this.rebuildCycleSelector(),this.rebuildLevelSelector(),this.refreshUidLabel(),this.bindButton(this.screenDim,this.onClose),this.bindButton(this.node.getChildByName("CloseButton"),this.onClose),this.bindButton(this.node.getChildByName("ContinueButton"),this.onClose),this.bindButton(this.node.getChildByName("SurrenderButton"),this.onSurrender),this.bindButton(null!=(e=null==(t=this.contentRoot)?void 0:t.getChildByName("DamageCheckButton"))?e:null,this.onToggleDamageNumbers),this.bindButton(null!=(o=null==(l=this.contentRoot)?void 0:l.getChildByName("MusicToggleButton"))?o:null,this.onToggleMusic),this.bindButton(null!=(i=null==(n=this.contentRoot)?void 0:n.getChildByName("SfxToggleButton"))?i:null,this.onToggleSfx),null==(r=this.contentRoot)||r.on(u.EventType.TOUCH_START,this.stopTouchPropagation,this),null==(a=this.contentRoot)||a.on(u.EventType.TOUCH_MOVE,this.stopTouchPropagation,this),null==(s=this.contentRoot)||s.on(u.EventType.TOUCH_END,this.stopTouchPropagation,this))
    }
    onDestroy() {
        var e;
        this.uidRequestSerial+=1,null!=(e=this.contentRoot)&&e.isValid&&(V(this.contentRoot,u.EventType.TOUCH_START,this.stopTouchPropagation,this),V(this.contentRoot,u.EventType.TOUCH_MOVE,this.stopTouchPropagation,this),V(this.contentRoot,u.EventType.TOUCH_END,this.stopTouchPropagation,this))
    }
    onClose() {
        var e;
        R.playClickSfx(),null==(e=this.closeCallback)||e.call(this),this.closeCallback=null,this.surrenderCallback=null,this.node.removeFromParent(),this.node.destroy()
    }
    onSurrender() {
        R.playClickSfx();
        var e=this.surrenderCallback;
        this.closeCallback=null,this.surrenderCallback=null,this.node.isValid&&(this.node.active=!1),null==e||e()
    }
    onToggleDamageNumbers() {
        R.playClickSfx(),this.showDamageNumbers=!this.showDamageNumbers,I.setDamageNumbersEnabled(this.showDamageNumbers),this.refresh()
    }
    onToggleMusic() {
        R.playClickSfx(),this.musicEnabled=!this.musicEnabled,R.setMusicEnabled(this.musicEnabled),this.musicVolume=R.getMusicVolume(),this.refresh()
    }
    onToggleSfx() {
        R.playClickSfx(),this.sfxEnabled=!this.sfxEnabled,R.setSfxEnabled(this.sfxEnabled),this.sfxVolume=R.getSfxVolume(),this.refresh()
    }
    refresh() {
        this.damageCheck&&(this.damageCheck.node.active=this.showDamageNumbers),this.setAudioToggleButtonsVisible(!1),this.ensureAudioSliders(),this.refreshAudioSliders()
    }
    setAudioToggleButtonsVisible(e) {
        var t,o,l=null==(t=this.contentRoot)?void 0:t.getChildByName("MusicToggleButton"),i=null==(o=this.contentRoot)?void 0:o.getChildByName("SfxToggleButton");
        l&&(l.active=e),i&&(i.active=e)
    }
    ensureAudioSliders() {
        var e,t,o;
        null!=(e=this.contentRoot)&&e.isValid&&(null!=(t=this.musicSlider)&&t.root.isValid||(this.musicSlider=this.createAudioSlider("music",Re,19.233)),null!=(o=this.sfxSlider)&&o.root.isValid||(this.sfxSlider=this.createAudioSlider("sfx",De,-64.767)))
    }
    createAudioSlider(e,t,o) {
        var l,i=this;
        if(null==(l=this.contentRoot)||!l.isValid)return null;
        this.destroyContentChild(t);
        var n=this.createNode(t,this.contentRoot,105,o,292,62,3);
        n.on(u.EventType.TOUCH_START,(function(t){
            return i.onAudioSliderTouch(e,t)
        }),this),n.on(u.EventType.TOUCH_MOVE,(function(t){
            return i.onAudioSliderTouch(e,t)
        }),this),n.on(u.EventType.TOUCH_END,(function(t){
            return i.onAudioSliderTouch(e,t)
        }),this),n.on(u.EventType.TOUCH_CANCEL,this.stopTouchPropagation,this);
        var r=this.createNode("Track",n,xe,0,Ve,Ee);
        this.drawRoundedRect(r,Ve,Ee,Ie,7);
        var a=this.createNode("Fill",n,xe,0,1,Ee,1),s=this.createNode("Knob",n,xe,0,34,34,2),d=this.createLabel("Value",n,"",130,0,21,ze,56,42);
        return d.enableOutline=!0,d.outlineColor=c.BLACK,d.outlineWidth=3,n.setSiblingIndex(Math.max(0,E(this.contentRoot)-1)),{
            root:n,fill:a,knob:s,valueLabel:d
        }
    }
    refreshAudioSliders() {
        this.refreshAudioSlider(this.musicSlider,this.musicVolume),this.refreshAudioSlider(this.sfxSlider,this.sfxVolume)
    }
    refreshAudioSlider(e,t) {
        if(null!=e&&e.root.isValid){
            var o=this.clamp01(t),l=-110.5,i=Ve*o;
            e.fill.active=i>0,e.fill.active&&(e.fill.setPosition(l+i/2,0,e.fill.position.z),this.drawRoundedRect(e.fill,i,Ee,Be,Math.min(7,i/2))),e.knob.setPosition(l+i,0,e.knob.position.z),this.drawCircle(e.knob,17,Ne,Ue,3),e.valueLabel.string=Math.round(100*o)+"%"
        }
    }
    destroyAudioSliders() {
        this.destroyContentChild(Re),this.destroyContentChild(De),this.musicSlider=null,this.sfxSlider=null
    }
    onAudioSliderTouch(e,t) {
        t.propagationStopped=!0;
        var o="music"===e?this.musicSlider:this.sfxSlider,l=null==o?void 0:o.root.getComponent(v);
        if(null!=o&&o.root.isValid&&l){
            var i=t.getUILocation(),n=l.convertToNodeSpaceAR(new f(i.x,i.y,0)),r=this.clamp01((n.x- -110.5)/Ve);
            this.setAudioSliderVolume(e,r)
        }
    }
    setAudioSliderVolume(e,t) {
        var o=Math.round(100*this.clamp01(t))/100;
        if("music"===e)return this.musicVolume=o,this.musicEnabled=o>0,R.setMusicVolume(o),void this.refreshAudioSlider(this.musicSlider,this.musicVolume);
        this.sfxVolume=o,this.sfxEnabled=o>0,R.setSfxVolume(o),this.refreshAudioSlider(this.sfxSlider,this.sfxVolume)
    }
    clamp01(e) {
        return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0
    }
    refreshUidLabel() {
        var e=this,t=++this.uidRequestSerial,o=this.normalizeDisplayId(this.playerDisplayId);
        if(o)this.showUidLabel(o);
        else{
            this.hideUidLabel();
            var l=this.playerDisplayIdProvider;
            l&&Promise.resolve().then((function(){
                return l()
            })).then((function(o){
                var l;
                if(t===e.uidRequestSerial&&e.node.isValid&&null!=(l=e.uidLabel)&&l.node.isValid){
                    var i=e.normalizeDisplayId(o);
                    e.playerDisplayId=i,i?e.showUidLabel(i):e.hideUidLabel()
                }
            })).catch((function(o){
                t===e.uidRequestSerial&&e.node.isValid&&(console.warn("[SettingsPopupController] Failed to resolve player display id.",o),e.hideUidLabel())
            }))
        }
    }
    showUidLabel(e) {
        var t;
        null!=(t=this.uidLabel)&&t.node.isValid&&(this.configureUidLabelNode(),this.playerDisplayId=e,this.uidLabel.string="uid:  "+e,this.uidLabel.fontSize=24,this.uidLabel.lineHeight=Math.ceil(28.32),this.uidLabel.horizontalAlign=p.HorizontalAlign.CENTER,this.uidLabel.verticalAlign=p.VerticalAlign.CENTER,this.uidLabel.enableWrapText=!1,this.uidLabel.overflow=p.Overflow.SHRINK,this.uidLabel.node.active=!0,this.setUidCopyButtonVisible(!0))
    }
    hideUidLabel() {
        var e;
        null!=(e=this.uidLabel)&&e.node.isValid&&(this.uidLabel.string="",this.uidLabel.node.active=!1,this.setUidCopyButtonVisible(!1))
    }
    normalizeDisplayId(e) {
        if("string"!=typeof e)return null;
        var t=e.trim();
        return Ae.test(t)?t:null
    }
    configureUidLabelNode() {
        var e;
        if(null!=(e=this.uidLabel)&&e.node.isValid){
            var t=this.uidLabel.node.getComponent(v);
            null==t||t.setContentSize(400,46),this.uidLabel.node.setPosition(-50,Le,this.uidLabel.node.position.z)
        }
    }
    setUidCopyButtonVisible(e) {
        var t=e?this.ensureUidCopyButton():this.uidCopyButton;
        null!=t&&t.isValid&&(t.active=e)
    }
    ensureUidCopyButton() {
        var e,t;
        if(null!=(e=this.uidCopyButton)&&e.isValid)return this.uidCopyButton;
        if(null==(t=this.contentRoot)||!t.isValid)return null;
        var o=this.createNode("UidCopyButton",this.contentRoot,206,Le,88,40,2);
        o.active=!1,this.drawRoundedRect(o,88,40,we,8,Te,2);
        var l=o.addComponent(b);
        l.transition=b.Transition.SCALE,l.zoomScale=.96,o.on(b.EventType.CLICK,this.onCopyUidTap,this);
        var i=this.createLabel("Label",o,"复制",0,0,22,Oe,72,40);
        return i.enableOutline=!0,i.outlineColor=c.BLACK,i.outlineWidth=3,o.setSiblingIndex(Math.max(0,E(this.contentRoot)-1)),this.uidCopyButton=o,o
    }
    onCopyUidTap() {
        var e=this;
        R.playClickSfx();
        var t=this.normalizeDisplayId(this.playerDisplayId);
        t?(console.info("[UID Clipboard] tap.",{
            uidLength:t.length,uidSuffix:t.slice(-4)
        }),this.copyUidToClipboard(t).then((function(){
            console.info("[UID Clipboard] completed."),e.showUidToast("复制成功")
        })).catch((function(t){
            console.error("[UID Clipboard] failed.",t),e.showUidToast("复制失败")
        }))):console.error("[UID Clipboard] blocked: invalid uid.",{
            valueType:typeof this.playerDisplayId
        })
    }
    copyUidToClipboard(e) {
        var t,o,l=this,i=this.getMiniGameClipboardApi();
        if(null!=i&&i.setClipboardData)return console.info("[UID Clipboard] calling setClipboardData.",{
            uidLength:e.length,uidSuffix:e.slice(-4)
        }),new Promise((function(t,o){
            var l=!1,n=function(e,i){
                l||(l=!0,e?t():o(null!=i?i:new Error("setClipboardData failed")))
            };
            try{
                i.setClipboardData({
                    data:e,success:function(e){
                        console.info("[UID Clipboard] setClipboardData success.",e),n(!0)
                    },fail:function(e){
                        console.error("[UID Clipboard] setClipboardData fail.",e),n(!1,e)
                    },complete:function(e){
                        console.info("[UID Clipboard] setClipboardData complete.",e),n(!0)
                    }
                })
            }catch(e){
                console.error("[UID Clipboard] setClipboardData threw.",e),n(!1,e)
            }
        }));
        var n=null==(t=globalThis.jsb)?void 0:t.copyTextToClipboard;
        if(n)try{
            return console.info("[UID Clipboard] using native clipboard."),n(e),Promise.resolve()
        }catch(e){
            if(console.error("[UID Clipboard] native clipboard threw.",e),"undefined"==typeof document)return Promise.reject(e)
        }if("undefined"!=typeof navigator&&null!=(o=navigator.clipboard)&&o.writeText){
            console.info("[UID Clipboard] using navigator.clipboard.");
            var r=navigator.clipboard.writeText(e);
            return"undefined"==typeof document?r:r.catch((function(){
                return l.copyUidWithTextArea(e)
            }))
        }return"undefined"!=typeof document?(console.info("[UID Clipboard] using document.execCommand fallback."),this.copyUidWithTextArea(e)):(console.error("[UID Clipboard] unavailable: no clipboard API found."),Promise.reject(new Error("No clipboard API available")))
    }
    getMiniGameClipboardApi() {
        var e,t,o,l,i,r;
        if("undefined"!=typeof tt&&null!=(e=tt)&&e.setClipboardData)return console.info("[UID Clipboard] selected tt API."),tt;
        if("undefined"!=typeof wx&&null!=(t=wx)&&t.setClipboardData)return console.info("[UID Clipboard] selected wx API."),wx;
        if("undefined"!=typeof ks&&null!=(o=ks)&&o.setClipboardData)return console.info("[UID Clipboard] selected ks API."),ks;
        for(var a,s=globalThis,c=[s.wx,s.tt,s.ks,null==(l=s.GameGlobal)?void 0:l.wx,null==(i=s.GameGlobal)?void 0:i.tt,null==(r=s.GameGlobal)?void 0:r.ks],u=n(c.entries()); !(a=u()).done;
        ){
            var d=a.value,h=d[0],p=d[1];
            if(null!=p&&p.setClipboardData)return console.info("[UID Clipboard] selected global API.",{
                index:h
            }),p
        }return console.error("[UID Clipboard] no mini-game clipboard API found.",{
            wxType:typeof wx,ttType:typeof tt,ksType:typeof ks
        }),null
    }
    copyUidWithTextArea(e) {
        var t=document.createElement("textarea");
        t.value=e,t.setAttribute("readonly","true"),t.style.position="fixed",t.style.left="-9999px",t.style.top="0",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);
        try{
            return document.execCommand("copy")?Promise.resolve():Promise.reject(new Error("execCommand copy failed"))
        }finally{
            document.body.removeChild(t)
        }
    }
    showUidToast(e) {
        var t,o=this.ensureUidToast();
        if(o&&this.uidToastLabel){
            this.uidToastLabel.string=e,o.active=!0;
            var l=null!=(t=o.getComponent(C))?t:o.addComponent(C);
            y.stopAllByTarget(l),l.opacity=255,m(l).delay(1).to(.2,{
                opacity:0
            }).call((function(){
                o.isValid&&(o.active=!1)
            })).start()
        }
    }
    ensureUidToast() {
        var e,t;
        if(null!=(e=this.uidToast)&&e.isValid)return this.uidToast;
        if(null==(t=this.contentRoot)||!t.isValid)return null;
        var o=this.createNode("UidCopyToast",this.contentRoot,0,-235,240,52,40);
        o.active=!1,this.drawRoundedRect(o,240,52,new c(0,0,0,190),12),o.addComponent(C).opacity=255;
        var l=this.createLabel("ToastLabel",o,"",0,0,26,c.WHITE,208,52);
        return l.enableOutline=!0,l.outlineColor=c.BLACK,l.outlineWidth=3,o.setSiblingIndex(Math.max(0,E(this.contentRoot)-1)),this.uidToast=o,this.uidToastLabel=l,o
    }
    rebuildCycleSelector() {
        var e;
        if(this.destroyCycleSelectorNodes(),null!=(e=this.contentRoot)&&e.isValid&&this.cycleSelectorOptions){
            var t=this.createNode(ee,this.contentRoot,0,-146,ie,ne);
            this.drawRoundedRect(t,ie,ne,fe,10);
            var o=this.createLabel("WebCycleSelectorTitle",t,"选择周目",-188,0,28,he,170,ne);
            o.horizontalAlign=p.HorizontalAlign.LEFT,o.enableOutline=!0,o.outlineColor=c.BLACK,o.outlineWidth=3;
            var l=this.createNode("WebCycleSelectorButton",t,re,0,ae,se);
            this.drawRoundedRect(l,ae,se,be,8,Ce,2);
            var i=l.addComponent(b);
            i.transition=b.Transition.SCALE,i.zoomScale=.96,l.on(b.EventType.CLICK,this.onToggleCycleSelector,this),this.cycleSelectorValueLabel=this.createLabel("WebCycleSelectorValue",l,"",-18,0,24,pe,250,se),this.cycleSelectorValueLabel.horizontalAlign=p.HorizontalAlign.CENTER,this.cycleSelectorValueLabel.overflow=p.Overflow.SHRINK,this.cycleSelectorValueLabel.enableOutline=!0,this.cycleSelectorValueLabel.outlineColor=c.BLACK,this.cycleSelectorValueLabel.outlineWidth=3,this.cycleSelectorArrowLabel=this.createLabel("WebCycleSelectorArrow",l,"v",138,1,25,ve,34,se),this.updateCycleSelectorLabel()
        }
    }
    destroyCycleSelectorNodes() {
        this.destroyContentChild(ee),this.destroyCycleDropdown(),this.cycleSelectorValueLabel=null,this.cycleSelectorArrowLabel=null
    }
    onToggleCycleSelector() {
        this.cycleSelectorOptions&&(R.playClickSfx(),this.cycleSelectorOpen=!this.cycleSelectorOpen,this.cycleSelectorOpen?(this.levelSelectorOpen=!1,this.destroyLevelDropdown(),this.updateLevelSelectorArrow(),this.createCycleDropdown()):this.destroyCycleDropdown(),this.updateCycleSelectorArrow())
    }
    createCycleDropdown() {
        var e,t;
        if(this.destroyCycleDropdown(),null!=(e=this.contentRoot)&&e.isValid&&this.cycleSelectorOptions){
            var o=null!=(t=this.cycleSelectorOptions.options)?t:[],l=this.createNode(te,this.contentRoot,re,-20,ce,ue,20);
            this.drawRoundedRect(l,ce,ue,ye,8,Ce,2),l.addComponent(S).type=S.Type.GRAPHICS_RECT;
            var i=this.getLevelDropdownContentHeight(o.length),r=this.createNode("WebCycleDropdownContent",l,0,0,ce,i,1),a=r.addComponent(g);
            a.type=g.Type.VERTICAL,a.resizeMode=g.ResizeMode.CONTAINER,a.paddingTop=7,a.paddingBottom=7,a.spacingY=4,a.verticalDirection=g.VerticalDirection.TOP_TO_BOTTOM;
            var s=l.addComponent(L);
            s.content=r,s.horizontal=!1,s.vertical=!0,s.inertia=!0,s.cancelInnerEvents=!0;
            for(var c,u=n(o); !(c=u()).done;
            ){
                var d=c.value;
                r.addChild(this.createCycleDropdownItem(d))
            }a.updateLayout(!0),this.alignLevelDropdownContent(r,i),l.setSiblingIndex(Math.max(0,E(this.contentRoot)-1))
        }
    }
    destroyCycleDropdown() {
        this.destroyContentChild(te)
    }
    createCycleDropdownItem(e) {
        var t,o,l=this,i=e.cycle===this.selectedCycle,n=new u("WebCycleOption_"+e.cycle);
        n.layer=null!=(t=null==(o=this.contentRoot)?void 0:o.layer)?t:this.node.layer;
        var r=n.addComponent(v);
        r.setContentSize(316,de),r.setAnchorPoint(.5,.5);
        var a=i?Se:me;
        this.drawRoundedRect(n,316,de,a,7,ge,1);
        var s=this.createLabel("Label",n,e.label,0,0,22,i?pe:ve,296,de);
        s.overflow=p.Overflow.SHRINK,s.enableOutline=!0,s.outlineColor=c.BLACK,s.outlineWidth=3;
        var d=n.addComponent(b);
        return d.transition=b.Transition.SCALE,d.zoomScale=.97,n.on(b.EventType.CLICK,(function(){
            return l.onSelectCycle(e.cycle)
        }),this),n
    }
    onSelectCycle(e) {
        var t,o;
        if(this.cycleSelectorOptions){
            R.playClickSfx();
            var l=this.clampCycle(e,this.cycleSelectorOptions.maxCycle);
            this.selectedCycle=l,this.cycleSelectorOptions=r({

            },this.cycleSelectorOptions,{
                currentCycle:l
            }),this.cycleSelectorOpen=!1,this.updateCycleSelectorLabel(),this.destroyCycleDropdown(),null==(t=(o=this.cycleSelectorOptions).onSelect)||t.call(o,l)
        }
    }
    updateCycleSelectorLabel() {
        this.cycleSelectorValueLabel&&(this.cycleSelectorValueLabel.string=this.getCycleLabel(this.selectedCycle)),this.updateCycleSelectorArrow()
    }
    updateCycleSelectorArrow() {
        this.cycleSelectorArrowLabel&&(this.cycleSelectorArrowLabel.string=this.cycleSelectorOpen?"^":"v")
    }
    getCycleLabel(e) {
        var t,o,l=null==(t=this.cycleSelectorOptions)||null==(t=t.options)?void 0:t.find((function(t){
            return t.cycle===e
        }));
        return null!=(o=null==l?void 0:l.label)?o:"第"+e+"周目"
    }
    rebuildLevelSelector() {
        var e;
        if(this.destroyLevelSelectorNodes(),null!=(e=this.contentRoot)&&e.isValid&&this.levelSelectorOptions){
            var t=this.createNode(oe,this.contentRoot,0,-216,ie,ne);
            this.drawRoundedRect(t,ie,ne,fe,10);
            var o=this.createLabel("WebLevelSelectorTitle",t,"选择关卡",-188,0,28,he,170,ne);
            o.horizontalAlign=p.HorizontalAlign.LEFT,o.enableOutline=!0,o.outlineColor=c.BLACK,o.outlineWidth=3;
            var l=this.createNode("WebLevelSelectorButton",t,re,0,ae,se);
            this.drawRoundedRect(l,ae,se,be,8,Ce,2);
            var i=l.addComponent(b);
            i.transition=b.Transition.SCALE,i.zoomScale=.96,l.on(b.EventType.CLICK,this.onToggleLevelSelector,this),this.levelSelectorValueLabel=this.createLabel("WebLevelSelectorValue",l,"",-18,0,24,pe,250,se),this.levelSelectorValueLabel.horizontalAlign=p.HorizontalAlign.CENTER,this.levelSelectorValueLabel.overflow=p.Overflow.SHRINK,this.levelSelectorValueLabel.enableOutline=!0,this.levelSelectorValueLabel.outlineColor=c.BLACK,this.levelSelectorValueLabel.outlineWidth=3,this.levelSelectorArrowLabel=this.createLabel("WebLevelSelectorArrow",l,"v",138,1,25,ve,34,se),this.updateLevelSelectorLabel()
        }
    }
    destroyLevelSelectorNodes() {
        this.destroyContentChild(oe),this.destroyLevelDropdown(),this.levelSelectorValueLabel=null,this.levelSelectorArrowLabel=null
    }
    onToggleLevelSelector() {
        this.levelSelectorOptions&&(R.playClickSfx(),this.levelSelectorOpen=!this.levelSelectorOpen,this.levelSelectorOpen?(this.cycleSelectorOpen=!1,this.destroyCycleDropdown(),this.updateCycleSelectorArrow(),this.createLevelDropdown()):this.destroyLevelDropdown(),this.updateLevelSelectorArrow())
    }
    createLevelDropdown() {
        var e,t;
        if(this.destroyLevelDropdown(),null!=(e=this.contentRoot)&&e.isValid&&this.levelSelectorOptions){
            var o=null!=(t=this.levelSelectorOptions.options)?t:[],l=this.createNode(le,this.contentRoot,re,-20,ce,ue,20);
            this.drawRoundedRect(l,ce,ue,ye,8,Ce,2),l.addComponent(S).type=S.Type.GRAPHICS_RECT;
            var i=this.getLevelDropdownContentHeight(o.length),r=this.createNode("WebLevelDropdownContent",l,0,0,ce,i,1),a=r.addComponent(g);
            a.type=g.Type.VERTICAL,a.resizeMode=g.ResizeMode.CONTAINER,a.paddingTop=7,a.paddingBottom=7,a.spacingY=4,a.verticalDirection=g.VerticalDirection.TOP_TO_BOTTOM;
            var s=l.addComponent(L);
            s.content=r,s.horizontal=!1,s.vertical=!0,s.inertia=!0,s.cancelInnerEvents=!0;
            for(var c,u=n(o); !(c=u()).done;
            ){
                var d=c.value;
                r.addChild(this.createLevelDropdownItem(d))
            }a.updateLayout(!0),this.alignLevelDropdownContent(r,i),l.setSiblingIndex(Math.max(0,E(this.contentRoot)-1))
        }
    }
    destroyLevelDropdown() {
        this.destroyContentChild(le)
    }
    destroyContentChild(e) {
        var t,o=null==(t=this.contentRoot)?void 0:t.getChildByName(e);
        null!=o&&o.isValid&&(o.removeFromParent(),o.destroy())
    }
    createLevelDropdownItem(e) {
        var t,o,l=this,i=e.order===this.selectedLevelOrder,n=new u("WebLevelOption_"+e.order);
        n.layer=null!=(t=null==(o=this.contentRoot)?void 0:o.layer)?t:this.node.layer;
        var r=n.addComponent(v);
        r.setContentSize(316,de),r.setAnchorPoint(.5,.5);
        var a=i?Se:me;
        this.drawRoundedRect(n,316,de,a,7,ge,1);
        var s=this.createLabel("Label",n,e.label,0,0,22,i?pe:ve,296,de);
        s.overflow=p.Overflow.SHRINK,s.enableOutline=!0,s.outlineColor=c.BLACK,s.outlineWidth=3;
        var d=n.addComponent(b);
        return d.transition=b.Transition.SCALE,d.zoomScale=.97,n.on(b.EventType.CLICK,(function(){
            return l.onSelectLevel(e.order)
        }),this),n
    }
    onSelectLevel(e) {
        var t,o;
        if(this.levelSelectorOptions){
            R.playClickSfx();
            var l=this.clampLevelOrder(e,this.levelSelectorOptions.maxOrder);
            this.selectedLevelOrder=l,this.levelSelectorOptions=r({

            },this.levelSelectorOptions,{
                currentOrder:l
            }),this.levelSelectorOpen=!1,this.updateLevelSelectorLabel(),this.destroyLevelDropdown(),null==(t=(o=this.levelSelectorOptions).onSelect)||t.call(o,l)
        }
    }
    updateLevelSelectorLabel() {
        this.levelSelectorValueLabel&&(this.levelSelectorValueLabel.string=this.getLevelLabel(this.selectedLevelOrder)),this.updateLevelSelectorArrow()
    }
    updateLevelSelectorArrow() {
        this.levelSelectorArrowLabel&&(this.levelSelectorArrowLabel.string=this.levelSelectorOpen?"^":"v")
    }
    getLevelDropdownContentHeight(e) {
        return e<=0?ue:Math.max(ue,e*de+4*Math.max(0,e-1)+14)
    }
    alignLevelDropdownContent(e,t) {
        var o=-Math.max(0,.5*(t-ue));
        e.setPosition(0,o,e.position.z)
    }
    getLevelLabel(e) {
        var t,o,l=null==(t=this.levelSelectorOptions)||null==(t=t.options)?void 0:t.find((function(t){
            return t.order===e
        }));
        return null!=(o=null==l?void 0:l.label)?o:"第"+e+"关"
    }
    normalizeCycleSelectorOptions(e) {
        if(!e||!this.isWebRuntime())return null;
        var t=Math.max(1,Math.floor(Number(e.maxCycle)||1)),o=this.normalizeCycleOptions(e.options,t),l=this.clampCycle(e.currentCycle,t);
        return r({

        },e,{
            currentCycle:l,maxCycle:t,options:o
        })
    }
    normalizeCycleOptions(e,t) {
        for(var o,l=e&&e.length>0?e:Array.from({
            length:t
        },(function(e,t){
            var o=t+1; return{
                cycle:o,label:"第"+o+"周目"
            }
        })),i=new Set,r=[],a=n(l);
        !(o=a()).done;
        ){
            var s=o.value,c=this.clampCycle(s.cycle,t);
            i.has(c)||(i.add(c),r.push({
                cycle:c,label:s.label||"第"+c+"周目"
            }))
        }return r.sort((function(e,t){
            return e.cycle-t.cycle
        })),r
    }
    normalizeLevelSelectorOptions(e) {
        if(!e||!this.isWebRuntime())return null;
        var t=Math.max(1,Math.floor(Number(e.maxOrder)||1)),o=this.normalizeLevelOptions(e.options,t),l=this.clampLevelOrder(e.currentOrder,t);
        return r({

        },e,{
            currentOrder:l,maxOrder:t,options:o
        })
    }
    normalizeLevelOptions(e,t) {
        for(var o,l=e&&e.length>0?e:Array.from({
            length:t
        },(function(e,t){
            var o=t+1; return{
                order:o,label:"第"+o+"关"
            }
        })),i=new Set,r=[],a=n(l);
        !(o=a()).done;
        ){
            var s=o.value,c=this.clampLevelOrder(s.order,t);
            i.has(c)||(i.add(c),r.push({
                order:c,label:s.label||"第"+c+"关"
            }))
        }return r.sort((function(e,t){
            return e.order-t.order
        })),r
    }
    clampLevelOrder(e,t) {
        return Math.max(1,Math.min(t,Math.floor(Number(e)||1)))
    }
    clampCycle(e,t) {
        return Math.max(1,Math.min(t,Math.floor(Number(e)||1)))
    }
    isWebRuntime() {
        return!0===w.isBrowser||w.platform===w.Platform.DESKTOP_BROWSER||w.platform===w.Platform.MOBILE_BROWSER
    }
    createNode(e,t,o,l,i,n,r) {
        void 0===r&&(r=0);
        var a=new u(e);
        a.layer=t.layer;
        var s=a.addComponent(v);
        return s.setContentSize(i,n),s.setAnchorPoint(.5,.5),a.setPosition(o,l,r),t.addChild(a),a
    }
    createLabel(e,t,o,l,i,n,r,a,s) {
        var u=this.createNode(e,t,l,i,a,s).addComponent(p);
        return u.string=o,u.fontSize=n,u.lineHeight=Math.ceil(1.15*n),u.color=r,u.horizontalAlign=p.HorizontalAlign.CENTER,u.verticalAlign=p.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=p.Overflow.SHRINK,u.enableOutline=!0,u.outlineColor=c.BLACK,u.outlineWidth=3,u
    }
    drawRoundedRect(e,t,o,l,i,n,r) {
        var a;
        void 0===r&&(r=0);
        var s=null!=(a=e.getComponent(T))?a:e.addComponent(T);
        s.clear(),s.fillColor=l,s.roundRect(-t/2,-o/2,t,o,i),s.fill(),!n||r<=0||(s.strokeColor=n,s.lineWidth=r,s.roundRect(-t/2+r/2,-o/2+r/2,t-r,o-r,i),s.stroke())
    }
    drawCircle(e,t,o,l,i) {
        var n;
        void 0===i&&(i=0);
        var r=null!=(n=e.getComponent(T))?n:e.addComponent(T);
        r.clear(),r.fillColor=o,r.circle(0,0,t),r.fill(),!l||i<=0||(r.strokeColor=l,r.lineWidth=i,r.circle(0,0,Math.max(0,t-i/2)),r.stroke())
    }
    refreshBattleActionButtons() {
        var e,t=this.battleActionButtonsVisible,o=this.node.getChildByName("SurrenderButton"),l=this.node.getChildByName("ContinueButton"),i=null==(e=this.contentRoot)?void 0:e.getChildByName("PauseStatusLabel");
        o&&(o.active=t),l&&(l.active=t),i&&(i.active=t)
    }
    setToggleFrame(e,t) {
        if(e){
            var o=t?this.toggleOnFrame:this.toggleOffFrame;
            o&&(e.spriteFrame=o)
        }
    }
    bindButton(e,t) {
        var o=null==e?void 0:e.getComponent(b);
        o&&o.node.on(b.EventType.CLICK,t,this)
    }
    drawScreenDim() {
        var e,t,o=null==(e=this.screenDim)?void 0:e.getComponent(v),l=null==(t=this.screenDim)?void 0:t.getChildByName("ScreenDimFill"),i=null==l?void 0:l.getComponent(v);
        if(o&&i&&l){
            var n=O.getVisibleSize();
            o.setContentSize(n.width,n.height),i.setContentSize(n.width,n.height);
            var r=l.getComponent(d);
            if(r)r.spriteFrame?(r.enabled=!0,r.color=new c(22,22,23,240),r.sizeMode=d.SizeMode.CUSTOM):r.enabled=!1;
            else{
                var a=l.getComponent(T);
                if(a){
                    var s=o.contentSize,u=s.width,h=s.height;
                    a.clear(),a.fillColor=new c(22,22,23,240),a.rect(-u/2,-h/2,u,h),a.fill()
                }
            }
        }
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
}

const t = SettingsPopupController;
