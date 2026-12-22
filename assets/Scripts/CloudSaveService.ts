// @ts-nocheck
// 逆向生成自 chunks:///_virtual/CloudSaveService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, game, Game } from 'cc';
import { GlobalEventBus } from './EventBus';
import { PlatformAccountService } from './PlatformAccountService';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { normalizeBattleDeityId, getBattleDeityMaxLevel, normalizeBattleDeityLevel } from './BattleDeityUpgradeData';
import { isDeityUpgradeSystemEnabled, isWeaponFragmentSystemEnabled, isAvatarSystemEnabled } from './ReleaseFeatureFlags';
import { COIN_CHANGED_EVENT, CoinService, INITIAL_COIN } from './CoinService';
import { DailyRunService } from './DailyRunService';
import { DEITY_LEVELS_CHANGED_EVENT, DeityUpgradeService } from './DeityUpgradeService';
import { GameLocalStorage } from './GameLocalStorage';
import { PlayerRecordService } from './PlayerRecordService';
import { SHOP_ITEMS_CHANGED_EVENT, ShopItemService } from './ShopItemService';
import { TitleService } from './TitleService';
import { COIN2_CHANGED_EVENT, Coin2Service } from './Coin2Service';
import { WEAPON_INVENTORY_CHANGED_EVENT, WeaponInventoryService } from './WeaponInventoryService';
import { WEAPON_FRAGMENTS_CHANGED_EVENT, WeaponFragmentService } from './WeaponFragmentService';
import { AVATAR_SYSTEM_CHANGED_EVENT, AvatarService } from './AvatarService';

const t = extendsHelper;
const r = asyncToGenerator;
const n = regeneratorRuntime;
const a = cclegacy;
const i = game;
const o = Game;
const u = GlobalEventBus;
const s = PlatformAccountService;
const c = DirectPlayActivationService;
const l = scheduleRuntimeDelay;
const d = normalizeBattleDeityId;
const v = getBattleDeityMaxLevel;
const p = normalizeBattleDeityLevel;
const f = isDeityUpgradeSystemEnabled;
const y = isWeaponFragmentSystemEnabled;
const m = isAvatarSystemEnabled;
const h = COIN_CHANGED_EVENT;
const g = CoinService;
const S = INITIAL_COIN;
const _ = DailyRunService;
const b = DEITY_LEVELS_CHANGED_EVENT;
const A = DeityUpgradeService;
const I = GameLocalStorage;
const C = PlayerRecordService;
const k = SHOP_ITEMS_CHANGED_EVENT;
const E = ShopItemService;
const w = TitleService;
const L = COIN2_CHANGED_EVENT;
const T = Coin2Service;
const B = WEAPON_INVENTORY_CHANGED_EVENT;
const x = WeaponInventoryService;
const N = WEAPON_FRAGMENTS_CHANGED_EVENT;
const R = WeaponFragmentService;
const D = AVATAR_SYSTEM_CHANGED_EVENT;
const P = AvatarService;

var U = 800;
var F = 5e3;
var j = 4294967295;
var W = "cdyyg_coin_v1";
var G = "cdyyg_daily_run_v1";
var V = "cdyyg_trial_checkpoint_v1";
var M = "cdyyg_title_level_v1";
var H = "cdyyg_shop_items_v1";
var z = "cdyyg_coin2_v1";
var q = "cdyyg_deity_levels_v1";
var Y = "cdyyg_weapon_inventory_v1";
var J = "cdyyg_weapon_fragments_v1";
var K = "cdyyg_avatar_system_v1";
var Q = "cloud-save:restored";

