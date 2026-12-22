// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleWeaponDropResolver.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BATTLE_TEST_CHAPTER_ID } from './BattleModeConstants';
import { getBattleCycleWeaponDropChanceMultiplier } from './BattleCycleScaling';
import { isLegacyBattleWeaponDropEnabled } from './ReleaseFeatureFlags';
import { getGenericBattleWeapons, getExclusiveBattleWeapons, canHeroEquipBattleWeapon } from './BattleWeaponCatalog';

const n = cclegacy;
const t = BATTLE_TEST_CHAPTER_ID;
const r = getBattleCycleWeaponDropChanceMultiplier;
const o = isLegacyBattleWeaponDropEnabled;
const l = getGenericBattleWeapons;
const a = getExclusiveBattleWeapons;
const u = canHeroEquipBattleWeapon;

export class BattleWeaponDropResolver {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        void 0===e&&(e=Math.random),this.random=e
    }
    tryDrop(e,n,r) {
        if(void 0===r&&(r={

        }),!o())return null;
        if(!e||"monster"!==n.side)return null;
        if(e.chapterId===t){
            var l=this.pickGenericWeapon(e,n,r);
            return l?this.createDropIntent(l):null
        }var a=this.tryPickExclusiveWeapon(e,n,r);
        if(a)return this.createDropIntent(a);
        if(this.random()>this.getGenericDropChance(e,n))return null;
        var u=this.pickGenericWeapon(e,n,r);
        return u?this.createDropIntent(u):null
    }
    createDropIntent(e) {
        return{
            weaponId:e.id,weaponName:e.name,quality:e.quality,iconPath:e.iconPath
        }
    }
    pickGenericWeapon(e,n,t) {
        var r,o=this,a=this.pickQuality(e,n),u=l().filter((function(e){
            return e.quality===a&&o.canDropForHero(e,t.heroUnitId)
        }));
        return 0===u.length?null:null!=(r=u[Math.floor(this.random()*u.length)])?r:null
    }
    tryPickExclusiveWeapon(e,n,t) {
        var r,o=this,l=this.getExclusiveDropChance(e,n);
        if(l<=0||this.random()>l)return null;
        var u=a().filter((function(e){
            return o.canDropForHero(e,t.heroUnitId)
        }));
        return 0===u.length?null:null!=(r=u[Math.floor(this.random()*u.length)])?r:null
    }
    pickQuality(e,n) {
        var t,r,o=Math.max(1,Math.floor(null!=(t=null!=(r=e.trialOrder)?r:e.difficulty)?t:1)),l="boss"===n.monsterLabel||!!n.bossId,a="妖"===n.monsterLabel,u="精"===n.monsterLabel,i=this.random();
        return l?o>=45?i<.22?"orange":i<.72?"purple":"blue":o>=20?i<.12?"orange":i<.55?"purple":"blue":i<.04?"orange":i<.34?"purple":"blue":a?o>=45?i<.16?"orange":i<.66?"purple":"blue":o>=20?i<.08?"orange":i<.48?"purple":"blue":i<.02?"orange":i<.28?"purple":"blue":u?o>=45?i<.08?"orange":i<.42?"purple":"blue":o>=20?i<.03?"orange":i<.26?"purple":"blue":i<.12?"purple":"blue":o>=60?i<.1?"orange":i<.45?"purple":"blue":o>=35?i<.05?"orange":i<.33?"purple":"blue":o>=15?i<.01?"orange":i<.19?"purple":"blue":i<.08?"purple":"blue"
    }
    getGenericDropChance(e,n) {
        var t=r(e),o=.008;
        return"boss"===n.monsterLabel||n.bossId?o=.75:"精"===n.monsterLabel?o=.09:"妖"===n.monsterLabel&&(o=.16),Math.min(.95,o*t)
    }
    getExclusiveDropChance(e,n) {
        return"妖"===n.monsterLabel?Math.min(.95,.2*r(e)):0
    }
    canDropForHero(e,n) {
        return!n||u(n,e)
    }
}

const e = BattleWeaponDropResolver;
