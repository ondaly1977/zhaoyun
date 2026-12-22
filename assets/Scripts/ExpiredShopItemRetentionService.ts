// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ExpiredShopItemRetentionService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { isExpiredShopItemRetentionEnabled, filterEnabledBattleItemIds } from './ReleaseFeatureFlags';
import { CoinService } from './CoinService';
import { DailyResetService } from './DailyResetService';
import { PlayerSaveService } from './PlayerSaveService';
import { ShopItemService } from './ShopItemService';

const n = extendsHelper;
const r = cclegacy;
const i = isExpiredShopItemRetentionEnabled;
const t = filterEnabledBattleItemIds;
const a = CoinService;
const u = DailyResetService;
const l = PlayerSaveService;
const d = ShopItemService;

var o = "cdyyg_expired_shop_item_retention_v1";
var c = 300;

function s(){return{handledKeys:[],pendingOffer:null,pendingPreviewOnly:!1,updatedAt:0}}
function f(e){var n,r=e,i=Array.isArray(null==r?void 0:r.handledKeys)?r.handledKeys.filter((function(e){return"string"==typeof e&&e.length>0})).slice(0,12):[],t=g(null==r?void 0:r.pendingOffer);return{handledKeys:i,pendingOffer:t,pendingPreviewOnly:!!t&&!0===(null==r?void 0:r.pendingPreviewOnly),updatedAt:Math.max(0,Math.floor(Number(null!=(n=null==r?void 0:r.updatedAt)?n:0)))}}
function p(){return f(l.readDaily(o,s))}
function v(e){l.writeDaily(o,f(n({},e,{updatedAt:Date.now()})))}
function y(e,n){return t(Array.isArray(e)?e.filter((function(e){return"string"==typeof e&&e.trim().length>0})).map((function(e){return e.trim()})):[]).slice(0,n)}
function m(e,n,r){return[e,n.join(","),r.join(",")].join("|")}
function g(e){var n,r=e,i=y(null==r?void 0:r.active,d.maxActiveItems),t=y(null==r?void 0:r.passive,d.maxPassiveItems);if(i.length<=0&&t.length<=0)return null;var a="string"==typeof(null==r?void 0:r.capturedDay)&&r.capturedDay.trim()?r.capturedDay.trim():l.todayKey();return{key:"string"==typeof(null==r?void 0:r.key)&&r.key.trim()?r.key.trim():m(a,i,t),capturedDay:a,active:i,passive:t,price:Math.max(0,Math.floor(Number(null!=(n=null==r?void 0:r.price)?n:c)))||c}}

export class ExpiredShopItemRetentionService {
    [key: string]: any;
    static [key: string]: any;
    static createOfferFromSnapshot(e) {
        if(!i())return null;
        if(u.ensureToday(),null==e||!e.capturedDay||e.capturedDay===l.todayKey())return null;
        var n=y(e.equippedActiveItems,d.maxActiveItems),r=y(e.equippedPassiveItems,d.maxPassiveItems);
        if(n.length<=0&&r.length<=0)return null;
        var t=m(e.capturedDay,n,r);
        return p().handledKeys.includes(t)?null:{
            key:t,capturedDay:e.capturedDay,active:n,passive:r,price:c
        }
    }
    static queuePendingOffer(e,n) {
        if(void 0===n&&(n=!1),i()){
            u.ensureToday();
            var r=g(e);
            if(r){
                var t=p();
                t.pendingOffer=r,t.pendingPreviewOnly=n,v(t)
            }
        }
    }
    static consumePendingOffer() {
        u.ensureToday();
        var e=p();
        if(!i())return e.pendingOffer&&(e.pendingOffer=null,e.pendingPreviewOnly=!1,v(e)),null;
        var n=g(e.pendingOffer),r=e.pendingPreviewOnly;
        return n?(e.pendingOffer=null,e.pendingPreviewOnly=!1,v(e),{
            offer:n,previewOnly:r
        }):null
    }
    static canAfford(e) {
        return a.getCurrent()>=e.price
    }
    static retainWithCoins(e) {
        return u.ensureToday(),a.spend(e.price)?this.retain(e):null
    }
    static retainForRewardedAd(e) {
        return u.ensureToday(),this.retain(e)
    }
    static markDismissed(e) {
        u.ensureToday(),this.markHandled(e.key)
    }
    static retain(e) {
        u.ensureToday();
        var n=d.setEquipped({
            active:e.active,passive:e.passive
        });
        return this.markHandled(e.key),n
    }
    static markHandled(e) {
        var n=e.trim();
        if(n){
            var r=p();
            r.handledKeys=[n].concat(r.handledKeys.filter((function(e){
                return e!==n
            }))).slice(0,12),v(r)
        }
    }
}

const e = ExpiredShopItemRetentionService;
