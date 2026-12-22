// @ts-nocheck
// 逆向生成自 chunks:///_virtual/StaminaService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, game, Game } from 'cc';
import { GlobalEventBus } from './EventBus';
import { GameLocalStorage } from './GameLocalStorage';
import { PlayerSaveService } from './PlayerSaveService';

const t = cclegacy;
const n = game;
const i = Game;
const a = GlobalEventBus;
const r = GameLocalStorage;
const o = PlayerSaveService;

var s;
var l = 60;
var m = 12e4;
var c = "cdyyg_stamina_v2";
var u = "cdyyg_stamina_reward_window_v1";
var d = 108e5;
var v = 216e5;
var f = "stamina:changed";

function h(e){void 0===e&&(e=Date.now());try{var t,n=r.getItem(c);if(!n)return w();var i=JSON.parse(n),a=Math.max(0,Math.min(l,Math.floor(Number(null!=(t=i.stamina)?t:l))));return function(e,t,n){return 52===t&&Math.floor(Number(e.maxStamina))!==l&&null===M(e.inactiveSince,n)&&null===M(e.lastRecoveryAt,n)&&0===R(e.offlineRecoveryProgressMs)}(i,a,e)||a>=l?w():function(e){if(e.stamina>=l)return w();if(e.offlineRecoveryProgressMs<m)return e;var t=Math.floor(e.offlineRecoveryProgressMs/m),n=Math.min(l,e.stamina+1*t);return{stamina:n,lastRecoveryAt:n>=l?null:e.lastRecoveryAt,offlineRecoveryProgressMs:n>=l?0:e.offlineRecoveryProgressMs%m,maxStamina:l}}({stamina:a,lastRecoveryAt:S(i,e),offlineRecoveryProgressMs:R(i.offlineRecoveryProgressMs),maxStamina:l})}catch(e){return w()}}
function y(e){var t,n=Math.max(0,Math.min(l,Math.floor(e.stamina))),i=n>=l?w():{stamina:n,lastRecoveryAt:null!=(t=M(e.lastRecoveryAt,Date.now()))?t:Date.now(),offlineRecoveryProgressMs:R(e.offlineRecoveryProgressMs),maxStamina:l};r.setItem(c,JSON.stringify(i))}
function w(){return{stamina:l,lastRecoveryAt:null,offlineRecoveryProgressMs:0,maxStamina:l}}
function M(e,t){var n=Math.floor(Number(e));return!Number.isFinite(n)||n<=0||n>t?null:n}
function S(e,t){var n,i;return null!=(n=null!=(i=M(e.lastRecoveryAt,t))?i:M(e.inactiveSince,t))?n:t}
function R(e){var t=Math.floor(Number(e));return!Number.isFinite(t)||t<=0?0:Math.min(599999,t)}
function g(e,t,n,i){var a,r,o=M(e,n);return null===o||n-o>=i?{windowStartedAt:n,claims:0}:{windowStartedAt:o,claims:(a=t,r=Math.floor(Number(a)),Number.isFinite(r)?Math.min(3,Math.max(0,r)):0)}}
function A(e,t){var n,i,a=e,r=null==a?void 0:a.windowStartedAt,o=g(null!=(n=null==a?void 0:a.videoWindowStartedAt)?n:r,null==a?void 0:a.videoClaims,t,d),s=g(null!=(i=null==a?void 0:a.shareWindowStartedAt)?i:r,null==a?void 0:a.shareClaims,t,v);return{videoWindowStartedAt:o.windowStartedAt,videoClaims:o.claims,shareWindowStartedAt:s.windowStartedAt,shareClaims:s.claims}}
function C(e){return A(o.readPermanent(u,null),e)}
function N(e){o.writePermanent(u,A(e,Date.now()))}
function P(e,t){var n=C(t);N(n);var i="video"===e?n.videoClaims:n.shareClaims,a="video"===e?n.videoWindowStartedAt:n.shareWindowStartedAt,r="video"===e?d:v,o=i>=3?"video"===e?"video_limit":"share_limit":null;return{canClaim:null===o,reason:o,remainingResetMs:Math.max(0,r-Math.max(0,t-a)),videoClaimsInWindow:n.videoClaims,shareClaimsInWindow:n.shareClaims,videoLimit:3,shareLimit:3,windowMs:r}}

