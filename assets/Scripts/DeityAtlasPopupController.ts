// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DeityAtlasPopupController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Color, Node, instantiate, UITransform, Vec3, Label, Sprite, Button, view, BlockInputEvents, Tween, Graphics, tween, UIOpacity, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleItemTipsView } from './BattleItemTipsView';
import { getNodeChildren, safeOff } from './NodeChildren';
import { applySpriteFrameAspectFit } from './SpriteFrameFit';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupMask } from './PopupMask';
import { UIPrefabPaths } from './UIPrefabPaths';
import { ResourceLoadCache } from './ResourceLoadCache';
import { isDeityUpgradeSystemEnabled } from './ReleaseFeatureFlags';
import { COIN2_CHANGED_EVENT, Coin2Service } from './Coin2Service';
import { DEITY_LEVELS_CHANGED_EVENT, DeityUpgradeService } from './DeityUpgradeService';
import { GlobalEventBus } from './EventBus';
import { GlobalFontManager } from './GlobalFontManager';
import { hideLobbyRedPointNotice, showLobbyRedPointNotice } from './LobbyRedPointNotice';
import { normalizeBattleDeityId, getBattleDeityEffectComparisonDisplay, getBattleDeityUpgradeCost, getBattleDeityMaxLevel } from './BattleDeityUpgradeData';
import { BATTLE_DEITY_OPTIONS, getBattleDeityRoleColor } from './BattleDeitySelectionData';
const { ccclass, property } = _decorator;

const i = inheritsLoose;
const n = initializerDefineProperty;
const o = assertThisInitialized;
const a = createForOfIteratorHelperLoose;
const r = cclegacy;
const l = _decorator;
const s = Color;
const d = Node;
const u = instantiate;
const c = UITransform;
const p = Vec3;
const h = Label;
const f = Sprite;
const C = Button;
const y = view;
const g = BlockInputEvents;
const D = Tween;
const m = Graphics;
const v = tween;
const T = UIOpacity;
const w = Component;
const b = AudioManager;
const S = BattleItemTipsView;
const P = getNodeChildren;
const E = safeOff;
const L = applySpriteFrameAspectFit;
const z = isEditorPrefabEditing;
const B = PopupMask;
const U = UIPrefabPaths;
const x = ResourceLoadCache;
const I = isDeityUpgradeSystemEnabled;
const R = COIN2_CHANGED_EVENT;
const A = Coin2Service;
const O = DEITY_LEVELS_CHANGED_EVENT;
const F = DeityUpgradeService;
const M = GlobalEventBus;
const N = GlobalFontManager;
const V = hideLobbyRedPointNotice;
const H = showLobbyRedPointNotice;
const _ = normalizeBattleDeityId;
const k = getBattleDeityEffectComparisonDisplay;
const K = getBattleDeityUpgradeCost;
const X = getBattleDeityMaxLevel;
const G = BATTLE_DEITY_OPTIONS;
const W = getBattleDeityRoleColor;

var q;
var j;
var Y;
var Z;
var J;
var Q;
var $;
var ee;
var te;
var ie = l.ccclass;
var ne = l.property;
var oe = "LevelLabel";
var ae = "UpgradeRedPoint";
var re = "textures/ui/common/coin2/spriteFrame";
var le = 238;
var se = "DetailUpgradeArrowLayer";
var de = [{x:-132,y:-42,size:30,rise:72,driftX:-14,delay:0,duration:.78},{x:-96,y:46,size:44,rise:96,driftX:-8,delay:.04,duration:.88},{x:-54,y:-86,size:36,rise:84,driftX:10,delay:.09,duration:.82},{x:-10,y:72,size:52,rise:118,driftX:-6,delay:.02,duration:.96},{x:38,y:-72,size:34,rise:78,driftX:12,delay:.12,duration:.8},{x:88,y:36,size:46,rise:104,driftX:8,delay:.06,duration:.9},{x:128,y:-30,size:32,rise:88,driftX:16,delay:.15,duration:.84},{x:-142,y:18,size:40,rise:112,driftX:-18,delay:.18,duration:.94},{x:0,y:-112,size:38,rise:90,driftX:0,delay:.2,duration:.86},{x:144,y:22,size:50,rise:126,driftX:18,delay:.1,duration:1.02}];
var ue = 113;
var ce = new s(255,255,255,255);
var pe = new s(116,62,20,255);
var he = new s(70,210,75,255);

