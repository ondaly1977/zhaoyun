// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PopupService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, instantiate, Node, view, UITransform, director } from 'cc';
import { UIPrefabPaths } from './UIPrefabPaths';
import { SettingsPopupController } from './SettingsPopupController';
import { ShopPopupController } from './ShopPopupController';
import { StaminaPopupController } from './StaminaPopupController';
import { WeaponHallPopupController } from './WeaponHallPopupController';
import { DeityAtlasPopupController } from './DeityAtlasPopupController';
import { BlessingWheelPopupController } from './BlessingWheelPopupController';
import { GameAnnouncementPopupController } from './GameAnnouncementPopupController';
import { MoneyTreePopupController } from './MoneyTreePopupController';
import { PlaythroughRankingPopupController } from './PlaythroughRankingPopupController';
import { ExpiredShopItemRetentionPopupController } from './ExpiredShopItemRetentionPopupController';
import { HuaguoshanDefenseIntroPopupController } from './HuaguoshanDefenseIntroPopupController';
import { AvatarSelectionPopupController } from './AvatarSelectionPopupController';
import { getNodeChildCount, getNodeChildren } from './NodeChildren';
import { isMoneyTreeEnabled, isShopEnabled } from './ReleaseFeatureFlags';
import { isEditorPrefabEditing } from './EditorRuntimeGuard';
import { PopupMask } from './PopupMask';
import { ResourceLoadCache } from './ResourceLoadCache';

const o = createForOfIteratorHelperLoose;
const n = cclegacy;
const p = instantiate;
const t = Node;
const i = view;
const l = UITransform;
const r = director;
const u = UIPrefabPaths;
const a = SettingsPopupController;
const s = ShopPopupController;
const d = StaminaPopupController;
const P = WeaponHallPopupController;
const f = DeityAtlasPopupController;
const h = BlessingWheelPopupController;
const v = GameAnnouncementPopupController;
const c = MoneyTreePopupController;
const m = PlaythroughRankingPopupController;
const C = ExpiredShopItemRetentionPopupController;
const g = HuaguoshanDefenseIntroPopupController;
const y = AvatarSelectionPopupController;
const S = getNodeChildCount;
const I = getNodeChildren;
const N = isMoneyTreeEnabled;
const L = isEditorPrefabEditing;
const x = PopupMask;
const w = ResourceLoadCache;

