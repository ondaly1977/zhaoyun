// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameAnalytics.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { AnalyticsSDK } from './AnalyticsSDK';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { CoinService } from './CoinService';
import { DailyRunService } from './DailyRunService';
import { PlayerRecordService } from './PlayerRecordService';
import { ShopItemService } from './ShopItemService';
import { StaminaService } from './StaminaService';

const e = extendsHelper;
const r = cclegacy;
const a = AnalyticsSDK;
const n = DirectPlayActivationService;
const i = ANALYTICS_EVENTS;
const o = ANALYTICS_PARAMS;
const s = CoinService;
const l = DailyRunService;
const u = PlayerRecordService;
const c = ShopItemService;
const E = StaminaService;

var I = i;
var _ = o;
var T = "item:";

export class GameAnalytics {
    [key: string]: any;
    static [key: string]: any;
    static trackLevelStart(t) {
        var r=this;
        this.safely("trackLevelStart",(function(){
            var a;
            r.track(I.BATTLE_START,e({

            },r.createPlayerContextParams(),r.createLevelContextParams(t),((a={

            })[_.STAGE]="start",a))),r.trackProgressSnapshot("battle_start",t)
        }))
    }
    static trackBattleWave(t) {
        var r=this;
        this.safely("trackBattleWave",(function(){
            var a;
            r.track(I.BATTLE_WAVE,e({

            },r.createLevelContextParams(t),((a={

            })[_.WAVE_INDEX]=r.toInt(t.waveIndex),a[_.WAVE_TOTAL]=r.toInt(t.waveTotal),a[_.WAVE_GROUP_ID]=t.waveGroupId,a[_.IS_FINAL_WAVE]=!0===t.isFinalWave,a[_.SHOW_TIP]=!0===t.showTip,a)))
        }))
    }
    static trackLevelExit(t) {
        var r=this;
        this.safely("trackLevelExit",(function(){
            var a,n;
            r.track(I.LEVEL_EXIT,e({

            },r.createPlayerContextParams(),r.createLevelContextParams(t),r.createSnapshotParams(null!=(a=t.snapshot)?a:null),((n={

            })[_.REASON]=t.reason,n)))
        }))
    }
    static trackLevelResult(t) {
        var r=this;
        this.safely("trackLevelResult",(function(){
            var a,n,i,o,s=null!=(a=t.snapshot)?a:null;
            r.track(I.BATTLE_RESULT,e({

            },r.createPlayerContextParams(),r.createLevelContextParams(t),r.createSnapshotParams(s),r.createBattleStatisticsParams(null!=(n=null==s?void 0:s.statistics)?n:null),((i={

            })[_.RESULT]=t.result,i))),r.track(I.LEVEL_PROGRESS,e({

            },r.createPlayerContextParams(),r.createLevelContextParams(t),r.createProgressParams(s),((o={

            })[_.RESULT]=t.result,o))),r.trackProgressSnapshot("battle_result",t)
        }))
    }
    static trackBattleItemTriggered(t) {
        var r=this;
        this.safely("trackBattleItemTriggered",(function(){
            var a,n,i,o;
            r.track(I.BATTLE_ITEM_TRIGGER,e({

            },r.createLevelContextParams(t),r.createSnapshotParams(null!=(a=t.snapshot)?a:null),((o={

            })[_.ITEM_ID]=t.itemId,o[_.ITEM_EFFECT]=t.effect,o[_.ITEM_LABEL]=t.label,o[_.ITEM_TARGET_SIDE]=null==(n=t.target)?void 0:n.side,o[_.ITEM_TARGET_ID]=null==(i=t.target)?void 0:i.configId,o[_.ITEM_RICE_REWARD]=r.toOptionalInt(t.riceReward),o)))
        }))
    }
    static trackBattleItemSummary(t) {
        var r=this;
        this.safely("trackBattleItemSummary",(function(){
            var a,n,i,o=r.createBattleItemSummaryParams(null!=(a=null==(n=t.snapshot)?void 0:n.statistics)?a:null);
            r.track(I.BATTLE_ITEM_SUMMARY,e({

            },r.createLevelContextParams(t),r.createSnapshotParams(null!=(i=t.snapshot)?i:null),o))
        }))
    }
    static trackShopOpen(t) {
        var r=this;
        void 0===t&&(t={

        }),this.safely("trackShopOpen",(function(){
            var a,n;
            r.track(I.SHOP_OPEN,e({

            },r.createPlayerContextParams(),r.createShopRoundParams(t),((a={

            })[_.SOURCE]=t.source,a))),null==(n=t.offers)||n.forEach((function(a,n){
                return r.trackShopOfferImpression(e({

                },t,{
                    offer:a,index:n
                }))
            })),r.trackProgressSnapshot("shop_open",{
                source:t.source
            })
        }))
    }
    static trackShopOfferImpression(t) {
        var r=this;
        this.safely("trackShopOfferImpression",(function(){
            var a;
            r.track(I.SHOP_OFFER_IMPRESSION,e({

            },r.createPlayerContextParams(),r.createShopRoundParams(t),r.createShopOfferParams(t.offer,t.index),((a={

            })[_.SOURCE]=t.source,a)))
        }))
    }
    static trackShopItemClick(t) {
        var r=this;
        this.safely("trackShopItemClick",(function(){
            var a;
            r.track(I.SHOP_ITEM_CLICK,e({

            },r.createPlayerContextParams(),r.createShopRoundParams(t),r.createShopOfferParams(t.offer,t.index),((a={

            })[_.SOURCE]=t.source,a)))
        }))
    }
    static trackShopPurchaseResult(t) {
        var r=this;
        this.safely("trackShopPurchaseResult",(function(){
            var a;
            r.track(I.SHOP_PURCHASE_RESULT,e({

            },r.createPlayerContextParams(),r.createShopRoundParams(t),r.createShopOfferParams(t.offer,t.index),((a={

            })[_.SUCCESS]=t.success,a[_.REASON]=t.reason,a[_.BALANCE_AFTER]=r.readNumber((function(){
                return s.getCurrent()
            })),a[_.SOURCE]=t.source,a)))
        }))
    }
    static trackShopItemRemove(t,r) {
        var a=this;
        void 0===r&&(r="shop"),this.safely("trackShopItemRemove",(function(){
            var n;
            a.track(I.SHOP_ITEM_REMOVE,e({

            },a.createPlayerContextParams(),((n={

            })[_.ITEM_ID]=t,n[_.SOURCE]=r,n)))
        }))
    }
    static trackShopClose(t) {
        var r=this;
        void 0===t&&(t={

        }),this.safely("trackShopClose",(function(){
            var a;
            r.track(I.SHOP_CLOSE,e({

            },r.createPlayerContextParams(),r.createShopRoundParams(t),((a={

            })[_.SOURCE]=t.source,a)))
        }))
    }
    static trackResultDoubleReward(t) {
        var r=this;
        this.safely("trackResultDoubleReward",(function(){
            r.track(I.RESULT_DOUBLE_REWARD,e({

            },r.createPlayerContextParams(),r.createResultRewardParams(t)))
        }))
    }
    static trackResultRewardClaim(t) {
        var r=this;
        this.safely("trackResultRewardClaim",(function(){
            var a;
            r.track(I.RESULT_REWARD_CLAIM,e({

            },r.createPlayerContextParams(),r.createResultRewardParams(t),((a={

            })[_.BALANCE_AFTER]=r.readNumber((function(){
                return s.getCurrent()
            })),a)))
        }))
    }
    static trackProgressSnapshot(t,r) {
        var a=this;
        void 0===r&&(r={

        }),this.safely("trackProgressSnapshot",(function(){
            var n;
            a.track(I.PLAYER_PROGRESS_SNAPSHOT,e({

            },a.createPlayerContextParams(),a.createLevelContextParams(r),((n={

            })[_.SOURCE]=t,n)))
        }))
    }
    static createLevelContextParams(t) {
        var e,r,a,n,i,o,s,l,u,c,E,I,T=null!=(e=t.snapshot)?e:null,S=null!=(r=t.runConfig)?r:null,R=null!=(a=null!=(n=t.map)?n:null==T?void 0:T.map)?a:null,h=null==S?void 0:S.loadoutSnapshot,d=null==S?void 0:S.dynamicAssist;
        return(I={

        })[_.SOURCE]=t.source,I[_.CHAPTER_ID]=null!=(i=null==T?void 0:T.chapterId)?i:null==S?void 0:S.chapterId,I[_.TRIAL_ID]=null!=(o=null==T?void 0:T.trialId)?o:null==S?void 0:S.trialId,I[_.TRIAL_ORDER]=this.toOptionalInt(null!=(s=null==T?void 0:T.trialOrder)?s:null==S?void 0:S.trialOrder),I[_.TRIAL_TITLE]=t.levelName,I[_.LEVEL_NAME]=t.levelName,I[_.DIFFICULTY]=this.toOptionalInt(null!=(l=null==T?void 0:T.difficulty)?l:null==S?void 0:S.difficulty),I[_.CURRENT_CYCLE]=this.toOptionalInt(null==S?void 0:S.currentCycle),I[_.IS_TEST_RUN]=!0===(null==T?void 0:T.isTestRun)||!0===(null==S?void 0:S.isTestRun),I[_.MAP_ID]=null!=(u=null==R?void 0:R.id)?u:null==S?void 0:S.mapId,I[_.SEED]=this.toOptionalInt(null==S?void 0:S.seed),I[_.START_TOTAL_WAVE]=this.toOptionalInt(null!=(c=null==T?void 0:T.startTotalWave)?c:null==S?void 0:S.startTotalWave),I[_.TOTAL_WAVES]=this.toOptionalInt(null!=(E=null==T?void 0:T.totalWaves)?E:null==S?void 0:S.totalWaves),I[_.ACTIVE_ITEM_COUNT]=null==h?void 0:h.equippedActiveItems.length,I[_.PASSIVE_ITEM_COUNT]=null==h?void 0:h.equippedPassiveItems.length,I[_.EQUIPPED_ACTIVE_ITEMS]=this.joinList(null==h?void 0:h.equippedActiveItems),I[_.EQUIPPED_PASSIVE_ITEMS]=this.joinList(null==h?void 0:h.equippedPassiveItems),I[_.ASSIST_LEVEL]=this.toOptionalInt(null==d?void 0:d.assistLevel),I[_.ASSIST_REASON]=null==d?void 0:d.assistReason,I[_.TRIAL_FAIL_COUNT]=this.toOptionalInt(null==d?void 0:d.trialFailCount),I[_.TRIAL_AD_COUNT]=this.toOptionalInt(null==d?void 0:d.trialAdCount),I[_.LAST_FAIL_PROGRESS_PERCENT]=this.toOptionalNumber(null==d?void 0:d.lastProgressPercent),I[_.BEST_FAIL_PROGRESS_PERCENT]=this.toOptionalNumber(null==d?void 0:d.bestProgressPercent),I[_.ASSIST_CARRIED_ACROSS_DAYS]=null==d?void 0:d.carriedAcrossDays,I[_.SHOVEL_WEIGHT_MULTIPLIER]=this.toOptionalNumber(null==d?void 0:d.shovelWeightMultiplier),I[_.HERO_WEIGHT_MULTIPLIER]=this.toOptionalNumber(null==d?void 0:d.heroWeightMultiplier),I[_.HERO_PAIR_WEIGHT_MULTIPLIER]=this.toOptionalNumber(null==d?void 0:d.heroPairWeightMultiplier),I[_.HP_ASSIST_MULTIPLIER]=this.toOptionalNumber(null==d?void 0:d.hpMultiplier),I
    }
    static createSnapshotParams(t) {
        var e,r;
        return t?((r={

        })[_.RESULT]=t.result,r[_.WAVE_INDEX]=this.toInt(t.waveIndex),r[_.WAVE_TOTAL]=this.toInt(t.waveTotal),r[_.START_TOTAL_WAVE]=this.toInt(t.startTotalWave),r[_.CURRENT_TOTAL_WAVE]=this.toInt(t.currentTotalWave),r[_.TOTAL_WAVES]=this.toInt(t.totalWaves),r[_.CLEARED_THIS_RUN]=this.toInt(t.clearedThisRun),r[_.PROGRESS_PERCENT]=this.toPercent(t.clearedThisRun,t.totalWaves),r[_.REWARD_GOLD]=this.toInt(t.rewardGold),r[_.PLAYER_CORE_HP]=this.toInt(t.playerCore.hp),r[_.PLAYER_CORE_MAX_HP]=this.toInt(t.playerCore.maxHp),r[_.ENEMY_CORE_HP]=this.toInt(t.enemyCore.hp),r[_.ENEMY_CORE_MAX_HP]=this.toInt(t.enemyCore.maxHp),r[_.ELAPSED_SECONDS]=this.toOptionalNumber(null==(e=t.statistics)?void 0:e.elapsedSeconds),r):{

        }
    }
    static createProgressParams(t) {
        var r;
        return e({

        },this.createSnapshotParams(t),((r={

        })[_.HIGHEST_TRIAL_ORDER]=this.readNumber((function(){
            return u.getHighestTrialOrder()
        })),r[_.HIGHEST_CLEARED_TRIAL_ORDER]=this.readNumber((function(){
            return u.getHighestClearedTrialOrder()
        })),r[_.CURRENT_TRIAL_ORDER]=this.readNumber((function(){
            return l.getCurrentTrialOrder()
        })),r[_.CURRENT_CYCLE]=this.readNumber((function(){
            return l.getCurrentCycle()
        })),r))
    }
    static createBattleStatisticsParams(t) {
        var e,r,a=this;
        if(!t)return{

        };
        var n=this.getTopDamageSource(t.damageSources);
        return(r={

        })[_.ELAPSED_SECONDS]=this.toNumber(t.elapsedSeconds),r[_.INITIAL_RICE]=this.toInt(t.initialRice),r[_.FINAL_RICE]=this.toInt(t.finalRice),r[_.HAND_DRAW_COUNT]=this.toInt(t.handDrawCount),r[_.HAND_DRAW_RICE_SPENT]=this.toInt(t.handDrawRiceSpent),r[_.MONSTERS_SPAWNED]=this.toInt(t.monstersSpawned),r[_.MONSTERS_KILLED]=this.toInt(t.monstersKilled),r[_.MONSTERS_LEAKED]=this.toInt(t.monstersLeaked),r[_.TOTAL_MONSTER_HP]=this.toInt(t.totalMonsterHp),r[_.TOTAL_DAMAGE]=this.toInt(t.totalDamageToMonsters),r[_.PLAYER_CORE_DAMAGE]=this.toInt(t.playerCoreDamageTaken),r[_.DAMAGE_BASIC_HAND]=this.toInt(t.damageByCategory.basic_hand),r[_.DAMAGE_HERO]=this.toInt(t.damageByCategory.hero),r[_.DAMAGE_WEAPON_SKILL]=this.toInt(t.damageByCategory.weapon_skill),r[_.DAMAGE_IMMORTAL]=this.toInt(t.damageByCategory.immortal),r[_.DAMAGE_ITEM]=this.toInt(t.damageByCategory.item),r[_.DAMAGE_SYNERGY]=this.toInt(t.damageByCategory.synergy),r[_.DAMAGE_OTHER]=this.toInt(t.damageByCategory.other),r[_.HERO_DAMAGE_RATIO]=this.toNumber(t.heroDamageRatio),r[_.BASIC_HAND_DAMAGE_RATIO]=this.toNumber(t.basicHandDamageRatio),r[_.FIRST_HERO_SECONDS]=t.firstHeroSeconds,r[_.FIRST_HERO_WAVE_INDEX]=t.firstHeroWaveIndex,r[_.HERO_COUNT]=t.heroes.length,r[_.ACTIVE_HERO_COUNT]=t.heroes.filter((function(t){
            return t.active
        })).length,r[_.MAX_HERO_LEVEL]=t.heroes.reduce((function(t,e){
            return Math.max(t,a.toInt(e.level))
        }),0),r[_.TOP_DAMAGE_SOURCE]=null!=(e=null==n?void 0:n.label)?e:null==n?void 0:n.key,r[_.TOP_DAMAGE_SOURCE_CATEGORY]=null==n?void 0:n.category,r[_.TOP_DAMAGE_SOURCE_DAMAGE]=null==n?void 0:n.damage,r[_.TOP_DAMAGE_SOURCE_KILLS]=null==n?void 0:n.kills,r[_.WEAPON_SKILL_CAST_COUNT]=t.weaponSkillCasts.reduce((function(t,e){
            return t+a.toInt(e.casts)
        }),0),r[_.FACTION_SYNERGY_CAST_COUNT]=t.factionSynergyCasts.reduce((function(t,e){
            return t+a.toInt(e.casts)
        }),0),r
    }
    static createBattleItemSummaryParams(t) {
        var e,r,a,n=this,i=null!=(e=null==t?void 0:t.damageSources.filter((function(t){
            return"item"===t.category||t.key.startsWith(T)
        })))?e:[],o=this.getTopDamageSource(i),s=this.readEquippedItems();
        return(a={

        })[_.ITEM_TRIGGER_COUNT]=i.reduce((function(t,e){
            return t+n.toInt(e.hits)
        }),0),a[_.ITEM_DAMAGE]=i.reduce((function(t,e){
            return t+n.toInt(e.damage)
        }),0),a[_.ITEM_HITS]=i.reduce((function(t,e){
            return t+n.toInt(e.hits)
        }),0),a[_.ITEM_KILLS]=i.reduce((function(t,e){
            return t+n.toInt(e.kills)
        }),0),a[_.TOP_ITEM_ID]=this.normalizeItemSourceKey(null!=(r=null==o?void 0:o.key)?r:null==o?void 0:o.label),a[_.TOP_ITEM_DAMAGE]=null==o?void 0:o.damage,a[_.TOP_ITEM_KILLS]=null==o?void 0:o.kills,a[_.ACTIVE_ITEM_COUNT]=s.active.length,a[_.PASSIVE_ITEM_COUNT]=s.passive.length,a[_.EQUIPPED_ACTIVE_ITEMS]=this.joinList(s.active),a[_.EQUIPPED_PASSIVE_ITEMS]=this.joinList(s.passive),a
    }
    static createShopRoundParams(t) {
        var e,r,a=null!=(e=t.offers)?e:[];
        return(r={

        })[_.SHOP_ENTRY]=t.source,r[_.OFFER_COUNT]=a.length,r[_.OFFER_AD_COUNT]=a.filter((function(t){
            return"rewarded_ad"===t.payType
        })).length,r[_.HAS_EXISTING_ROUND]=t.hasExistingRound,r[_.ROUND_PURCHASED]=t.purchasedInRound,r[_.PURCHASED]=t.purchasedInRound,r
    }
    static createShopOfferParams(t,e) {
        var r;
        return(r={

        })[_.OFFER_INDEX]=this.toOptionalInt(e),r[_.ITEM_ID]=t.itemId,r[_.ITEM_KIND]=t.kind,r[_.PAY_TYPE]=t.payType,r[_.PRICE]=this.toInt(t.price),r
    }
    static createResultRewardParams(t) {
        var e,r,a,n,i,o,s,l,u,c;
        return(c={

        })[_.RESULT]=t.state,c[_.REWARD_AMOUNT]=this.toInt(t.rewardAmount),c[_.DOUBLED_REWARD]=!0===t.doubledReward,c[_.STAGE]=t.stage,c[_.SUCCESS]=t.success,c[_.REASON]=t.reason,c[_.CHAPTER_ID]=null==(e=t.progressContext)?void 0:e.chapterId,c[_.TRIAL_ID]=null==(r=t.progressContext)?void 0:r.trialId,c[_.TRIAL_ORDER]=this.toOptionalInt(null==(a=t.progressContext)?void 0:a.trialOrder),c[_.DIFFICULTY]=this.toOptionalInt(null==(n=t.progressContext)?void 0:n.difficulty),c[_.IS_TEST_RUN]=null==(i=t.progressContext)?void 0:i.isTestRun,c[_.CLEARED_THIS_RUN]=this.toOptionalInt(null==(o=t.progressContext)?void 0:o.clearedThisRun),c[_.TOTAL_WAVES]=this.toOptionalInt(null==(s=t.progressContext)?void 0:s.totalWaves),c[_.PROGRESS_PERCENT]=this.toPercent(null==(l=t.progressContext)?void 0:l.clearedThisRun,null==(u=t.progressContext)?void 0:u.totalWaves),c
    }
    static createPlayerContextParams() {
        var t,e=this.readEquippedItems();
        return(t={

        })[_.COIN_BALANCE]=this.readNumber((function(){
            return s.getCurrent()
        })),t[_.STAMINA]=this.readNumber((function(){
            return E.getCurrent()
        })),t[_.MAX_STAMINA]=E.maxStamina,t[_.HIGHEST_TRIAL_ORDER]=this.readNumber((function(){
            return u.getHighestTrialOrder()
        })),t[_.HIGHEST_CLEARED_TRIAL_ORDER]=this.readNumber((function(){
            return u.getHighestClearedTrialOrder()
        })),t[_.TOTAL_TRIAL_CLEARS]=this.readNumber((function(){
            return u.getTotalTrialClears()
        })),t[_.CURRENT_TRIAL_ORDER]=this.readNumber((function(){
            return l.getCurrentTrialOrder()
        })),t[_.CURRENT_CYCLE]=this.readNumber((function(){
            return l.getCurrentCycle()
        })),t[_.DAILY_RUN_COUNT]=this.readNumber((function(){
            return l.getRunCount()
        })),t[_.ACTIVE_ITEM_COUNT]=e.active.length,t[_.PASSIVE_ITEM_COUNT]=e.passive.length,t[_.EQUIPPED_ACTIVE_ITEMS]=this.joinList(e.active),t[_.EQUIPPED_PASSIVE_ITEMS]=this.joinList(e.passive),t
    }
    static track(t,e) {
        try{
            a.track(t,e)
        }catch(e){
            console.warn("[GameAnalytics] track failed: "+t,e)
        }
    }
    static safely(t,e) {
        try{
            if(n.isBusinessActionBlocked())return;
            e()
        }catch(e){
            console.warn("[GameAnalytics] "+t+" failed",e)
        }
    }
    static readEquippedItems() {
        try{
            return c.getEquipped()
        }catch(t){
            return{
                active:[],passive:[]
            }
        }
    }
    static readNumber(t) {
        try{
            var e=t();
            return Number.isFinite(e)?e:void 0
        }catch(t){
            return
        }
    }
    static getTopDamageSource(t) {
        return t.reduce((function(t,e){
            return!t||e.damage>t.damage?e:t
        }),null)
    }
    static normalizeItemSourceKey(t) {
        if(t)return t.startsWith(T)?t.slice(T.length):t
    }
    static joinList(t) {
        if(t&&0!==t.length){
            var e=t.join(",");
            return e.length>180?e.slice(0,180):e
        }
    }
    static toInt(t) {
        var e=Math.floor(Number(t)||0);
        return Number.isFinite(e)?e:0
    }
    static toOptionalInt(t) {
        if(null!=t&&""!==t){
            var e=Math.floor(Number(t));
            return Number.isFinite(e)?e:void 0
        }
    }
    static toNumber(t) {
        var e=Number(t);
        return Number.isFinite(e)?Math.round(100*e)/100:0
    }
    static toOptionalNumber(t) {
        if(null!=t&&""!==t){
            var e=Number(t);
            return Number.isFinite(e)?Math.round(100*e)/100:void 0
        }
    }
    static toPercent(t,e) {
        var r=Number(t),a=Number(e);
        if(Number.isFinite(r)&&Number.isFinite(a)&&!(a<=0))return Math.round(Math.max(0,r)/a*1e4)/100
    }
}

const t = GameAnalytics;
