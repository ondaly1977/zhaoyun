// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlatformSDK.ts（System.register 反编译，局部变量名已混淆）
import { createClass } from './babelHelpers';
import { cclegacy, sys } from 'cc';
import { createPlatformAdapter } from './PlatformAdapterFactory';
import { isRuntimeLogLevelEnabled } from './RuntimeLog';

const e = createClass;
const r = cclegacy;
const n = sys;
const i = createPlatformAdapter;
const o = isRuntimeLogLevelEnabled;

export class PlatformSDK {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        var t=this;
        return this.initPromise||(this.adapter=i(),this.initPromise=Promise.resolve().then((function(){
            var e;
            return null==(e=t.adapter)?void 0:e.init()
        })).catch((function(t){
            console.warn("[PlatformSDK] Platform initialization failed.",t)
        }))),this.initPromise
    }
    static isAppStoreRuntime() {
        return n.platform===n.Platform.IOS
    }
    static markStartupStart() {
        this.startupStartMs=Date.now(),this.startupInteractiveReported=!1
    }
    static reportStartupInteractive() {
        if(!this.startupInteractiveReported){
            this.startupInteractiveReported=!0;
            try{
                this.current.reportStartupInteractive(Date.now()-this.startupStartMs)
            }catch(t){
                console.warn("[PlatformSDK] startup interactive report failed",t)
            }
        }
    }
    static setPreferredFramesPerSecond(t,e) {
        this.current.setPreferredFramesPerSecond(t,e)
    }
    static setKeepScreenOn(t,e) {
        this.current.setKeepScreenOn(t,e)
    }
    static getWindowInfo() {
        return this.current.getWindowInfo()
    }
    static triggerGC(t) {
        this.current.triggerGC(t)
    }
    static logRealtime(t,e,r,n) {
        o(function(t){
            if("error"===t||"warn"===t||"debug"===t)return t;
            return"info"
        }(t))&&this.logDiagnosticRealtime(t,e,r,n)
    }
    static logDiagnosticRealtime(t,e,r,n) {
        try{
            this.current.logRealtime(t,e,r,n)
        }catch(t){
            console.warn("[PlatformSDK] realtime log failed",t)
        }
    }
    static reportPartnerRoleLevel(t) {
        try{
            this.current.reportPartnerRoleLevel(t)
        }catch(t){
            console.warn("[PlatformSDK] partner role level report failed",t)
        }
    }
    static recordRewardedVideoPredictionClick(t) {
        try{
            var e,r;
            null==(e=(r=this.current).recordRewardedVideoPredictionClick)||e.call(r,t)
        }catch(t){
            console.warn("[PlatformSDK] rewarded video prediction click record failed",t)
        }
    }
    static reportRewardedVideoPrediction(t) {
        try{
            var e,r;
            null==(e=(r=this.current).reportRewardedVideoPrediction)||e.call(r,t)
        }catch(t){
            console.warn("[PlatformSDK] rewarded video prediction report failed",t)
        }
    }
    static getCapabilities() {
        return this.current.capabilities
    }
    static getFeedLaunchInfo() {
        return this.current.getFeedLaunchInfo()
    }
    static getLaunchInfo() {
        return this.current.getLaunchInfo()
    }
    static onFeedDirectStatusChange(t) {
        return this.current.onFeedDirectStatusChange(t)
    }
    static shareAppMessage(t) {
        return this.current.shareAppMessage(t)
    }
    static checkDesktopShortcut() {
        return this.current.checkDesktopShortcut()
    }
    static addDesktopShortcut() {
        return this.current.addDesktopShortcut()
    }
    static createGameClubButton(t) {
        return this.current.createGameClubButton(t)
    }
    static checkFeedSubscribeStatus(t) {
        return this.current.checkFeedSubscribeStatus(t)
    }
    static requestFeedSubscribe(t) {
        return this.current.requestFeedSubscribe(t)
    }
    static storeFeedData(t) {
        return this.current.storeFeedData(t)
    }
    static getFeedData(t) {
        return this.current.getFeedData(t)
    }
    static checkOfficialAccountFollowState() {
        var t=this.current.checkOfficialAccountFollowState;
        return t?t.call(this.current):Promise.resolve({
            supported:!1,followed:null,reason:"unsupported_platform"
        })
    }
    static openOfficialAccountProfile() {
        var t=this.current.openOfficialAccountProfile;
        return t?t.call(this.current):Promise.resolve(!1)
    }
    static checkSensitiveText(t,e) {
        return void 0===e&&(e=4),this.current.checkSensitiveText(t,e)
    }
    static get current() {
        return this.adapter||this.init(),this.adapter
    }
}

const t = PlatformSDK;

PlatformSDK.adapter=null,PlatformSDK.initPromise=null,PlatformSDK.startupStartMs=Date.now(),PlatformSDK.startupInteractiveReported=!1