export class PopupService {
    [key: string]: any;
    static [key: string]: any;
    static openSettingsPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openSettingsPopupInLayer(this.findPreviewRoot(e),o);
            this.openSettingsPopupInLayer(n,o)
        }
    }
    static openShopPopup(e,o) {
        if(!L()&&isShopEnabled()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openShopPopupInLayer(this.findPreviewRoot(e),o);
            this.openShopPopupInLayer(n,o)
        }else null==o||null==o.onClose||o.onClose()
    }
    static openWeaponHallPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openWeaponHallPopupInLayer(this.findPreviewRoot(e),o);
            this.openWeaponHallPopupInLayer(n,o)
        }
    }
    static openStaminaPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openStaminaPopupInLayer(this.findPreviewRoot(e),o);
            this.openStaminaPopupInLayer(n,o)
        }
    }
    static openDeityAtlasPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openDeityAtlasPopupInLayer(this.findPreviewRoot(e),o);
            this.openDeityAtlasPopupInLayer(n,o)
        }
    }
    static openBlessingWheelPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openBlessingWheelPopupInLayer(this.findPreviewRoot(e),o);
            this.openBlessingWheelPopupInLayer(n,o)
        }
    }
    static openGameAnnouncementPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openGameAnnouncementPopupInLayer(this.findPreviewRoot(e),o);
            this.openGameAnnouncementPopupInLayer(n,o)
        }
    }
    static openMoneyTreePopup(e,o) {
        if(!L()&&N()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openMoneyTreePopupInLayer(this.findPreviewRoot(e),o);
            this.openMoneyTreePopupInLayer(n,o)
        }else null==o||null==o.onClose||o.onClose()
    }
    static openPlaythroughRankingPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openPlaythroughRankingPopupInLayer(this.findPreviewRoot(e),o);
            this.openPlaythroughRankingPopupInLayer(n,o)
        }
    }
    static openHuaguoshanDefenseIntroPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openHuaguoshanDefenseIntroPopupInLayer(this.findPreviewRoot(e),o);
            this.openHuaguoshanDefenseIntroPopupInLayer(n,o)
        }
    }
    static openExpiredShopItemRetentionPopup(e,o) {
        if(L())null==o.onClose||o.onClose("dismissed");
        else{
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openExpiredShopItemRetentionPopupInLayer(this.findPreviewRoot(e),o);
            this.openExpiredShopItemRetentionPopupInLayer(n,o)
        }
    }
    static openAvatarSelectionPopup(e,o) {
        if(!L()){
            var n=this.findPopupLayer(e);
            if(!n)return console.warn("[PopupService] PopupLayer not found. Using local preview root."),void this.openAvatarSelectionPopupInLayer(this.findPreviewRoot(e),o);
            this.openAvatarSelectionPopupInLayer(n,o)
        }
    }
    static openSettingsPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.settingsPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(a))||t.setup(o));
        w.loadPrefab(u.popups.settings,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load SettingsPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.settingsPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(a))||r.setup(o));
                var s=p(i);
                x.ensure(s),null==(l=s.getComponent(a))||l.setup(o),e.addChild(s)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openAvatarSelectionPopupInLayer(e,o) {
        var n,p,r;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var u,a=e.getChildByName(this.avatarSelectionPopupName);
        if(a)return a.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(u=a.getComponent(y))||u.setup(o));
        var s=new t(this.avatarSelectionPopupName);
        s.layer=e.layer;
        var d=i.getVisibleSize(),P=null==(n=e.getComponent(l))?void 0:n.contentSize;
        s.addComponent(l).setContentSize(Math.max(d.width||0,null!=(p=null==P?void 0:P.width)?p:0,720),Math.max(d.height||0,null!=(r=null==P?void 0:P.height)?r:0,1280)),e.addChild(s),x.ensure(s),s.addComponent(y).setup(o),s.setSiblingIndex(Math.max(0,S(e)-1))
    }
    static openShopPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.shopPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),null==(t=i.getComponent(s))||t.setup(o),void(null==o||null==o.onOpened||o.onOpened());
        w.loadPrefab(u.popups.shop,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load ShopPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.shopPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),null==(r=u.getComponent(s))||r.setup(o),void(null==o||null==o.onOpened||o.onOpened());
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(s))||l.setup(o),e.addChild(a),null==o||null==o.onOpened||o.onOpened()
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openWeaponHallPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.weaponHallPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(P))||t.setup(o));
        w.loadPrefab(u.popups.weaponHall,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load WeaponHallPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.weaponHallPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(P))||r.setup(o));
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(P))||l.setup(o),e.addChild(a)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openStaminaPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.staminaPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(d))||t.setup(o));
        w.loadPrefab(u.popups.stamina,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load StaminaPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.staminaPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(d))||r.setup(o));
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(d))||l.setup(o),e.addChild(a)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openDeityAtlasPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.deityAtlasPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(f))||t.setup(o));
        w.loadPrefab(u.popups.deityAtlas,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load DeityAtlasPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.deityAtlasPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(f))||r.setup(o));
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(f))||l.setup(o),e.addChild(a)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openBlessingWheelPopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.blessingWheelPopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(h))||t.setup(o));
        w.loadPrefab(u.popups.blessingWheel,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load BlessingWheelPopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.blessingWheelPopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(h))||r.setup(o));
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(h))||l.setup(o),e.addChild(a)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openGameAnnouncementPopupInLayer(e,o) {
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var n,p=e.getChildByName(this.gameAnnouncementPopupName);
        if(p)return p.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(n=p.getComponent(v))||n.setup(o));
        var i=new t(this.gameAnnouncementPopupName);
        i.layer=e.layer,i.addComponent(v).setup(o),e.addChild(i)
    }
    static openMoneyTreePopupInLayer(e,o) {
        var n=this;
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var t,i=e.getChildByName(this.moneyTreePopupName);
        if(i)return i.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(t=i.getComponent(c))||t.setup(o));
        w.loadPrefab(u.popups.moneyTree,(function(t,i){
            var l;
            if(e.isValid){
                if(t||!i)return console.error("[PopupService] Failed to load MoneyTreePopup prefab.",t),void(null==o||null==o.onClose||o.onClose());
                var r,u=e.getChildByName(n.moneyTreePopupName);
                if(u)return u.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(r=u.getComponent(c))||r.setup(o));
                var a=p(i);
                x.ensure(a),null==(l=a.getComponent(c))||l.setup(o),e.addChild(a)
            }else null==o||null==o.onClose||o.onClose()
        }))
    }
    static openPlaythroughRankingPopupInLayer(e,o) {
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var n,p=e.getChildByName(this.playthroughRankingPopupName);
        if(p)return p.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(n=p.getComponent(m))||n.setup(o));
        var i=new t(this.playthroughRankingPopupName);
        i.layer=e.layer,i.addComponent(m).setup(o),e.addChild(i)
    }
    static openHuaguoshanDefenseIntroPopupInLayer(e,o) {
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o||null==o.onClose||o.onClose());
        var n,p=e.getChildByName(this.huaguoshanDefenseIntroPopupName);
        if(p)return p.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(n=p.getComponent(g))||n.setup(o));
        var i=new t(this.huaguoshanDefenseIntroPopupName);
        i.layer=e.layer,e.addChild(i),i.addComponent(g).setup(o),i.setSiblingIndex(Math.max(0,S(e)-1))
    }
    static openExpiredShopItemRetentionPopupInLayer(e,o) {
        if(!e)return console.error("[PopupService] No valid popup container found."),void(null==o.onClose||o.onClose("dismissed"));
        var n,p=e.getChildByName(this.expiredShopItemRetentionPopupName);
        if(p)return p.setSiblingIndex(Math.max(0,S(e)-1)),void(null==(n=p.getComponent(C))||n.setup(o));
        var i=new t(this.expiredShopItemRetentionPopupName);
        i.layer=e.layer,e.addChild(i),i.addComponent(C).setup(o),i.setSiblingIndex(Math.max(0,S(e)-1))
    }
    static findPopupLayer(e) {
        var o,n,p=this.findChildRecursive(r.getScene(),this.popupLayerName);
        if(p)return p;
        for(var t=e; null!=(i=t)&&i.parent;
        ){
            var i;
            t=t.parent
        }return null!=(o=null==(n=t)?void 0:n.getChildByName(this.popupLayerName))?o:null
    }
    static findPreviewRoot(e) {
        for(var o,n=e; null!=(p=n)&&p.parent;
        ){
            var p;
            n=n.parent
        }return null!=(o=n)?o:e
    }
    static findChildRecursive(e,n) {
        if(!e)return null;
        if(e.name===n)return e;
        for(var p,t=o(I(e)); !(p=t()).done;
        ){
            var i=p.value,l=this.findChildRecursive(i,n);
            if(l)return l
        }return null
    }
}

const e = PopupService;

PopupService.popupLayerName="PopupLayer",PopupService.settingsPopupName="SettingsPopup",PopupService.shopPopupName="ShopPopup",PopupService.staminaPopupName="StaminaPopup",PopupService.weaponHallPopupName="WeaponHallPopup",PopupService.deityAtlasPopupName="DeityAtlasPopup",PopupService.blessingWheelPopupName="BlessingWheelPopup",PopupService.gameAnnouncementPopupName="GameAnnouncementPopup",PopupService.moneyTreePopupName="MoneyTreePopup",PopupService.playthroughRankingPopupName="PlaythroughRankingPopup",PopupService.expiredShopItemRetentionPopupName="ExpiredShopItemRetentionPopup",PopupService.huaguoshanDefenseIntroPopupName="HuaguoshanDefenseIntroPopup",PopupService.avatarSelectionPopupName="AvatarSelectionPopup"
