// @ts-nocheck
// 逆向生成自 chunks:///_virtual/GameFlowState.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { DailyResetService } from './DailyResetService';
import { DailyRunService } from './DailyRunService';
import { GameLocalStorage } from './GameLocalStorage';
import { PlayerRecordService } from './PlayerRecordService';
import { PlayerSaveService } from './PlayerSaveService';
import { PlatformSDK } from './PlatformSDK';
import { BattleRemoteControlService } from './BattleRemoteControlService';
import { consumeDirectPlayCustomerAcquisitionFirstVisibleLevel, releaseDirectPlayCustomerAcquisitionFirstVisibleLevel, closeDirectPlayCustomerAcquisitionFirstVisibleLevel } from './DirectPlayCustomerAcquisitionFlow';
import { BattleDynamicAssistService } from './BattleDynamicAssistService';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';
import { createEmptyBattleLoadoutSnapshot } from './BattleLoadoutSnapshot';
import { BATTLE_TEST_CHAPTER_ID, HUAGUOSHAN_DEFENSE_CHAPTER_ID, EIGHTY_ONE_TRIAL_MAX_ORDER, EIGHTY_ONE_TRIAL_CHAPTER_ID, BATTLE_TEST_TRIAL_ID, HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER, HUAGUOSHAN_DEFENSE_TRIAL_ID, HUAGUOSHAN_DEFENSE_TOTAL_WAVES, HUAGUOSHAN_DEFENSE_MAP_ID, BATTLE_TEST_TRIAL_ORDER } from './BattleModeConstants';
import { isHuaguoshanDefenseEnabled } from './ReleaseFeatureFlags';
import { HuaguoshanDefenseUnlockService } from './HuaguoshanDefenseUnlockService';
import { isWechatDirectPlayCustomization } from './WechatDirectPlayAcquisitionParameters';

const e = extendsHelper;
const i = cclegacy;
const r = DailyResetService;
const n = DailyRunService;
const a = GameLocalStorage;
const o = PlayerRecordService;
const l = PlayerSaveService;
const s = PlatformSDK;
const u = BattleRemoteControlService;
const c = consumeDirectPlayCustomerAcquisitionFirstVisibleLevel;
const d = releaseDirectPlayCustomerAcquisitionFirstVisibleLevel;
const h = closeDirectPlayCustomerAcquisitionFirstVisibleLevel;
const y = BattleDynamicAssistService;
const f = BattleLoadoutProvider;
const g = createEmptyBattleLoadoutSnapshot;
const v = BATTLE_TEST_CHAPTER_ID;
const C = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const R = EIGHTY_ONE_TRIAL_MAX_ORDER;
const WAVE_SCALE_MAX = 81;
const m = EIGHTY_ONE_TRIAL_CHAPTER_ID;
const P = BATTLE_TEST_TRIAL_ID;
const D = HUAGUOSHAN_DEFENSE_UNLOCK_TRIAL_ORDER;
const p = HUAGUOSHAN_DEFENSE_TRIAL_ID;
const b = HUAGUOSHAN_DEFENSE_TOTAL_WAVES;
const S = HUAGUOSHAN_DEFENSE_MAP_ID;
const T = BATTLE_TEST_TRIAL_ORDER;
const I = isHuaguoshanDefenseEnabled;
const B = HuaguoshanDefenseUnlockService;
const A = isWechatDirectPlayCustomization;

var E = "cdyyg_battle_entry_allowed";
var w = "cdyyg_battle_run_config";
var O = "cdyyg_open_shop_after_battle_result";
var _ = "cdyyg_hero_weapon_action_test";

