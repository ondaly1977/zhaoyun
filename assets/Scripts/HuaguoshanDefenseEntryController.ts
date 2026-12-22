// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseEntryController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Button, Label, Color, Node, UITransform, Sprite, Vec3, Component } from 'cc';
import { AppStartupPreloader } from './AppStartupPreloader';
import { RunFlowController } from './RunFlowController';
import { AudioManager } from './AudioManager';
import { HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER } from './BattleModeConstants';
import { isHuaguoshanDefenseEnabled } from './ReleaseFeatureFlags';
import { HuaguoshanDefenseUnlockService } from './HuaguoshanDefenseUnlockService';
import { StaminaService } from './StaminaService';
import { safeOff, getNodeChildCount } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';
import { GlobalFontManager } from './GlobalFontManager';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupService } from './PopupService';
import { ToastService } from './ToastService';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const e = asyncToGenerator;
const o = regeneratorRuntime;
const a = _decorator;
const r = Button;
const s = Label;
const l = Color;
const u = Node;
const d = UITransform;
const h = Sprite;
const c = Vec3;
const p = Component;
const f = AppStartupPreloader;
const g = RunFlowController;
const C = AudioManager;
const m = HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER;
const v = isHuaguoshanDefenseEnabled;
const y = HuaguoshanDefenseUnlockService;
const S = StaminaService;
const B = safeOff;
const N = getNodeChildCount;
const b = ResourceLoadCache;
const E = GlobalFontManager;
const T = isEditorPrefabEditing;
const x = PopupService;
const L = ToastService;

var w;
var I = a.ccclass;
var H = "HuaguoshanDefenseButton";
var P = "Label";
var z = "CountLabel";
var F = "HuaguoshanDefenseInfoButton";
var M = 368;
var A = .88;

export const HUAGUOSHAN_DEFENSE_BUTTON_NODE = "HuaguoshanDefenseButton";

