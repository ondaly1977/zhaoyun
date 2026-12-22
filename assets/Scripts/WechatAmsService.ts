// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatAmsService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { PlatformAccountService } from './PlatformAccountService';

const i = extendsHelper;
const n = createForOfIteratorHelperLoose;
const e = cclegacy;
const a = GameLocalStorage;
const s = DirectPlayActivationService;
const c = PlatformAccountService;

var r = new Set(["START_APP","TICKET","ENTER_FOREGROUND","ENTER_BACKGROUND","LOGIN","SHARE","ADD_TO_WISHLIST","TAP_GAME_CLUB","CREATE_GAME_CLUB","CREATE_GAME_ROOM","JOIN_GAME_ROOM","START_PAY","FINISH_PAY"]);

function o(t){var i=Math.floor(Number(t));return Number.isFinite(i)&&i>0?i:void 0}
function l(t){if(!t)return{};var i={};return Object.keys(t).forEach((function(n){var e=t[n];Array.isArray(e)?i[n]=[].concat(e):i[n]=e})),i}

export class WechatAmsService {
    [key: string]: any;
    static [key: string]: any;
    static activateOnce(t) {
        var n,e;
        if(void 0===t&&(t=!1),this.latestIdentityPolicy="boolean"==typeof(e=t)?{
            isInitialLocalNewUser:e
        }:{
            isInitialLocalNewUser:!0===(null==e?void 0:e.isInitialLocalNewUser),isReactivated:!0===(null==e?void 0:e.isReactivated),backFlowDay:o(null==e?void 0:e.backFlowDay)
        },this.installDirectPlayObservers(),!(this.instance||this.activating||s.isBusinessActionBlocked())&&this.isWechatRuntime()&&!this.isAmsDisabledForCurrentPackage()){
            var a=c.getRuntimeAppId();
            if(a){
                var r=globalThis,l=null==r.__AMS_LOAD__?void 0:r.__AMS_LOAD__(),WechatAmsService=r.__AMS_CONFIG__,d=null!=(n=null==l?void 0:l.SDK)?n:null==l?void 0:l.default;
                if(d&&WechatAmsService&&WechatAmsService.appid===a){
                    this.activating=!0;
                    try{
                        this.instance=new d(i({

                        },WechatAmsService,{
                            appid:a,auto_track:!0
                        })),this.identityResolved=!1
                    }catch(t){
                        return void console.warn("[WechatAmsService] SDK initialization failed.",t)
                    }finally{
                        this.activating=!1
                    }this.bindIdentityAndFlush(a)
                }
            }
        }
    }
    static track(t,i,n) {
        void 0===i&&(i={

        });
        var e="string"==typeof t?t.trim().toUpperCase():"";
        if(!e||r.has(e))return e&&r.has(e)&&console.warn("[WechatAmsService] Ignored manual SDK auto-tracked event.",e),"ignored";
        if(!this.isWechatRuntime())return"ignored";
        if(!this.isAmsDisabledForCurrentPackage()){
            if(this.installDirectPlayObservers(),s.isAbandoned())return this.discardManualActions(),"ignored";
            var a={
                actionType:e,actionParam:l(i),enrichActionParam:n
            };
            return s.isBusinessActionBlocked()||!this.instance||!this.identityResolved||this.flushing?(this.enqueueManualAction(a),s.isBusinessActionBlocked()||this.activateOnce(this.latestIdentityPolicy),"queued"):this.sendManualAction(a)
        }
    }
    static reportTutorialFinish() {
        if(!this.isWechatRuntime())return"ignored";
        if(this.installDirectPlayObservers(),s.isAbandoned())return this.discardManualActions(),"ignored";
        var t={
            actionType:"TUTORIAL_FINISH",actionParam:{

            }
        };
        if(s.isBusinessActionBlocked()||!this.instance||!this.identityResolved||this.flushing)return this.enqueueManualAction(t),s.isBusinessActionBlocked()||this.activateOnce(this.latestIdentityPolicy),"queued";
        var i=this.instance.onTutorialFinish;
        if(!i)return this.sendManualAction(t);
        try{
            return this.getDispatchStatus(i.call(this.instance))
        }catch(t){
            return console.warn("[WechatAmsService] Tutorial-finish event report failed.",t),"ignored"
        }
    }
    static onOpenIdBound(t) {
        var i=this;
        return this.openIdBoundHandlers.add(t),this.openIdBound&&this.invokeOpenIdBoundHandler(t),function(){
            i.openIdBoundHandlers.delete(t)
        }
    }
    static getPendingManualActionCountForTest() {
        return this.manualActions.length
    }
    static resetRuntimeStateForTest() {
        var t,i;
        null==(t=this.directActivationDisposer)||t.call(this),this.directActivationDisposer=null,null==(i=this.directAbandonmentDisposer)||i.call(this),this.directAbandonmentDisposer=null,this.instance=null,this.activating=!1,this.identityResolved=!1,this.flushing=!1,this.registrationAttempted=!1,this.reactivationAttempted=!1,this.openIdBound=!1,this.latestIdentityPolicy={

        },this.manualActions=[],this.openIdBoundHandlers.clear(),this.hasWarnedMissingTrack=!1
    }
    static installDirectPlayObservers() {
        var t=this;
        this.directActivationDisposer||(this.directActivationDisposer=s.onActivated((function(){
            t.activateOnce(t.latestIdentityPolicy)
        }))),this.directAbandonmentDisposer||(this.directAbandonmentDisposer=s.onAbandoned((function(){
            t.discardManualActions()
        })))
    }
    static bindIdentityAndFlush(t) {
        var i=this;
        this.instance&&!s.isBusinessActionBlocked()&&(this.identityResolved=!0,this.flushManualActions(),c.getOpenId().then((function(n){
            if(i.instance&&!s.isBusinessActionBlocked())try{
                n?(null==i.instance.setOpenId||i.instance.setOpenId(n),i.reportIdentityEvents(t,i.latestIdentityPolicy),i.openIdBound=!0,i.notifyOpenIdBound()):console.warn("[WechatAmsService] OpenID unavailable; identity events were skipped.")
            }catch(t){
                console.warn("[WechatAmsService] Identity activation failed.",t)
            }
        })).catch((function(t){
            console.warn("[WechatAmsService] OpenID request failed.",t)
        })))
    }
    static reportIdentityEvents(t,i) {
        var n;
        this.registrationAttempted||!0!==i.isInitialLocalNewUser||function(t){
            try{
                return"1"===a.getItem("cdyyg_ams_registered_v1:"+t)
            }catch(t){
                return!1
            }
        }(t)||(this.registrationAttempted=!0,null==(n=this.instance)||null==n.onRegister||n.onRegister(),function(t){
            try{
                a.setItem("cdyyg_ams_registered_v1:"+t,"1")
            }catch(t){

            }
        }(t));
        this.reactivationAttempted||!0!==i.isReactivated||void 0===i.backFlowDay||(this.reactivationAttempted=!0,this.sendManualAction({
            actionType:"RE_ACTIVE",actionParam:{
                backFlowDay:i.backFlowDay
            }
        }))
    }
    static enqueueManualAction(t) {
        this.manualActions.length>=500&&(this.manualActions.shift(),console.warn("[WechatAmsService] In-memory manual queue reached capacity; discarded oldest event.")),this.manualActions.push(t)
    }
    static flushManualActions() {
        if(!this.flushing&&this.instance&&this.identityResolved&&!s.isBusinessActionBlocked()&&!s.isAbandoned()){
            this.flushing=!0;
            try{
                for(; this.manualActions.length>0;
                ){
                    var t=this.manualActions.shift();
                    t&&this.sendManualAction(t)
                }
            }finally{
                this.flushing=!1
            }
        }
    }
    static sendManualAction(t) {
        if(!this.instance||s.isBusinessActionBlocked())return this.enqueueManualAction(t),"queued";
        var i=this.instance.track;
        if(!i)return this.hasWarnedMissingTrack||(this.hasWarnedMissingTrack=!0,console.warn("[WechatAmsService] AMS SDK track API is unavailable.")),"ignored";
        try{
            return this.getDispatchStatus(i.call(this.instance,t.actionType,this.resolveActionParams(t)))
        }catch(i){
            return console.warn("[WechatAmsService] Manual event report failed.",t.actionType,i),"ignored"
        }
    }
    static getDispatchStatus(t) {
        return 0===("object"==typeof t&&null!==t?t.code:void 0)?"accepted":"ignored"
    }
    static resolveActionParams(t) {
        var i=l(t.actionParam);
        if(!t.enrichActionParam)return i;
        try{
            var n=t.enrichActionParam(i);
            return n?l(n):i
        }catch(n){
            return console.warn("[WechatAmsService] Manual event parameter enrichment failed.",t.actionType,n),i
        }
    }
    static discardManualActions() {
        this.manualActions.splice(0,this.manualActions.length)
    }
    static notifyOpenIdBound() {
        for(var t,i=n(this.openIdBoundHandlers); !(t=i()).done;
        ){
            var e=t.value;
            this.invokeOpenIdBoundHandler(e)
        }
    }
    static invokeOpenIdBoundHandler(t) {
        try{
            t()
        }catch(t){
            console.warn("[WechatAmsService] OpenID-bound handler failed.",t)
        }
    }
    static isWechatRuntime() {
        try{
            return"wechat"===c.getPlatformName()
        }catch(t){
            return!1
        }
    }
    static isAmsDisabledForCurrentPackage() {
        try{
            var t;
            return!1===(null==(t=globalThis.__MGSDK_CONFIG__)?void 0:t.amsEnabled)
        }catch(t){
            return!1
        }
    }
}

const t = WechatAmsService;

WechatAmsService.instance=null,WechatAmsService.activating=!1,WechatAmsService.identityResolved=!1,WechatAmsService.flushing=!1,WechatAmsService.registrationAttempted=!1,WechatAmsService.reactivationAttempted=!1,WechatAmsService.openIdBound=!1,WechatAmsService.latestIdentityPolicy={},WechatAmsService.manualActions=[],WechatAmsService.openIdBoundHandlers=new Set,WechatAmsService.directActivationDisposer=null,WechatAmsService.directAbandonmentDisposer=null,WechatAmsService.hasWarnedMissingTrack=!1
