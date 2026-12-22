// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleItemController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Tween, tween, Vec3, UITransform, Sprite, Vec2, UIOpacity, Node, Label, input, Input } from 'cc';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { BattleRuntimeTipView } from './BattleRuntimeTipView';
import { ResourceLoadCache } from './ResourceLoadCache';
import { safeOff } from './NodeChildren';

const e = createForOfIteratorHelperLoose;
const i = cclegacy;
const o = Color;
const n = Tween;
const s = tween;
const a = Vec3;
const l = UITransform;
const r = Sprite;
const d = Vec2;
const c = UIOpacity;
const h = Node;
const p = Label;
const u = input;
const v = Input;
const g = BattleItemTipsDataBuilder;
const T = BattleRuntimeTipView;
const m = ResourceLoadCache;
const I = safeOff;

var f = {ActiveSkillIconLeft:"active_hyb",ActiveSkillIconRight:"active_yzyjp",SkillIcon_0:"Passive_wqxg",SkillIcon_1:"Passive_jhxz",SkillIcon_2:"Passive_gdmy",SkillIcon_3:"Passive_jdy",SkillIcon_4:"Passive_lhbz",SkillIcon_5:"Passive_qjxn"};
var w = ["ActiveSkillIconLeft","ActiveSkillIconRight"];
var y = ["SkillIcon_0","SkillIcon_1","SkillIcon_2","SkillIcon_3","SkillIcon_4","SkillIcon_5"];
var S = "BattleItemCooldownOverlay";
var N = "BattleItemTriggerTip";
var P = "BattleWeaponDropTip";
var C = new o(228,212,101,255);
var x = new o(255,246,214,255);
var b = new o(228,212,101,255);
var A = {gray:new o(184,182,174,255),blue:new o(105,198,255,255),purple:new o(185,116,255,255),orange:new o(255,164,45,255),red:new o(255,82,82,255)};
var O = {fillColor:new o(13,11,8,220),strokeColor:new o(232,207,124,220),lineWidth:3,radius:16};
var R = .49;
var U = new o(255,232,74,255);
var W = new o(0,0,0,255);
var E = new Set(["active_hyb","active_tcl","active_pgb"]);
var D = 255;

