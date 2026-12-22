// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameAnnouncementPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose } from './babelHelpers';
import { cclegacy, _decorator, Node, view, UITransform, Sprite, Graphics, Color, Label, Button, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';
import { isBattleCallOutSystemEnabled } from './ReleaseFeatureFlags';
import { PopupMask } from './PopupMask';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const o = _decorator;
const i = Node;
const a = view;
const r = UITransform;
const l = Sprite;
const d = Graphics;
const s = Color;
const c = Label;
const C = Button;
const p = Component;
const h = AudioManager;
const u = ResourceLoadCache;
const m = safeOff;
const v = isBattleCallOutSystemEnabled;
const y = PopupMask;
const f = isEditorPrefabEditing;

var g;
var S = o.ccclass;
var T = "ContentRoot";
var z = "AnnouncementPanel";
var w = "PanelFallback";
var P = "ImmortalDecor";
var A = "CloseButton";
var E = 620;
var b = 720;
var R = [{title:"花果山擂台赛",body:"挑战无尽波次。手牌最高15级，组合英雄最高5级，可喂对应文字增加英雄经验。"},{title:"神仙等级补偿",body:"因部分玩家神仙等级数据丢失，统一补偿玉酒。"}].concat(v()?[{title:"叫阵系统",body:"完成第一周目后解锁。战斗中可派角色叫阵，成功后提前引出最终Boss，并提升挑战强度。"}]:[],[{title:"玩家头像",body:"新增玩家头像功能，可收集头像碎片，解锁并更换喜欢的头像。"}]);

@ccclass('GameAnnouncementPopupController')
export class GameAnnouncementPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        this.closeCallback=null
    }
    setup(e) {
        var t;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null
    }
    start() {
        var e=this;
        if(!f()){
            this.ensureRoot(),this.createContent();
            var t=y.ensure(this.node);
            this.bindButton(t,this.onClose),this.bindButton(this.node.getChildByPath("ContentRoot/CloseButton"),this.onClose),u.loadSpriteFrame("textures/ui/popups/bg_shop_01/spriteFrame",(function(t,n){
                !t&&n&&e.node.isValid&&e.applyBackgroundFrame(n)
            })),u.loadSpriteFrame("textures/Immortal/Immortal05/spriteFrame",(function(t,n){
                !t&&n&&e.node.isValid&&e.applyImmortalDecorFrame(n)
            }))
        }
    }
    onDestroy() {
        var e=this.node.getChildByName(T);
        m(e,i.EventType.TOUCH_START,this.stopTouchPropagation,this),m(e,i.EventType.TOUCH_END,this.stopTouchPropagation,this)
    }
    onClose() {
        h.playClickSfx();
        var e=this.closeCallback;
        this.closeCallback=null,this.node.removeFromParent(),this.node.destroy(),null==e||e()
    }
    ensureRoot() {
        var e,t=a.getVisibleSize();
        (null!=(e=this.node.getComponent(r))?e:this.node.addComponent(r)).setContentSize(t.width||720,t.height||1280)
    }
    createContent() {
        var e;
        null==(e=this.node.getChildByName(T))||e.destroy();
        var t=new i(T);
        t.layer=this.node.layer,t.addComponent(r).setContentSize(E,b),this.node.addChild(t);
        var n=this.createPanel();
        t.addChild(n),t.addChild(this.createImmortalDecor()),t.addChild(this.createTitle()),t.addChild(this.createSubtitle()),t.addChild(this.createUpdateList()),t.addChild(this.createCloseButton()),t.on(i.EventType.TOUCH_START,this.stopTouchPropagation,this),t.on(i.EventType.TOUCH_END,this.stopTouchPropagation,this)
    }
    createPanel() {
        var e=new i(z);
        e.layer=this.node.layer,e.addComponent(r).setContentSize(E,b);
        var t=e.addComponent(l);
        t.sizeMode=l.SizeMode.CUSTOM,t.type=l.Type.SLICED;
        var n=new i(w);
        n.layer=this.node.layer,n.addComponent(r).setContentSize(E,b);
        var o=n.addComponent(d);
        return o.fillColor=new s(197,187,162,255),o.strokeColor=new s(35,30,24,255),o.lineWidth=3,o.roundRect(-310,-360,E,b,8),o.fill(),o.stroke(),e.addChild(n),e
    }
    createTitle() {
        var e=new i("TitleLabel");
        e.layer=this.node.layer,e.addComponent(r).setContentSize(480,56),e.setPosition(0,306,1);
        var t=e.addComponent(c);
        return t.string="游戏公告",t.fontSize=46,t.lineHeight=58,t.color=new s(64,42,24,255),t.horizontalAlign=c.HorizontalAlign.CENTER,t.verticalAlign=c.VerticalAlign.CENTER,t.overflow=c.Overflow.SHRINK,e
    }
    createSubtitle() {
        var e=new i("SubtitleLabel");
        e.layer=this.node.layer,e.addComponent(r).setContentSize(420,42),e.setPosition(0,246,1);
        var t=e.addComponent(c);
        return t.string="更新内容",t.fontSize=32,t.lineHeight=40,t.color=new s(146,82,32,255),t.horizontalAlign=c.HorizontalAlign.CENTER,t.verticalAlign=c.VerticalAlign.CENTER,t.overflow=c.Overflow.SHRINK,e
    }
    createImmortalDecor() {
        var e=new i(P);
        return e.layer=this.node.layer,e.addComponent(r).setContentSize(164,254),e.setPosition(238,370,1),e.addComponent(l).sizeMode=l.SizeMode.CUSTOM,e
    }
    createUpdateList() {
        var e=this,t=new i("UpdateList");
        return t.layer=this.node.layer,t.addComponent(r).setContentSize(600,528),t.setPosition(-35,176,1),R.forEach((function(n,o){
            var i=e.createUpdateRow(n,o);
            i.setPosition(0,125*-o,1),t.addChild(i)
        })),t
    }
    createUpdateRow(e,t) {
        var n=new i("UpdateItem_"+t);
        return n.layer=this.node.layer,n.addComponent(r).setContentSize(600,94),e.iconPath&&e.iconBgPath?n.addChild(this.createItemIcon(e,t)):n.addChild(this.createNumber(t)),n.addChild(this.createUpdateTitle(e.title,t)),n.addChild(this.createUpdateBody(e.body,t)),n
    }
    createItemIcon(e,t) {
        var n,o,a=new i("UpdateIcon_"+t);
        a.layer=this.node.layer,a.addComponent(r).setContentSize(70,70),a.setPosition(-232,0,1);
        var d=new i("IconBg");
        d.layer=this.node.layer,d.addComponent(r).setContentSize(70,70);
        var s=d.addComponent(l);
        s.sizeMode=l.SizeMode.CUSTOM,a.addChild(d),this.loadSpriteFrame(null!=(n=e.iconBgPath)?n:"",s);
        var c=new i("Icon");
        c.layer=this.node.layer,c.addComponent(r).setContentSize(54,54);
        var C=c.addComponent(l);
        return C.sizeMode=l.SizeMode.CUSTOM,a.addChild(c),this.loadSpriteFrame(null!=(o=e.iconPath)?o:"",C),a
    }
    createNumber(e) {
        var t=new i("UpdateNumber_"+e);
        t.layer=this.node.layer,t.addComponent(r).setContentSize(36,37),t.setPosition(-202,18,1);
        var n=t.addComponent(c);
        return n.string=e+1+".",n.fontSize=30,n.lineHeight=37,n.color=new s(70,42,22,255),n.horizontalAlign=c.HorizontalAlign.RIGHT,n.verticalAlign=c.VerticalAlign.CENTER,n.enableWrapText=!1,n.overflow=c.Overflow.SHRINK,t
    }
    createUpdateTitle(e,t) {
        var n=new i("UpdateTitle_"+t);
        n.layer=this.node.layer,n.addComponent(r).setContentSize(470,38),n.setPosition(58,18,1);
        var o=n.addComponent(c);
        return o.string=e,o.fontSize=30,o.lineHeight=37,o.color=new s(70,42,22,255),o.horizontalAlign=c.HorizontalAlign.LEFT,o.verticalAlign=c.VerticalAlign.CENTER,o.enableWrapText=!1,o.overflow=c.Overflow.SHRINK,n
    }
    createUpdateBody(e,t) {
        var n=new i("UpdateBody_"+t);
        n.layer=this.node.layer,n.addComponent(r).setContentSize(480,58),n.setPosition(58,-30,1);
        var o=n.addComponent(c);
        return o.string=e,o.fontSize=23,o.lineHeight=27,o.color=new s(96,70,46,255),o.horizontalAlign=c.HorizontalAlign.LEFT,o.verticalAlign=c.VerticalAlign.TOP,o.enableWrapText=!0,o.overflow=c.Overflow.CLAMP,n
    }
    createCloseButton() {
        var e=new i(A);
        e.layer=this.node.layer,e.addComponent(r).setContentSize(276,86),e.setPosition(0,-423,2);
        var t=e.addComponent(l);
        t.sizeMode=l.SizeMode.CUSTOM,t.type=l.Type.SLICED;
        var n=e.addComponent(C);
        n.transition=C.Transition.SCALE,n.zoomScale=.94;
        var o=new i("CloseLabel");
        o.layer=this.node.layer,o.addComponent(r).setContentSize(276,86);
        var a=o.addComponent(c);
        return a.string="关闭",a.fontSize=43,a.lineHeight=55,a.color=new s(64,42,24,255),a.horizontalAlign=c.HorizontalAlign.CENTER,a.verticalAlign=c.VerticalAlign.CENTER,a.overflow=c.Overflow.SHRINK,e.addChild(o),e
    }
    applyBackgroundFrame(e) {
        this.setSlicedFrame(this.node.getChildByPath("ContentRoot/"+z),e),this.setSlicedFrame(this.node.getChildByPath("ContentRoot/CloseButton"),e)
    }
    applyImmortalDecorFrame(e) {
        var t,n=null==(t=this.node.getChildByPath("ContentRoot/ImmortalDecor"))?void 0:t.getComponent(l);
        n&&(n.spriteFrame=e,n.sizeMode=l.SizeMode.CUSTOM)
    }
    setSlicedFrame(e,t) {
        var n=null==e?void 0:e.getComponent(l);
        if(n){
            n.spriteFrame=t,n.type=l.Type.SLICED,n.sizeMode=l.SizeMode.CUSTOM;
            var o=null==e?void 0:e.getChildByName(w);
            o&&(o.active=!1)
        }
    }
    loadSpriteFrame(e,t) {
        e&&u.loadSpriteFrame(e,(function(n,o){
            !n&&o&&t.node.isValid?t.spriteFrame=o:console.warn("[GameAnnouncementPopupController] Failed to load sprite: "+e,n)
        }))
    }
    bindButton(e,t) {
        var n=null==e?void 0:e.getComponent(C);
        n&&(m(n.node,C.EventType.CLICK,t,this),n.node.on(C.EventType.CLICK,t,this))
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
}

const n = GameAnnouncementPopupController;