@ccclass('DeityAtlasPopupController')
export class DeityAtlasPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(Node)
    screenDim: Node = null;
    @property(Node)
    contentRoot: Node = null;
    @property(Node)
    contentBounds: Node = null;
    constructor() {
        super();
        const t = this;
        this.closeCallback=null,this.detailRoot=null,this.selectedDetailDeityId=null,this.isProcessingUpgradeTap=!1,this.deityLevelsChangedHandler=function(){
            t.isProcessingUpgradeTap||(t.refresh(),t.refreshDetailIfOpen())
        },this.coin2ChangedHandler=function(){
            t.isProcessingUpgradeTap||(t.refresh(),t.refreshDetailIfOpen())
        },this.itemTipsView=new S({
            getEffectRoot:function(){
                return t.node
            },ensureTransform:function(e,i,n){
                return t.ensureTransform(e,i,n)
            },getNodeChildCount:function(e){
                return P(null!=e?e:null).length
            },tipsPrefabPath:U.popups.battleItemTips,onDismiss:function(){

            }
        })
    }
    setup(e) {
        var t;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null
    }
    start() {
        var e,t;
        z()||(this.screenDim=B.ensure(this.node),this.bindButton(this.screenDim,this.onClose),this.bindButton(this.node.getChildByName("CloseButton"),this.onClose),null==(e=this.contentRoot)||e.on(d.EventType.TOUCH_START,this.stopTouchPropagation,this),null==(t=this.contentRoot)||t.on(d.EventType.TOUCH_END,this.stopTouchPropagation,this),I()&&(M.on(O,this.deityLevelsChangedHandler),M.on(R,this.coin2ChangedHandler)),this.refresh())
    }
    onDestroy() {
        this.itemTipsView.dispose(),M.off(O,this.deityLevelsChangedHandler),M.off(R,this.coin2ChangedHandler),E(this.contentRoot,d.EventType.TOUCH_START,this.stopTouchPropagation,this),E(this.contentRoot,d.EventType.TOUCH_END,this.stopTouchPropagation,this),this.destroyDetailRoot()
    }
    onClose() {
        var e;
        b.playClickSfx(),null==(e=this.closeCallback)||e.call(this),this.closeCallback=null,this.node.removeFromParent(),this.node.destroy()
    }
    refresh() {
        var e=this;
        this.contentBounds&&x.loadPrefab(U.items.deityAtlasCard,(function(t,i){
            var n;
            if(null!=(n=e.contentBounds)&&n.isValid)if(!t&&i){
                for(var o,r=a(P(e.contentBounds)); !(o=r()).done;
                ){
                    o.value.destroy()
                }G.forEach((function(t,n){
                    var o=u(i);
                    o.name="DeityCard_"+t.id,e.contentBounds.addChild(o),e.layoutCard(o,n),e.refreshCard(o,t),e.bindCardTap(o,t)
                }))
            }else console.warn("[DeityAtlasPopupController] Failed to load deity atlas card prefab.",t)
        }))
    }
    layoutCard(e,t) {
        var i,n,o,a=null==(i=this.contentBounds)?void 0:i.getComponent(c),r=null!=(n=null==a?void 0:a.contentSize.width)?n:0,l=null!=(o=null==a?void 0:a.contentSize.height)?o:0,s=t%4,d=Math.floor(t/4),u=-r/2+0+77,h=l/2-0-113;
        e.setPosition(new p(u+170*s,h-250*d,0))
    }
    refreshCard(e,t) {
        var i,n,o,a,r=null==(i=e.getChildByName("NameLabel"))?void 0:i.getComponent(h);
        r&&(r.node.setPosition(new p(0,-82,0)),null==(a=r.node.getComponent(c))||a.setContentSize(150,54),r.string=t.name,r.fontSize=38,r.lineHeight=44,r.enableWrapText=!1,r.overflow=h.Overflow.SHRINK);
        var l=null==(n=e.getChildByName("RoleLabel"))?void 0:n.getComponent(h);
        if(l){
            l.string=t.roleLabel;
            var d=W(t.roleLabel);
            l.color=new s(d.r,d.g,d.b,255)
        }this.refreshCardLevel(e,t),this.refreshCardUpgradeRedPoint(e,t);
        var u=null==(o=e.getChildByName("IconSprite"))?void 0:o.getComponent(f);
        u&&x.loadSpriteFrame(t.iconPath,(function(e,i){
            u.node.isValid&&(!e&&i?L(u,i,132,132):console.warn("[DeityAtlasPopupController] Failed to load deity icon: "+t.iconPath,e))
        }))
    }
    refreshCardLevel(e,t) {
        var i,n=e.getChildByName(oe);
        if(I()){
            var o=null!=n?n:new d(oe);
            n||e.addChild(o),o.setPosition(new p(0,-42,0)),this.ensureTransform(o,96,34);
            var a=null!=(i=o.getComponent(h))?i:o.addComponent(h);
            a.string="Lv."+F.getLevel(t.id),a.fontSize=25,a.lineHeight=34,a.horizontalAlign=h.HorizontalAlign.CENTER,a.verticalAlign=h.VerticalAlign.CENTER,a.enableWrapText=!1,a.overflow=h.Overflow.SHRINK,a.color=he,a.enableOutline=!0,a.outlineColor=s.BLACK,a.outlineWidth=3,N.applyToLabel(a)
        }else null==n||n.destroy()
    }
    refreshCardUpgradeRedPoint(e,t) {
        I()&&F.canUpgrade(t.id)?H(e,{
            nodeName:ae,spritePath:"textures/ui/common/redpoint/spriteFrame",size:24,x:-59,y:95,warningContext:"DeityAtlasPopupController/CardUpgrade"
        }):V(e,ae)
    }
    onDeityCardTap(e,t) {
        I()?(b.playClickSfx(),this.showDeityDetail(t)):this.showDeityTips(e,t)
    }
    bindCardTap(e,t) {
        var i,n=this,o=null!=(i=e.getComponent(C))?i:e.addComponent(C);
        o.transition=C.Transition.SCALE,o.zoomScale=1.04,e.on(d.EventType.TOUCH_END,(function(i){
            i.propagationStopped=!0,n.onDeityCardTap(e,t)
        }),this)
    }
    showDeityTips(e,t) {
        b.playClickSfx(),this.itemTipsView.show(this.buildTipsData(t),e.worldPosition)
    }
    showDeityDetail(e) {
        this.selectedDetailDeityId=e.id,this.destroyDetailRoot();
        var t=y.getVisibleSize(),i=t.width||720,n=t.height||1280,o=new d("DeityUpgradeDetailRoot");
        this.detailRoot=o,this.ensureTransform(o,i,n),o.addComponent(g),o.on(d.EventType.TOUCH_START,this.stopTouchPropagation,this),o.on(d.EventType.TOUCH_END,this.stopTouchPropagation,this),this.node.addChild(o),this.createDetailDim(o,i,n),this.createDetailCoin2Balance(o),this.createDetailTitle(o,e),this.createDetailFrame(o),this.createDetailIcon(o,e),this.createDetailLevel(o,e),this.createDetailEffectText(o,e),this.createDetailUpgradeButton(o,e),this.createDetailArrows(o,e),this.createDetailCloseButton(o)
    }
    refreshDetailIfOpen() {
        var e,t=_(this.selectedDetailDeityId);
        if(t&&null!=(e=this.detailRoot)&&e.isValid){
            var i=G.find((function(e){
                return e.id===t
            }));
            i&&this.showDeityDetail(i)
        }
    }
    destroyDetailRoot() {
        var e;
        if(null!=(e=this.detailRoot)&&e.isValid){
            var t=this.detailRoot.getChildByName("DetailIcon");
            null!=t&&t.isValid&&D.stopAllByTarget(t),this.detailRoot.off(d.EventType.TOUCH_START,this.stopTouchPropagation,this),this.detailRoot.off(d.EventType.TOUCH_END,this.stopTouchPropagation,this),this.detailRoot.destroy()
        }this.detailRoot=null
    }
    createDetailDim(e,t,i) {
        var n=new d("DetailDim");
        this.ensureTransform(n,t,i);
        var o=n.addComponent(m);
        o.fillColor=new s(0,0,0,205),o.rect(-t/2,-i/2,t,i),o.fill(),e.addChild(n)
    }
    createDetailCoin2Balance(e) {
        var t=new d("DetailCoin2Balance");
        this.ensureTransform(t,190,58),t.setPosition(new p(-224,515,0));
        var i=new d("Coin2BalanceBar");
        this.ensureTransform(i,180,56);
        var n=i.addComponent(f);
        n.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame("textures/ui/common/bg_black01/spriteFrame",(function(e,t){
            i.isValid&&!e&&t&&(n.spriteFrame=t)
        })),t.addChild(i);
        var o=new d("Coin2Icon");
        this.ensureTransform(o,50,50),o.setPosition(new p(-62,0,0));
        var a=o.addComponent(f);
        a.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame(re,(function(e,t){
            o.isValid&&!e&&t&&L(a,t,50,50)
        })),t.addChild(o),this.createLabel(t,"Coin2BalanceLabel",""+A.getCurrent(),34,0,92,58,34,ce,4),e.addChild(t)
    }
    createDetailTitle(e,t) {
        this.createLabel(e,"DetailTitle",t.name,0,366,420,86,64,ce,4)
    }
    createDetailFrame(e) {
        var t=new d("DetailFrame");
        this.ensureTransform(t,548,670),t.setPosition(new p(0,-33,0));
        var i=t.addComponent(f);
        i.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame("textures/ui/popups/bg_Immortal/spriteFrame",(function(e,n){
            t.isValid&&!e&&n&&(i.spriteFrame=n)
        })),e.addChild(t)
    }
    createDetailIcon(e,t) {
        var i=new d("DetailIcon");
        this.ensureTransform(i,le,le),i.setPosition(new p(0,112,0));
        var n=i.addComponent(f);
        n.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame(t.iconPath,(function(e,t){
            i.isValid&&!e&&t&&L(n,t,le,le)
        })),e.addChild(i),this.startDetailIconFloat(i)
    }
    startDetailIconFloat(e) {
        D.stopAllByTarget(e);
        var t=e.position.clone();
        v(e).repeatForever(v().to(.86,{
            position:new p(t.x,t.y+8,t.z)
        },{
            easing:"sineInOut"
        }).to(.86,{
            position:new p(t.x,t.y-4,t.z)
        },{
            easing:"sineInOut"
        })).start()
    }
    createDetailLevel(e,t) {
        var i=F.getLevel(t.id);
        this.createLabel(e,"DetailLevel","Lv."+i,0,-28,230,64,50,ce,4)
    }
    createDetailEffectText(e,t) {
        var i=k(t.id,F.getLevel(t.id));
        this.createLabel(e,"DetailEffectTitle",i.title,0,-128,496,42,28,new s(58,40,24,255),0),this.createDetailEffectLabel(e,this.buildDetailEffectText(i.lines))
    }
    createDetailUpgradeButton(e,t) {
        var i=this,n=F.getLevel(t.id),o=K(t.id,n),a=A.getCurrent(),r=null!==o&&a>=o&&n<X(),l=new d("DetailUpgradeButton");
        this.ensureTransform(l,310,ue),l.setPosition(new p(0,-480,0));
        var u=l.addComponent(f);
        u.sizeMode=f.SizeMode.CUSTOM,u.type=f.Type.SLICED,x.loadSpriteFrame("textures/ui/popups/btn01/spriteFrame",(function(e,t){
            l.isValid&&!e&&t&&(u.spriteFrame=t)
        }));
        var c=l.addComponent(C);
        if(c.interactable=null!==o,c.transition=C.Transition.SCALE,c.zoomScale=1.04,l.on(C.EventType.CLICK,(function(){
            return i.onUpgradeTap(t)
        })),e.addChild(l),null!==o){
            var h=new d("UpgradeButtonContent");
            this.ensureTransform(h,230,ue),h.setPosition(p.ZERO),l.addChild(h),this.createLabel(h,"UpgradeLabel","升级",-74,0,82,ue,40,ce,4);
            var y=new d("CoinIcon");
            this.ensureTransform(y,50,50),y.setPosition(new p(4,0,0));
            var g=y.addComponent(f);
            g.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame(re,(function(e,t){
                y.isValid&&!e&&t&&L(g,t,50,50)
            })),h.addChild(y),this.createLabel(h,"CostLabel",""+o,72,0,86,ue,44,r?ce:new s(255,122,112,255),4)
        }else this.createLabel(l,"MaxLabel","已满级",0,0,286,ue,42,ce,4)
    }
    onUpgradeTap(e) {
        var t=this;
        this.isProcessingUpgradeTap=!0;
        var i=function(){
            try{
                return F.upgrade(e.id)
            }finally{
                t.isProcessingUpgradeTap=!1
            }
        }();
        i.success||b.playClickSfx(),i.success||"insufficient_coin2"!==i.status?(i.success&&b.playLevelupSfx(),this.refresh(),this.showDeityDetail(e),i.success&&this.playDetailUpgradeFeedback()):this.showDetailToast("玉酒不足")
    }
    playDetailUpgradeFeedback() {
        var e,t=this.detailRoot,i=null!=(e=null==t?void 0:t.getChildByName("DetailIcon"))?e:null;
        null!=t&&t.isValid&&null!=i&&i.isValid&&(this.playDetailIconUpgradeScale(i),this.playDetailUpgradeArrows(t))
    }
    playDetailIconUpgradeScale(e) {
        var t=this;
        D.stopAllByTarget(e),e.setPosition(new p(0,112,0)),e.setScale(p.ONE),v(e).to(.12,{
            scale:new p(1.18,1.18,1)
        },{
            easing:"backOut"
        }).to(.1,{
            scale:new p(.96,.96,1)
        },{
            easing:"quadInOut"
        }).to(.12,{
            scale:p.ONE
        },{
            easing:"quadOut"
        }).call((function(){
            e.isValid&&t.startDetailIconFloat(e)
        })).start()
    }
    playDetailUpgradeArrows(e) {
        var t,i=this;
        null==(t=e.getChildByName(se))||t.destroy();
        var n=new d(se);
        this.ensureTransform(n,568,568),n.setPosition(p.ZERO),e.addChild(n),x.loadSpriteFrame("textures/battle/effects/arrow/spriteFrame",(function(e,t){
            if(n.isValid){
                if(e||!t)return console.warn("[DeityAtlasPopupController] Failed to load deity upgrade arrow sprite frame.",e),void n.destroy();
                for(var o=0; o<de.length;
                o+=1)i.createDetailUpgradeArrow(n,t,de[o],o);
                var a=de.reduce((function(e,t){
                    return Math.max(e,t.delay+t.duration)
                }),0);
                i.scheduleOnce((function(){
                    n.isValid&&n.destroy()
                }),a+.1)
            }
        }))
    }
    createDetailUpgradeArrow(e,t,i,n) {
        var o=new d("DetailUpgradeArrow_"+n),a=i.size,r=Math.round(1.58*i.size);
        this.ensureTransform(o,a,r),o.setPosition(new p(i.x,112+i.y,0)),o.setScale(new p(.82,.82,1));
        var l=o.addComponent(f);
        l.sizeMode=f.SizeMode.CUSTOM,L(l,t,a,r);
        var s=o.addComponent(T);
        s.opacity=0,e.addChild(o);
        var u=o.position.clone(),c=new p(u.x+.35*i.driftX,u.y+.42*i.rise,0),h=new p(u.x+i.driftX,u.y+i.rise,0),C=Math.max(.2,i.duration-.14);
        v(o).delay(i.delay).to(.14,{
            position:c,scale:new p(1.08,1.08,1)
        },{
            easing:"quadOut"
        }).to(C,{
            position:h,scale:new p(.9,.9,1)
        },{
            easing:"sineOut"
        }).call((function(){
            o.isValid&&o.destroy()
        })).start(),v(s).delay(i.delay).to(.12,{
            opacity:230
        },{
            easing:"quadOut"
        }).delay(Math.max(0,i.duration-.34)).to(.22,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    showDetailToast(e) {
        var t,i=this.detailRoot;
        if(null!=i&&i.isValid){
            null==(t=i.getChildByName("DetailToast"))||t.destroy();
            var n=new d("DetailToast");
            this.ensureTransform(n,260,48),n.setPosition(new p(0,-390,0)),this.createLabel(n,"ToastLabel",e,0,0,260,48,30,new s(255,104,92,255),4),i.addChild(n),this.scheduleOnce((function(){
                n.isValid&&n.destroy()
            }),1.1)
        }
    }
    createDetailArrows(e,t) {
        var i=this,n=Math.max(0,G.findIndex((function(e){
            return e.id===t.id
        }))),o=G[(n-1+G.length)%G.length],a=G[(n+1)%G.length];
        this.createDetailArrow(e,"PreviousDeityButton",-322,-184,!1,(function(){
            return i.switchDetailDeity(o)
        })),this.createDetailArrow(e,"NextDeityButton",322,-184,!0,(function(){
            return i.switchDetailDeity(a)
        }))
    }
    createDetailArrow(e,t,i,n,o,a) {
        var r=new d(t);
        this.ensureTransform(r,41,69),r.setPosition(new p(i,n,0));
        var l=r.addComponent(f);
        l.sizeMode=f.SizeMode.CUSTOM,o&&r.setScale(new p(-1,1,1)),x.loadSpriteFrame("textures/ui/popups/arrow01/spriteFrame",(function(e,t){
            r.isValid&&!e&&t&&(l.spriteFrame=t)
        })),r.addComponent(C),r.on(C.EventType.CLICK,(function(){
            b.playClickSfx(),a()
        })),e.addChild(r)
    }
    switchDetailDeity(e) {
        this.showDeityDetail(e)
    }
    createDetailCloseButton(e) {
        var t=this,i=new d("DetailCloseButton");
        this.ensureTransform(i,84,90),i.setPosition(new p(304,420,0));
        var n=i.addComponent(f);
        n.sizeMode=f.SizeMode.CUSTOM,x.loadSpriteFrame("textures/ui/popups/close/spriteFrame",(function(e,t){
            i.isValid&&!e&&t&&L(n,t,84,90)
        }));
        var o=i.addComponent(C);
        o.transition=C.Transition.SCALE,o.zoomScale=.94,i.on(C.EventType.CLICK,(function(){
            b.playClickSfx(),t.selectedDetailDeityId=null,t.destroyDetailRoot()
        })),e.addChild(i)
    }
    createLabel(e,t,i,n,o,a,r,l,u,c) {
        var f=new d(t);
        this.ensureTransform(f,a,r),f.setPosition(new p(n,o,0));
        var C=f.addComponent(h);
        return C.string=i,C.fontSize=l,C.lineHeight=Math.max(r,l+8),C.horizontalAlign=h.HorizontalAlign.CENTER,C.verticalAlign=h.VerticalAlign.CENTER,C.enableWrapText=!1,C.overflow=h.Overflow.SHRINK,C.color=u,c>0&&(C.enableOutline=!0,C.outlineColor=s.BLACK,C.outlineWidth=c),N.applyToLabel(C),e.addChild(f),C
    }
    createDetailEffectLabel(e,t) {
        var i=new d("DetailEffectText");
        this.ensureTransform(i,496,194),i.setPosition(new p(0,-251,0));
        var n=i.addComponent(h);
        return n.string=t,n.fontSize=28,n.lineHeight=44,n.horizontalAlign=h.HorizontalAlign.CENTER,n.verticalAlign=h.VerticalAlign.TOP,n.enableWrapText=!0,n.overflow=h.Overflow.SHRINK,n.color=pe,N.applyToLabel(n),e.addChild(i),n
    }
    buildDetailEffectText(e) {
        return e.map((function(e){
            return e.map((function(e){
                return e.text
            })).join("")
        })).join("\n")
    }
    buildTipsData(e) {
        return{
            title:e.name,subtitle:e.skillName,iconPath:e.iconPath,quality:"orange",stats:[{
                label:"类型",value:"神仙护法",tone:"white"
            },{
                label:"定位",value:e.roleLabel,tone:"orange"
            },{
                label:"技能",value:e.skillName,tone:"orange"
            },{
                label:"效果",value:e.shortDesc,tone:"green"
            }],description:e.detailDesc,descriptionTone:"green"
        }
    }
    bindButton(e,t) {
        var i;
        if(e){
            var n=null!=(i=e.getComponent(C))?i:e.addComponent(C);
            E(n.node,C.EventType.CLICK,t,this),n.node.on(C.EventType.CLICK,t,this)
        }
    }
    ensureTransform(e,t,i) {
        e.layer=this.node.layer;
        var n=e.getComponent(c);
        return n||(n=e.addComponent(c)),n.setContentSize(t,i),n
    }
    stopTouchPropagation(e) {
        e.propagationStopped=!0
    }
}

const t = DeityAtlasPopupController;
