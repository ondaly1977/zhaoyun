// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatIaaGameplayReporter.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BATTLE_TEST_CHAPTER_ID, HUAGUOSHAN_DEFENSE_CHAPTER_ID, EIGHTY_ONE_TRIAL_CHAPTER_ID, EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { CoinService } from './CoinService';
import { StaminaService } from './StaminaService';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { WechatIaaEventTracker } from './WechatIaaEventTracker';
import { WECHAT_IAA_OTHER_ITEM_TYPE_CODE } from './WechatIaaTrackingConfig';

const t = extendsHelper;
const n = cclegacy;
const r = BATTLE_TEST_CHAPTER_ID;
const i = HUAGUOSHAN_DEFENSE_CHAPTER_ID;
const o = EIGHTY_ONE_TRIAL_CHAPTER_ID;
const a = EIGHTY_ONE_TRIAL_MAX_ORDER;
const l = CoinService;
const s = StaminaService;
const u = DirectPlayActivationService;
const c = WechatIaaEventTracker;
const v = WECHAT_IAA_OTHER_ITEM_TYPE_CODE;

var d = Object.freeze({});

export class WechatIaaGameplayReporter {
    [key: string]: any;
    static [key: string]: any;
    static configureItemTypeCodes(e) {
        var t=this,n={

        };
        e&&Object.keys(e).forEach((function(r){
            var i=r.trim(),o=e[r];
            i&&t.isPositiveInteger(o)?n[i]=o:console.warn("[WechatIaaGameplayReporter] Ignored invalid Tencent item enum.",{
                itemId:r,itemType:o
            })
        })),this.itemTypeCodes=n,this.warnedUnknownItemIds.clear()
    }
    static reportTutorialStart(e) {
        this.isMainGameplay(e)&&c.reportTutorialStart()
    }
    static reportTutorialFinish(e) {
        this.isMainGameplay(e)&&c.reportTutorialFinish()
    }
    static reportLevelEnter(e) {
        var t=this,n=this.createLevelContext(e);
        if(n){
            var r=u.isBusinessActionBlocked();
            c.reportLevelEnter(n,r?function(){
                return t.readCurrentEconomy()
            }:void 0)
        }
    }
    static reportLevelExit(e) {
        var t=this.createLevelEndContext(e);
        t&&c.reportLevelExit(t)
    }
    static reportLevelResult(e,t) {
        var n=this.createLevelEndContext(t);
        n&&c.reportLevelResult("win"===e?"pass":"lose",n)
    }
    static recordLevelItemUse(e,t) {
        void 0===t&&(t=1);
        var n="string"==typeof e?e.trim():"",r=n?this.itemTypeCodes[n]:void 0;
        if(!this.isPositiveInteger(r))return n&&!this.warnedUnknownItemIds.has(n)&&(this.warnedUnknownItemIds.add(n),console.warn("[WechatIaaGameplayReporter] Using Tencent IAA other-tool fallback for unmapped item.",{
            itemId:n,itemType:v
        })),void c.recordLevelItemUse(v,t);
        c.recordLevelItemUse(r,t)
    }
    static resetRuntimeStateForTest() {
        this.itemTypeCodes=t({

        },d),this.warnedUnknownItemIds.clear()
    }
    static createLevelContext(e) {
        var t=this.resolveMainLevelId(e);
        if(null===t)return null;
        var n={
            levelId:t,enterLevelId:this.toEnterLevelProgress(t),enterLevelName:this.resolveLevelName(e,t),gameMode:"主线闯关",chapterId:1
        };
        return u.isBusinessActionBlocked()||this.assignCurrentEconomy(n),n
    }
    static createLevelEndContext(e) {
        var n,r,i=this.createLevelContext(e);
        if(!i)return null;
        var o=null!=(n=e.snapshot)?n:null;
        return t({

        },i,{
            durationSeconds:null==o||null==(r=o.statistics)?void 0:r.elapsedSeconds
        })
    }
    static assignCurrentEconomy(e) {
        Object.assign(e,this.readCurrentEconomy())
    }
    static readCurrentEconomy() {
        try{
            return{
                coinAmount:l.getCurrent(),staminaValue:s.getCurrent()
            }
        }catch(e){
            return console.warn("[WechatIaaGameplayReporter] Failed to read current economy fields.",e),{

            }
        }
    }
    static isMainGameplay(e) {
        return null!==this.resolveMainLevelId(e)
    }
    static resolveMainLevelId(e) {
        var t,n,l,s,u,c=null!=(t=e.snapshot)?t:null,v=null!=(n=e.runConfig)?n:null,d=null!=(l=null==c?void 0:c.chapterId)?l:null==v?void 0:v.chapterId;
        if(!0===(null==c?void 0:c.isTestRun)||!0===(null==v?void 0:v.isTestRun)||d===r||d===i||d&&d!==o)return null;
        var WechatIaaGameplayReporter=null!=(s=null!=(u=null==c?void 0:c.trialOrder)?u:null==v?void 0:v.trialOrder)?s:null==v?void 0:v.difficulty,f=Math.floor(Number(WechatIaaGameplayReporter));
        return!Number.isFinite(f)||f<1||f>a?null:f
    }
    static resolveLevelName(e,t) {
        var n;
        return(null==(n=e.levelName)?void 0:n.trim())||"第"+t+"难"
    }
    static toEnterLevelProgress(e) {
        return Math.round((e-1)/(a-1)*100)/100
    }
    static isPositiveInteger(e) {
        return"number"==typeof e&&Number.isFinite(e)&&Number.isInteger(e)&&e>0
    }
}

const e = WechatIaaGameplayReporter;

WechatIaaGameplayReporter.itemTypeCodes=t({},d),WechatIaaGameplayReporter.warnedUnknownItemIds=new Set