function O(e){return"loaded"===e.remoteSaveStatus?"existing":"missing"!==e.remoteSaveStatus?"unknown":"new"===e.identityStatus||"existing"===e.identityStatus?e.identityStatus:"unknown"}
function X(e,t,r){var n=Math.floor(Number(e));return Number.isFinite(n)?Math.max(t,Math.min(r,n)):t}
function Z(e,t,r){var n=Number(e);return Number.isFinite(n)&&Math.floor(n)===n&&n>=t&&n<=r}
function $(e){if(!e||"object"!=typeof e)return!1;var t=e;return Z(t.currentTrialOrder,1,81)&&Z(t.currentCycle,1,j)&&Z(t.titleLevel,0,7)&&Z(t.coin,0,j)&&(void 0===t.coin2||Z(t.coin2,0,j))&&function(e){if(!e||"object"!=typeof e)return!1;var t=e,r=t.active,n=t.passive;return Array.isArray(r)&&Array.isArray(n)&&r.every((function(e){return"string"==typeof e}))&&n.every((function(e){return"string"==typeof e}))}(t.shopItems)&&function(e){if(null==e)return!0;if("object"!=typeof e)return!1;for(var t=0,r=Object.entries(e);t<r.length;t++){var n=r[t],a=n[0],i=n[1];if(!d(a))return!1;if(!Z(i,1,v()))return!1}return!0}(t.deityLevels)&&function(e){if(null==e)return!0;if(!e||"object"!=typeof e)return!1;var t=e.ownedWeaponIds;return Array.isArray(t)&&t.length<=128&&t.every((function(e){return"string"==typeof e&&e.length<=64}))}(t.weaponInventory)&&function(e){if(null==e)return!0;if(!e||"object"!=typeof e)return!1;var t=e;if(!t.fragmentsByWeaponId||"object"!=typeof t.fragmentsByWeaponId||Array.isArray(t.fragmentsByWeaponId)||!Array.isArray(t.claimedTrialOrders))return!1;var r=Object.entries(t.fragmentsByWeaponId);return r.length<=128&&r.every((function(e){var t=e[0],r=e[1];return t.length<=64&&Z(r,0,j)}))&&t.claimedTrialOrders.length<=1024&&t.claimedTrialOrders.every((function(e){return Z(e,1,j)}))}(t.weaponFragments)&&function(e){var t,r,n;if(null==e)return!0;if(!e||"object"!=typeof e)return!1;var a=e;if("string"!=typeof a.selectedAvatarId||void 0!==a.selectedSkinId&&"string"!=typeof a.selectedSkinId||!a.fragmentsByAvatarId||"object"!=typeof a.fragmentsByAvatarId||Array.isArray(a.fragmentsByAvatarId)||!Array.isArray(a.unlockedAvatarIds)||void 0!==a.unlockedSkinIds&&!Array.isArray(a.unlockedSkinIds))return!1;var i=Object.entries(a.fragmentsByAvatarId),o=null!=(t=a.unlockedSkinIds)?t:[];return a.selectedAvatarId.length<=32&&(null!=(r=null==(n=a.selectedSkinId)?void 0:n.length)?r:0)<=32&&i.length<=256&&i.every((function(e){var t=e[0],r=e[1];return t.length<=32&&Z(r,0,j)}))&&a.unlockedAvatarIds.length<=256&&a.unlockedAvatarIds.every((function(e){return"string"==typeof e&&e.length<=32}))&&o.length<=256&&o.every((function(e){return"string"==typeof e&&e.length<=32}))}(t.avatarSystem)}
function ee(e){var t={};if(!e||"object"!=typeof e)return t;for(var r=0,n=Object.entries(e);r<n.length;r++){var a=n[r],i=a[0],o=a[1],u=d(i);if(u){var s=p(Number(o));s>1&&(t[u]=s)}}return t}
function te(e){return 81*(e.currentCycle-1)+e.currentTrialOrder}

export const resolveStartupPlayerStatus = O;

export const CLOUD_SAVE_RESTORED_EVENT = "cloud-save:restored";

