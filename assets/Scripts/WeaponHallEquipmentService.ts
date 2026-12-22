// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponHallEquipmentService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { normalizeBattleWeaponId, getBattleWeaponDefinition, canHeroEquipBattleWeapon } from './BattleWeaponCatalog';
import { WeaponAutoEquipService, readWeaponEquipmentSave, writeWeaponEquipmentSave } from './WeaponAutoEquipService';
import { WeaponInventoryService } from './WeaponInventoryService';

const n = cclegacy;
const t = normalizeBattleWeaponId;
const i = getBattleWeaponDefinition;
const a = canHeroEquipBattleWeapon;
const o = WeaponAutoEquipService;
const r = readWeaponEquipmentSave;
const u = writeWeaponEquipmentSave;
const p = WeaponInventoryService;

export class WeaponHallEquipmentService {
    [key: string]: any;
    static [key: string]: any;
    static getEquipped() {
        o.ensurePreviouslyOwnedWeaponsAutoEquipped(p.getOwnedWeaponIds());
        for(var e=r(),n={

        },c=!1,l=0,s=Object.entries(e); l<s.length;
        l++){
            var v=s[l],W=v[0],f=v[1],d=t(f);
            if(d&&p.hasWeapon(d)){
                var q=i(d);
                q&&a(W,q)?(d!==f&&(c=!0),n[W]=d):c=!0
            }else c=!0
        }return c&&u(n),n
    }
    static getEquippedWeaponIds() {
        return new Set(Object.values(this.getEquipped()).filter(Boolean))
    }
    static equip(e,n) {
        var i,a=t(n);
        if(!a||!p.hasWeapon(a))return null;
        for(var o=this.getEquipped(),r=null!=(i=o[e])?i:null,c=0,l=Object.entries(o); c<l.length;
        c++){
            var s=l[c],v=s[0],W=s[1];
            v!==e&&W===a&&delete o[v]
        }return o[e]=a,u(o),r
    }
    static remove(e) {
        var n=r();
        delete n[e],u(n)
    }
}

const e = WeaponHallEquipmentService;
