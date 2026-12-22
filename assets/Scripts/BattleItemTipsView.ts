// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleItemTipsView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, Color, Tween, Vec3, tween, Sprite, Layout, UITransform, Label, Graphics, Node, Button, instantiate, input, Input, view } from 'cc';
import { BattleAssetPaths } from './BattleAssetPaths';
import { applySpriteFrameAspectFit, applySpriteFrameFullCanvasAspectFit } from './SpriteFrameFit';
import { ResourceLoadCache } from './ResourceLoadCache';
import { getNodeChildren, safeOff } from './NodeChildren';
import { GlobalFontManager } from './GlobalFontManager';

const t = createForOfIteratorHelperLoose;
const i = createClass;
const n = asyncToGenerator;
const s = regeneratorRuntime;
const o = cclegacy;
const a = Color;
const r = Tween;
const l = Vec3;
const h = tween;
const d = Sprite;
const c = Layout;
const u = UITransform;
const p = Label;
const f = Graphics;
const g = Node;
const v = Button;
const b = instantiate;
const m = input;
const C = Input;
const T = view;
const P = BattleAssetPaths;
const y = applySpriteFrameAspectFit;
const S = applySpriteFrameFullCanvasAspectFit;
const L = ResourceLoadCache;
const w = getNodeChildren;
const x = safeOff;
const B = GlobalFontManager;

var N = "BattleItemTipsRoot";
var E = "BattleItemTipsDismissLayer";
var A = "BattleItemTipsPanel";
var H = "BgTips";
var I = "HeroTipsContent";
var D = "HandCompactTipsContent";
var F = "TitleLabel";
var M = "EffectLabel";
var O = "DescriptionLabel";
var R = "ExpText";
var V = "DynamicTipsContent";
var z = "IconSlot";
var k = "Icon";
var W = "ActiveEffectIcons";
var _ = "HeroAttackLabel";
var Y = "HeroAttackSpeedLabel";
var G = "HeroCritChanceLabel";
var U = "HeroCritDamageLabel";
var q = "HeroWeaponAttackLabel";
var Z = "HeroWeaponEffectLabel";
var j = "HeroGlyphLabel";
var X = "HeroWeaponIconSlot";
var K = "HeroExperienceArea";
var J = "WeaponFixedTipsContent";
var Q = ["WeaponFixedStatLabel1","WeaponFixedStatLabel2","WeaponFixedStatLabel3","WeaponFixedStatLabel4","WeaponFixedStatLabel5","WeaponFixedStatLabel6"];
var $ = "GoToStageButton";
var ee = "SweepStageButton";
var te = 600;
var ie = 76;
var ne = -152;
var se = 420;
var oe = 720;
var ae = 1280;
var re = 18;
var le = "textures/battle/board/tile_empty/spriteFrame";
var he = 36;
var de = new a(0,0,0,51);
var ce = 420;
var ue = 640;
var pe = -198;
var fe = new a(0,0,0,255);
var ge = Math.round(229.5);
var ve = new a(255,249,226,255);
var be = new a(154,146,132,255);
var me = {blue:new a(105,198,255,255),purple:new a(185,116,255,255),orange:new a(255,164,45,255),red:new a(255,78,78,255),green:new a(91,220,120,255),yellow:new a(255,225,96,255),white:new a(255,249,226,255),muted:new a(222,211,178,255)};

function Ce(e,t,i,n,s){var o;/^textures\/battle\/units\/(di_|tian_|youming_)/.test(o=i)||"textures/battle/units/tian_wukong_wu/spriteFrame"===o||"textures/battle/units/tian_wukong_kong/spriteFrame"===o||o.includes("/text_")||o.includes("/logo_")||o.startsWith("textures/Playthrough/")?S(e,t,n,s):y(e,t,n,s)}