export const STAMINA_CHANGED_EVENT = "stamina:changed";

export class StaminaService {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        this.initialized||(this.initialized=!0,this.markActive(),n.on(i.EVENT_HIDE,this.onGameHide),n.on(i.EVENT_SHOW,this.onGameShow),this.bindBrowserLifecycle())
    }
    static getCurrent() {
        return this.init(),this.settleRecovery().stamina
    }
    static add(e) {
        this.init();
        var t=this.settleRecovery(),n=t.stamina;
        return t.stamina=Math.min(l,t.stamina+Math.max(0,Math.floor(e))),t.stamina>=l&&(t.lastRecoveryAt=null,t.offlineRecoveryProgressMs=0),y(t),this.emitChangedIfNeeded(n,t.stamina),t.stamina
    }
    static canStartGame() {
        return this.getCurrent()>=5
    }
    static consumeStartCost() {
        this.init();
        var e=this.settleRecovery();
        if(e.stamina<5)return y(e),!1;
        var t=e.stamina;
        return e.stamina-=5,e.stamina<l&&null===e.lastRecoveryAt&&(e.lastRecoveryAt=Date.now()),y(e),this.emitChangedIfNeeded(t,e.stamina),!0
    }
    static markInactive() {
        this.settleRecovery(!1)
    }
    static markActive() {
        return this.settleRecovery(!0).stamina
    }
    static getNextRecoveryRemainingMs() {
        this.init();
        var e=this.settleRecovery();
        return e.stamina>=l?0:Math.max(0,m-R(e.offlineRecoveryProgressMs))
    }
    static getRewardAvailability(e) {
        return P(e,Date.now())
    }
    static recordRewardClaim(e) {
        var t=Date.now();
        if(!P(e,t).canClaim)return!1;
        var n=C(t);
        return"share"===e?n.shareClaims+=1:n.videoClaims+=1,N(n),!0
    }
    static settleRecovery(e) {
        void 0===e&&(e=!0);
        var t=Date.now(),n=h(t),i=function(e,t){
            var n;
            if(e.stamina>=l)return w();
            var i=null!=(n=M(e.lastRecoveryAt,t))?n:t,a=Math.max(0,t-i),r=e.offlineRecoveryProgressMs+a,o=Math.floor(r/m),s=Math.min(l,e.stamina+1*o);
            return{
                stamina:s,lastRecoveryAt:s>=l?null:t,offlineRecoveryProgressMs:s>=l?0:r%m,maxStamina:l
            }
        }(n,t);
        return y(i),e&&this.emitChangedIfNeeded(n.stamina,i.stamina),i
    }
    static bindBrowserLifecycle() {
        "undefined"!=typeof document&&"function"==typeof document.addEventListener&&document.addEventListener("visibilitychange",this.onDocumentVisibilityChange),"undefined"!=typeof window&&"function"==typeof window.addEventListener&&(window.addEventListener("pagehide",this.onGameHide),window.addEventListener("beforeunload",this.onGameHide),window.addEventListener("pageshow",this.onGameShow))
    }
    static emitChangedIfNeeded(e,t) {
        e!==t&&a.emit(f,t)
    }
}

const e = StaminaService;

s=StaminaService,StaminaService.maxStamina=l,StaminaService.startCost=5,StaminaService.recoverAmount=1,StaminaService.recoverIntervalMs=m,StaminaService.rewardLimitPerSource=3,StaminaService.videoRewardWindowMs=d,StaminaService.shareRewardWindowMs=v,StaminaService.initialized=!1,StaminaService.onGameHide=function(){s.markInactive()},StaminaService.onGameShow=function(){s.markActive()},StaminaService.onDocumentVisibilityChange=function(){"undefined"!=typeof document&&("hidden"===document.visibilityState?s.markInactive():s.markActive())}