export class BattleItemController {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.runtimeTips=void 0,this.cooldownOverlayNodes=new Map,this.cooldownOverlayReady=new Set,this.iconNodeIds=new Map(Object.entries(f)),this.draggingIcon=null,this.touchStartUiPosition=null,this.activeTipsNodeName=null,this.dismissedTipsOnTouchStart=!1,this.dismissedTipTouchIds=new Set,this.suppressTouchEnd=!1,this.passiveTipsGlobalFallbackBound=!1,this.activeSkillUiVisible=!0,this.lastWeaponDropTipText="",this.lastWeaponDropTipShownAtMs=0,this.iconPulseBaseScales=new WeakMap,this.deps=t,this.runtimeTips=new T({
            context:t.context
        })
    }
    configureEquippedIcons() {
        this.iconNodeIds.clear();
        var t=this.deps.getLoadoutSnapshot();
        this.configureIconSlots(w,t.equippedActiveItems),this.configureIconSlots(y,t.equippedPassiveItems),this.clearHiddenCooldownOverlays()
    }
    bindIconTips() {
        for(var t,i=this,o=function(){
            var e=t.value,o=i.deps.context.findNode(e),n=i.getTipsHitTarget(e,o); if(i.clearIconTouchListeners(o),n!==o&&i.clearIconTouchListeners(n),null==o||!o.activeInHierarchy||null==n||!n.activeInHierarchy||!i.iconNodeIds.has(e))return 1;
            n.on(h.EventType.TOUCH_START,(function(t){
                return i.onTouchStart(t,e,o)
            }),i),n.on(h.EventType.TOUCH_MOVE,(function(t){
                return i.onTouchMove(t)
            }),i),n.on(h.EventType.TOUCH_END,(function(t){
                return i.onTouchEnd(t,e,o)
            }),i),n.on(h.EventType.TOUCH_CANCEL,(function(){
                return i.onTouchCancel()
            }),i)
        },n=e(this.getAllIconNodeNames());
        !(t=n()).done;
        )o();
        this.bindPassiveTipsGlobalFallback()
    }
    unbindIconTips() {
        for(var t,i=e(this.getAllIconNodeNames()); !(t=i()).done;
        ){
            var o=t.value,n=this.deps.context.findNode(o),s=this.getTipsHitTarget(o,n);
            this.clearIconTouchListeners(n),s!==n&&this.clearIconTouchListeners(s)
        }this.unbindPassiveTipsGlobalFallback()
    }
    dispose() {
        this.unbindIconTips(),this.runtimeTips.dispose(),this.deps.handDragPathView.hide();
        for(var t,i=e(this.cooldownOverlayNodes.values()); !(t=i()).done;
        ){
            var o=t.value;
            o.isValid&&o.destroy()
        }this.cooldownOverlayNodes.clear(),this.cooldownOverlayReady.clear(),this.draggingIcon=null,this.touchStartUiPosition=null,this.activeTipsNodeName=null,this.dismissedTipsOnTouchStart=!1,this.dismissedTipTouchIds.clear()
    }
    handleTipsDismiss() {
        this.activeTipsNodeName=null
    }
    hideTips(t) {
        var e=this.deps.itemTipsView.isVisible(),i=this.deps.itemTipsView.isDismissTouchPassthroughEnabled();
        return this.deps.itemTipsView.hide(),this.activeTipsNodeName=null,i?(t&&this.deps.itemTipsView.consumeTouchStartDismissal(t),!1):e||!!t&&this.deps.itemTipsView.consumeTouchStartDismissal(t)
    }
    playIconPulse(t,e,i) {
        var o,l,r=this;
        void 0===e&&(e=!0),void 0===i&&(i=!0);
        var d=this.getIconNode(t);
        if(null!=d&&d.activeInHierarchy){
            var c=null!=(o=this.findNodeNameByItemId(t))?o:"",h=null!=(l=this.getDisplayNode(c,d))?l:d;
            i&&this.showItemTriggerTip(t);
            var p=this.getIconPulseBaseScale(h);
            n.stopAllByTarget(h),h.setScale(p),s(h).to(.1,{
                scale:new a(1.18*p.x,1.18*p.y,p.z)
            },{
                easing:"quadOut"
            }).to(.12,{
                scale:p.clone()
            },{
                easing:"quadIn"
            }).call((function(){
                return h.setScale(p)
            })).start()
        }else e&&this.deps.context.scheduleOnce((function(){
            return r.playIconPulse(t,!1,i)
        }),0)
    }
    showItemTriggerTip(t) {
        var e=this.getTriggerName(t);
        e&&this.runtimeTips.showCentered({
            nodeName:N,labelNodeName:"ItemTriggerTipText",text:e+" 生效",replaceExisting:!0
        })
    }
    showItemUnavailableTip(t) {
        var e=this.getTriggerName(t);
        this.showCenteredItemTip(e+" 暂不可用")
    }
    showItemInvalidTargetTip(t) {
        "active_pgb"!==t?this.showItemUnavailableTip(t):this.showCenteredItemTip("只能用于单字的文字手牌")
    }
    showCenteredItemTip(t) {
        this.runtimeTips.showCentered({
            nodeName:N,labelNodeName:"ItemTriggerTipText",text:t,replaceExisting:!0
        })
    }
    showYangzhiBottleEmptyTip() {
        this.runtimeTips.showCentered({
            nodeName:N,labelNodeName:"ItemTriggerTipText",text:"暂无道具，不可刷新",replaceExisting:!0
        })
    }
    getTriggerName(t) {
        try{
            return g.fromBattleItemId(t).title
        }catch(e){
            return t
        }
    }
    setCooldownOverlay(t,e,i) {
        var n,s,h,p=this;
        if(!this.cooldownOverlayReady.has(t))return this.cooldownOverlayReady.add(t),void this.deps.context.scheduleOnce((function(){
            return p.setCooldownOverlay(t,e,i)
        }),0);
        var u=this.getIconNode(t);
        if(null!=u&&u.activeInHierarchy&&!(e<=0)){
            var v=this.getCooldownMaskHost(t,u),g=v.getComponent(l),T=v.getComponent(r),m=u.getComponent(r),I=null!=(n=null==T?void 0:T.spriteFrame)?n:null==m?void 0:m.spriteFrame;
            if(g&&I){
                var f=this.getCooldownOverlayNode(t,v,u);
                if(f){
                    var w=Math.max(0,Math.min(1,i/e)),y=g.contentSize;
                    this.deps.context.ensureTransform(f,y.width,y.height).setAnchorPoint(.5,.5),f.setPosition(a.ZERO),f.active=w>.001,f.setSiblingIndex(this.deps.context.getNodeChildCount(v)-1);
                    var S=null!=(s=f.getComponent(r))?s:f.addComponent(r);
                    S.spriteFrame=I,S.sizeMode=r.SizeMode.CUSTOM,S.type=r.Type.FILLED,S.fillType=r.FillType.RADIAL,S.fillCenter=new d(.5,.5),S.fillStart=.25,S.fillRange=w,S.color=new o(0,0,0,190),f.setScale(a.ONE),(null!=(h=f.getComponent(c))?h:f.addComponent(c)).opacity=w>.001?190:0
                }
            }
        }
    }
    showStartPantaoTip() {
        var t=[{
            nodeName:"StartItemTipName",text:"蟠桃盛宴",x:-184,color:new o(255,164,45,255),width:132
        },{
            nodeName:"StartItemTipMiddle",text:"生效",x:-58,color:new o(255,255,255,255),width:70
        },{
            nodeName:"StartItemTipReward",text:"蟠桃 +5",x:88,color:new o(255,255,255,255),width:118
        }];
        this.runtimeTips.showSegments({
            nodeName:"StartItemPantaoTip",segments:t
        })
    }
    showWeaponDropTip(t,e,i) {
        void 0===e&&(e=""),void 0===i&&(i=0);
        var o=i>0?"，攻击力+"+Math.floor(i):"",n=e?e+" 英雄获得了："+t+"武器"+o:"获得了："+t+"武器"+o,s=Date.now();
        n===this.lastWeaponDropTipText&&s-this.lastWeaponDropTipShownAtMs<600||(this.lastWeaponDropTipText=n,this.lastWeaponDropTipShownAtMs=s,this.runtimeTips.showCentered({
            nodeName:P,labelNodeName:"WeaponDropTipText",text:n,replaceExisting:!0,y:this.getWeaponDropTipY(),width:704,labelWidth:664,holdSeconds:2.1,textColor:C,panelBackground:O
        }))
    }
    showWeaponFragmentRewardTip(t,e,i) {
        var o,n=Math.max(0,Math.floor(e));
        if(t&&!(n<=0)){
            var s="获得 "+t+"武器碎片 x"+n,a=Date.now();
            if(!(s===this.lastWeaponDropTipText&&a-this.lastWeaponDropTipShownAtMs<600)){
                this.lastWeaponDropTipText=s,this.lastWeaponDropTipShownAtMs=a;
                var l="武器碎片 x"+n,r=Math.min(286,Math.max(126,30*t.length)),d=-(74+r+236)/2,c=[{
                    nodeName:"WeaponFragmentTipPrefix",text:"获得 ",x:d+37,width:74,color:x
                },{
                    nodeName:"WeaponFragmentTipName",text:t,x:d+74+r/2,width:r,color:null!=(o=A[i])?o:A.gray
                },{
                    nodeName:"WeaponFragmentTipSuffix",text:l,x:d+74+r+118,width:236,color:b
                }];
                this.runtimeTips.showSegments({
                    nodeName:P,segments:c,replaceExisting:!0,y:this.getWeaponDropTipY(),width:704,holdSeconds:2.1,panelBackground:O
                })
            }
        }
    }
    getWeaponDropTipY() {
        var t=this.deps.getHandUnitSlot(2),e=null==t?void 0:t.getComponent(l),i=this.deps.context.getEffectRoot(),o=null==i?void 0:i.getComponent(l);
        if(!(null!=t&&t.activeInHierarchy&&e&&null!=i&&i.isValid&&o))return-335;
        var n=e.contentSize.height*(1-e.anchorY),s=e.convertToWorldSpaceAR(new a(0,n+58,0));
        return o.convertToNodeSpaceAR(s).y
    }
    showPantaoReward(t,e) {
        var i=this.getIconWorldPosition(t);
        !i||e<=0||this.showPantaoRewardAtPosition(i,e)
    }
    showPantaoRewardAtPosition(t,e) {
        this.showPantaoRewardAtPositionWithColor(t,e)
    }
    showPantaoRewardAtPositionWithColor(t,e,i) {
        var n=this;
        void 0===i&&(i=new o(255,246,214,255)),e<=0||m.loadSpriteFrame("textures/ui/common/pantao/spriteFrame",(function(o,s){
            n.deps.context.isAlive()&&(!o&&s?n.createPantaoReward(t,s,e,i):console.warn("[BattleItemController] Failed to load pantao reward sprite",o))
        }))
    }
    showFloatingTextAtWorldPosition(t,e,i) {
        var o,n;
        void 0===i&&(i=U);
        var r=this.deps.context.getEffectRoot(),d=null==r?void 0:r.getComponent(l);
        if(r&&d&&t){
            var u=new h("BattleItemFloatingText");
            this.deps.context.ensureTransform(u,96,42);
            var v=d.convertToNodeSpaceAR(new a(e.x,e.y+56,0));
            u.setPosition(v),this.deps.context.removeConflictingRenderable(u,[p]);
            var g=null!=(o=u.getComponent(p))?o:u.addComponent(p);
            g.string=t,g.fontSize=30,g.lineHeight=36,g.color=i,g.horizontalAlign=p.HorizontalAlign.CENTER,g.verticalAlign=p.VerticalAlign.CENTER,this.deps.context.setLabelOutline(g,3,W);
            var T=null!=(n=u.getComponent(c))?n:u.addComponent(c);
            T.opacity=255,r.addChild(u),u.setSiblingIndex(this.deps.context.getNodeChildCount(r)-1),s(u).to(.12,{
                scale:new a(1.12,1.12,1)
            },{
                easing:"backOut"
            }).to(.78,{
                scale:a.ONE,position:new a(v.x,v.y+48,0)
            },{
                easing:"quadOut"
            }).call((function(){
                return u.destroy()
            })).start(),s(T).delay(.16).to(.78,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    getIconWorldPosition(t) {
        var e=this.getIconNode(t);
        return null!=e&&e.activeInHierarchy?e.worldPosition.clone():null
    }
    isItemVisible(t) {
        var e;
        return!0===(null==(e=this.getIconNode(t))?void 0:e.activeInHierarchy)
    }
    setItemIconOpacity(t,e) {
        var i,o=this.getIconNode(t);
        null!=o&&o.isValid&&((null!=(i=o.getComponent(c))?i:o.addComponent(c)).opacity=Math.max(0,Math.min(D,Math.round(D*e))))
    }
    setActiveSkillUiVisible(t) {
        this.activeSkillUiVisible=t,this.syncActiveSkillIconVisibility(),t&&this.bindIconTips()
    }
    isWorldPositionOnItem(t,e) {
        var i,o,n=this.getIconNode(e),s=null!=(i=this.findNodeNameByItemId(e))?i:"",a=null!=(o=this.getTipsHitTarget(s,n))?o:n,r=null==a?void 0:a.getComponent(l);
        if(null==a||!a.activeInHierarchy||!r)return!1;
        var d=r.convertToNodeSpaceAR(t),c=r.contentSize;
        return Math.abs(d.x)<=.5*c.width&&Math.abs(d.y)<=.5*c.height
    }
    configureIconSlots(t,e) {
        for(var i=0; i<t.length;
        i+=1){
            var o,n=t[i],s=null!=(o=e[i])?o:null,a=this.deps.context.findNode(n),l=this.getDisplayNode(n,a);
            if(a&&l)if(s){
                this.resetIconPulseScale(l);
                var r=!this.isActiveSkillIconNodeName(n)||this.activeSkillUiVisible;
                l.active=r,a.active=r,this.setIconNodeOpacity(a,D),this.iconNodeIds.set(n,s),this.loadIconSprite(a,s),this.layoutPassiveIconSlot(n,i)
            }else this.resetIconPulseScale(l),l.active=!1
        }
    }
    syncActiveSkillIconVisibility() {
        for(var t=0,e=w; t<e.length;
        t++){
            var i=e[t],o=this.deps.context.findNode(i),n=this.getDisplayNode(i,o);
            if(o&&n){
                var s=this.activeSkillUiVisible&&this.iconNodeIds.has(i);
                n.active=s,o.active=s
            }
        }
    }
    isActiveSkillIconNodeName(t) {
        return t.startsWith("ActiveSkillIcon")
    }
    layoutPassiveIconSlot(t,e) {
        var i,o;
        if(t.startsWith("SkillIcon_")){
            var n=this.deps.context.findNode(t),s=null==n?void 0:n.parent;
            if(s){
                var r=s.getComponent(l),d=null!=(i=null==r?void 0:r.anchorX)?i:.5,c=null!=(o=null==r?void 0:r.width)?o:56,h=this.getPassiveSkillLeftAlignedStartX(c,d);
                s.setPosition(new a(h+64.4*e,s.position.y,s.position.z))
            }
        }
    }
    getPassiveSkillLeftAlignedStartX(t,e) {
        var i=this.deps.context.pageRoot,o=i.getChildByPath("TopHudRoot/PauseButton"),n=i.getChildByName("SkillRoot"),s=null==o?void 0:o.getComponent(l),r=null==n?void 0:n.getComponent(l);
        if(!o||!s||!r)return-320;
        var d=-s.width*s.anchorX,c=s.convertToWorldSpaceAR(new a(d,0,0));
        return r.convertToNodeSpaceAR(c).x+t*e
    }
    getIconPulseBaseScale(t) {
        var e=this.iconPulseBaseScales.get(t);
        if(e)return e.clone();
        var i=t.scale.clone();
        return this.iconPulseBaseScales.set(t,i.clone()),i
    }
    resetIconPulseScale(t) {
        var e=this.getIconPulseBaseScale(t);
        n.stopAllByTarget(t),t.setScale(e)
    }
    getDisplayNode(t,e) {
        var i,o;
        return e?t.startsWith("ActiveSkillIcon")?null!=(o=e.parent)?o:e:null!=(i=e.parent)?i:e:null
    }
    getTipsHitTarget(t,e) {
        return e?t.startsWith("SkillIcon_")?null!=(i=e.parent)?i:e:t.startsWith("ActiveSkillIcon")&&null!=(o=e.parent)?o:e:null;
        var i,o
    }
    clearIconTouchListeners(t) {
        I(t,h.EventType.TOUCH_START),I(t,h.EventType.TOUCH_MOVE),I(t,h.EventType.TOUCH_END),I(t,h.EventType.TOUCH_CANCEL)
    }
    setIconNodeOpacity(t,e) {
        var i;
        (null!=(i=t.getComponent(c))?i:t.addComponent(c)).opacity=Math.max(0,Math.min(D,Math.round(e)))
    }
    loadIconSprite(t,e) {
        var i,o=g.getBattleItemIconPath(e);
        if(o){
            var n=null!=(i=t.getComponent(r))?i:t.addComponent(r);
            m.loadSpriteFrame(o,(function(i,o){
                !i&&o?t.isValid&&n.isValid&&(n.spriteFrame=o):console.warn("[BattleItemController] Failed to load battle item icon: "+e,i)
            }))
        }else console.warn("[BattleItemController] Missing battle item icon path: "+e)
    }
    clearHiddenCooldownOverlays() {
        for(var t=0,e=Array.from(this.cooldownOverlayNodes.entries()); t<e.length;
        t++){
            var i=e[t],o=i[0],n=i[1],s=this.getIconNode(o);
            null!=s&&s.activeInHierarchy||(null!=n&&n.isValid&&n.destroy(),this.cooldownOverlayNodes.delete(o),this.cooldownOverlayReady.delete(o))
        }
    }
    onTouchStart(t,e,i) {
        this.dismissedTipTouchIds.clear(),this.dismissedTipsOnTouchStart=this.hideTips(t),this.dismissedTipsOnTouchStart&&this.dismissedTipTouchIds.add(t.getID()),this.suppressTouchEnd=!1;
        var o=this.iconNodeIds.get(e);
        if(o){
            var n=t.getUILocation();
            if(this.touchStartUiPosition=new a(n.x,n.y,0),this.draggingIcon={
                node:i,itemId:o,moved:!1,lastWorldPosition:i.worldPosition.clone()
            },"active_yzyjp"===o)return this.dismissedTipsOnTouchStart||this.handleYangzhiBottleUseResult(this.deps.tryUseYangzhiBottle()),this.draggingIcon=null,this.touchStartUiPosition=null,this.suppressTouchEnd=!0,void(t.propagationStopped=!0);
            this.isDraggableActiveItem(o)&&this.deps.handDragPathView.show(i.worldPosition,i.worldPosition),t.propagationStopped=!0
        }else t.propagationStopped=!0
    }
    onTouchMove(t) {
        var e=this.draggingIcon;
        if(e&&this.isDraggableActiveItem(e.itemId)){
            var i=t.getUILocation();
            if(this.touchStartUiPosition){
                var o=i.x-this.touchStartUiPosition.x,n=i.y-this.touchStartUiPosition.y;
                e.moved=e.moved||Math.sqrt(o*o+n*n)>12
            }e.lastWorldPosition=this.deps.getWorldPositionFromUiLocation(i.x,i.y),this.deps.handDragPathView.update(this.getDragTargetWorldPosition(e.lastWorldPosition)),t.propagationStopped=!0
        }
    }
    onTouchEnd(t,e,i) {
        if(this.suppressTouchEnd)return this.suppressTouchEnd=!1,this.dismissedTipsOnTouchStart=!1,void(t.propagationStopped=!0);
        var o=this.draggingIcon,n=this.dismissedTipsOnTouchStart;
        this.draggingIcon=null,this.touchStartUiPosition=null,this.dismissedTipsOnTouchStart=!1,t.propagationStopped=!0;
        var s=this.iconNodeIds.get(e);
        if(s){
            if("active_hyb"===(null==o?void 0:o.itemId)&&o.moved){
                var a=t.getUILocation(),l=this.deps.getWorldPositionFromUiLocation(a.x,a.y);
                if(this.deps.handDragPathView.hide(),this.deps.tryRecycleHandUnitAtWorldPosition(l))return
            }if(o&&"active_hyb"!==o.itemId&&this.isDraggableActiveItem(o.itemId)&&o.moved){
                var r=t.getUILocation(),d=this.deps.getWorldPositionFromUiLocation(r.x,r.y);
                return this.deps.handDragPathView.hide(),void this.handleActiveDragUseResult(o.itemId,this.deps.tryUseActiveItemAtWorldPosition(o.itemId,d))
            }"active_yzyjp"!==s?n||this.showTips(e,i,t):this.handleYangzhiBottleUseResult(this.deps.tryUseYangzhiBottle())
        }
    }
    handleYangzhiBottleUseResult(t) {
        if("used"===t)return this.showItemTriggerTip("active_yzyjp"),void this.playIconPulse("active_yzyjp",!1,!1);
        "empty"!==t?this.showItemUnavailableTip("active_yzyjp"):this.showYangzhiBottleEmptyTip()
    }
    handleActiveDragUseResult(t,e) {
        "used"!==e&&("invalid_target"!==e?this.showItemUnavailableTip(t):this.showItemInvalidTargetTip(t))
    }
    onTouchCancel() {
        var t=this.draggingIcon;
        this.draggingIcon=null,this.touchStartUiPosition=null,this.dismissedTipsOnTouchStart=!1,"active_hyb"===(null==t?void 0:t.itemId)?(this.deps.handDragPathView.hide(),t.moved&&this.deps.tryRecycleHandUnitAtWorldPosition(t.lastWorldPosition)):t&&this.isDraggableActiveItem(t.itemId)&&(this.deps.handDragPathView.hide(),t.moved&&this.handleActiveDragUseResult(t.itemId,this.deps.tryUseActiveItemAtWorldPosition(t.itemId,t.lastWorldPosition)))
    }
    isDraggableActiveItem(t) {
        return E.has(t)
    }
    showTips(t,e,i) {
        i.propagationStopped=!0,this.deps.hideAttackRangeGuide(),this.showTipsForIcon(t,e)
    }
    showTipsForIcon(t,e) {
        var i=this.iconNodeIds.get(t);
        if(i)try{
            var o,n;
            this.activeTipsNodeName=t,this.deps.itemTipsView.show(g.fromBattleItemId(i),e.worldPosition,null!=(o=null==(n=e.getComponent(r))?void 0:n.spriteFrame)?o:null)
        }catch(t){
            console.warn("[BattleItemController] Failed to show battle item tips: "+i,t)
        }
    }
    bindPassiveTipsGlobalFallback() {
        this.passiveTipsGlobalFallbackBound||(u.on(v.EventType.TOUCH_START,this.onGlobalPassiveTipsTouchStart,this),u.on(v.EventType.TOUCH_END,this.onGlobalPassiveTipsTouchEnd,this),this.passiveTipsGlobalFallbackBound=!0)
    }
    unbindPassiveTipsGlobalFallback() {
        this.passiveTipsGlobalFallbackBound&&(u.off(v.EventType.TOUCH_START,this.onGlobalPassiveTipsTouchStart,this),u.off(v.EventType.TOUCH_END,this.onGlobalPassiveTipsTouchEnd,this),this.passiveTipsGlobalFallbackBound=!1)
    }
    onGlobalPassiveTipsTouchStart() {
        this.dismissedTipTouchIds.clear(),this.deps.itemTipsView.clearTouchStartDismissals()
    }
    onGlobalPassiveTipsTouchEnd(t) {
        for(var e=this.getEventWorldPosition(t),i=0,o=y; i<o.length;
        i++){
            var n,s=o[i],a=this.iconNodeIds.get(s),l=this.deps.context.findNode(s),r=null!=(n=null==l?void 0:l.parent)?n:null;
            if(a&&null!=l&&l.activeInHierarchy&&null!=r&&r.activeInHierarchy&&this.isWorldPositionInsideNode(e,r)){
                if(this.dismissedTipTouchIds.has(t.getID())||this.deps.itemTipsView.consumeTouchStartDismissal(t))return;
                return this.deps.hideAttackRangeGuide(),void this.showTipsForIcon(s,l)
            }
        }
    }
    getEventWorldPosition(t) {
        var e=t.getUILocation();
        return this.deps.getWorldPositionFromUiLocation(e.x,e.y)
    }
    isWorldPositionInsideNode(t,e) {
        var i=e.getComponent(l);
        if(!i)return!1;
        var o=i.convertToNodeSpaceAR(t),n=i.contentSize;
        return Math.abs(o.x)<=.5*n.width&&Math.abs(o.y)<=.5*n.height
    }
    getDragTargetWorldPosition(t) {
        var e,i=this.deps.getHandLocalPositionFromWorld(t),o=i?this.deps.findHandUnitSlotAtPosition(i):null,n=null!==o?this.deps.getHandUnitSlot(o):null;
        return null!=(e=null==n?void 0:n.worldPosition)?e:t
    }
    getCooldownOverlayNode(t,e,i) {
        var o=this.cooldownOverlayNodes.get(t);
        if(o&&o.isValid&&o.parent===e)return o;
        o&&o.isValid&&o.parent!==e&&this.cooldownOverlayNodes.delete(t),this.removeLegacyCooldownOverlays(i,e);
        var n=this.findOrCreateMaskHostOverlay(e);
        return n&&this.cooldownOverlayNodes.set(t,n),n
    }
    getCooldownMaskHost(t,e) {
        return t.startsWith("active_")&&e.parent||t.startsWith("Passive_")&&e.parent?e.parent:e
    }
    findOrCreateMaskHostOverlay(t) {
        var e=t.getChildByName(S);
        return e||(e=new h(S),t.addChild(e)),e.parent!==t?null:e
    }
    removeLegacyCooldownOverlays(t,e) {
        var i=function(t){
            var e=t.getChildByName(S);
            e&&e.destroy()
        };
        i(t),e!==t&&i(e)
    }
    createPantaoReward(t,e,i,n) {
        var d,u,v=this.deps.context.getEffectRoot(),g=null==v?void 0:v.getComponent(l);
        if(v&&g){
            var T=new h("BattleItemPantaoReward");
            this.deps.context.ensureTransform(T,112,48);
            var m=g.convertToNodeSpaceAR(new a(t.x,t.y+54,0));
            T.setPosition(m);
            var I=new h("PantaoIcon");
            I.setPosition(new a(-29,0,0)),this.deps.context.ensureTransform(I,28,28),I.setScale(new a(R,R,1)),this.deps.context.removeConflictingRenderable(I,[r]);
            var f=null!=(d=I.getComponent(r))?d:I.addComponent(r);
            f.spriteFrame=e,f.sizeMode=r.SizeMode.CUSTOM,T.addChild(I);
            var w=new h("PantaoText");
            w.setPosition(new a(I.position.x+6.859999999999999+6,0,0)),this.deps.context.ensureTransform(w,62,48).setAnchorPoint(0,.5),this.deps.context.removeConflictingRenderable(w,[p]);
            var y=null!=(u=w.getComponent(p))?u:w.addComponent(p);
            y.string="+"+Math.floor(i),y.fontSize=41,y.lineHeight=44,y.color=n,y.horizontalAlign=p.HorizontalAlign.LEFT,y.verticalAlign=p.VerticalAlign.CENTER,this.deps.context.setLabelOutline(y,3,new o(0,0,0,255)),T.addChild(w);
            var S=T.addComponent(c);
            S.opacity=255,v.addChild(T),T.setSiblingIndex(this.deps.context.getNodeChildCount(v)-1),s(T).to(.36,{
                scale:new a(1.08,1.08,1),position:new a(m.x,m.y+10,0)
            },{
                easing:"quadOut"
            }).to(1.5,{
                scale:a.ONE,position:new a(m.x,m.y+46,0)
            },{
                easing:"quadOut"
            }).call((function(){
                return T.destroy()
            })).start(),s(S).delay(.54).to(1.32,{
                opacity:0
            },{
                easing:"quadIn"
            }).start()
        }
    }
    getIconNode(t) {
        var e=this.findNodeNameByItemId(t);
        return e?this.deps.context.findNode(e):null
    }
    findNodeNameByItemId(t) {
        var e,i;
        return null!=(e=null==(i=Array.from(this.iconNodeIds.entries()).find((function(e){
            return e[1]===t
        })))?void 0:i[0])?e:null
    }
    getAllIconNodeNames() {
        return[].concat(w,y)
    }
}

const t = BattleItemController;
