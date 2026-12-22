// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponInventoryService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { normalizeBattleWeaponId, getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { isWeaponFragmentSystemEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { GameLocalStorage } from './GameLocalStorage';
import { WeaponAutoEquipService } from './WeaponAutoEquipService';

const n = createForOfIteratorHelperLoose;
const o = cclegacy;
const t = normalizeBattleWeaponId;
const a = getBattleWeaponDefinition;
const r = isWeaponFragmentSystemEnabled;
const d = GlobalEventBus;
const s = GameLocalStorage;
const u = WeaponAutoEquipService;

var i = "cdyyg_weapon_inventory_v1";
var p = "weapon-inventory:changed";

function w(){try{var e=s.getItem(i);if(!e)return{ownedWeaponIds:[],newWeaponIds:[]};var n=JSON.parse(e);if(Array.isArray(n))return c({ownedWeaponIds:n,newWeaponIds:[]});if(n&&"object"==typeof n){var o=n;return c({ownedWeaponIds:Array.isArray(o.ownedWeaponIds)?o.ownedWeaponIds:[],newWeaponIds:Array.isArray(o.newWeaponIds)?o.newWeaponIds:[]})}}catch(e){console.warn("[WeaponInventoryService] Failed to read save.",e)}return{ownedWeaponIds:[],newWeaponIds:[]}}
function W(e){for(var o,r=[],d=new Set,s=n(e);!(o=s()).done;){var u=o.value;if("string"==typeof u){var i=t(u);i&&!d.has(i)&&a(i)&&(d.add(i),r.push(i))}}return r}
function c(e){var n,o=W(e.ownedWeaponIds),t=new Set(o);return{ownedWeaponIds:o,newWeaponIds:W(null!=(n=e.newWeaponIds)?n:[]).filter((function(e){return t.has(e)}))}}
function I(e){s.setItem(i,JSON.stringify(c(e)))}

export const WEAPON_INVENTORY_CHANGED_EVENT = "weapon-inventory:changed";

export class WeaponInventoryService {
    [key: string]: any;
    static [key: string]: any;
    static getCloudSave() {
        return r()?{
            ownedWeaponIds:[].concat(w().ownedWeaponIds)
        }:{
            ownedWeaponIds:[]
        }
    }
    static mergeCloudSave(e,o) {
        if(void 0===o&&(o=!0),!r()||!e)return this.getCloudSave();
        var t=W(Array.isArray(e.ownedWeaponIds)?e.ownedWeaponIds:[]);
        if(0===t.length)return this.getCloudSave();
        for(var a,s=w(),i=new Set(s.ownedWeaponIds),c=[],v=!1,f=n(t); !(a=f()).done;
        ){
            var l=a.value;
            i.has(l)||(i.add(l),c.push(l),v=!0)
        }if(!v)return this.getCloudSave();
        s.ownedWeaponIds=[].concat(i),I(s);
        for(var g=new Set(s.ownedWeaponIds),S=0,h=c; S<h.length;
        S++){
            var y=h[S];
            u.autoEquipOwnedWeapon(y,g)
        }return o&&d.emit(p,this.getOwnedWeaponIds()),this.getCloudSave()
    }
    static getOwnedWeaponIds() {
        return r()?new Set(w().ownedWeaponIds):new Set
    }
    static hasWeapon(e) {
        if(!r())return!1;
        var n=t(e);
        return!!n&&w().ownedWeaponIds.includes(n)
    }
    static getNewWeaponIds() {
        return r()?new Set(w().newWeaponIds):new Set
    }
    static hasNewWeapons() {
        return this.getNewWeaponIds().size>0
    }
    static consumeNewWeaponIds() {
        if(!r())return new Set;
        var e=w(),n=new Set(e.newWeaponIds);
        return e.newWeaponIds.length>0&&(e.newWeaponIds=[],I(e),d.emit(p,this.getOwnedWeaponIds())),n
    }
    static grantWeapon(e) {
        var n=t(e),o=a(n);
        if(!o)return{
            weapon:null,granted:!1
        };
        if(!r())return{
            weapon:o,granted:!1
        };
        var s=w();
        return s.ownedWeaponIds.includes(n)?{
            weapon:o,granted:!1
        }:(s.ownedWeaponIds.push(n),s.newWeaponIds.includes(n)||s.newWeaponIds.push(n),I(s),u.autoEquipOwnedWeapon(n,new Set(s.ownedWeaponIds)),d.emit(p,this.getOwnedWeaponIds()),{
            weapon:o,granted:!0
        })
    }
}

const e = WeaponInventoryService;
