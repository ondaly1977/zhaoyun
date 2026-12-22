// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponHallPopupController.ts（System.register 反编译，局部变量名已混淆）
import { inheritsLoose, createForOfIteratorHelperLoose, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, _decorator, Color, Label, Mask, ScrollView, Layout, Size, Node, Sprite, UIOpacity, Graphics, instantiate, UITransform, Button, Vec3, Vec2, Tween, tween, Component } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleConfigLoader } from './BattleConfigLoader';
import { BattleConfigRepository } from './BattleConfigRepository';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';
import { BattleItemTipsView } from './BattleItemTipsView';
import { BATTLE_WEAPON_TYPE_LABELS, BATTLE_WEAPON_QUALITY_LABELS, canHeroEquipBattleWeapon, HERO_ALLOWED_WEAPON_TYPES, BATTLE_WEAPONS, getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { getBattleWeaponBestAvailableRewardTrialOrder, getBattleWeaponDisplayOrder } from './BattleWeaponUnlockPlan';
import { getHeroWeaponAttackBonus } from './HeroWeaponStats';
import { isWeaponFragmentSystemEnabled, isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';
import { RunFlowController } from './RunFlowController';
import { AdService } from './AdService';
import { getNodeChildren, safeOff } from './NodeChildren';
import { PlayerRecordService } from './PlayerRecordService';
import { StaminaService } from './StaminaService';
import { WeaponInventoryService } from './WeaponInventoryService';
import { WeaponHallEquipmentService } from './WeaponHallEquipmentService';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupMask } from './PopupMask';
import { UIPrefabPaths } from './UIPrefabPaths';
import { ResourceLoadCache } from './ResourceLoadCache';
import { WeaponFragmentService } from './WeaponFragmentService';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const o = createForOfIteratorHelperLoose;
const n = asyncToGenerator;
const i = regeneratorRuntime;
const r = _decorator;
const s = Color;
const l = Label;
const p = Mask;
const h = ScrollView;
const u = Layout;
const d = Size;
const c = Node;
const g = Sprite;
const f = UIOpacity;
const C = Graphics;
const m = instantiate;
const v = UITransform;
const w = Button;
const T = Vec3;
const S = Vec2;
const y = Tween;
const W = tween;
const H = Component;
const b = AudioManager;
const E = BattleConfigLoader;
const _ = BattleConfigRepository;
const N = BattleItemTipsDataBuilder;
const P = BattleItemTipsView;
const x = BATTLE_WEAPON_TYPE_LABELS;
const R = BATTLE_WEAPON_QUALITY_LABELS;
const O = canHeroEquipBattleWeapon;
const F = HERO_ALLOWED_WEAPON_TYPES;
const I = BATTLE_WEAPONS;
const A = getBattleWeaponDefinition;
const B = getBattleWeaponBestAvailableRewardTrialOrder;
const L = getBattleWeaponDisplayOrder;
const q = getHeroWeaponAttackBonus;
const M = isWeaponFragmentSystemEnabled;
const V = RunFlowController;
const D = AdService;
const z = getNodeChildren;
const k = safeOff;
const U = PlayerRecordService;
const G = StaminaService;
const Y = WeaponInventoryService;
const K = WeaponHallEquipmentService;
const j = isEditorPrefabEditing;
const Q = PopupMask;
const X = UIPrefabPaths;
const Z = ResourceLoadCache;
const J = WeaponFragmentService;

var $;
var ee = r.ccclass;
var te = 860;
var oe = 194;
var ne = oe;
var ie = new s(255,78,78,255);
var ae = "WeaponCollectionProgress";
var re = 176;
var se = new s(24,21,19,235);
var le = new s(255,78,78,255);
var pe = new s(0,0,0,255);
var he = Math.round(76.5);
var ue = Math.round(127.5);
var de = new s(0,0,0,255);
var ce = "WeaponDropHint";
var ge = 255;
var fe = "WeaponNewLabel";
var Ce = new s(55,226,72,255);
var me = "WeaponAutoEquipHint";
var ve = ["hero_wukong","hero_di_bajie","hero_di_shaseng","hero_di_weizheng","hero_di_lijing","hero_tian_change","hero_tian_nezha","hero_tian_yangjian","hero_youming_yanwang","hero_youming_mengpo","hero_youming_mamian","hero_youming_niutou"];
var we = {hero_wukong:"悟空",hero_di_bajie:"八戒",hero_di_shaseng:"沙僧",hero_di_weizheng:"魏征",hero_di_lijing:"李靖",hero_tian_change:"嫦娥",hero_tian_nezha:"哪吒",hero_tian_yangjian:"杨戬",hero_youming_yanwang:"阎王",hero_youming_mengpo:"孟婆",hero_youming_mamian:"马面",hero_youming_niutou:"牛头",hero_niuma:"牛马",hero_wangpo:"王婆"};
var Te = [].concat(ve,["hero_niuma","hero_wangpo"]);
var Se = {tile_blue:"textures/ui/popups/hero_name_blue/spriteFrame",tile_purple:"textures/ui/popups/hero_name_purple/spriteFrame",tile_yellow:"textures/ui/popups/hero_name_yellow/spriteFrame",tile_orange:"textures/ui/popups/hero_name_yellow/spriteFrame"};
var ye = {gray:"muted",blue:"blue",purple:"purple",orange:"orange",red:"red"};
var We = {gray:new s(184,182,174,255),blue:new s(105,198,255,255),purple:new s(185,116,255,255),orange:new s(255,164,45,255),red:new s(255,82,82,255)};
var He = {gray:0,blue:10,purple:20,orange:30,red:40};

@ccclass('WeaponHallPopupController')
export class WeaponHallPopupController extends Component {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        super();
        const t = this;
        this.closeCallback=null,this.weaponSlots=[],this.heroCards=[],this.spriteFrames=new Map,this.pendingSpritePathByNode=new WeakMap,this.weaponActionBusy=!1,this.dragGhost=null,this.draggingWeapon=null,this.dragSourceNode=null,this.dragSourceOpacity=255,this.dragSourceScale=new T(1,1,1),this.dragHoverHeroId=null,this.pendingWeaponTouch=null,this.readOnlyWeaponTouch=null,this.selectedWeaponForEquip=null,this.selectedWeaponSourceNode=null,this.toastNode=null,this.toastLabel=null,this.newWeaponIds=new Set,this.weaponSlotsRoot=null,this.weaponSlotsContent=null,this.weaponSlotTemplate=null,this.heroPanel=null,this.heroViewport=null,this.heroContent=null,this.heroes=[],this.heroScrollStartUiY=0,this.heroContentStartY=0,this.battleConfigs=new _,this.battleConfigsReady=!1,this.itemTipsView=new P({
            getEffectRoot:function(){
                return t.getTipsRoot()
            },getDismissCaptureRoot:function(){
                return t.node
            },ensureTransform:function(e,o,n){
                return t.ensureTransform(e,o,n)
            },getNodeChildCount:function(e){
                return z(null!=e?e:null).length
            },tipsPrefabPath:X.popups.battleItemTips,dismissOnAnyTouch:!0,passDismissTouchThrough:!0,onDismiss:function(){

            }
        })
    }
    setup(e) {
        var t;
        this.closeCallback=null!=(t=null==e?void 0:e.onClose)?t:null
    }
    start() {
        j()||(Q.ensure(this.node),this.bindPopupButtons(),this.cachePrefabNodes(),this.newWeaponIds=Y.consumeNewWeaponIds(),this.configureReadOnlyWeaponListArea(),this.refreshAutoEquipHint(),this.setupWeaponSlotsScrollView(),this.refreshWeapons(),this.hideHeroPanel(),this.clearReadOnlyInteractionState())
    }
    onDestroy() {
        this.itemTipsView.dispose()
    }
    bindPopupButtons() {
        var e=this;
        this.bindButton(this.node.getChildByName("ScreenDim"),(function(){

        })),this.bindButton(this.node.getChildByName("ScreenBlocker"),(function(){

        })),this.bindButton(this.node.getChildByName("CloseButton"),(function(){
            return e.onClose()
        }))
    }
    cachePrefabNodes() {
        var e,t,o,n,i,a,r,s,p,h;
        this.weaponSlotsRoot=this.node.getChildByName("WeaponSlotsRoot"),this.weaponSlotsContent=null!=(e=null==(t=this.weaponSlotsRoot)?void 0:t.getChildByName("WeaponSlotsContent"))?e:this.weaponSlotsRoot,this.weaponSlotTemplate=null!=(o=null==(n=this.weaponSlotsContent)?void 0:n.getChildByName("WeaponSlot_0"))?o:null,this.heroPanel=this.node.getChildByName("HeroPanel"),this.heroContent=null!=(i=null!=(a=null==(r=this.heroPanel)?void 0:r.getChildByName("HeroContent"))?a:null==(s=this.heroPanel)||null==(s=s.getChildByName("HeroViewport"))?void 0:s.getChildByName("HeroContent"))?i:null,this.toastNode=this.node.getChildByName("Toast"),this.toastLabel=null!=(p=null==(h=this.toastNode)||null==(h=h.getChildByName("ToastLabel"))?void 0:h.getComponent(l))?p:null
    }
    configureReadOnlyWeaponListArea() {
        var e,t,o;
        if(this.weaponSlotsRoot&&this.weaponSlotsContent){
            this.ensureTransform(this.weaponSlotsRoot,650,te),this.weaponSlotsRoot.setPosition(0,-58,this.weaponSlotsRoot.position.z),(null!=(e=this.weaponSlotsRoot.getComponent(p))?e:this.weaponSlotsRoot.addComponent(p)).type=p.Type.GRAPHICS_RECT;
            var n=null!=(t=this.weaponSlotsRoot.getComponent(h))?t:this.weaponSlotsRoot.addComponent(h);
            n.content=this.weaponSlotsContent,n.horizontal=!1,n.vertical=!0,n.inertia=!0,n.cancelInnerEvents=!0,this.ensureTransform(this.weaponSlotsContent,650,te),this.weaponSlotsContent.setPosition(0,0,0);
            var i=null!=(o=this.weaponSlotsContent.getComponent(u))?o:this.weaponSlotsContent.addComponent(u);
            i.type=u.Type.GRID,i.resizeMode=u.ResizeMode.CONTAINER,i.cellSize=new d(oe,this.getWeaponListSlotHeight()),i.startAxis=u.AxisDirection.HORIZONTAL,i.constraint=u.Constraint.FIXED_COL,i.constraintNum=3,i.paddingLeft=20,i.paddingRight=20,i.paddingTop=18,i.paddingBottom=18,i.spacingX=14,i.spacingY=12,i.verticalDirection=u.VerticalDirection.TOP_TO_BOTTOM,i.horizontalDirection=u.HorizontalDirection.LEFT_TO_RIGHT
        }
    }
    refreshAutoEquipHint() {
        var e,t=this.node.getChildByName(me);
        if(M()){
            t||(t=new c(me),this.node.addChild(t)),t.layer=this.node.layer,t.active=!0,this.ensureTransform(t,610,42),t.setPosition(0,396,t.position.z),t.setSiblingIndex(Math.max(0,z(this.node).length-2));
            var o=null!=(e=t.getComponent(l))?e:t.addComponent(l);
            o.string="解锁后战斗中自动装备最高级适配武器",o.fontSize=24,o.lineHeight=28,o.horizontalAlign=l.HorizontalAlign.CENTER,o.verticalAlign=l.VerticalAlign.CENTER,o.enableWrapText=!1,o.overflow=l.Overflow.SHRINK,o.color=new s(255,226,156,255),o.enableOutline=!0,o.outlineColor=new s(0,0,0,255),o.outlineWidth=3
        }else{
            var n;
            null!=(n=t)&&n.isValid&&(t.active=!1)
        }
    }
    hideHeroPanel() {
        this.heroPanel&&(this.heroPanel.active=!1),this.heroCards=[],this.heroes=[]
    }
    clearReadOnlyInteractionState() {
        var e;
        this.pendingWeaponTouch=null,this.draggingWeapon=null,this.dragSourceNode=null,this.dragHoverHeroId=null,this.selectedWeaponForEquip=null,this.selectedWeaponSourceNode=null,this.readOnlyWeaponTouch=null,null!=(e=this.dragGhost)&&e.isValid&&this.dragGhost.destroy(),this.dragGhost=null
    }
    setupWeaponSlotsScrollView() {
        if(this.weaponSlotsRoot&&this.weaponSlotsContent){
            var e=this.weaponSlotsRoot.getComponent(h);
            e&&(e.content=this.weaponSlotsContent,e.horizontal=!1,e.vertical=!0,e.cancelInnerEvents=!0)
        }
    }
    setupHeroScrollMask() {
        var e,t;
        if(this.heroPanel&&this.heroContent&&(this.heroViewport=this.ensureHeroViewport(),this.heroViewport)){
            (null!=(e=this.heroViewport.getComponent(p))?e:this.heroViewport.addComponent(p)).type=p.Type.GRAPHICS_RECT;
            var o=null!=(t=this.heroViewport.getComponent(h))?t:this.heroViewport.addComponent(h);
            o.content=this.heroContent,o.horizontal=!1,o.vertical=!0,o.inertia=!0,k(this.heroViewport,c.EventType.TOUCH_START),k(this.heroViewport,c.EventType.TOUCH_MOVE),k(this.heroViewport,c.EventType.TOUCH_END),k(this.heroViewport,c.EventType.TOUCH_CANCEL),this.heroViewport.on(c.EventType.TOUCH_START,this.onHeroScrollTouchStart,this),this.heroViewport.on(c.EventType.TOUCH_MOVE,this.onHeroScrollTouchMove,this),this.heroViewport.on(c.EventType.TOUCH_END,this.onHeroScrollTouchEnd,this),this.heroViewport.on(c.EventType.TOUCH_CANCEL,this.onHeroScrollTouchEnd,this)
        }
    }
    ensureHeroViewport() {
        if(!this.heroPanel||!this.heroContent)return null;
        var e=this.heroPanel.getChildByName("HeroViewport");
        return e||(e=new c("HeroViewport"),this.heroPanel.addChild(e)),this.ensureTransform(e,690,370),e.setPosition(0,0,0),e.setSiblingIndex(0),this.heroContent.parent!==e&&this.heroContent.setParent(e),this.heroContent.setSiblingIndex(0),this.heroContent.setPosition(0,this.getHeroContentTopAlignedY(),0),e
    }
    refreshWeapons() {
        var e=this;
        if(this.weaponSlotsContent){
            this.weaponSlots=[];
            var t=this.getAvailableWeaponProgressEntries(),o=t.map((function(e){
                return e.weapon
            })),n=new Map(t.map((function(e){
                var t=e.weapon,o=e.progress;
                return[t.id,o]
            }))),i=U.getHighestTrialOrder();
            this.ensureWeaponSlotNodes(o.length);
            for(var a=function(){
                var t,a,s,l=e.weaponSlotsContent.getChildByName("WeaponSlot_"+r),p=null!=(t=o[r])?t:null; if(!l||!p)return l&&(l.active=!1),1;
                l.active=!0,l.setSiblingIndex(r),e.ensureTransform(l,oe,e.getWeaponListSlotHeight()),l.setScale(new T(1,1,1));
                var h=l.getComponent(f);
                h&&(h.opacity=ge);
                var u=null!=(a=n.get(p.id))?a:J.getProgress(p.id);
                e.configureFragmentWeaponSlot(l,p,i,u),k(l,c.EventType.TOUCH_START),k(l,c.EventType.TOUCH_MOVE),k(l,c.EventType.TOUCH_END),k(l,c.EventType.TOUCH_CANCEL),(null!=(s=l.getComponent(w))?s:l.addComponent(w)).interactable=!0,k(l,w.EventType.CLICK),l.on(c.EventType.TOUCH_START,(function(t){
                    return e.onReadOnlyWeaponTouchStart(t,p,l)
                }),e),l.on(c.EventType.TOUCH_END,(function(t){
                    return e.onReadOnlyWeaponTouchEnd(t,p,l)
                }),e),l.on(c.EventType.TOUCH_CANCEL,(function(){
                    return e.onReadOnlyWeaponTouchCancel(p,l)
                }),e),e.weaponSlots.push({
                    root:l,weapon:p
                })
            },r=0;
            r<Math.max(o.length,z(this.weaponSlotsContent).length);
            r+=1)a();
            this.refreshWeaponSlotsLayout()
        }
    }
    configureFragmentWeaponSlot(e,t,o,n) {
        var i,a=n.owned,r=!a&&(n.firstRewardTrialOrder<=0||o<n.firstRewardTrialOrder);
        this.loadSlicedSprite(e,a?"textures/ui/popups/wheel_slot2/spriteFrame":"textures/ui/popups/wheel_slot3/spriteFrame");
        var p=e.getComponent(g);
        if(p){
            var h=p.color;
            p.color=new s(h.r,h.g,h.b,r?ue:255)
        }var u="magic"===t.weaponType?112:136,d=this.ensureWeaponSlotChild(e,"WeaponIcon",u,u,0,24);
        d.active=!0,d.setRotationFromEuler(0,0,this.getWeaponIconRotation(t)),(null!=(i=d.getComponent(f))?i:d.addComponent(f)).opacity=r?he:a?255:205,this.loadIconSprite(d,t.iconPath);
        var c=this.ensureWeaponSlotLabel(e,"WeaponNameLabel",176,36,0,-54,26,30);
        this.applyWeaponNameLabel(c,t.name,26,30),c.color=this.getWeaponNameColor(t,a),this.applyWeaponSlotTextOutline(c);
        var C=this.ensureWeaponSlotLabel(e,"WeaponProgressLabel",112,40,-29,67,34,38),m=this.getWeaponProgressText(n);
        C.node.active=m.length>0,C.string=m,C.horizontalAlign=l.HorizontalAlign.LEFT,C.color=ie,this.applyWeaponSlotTextOutline(C),this.refreshWeaponCollectionProgress(e,n),this.refreshWeaponNewLabel(e,a&&this.newWeaponIds.has(t.id))
    }
    refreshWeaponCollectionProgress(e,t) {
        var o=e.getChildByName(ae);
        if(!t.owned&&t.requiredFragments>0){
            var n=this.ensureWeaponSlotChild(e,ae,re,8,0,-82);
            n.active=!0,this.drawWeaponCollectionProgress(n,re,8,se);
            var i=Math.max(0,Math.min(1,t.currentFragments/t.requiredFragments)),a=Math.round(re*i),r=this.ensureWeaponSlotChild(n,"WeaponCollectionProgressFill",Math.max(1,a),8,.5*Math.max(1,a)-88,0);
            r.active=a>0,a>0&&this.drawWeaponCollectionProgress(r,a,8,le)
        }else null!=o&&o.isValid&&(o.active=!1)
    }
    drawWeaponCollectionProgress(e,t,o,n) {
        var i,a=null!=(i=e.getComponent(C))?i:e.addComponent(C);
        if(a.clear(),!(t<=0||o<=0)){
            var r=Math.min(3,.5*t,.5*o);
            a.fillColor=n,a.roundRect(.5*-t,.5*-o,t,o,r),a.fill()
        }
    }
    refreshWeaponNewLabel(e,t) {
        var o=e.getChildByName(fe);
        if(t){
            var n=this.ensureWeaponSlotLabel(e,fe,104,34,38,68,27,32);
            n.node.active=!0,n.string="新武器",n.color=Ce,this.applyWeaponSlotTextOutline(n),n.node.setSiblingIndex(Math.max(0,z(e).length-1))
        }else null!=o&&o.isValid&&(o.active=!1)
    }
    ensureWeaponSlotChild(e,t,o,n,i,a) {
        var r=e.getChildByName(t);
        return r||(r=new c(t),e.addChild(r)),r.layer=e.layer,this.ensureTransform(r,o,n),r.setPosition(i,a,r.position.z),r.setSiblingIndex(Math.max(0,z(e).length-1)),r
    }
    ensureWeaponSlotLabel(e,t,o,n,i,a,r,s) {
        var p,h=this.ensureWeaponSlotChild(e,t,o,n,i,a),u=null!=(p=h.getComponent(l))?p:h.addComponent(l);
        return u.fontSize=r,u.lineHeight=s,u.horizontalAlign=l.HorizontalAlign.CENTER,u.verticalAlign=l.VerticalAlign.CENTER,u.enableWrapText=!1,u.overflow=l.Overflow.SHRINK,u
    }
    getWeaponIconRotation(e) {
        return"magic"===e.weaponType?-15:-40
    }
    getWeaponProgressText(e) {
        return e.owned||e.requiredFragments<=0?"":e.currentFragments+"/"+e.requiredFragments
    }
    ensureWeaponSlotNodes(e) {
        if(this.weaponSlotsContent&&this.weaponSlotTemplate)for(var t=0; t<e;
        t+=1){
            var o="WeaponSlot_"+t,n=this.weaponSlotsContent.getChildByName(o);
            n||((n=m(this.weaponSlotTemplate)).name=o,this.weaponSlotsContent.addChild(n)),n.setSiblingIndex(t)
        }
    }
    refreshWeaponSlotsLayout() {
        var e;
        if(this.weaponSlotsContent){
            var t=this.getWeaponListContentHeight(this.weaponSlots.length);
            this.ensureTransform(this.weaponSlotsContent,650,t),null==(e=this.weaponSlotsContent.getComponent(u))||e.updateLayout(!0),this.alignWeaponListContentToTop()
        }
    }
    getWeaponListContentHeight(e) {
        if(e<=0)return te;
        var t=Math.ceil(e/3);
        return Math.max(te,t*this.getWeaponListSlotHeight()+12*Math.max(0,t-1)+36)
    }
    alignWeaponListContentToTop() {
        var e,t;
        if(this.weaponSlotsContent){
            var o=null!=(e=null==(t=this.weaponSlotsContent.getComponent(v))?void 0:t.contentSize.height)?e:te,n=-Math.max(0,.5*(o-te));
            this.weaponSlotsContent.setPosition(0,n,this.weaponSlotsContent.position.z)
        }
    }
    refreshHeroes() {
        if(this.heroContent){
            this.heroCards=[];
            var e=K.getEquipped();
            this.ensureHeroCardNodes(this.heroes.length);
            for(var t=0; t<Math.max(this.heroes.length,z(this.heroContent).length);
            t+=1){
                var o,n,i,a,r,s,p=null!=(o=this.heroes[t])?o:null,h=this.heroContent.getChildByName("HeroCard_"+t);
                if(h)if(p){
                    h.active=!0,this.loadSprite(h,null!=(n=Se[p.frame])?n:Se.tile_blue);
                    var u=null==(i=h.getChildByName("HeroNameLabel"))?void 0:i.getComponent(l);
                    u&&(u.string=p.name,this.applyHeroNameOutline(u));
                    var d=null!=(a=null==(r=h.getChildByName("EquippedWeaponLabel"))?void 0:r.getComponent(l))?a:null;
                    d&&this.applyWeaponNameLabel(d,e[p.id]?this.getWeaponName(e[p.id]):"",20,23);
                    var c=null!=(s=h.getComponent(f))?s:h.addComponent(f);
                    this.draggingWeapon||(c.opacity=ge,this.setHeroDropHint(h,!1)),this.bindHeroTap(h,p),this.heroCards.push({
                        root:h,equipLabel:d,hero:p,baseOpacity:ge,baseScale:h.scale.clone()
                    })
                }else h.active=!1
            }
        }
    }
    loadHeroesFromConfig() {
        var e=this;
        E.loadAll().then((function(t){
            if(e.node.isValid){
                e.battleConfigs.load(t),e.battleConfigsReady=!0;
                var o=e.battleConfigs.getHeroRecipes(),n=new Map(o.filter((function(e){
                    return e.heroUnitId&&e.heroName&&!e.recipeId.endsWith("_vertical")
                })).map((function(e){
                    return[e.heroUnitId,e]
                })));
                e.heroes=ve.map((function(e){
                    var t;
                    return null!=(t=n.get(e))?t:null
                })).filter((function(e){
                    return!!e
                })).map((function(e){
                    var t;
                    return{
                        id:e.heroUnitId,name:e.heroName,frame:null!=(t=e.frame)?t:"tile_blue",recipe:e
                    }
                })),e.refreshHeroes()
            }
        })).catch((function(e){
            console.warn("[WeaponHallPopupController] Failed to load battle configs for hero tips.",e)
        }))
    }
    bindHeroTap(e,t) {
        var o,n=this,i=null!=(o=e.getComponent(w))?o:e.addComponent(w);
        k(i.node,w.EventType.CLICK),k(e,c.EventType.TOUCH_END),e.on(c.EventType.TOUCH_END,(function(o){
            o.propagationStopped=!0,n.onHeroTap(t,e)
        }),this)
    }
    onHeroTap(e,t) {
        this.selectedWeaponForEquip?this.tryEquipWeaponToHero(e,this.selectedWeaponForEquip,t):this.showHeroTips(e,t)
    }
    showHeroTips(e,t) {
        if(!this.draggingWeapon&&!this.dragGhost)if(this.battleConfigsReady)try{
            var o;
            b.playClickSfx();
            var n=null!=(o=K.getEquipped()[e.id])?o:null,i=N.fromHeroUnitLevelOne(this.battleConfigs,e.recipe,n);
            this.itemTipsView.show(i,t.worldPosition)
        }catch(t){
            console.warn("[WeaponHallPopupController] Failed to show hero tips: "+e.id,t)
        }else this.showToast("配置加载中")
    }
    showWeaponTips(e,t) {
        var o;
        b.playClickSfx();
        var n=t.worldPosition.clone(),i=this.buildWeaponTipsData(e,n);
        null!=(o=i.actions)&&o.some((function(e){
            return"sweep_stage"===e.id&&!1!==e.enabled
        }))&&isRewardedAdRewardsEnabled()&&D.reportRewardedPlacementVisible("weapon_fragment_sweep"),this.itemTipsView.show(i,n)
    }
    buildWeaponTipsData(e,t) {
        var o=this,n=this.getWeaponAttack(e),i=this.getWeaponTargetText(e),a=ye[e.quality],r=!(e.id.startsWith("nm_")||e.id.startsWith("wp_"))||"red"===e.quality,s="gray"===e.quality?e.exclusiveHeroId?e.name+" 是"+i+"的初始专用武器，默认拥有，只能装备给对应武将。":e.name+" 是"+x[e.weaponType]+"武将的初始武器，默认拥有并提供 1 点武器攻击。":e.exclusiveHeroId?r?e.name+" 是"+i+"专属神兵，可在武器大厅装备；未手动指定时会自动给对应武将使用，并触发专属武器技。":e.name+" 是"+i+"专用武器，仅能装备给对应武将；获得红色专武后可激活专属武器技。":e.name+" 是通用"+x[e.weaponType]+"，可装备给适用的合成武将；未手动指定时会自动选择高品质武器。",l=[{
            label:"品质",value:R[e.quality],tone:a
        },{
            label:"类型",value:x[e.weaponType],tone:"white"
        },{
            label:"武器攻击",value:""+n,tone:"green"
        },{
            label:e.exclusiveHeroId?"专属武将":"适用",value:this.getWeaponRecommendedTargetText(e),tone:e.exclusiveHeroId?"orange":"blue"
        }],p=M()?J.getProgress(e.id):null,h=B(e.id,U.getHighestTrialOrder()),u=h>0&&U.getHighestTrialOrder()>=h,d=h>0&&U.getHighestClearedTrialOrder()>=h;
        e.secondaryStatText&&l.push({
            label:"武器特性",value:e.secondaryStatText,tone:a
        }),p&&!p.owned&&p.requiredFragments>0?l.push({
            label:h>0?"碎片/来源":"碎片",value:h>0?p.currentFragments+"/"+p.requiredFragments+" · 第"+h+"难":p.currentFragments+"/"+p.requiredFragments,tone:p.currentFragments>0?"orange":"muted"
        }):h>0?l.push({
            label:"来源关卡",value:"第"+h+"难",tone:"orange"
        }):"gray"===e.quality&&l.push({
            label:"获取方式",value:"初始拥有",tone:"muted"
        });
        var c=p&&!p.owned&&p.requiredFragments>0&&h>0&&t?[{
            id:"go_to_stage",label:"前往关卡",enabled:u,onTrigger:function(){
                return o.goToWeaponSourceStage(e,h)
            }
        },{
            id:"sweep_stage",label:"扫荡关卡",iconPath:"textures/ui/common/icon_ad/spriteFrame",enabled:d&&isRewardedAdRewardsEnabled(),onTrigger:function(){
                return o.sweepWeaponSourceStage(e,h,t)
            }
        }]:void 0;
        return{
            title:e.name,subtitle:R[e.quality]+" · "+x[e.weaponType],iconPath:e.iconPath,quality:this.getWeaponTipsQuality(e),stats:l,description:p&&!p.owned&&p.requiredFragments>0?h>0?e.name+" 需要 "+p.requiredFragments+" 片合成；第"+h+"难每次掉落 1–3 片，合成时额外获得 20 金币。":e.name+" 需要 "+p.requiredFragments+" 片合成。":s,descriptionTone:p&&!p.owned&&p.requiredFragments>0?"muted":e.exclusiveHeroId?"orange":"muted",layoutVariant:"weapon",actions:isRewardedAdRewardsEnabled()?c:c&&c.filter((function(e){return"sweep_stage"!==e.id}))
        }
    }
    goToWeaponSourceStage(_a0,_a1) {
        var e=n(i().mark((function e(t,o){
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(isRewardedAdRewardsEnabled()&&!this.weaponActionBusy){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(!(U.getHighestTrialOrder()<o)){
                        e.next=5;
                        break
                    }return this.showToast("第"+o+"难尚未解锁"),e.abrupt("return");
                    case 5:if(G.consumeStartCost()){
                        e.next=8;
                        break
                    }return this.showToast("体力不足，无法进入关卡"),e.abrupt("return");
                    case 8:return this.weaponActionBusy=!0,b.playClickSfx(),e.prev=10,e.next=13,V.startBattle("normal",{
                        trialOrder:o,preserveMainlineProgress:!0
                    });
                    case 13:e.next=20;
                    break;
                    case 15:e.prev=15,e.t0=e.catch(10),G.add(G.startCost),this.showToast("进入关卡失败，体力已返还"),console.error("[WeaponHallPopupController] Failed to enter weapon source stage: "+t.id,e.t0);
                    case 20:return e.prev=20,this.weaponActionBusy=!1,e.finish(20);
                    case 23:case"end":return e.stop()
                }
            }),e,this,[[10,15,20,23]])
        })));

        return e.apply(this,arguments)
    }
    sweepWeaponSourceStage(_a0,_a1,_a2) {
        var e=n(i().mark((function e(t,o,n){
            var a,r;
            return i().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.weaponActionBusy){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(!(U.getHighestClearedTrialOrder()<o)){
                        e.next=5;
                        break
                    }return this.showToast("请先通关第"+o+"难"),e.abrupt("return");
                    case 5:if(!J.getProgress(t.id).owned){
                        e.next=9;
                        break
                    }return this.showToast("该武器已经合成"),this.refreshWeapons(),e.abrupt("return");
                    case 9:return this.weaponActionBusy=!0,b.playClickSfx(),e.prev=11,e.next=14,D.showRewardedVideo("weapon_fragment_sweep",{
                        weapon_id:t.id,trial_order:o
                    });
                    case 14:if(a=e.sent,this.node.isValid){
                        e.next=17;
                        break
                    }return e.abrupt("return");
                    case 17:if(a){
                        e.next=20;
                        break
                    }return D.wasLastRewardedVideoLoadFailure()||this.showToast("广告未完整观看"),e.abrupt("return");
                    case 20:if(0!==(r=J.grantWeaponSweepReward(t.id,o)).rewards.length){
                        e.next=25;
                        break
                    }return this.showToast("当前没有可领取的武器碎片"),this.refreshWeapons(),e.abrupt("return");
                    case 25:D.reportRewardedVideoRewardGranted("weapon_fragment_sweep"),this.refreshWeapons(),this.showWeaponSweepResult(t,r,n);
                    case 28:return e.prev=28,this.weaponActionBusy=!1,e.finish(28);
                    case 31:case"end":return e.stop()
                }
            }),e,this,[[11,,28,31]])
        })));

        return e.apply(this,arguments)
    }
    showWeaponSweepResult(e,t,o) {
        var n=this,i=t.rewards[0];
        if(i){
            var a=[{
                label:"掉落关卡",value:"第"+t.trialOrder+"难",tone:"orange"
            },{
                label:"本次获得",value:i.fragmentsAdded+"片",tone:"green"
            },{
                label:"碎片进度",value:i.currentFragments+"/"+i.requiredFragments,tone:i.unlocked?"orange":"white"
            }];
            i.unlocked&&a.push({
                label:"合成结果",value:"武器已获得",tone:"orange"
            }),i.coinReward>0&&a.push({
                label:"额外金币",value:"+"+i.coinReward,tone:"orange"
            }),this.itemTipsView.show({
                title:e.name,subtitle:"第"+t.trialOrder+"难",iconPath:e.iconPath,quality:this.getWeaponTipsQuality(e),stats:a,description:i.unlocked?e.name+"碎片已经集齐，武器已自动合成。":"获得"+e.name+"碎片 ×"+i.fragmentsAdded+"。",descriptionTone:i.unlocked?"orange":"green",layoutVariant:"weapon",actions:[{
                    id:"confirm",label:"确定",onTrigger:function(){
                        return n.itemTipsView.hide()
                    }
                }]
            },o)
        }
    }
    ensureHeroCardNodes(e) {
        var t;
        if(this.heroContent&&!(e<=0)){
            var o=this.heroContent.getChildByName("HeroCard_0");
            if(o){
                var n=Math.max(1,Math.ceil(e/4)),i=this.heroContent.getComponent(v),a=o.getComponent(v),r=null!=(t=null==a?void 0:a.contentSize.height)?t:110,s=Math.max(370,n*r+Math.max(0,n-1)*(126-r)+20+20);
                i&&i.setContentSize(i.contentSize.width,s);
                for(var l=.5*s-20-.5*r,p=0; p<e;
                p+=1){
                    var h=this.heroContent.getChildByName("HeroCard_"+p);
                    h||((h=m(o)).name="HeroCard_"+p,this.heroContent.addChild(h));
                    var u=p%4,d=Math.floor(p/4);
                    h.setPosition(new T(182*u-255,l-126*d,h.position.z))
                }this.alignHeroContentToTop()
            }
        }
    }
    onHeroScrollTouchStart(e) {
        if(this.heroContent){
            var t=e.getUILocation();
            this.heroScrollStartUiY=t.y,this.heroContentStartY=this.heroContent.position.y,e.propagationStopped=!0
        }
    }
    onHeroScrollTouchMove(e) {
        if(this.heroContent){
            var t=e.getUILocation().y-this.heroScrollStartUiY;
            this.heroContent.setPosition(new T(this.heroContent.position.x,this.clampHeroContentY(this.heroContentStartY+t),this.heroContent.position.z)),e.propagationStopped=!0
        }
    }
    onHeroScrollTouchEnd(e) {
        if(this.dragGhost||this.draggingWeapon)return this.finishWeaponDrop(e),void(e.propagationStopped=!0);
        this.selectedWeaponForEquip&&this.tryEquipSelectedWeaponAtTouch(e)||this.clampHeroContentPosition(),e.propagationStopped=!0
    }
    clampHeroContentPosition() {
        this.heroContent&&this.heroContent.setPosition(new T(this.heroContent.position.x,this.clampHeroContentY(this.heroContent.position.y),this.heroContent.position.z))
    }
    alignHeroContentToTop() {
        this.heroContent&&this.heroContent.setPosition(new T(0,this.getHeroContentTopAlignedY(),this.heroContent.position.z))
    }
    clampHeroContentY(e) {
        var t,o,n,i,a=null!=(t=null==(o=this.heroViewport)||null==(o=o.getComponent(v))?void 0:o.contentSize.height)?t:0,r=null!=(n=null==(i=this.heroContent)||null==(i=i.getComponent(v))?void 0:i.contentSize.height)?n:0,s=Math.max(0,.5*(r-a));
        return Math.max(-s,Math.min(s,e))
    }
    getHeroContentTopAlignedY() {
        var e,t,o,n,i=null!=(e=null==(t=this.heroViewport)||null==(t=t.getComponent(v))?void 0:t.contentSize.height)?e:0,a=null!=(o=null==(n=this.heroContent)||null==(n=n.getComponent(v))?void 0:n.contentSize.height)?o:0;
        return-Math.max(0,.5*(a-i))
    }
    onReadOnlyWeaponTouchStart(e,t,o) {
        var n=e.getUILocation();
        this.readOnlyWeaponTouch={
            weapon:t,sourceNode:o,startUiLocation:new S(n.x,n.y)
        }
    }
    onReadOnlyWeaponTouchEnd(e,t,o) {
        var n=this.readOnlyWeaponTouch;
        this.readOnlyWeaponTouch=null,n&&n.weapon.id===t.id&&n.sourceNode===o&&(this.hasMovedBeyondDragThreshold(e,n.startUiLocation)||(e.propagationStopped=!0,this.showWeaponTips(t,o)))
    }
    onReadOnlyWeaponTouchCancel(e,t) {
        var o;
        (null==(o=this.readOnlyWeaponTouch)?void 0:o.weapon.id)===e.id&&this.readOnlyWeaponTouch.sourceNode===t&&(this.readOnlyWeaponTouch=null)
    }
    onWeaponTouchStart(e,t,o) {
        if(e.propagationStopped=!0,!Y.hasWeapon(t.id))return this.showToast("尚未获得"),void this.shake(o);
        if(!this.canEquipWeapon(t))return this.showToast("称号不足"),void this.shake(o);
        var n=e.getUILocation();
        this.pendingWeaponTouch={
            weapon:t,sourceNode:o,startUiLocation:new S(n.x,n.y)
        }
    }
    beginWeaponDrag(e,t,o) {
        var n,i;
        this.itemTipsView.hide(),this.clearSelectedWeaponForEquip(),b.playClickSfx(),this.draggingWeapon=e,this.dragSourceNode=t,this.dragSourceScale=t.scale.clone(),this.dragSourceOpacity=null!=(n=null==(i=t.getComponent(f))?void 0:i.opacity)?n:255,this.playWeaponPickUpFeedback(t),this.dragGhost=this.createWeaponDragGhost(t),this.updateDragGhostPosition(o),this.applyHeroDropHints(e),this.updateHeroDropHover(o)
    }
    onWeaponTouchMove(e) {
        if(!this.dragGhost&&this.pendingWeaponTouch){
            if(e.propagationStopped=!0,!this.hasMovedBeyondDragThreshold(e,this.pendingWeaponTouch.startUiLocation))return;
            var t=this.pendingWeaponTouch;
            return this.pendingWeaponTouch=null,void this.beginWeaponDrag(t.weapon,t.sourceNode,e)
        }this.dragGhost&&(e.propagationStopped=!0,this.updateDragGhostPosition(e),this.updateHeroDropHover(e))
    }
    onWeaponTouchEnd(e) {
        if(!this.dragGhost&&!this.draggingWeapon&&this.pendingWeaponTouch){
            e.propagationStopped=!0;
            var t=this.pendingWeaponTouch;
            return this.pendingWeaponTouch=null,void this.selectWeaponForEquip(t.weapon,t.sourceNode)
        }this.dragGhost&&this.draggingWeapon&&(e.propagationStopped=!0,this.finishWeaponDrop(e))
    }
    onWeaponTouchCancel(e) {
        e.propagationStopped=!0,this.pendingWeaponTouch=null,(this.dragGhost||this.draggingWeapon)&&this.finishWeaponDrop(e)
    }
    finishWeaponDrop(e) {
        var t,o=null!=(t=this.findHeroAtTouch(e))?t:this.findHeroCardById(this.dragHoverHeroId),n=this.dragGhost,i=this.draggingWeapon;
        if(n&&i){
            if(this.dragGhost=null,this.draggingWeapon=null,this.clearHeroDropHints(),this.restoreDragSourceFeedback(),!o)return n.destroy(),void this.showToast("未放到英雄格子");
            if(!this.canHeroEquipWeapon(o.hero,i))return n.destroy(),this.showToast("只能装备给"+this.getWeaponTargetText(i)),void this.shake(o.root);
            this.equipWeaponToHero(o.hero,i,o.root,o.equipLabel),n.destroy()
        }
    }
    hasMovedBeyondDragThreshold(e,t) {
        var o=e.getUILocation(),n=o.x-t.x,i=o.y-t.y;
        return n*n+i*i>=324
    }
    createWeaponDragGhost(e) {
        var t,o=m(e);
        return o.name="WeaponDragGhost",this.node.addChild(o),o.setWorldPosition(e.worldPosition),o.setSiblingIndex(Math.max(0,z(this.node).length-1)),(null!=(t=o.getComponent(f))?t:o.addComponent(f)).opacity=230,o.setScale(new T(1.08*e.scale.x,1.08*e.scale.y,e.scale.z)),o
    }
    playWeaponPickUpFeedback(e) {
        var t;
        y.stopAllByTarget(e),(null!=(t=e.getComponent(f))?t:e.addComponent(f)).opacity=150,e.setScale(this.dragSourceScale),W(e).to(.08,{
            scale:new T(1.06*this.dragSourceScale.x,1.06*this.dragSourceScale.y,this.dragSourceScale.z)
        },{
            easing:"quadOut"
        }).start()
    }
    restoreDragSourceFeedback() {
        var e,t=this.dragSourceNode;
        (this.dragSourceNode=null,null!=t&&t.isValid)&&(y.stopAllByTarget(t),(null!=(e=t.getComponent(f))?e:t.addComponent(f)).opacity=this.dragSourceOpacity,W(t).to(.08,{
            scale:this.dragSourceScale.clone()
        },{
            easing:"quadOut"
        }).start())
    }
    playHeroEquipSuccessFeedback(e) {
        var t=e.scale.clone();
        y.stopAllByTarget(e),e.setScale(t),W(e).to(.08,{
            scale:new T(1.12*t.x,1.12*t.y,t.z)
        },{
            easing:"quadOut"
        }).to(.1,{
            scale:new T(.96*t.x,.96*t.y,t.z)
        },{
            easing:"quadInOut"
        }).to(.08,{
            scale:t
        },{
            easing:"backOut"
        }).start()
    }
    updateDragGhostPosition(e) {
        var t;
        if(this.dragGhost){
            var o=e.getUILocation(),n=this.node.getComponent(v),i=null!=(t=null==n?void 0:n.convertToNodeSpaceAR(new T(o.x,o.y,0)))?t:new T;
            this.dragGhost.setPosition(i.x,i.y,0)
        }
    }
    findHeroAtTouch(e) {
        for(var t,n=e.getUILocation(),i=new S(n.x,n.y),a=o(this.heroCards); !(t=a()).done;
        ){
            var r=t.value;
            if(r.root.activeInHierarchy){
                var s=r.root.getComponent(v);
                if(null!=s&&s.getBoundingBoxToWorld().contains(i))return r
            }
        }return null
    }
    findHeroCardById(e) {
        var t;
        return e&&null!=(t=this.heroCards.find((function(t){
            return t.hero.id===e&&t.root.activeInHierarchy
        })))?t:null
    }
    tryEquipSelectedWeaponAtTouch(e) {
        var t=this.selectedWeaponForEquip;
        if(!t)return!1;
        var o=this.findHeroAtTouch(e);
        return!!o&&(this.equipWeaponToHero(o.hero,t,o.root,o.equipLabel),!0)
    }
    selectWeaponForEquip(e,t) {
        this.canEquipWeapon(e)&&(this.itemTipsView.hide(),b.playClickSfx(),this.clearSelectedWeaponForEquip(),this.selectedWeaponForEquip=e,this.selectedWeaponSourceNode=t,this.applyHeroDropHints(e),this.showToast("选择英雄装备"))
    }
    clearSelectedWeaponForEquip() {
        (this.selectedWeaponForEquip||this.selectedWeaponSourceNode)&&(this.selectedWeaponForEquip=null,this.selectedWeaponSourceNode=null,this.draggingWeapon||this.clearHeroDropHints())
    }
    tryEquipWeaponToHero(e,t,o) {
        var n,i,a=null!=(n=this.heroCards.find((function(t){
            return t.hero.id===e.id
        })))?n:null;
        this.equipWeaponToHero(e,t,o,null!=(i=null==a?void 0:a.equipLabel)?i:null)
    }
    equipWeaponToHero(e,t,o,n) {
        return Y.hasWeapon(t.id)?this.canHeroEquipWeapon(e,t)?(K.equip(e.id,t.id),this.itemTipsView.hide(),n&&this.applyWeaponNameLabel(n,t.name,20,23),b.playClickSfx(),this.playHeroEquipSuccessFeedback(o),this.clearSelectedWeaponForEquip(),this.refreshWeapons(),this.refreshHeroes(),void this.showToast("装备成功")):(this.showToast("只能装备给"+this.getWeaponTargetText(t)),void this.shake(o)):(this.clearSelectedWeaponForEquip(),void this.showToast("尚未获得"))
    }
    canEquipWeapon(e) {
        return"gray"!==e.quality&&2>=e.requiredTitleLevel&&Y.hasWeapon(e.id)
    }
    canHeroEquipWeapon(e,t) {
        return O(e.id,t)
    }
    applyHeroDropHints(e) {
        for(var t,n=o(this.heroCards); !(t=n()).done;
        ){
            var i=t.value,a=this.canHeroEquipWeapon(i.hero,e);
            this.setHeroDropHint(i.root,a,!1),this.applyHeroDropHintVisual(i,a,!1)
        }
    }
    updateHeroDropHover(e) {
        var t=this.draggingWeapon;
        if(t){
            var n=this.findHeroAtTouch(e),i=n&&this.canHeroEquipWeapon(n.hero,t)?n.hero.id:null;
            if(i!==this.dragHoverHeroId){
                this.dragHoverHeroId=i;
                for(var a,r=o(this.heroCards); !(a=r()).done;
                ){
                    var s=a.value,l=this.canHeroEquipWeapon(s.hero,t),p=l&&s.hero.id===i;
                    this.setHeroDropHint(s.root,l,p),this.applyHeroDropHintVisual(s,l,p)
                }
            }
        }
    }
    clearHeroDropHints() {
        this.dragHoverHeroId=null;
        for(var e,t=o(this.heroCards); !(e=t()).done;
        ){
            var n,i=e.value;
            y.stopAllByTarget(i.root);
            var a=null!=(n=i.root.getComponent(f))?n:i.root.addComponent(f);
            y.stopAllByTarget(a),a.opacity=i.baseOpacity,i.root.setScale(i.baseScale),this.setHeroDropHint(i.root,!1)
        }
    }
    applyHeroDropHintVisual(e,t,o) {
        var n;
        y.stopAllByTarget(e.root);
        var i=null!=(n=e.root.getComponent(f))?n:e.root.addComponent(f);
        y.stopAllByTarget(i);
        var a=t?ge:85,r=o?1.1:t?1.04:1,s=new T(e.baseScale.x*r,e.baseScale.y*r,e.baseScale.z);
        W(i).to(.1,{
            opacity:a
        }).start(),W(e.root).to(.1,{
            scale:s
        },{
            easing:"quadOut"
        }).start()
    }
    setHeroDropHint(e,t,o) {
        var n,i,a;
        void 0===o&&(o=!1);
        var r=e.getChildByName(ce);
        if(r||((r=new c(ce)).layer=e.layer,e.addChild(r)),r.active=t,t){
            var l=e.getComponent(v),p=null!=(n=null==l?void 0:l.contentSize.width)?n:150,h=null!=(i=null==l?void 0:l.contentSize.height)?i:110;
            this.ensureTransform(r,p+10,h+10),r.setPosition(0,0,8),r.setSiblingIndex(Math.max(0,z(e).length-1));
            var u=null!=(a=r.getComponent(C))?a:r.addComponent(C);
            u.clear();
            var d=o?64:36,g=o?255:210;
            u.fillColor=new s(255,226,138,d),u.roundRect(-(p+10)/2,-(h+10)/2,p+10,h+10,16),u.fill(),u.strokeColor=new s(255,224,117,g),u.lineWidth=o?5:3,u.roundRect(-(p+10)/2+2,-(h+10)/2+2,p+6,h+6,16),u.stroke()
        }
    }
    getWeaponTargetText(e) {
        var t;
        return e.exclusiveHeroId?null!=(t=we[e.exclusiveHeroId])?t:"专属武将":x[e.weaponType]+"武将"
    }
    getWeaponRecommendedTargetText(e) {
        var t;
        if(e.exclusiveHeroId)return this.getWeaponTargetText(e);
        var o=(null!=(t=e.recommendedHeroIds)?t:[]).map((function(e){
            return we[e]
        })).filter((function(e){
            return!!e
        })),n=o.length>0?o:Te.filter((function(t){
            var o;
            return null==(o=F[t])?void 0:o.includes(e.weaponType)
        })).map((function(e){
            return we[e]
        })).filter((function(e){
            return!!e
        }));
        return n.length>0?n.join("，"):this.getWeaponTargetText(e)
    }
    getAvailableWeaponProgressEntries() {
        var e=this,t=U.getHighestTrialOrder(),o=U.getHighestClearedTrialOrder(),n=J.getProgressMany(I.map((function(e){
            return e.id
        })));
        return I.map((function(e,t){
            return{
                weapon:e,progress:n[t]
            }
        })).sort((function(n,i){
            return e.compareWeaponDisplayOrder(n.weapon,i.weapon,n.progress,i.progress,t,o)
        }))
    }
    compareWeaponDisplayOrder(e,t,o,n,i,a) {
        var r=o.owned&&this.newWeaponIds.has(e.id);
        if(r!==(n.owned&&this.newWeaponIds.has(t.id)))return r?-1:1;
        if(o.owned!==n.owned)return o.owned?-1:1;
        if(o.owned&&n.owned){
            var s=this.getWeaponDisplayQualityRank(t)-this.getWeaponDisplayQualityRank(e);
            return 0!==s?s:L(e.id)-L(t.id)
        }var l=this.getWeaponAvailabilityRank(o,i,a),p=this.getWeaponAvailabilityRank(n,i,a);
        if(l!==p)return l-p;
        if(1===l){
            var h=o.requiredFragments>0?o.currentFragments/o.requiredFragments:0,u=n.requiredFragments>0?n.currentFragments/n.requiredFragments:0;
            if(h!==u)return u-h
        }return L(e.id)-L(t.id)
    }
    getWeaponDisplayQualityRank(e) {
        var t;
        return null!=(t=He[e.quality])?t:0
    }
    getWeaponAvailabilityRank(e,t,o) {
        var n=e.firstRewardTrialOrder;
        return e.owned?0:n>0&&o>=n?1:n>0&&t>=n?2:n>0?3:4
    }
    getWeaponName(e) {
        var t,o;
        return null!=(t=null==(o=A(e))?void 0:o.name)?t:"已装备"
    }
    getWeaponAttack(e) {
        return q(e.id)
    }
    getWeaponTipsQuality(e) {
        return"gray"===e.quality?"blue":e.quality
    }
    getWeaponListSlotHeight() {
        return ne
    }
    getWeaponNameColor(e,t) {
        var o,n=null!=(o=We[e.quality])?o:s.WHITE;
        return new s(n.r,n.g,n.b,t?255:210)
    }
    applyWeaponSlotTextOutline(e) {
        e.enableOutline=!0,e.outlineColor=pe,e.outlineWidth=3
    }
    applyWeaponNameLabel(e,t,o,n) {
        e.string=t,e.fontSize=o,e.lineHeight=n,e.horizontalAlign=l.HorizontalAlign.CENTER,e.verticalAlign=l.VerticalAlign.CENTER,e.enableWrapText=!1,e.overflow=l.Overflow.SHRINK
    }
    getTipsRoot() {
        return this.node
    }
    showToast(e) {
        var t,o=this;
        if(this.toastNode&&this.toastLabel){
            this.toastLabel.string=e,this.toastNode.active=!0;
            var n=null!=(t=this.toastNode.getComponent(f))?t:this.toastNode.addComponent(f);
            y.stopAllByTarget(n),n.opacity=255,W(n).delay(1.2).to(.18,{
                opacity:0
            }).call((function(){
                var e;
                null!=(e=o.toastNode)&&e.isValid&&(o.toastNode.active=!1)
            })).start()
        }else console.warn("[WeaponHallPopupController] "+e)
    }
    shake(e) {
        var t=e.position.clone();
        W(e).to(.04,{
            position:new T(t.x-8,t.y,t.z)
        }).to(.04,{
            position:new T(t.x+8,t.y,t.z)
        }).to(.04,{
            position:t
        }).start()
    }
    onClose() {
        var e;
        b.playClickSfx(),null==(e=this.closeCallback)||e.call(this),this.closeCallback=null,this.node.removeFromParent(),this.node.destroy()
    }
    createSpriteButton(e,t,o,n,i,a,r,s) {
        var l=this.createSpriteNode(e,t,o,n,i,a,r);
        return l.addComponent(w),l.on(w.EventType.CLICK,s,this),l
    }
    createButtonNode(e,t,o,n,i,a,r) {
        var s=this.createNode(e,t,o,n,i,a);
        return s.addComponent(w),s.on(w.EventType.CLICK,r,this),s
    }
    createSpriteNode(e,t,o,n,i,a,r) {
        var s=this.createNode(e,t,o,n,i,a);
        return this.loadSprite(s,r),s
    }
    createLabel(e,t,o,n,i,a,r,s,p) {
        var h=this.createNode(e,t,n,i,s,p).addComponent(l);
        return h.string=o,h.fontSize=a,h.lineHeight=Math.ceil(1.15*a),h.color=r,h.horizontalAlign=l.HorizontalAlign.CENTER,h.verticalAlign=l.VerticalAlign.CENTER,h.overflow=l.Overflow.SHRINK,h
    }
    addOutline(e,t) {

    }
    applyHeroNameOutline(e) {
        e.enableOutline=!0,e.outlineColor=de,e.outlineWidth=3
    }
    bindButton(e,t) {
        var o=null==e?void 0:e.getComponent(w);
        o&&(k(o.node,w.EventType.CLICK),o.node.on(w.EventType.CLICK,t,this))
    }
    createNode(e,t,o,n,i,a) {
        var r=new c(e);
        return this.ensureTransform(r,i,a),r.setPosition(o,n,0),t&&t.addChild(r),r
    }
    drawRect(e,t,o,n,i) {
        void 0===i&&(i=0);
        var a=e.addComponent(C);
        a.fillColor=n,i>0?a.roundRect(-t/2,-o/2,t,o,i):a.rect(-t/2,-o/2,t,o),a.fill()
    }
    loadSprite(e,t) {
        var o,n=this,i=null!=(o=e.getComponent(g))?o:e.addComponent(g),a=this.spriteFrames.get(t);
        a?i.spriteFrame=a:Z.loadSpriteFrame(t,(function(o,a){
            !o&&a?(n.spriteFrames.set(t,a),e.isValid&&i.isValid&&(i.spriteFrame=a)):console.warn("[WeaponHallPopupController] Failed to load sprite.",t,o)
        }))
    }
    loadSlicedSprite(e,t) {
        var o,n=this,i=null!=(o=e.getComponent(g))?o:e.addComponent(g);
        this.pendingSpritePathByNode.set(e,t),i.spriteFrame=null;
        var a=function(e){
            i.spriteFrame=e,i.type=g.Type.SLICED,i.sizeMode=g.SizeMode.CUSTOM,i.trim=!0
        },r=this.spriteFrames.get(t);
        r?a(r):Z.loadSpriteFrame(t,(function(o,r){
            !o&&r?(n.spriteFrames.set(t,r),e.isValid&&i.isValid&&n.pendingSpritePathByNode.get(e)===t&&a(r)):console.warn("[WeaponHallPopupController] Failed to load sliced sprite.",t,o)
        }))
    }
    loadIconSprite(e,t) {
        var o,n=this;
        if(e){
            var i=null!=(o=e.getComponent(g))?o:e.addComponent(g);
            this.pendingSpritePathByNode.set(e,t),i.spriteFrame=null;
            var a=this.spriteFrames.get(t);
            a?this.applyIconFrame(i,a):Z.loadSpriteFrame(t,(function(o,a){
                !o&&a?(n.spriteFrames.set(t,a),e.isValid&&i.isValid&&n.pendingSpritePathByNode.get(e)===t&&n.applyIconFrame(i,a)):console.warn("[WeaponHallPopupController] Failed to load icon sprite.",t,o)
            }))
        }
    }
    applyIconFrame(e,t) {
        e.spriteFrame=t,e.sizeMode=g.SizeMode.CUSTOM,e.trim=!0;
        var o=e.node.getComponent(v);
        if(o){
            var n=o.contentSize.width,i=o.contentSize.height,a=t.rect.width||t.originalSize.width||n,r=t.rect.height||t.originalSize.height||i;
            if(!(n<=0||i<=0||a<=0||r<=0)){
                var s=i/r,l=i,p=Math.min(n,Math.max(a*s,.38*n)),h=this.getWeaponIconFittedSize(p,l,e.node.angle);
                o.setContentSize(h.width,h.height)
            }
        }
    }
    getWeaponIconFittedSize(e,t,o) {
        var n=Math.abs(o)*Math.PI/180,i=Math.abs(Math.cos(n)),a=Math.abs(Math.sin(n)),r=e*i+t*a,s=e*a+t*i,l=r>160?160/r:1,p=s>150?150/s:1,h=Math.min(1,l,p);
        return new d(e*h,t*h)
    }
    ensureTransform(e,t,o) {
        var n,i=null!=(n=e.getComponent(v))?n:e.addComponent(v);
        return i.setContentSize(t,o),i.setAnchorPoint(.5,.5),i
    }
}

const a = WeaponHallPopupController;
