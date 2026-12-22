// @ts-nocheck
// 逆向生成自 chunks:///_virtual/ShopItemService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DailyResetService } from './DailyResetService';
import { PlayerSaveService } from './PlayerSaveService';
import { filterEnabledBattleItemIds, isBattleItemEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { BattleItemTipsDataBuilder } from './BattleItemTipsData';

const t = cclegacy;
const i = DailyResetService;
const a = PlayerSaveService;
const r = filterEnabledBattleItemIds;
const n = isBattleItemEnabled;
const s = GlobalEventBus;
const u = BattleItemTipsDataBuilder;

var c = "cdyyg_shop_items_v1";
var o = "cdyyg_shop_offer_round_v1";
var v = "shop-items:changed";
var f = new Set(["active_tcl","Passive_sgc"]);
var d = {active_hyb:72,active_pgb:84,active_tcl:90,active_yzyjp:84,Passive_dfz:84,Passive_gdmy:66,Passive_jdy:78,Passive_jhxz:84,Passive_jljs:78,Passive_kxs:72,Passive_lhbz:78,Passive_qjxn:72,Passive_sgc:108,Passive_wqxg:54,Passive_zhf:108,Passive_zjhl:90};
var l = new Set(["Passive_dfz","Passive_zhf","Passive_gdmy","Passive_jdy","Passive_kxs","Passive_qjxn","active_pgb","active_yzyjp","active_hyb"]);

function p(){return{active:[],passive:[]}}
function h(e){return e.trim()}
function m(e){var t=e,i=Array.isArray(null==t?void 0:t.active)?t.active:[],a=Array.isArray(null==t?void 0:t.passive)?t.passive:[];return{active:r(i.map(h).filter(Boolean)).slice(0,2),passive:r(a.map(h).filter(Boolean)).slice(0,6)}}
function y(e){i.ensureToday();var t=m(e);return a.writeDaily(c,t),t}
function _(e){s.emit(v,e)}
function g(e){var t,i=e,a="string"==typeof(null==i?void 0:i.itemId)?h(i.itemId):"",r=Math.max(0,Math.floor(Number(null!=(t=null==i?void 0:i.price)?t:0)));return a&&!f.has(a)&&n(a)&&function(e){return"active"===e||"passive"===e}(null==i?void 0:i.kind)&&function(e){return"coin"===e||"rewarded_ad"===e}(null==i?void 0:i.payType)?{itemId:a,kind:i.kind,price:r,payType:i.payType}:null}
function I(e){var t,i=e,a=Array.isArray(null==i?void 0:i.offers)?i.offers.map(g).filter((function(e){return!!e})).slice(0,3):[];return a.length<3?null:{offers:a,purchased:!0===(null==i?void 0:i.purchased),updatedAt:Math.max(0,Math.floor(Number(null!=(t=null==i?void 0:i.updatedAt)?t:0)))}}
function P(){return i.ensureToday(),I(a.readDaily(o,null))}
function E(e){i.ensureToday();var t=I({offers:e.offers,purchased:e.purchased,updatedAt:Date.now()});t?a.writeDaily(o,t):a.remove(o)}

export const SHOP_ITEMS_CHANGED_EVENT = "shop-items:changed";

export class ShopItemService {
    [key: string]: any;
    static [key: string]: any;
    static getEquipped() {
        var e=(i.ensureToday(),m(a.readDaily(c,p)));
        return y(e),e
    }
    static setEquipped(e) {
        var t=y(e);
        return _(t),t
    }
    static getEquippedIds() {
        var e=this.getEquipped();
        return new Set([].concat(e.active,e.passive))
    }
    static hasItem(e) {
        return this.getEquippedIds().has(e)
    }
    static canEquip(e) {
        var t=this.getEquipped();
        return"active"===e?t.active.length<2:t.passive.length<6
    }
    static equip(e,t) {
        var i=h(e);
        if(!i||this.hasItem(i)||!this.canEquip(t))return!1;
        var a=this.getEquipped();
        return"active"===t?a.active.push(i):a.passive.push(i),_(y(a)),!0
    }
    static remove(e) {
        var t=h(e),i=this.getEquipped(),a=i.active.includes(t)||i.passive.includes(t);
        i.active=i.active.filter((function(e){
            return e!==t
        })),i.passive=i.passive.filter((function(e){
            return e!==t
        }));
        var r=y(i);
        a&&_(r)
    }
    static getOfferRound() {
        return P()
    }
    static getOrCreateOfferRound() {
        var e,t=P();
        if(t)return t;
        for(var i=this.getEquipped(),a=new Set([].concat(i.active,i.passive)),r=u.getBattleItemIds().filter((function(e){
            return!a.has(e)&&!f.has(e)
        })).map((function(e){
            var t; return{
                itemId:e,kind:e.startsWith("active_")?"active":"passive",price:null!=(t=d[e])?t:72,payType:"coin"
            }
        })),n=r.length-1;
        n>0;
        n-=1){
            var s=Math.floor(Math.random()*(n+1)),c=[r[s],r[n]];
            r[n]=c[0],r[s]=c[1]
        }var o=r.slice(0,3),v=r.filter((function(e){
            return l.has(e.itemId)&&("active"===e.kind?i.active.length<2:i.passive.length<6)
        }));
        if(o.length>0&&v.length>0&&Math.random()<=1){
            var p=v[Math.floor(Math.random()*v.length)];
            if(p){
                var h=o.findIndex((function(e){
                    return e.itemId===p.itemId
                })),m=h>=0?h:Math.floor(Math.random()*o.length);
                o[m]=p,o[m].payType="rewarded_ad"
            }
        }return E({
            offers:o,purchased:!1
        }),null!=(e=P())?e:{
            offers:o,purchased:!1,updatedAt:Date.now()
        }
    }
    static hasAvailableOffer(e) {
        var t=this,i=this.getOrCreateOfferRound();
        if(i.purchased)return!1;
        var a=Math.max(0,Math.floor(Number(e)||0));
        return i.offers.some((function(e){
            return t.canEquip(e.kind)&&("rewarded_ad"===e.payType||a>=e.price)
        }))
    }
    static saveOfferRound(e,t) {
        E({
            offers:e,purchased:t
        })
    }
    static markOfferRoundPurchased() {
        var e=P();
        e&&E({
            offers:e.offers,purchased:!0
        })
    }
    static clearOfferRound() {
        i.ensureToday(),a.remove(o)
    }
}

const e = ShopItemService;

ShopItemService.maxActiveItems=2,ShopItemService.maxPassiveItems=6
