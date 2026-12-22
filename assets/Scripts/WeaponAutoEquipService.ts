// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponAutoEquipService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { normalizeBattleWeaponId, getBattleWeaponDefinition, getBattleWeaponEquipScore, canHeroEquipBattleWeapon, HERO_ALLOWED_WEAPON_TYPES } from './BattleWeaponCatalog';
import { GameLocalStorage } from './GameLocalStorage';

const n = createForOfIteratorHelperLoose;
const t = cclegacy;
const r = normalizeBattleWeaponId;
const a = getBattleWeaponDefinition;
const i = getBattleWeaponEquipScore;
const o = canHeroEquipBattleWeapon;
const u = HERO_ALLOWED_WEAPON_TYPES;
const d = GameLocalStorage;

var p = "cdyyg_weapon_hall_equipment_v1";
var s = "cdyyg_weapon_auto_equip_v1";
var l = new Set(["hero_hgs_tangseng"]);

function c(){try{var e=d.getItem(p);if(!e)return{};for(var n=JSON.parse(e),t={},r=0,a=Object.entries(n);r<a.length;r++){var i=a[r],o=i[0],u=i[1];"string"==typeof o&&"string"==typeof u&&(t[o]=u)}return t}catch(e){return console.warn("[WeaponAutoEquipService] Failed to read equipment save.",e),{}}}
function f(e){d.setItem(p,JSON.stringify(e))}

export class WeaponAutoEquipService {
    [key: string]: any;
    static [key: string]: any;
    static autoEquipOwnedWeapon(e,n) {
        var t=this.normalizeOwnedWeaponIds(n),i=r(e);
        if(!i||!t.has(i))return null;
        var o=a(i);
        if(!o||"gray"===o.quality)return null;
        var u=this.sanitizeEquipmentSave(c(),t),d=this.findEquippedHeroId(u,i);
        if(d)return f(u),d;
        var p=this.placeWeaponAndRehomeDisplaced(u,o,t,new Set);
        return f(u),p
    }
    static ensurePreviouslyOwnedWeaponsAutoEquipped(e) {
        if("1"!==d.getItem(s)){
            for(var t,r=this.normalizeOwnedWeaponIds(e),o=Array.from(r).filter((function(e){
                var n; return"gray"!==(null==(n=a(e))?void 0:n.quality)
            })).sort((function(e,n){
                var t=i(n)-i(e);
                return 0!==t?t:e.localeCompare(n)
            })),u=this.sanitizeEquipmentSave(c(),r),p=n(o);
            !(t=p()).done;
            ){
                var l=t.value;
                if(!this.findEquippedHeroId(u,l)){
                    var v=a(l);
                    v&&this.placeWeaponAndRehomeDisplaced(u,v,r,new Set)
                }
            }f(u),d.setItem(s,"1")
        }
    }
    static placeWeaponAndRehomeDisplaced(e,n,t,i) {
        if(i.has(n.id)||!t.has(n.id))return null;
        i.add(n.id);
        var o=this.findEquippedHeroId(e,n.id);
        if(o)return o;
        var u=this.findUpgradeTargetHeroId(e,n);
        if(!u)return null;
        var d=r(e[u]);
        if(e[u]=n.id,d&&d!==n.id){
            var p=a(d);
            p&&this.placeWeaponAndRehomeDisplaced(e,p,t,i)
        }return u
    }
    static findUpgradeTargetHeroId(e,n) {
        for(var t,r=this.getCandidateHeroIds(n),a=new Set(null!=(t=n.recommendedHeroIds)?t:[]),o=i(n.id),u=null,d=Number.POSITIVE_INFINITY,p=Number.POSITIVE_INFINITY,s=0; s<r.length;
        s+=1){
            var l=r[s],c=i(e[l]);
            if(!(o<=c)){
                var f=n.exclusiveHeroId||a.has(l)?0:1;
                (f<d||f===d&&c<p)&&(u=l,d=f,p=c)
            }
        }return u
    }
    static getCandidateHeroIds(e) {
        for(var n,t=e.exclusiveHeroId?[e.exclusiveHeroId]:[].concat(null!=(n=e.recommendedHeroIds)?n:[]),r=[],a=new Set,i=0,d=[].concat(t,Object.keys(u)); i<d.length;
        i++){
            var p=d[i];
            a.has(p)||l.has(p)||!o(p,e)||(a.add(p),r.push(p))
        }return r
    }
    static sanitizeEquipmentSave(e,n) {
        for(var t={

        },i=new Set,u=0,d=Object.entries(e); u<d.length;
        u++){
            var p=d[u],s=p[0],l=p[1],c=r(l),f=a(c);
            c&&f&&n.has(c)&&!i.has(c)&&o(s,f)&&(i.add(c),t[s]=c)
        }return t
    }
    static findEquippedHeroId(e,n) {
        for(var t=0,r=Object.entries(e); t<r.length;
        t++){
            var a=r[t],i=a[0];
            if(a[1]===n)return i
        }return null
    }
    static normalizeOwnedWeaponIds(e) {
        for(var t,i=new Set,o=n(e); !(t=o()).done;
        ){
            var u=t.value,d=r(u);
            d&&a(d)&&i.add(d)
        }return i
    }
}

const e = WeaponAutoEquipService;

export const readWeaponEquipmentSave = c;

export const writeWeaponEquipmentSave = f;