@ccclass('HuaguoshanDefenseEntryController')
export class HuaguoshanDefenseEntryController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.buttonNode=null,this.infoButtonNode=null,this.entering=!1,this.refreshTimerSeconds=0,this.staminaPresentation=null,this.onTap=function(){
            C.playClickSfx(),!t.entering&&v()&&t.isUnlocked()&&t.startHuaguoshanDefenseRun(t.getButtonWorldPosition())
        },this.onInfoTap=function(){
            C.playClickSfx(),!t.entering&&v()&&t.isUnlocked()&&x.openHuaguoshanDefenseIntroPopup(t.node,{
                onStartChallenge:function(n){
                    return t.startHuaguoshanDefenseRun(n)
                },onClose:function(){
                    return t.refresh()
                }
            })
        }
    }
    setupStaminaPresentation(n) {
        this.staminaPresentation=n
    }
    start() {
        T()||(this.buttonNode=this.ensureButton(),this.infoButtonNode=this.ensureInfoButton(this.buttonNode),this.bindButton(),this.bindInfoButton(),this.refresh(),this.showUnlockNoticeOnce())
    }
    onDestroy() {
        B(this.buttonNode,r.EventType.CLICK,this.onTap,this),B(this.infoButtonNode,r.EventType.CLICK,this.onInfoTap,this)
    }
    update(n) {
        this.refreshTimerSeconds+=Math.max(0,n),this.refreshTimerSeconds<1||(this.refreshTimerSeconds=0,this.refresh())
    }
    refresh() {
        var n,t,e,o,i=this.buttonNode;
        if(null!=i&&i.isValid){
            var a;
            if(!v())return i.active=!1,void(null!=(a=this.infoButtonNode)&&a.isValid&&(this.infoButtonNode.active=!1));
            var u=y.isEntryVisible();
            if(i.active=u,null!=(n=this.infoButtonNode)&&n.isValid&&(this.infoButtonNode.active=u),u){
                var d=this.isUnlocked(),h=i.getComponent(r);
                h&&(h.interactable=!this.entering&&d);
                var c=null==(t=this.infoButtonNode)?void 0:t.getComponent(r);
                c&&(c.interactable=!this.entering&&d);
                var p=null==(e=i.getChildByName(P))?void 0:e.getComponent(s);
                p&&(p.string=d?"花果山擂台赛":"第 "+m+" 关开启",p.color=d?new l(255,246,206,255):new l(198,198,198,255),E.applyToLabel(p));
                var f=null==(o=i.getChildByName(z))?void 0:o.getComponent(s);
                f&&(f.node.active=!1,f.string="")
            }
        }
    }
    ensureButton() {
        var n,t,e,o,i,a,p,f,g,C,m,v,y,S=this,B=this.node.getChildByName(H);
        null!=(n=B)&&n.isValid||((B=new u(H)).layer=this.node.layer,this.node.addChild(B)),(null!=(t=B.getComponent(d))?t:B.addComponent(d)).setContentSize(M,95);
        var T=null!=(e=B.getComponent(r))?e:B.addComponent(r);
        T.transition=r.Transition.SCALE,T.zoomScale=1.04;
        var x=null!=(o=B.getComponent(h))?o:B.addComponent(h);
        x.sizeMode=h.SizeMode.RAW,x.type=h.Type.SIMPLE,x.trim=!1,b.loadSpriteFrame("textures/ui/common/pic_hgs_btn/spriteFrame",(function(n,t){
            var e;
            !n&&t&&null!=(e=B)&&e.isValid?(x.spriteFrame=t,S.applyButtonLayout(B,t.originalSize.width,t.originalSize.height)):console.warn("[HuaguoshanDefenseEntryController] Failed to load button background.",n)
        })),this.removeFlag(B,"LeftFlag"),this.removeFlag(B,"RightFlag");
        var L=B.getChildByName(P);
        null!=(i=L)&&i.isValid||((L=new u(P)).layer=B.layer,B.addChild(L)),L.setSiblingIndex(Math.max(0,N(B)-1)),(null!=(a=L.getComponent(d))?a:L.addComponent(d)).setContentSize(340,64),L.setPosition(new c(0,0,0));
        var w=null!=(p=L.getComponent(s))?p:L.addComponent(s);
        w.fontSize=44,w.lineHeight=48,w.horizontalAlign=s.HorizontalAlign.CENTER,w.verticalAlign=s.VerticalAlign.CENTER,w.enableWrapText=!1,w.overflow=s.Overflow.SHRINK,w.enableOutline=!0,w.outlineColor=l.BLACK,w.outlineWidth=5,E.applyToLabel(w);
        var I=B.getChildByName(z);
        null!=(f=I)&&f.isValid||((I=new u(z)).layer=B.layer,B.addChild(I)),I.setSiblingIndex(Math.max(0,N(B)-1)),(null!=(g=I.getComponent(d))?g:I.addComponent(d)).setContentSize(340,38),I.setPosition(new c(0,-3325/128,0));
        var F=null!=(C=I.getComponent(s))?C:I.addComponent(s);
        F.fontSize=26,F.lineHeight=30,F.horizontalAlign=s.HorizontalAlign.CENTER,F.verticalAlign=s.VerticalAlign.CENTER,F.enableWrapText=!1,F.overflow=s.Overflow.SHRINK,F.enableOutline=!0,F.outlineColor=l.BLACK,F.outlineWidth=3,E.applyToLabel(F);
        var A=null==(m=x.spriteFrame)?void 0:m.originalSize;
        return this.applyButtonLayout(B,null!=(v=null==A?void 0:A.width)?v:M,null!=(y=null==A?void 0:A.height)?y:95),B.setSiblingIndex(Math.max(0,N(this.node)-1)),B
    }
    applyButtonLayout(n,t,e) {
        var o,i,a,r,s=Math.max(1,t),l=Math.max(1,e),u=s*A,h=l*A,p=l/128;
        (null!=(o=n.getComponent(d))?o:n.addComponent(d)).setContentSize(s,l),n.setScale(A,A,1);
        var f=n.getChildByName(P),g=null==f?void 0:f.getComponent(d);
        f&&g&&(g.setContentSize(Math.max(1,s-28),64),f.setPosition(new c(0,0,f.position.z)));
        var C=n.getChildByName(z),m=null==C?void 0:C.getComponent(d);
        C&&m&&(m.setContentSize(Math.max(1,s-28),38),C.setPosition(new c(0,-35*p,C.position.z)));
        var v=this.node.getChildByName("StartButton"),y=null==v?void 0:v.getComponent(d),S=Math.abs(null!=(i=null==v?void 0:v.scale.y)?i:1),B=(null!=(a=null==y?void 0:y.height)?a:90)*S,N=null!=(r=null==v?void 0:v.position)?r:c.ZERO;
        n.setPosition(new c(N.x,N.y+.5*B+.5*h+18,N.z)),this.applyInfoButtonLayout(n,u)
    }
    ensureInfoButton(n) {
        var t,e,o,i,a,s=this.node.getChildByName(F);
        null!=(t=s)&&t.isValid||((s=new u(F)).layer=this.node.layer,this.node.addChild(s)),(null!=(e=s.getComponent(d))?e:s.addComponent(d)).setContentSize(50,50),this.infoButtonNode=s;
        var l=null!=(o=s.getComponent(r))?o:s.addComponent(r);
        l.transition=r.Transition.SCALE,l.zoomScale=1.08;
        var c=null!=(i=s.getComponent(h))?i:s.addComponent(h);
        c.sizeMode=h.SizeMode.CUSTOM,c.type=h.Type.SIMPLE,c.trim=!1,b.loadSpriteFrame("textures/ui/common/info/spriteFrame",(function(n,t){
            var e;
            !n&&t&&null!=(e=s)&&e.isValid?c.spriteFrame=t:console.warn("[HuaguoshanDefenseEntryController] Failed to load info icon.",n)
        }));
        var p=n.getComponent(d);
        return this.applyInfoButtonLayout(n,(null!=(a=null==p?void 0:p.width)?a:M)*Math.abs(n.scale.x||A)),s.setSiblingIndex(Math.max(0,N(this.node)-1)),s
    }
    applyInfoButtonLayout(n,t) {
        var e=this.infoButtonNode;
        null!=e&&e.isValid&&(e.layer=this.node.layer,e.setPosition(new c(n.position.x-.5*t-12-25,n.position.y,n.position.z)),e.setSiblingIndex(Math.max(0,N(this.node)-1)))
    }
    removeFlag(n,t) {
        var e=n.getChildByName(t);
        null!=e&&e.isValid&&e.destroy()
    }
    bindButton() {
        var n,t=null==(n=this.buttonNode)?void 0:n.getComponent(r);
        t&&(B(t.node,r.EventType.CLICK,this.onTap,this),t.node.on(r.EventType.CLICK,this.onTap,this))
    }
    bindInfoButton() {
        var n,t=null==(n=this.infoButtonNode)?void 0:n.getComponent(r);
        t&&(B(t.node,r.EventType.CLICK,this.onInfoTap,this),t.node.on(r.EventType.CLICK,this.onInfoTap,this))
    }
    startHuaguoshanDefenseRun(_a0) {
        var n=e(o().mark((function n(t){
            var e,i,a=this;
            return o().wrap((function(n){
                for(; ;
                )switch(n.prev=n.next){
                    case 0:if(!this.entering&&v()&&this.isUnlocked()){
                        n.next=2;
                        break
                    }return n.abrupt("return");
                    case 2:if(this.entering=!0,this.refresh(),S.consumeStartCost()){
                        n.next=9;
                        break
                    }return this.entering=!1,this.refresh(),this.staminaPresentation?this.staminaPresentation.showInsufficient(t):x.openStaminaPopup(this.node,{
                        onClose:function(){
                            return a.refresh()
                        }
                    }),n.abrupt("return");
                    case 9:return n.prev=9,i=Promise.resolve(null==(e=this.staminaPresentation)?void 0:e.playCost(t)).catch((function(n){
                        console.warn("[HuaguoshanDefenseEntryController] Failed to play stamina cost presentation.",n)
                    })),n.next=13,Promise.all([f.preloadHuaguoshanBattleEntry(),i]);
                    case 13:return n.next=15,g.startBattle("huaguoshanDefense");
                    case 15:n.next=23;
                    break;
                    case 17:n.prev=17,n.t0=n.catch(9),S.add(S.startCost),this.entering=!1,this.refresh(),console.error("[HuaguoshanDefenseEntryController] Failed to enter mode.",n.t0);
                    case 23:case"end":return n.stop()
                }
            }),n,this,[[9,17]])
        })));

        return n.apply(this,arguments)
    }
    getButtonWorldPosition() {
        var n;
        return null!=(n=this.buttonNode)&&n.isValid?this.buttonNode.getWorldPosition().clone():this.node.getWorldPosition().clone()
    }
    isUnlocked() {
        return y.isUnlocked()
    }
    showUnlockNoticeOnce() {
        v()&&y.consumePendingUnlockNotice()&&L.show("花果山已解锁！")
    }
}

const i = HuaguoshanDefenseEntryController;
