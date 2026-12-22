// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WeaponFragmentService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { normalizeBattleWeaponId, getBattleWeaponDefinition } from './BattleWeaponCatalog';
import { getBattleWeaponFragmentRequirement, getBattleWeaponFirstRewardTrialOrder, getBattleWeaponCompletionTrialOrder, getTrialBattleWeaponFragmentRewards, getRandomTrialBattleWeaponFragmentRewards, getHuaguoshanDefenseBattleWeaponFragmentRewards } from './BattleWeaponUnlockPlan';
import { isWeaponFragmentSystemEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { CoinService } from './CoinService';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';
import { WeaponInventoryService } from './WeaponInventoryService';

const r = extendsHelper;
const a = createForOfIteratorHelperLoose;
const n = cclegacy;
const t = normalizeBattleWeaponId;
const o = getBattleWeaponDefinition;
const i = getBattleWeaponFragmentRequirement;
const d = getBattleWeaponFirstRewardTrialOrder;
const l = getBattleWeaponCompletionTrialOrder;
const s = getTrialBattleWeaponFragmentRewards;
const u = getRandomTrialBattleWeaponFragmentRewards;
const f = getHuaguoshanDefenseBattleWeaponFragmentRewards;
const c = isWeaponFragmentSystemEnabled;
const v = GlobalEventBus;
const g = CoinService;
const m = PlayerRecordService;
const p = PlayerSaveService;
const h = WeaponInventoryService;

var w = "cdyyg_weapon_fragments_v1";
var S = 20;
var y = "weapon-fragments:changed";

function W(e){var r=e,a={};if(null!=r&&r.fragmentsByWeaponId&&"object"==typeof r.fragmentsByWeaponId)for(var n=0,i=Object.entries(r.fragmentsByWeaponId);n<i.length;n++){var d=i[n],l=d[0],s=d[1],u=t(l);u&&o(u)&&(a[u]=Math.max(0,Math.floor(Number(s)||0)))}var f=Array.isArray(null==r?void 0:r.claimedTrialOrders)?Array.from(new Set(r.claimedTrialOrders.map((function(e){return Math.max(1,Math.floor(Number(e)||0))})).filter((function(e){return e>0})))).sort((function(e,r){return e-r})):[];return{version:Math.max(0,Math.floor(Number(null==r?void 0:r.version)||0)),fragmentsByWeaponId:a,claimedTrialOrders:f}}
function M(e,r){var a=r.filter((function(e){return e.unlocked}));return{trialOrder:e,rewards:r,unlockedWeapons:a,totalFragmentsAdded:r.reduce((function(e,r){return e+r.fragmentsAdded}),0),totalCoinReward:r.reduce((function(e,r){return e+r.coinReward}),0)}}

export const WEAPON_UNLOCK_COIN_REWARD = 20;

export const WEAPON_FRAGMENTS_CHANGED_EVENT = "weapon-fragments:changed";

export class WeaponFragmentService {
    [key: string]: any;
    static [key: string]: any;
    static getCloudSave() {
        if(!c())return{
            fragmentsByWeaponId:{

            },claimedTrialOrders:[]
        };
        var e=this.readSave();
        return{
            fragmentsByWeaponId:r({

            },e.fragmentsByWeaponId),claimedTrialOrders:[].concat(e.claimedTrialOrders)
        }
    }
    static mergeCloudSave(e,r) {
        if(void 0===r&&(r=!0),!c()||!e)return this.getCloudSave();
        for(var n=W(e),t=this.readSave(),o=!1,d=0,l=Object.entries(n.fragmentsByWeaponId); d<l.length;
        d++){
            var s,u=l[d],f=u[0],v=u[1];
            v>Math.max(0,Math.floor(null!=(s=t.fragmentsByWeaponId[f])?s:0))&&(t.fragmentsByWeaponId[f]=v,o=!0)
        }for(var g,m=new Set(t.claimedTrialOrders),p=a(n.claimedTrialOrders); !(g=p()).done;
        ){
            var w=g.value;
            m.has(w)||(m.add(w),o=!0)
        }o&&(t.claimedTrialOrders=[].concat(m).sort((function(e,r){
            return e-r
        })),t.version=Math.max(2,t.version,n.version),this.writeSave(t,r));
        for(var S=0,y=Object.entries(t.fragmentsByWeaponId); S<y.length;
        S++){
            var M=y[S],R=M[0],I=M[1],T=i(R);
            T>0&&I>=T&&h.grantWeapon(R)
        }return this.getCloudSave()
    }
    static getProgress(e) {
        return this.getProgressMany([e])[0]
    }
    static getProgressMany(e) {
        var r=this,a=e.map((function(e){
            return t(e)
        }));
        if(!c())return a.map((function(e){
            return r.createUnavailableProgress(e)
        }));
        var n=this.readSave(),o=h.getOwnedWeaponIds();
        return a.map((function(e){
            return r.buildProgress(e,n,o)
        }))
    }
    static createUnavailableProgress(e) {
        return{
            weaponId:e,currentFragments:0,requiredFragments:0,owned:!1,firstRewardTrialOrder:0,completionTrialOrder:0
        }
    }
    static buildProgress(e,r,a) {
        var n,t=i(e),s=o(e),u="gray"===(null==s?void 0:s.quality)||a.has(e),f=Math.max(0,Math.floor(null!=(n=r.fragmentsByWeaponId[e])?n:0));
        return{
            weaponId:e,currentFragments:u&&t>0?Math.max(f,t):Math.min(f,t),requiredFragments:t,owned:u,firstRewardTrialOrder:d(e),completionTrialOrder:l(e)
        }
    }
    static grantTrialClearRewards(e,r) {
        return void 0===r&&(r=Math.random),this.grantTrialAttemptRewards(e,r)
    }
    static grantTrialAttemptRewards(e,r) {
        void 0===r&&(r=Math.random);
        var a=Math.max(1,Math.floor(Number(e)||1));
        if(!c())return M(a,[]);
        var n=this.readSave(),t=this.applyRandomTrialRewardsToSave(n,a,!0,r);
        return t.length>0&&this.writeSave(n),M(a,t)
    }
    static grantBonusRewards(e) {
        var r=Math.max(0,Math.floor(Number(e.trialOrder)||0));
        if(!c())return M(r,[]);
        var a=e.rewards.filter((function(e){
            return e.fragmentsAdded>0
        })).map((function(e){
            return{
                trialOrder:r,weaponId:e.weaponId,fragments:e.fragmentsAdded
            }
        }));
        if(0===a.length)return M(r,[]);
        var n=this.readSave(),t=this.applyRewardConfigsToSave(n,a,!0);
        return t.length>0&&this.writeSave(n),M(r,t)
    }
    static grantWeaponSweepReward(e,r,a) {
        var n=this;
        void 0===a&&(a=Math.random);
        var o=Math.max(1,Math.floor(Number(r)||1)),i=t(e);
        if(!c()||!i||m.getHighestClearedTrialOrder()<o)return M(o,[]);
        if(!s(o).some((function(e){
            return e.weaponId===i
        })))return M(o,[]);
        var d=this.readSave(),l=u(o,a,(function(e){
            return e.weaponId===i&&n.canReceiveRewardConfig(d,e)
        })),f=this.applyRewardConfigsToSave(d,l,!0);
        return f.length>0&&this.writeSave(d),M(o,f)
    }
    static grantHuaguoshanDefenseRewards(e) {
        var r=Math.max(0,Math.floor(Number(e)||0));
        if(!c())return M(0,[]);
        var a=this.readSave(),n=this.applyRewardConfigsToSave(a,f(r,m.getHighestClearedTrialOrder()),!0);
        return n.length>0&&this.writeSave(a),M(0,n)
    }
    static readSave() {
        var e=W(p.readPermanent(w,null));
        return e.version<2&&(this.migratePreviousClears(e),e.version=2,this.writeSave(e)),e
    }
    static writeSave(e,r) {
        void 0===r&&(r=!0),p.writePermanent(w,W(e)),r&&v.emit(y,this.getCloudSave())
    }
    static migratePreviousClears(e) {
        var r=Math.max(0,Math.floor(m.getHighestClearedTrialOrder())),n=this.getHistoricalBlueUnlockMaxTrialOrder(r);
        if(!(n<=0)){
            for(var t=new Set,d=1; d<=n;
            d+=1)for(var l,u=a(s(d)); !(l=u()).done;
            ){
                var f=l.value,c=o(f.weaponId);
                "blue"===(null==c?void 0:c.quality)&&t.add(c.id)
            }for(var v,g=a(t); !(v=g()).done;
            ){
                var p,w=v.value,S=i(w);
                S<=0||(h.grantWeapon(w),e.fragmentsByWeaponId[w]=Math.max(S,Math.max(0,Math.floor(null!=(p=e.fragmentsByWeaponId[w])?p:0))))
            }
        }
    }
    static getHistoricalBlueUnlockMaxTrialOrder(e) {
        return e>=22?27:Math.max(0,Math.min(e,21))
    }
    static applyRandomTrialRewardsToSave(e,r,a,n) {
        var t=this,o=u(r,n,(function(r){
            return t.canReceiveRewardConfig(e,r)
        }));
        return 0===o.length?[]:this.applyRewardConfigsToSave(e,o,a)
    }
    static canReceiveRewardConfig(e,r) {
        var a,n=o(r.weaponId),t=i(r.weaponId);
        return!(!n||t<=0||h.hasWeapon(n.id))&&Math.max(0,Math.floor(null!=(a=e.fragmentsByWeaponId[n.id])?a:0))<t
    }
    static applyRewardConfigsToSave(e,r,n) {
        for(var t,d=[],l=a(r); !(t=l()).done;
        ){
            var s,u,f=t.value,c=o(f.weaponId),v=i(f.weaponId);
            if(c&&!(v<=0)){
                var m=h.hasWeapon(c.id),p=m?Math.max(null!=(s=e.fragmentsByWeaponId[c.id])?s:0,v):Math.max(0,Math.floor(null!=(u=e.fragmentsByWeaponId[c.id])?u:0)),w=Math.min(v,p+f.fragments);
                e.fragmentsByWeaponId[c.id]=w;
                var y=Math.max(0,w-p),W=!1,M=0;
                if(!m&&p<v&&w>=v)(W=h.grantWeapon(c.id).granted)&&n&&(M=S,g.add(M));
                (y>0||W)&&d.push({
                    weaponId:c.id,weaponName:c.name,fragmentsAdded:y,currentFragments:w,requiredFragments:v,unlocked:W,coinReward:M
                })
            }
        }return d
    }
}

const e = WeaponFragmentService;
