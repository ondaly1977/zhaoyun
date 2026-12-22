// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleLoadoutProvider.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { BlessingWheelService } from './BlessingWheelService';
import { filterEnabledBattleItemIds, isDeityUpgradeSystemEnabled } from './ReleaseFeatureFlags';
import { DeityUpgradeService } from './DeityUpgradeService';
import { GameSettingsService } from './GameSettingsService';
import { PlayerSaveService } from './PlayerSaveService';
import { ShopItemService } from './ShopItemService';
import { AvatarService } from './AvatarService';
import { WeaponInventoryService } from './WeaponInventoryService';
import { WeaponHallEquipmentService } from './WeaponHallEquipmentService';
import { WeaponFragmentService } from './WeaponFragmentService';
import { BATTLE_TEST_CHAPTER_ID, EIGHTY_ONE_TRIAL_CHAPTER_ID } from './BattleModeConstants';
import { normalizeBattleDeityId, normalizeBattleDeityLevel } from './BattleDeityUpgradeData';
import { normalizeBattleWeaponId, getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { BattleItemSkillIds } from './BattleItemSkillRegistry';

const t = cclegacy;
const n = BlessingWheelService;
const a = filterEnabledBattleItemIds;
const r = isDeityUpgradeSystemEnabled;
const i = DeityUpgradeService;
const o = GameSettingsService;
const u = PlayerSaveService;
const s = ShopItemService;
const l = AvatarService;
const c = WeaponInventoryService;
const p = WeaponHallEquipmentService;
const v = WeaponFragmentService;
const d = BATTLE_TEST_CHAPTER_ID;
const f = EIGHTY_ONE_TRIAL_CHAPTER_ID;
const h = normalizeBattleDeityId;
const m = normalizeBattleDeityLevel;
const y = normalizeBattleWeaponId;
const g = getBattleWeaponDefinition;
const S = BattleItemSkillIds;

var I = [S.activeBaguaFurnace,S.activeYangzhiBottle];
var B = [S.passiveWenquRange,S.passiveJiuhuanPantao,S.passiveKunxianRope,S.passiveZijinHulu,S.passiveDingfengzhu,S.passiveJinlanJiasha,S.passiveQijingBag,S.passiveShengongShovel,S.passiveGongdeMuyu,S.passiveJifengToken,S.passiveShenliToken,S.passiveZhaohunBanner];
var D = "cdyyg_battle_dynamic_assist_v1";
var W = "cdyyg_battle_call_out_button_clicks_v1";

function q(e,t){return Array.isArray(e)?e.filter((function(e){return"string"==typeof e&&e.trim().length>0})).map((function(e){return e.trim()})).slice(0,t):[]}
function C(e){var t={};if(!e||"object"!=typeof e)return t;for(var n=0,a=Object.entries(e);n<a.length;n++){var r=a[n],i=r[0],o=r[1],u=h(i);if(u){var s=m(Number(o));s>1&&(t[u]=s)}}return t}
function b(e){if(!e||"object"!=typeof e)return{};for(var t={},n=0,a=Object.entries(e);n<a.length;n++){var r=a[n],i=r[0],o=r[1];if("string"==typeof o){var u=y(o);i&&u&&g(u)&&(t[i]=u)}}return t}

export class BattleLoadoutProvider {
    [key: string]: any;
    static [key: string]: any;
    static getOwnedWeaponIds() {
        return c.getOwnedWeaponIds()
    }
    static todayKey() {
        return u.todayKey()
    }
    static isDamageNumbersEnabled() {
        return o.isDamageNumbersEnabled()
    }
    static createSnapshot(e) {
        var t,r,i,o=(t=null==e?void 0:e.loadoutSnapshot,(i=t)&&"object"==typeof i?{
            equippedActiveItems:a(q(i.equippedActiveItems,I.length)),equippedPassiveItems:a(q(i.equippedPassiveItems,6)),equippedWeaponsByHeroId:b(i.equippedWeaponsByHeroId),freeShovelCount:Math.max(0,Math.floor(Number(null!=(r=i.freeShovelCount)?r:0))),capturedDay:"string"==typeof i.capturedDay&&i.capturedDay?i.capturedDay:u.todayKey(),deityLevels:C(i.deityLevels)
        }:null);
        if(o)return o;
        var l=u.todayKey();
        if((null==e?void 0:e.chapterId)===d)return{
            equippedActiveItems:a(I),equippedPassiveItems:this.pickTestPassiveItems(e.seed),equippedWeaponsByHeroId:this.createEquippedWeaponsSnapshot(),freeShovelCount:n.getFreeShovelCount(),capturedDay:l,deityLevels:this.createDeityLevelsSnapshot()
        };
        var c=s.getEquipped();
        return{
            equippedActiveItems:a(c.active),equippedPassiveItems:a(c.passive),equippedWeaponsByHeroId:this.createEquippedWeaponsSnapshot(),freeShovelCount:n.getFreeShovelCount(),capturedDay:l,deityLevels:this.createDeityLevelsSnapshot()
        }
    }
    static getDeityLevel(e,t) {
        var n,a=h(t);
        return a?m(null!=(n=e.deityLevels[a])?n:1):1
    }
    static getEquippedWeaponIdForHero(e,t) {
        var n;
        if(!t)return null;
        var a=y(null==(n=e.equippedWeaponsByHeroId)?void 0:n[t]);
        return a&&g(a)?a:null
    }
    static createDeityLevelsSnapshot() {
        return r()?i.getSavedLevels():{

        }
    }
    static createEquippedWeaponsSnapshot() {
        return p.getEquipped()
    }
    static createFreeShovelRuntime(e) {
        var t="",a=0,r=function(){
            var n=e(),r=[n.capturedDay,n.freeShovelCount,n.equippedActiveItems.join(","),n.equippedPassiveItems.join(",")].join("|");
            return t!==r&&(t=r,a=Math.max(0,Math.floor(n.freeShovelCount))),n
        };
        return{
            getFreeShovelCount:function(){
                return r(),a
            },consumeFreeShovel:function(){
                var e=r();
                return!(a<=0)&&(a-=1,e.capturedDay===u.todayKey()&&n.consumeFreeShovel(),!0)
            }
        }
    }
    static readDynamicAssistState(e) {
        return u.readPermanent(D,e)
    }
    static writeDynamicAssistState(e) {
        u.writePermanent(D,e)
    }
    static getBattleCallOutButtonGuideClickCount() {
        var e=u.readPermanent(W,0);
        return Math.max(0,Math.min(3,Math.floor(Number(e)||0)))
    }
    static recordBattleCallOutButtonGuideClick() {
        var e=this.getBattleCallOutButtonGuideClickCount();
        e>=3||u.writePermanent(W,Math.min(3,e+1))
    }
    static grantTrialWeaponFragmentAttemptRewards(e) {
        return v.grantTrialAttemptRewards(e)
    }
    static grantHuaguoshanDefenseWeaponFragmentRewards(e) {
        return v.grantHuaguoshanDefenseRewards(e)
    }
    static grantSuccessfulBattleAvatarFragmentReward() {
        return l.grantSuccessfulBattleFragment()
    }
    static isBattleSpeedButtonVisible(e) {
        return!function(e){
            return(null==e?void 0:e.chapterId)===f
        }(e)||((t=null==e?void 0:e.currentCycle,Math.max(1,Math.floor(Number(t)||1)))>1||function(e){
            var t,n;
            return Math.max(1,Math.floor(Number(null!=(t=null!=(n=null==e?void 0:e.trialOrder)?n:null==e?void 0:e.difficulty)?t:1)||1))
        }(e)>5);
        var t
    }
    static pickTestPassiveItems(e) {
        for(var t=a(B),n=Math.max(1,Math.floor(null!=e?e:Date.now()))>>>0,r=t.length-1; r>0;
        r-=1){
            var i=(n=1664525*n+1013904223>>>0)%(r+1),o=[t[i],t[r]];
            t[r]=o[0],t[i]=o[1]
        }return t.slice(0,6)
    }
}

const e = BattleLoadoutProvider;