export class BattleItemTipsView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.root=null,this.panel=null,this.bgSpriteFrame=null,this.iconBgSpriteFrame=null,this.bgLoading=!1,this.iconBgLoading=!1,this.bgLoadCallbacks=[],this.iconBgLoadCallbacks=[],this.tipPrefab=null,this.tipsPrefabLoading=!1,this.tipsPrefabLoadFailed=!1,this.tipsPrefabLoadCallbacks=[],this.prefabIconLayoutBaselines=new Map,this.prefabNodeYBaselines=new Map,this.serial=0,this.disposed=!1,this.globalDismissBound=!1,this.dismissCaptureRoot=null,this.dismissedTouchStartIds=new Set,this.actionBusy=!1,this.activeActions=[],this.deps=e
    }
    show(e,t,i) {
        var n=this;
        if(!this.disposed){
            var s=++this.serial;
            this.ensureAssets((function(){
                n.disposed||s!==n.serial||n.render(e,t,null!=i?i:null)
            }))
        }
    }
    hide() {
        var e;
        this.serial++,this.unbindGlobalDismiss(),this.destroyHandCompactContent(),null!=(e=this.root)&&e.isValid&&(this.root.active=!1)
    }
    isVisible() {
        var e;
        return!(null==(e=this.root)||!e.isValid)&&this.root.active
    }
    isDismissTouchPassthroughEnabled() {
        return!!this.deps.dismissOnAnyTouch&&!!this.deps.passDismissTouchThrough
    }
    consumeTouchStartDismissal(e) {
        return this.dismissedTouchStartIds.delete(e.getID())
    }
    clearTouchStartDismissals() {
        this.dismissedTouchStartIds.clear()
    }
    dispose() {
        var e;
        this.disposed=!0,this.serial++,this.bgLoading=!1,this.iconBgLoading=!1,this.bgLoadCallbacks.length=0,this.iconBgLoadCallbacks.length=0,this.unbindGlobalDismiss(),null!=(e=this.root)&&e.isValid&&(r.stopAllByTarget(this.root),this.root.destroy()),this.root=null,this.panel=null,this.dismissedTouchStartIds.clear()
    }
    render(e,t,i) {
        var n=this.ensureRoot();
        if(!this.disposed){
            var s=this.ensurePanel(n);
            if(this.resetPanelForRender(n,s),"handCompact"!==e.layoutVariant)if(this.hideHandCompactContent(s),this.isPrefabMode)this.renderPrefab(n,s,e,t,i);
            else{
                var o=this.getDescriptionWidth(s),a=this.getEffectWidth(s),d=this.recreateDynamicContentRoot(s),c=this.getEffectText(e),u=this.getDescriptionText(e),p=this.wrapText(c,this.getEffectMaxChars(a)),f=this.wrapText(u,this.getDescriptionMaxChars(o)),g=this.getLayout(p.length,f.length);
                this.deps.ensureTransform(s,te,g.height),this.deps.ensureTransform(d,te,g.height),d.setPosition(new l(0,0,0)),s.setPosition(this.getPanelLocalPosition(n,t,g.height)),this.createBackground(d,g.height),this.createIcon(d,e,g.iconY,i),this.createTitle(d,e,g,c,a,p.length),this.createActiveEffectIcons(d,e,g.titleY),this.createDescription(d,u,f.length,g.descriptionLineY,o),this.prepareDismissLayer(n,s),n.active=!0,this.bindGlobalDismiss(),s.setScale(new l(.96,.96,1)),r.stopAllByTarget(s),h(s).to(.08,{
                    scale:new l(1,1,1)
                }).start(),n.setSiblingIndex(this.deps.getNodeChildCount(n.parent)-1)
            }else this.renderHandCompact(n,s,e,null!=i?i:null)
        }
    }
    renderPrefab(e,t,i,n,s) {
        var o,a,r;
        if(this.hideHandCompactContent(t),this.deps.ensureTransform(t,te,430),this.setPrefabContentActive(V,!0),i.heroDetails&&this.findTipsNode(I))this.renderHeroPrefab(e,t,i,n,s);
        else if("weapon"===i.layoutVariant&&this.findTipsNode(J))this.renderFixedWeaponPrefab(e,t,i,n,s);
        else{
            this.setPrefabContentActive(H,!0),this.setPrefabContentActive(I,!1),this.setPrefabContentActive(J,!1),this.applyTipsBackgroundOpacity(this.findTipsNode(H));
            var l=this.getEffectText(i),h=this.getDescriptionText(i);
            this.setPrefabLabel(F,i.title,me[i.quality]),this.setPrefabLabel(M,l,me.blue),this.setPrefabLabel(O,h,me[null!=(o=i.descriptionTone)?o:"muted"]),this.setPrefabExperience(i),this.createActiveEffectIcons(t,i,this.getPrefabActiveEffectIconY(i));
            var c=null==(a=this.findTipsNode(H))?void 0:a.getComponent(d);
            c&&!c.spriteFrame&&(c.spriteFrame=this.bgSpriteFrame),this.applyTipsBackgroundSpriteOpacity(c);
            var u=this.findTipsNode(k);
            u&&this.setPrefabIcon(u,i.iconPath,s),this.renderPrefabActions(i.actions),this.finishPrefabRender(e,t,n,!1,null!=(r=i.actions)&&r.length?void 0:430)
        }
    }
    renderFixedWeaponPrefab(e,t,i,n,s) {
        var o;
        this.setPrefabContentActive(V,!1),this.setPrefabContentActive(H,!1),this.setPrefabContentActive(I,!1),this.setPrefabContentActive(J,!0),this.deps.ensureTransform(t,600,760),this.setPrefabLabel("WeaponFixedNameLabel",i.title,me[i.quality]);
        for(var a=0; a<Q.length;
        a+=1){
            var r,l=Q[a],h=i.stats[a],d=this.findTipsNode(l);
            if(this.setPrefabNodeActive(d,!!h),h)this.setPrefabLabel(l,h.label+"："+h.value,me[null!=(r=h.tone)?r:"white"])
        }this.setPrefabLabel("WeaponFixedDescriptionLabel",i.description,me[null!=(o=i.descriptionTone)?o:"muted"]);
        var c=this.findTipsNode("WeaponFixedIcon");
        c&&this.setPrefabIcon(c,i.iconPath,s),this.renderPrefabActions(i.actions),this.finishPrefabRender(e,t,n,!1,760,!0)
    }
    renderHeroPrefab(e,t,i,n,s) {
        var o=i.heroDetails;
        if(o){
            this.setPrefabContentActive(V,!1),this.setPrefabContentActive(H,!1),this.setPrefabContentActive(I,!0),this.setPrefabContentActive(J,!1),this.renderPrefabActions(void 0),this.applyTipsBackgroundOpacity(this.findTipsNode(I)),this.setPrefabLabel("HeroTitleLabel",i.title,me[i.quality]),this.setPrefabLabel(j,o.heroText,me[i.quality]),this.setPrefabLabel(_,"攻击力: "+o.attack,this.getBuffedHeroStatColor(o.attack,me.green)),this.setPrefabLabel(Y,"攻击速度: "+o.attackSpeed,this.getBuffedHeroStatColor(o.attackSpeed,me.yellow)),this.setPrefabLabel(G,"暴击率: "+o.critChance,me.muted),this.setPrefabLabel(U,"暴击伤害: "+o.critDamage,me.muted),this.raiseHeroAttributeText(),this.setPrefabLabel(q,this.getHeroCurrentWeaponText(o),o.hasWeapon?me.green:me.muted),this.setPrefabLabel(Z,o.weaponEffect,(o.hasWeapon,me.muted));
            var a=this.configureHeroWeaponEffectLayout(o.weaponEffect),r=this.getHeroTipsRequiredHeight(!!i.experience,a);
            this.deps.ensureTransform(t,te,r),this.renderHeroExperience(i,r);
            var l=this.findTipsNode("HeroIcon"),h=this.findTipsNode(j);
            this.setPrefabNodeActive(l,!1),this.setPrefabNodeActive(h,!0),this.setPrefabNodeActive(this.findTipsNode("HeroIconSlot"),!0);
            var d=this.findTipsNode("HeroWeaponIcon");
            this.setPrefabNodeActive(this.findTipsNode(X),o.hasWeapon),this.setPrefabNodeActive(d,o.hasWeapon),o.hasWeapon&&d&&this.setPrefabIcon(d,o.weaponIconPath,null),this.finishPrefabRender(e,t,n,!0,r)
        }
    }
    renderHeroExperience(e,t) {
        var i,n=this.findTipsNode(I);
        if(null!=n&&n.isValid){
            var s=e.experience;
            if(!s)return this.configureHeroWeaponDivider(n,!1),this.configureHeroTipsLayout(n,!1,t),void this.destroyHeroExperience(n);
            var o=this.getOrCreateNode(n,K,!0);
            o.layer=n.layer,o.active=!0,this.deps.ensureTransform(o,526,42),o.setPosition(l.ZERO),o.setSiblingIndex(1),this.configureHeroWeaponDivider(n,!0),this.configureHeroTipsLayout(n,!0,t);
            var a=Math.max(0,s.max),r=Math.max(0,Math.min(a,s.current)),h=a>0?r/a:1,d=a>0?null!=(i=s.label)?i:"经验 "+r+" / "+a:"经验 已满级";
            this.createLabel(o,"HeroExperienceText",d,-157,10,21,me.blue,24,!1,420,!0,!1,!0),this.drawHeroExperienceBar(o,h)
        }
    }
    configureHeroTipsLayout(e,t,i) {
        var n=t?394:358;
        this.deps.ensureTransform(e,586,Math.max(n,i));
        var s=e.getComponent(c);
        s&&(s.paddingTop=t?26:30,s.paddingBottom=t?26:30,s.spacingY=t?4:7)
    }
    configureHeroWeaponEffectLayout(e) {
        var t,i,n=this.findTipsNode(Z),s=null==n?void 0:n.getComponent(u),o=null==n?void 0:n.getComponent(p),a=null!=(t=null==s?void 0:s.contentSize.width)?t:420;
        o&&(o.fontSize=26,o.lineHeight=34);
        var r=null!=(i=null==o?void 0:o.lineHeight)?i:34,l=Math.max(8,Math.floor(a/26)),h=Math.max(1,this.wrapText(e,l).length),d=Math.max(72,h*r);
        return s&&s.setContentSize(a,d),this.configureHeroWeaponRowHeight(d)
    }
    configureHeroWeaponRowHeight(e) {
        for(var t,i,n,s,o=null!=(t=null==(i=this.findTipsNode(X))||null==(i=i.getComponent(u))?void 0:i.contentSize.height)?t:ie,a=(null!=(n=null==(s=this.findTipsNode(q))||null==(s=s.getComponent(u))?void 0:s.contentSize.height)?n:32)+6+e,r=Math.max(132,8+Math.max(o,a)+12),l=0,h=["HeroWeaponRow","HeroWeaponTextContent"]; l<h.length;
        l++){
            var d,c=h[l],p=null==(d=this.findTipsNode(c))?void 0:d.getComponent(u);
            p&&p.setContentSize(p.contentSize.width,r)
        }return this.alignHeroWeaponRowContent(r),r
    }
    alignHeroWeaponRowContent(e) {
        var t,i,n,s,o=null!=(t=null==(i=this.findTipsNode(X))||null==(i=i.getComponent(u))?void 0:i.contentSize.height)?t:ie,a=null!=(n=null==(s=this.findTipsNode(q))||null==(s=s.getComponent(u))?void 0:s.contentSize.height)?n:32,r=e/2-8-a/2;
        this.setPrefabNodeY(X,e/2-8-o/2),this.setPrefabNodeY(q,r+4),this.setPrefabNodeY(Z,r-a/2-6+4)
    }
    raiseHeroAttributeText() {
        for(var e=0,t=[_,Y,G,U]; e<t.length;
        e++){
            var i=t[e];
            this.setPrefabNodeBaselineOffsetY(i,4)
        }
    }
    configureHeroWeaponDivider(e,t) {
        var i,n=this.getOrCreateNode(e,"HeroWeaponDivider",!0);
        n.layer=e.layer,n.active=!0,this.deps.ensureTransform(n,526,2),n.setPosition(l.ZERO),n.setSiblingIndex(t?2:1);
        var s=null!=(i=n.getComponent(f))?i:n.addComponent(f);
        s.clear(),s.fillColor=de,s.rect(-263,-1,526,2),s.fill()
    }
    setPrefabNodeY(e,t) {
        var i=this.findTipsNode(e);
        if(null!=i&&i.isValid){
            var n=i.position;
            i.setPosition(new l(n.x,t,n.z))
        }
    }
    setPrefabNodeBaselineOffsetY(e,t) {
        var i=this.findTipsNode(e);
        if(null!=i&&i.isValid){
            var n=this.getPrefabNodeYBaseline(i),s=i.position;
            i.setPosition(new l(s.x,n+t,s.z))
        }
    }
    getPrefabNodeYBaseline(e) {
        var t=this.prefabNodeYBaselines.get(e.name);
        if(void 0!==t)return t;
        var i=e.position.y;
        return this.prefabNodeYBaselines.set(e.name,i),i
    }
    getHeroTipsRequiredHeight(e,t) {
        return(e?394:358)+t-164
    }
    destroyHeroExperience(e) {
        var t,i=null!=(t=e.getChildByName("Runtime_HeroExperienceArea"))?t:e.getChildByName(K);
        null!=i&&i.isValid&&i.destroy()
    }
    drawHeroExperienceBar(e,t) {
        var i=this.getOrCreateNode(e,"HeroExperienceBarBg",!0);
        i.layer=e.layer,this.deps.ensureTransform(i,ce,10),i.setPosition(new l(53,-12,0)),this.drawRoundedRect(i,ce,10,5,new a(28,24,19,220));
        var n=Math.max(0,Math.min(1,t))*ce,s=this.getOrCreateNode(e,"HeroExperienceBarFill",!0);
        s.layer=e.layer,this.deps.ensureTransform(s,ce,10),s.setPosition(new l(53,-12,0)),this.drawProgressFill(s,n,10,5,me.orange)
    }
    drawRoundedRect(e,t,i,n,s) {
        var o,a=null!=(o=e.getComponent(f))?o:e.addComponent(f);
        a.clear(),a.fillColor=s,a.roundRect(-t/2,-i/2,t,i,n),a.fill()
    }
    drawProgressFill(e,t,i,n,s) {
        var o,a=null!=(o=e.getComponent(f))?o:e.addComponent(f);
        if(a.clear(),!(t<=0)){
            a.fillColor=s;
            var r=Math.min(n,t/2,i/2);
            a.roundRect(-210,-i/2,t,i,r),a.fill()
        }
    }
    finishPrefabRender(e,t,i,n,s,o) {
        var a;
        void 0===n&&(n=!1),void 0===o&&(o=!1),e.active=!0,this.refreshPrefabLayouts(t);
        var d,c=t.getComponent(u),p=Math.max(300,null!=(a=null!=s?s:null==c?void 0:c.height)?a:300);
        void 0!==s&&this.deps.ensureTransform(t,null!=(d=null==c?void 0:c.contentSize.width)?d:te,p);
        t.setPosition(o?l.ZERO:n?this.getFixedTopPanelLocalPosition(e,p,100):this.getPanelLocalPosition(e,i,p)),this.prepareDismissLayer(e,t),this.bindGlobalDismiss(),t.setScale(new l(.96,.96,1)),r.stopAllByTarget(t),h(t).to(.08,{
            scale:new l(1,1,1)
        }).start(),e.setSiblingIndex(this.deps.getNodeChildCount(e.parent)-1)
    }
    resetPanelForRender(e,t) {
        e.active=!0,r.stopAllByTarget(t),t.setScale(l.ONE),this.hideHandCompactContent(t),this.renderPrefabActions(void 0),this.setPrefabContentActive(J,!1)
    }
    renderHandCompact(e,t,i,n) {
        this.setPrefabContentActive(V,!1),this.setPrefabContentActive(I,!1);
        var s=this.recreateHandCompactContentRoot(t);
        s.active=!0,s.layer=t.layer,this.hidePanelChildrenExcept(t,s),s.setSiblingIndex(this.deps.getNodeChildCount(t)-1);
        var o=this.getCompactStatRows(i),a=this.getCompactDescriptionText(i),d=this.getCompactDescriptionLines(a),c=d.length,u=28*o.length,p=c>0?6+26*c:0,f=Math.max(178,64+u+p+20);
        this.deps.ensureTransform(t,ue,f),this.deps.ensureTransform(s,ue,f),s.setPosition(l.ZERO),t.setPosition(this.getFixedTopPanelLocalPosition(e,f,100)),this.createCompactBackground(s,f),this.createCompactIcon(s,i,f,n),this.createLabel(s,F,i.title,pe,f/2-22-17,28,me[i.quality],34,!0,430,!0,!1,!0),this.createCompactStatGrid(s,o,f),d.length>0&&this.createCompactDescription(s,d,f,o.length),this.prepareDismissLayer(e,t),e.active=!0,this.bindGlobalDismiss(),t.setScale(new l(.98,.98,1)),r.stopAllByTarget(t),h(t).to(.08,{
            scale:l.ONE
        }).start(),e.setSiblingIndex(this.deps.getNodeChildCount(e.parent)-1)
    }
    hideHandCompactContent(e) {
        var t=e.getChildByName(D);
        null!=t&&t.isValid&&t.destroy()
    }
    destroyHandCompactContent() {
        var e,t=null==(e=this.panel)?void 0:e.getChildByName(D);
        null!=t&&t.isValid&&t.destroy()
    }
    recreateHandCompactContentRoot(e) {
        this.hideHandCompactContent(e);
        var t=new g(D);
        return t.layer=e.layer,e.addChild(t),t
    }
    hidePanelChildrenExcept(e,i) {
        for(var n,s=t(w(e)); !(n=s()).done;
        ){
            var o=n.value;
            o.active=o===i
        }
    }
    setPrefabContentActive(e,t) {
        var i=this.findTipsNode(e);
        this.setPrefabNodeActive(i,t)
    }
    setPrefabNodeActive(e,t) {
        null!=e&&e.isValid&&(e.active=t)
    }
    renderPrefabActions(e) {
        var t,i,n=this.findTipsNode("WeaponActions");
        if(null!=n&&n.isValid){
            if(this.activeActions=(null!=e?e:[]).slice(0,2),n.active=this.activeActions.length>0,!n.active)return this.configurePrefabActionButton($,null,0),void this.configurePrefabActionButton(ee,null,0);
            var s=null!=(t=this.activeActions.find((function(e){
                return"sweep_stage"!==e.id
            })))?t:null,o=null!=(i=this.activeActions.find((function(e){
                return"sweep_stage"===e.id
            })))?i:null,a=!(!s||!o);
            this.configurePrefabActionButton($,s,a?-142:0),this.configurePrefabActionButton(ee,o,a?142:0)
        }else this.activeActions=[]
    }
    configurePrefabActionButton(e,t,i) {
        var n,s,o=this,a=this.findTipsNode(e);
        if(null!=a&&a.isValid&&(x(a,v.EventType.CLICK),a.active=!!t,t)){
            a.setPosition(new l(i,0,a.position.z));
            var r=!1!==t.enabled&&!this.actionBusy;
            (null!=(n=a.getComponent(v))?n:a.addComponent(v)).interactable=r,a.on(v.EventType.CLICK,(function(){
                o.triggerTipsAction(t),o.isDismissTouchPassthroughEnabled()&&o.dismiss()
            }),this);
            var h=a.getComponent(d);
            h&&(h.grayscale=!r);
            var c=null==(s=a.getChildByName("ActionLabel"))?void 0:s.getComponent(p);
            c&&(c.string=t.label,c.color=r?ve:be,this.applyTipsLabelOutline(c),B.applyToLabel(c));
            var u=a.getChildByName("ActionIcon");
            null!=u&&u.isValid&&(u.active=!!t.iconPath,t.iconPath&&this.setPrefabIcon(u,t.iconPath,null))
        }
    }
    triggerTipsAction(_a0) {
        var e=n(s().mark((function e(t){
            var i,n;
            return s().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.actionBusy&&!1!==t.enabled){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:return this.actionBusy=!0,this.renderPrefabActions(this.activeActions),e.prev=4,e.next=7,t.onTrigger();
                    case 7:e.next=12;
                    break;
                    case 9:e.prev=9,e.t0=e.catch(4),console.warn("[BattleItemTipsView] Action failed: "+t.id,e.t0);
                    case 12:return e.prev=12,this.actionBusy=!1,!this.disposed&&null!=(i=this.root)&&i.isValid&&this.root.active&&(this.renderPrefabActions(this.activeActions),null!=(n=this.panel)&&n.isValid&&this.refreshPrefabLayouts(this.panel)),e.finish(12);
                    case 16:case"end":return e.stop()
                }
            }),e,this,[[4,9,12,16]])
        })));

        return e.apply(this,arguments)
    }
    applyTipsBackgroundOpacity(e) {
        this.applyTipsBackgroundSpriteOpacity(null==e?void 0:e.getComponent(d))
    }
    applyTipsBackgroundSpriteOpacity(e) {
        if(e){
            var t=e.color;
            e.color=new a(t.r,t.g,t.b,ge)
        }
    }
    setPrefabLabel(e,t,i) {
        var n,s=null==(n=this.findTipsNode(e))?void 0:n.getComponent(p);
        s&&(s.string=t,s.color=i,this.applyTipsLabelOutline(s))
    }
    getBuffedHeroStatColor(e,t) {
        return e.includes("(+")?t:me.muted
    }
    setPrefabExperience(e) {
        var t,i,n=this.findTipsNode("ExpArea");
        if(null!=n&&n.isValid){
            var s=e.experience;
            if(n.active=!!s,s){
                var o=Math.max(0,s.current),a=Math.max(0,s.max);
                this.setPrefabLabel(R,null!=(t=s.label)?t:"经验 "+o+" / "+a,me.blue);
                var r=null==(i=this.findTipsNode("ExpBarBg"))?void 0:i.getComponent(u),h=this.findTipsNode("ExpBarFill"),d=null==h?void 0:h.getComponent(u);
                if(r&&d&&null!=h&&h.isValid){
                    var c=a>0?Math.max(0,Math.min(1,o/a)):1;
                    d.setContentSize(r.contentSize.width*c,d.contentSize.height),h.setPosition(new l(0,0,0))
                }
            }else this.setPrefabLabel(R,"",me.blue)
        }
    }
    refreshPrefabLayouts(e) {
        var t=[];
        this.collectLayoutsPostOrder(e,t);
        for(var i=0,n=t; i<n.length;
        i++){
            n[i].updateLayout()
        }
    }
    collectLayoutsPostOrder(e,i) {
        for(var n,s=t(w(e)); !(n=s()).done;
        ){
            var o=n.value;
            this.collectLayoutsPostOrder(o,i)
        }var a=e.getComponent(c);
        a&&i.push(a)
    }
    getPrefabActiveEffectIconY(e) {
        var t;
        if("weapon"===e.layoutVariant)return 150;
        var i=this.findTipsNode(F);
        return null!=(t=null==i?void 0:i.position.y)?t:150
    }
    setPrefabIcon(e,t,i) {
        var n,s,o,a=this,r=null!=(n=e.getComponent(d))?n:e.addComponent(d),l=e.getComponent(u),h=this.getPrefabIconLayoutBaseline(e);
        l&&h&&l.setContentSize(h.width,h.height);
        var c=null!=(s=null==l?void 0:l.contentSize.width)?s:ie,p=null!=(o=null==l?void 0:l.contentSize.height)?o:ie;
        if(i)Ce(r,i,t,c,p);
        else if(t){
            var f=this.serial;
            r.spriteFrame=null,L.loadSpriteFrame(t,(function(i,n){
                !a.disposed&&f===a.serial&&!i&&n&&e.isValid&&Ce(r,n,t,c,p)
            }))
        }else r.spriteFrame=null
    }
    getPrefabIconLayoutBaseline(e) {
        var t=e.getComponent(u);
        if(!t)return null;
        var i=e.name,n=this.prefabIconLayoutBaselines.get(i);
        if(n)return n;
        var s={
            width:t.contentSize.width,height:t.contentSize.height
        };
        return this.prefabIconLayoutBaselines.set(i,s),s
    }
    ensureRoot() {
        var e,t=this.deps.getEffectRoot();
        if(!t||this.disposed)throw new Error("Battle item tips requires EffectRoot");
        if(this.tipPrefab&&this.deps.tipsPrefabPath){
            var i;
            if(null!=(i=this.root)&&i.isValid)return this.root;
            var n=b(this.tipPrefab);
            return n.name=N,this.deps.ensureTransform(n,oe,ae),n.setPosition(new l(0,0,0)),t.addChild(n),this.root=n,n
        }if(null!=(e=this.root)&&e.isValid)return this.root;
        var s=new g(N);
        return this.deps.ensureTransform(s,oe,ae),s.setPosition(new l(0,0,0)),t.addChild(s),this.root=s,s
    }
    ensurePanel(e) {
        var t;
        if(null!=(t=this.panel)&&t.isValid){
            var i=this.panel;
            return this.bindPanelTouchBehavior(i),i
        }var n=e.getChildByName(A);
        if(null!=n&&n.isValid)return this.panel=n,this.bindPanelTouchBehavior(n),n;
        var s=new g(A);
        return this.bindPanelTouchBehavior(s),e.addChild(s),this.panel=s,s
    }
    bindPanelTouchBehavior(e) {
        x(e,g.EventType.TOUCH_START),x(e,g.EventType.TOUCH_END),this.isDismissTouchPassthroughEnabled()||(e.on(g.EventType.TOUCH_START,(function(e){
            e.propagationStopped=!0
        })),e.on(g.EventType.TOUCH_END,(function(e){
            e.propagationStopped=!0
        })))
    }
    prepareDismissLayer(e,t) {
        var i=this.ensureDismissLayer(e);
        t.setSiblingIndex(this.deps.getNodeChildCount(e)-1),!this.deps.dismissOnAnyTouch||this.isDismissTouchPassthroughEnabled()?i.setSiblingIndex(0):i.setSiblingIndex(this.deps.getNodeChildCount(e)-1)
    }
    ensureDismissLayer(e) {
        var t,i=e.getChildByName(E);
        return null!=(t=i)&&t.isValid||(i=new g(E),e.addChild(i)),i.active=!0,i.layer=e.layer,i.setPosition(new l(0,0,-1)),this.deps.ensureTransform(i,oe,ae),x(i,g.EventType.TOUCH_START),x(i,g.EventType.TOUCH_END),x(i,g.EventType.TOUCH_CANCEL),this.deps.dismissOnAnyTouch&&!this.isDismissTouchPassthroughEnabled()&&(i.on(g.EventType.TOUCH_START,this.onDismissLayerTouchStart,this),i.on(g.EventType.TOUCH_END,this.stopDismissLayerTouchPropagation,this),i.on(g.EventType.TOUCH_CANCEL,this.stopDismissLayerTouchPropagation,this)),i
    }
    onDismissLayerTouchStart(e) {
        e.propagationStopped=!0,this.dismissedTouchStartIds.add(e.getID()),this.dismiss()
    }
    stopDismissLayerTouchPropagation(e) {
        e.propagationStopped=!0
    }
    recreateDynamicContentRoot(e) {
        var t=e.getChildByName(V);
        null!=t&&t.isValid&&(t.removeFromParent(),t.destroy());
        var i=new g(V);
        return e.addChild(i),i
    }
    clearRuntimeChildren(e) {
        for(var i,n=t(w(e)); !(i=n()).done;
        ){
            i.value.destroy()
        }
    }
    dismiss() {
        var e,t,i;
        null!=(e=this.root)&&e.isValid&&this.root.active&&(this.hide(),null==(t=(i=this.deps).onDismiss)||t.call(i))
    }
    bindGlobalDismiss() {
        var e,t,i;
        this.globalDismissBound||(m.on(C.EventType.TOUCH_START,this.onGlobalTouchStart,this),this.globalDismissBound=!0);
        var n=null!=(e=null==(t=(i=this.deps).getDismissCaptureRoot)?void 0:t.call(i))?e:null;
        null!=n&&n.isValid&&this.dismissCaptureRoot!==n&&(this.unbindDismissCapture(),n.on(g.EventType.TOUCH_START,this.onCapturedTouchStart,this,!0),this.dismissCaptureRoot=n)
    }
    unbindGlobalDismiss() {
        this.globalDismissBound&&(m.off(C.EventType.TOUCH_START,this.onGlobalTouchStart,this),this.globalDismissBound=!1),this.unbindDismissCapture()
    }
    unbindDismissCapture() {
        x(this.dismissCaptureRoot,g.EventType.TOUCH_START,this.onCapturedTouchStart,this,!0),this.dismissCaptureRoot=null
    }
    onCapturedTouchStart(e) {
        this.onGlobalTouchStart(e)
    }
    onGlobalTouchStart(e) {
        var t;
        if(this.clearTouchStartDismissals(),null!=(t=this.root)&&t.isValid&&this.root.active){
            var i=this.isDismissTouchPassthroughEnabled();
            i&&this.isTouchInsideEnabledAction(e)||!this.deps.dismissOnAnyTouch&&this.isTouchInsidePanel(e)||(i||this.dismissedTouchStartIds.add(e.getID()),this.dismiss())
        }else this.unbindGlobalDismiss()
    }
    isTouchInsidePanel(e) {
        return this.isTouchInsideNode(e,this.panel)
    }
    isTouchInsideEnabledAction(e) {
        for(var t=0,i=[$,ee]; t<i.length;
        t++){
            var n=i[t],s=this.findTipsNode(n),o=null==s?void 0:s.getComponent(v);
            if(null!=s&&s.isValid&&s.activeInHierarchy&&null!=o&&o.enabled&&o.interactable&&this.isTouchInsideNode(e,s))return!0
        }return!1
    }
    isTouchInsideNode(e,t) {
        var i=null==t?void 0:t.getComponent(u);
        if(null==t||!t.isValid||!i)return!1;
        var n=e.getUILocation(),s=i.convertToNodeSpaceAR(new l(n.x,n.y,0)),o=i.contentSize,a=-o.width*i.anchorX,r=o.width*(1-i.anchorX),h=-o.height*i.anchorY,d=o.height*(1-i.anchorY);
        return s.x>=a&&s.x<=r&&s.y>=h&&s.y<=d
    }
    createBackground(e,t) {
        var i,n=this.getOrCreateNode(e,H,!1),s=null!=(i=n.getComponent(d))?i:n.addComponent(d);
        s.type=d.Type.SLICED,s.sizeMode=d.SizeMode.CUSTOM,s.spriteFrame=this.bgSpriteFrame,s.type=d.Type.SLICED,s.sizeMode=d.SizeMode.CUSTOM,this.applyTipsBackgroundSpriteOpacity(s),this.deps.ensureTransform(n,te,t).setContentSize(te,t),n.setPosition(new l(0,0,0)),n.parent||e.addChild(n),n.setSiblingIndex(0)
    }
    createIcon(e,t,i,n) {
        var s,o=this,a=this.getOrCreateNode(e,z,!0);
        this.deps.ensureTransform(a,ie,ie),a.setPosition(new l(-225,i,0));
        var r=null!=(s=a.getComponent(d))?s:a.addComponent(d);
        r.spriteFrame=this.iconBgSpriteFrame,r.type=d.Type.SLICED,r.sizeMode=d.SizeMode.CUSTOM;
        var h,c=this.getOrCreateNode(a,k,!0),u=this.deps.ensureTransform(c,64,64);
        if(n)Ce(null!=(h=c.getComponent(d))?h:c.addComponent(d),n,t.iconPath,u.contentSize.width,u.contentSize.height);
        else if(t.iconPath){
            var p=this.serial;
            L.loadSpriteFrame(t.iconPath,(function(e,i){
                var n;
                !o.disposed&&p===o.serial&&!e&&i&&c.isValid&&Ce(null!=(n=c.getComponent(d))?n:c.addComponent(d),i,t.iconPath,64,64)
            }))
        }
    }
    createTitle(e,t,i,n,s,o) {
        if(this.createLabel(e,F,t.title,ne,i.titleY,29,me[t.quality],36,!0,se,!1),n){
            var a=Math.max(36,36*o);
            this.createLabel(e,M,n,ne,i.subtitleY,28,me.blue,a,!1,s,!1,!0)
        }
    }
    createActiveEffectIcons(e,i,n) {
        var s,o=this,a=this.isPrefabMode?this.findChildRecursive(e,W):e.getChildByName(W);
        if(null!=a&&a.isValid)for(var r,h=t(w(a)); !(r=h()).done;
        ){
            r.value.destroy()
        }var c=null!=(s=i.activeEffectIcons)?s:[];
        if(0!==c.length){
            var u=null!=a&&a.isValid?a:new g(W);
            if(null==a||!a.isValid){
                if(this.isPrefabMode)return;
                this.deps.ensureTransform(u,te,he),u.setPosition(new l(0,n,0)),e.addChild(u),u.setSiblingIndex(this.deps.getNodeChildCount(e)-1)
            }c.forEach((function(e,t){
                var i=new g("ActiveEffectIcon_"+e.itemId);
                o.deps.ensureTransform(i,he,he);
                var n=o.getActiveEffectIconX(u,t);
                i.setPosition(new l(n,0,0)),u.addChild(i);
                var s=i.addComponent(d);
                s.sizeMode=d.SizeMode.CUSTOM;
                var a=o.serial;
                L.loadSpriteFrame(e.iconPath,(function(e,t){
                    !o.disposed&&a===o.serial&&!e&&t&&i.isValid&&y(s,t,he,he)
                }))
            }))
        }
    }
    getActiveEffectIconX(e,t) {
        var i=e.getComponent(u);
        return this.isPrefabMode&&i?i.contentSize.width*(1-i.anchorX)-18-44*t:230-44*t
    }
    createDescription(e,t,i,n,s) {
        if(t&&!(i<=0)){
            var o=Math.max(36,36*i);
            this.createLabel(e,O,t,ne,n-o/2,25,me.muted,o,!1,s,!0,!0)
        }
    }
    createCompactBackground(e,t) {
        var i,n=this.getOrCreateNode(e,H,!0),s=null!=(i=n.getComponent(d))?i:n.addComponent(d);
        s.type=d.Type.SLICED,s.sizeMode=d.SizeMode.CUSTOM,s.spriteFrame=this.bgSpriteFrame,this.applyTipsBackgroundSpriteOpacity(s),this.deps.ensureTransform(n,ue,t).setContentSize(ue,t),n.setPosition(l.ZERO),n.setSiblingIndex(0)
    }
    createCompactIcon(e,t,i,n) {
        var s,o,a=this,r=this.getOrCreateNode(e,z,!0);
        this.deps.ensureTransform(r,66,66),r.setPosition(new l(-260,i/2-70,0));
        var h=null!=(s=r.getComponent(d))?s:r.addComponent(d);
        h.spriteFrame=this.iconBgSpriteFrame,h.type=d.Type.SLICED,h.sizeMode=d.SizeMode.CUSTOM;
        var c=this.getOrCreateNode(r,k,!0),u=this.deps.ensureTransform(c,56,56);
        c.setPosition(l.ZERO);
        var p=null!=(o=c.getComponent(d))?o:c.addComponent(d);
        if(n)Ce(p,n,t.iconPath,u.contentSize.width,u.contentSize.height);
        else if(t.iconPath){
            var f=this.serial;
            p.spriteFrame=null,L.loadSpriteFrame(t.iconPath,(function(e,i){
                !a.disposed&&f===a.serial&&!e&&i&&c.isValid&&Ce(p,i,t.iconPath,u.contentSize.width,u.contentSize.height)
            }))
        }else p.spriteFrame=null
    }
    createCompactStatGrid(e,t,i) {
        var n=this,s=i/2-22-34-8-14;
        t.forEach((function(t,i){
            t.forEach((function(t,o){
                n.createLabel(e,"CompactStat_"+i+"_"+o,t.text,0===o?-198:19,s-28*i,23,t.color,28,!1,203,!0,!1,!0)
            }))
        }))
    }
    createCompactDescription(e,t,i,n) {
        var s=this,o=i/2-22-34-8-28*n-6-13;
        t.forEach((function(t,i){
            s.createLabel(e,"CompactDescription_"+i,t,pe,o-26*i,22,me.muted,26,!1,435,!0,!1,!0)
        }))
    }
    getCompactStatRows(e) {
        for(var t=this,i=e.stats.filter((function(e){
            return e.label&&e.value
        })).map((function(e){
            var i; return{
                text:t.getCompactStatLabel(e.label)+":"+t.getCompactStatValue(e.label,e.value),color:me[null!=(i=e.tone)?i:"blue"]
            }
        })),n=[],s=0;
        s<i.length;
        s+=2)n.push(i.slice(s,s+2));
        return n
    }
    getCompactStatLabel(e) {
        var t;
        return null!=(t={
            "攻击力":"攻击","攻击速度":"攻速","攻击范围":"范围","暴击率":"暴击","暴击伤害":"暴伤","伤害加成":"增伤","攻速加成":"速加成","范围加成":"范围加","远距增伤":"远距","眩晕目标":"眩晕","眩晕概率":"晕率","出生地伤害":"出生地","当前等级":"等级","阵营色":"阵营","可组合":"组合"
        }[e])?t:e
    }
    getCompactStatValue(e,t) {
        var i,n,s,o;
        return"远距增伤"===e?(null!=(i=null==(n=t.match(/\+[\d.]+%/))?void 0:n[0])?i:t)+"/格":"出生地伤害"===e?"+"+(null!=(s=null==(o=t.match(/[\d.]+%/))?void 0:o[0])?s:t)+"伤害":t.replace(/\s+/g,"")
    }
    getCompactDescriptionText(e) {
        return e.description?e.description.replace(/\n+/g," "):""
    }
    getCompactDescriptionLines(e) {
        if(!e)return[];
        var t=Math.max(8,Math.floor(435/23));
        return this.wrapText(e,t)
    }
    getFixedTopPanelLocalPosition(e,t,i) {
        var n=this.getVisibleTipsSize(e),s=t/2,o=n.height/2-re,a=-n.height/2+re+s,r=o-s,h=o-i-s,d=a>r?r:this.clamp(h,a,r);
        return new l(0,d,0)
    }
    createLabel(e,t,i,n,s,o,a,r,h,d,c,u,f) {
        var g;
        void 0===d&&(d=se),void 0===c&&(c=!1),void 0===u&&(u=!1),void 0===f&&(f=!1);
        var v=this.getOrCreateNode(e,t,c);
        this.deps.ensureTransform(v,d,r).setAnchorPoint(0,.5),v.setPosition(new l(n,s,0));
        var b=null!=(g=v.getComponent(p))?g:v.addComponent(p);
        return b.string=i,b.fontSize=o,b.lineHeight=r,b.color=a,b.horizontalAlign=p.HorizontalAlign.LEFT,b.verticalAlign=p.VerticalAlign.CENTER,b.enableWrapText=u,b.overflow=u?p.Overflow.RESIZE_HEIGHT:p.Overflow.NONE,this.applyTipsLabelOutline(b),f&&B.applyToLabel(b),v
    }
    applyTipsLabelOutline(e) {
        e.enableOutline=!0,e.outlineColor=fe,e.outlineWidth=2
    }
    getOrCreateNode(e,t,i) {
        void 0===i&&(i=!1);
        var n="Runtime_"+t,s=i&&e.getChildByName(n)||e.getChildByName(t);
        if(null!=s&&s.isValid)return s.active=!0,s.layer=e.layer,s;
        var o=new g(i?n:t);
        return o.layer=e.layer,e.addChild(o),o
    }
    findTipsNode(e) {
        return this.findChildRecursive(this.panel,e)
    }
    findChildRecursive(e,i) {
        if(!e)return null;
        if(e.name===i)return e;
        for(var n,s=t(w(e)); !(n=s()).done;
        ){
            var o=n.value,a=this.findChildRecursive(o,i);
            if(a)return a
        }return null
    }
    getPanelLocalPosition(e,t,i) {
        var n=e.getComponent(u);
        if(!n)return new l(0,0,0);
        var s=this.getVisibleTipsSize(e),o=n.convertToNodeSpaceAR(t),a=o.x,r=o.y+i/2+96,h=i/2,d=-s.width/2+300+re,c=s.width/2-300-re,p=-s.height/2+h+re,f=s.height/2-h-re;
        return a=d>c?0:this.clamp(a,d,c),r=p>f?f:this.clamp(r,p,f),new l(a,r,0)
    }
    getVisibleTipsSize(e) {
        var t,i,n=T.getVisibleSize(),s=null==(t=e.getComponent(u))?void 0:t.contentSize,o=null==(i=e.parent)||null==(i=i.getComponent(u))?void 0:i.contentSize,a=this.getPositiveNumbers([n.width,null==o?void 0:o.width,null==s?void 0:s.width,oe]),r=this.getPositiveNumbers([n.height,null==o?void 0:o.height,null==s?void 0:s.height,ae]);
        return{
            width:Math.min.apply(Math,a),height:Math.min.apply(Math,r)
        }
    }
    getPositiveNumbers(e) {
        return e.filter((function(e){
            return"number"==typeof e&&Number.isFinite(e)&&e>0
        }))
    }
    clamp(e,t,i) {
        return Math.max(t,Math.min(i,e))
    }
    getLayout(e,t) {
        var i=e>0?36*e:0,n=t>0?36*t:0,s=64+(i>0?18+i:0)+(n>0?30+n:0)+42,o=Math.max(300,2*Math.ceil(s/2)),a=o/2-28-18,r=a-18-18-i/2;
        return{
            height:o,titleY:a,subtitleY:r,descriptionLineY:(i>0?r-i/2:a-18)-30,iconY:a-12
        }
    }
    wrapText(e,i) {
        if(!e)return[];
        for(var n,s=[],o=t(e.split("\n")); !(n=o()).done;
        ){
            var a=n.value;
            if(a)for(var r=0; r<a.length;
            r+=i)s.push(a.slice(r,r+i));
            else s.push("")
        }return s
    }
    getEffectText(e) {
        return e.heroDetails?[e.stats.filter((function(e){
            return e.label&&e.value
        })).map((function(e){
            return e.label+"："+e.value
        })).join("\n"),this.getHeroCurrentWeaponText(e.heroDetails)].filter((function(e){
            return e.length>0
        })).join("\n"):"weapon"===e.layoutVariant?e.stats.filter((function(e){
            return e.label&&e.value
        })).map((function(e){
            return e.label+"："+e.value
        })).join("\n"):e.subtitle
    }
    getDescriptionText(e) {
        var t;
        return null!=(t=e.heroDetails)&&t.weaponEffect?e.heroDetails.weaponEffect:e.description?e.description:e.stats.filter((function(e){
            return e.label&&e.value
        })).map((function(e){
            return e.label+" "+e.value
        })).join(" · ")
    }
    getHeroCurrentWeaponText(e) {
        return e.hasWeapon?"当前武器："+e.weaponName:"当前武器：未配置"
    }
    getDescriptionWidth(e) {
        var t,i,n=e.getChildByName(V),s=null==n?void 0:n.getChildByName(O),o=null!=(t=null==s||null==(i=s.getComponent(u))?void 0:i.width)?t:420;
        return Math.max(120,Math.min(se,o))
    }
    getEffectWidth(e) {
        var t,i,n=e.getChildByName(V),s=null==n?void 0:n.getChildByName(M),o=null!=(t=null==s||null==(i=s.getComponent(u))?void 0:i.width)?t:se;
        return Math.max(120,Math.min(se,o))
    }
    getDescriptionMaxChars(e) {
        return Math.max(6,Math.floor(e/25))
    }
    getEffectMaxChars(e) {
        return Math.max(6,Math.floor(e/27))
    }
    ensureAssets(e) {
        var t=this;
        this.disposed||(this.bgSpriteFrame&&this.iconBgSpriteFrame?this.ensureTipsPrefab((function(){
            return e()
        })):this.ensureBgSpriteFrame((function(){
            t.ensureIconBgSpriteFrame((function(){
                t.ensureTipsPrefab(e)
            }))
        })))
    }
    ensureBgSpriteFrame(e) {
        var t=this;
        this.disposed||(this.bgSpriteFrame?e():this.bgLoading?this.bgLoadCallbacks.push(e):(this.bgLoading=!0,this.bgLoadCallbacks.push(e),L.loadSpriteFrame(P.ui.tipsBackground,(function(e,i){
            if(t.bgLoading=!1,t.disposed)t.bgLoadCallbacks.length=0;
            else{
                if(e||!i)return t.bgLoadCallbacks.length=0,void console.warn("[BattleItemTipsView] Failed to load tips background: "+P.ui.tipsBackground,e);
                t.bgSpriteFrame=i,t.bgLoadCallbacks.splice(0).forEach((function(e){
                    return e()
                }))
            }
        }))))
    }
    ensureIconBgSpriteFrame(e) {
        var t=this;
        this.disposed||(this.iconBgSpriteFrame?e():this.iconBgLoading?this.iconBgLoadCallbacks.push(e):(this.iconBgLoading=!0,this.iconBgLoadCallbacks.push(e),L.loadSpriteFrame(le,(function(e,i){
            if(t.iconBgLoading=!1,t.disposed)t.iconBgLoadCallbacks.length=0;
            else{
                if(e||!i)return t.iconBgLoadCallbacks.length=0,void console.warn("[BattleItemTipsView] Failed to load tips icon bg: "+le,e);
                t.iconBgSpriteFrame=i,t.iconBgLoadCallbacks.splice(0).forEach((function(e){
                    return e()
                }))
            }
        }))))
    }
    ensureTipsPrefab(e) {
        var t=this,i=this.deps.tipsPrefabPath;
        !i||this.tipPrefab||this.tipsPrefabLoadFailed?e():this.tipsPrefabLoading?this.tipsPrefabLoadCallbacks.push(e):(this.tipsPrefabLoading=!0,this.tipsPrefabLoadCallbacks.push(e),L.loadPrefab(i,(function(e,n){
            if(t.tipsPrefabLoading=!1,t.disposed)t.tipsPrefabLoadCallbacks.length=0;
            else{
                if(e||!n)return t.tipsPrefabLoadFailed=!0,console.warn("[BattleItemTipsView] Failed to load tips prefab: "+i,e),void t.tipsPrefabLoadCallbacks.splice(0).forEach((function(e){
                    return e()
                }));
                t.tipPrefab=n,t.tipsPrefabLoadCallbacks.splice(0).forEach((function(e){
                    return e()
                }))
            }
        })))
    }
    get isPrefabMode() {
        return!(!this.tipPrefab||!this.deps.tipsPrefabPath)
    }
}

const e = BattleItemTipsView;