export class GameFlowState {
    [key: string]: any;
    static [key: string]: any;
    static allowBattleEntry(t,e,i,r,d) {
        void 0===e&&(e=!1),void 0===i&&(i=!1),void 0===r&&(r=!1),this.ensureFreshDay(),this.directPlayBattleProgressRecorded=!1;
        var h=(!0===i||!0===e)&&c();
        this.battleEntryAllowed=!0,this.battleRunConfig=this.attachBattleLoadoutSnapshot(this.createEightyOneTrialRunConfig(t,h&&e,h,r,h?d:void 0)),u.recordBattleStarted({
            trialOrder:this.battleRunConfig.trialOrder,remoteControl:this.battleRunConfig.remoteControl
        }),h||(r||(n.recordBattleStarted(this.battleRunConfig.trialOrder),o.recordTrialReached(this.battleRunConfig.trialOrder),s.reportPartnerRoleLevel(o.getHighestTrialOrder())),l.remove(_),a.setItem(E,"1"),this.writeBattleRunConfig(this.battleRunConfig))
    }
    static allowDirectPlaySandboxBattleEntry(t,e,i) {
        return void 0===t&&(t=1),void 0===e&&(e=!0),this.ensureFreshDay(),!!c()&&(this.directPlayBattleProgressRecorded=!1,this.battleEntryAllowed=!0,this.battleRunConfig=this.createDirectPlaySandboxRunConfig(t,e,i),!0)
    }
    static allowDouyinNewUserStartupBattleEntry() {
        this.allowBattleEntry(1)
    }
    static rollbackDouyinNewUserStartupBattleEntry() {
        this.clearBattleRunConfig(),this.resetRuntimeState()
    }
    static commitDirectPlaySandboxBattleEntry() {
        var t=this.battleRunConfig;
        return!!this.isDirectPlayRunConfig(t)&&(this.ensureFreshDay(),t.directPlaySandbox&&(t.directPlaySandbox=!1),!0)
    }
    static isDirectPlaySandboxBattle() {
        var t;
        return!0===(null==(t=this.battleRunConfig)?void 0:t.directPlaySandbox)
    }
    static isDirectPlayBattle() {
        return this.isDirectPlayRunConfig(this.battleRunConfig)
    }
    static markDirectPlayBattleVisible() {
        var t,e,i=this.battleRunConfig;
        return!(!this.isDirectPlayRunConfig(i)||!0===(null==i?void 0:i.directPlaySandbox)||!0===(null==i?void 0:i.directPlayPreviewOnly)||this.directPlayBattleProgressRecorded)&&(this.directPlayBattleProgressRecorded=!0,n.recordBattleStarted(null!=(t=i.trialOrder)?t:1),o.recordTrialReached(null!=(e=i.trialOrder)?e:1),s.reportPartnerRoleLevel(o.getHighestTrialOrder()),l.remove(_),!0)
    }
    static rollbackDirectPlayBattleEntryBeforeSceneLoad() {
        return!(!this.battleEntryAllowed||!this.isDirectPlayRunConfig(this.battleRunConfig))&&(this.battleEntryAllowed=!1,this.battleRunConfig=null,this.directPlayBattleProgressRecorded=!1,a.removeItem(E),d(),!0)
    }
    static allowHeroWeaponActionTestBattleEntry() {
        this.ensureFreshDay(),this.directPlayBattleProgressRecorded=!1,this.battleEntryAllowed=!0,this.battleRunConfig=this.attachBattleLoadoutSnapshot(this.createTestBattleRunConfig()),s.reportPartnerRoleLevel(o.getHighestTrialOrder()),a.setItem(_,"1"),a.setItem(E,"1"),this.writeBattleRunConfig(this.battleRunConfig)
    }
    static allowHuaguoshanDefenseBattleEntry() {
        return this.ensureFreshDay(),!(!I()||!B.isUnlocked())&&(this.directPlayBattleProgressRecorded=!1,this.battleEntryAllowed=!0,this.battleRunConfig=this.attachBattleLoadoutSnapshot(this.createHuaguoshanDefenseRunConfig()),l.remove(_),a.setItem(E,"1"),this.writeBattleRunConfig(this.battleRunConfig),!0)
    }
    static allowTrialTestBattleEntry(t,e) {
        this.ensureFreshDay(),this.directPlayBattleProgressRecorded=!1,this.battleEntryAllowed=!0,this.battleRunConfig=this.attachBattleLoadoutSnapshot(this.createTrialTestBattleRunConfig(t,e)),l.remove(_),a.setItem(E,"1"),this.writeBattleRunConfig(this.battleRunConfig)
    }
    static isHeroWeaponActionTestMode() {
        return this.getBattleRunConfig().chapterId===v
    }
    static consumeBattleEntryAllowed() {
        if(this.isDirectPlayRunConfig(this.battleRunConfig))return!!this.battleEntryAllowed&&(this.battleEntryAllowed=!1,!0);
        if(this.ensureFreshDay(),!this.isDirectPlayRunConfig(this.battleRunConfig)&&this.discardLegacyPersistedDirectBattleEntry()&&!this.battleEntryAllowed)return!1;
        var t="1"===a.getItem(E);
        return a.removeItem(E),!(!this.battleEntryAllowed&&!t)&&(this.getBattleRunConfig().chapterId!==C||I()?(this.battleEntryAllowed=!1,!0):(this.battleEntryAllowed=!1,this.clearBattleRunConfig(),!1))
    }
    static getBattleRunConfig() {
        if(this.isDirectPlayRunConfig(this.battleRunConfig))return this.battleRunConfig;
        if(this.ensureFreshDay(),this.battleRunConfig)return this.battleRunConfig;
        var t=l.readDaily(w,null);
        return t?this.isDirectPlayRunConfig(t)?(this.discardLegacyPersistedDirectBattleEntry(t),this.battleRunConfig=this.createEightyOneTrialRunConfig(),this.battleRunConfig):(this.battleRunConfig=this.normalizeRunConfig(t),this.writeBattleRunConfig(this.battleRunConfig),this.battleRunConfig):(this.battleRunConfig=this.createEightyOneTrialRunConfig(),this.battleRunConfig)
    }
    static normalizeRunConfig(t) {
        var i,r,a;
        if(t.chapterId===v)return this.createTestBattleRunConfig(t.seed);
        if(t.chapterId===C)return this.createHuaguoshanDefenseRunConfig(t.seed,t.loadoutSnapshot);
        var o,l=this.normalizeTrialOrder(null!=(i=null!=(r=t.trialOrder)?r:t.difficulty)?i:n.getCurrentTrialOrder(R)),s=this.normalizeCycle(null!=(a=t.currentCycle)?a:n.getCurrentCycle()),c=l;
        if(t.chapterId!==m)return e({

        },t,{
            difficulty:c,trialOrder:l,currentCycle:s,trialId:null!=(o=t.trialId)?o:this.getTrialIdByOrder(l),startTotalWave:this.normalizeWaveScale(t.startTotalWave,l),waveCount:Math.max(1,this.normalizeWaveScale(t.waveCount,1)),totalWaves:Math.max(1,this.normalizeWaveScale(t.totalWaves,WAVE_SCALE_MAX)),mapId:t.mapId,dynamicAssist:this.normalizeDynamicAssist(t,l),remoteControl:!0===t.preserveMainlineProgress?void 0:u.normalizeRunSnapshot(t.remoteControl,l),directPlayCustomerAcquisitionNewUser:void 0,directPlayCustomerAcquisition:void 0,directPlaySandbox:void 0,directPlayOpeningHeroUnitIds:void 0,directPlayPreviewOnly:void 0,douyinCustomerAcquisitionNewUser:void 0
        });
        var d=this.getWaveCountForTrial(l);
        return e({

        },t,{
            difficulty:l,trialOrder:l,currentCycle:s,trialId:this.getTrialIdByOrder(l),startTotalWave:1,waveCount:d,totalWaves:d,mapId:this.getMapIdForTrial(l),dynamicAssist:this.normalizeDynamicAssist(t,l),remoteControl:!0===t.preserveMainlineProgress?void 0:u.normalizeRunSnapshot(t.remoteControl,l),directPlayCustomerAcquisitionNewUser:void 0,directPlayCustomerAcquisition:void 0,directPlaySandbox:void 0,directPlayOpeningHeroUnitIds:void 0,directPlayPreviewOnly:void 0,douyinCustomerAcquisitionNewUser:void 0
        })
    }
    static clearBattleRunConfig() {
        this.isDirectPlayRunConfig(this.battleRunConfig)?this.abandonDirectPlayBattleSession():(this.ensureFreshDay(),this.battleRunConfig=null,this.directPlayBattleProgressRecorded=!1,l.remove(w),l.remove(_))
    }
    static abandonDirectPlayBattleSession() {
        var t=this.isDirectPlayRunConfig(this.battleRunConfig),e=l.readDaily(w,null),i=this.isDirectPlayRunConfig(e);
        return!(!t&&!i)&&(t&&h(),this.battleEntryAllowed=!1,this.battleRunConfig=null,this.directPlayBattleProgressRecorded=!1,a.removeItem(E),i&&l.remove(w),!0)
    }
    static discardLegacyPersistedDirectBattleEntry(t) {
        return void 0===t&&(t=l.readDaily(w,null)),!!this.isDirectPlayRunConfig(t)&&(l.remove(w),a.removeItem(E),!0)
    }
    static resetRuntimeState() {
        this.battleEntryAllowed=!1,this.battleRunConfig=null,this.directPlayBattleProgressRecorded=!1
    }
    static requestOpenShopAfterBattleResult() {
        this.ensureFreshDay(),a.setItem(O,"1")
    }
    static consumeOpenShopAfterBattleResult() {
        this.ensureFreshDay();
        var t="1"===a.getItem(O);
        return t&&a.removeItem(O),t
    }
    static createEightyOneTrialRunConfig(t,e,i,r,a) {
        var o;
        void 0===e&&(e=!1),void 0===i&&(i=!1),void 0===r&&(r=!1);
        var l=this.normalizeTrialOrder(null!=t?t:n.getCurrentTrialOrder(R)),s=this.normalizeCycle(n.getCurrentCycle()),c=this.getTrialIdByOrder(l),d=this.getWaveCountForTrial(l),h=i?this.normalizeDirectPlayCustomization(a):null;
        return{
            chapterId:m,difficulty:l,trialId:c,trialOrder:l,currentCycle:s,startTotalWave:1,waveCount:d,totalWaves:d,mapId:null!=(o=null==h?void 0:h.mapId)?o:this.getMapIdForTrial(l),seed:1e6*s+1e4*l+Date.now()%1e4,dynamicAssist:y.createRunAssistSnapshot(l),remoteControl:i||r?void 0:u.createRunSnapshot(l),directPlayCustomerAcquisitionNewUser:!0===e||void 0,directPlayCustomerAcquisition:!0===i||!0===e||void 0,directPlayOpeningHeroUnitIds:h?[h.openingHeroUnitIds[0],h.openingHeroUnitIds[1]]:void 0,preserveMainlineProgress:!0===r||void 0
        }
    }
    static createDirectPlaySandboxRunConfig(t,e,i) {
        var r,n=this.normalizeTrialOrder(t),a=this.getWaveCountForTrial(n),o=this.normalizeDirectPlayCustomization(i);
        return{
            chapterId:m,difficulty:n,trialId:this.getTrialIdByOrder(n),trialOrder:n,currentCycle:1,startTotalWave:1,waveCount:a,totalWaves:a,mapId:null!=(r=null==o?void 0:o.mapId)?r:this.getMapIdForTrial(n),seed:1e6+1e4*n+Date.now()%1e4,loadoutSnapshot:g(),dynamicAssist:{
                enabled:!1,assistLevel:0,trialFailCount:0,trialAdCount:0,lastProgressPercent:0,bestProgressPercent:0,carriedAcrossDays:!1,assistReason:"none",shovelWeightMultiplier:1,heroWeightMultiplier:1,heroPairWeightMultiplier:1,heroDuplicateWeightMultiplier:1,shovelGuaranteeThresholdReduction:0,heroGuaranteeThresholdReduction:0,forceOpeningShovel:!1,forceOpeningHeroChar:!1,hpMultiplier:1
            },directPlayCustomerAcquisitionNewUser:!0===e||void 0,directPlayCustomerAcquisition:!0,directPlaySandbox:!0,directPlayOpeningHeroUnitIds:o?[o.openingHeroUnitIds[0],o.openingHeroUnitIds[1]]:void 0,directPlayPreviewOnly:!0!==e||void 0
        }
    }
    static normalizeDirectPlayCustomization(t) {
        return A(t)?{
            mapId:t.mapId,openingHeroUnitIds:[t.openingHeroUnitIds[0],t.openingHeroUnitIds[1]]
        }:null
    }
    static isDirectPlayRunConfig(t) {
        return!0===(null==t?void 0:t.directPlayCustomerAcquisition)||!0===(null==t?void 0:t.directPlayCustomerAcquisitionNewUser)||!0===(null==t?void 0:t.directPlaySandbox)||!0===(null==t?void 0:t.directPlayPreviewOnly)||!0===(null==t?void 0:t.douyinCustomerAcquisitionNewUser)
    }
    static createTestBattleRunConfig(t) {
        void 0===t&&(t=Date.now()%1e5);
        var e=T,i=this.getWaveCountForTrial(e);
        return{
            chapterId:v,difficulty:e,trialId:P,trialOrder:e,currentCycle:1,isTestRun:!0,startTotalWave:1,waveCount:i,totalWaves:i,mapId:this.getMapIdForTrial(e),seed:t
        }
    }
    static createHuaguoshanDefenseRunConfig(t,e) {
        void 0===t&&(t=Date.now()%1e5);
        var i=Math.max(D,o.getHighestTrialOrder());
        return{
            chapterId:C,difficulty:i,trialId:p,trialOrder:i,currentCycle:1,startTotalWave:1,waveCount:b,totalWaves:b,mapId:S,seed:t,loadoutSnapshot:e
        }
    }
    static createTrialTestBattleRunConfig(t,e,i) {
        void 0===e&&(e=1),void 0===i&&(i=Date.now()%1e5);
        var r=this.normalizeTrialOrder(t),n=this.normalizeCycle(e),a=this.getWaveCountForTrial(r);
        return{
            chapterId:m,difficulty:r,trialId:this.getTrialIdByOrder(r),trialOrder:r,currentCycle:n,isTestRun:!0,startTotalWave:1,waveCount:a,totalWaves:a,mapId:this.getMapIdForTrial(r),seed:1e6*n+1e4*r+i
        }
    }
    static getMapIdForTrial(t) {
        return"map_black_wind_"+String((t-1)%8+1).padStart(2,"0")
    }
    static getTrialIdByOrder(t) {
        return"trial_"+String(Math.max(1,Math.floor(t))).padStart(3,"0")
    }
    static getWaveCountForTrial(t) {
        return t<=1?4:t<=5?6:t<=10?8:t<=20?10:t<=35?12:t<=50?14:t<=65?16:t<=75?18:20
    }
    static normalizeWaveScale(t,e) {
        return void 0===e&&(e=1),Math.max(1,Math.min(WAVE_SCALE_MAX,Math.floor(Number(t)||e)))
    }
    static normalizeTrialOrder(t) {
        return Math.max(1,Math.min(R,Math.floor(Number(t)||1)))
    }
    static normalizeCycle(t) {
        return Math.max(1,Math.floor(Number(t)||1))
    }
    static normalizeDynamicAssist(t,e) {
        if(!0!==t.isTestRun&&t.chapterId!==v)return y.createRunAssistSnapshot(e)
    }
    static writeBattleRunConfig(t) {
        l.writeDaily(w,t)
    }
    static attachBattleLoadoutSnapshot(t) {
        return e({

        },t,{
            loadoutSnapshot:f.createSnapshot(t)
        })
    }
    static ensureFreshDay() {
        r.ensureToday()&&(this.isDirectPlayRunConfig(this.battleRunConfig)||(this.battleEntryAllowed=!1,this.battleRunConfig=null,this.directPlayBattleProgressRecorded=!1))
    }
}

const t = GameFlowState;

GameFlowState.battleEntryAllowed=!1,GameFlowState.battleRunConfig=null,GameFlowState.directPlayBattleProgressRecorded=!1