export class CloudSaveService {
    [key: string]: any;
    static [key: string]: any;
    static bootstrap() {
        var e=this;
        c.isBusinessActionBlocked()||this.bootstrapped||(this.bootstrapped=!0,u.on(h,(function(t){
            return e.scheduleUpload(U,"coin_changed",{
                coin:t
            })
        })),u.on(L,(function(t){
            return e.scheduleUpload(0,"coin2_changed",{
                coin2:t
            })
        })),u.on(k,(function(t){
            return e.scheduleUpload(U,"shop_items_changed",function(e){
                var t=e,r=Array.isArray(null==t?void 0:t.active)?t.active:[],n=Array.isArray(null==t?void 0:t.passive)?t.passive:[];
                return{
                    activeCount:r.length,passiveCount:n.length,active:r,passive:n
                }
            }(t))
        })),f()&&u.on(b,(function(t){
            return e.uploadImmediately("deity_levels_changed",function(e){
                return{
                    upgradedCount:Object.keys(e).length,levelScore:A.getLevelScore(e)
                }
            }(t))
        })),y()&&(u.on(B,(function(){
            return e.scheduleUpload(U,"weapon_inventory_changed",{
                ownedCount:x.getCloudSave().ownedWeaponIds.length
            })
        })),u.on(N,(function(t){
            return e.scheduleUpload(0,"weapon_fragments_changed",function(e){
                return{
                    weaponCount:Object.keys(e.fragmentsByWeaponId).length,claimedTrialCount:e.claimedTrialOrders.length
                }
            }(t))
        }))),m()&&u.on(D,(function(t){
            return e.scheduleUpload(0,"avatar_system_changed",function(e){
                var t,r;
                return{
                    selectedAvatarId:e.selectedAvatarId,selectedSkinId:e.selectedSkinId,unlockedAvatarCount:e.unlockedAvatarIds.length,unlockedSkinCount:null!=(t=null==(r=e.unlockedSkinIds)?void 0:r.length)?t:0,fragmentCount:Object.keys(e.fragmentsByAvatarId).length
                }
            }(t))
        })),i.on(o.EVENT_HIDE,(function(){
            return e.uploadImmediately("game_hidden")
        })))
    }
    static init() {
        var e=this;
        if(c.isBusinessActionBlocked())return Promise.resolve();
        if(this.bootstrap(),this.initialized)return Promise.resolve();
        if(!this.initPromise){
            var t=this.initInternal();
            this.initPromise=t,t.then((function(){
                e.initPromise===t&&(e.initPromise=null)
            }),(function(){
                e.initPromise===t&&(e.initPromise=null)
            }))
        }return this.initPromise
    }
    static getStartupPlayerStatus() {
        var e=r(n().mark((function e(){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.next=2,this.init();
                    case 2:return e.abrupt("return",this.startupPlayerStatus);
                    case 3:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static initInternal() {
        var e=r(n().mark((function e(){
            var t,r,a,i,o,u,l;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!c.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return");
                    case 2:if(!this.initialized){
                        e.next=4;
                        break
                    }return e.abrupt("return");
                    case 4:if(t=this.hasLocalCoreData(),r=this.hasCompleteLocalDeityEconomyData(),this.isCloudSaveAvailable()){
                        e.next=8;
                        break
                    }return e.abrupt("return");
                    case 8:return e.prev=8,e.next=11,this.getOpenId();
                    case 11:if(a=e.sent,!c.isBusinessActionBlocked()){
                        e.next=14;
                        break
                    }return e.abrupt("return");
                    case 14:if(a){
                        e.next=17;
                        break
                    }return this.scheduleUpload(F,"cloud_identity_retry"),e.abrupt("return");
                    case 17:return e.next=19,this.loadRemoteSave(a);
                    case 19:if(i=e.sent,!c.isBusinessActionBlocked()){
                        e.next=22;
                        break
                    }return e.abrupt("return");
                    case 22:if("unavailable"!==i.status){
                        e.next=26;
                        break
                    }return this.startupPlayerStatus="unknown",this.scheduleUpload(F,"cloud_load_retry"),e.abrupt("return");
                    case 26:if(this.initialized=!0,this.startupPlayerStatus=O({
                        remoteSaveStatus:i.status,identityStatus:s.getServerIdentityStatus()
                    }),"missing"!==i.status){
                        e.next=31;
                        break
                    }return this.scheduleUpload(U,"initial_cloud_backup"),e.abrupt("return");
                    case 31:if(o=i.save,u=this.createSnapshot(),l=this.shouldRestoreRemoteDeityEconomy(o,u,r),this.getRemoteApplyReason(o,u,t)){
                        e.next=39;
                        break
                    }return this.applyServerCoin(o,u,l),this.scheduleUpload(U,"cloud_merge_backup"),e.abrupt("return");
                    case 39:this.applySave(o,l),this.scheduleUpload(U,"cloud_restore_backup"),e.next=46;
                    break;
                    case 43:e.prev=43,e.t0=e.catch(8),this.scheduleUpload(F,"cloud_init_retry");
                    case 46:case"end":return e.stop()
                }
            }),e,this,[[8,43]])
        })));

        return e.apply(this,arguments)
    }
    static scheduleUpload(e,t,r) {
        var n=this;
        void 0===e&&(e=U),c.isBusinessActionBlocked()||(this.bootstrap(),this.isCloudSaveAvailable()&&(this.uploadTimer&&this.uploadTimer.cancel(),this.uploadTimer=l((function(){
            n.uploadTimer=null,n.uploadNow()
        }),e/1e3)))
    }
    static uploadImmediately(e,t) {
        this.uploadTimer&&(this.uploadTimer.cancel(),this.uploadTimer=null),this.uploadNow()
    }
    static uploadNow() {
        var e=r(n().mark((function e(){
            var t,r,a;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!c.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(this.bootstrap(),this.isCloudSaveAvailable()){
                        e.next=5;
                        break
                    }return e.abrupt("return",!1);
                    case 5:if(!this.uploading){
                        e.next=8;
                        break
                    }return this.pendingUpload=!0,e.abrupt("return",!1);
                    case 8:return this.uploading=!0,e.prev=9,e.next=12,this.init();
                    case 12:if(!c.isBusinessActionBlocked()){
                        e.next=14;
                        break
                    }return e.abrupt("return",!1);
                    case 14:if(this.initialized){
                        e.next=16;
                        break
                    }return e.abrupt("return",!1);
                    case 16:return t=this.createSnapshot(),e.next=19,this.getOpenId();
                    case 19:if(r=e.sent,!c.isBusinessActionBlocked()){
                        e.next=22;
                        break
                    }return e.abrupt("return",!1);
                    case 22:if(r){
                        e.next=24;
                        break
                    }return e.abrupt("return",!1);
                    case 24:return e.next=26,this.request("/save/upload",{
                        platform:this.getPlatformName(),openid:r,appId:this.getRuntimeAppId(),save:t
                    });
                    case 26:return a=e.sent,e.abrupt("return",!0===(null==a?void 0:a.success));
                    case 30:return e.prev=30,e.t0=e.catch(9),e.abrupt("return",!1);
                    case 33:return e.prev=33,this.uploading=!1,this.pendingUpload&&(this.pendingUpload=!1,this.scheduleUpload(U)),e.finish(33);
                    case 37:case"end":return e.stop()
                }
            }),e,this,[[9,30,33,37]])
        })));

        return e.apply(this,arguments)
    }
    static createSnapshot() {
        var e={
            currentTrialOrder:_.getCurrentTrialOrder(),currentCycle:_.getCurrentCycle(),titleLevel:w.getCurrentLevel(),coin:g.getCurrent(),coin2:T.getCurrent(),shopItems:E.getEquipped()
        };
        return f()&&(e.deityLevels=A.getSavedLevels()),y()&&(e.weaponInventory=x.getCloudSave(),e.weaponFragments=R.getCloudSave()),m()&&(e.avatarSystem=P.getCloudSave()),e
    }
    static applySave(e,r) {
        _.setCurrentProgress(e.currentTrialOrder,e.currentCycle),C.recordTrialReached(e.currentCycle>1?81:e.currentTrialOrder),w.setCurrentLevel(e.titleLevel),E.setEquipped(e.shopItems),g.setCurrent(e.coin,!1),r&&this.restoreRemoteDeityEconomy(e),this.mergeRemoteWeaponState(e),this.mergeRemoteAvatarState(e),u.emit(Q,t({

        },e,{
            coin2:T.getCurrent(),deityLevels:f()?A.getSavedLevels():e.deityLevels,weaponInventory:y()?x.getCloudSave():e.weaponInventory,weaponFragments:y()?R.getCloudSave():e.weaponFragments,avatarSystem:m()?P.getCloudSave():e.avatarSystem
        }))
    }
    static applyServerCoin(e,r,n) {
        this.mergeRemoteWeaponState(e),this.mergeRemoteAvatarState(e),g.setCurrent(e.coin,!1),n&&this.restoreRemoteDeityEconomy(e),u.emit(Q,t({

        },r,{
            coin:e.coin,coin2:T.getCurrent(),deityLevels:f()?A.getSavedLevels():r.deityLevels,weaponInventory:y()?x.getCloudSave():r.weaponInventory,weaponFragments:y()?R.getCloudSave():r.weaponFragments,avatarSystem:m()?P.getCloudSave():r.avatarSystem,updatedAt:e.updatedAt
        }))
    }
    static restoreRemoteDeityEconomy(e) {
        var t;
        void 0!==e.coin2&&(T.setCurrent(e.coin2,!1),f()&&A.setLevels(null!=(t=e.deityLevels)?t:{

        },!1))
    }
    static shouldRestoreRemoteDeityEconomy(e,t,r) {
        var n,a,i,o;
        if(void 0===e.coin2)return!1;
        if(!f())return!r&&e.coin2>=(null!=(o=t.coin2)?o:0);
        var u=A.getLevelScore(null!=(n=e.deityLevels)?n:{

        }),s=A.getLevelScore(null!=(a=t.deityLevels)?a:{

        });
        return u!==s?u>s:!r||e.coin2>(null!=(i=t.coin2)?i:0)
    }
    static mergeRemoteWeaponState(e) {
        if(y())try{
            x.mergeCloudSave(e.weaponInventory,!1),R.mergeCloudSave(e.weaponFragments,!1)
        }catch(e){
            console.warn("[CloudSaveService] Ignored invalid weapon cloud save.",e)
        }
    }
    static mergeRemoteAvatarState(e) {
        if(m())try{
            P.mergeCloudSave(e.avatarSystem,!1)
        }catch(e){
            console.warn("[CloudSaveService] Ignored invalid avatar cloud save.",e)
        }
    }
    static getRemoteApplyReason(e,t,r) {
        var n;
        if(!r)return"no_local_core_data";
        var a=te(e),i=te(t);
        return a>i?"remote_progress_ahead":a===i&&e.titleLevel>t.titleLevel?"remote_title_ahead":a===i&&e.titleLevel===t.titleLevel&&e.coin>t.coin?"remote_coin_ahead":this.isInitialLocalSnapshot(t)&&(null!=(n=e.updatedAt)?n:0)>0?"initial_local_snapshot":null
    }
    static isInitialLocalSnapshot(e) {
        var t,r;
        return!(1!==te(e)||0!==e.titleLevel||e.coin!==S||0!==(null!=(t=e.coin2)?t:0)||function(e){
            return e.shopItems.active.length>0||e.shopItems.passive.length>0
        }(e)||f()&&0!==A.getLevelScore(null!=(r=e.deityLevels)?r:{

        }))
    }
    static loadRemoteSave(_a0) {
        var e=r(n().mark((function e(t){
            var r,a;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return e.prev=0,e.next=3,this.request("/save/load",{
                        platform:this.getPlatformName(),openid:t,appId:this.getRuntimeAppId()
                    });
                    case 3:if(!0===(null==(r=e.sent)?void 0:r.success)){
                        e.next=6;
                        break
                    }return e.abrupt("return",{
                        status:"unavailable"
                    });
                    case 6:if(!0===r.exists){
                        e.next=8;
                        break
                    }return e.abrupt("return",{
                        status:"missing"
                    });
                    case 8:return n=r.save,i=void 0,o=void 0,u=void 0,s=void 0,a=$(n)?{
                        currentTrialOrder:X(n.currentTrialOrder,1,81),currentCycle:X(n.currentCycle,1,j),titleLevel:X(n.titleLevel,0,7),coin:X(n.coin,0,j),coin2:void 0===n.coin2?void 0:X(n.coin2,0,j),shopItems:(i=n.shopItems,o=i,u=Array.isArray(null==o?void 0:o.active)?o.active:[],s=Array.isArray(null==o?void 0:o.passive)?o.passive:[],{
                            active:u.filter((function(e){
                                return"string"==typeof e&&!!e.trim()
                            })).map((function(e){
                                return e.trim()
                            })).slice(0,2),passive:s.filter((function(e){
                                return"string"==typeof e&&!!e.trim()
                            })).map((function(e){
                                return e.trim()
                            })).slice(0,6)
                        }),deityLevels:ee(n.deityLevels),weaponInventory:n.weaponInventory,weaponFragments:n.weaponFragments,avatarSystem:n.avatarSystem,updatedAt:Math.max(0,Math.floor(Number(n.updatedAt)||0))
                    }:null,e.abrupt("return",a?{
                        status:"loaded",save:a
                    }:{
                        status:"unavailable"
                    });
                    case 12:return e.prev=12,e.t0=e.catch(0),e.abrupt("return",{
                        status:"unavailable"
                    });
                    case 15:case"end":return e.stop()
                }var n,i,o,u,s
            }),e,this,[[0,12]])
        })));

        return e.apply(this,arguments)
    }
    static getOpenId() {
        return c.isBusinessActionBlocked()?Promise.resolve(null):s.getOpenId()
    }
    static getDisplayId() {
        return c.isBusinessActionBlocked()?Promise.resolve(null):s.getDisplayId()
    }
    static request(_a0,_a1) {
        var e=r(n().mark((function e(t,r){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!c.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:return e.abrupt("return",s.post(t,r));
                    case 3:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    static hasLocalCoreData() {
        return[W,G,V,M,H,z,q,Y,J,K].some((function(e){
            return!!I.getItem(e)
        }))
    }
    static hasCompleteLocalDeityEconomyData() {
        return[z,q].every((function(e){
            return null!==I.getItem(e)
        }))
    }
    static isCloudSaveAvailable() {
        var e=s.getPlatformName();
        return"douyin"===e||"wechat"===e||"kuaishou"===e||"jingdong"===e||"taptap"===e
    }
    static getPlatformName() {
        return s.getPlatformName()
    }
    static getRuntimeAppId() {
        return s.getRuntimeAppId()
    }
}

const e = CloudSaveService;

CloudSaveService.bootstrapped=!1,CloudSaveService.initialized=!1,CloudSaveService.initPromise=null,CloudSaveService.uploadTimer=null,CloudSaveService.uploading=!1,CloudSaveService.pendingUpload=!1,CloudSaveService.startupPlayerStatus="unknown"
