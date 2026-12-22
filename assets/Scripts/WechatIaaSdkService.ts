// @ts-nocheck
// 逆向生成自 chunks:///_virtual/WechatIaaSdkService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose, createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';

const t = extendsHelper;
const n = createForOfIteratorHelperLoose;
const i = createClass;
const a = asyncToGenerator;
const r = regeneratorRuntime;
const o = cclegacy;
const l = director;
const s = Director;
const c = GameLocalStorage;

var u = "moguang.user-label.rewarded-counters.v1";

export class WechatIaaSdkService {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.activationAllowed=!1,this.initialized=!1,this.initPromise=null,this.loginPromise=null,this.loginResult=null,this.reportedEnter=!1,this.reportedCreateRole=!1,this.reportedRoleLevel=0,this.pendingRoleLevel=null,this.pendingAdEvents=[],this.hasShownUnavailableWarning=!1
    }
    static isAvailable() {
        return"undefined"!=typeof wx
    }
    isEnabled() {
        var t=this.config;
        return this.activationAllowed&&e.isAvailable()&&!1!==(null==t?void 0:t.enabled)&&!(null==t||!t.channelId)&&!(null==t||!t.appKey)&&!(null==t||!t.gameVersion)
    }
    activateAndInit() {
        return this.activationAllowed=!0,this.loadSdk(),this.initAndLogin()
    }
    initAndLogin() {
        var e=this;
        return this.activationAllowed?(this.initPromise||(console.info("[WechatIaaSdkService] init/login start",this.getConfigLogContext()),this.initPromise=this.initialize().catch((function(e){
            return console.warn("[WechatIaaSdkService] init/login failed",e),!1
        })).then((function(t){
            return t?console.info("[WechatIaaSdkService] init/login success",e.getConfigLogContext()):(console.warn("[WechatIaaSdkService] init/login not ready",e.getConfigLogContext()),e.initPromise=null),t
        }))),this.initPromise):Promise.resolve(!1)
    }
    getShareQuery() {
        var e;
        if(this.activationAllowed){
            var t=null==(e=this.api)||null==e.shareQueryStr?void 0:e.shareQueryStr();
            return t&&t.length>0?t:void 0
        }
    }
    appendShareQuery(e) {
        var t=this.getShareQuery();
        return t?e?e+"&"+t:t:e
    }
    reportAdEvent(e) {
        try{
            var t,n;
            if(!this.activationAllowed||!this.isEnabled()||null==(t=this.api)||!t.adReportEvent)return;
            if(null==(n=this.loginResult)||null==(n=n.data)||!n.userid)return this.queueAdEvent(e),void this.initAndLogin();
            this.sendAdEvent(e)
        }catch(e){
            console.warn("[WechatIaaSdkService] ad report failed",e)
        }
    }
    recordRewardedVideoPredictionClick(e) {
        var t,n=this.readUserLabelCounters();
        n.clicks[e]=(null!=(t=n.clicks[e])?t:0)+1,this.saveUserLabelCounters(n)
    }
    reportRewardedVideoPrediction(e) {
        try{
            var t,n,i;
            if(!this.activationAllowed||!this.isEnabled()||null==(t=this.api)||!t.getUserLabel)return;
            var a=this.readUserLabelCounters();
            a.clicks[e]=Math.max(null!=(n=a.clicks[e])?n:0,1),a.completions[e]=(null!=(i=a.completions[e])?i:0)+1,this.saveUserLabelCounters(a),this.api.getUserLabel({
                gift_scene:"rewarded_video",gift_name:e,gift_value:a.clicks[e],gift_value_success:a.completions[e],callback:function(e){
                    void 0!==(null==e?void 0:e.code)&&0!==e.code&&console.warn("[WechatIaaSdkService] rewarded video prediction failed",e)
                }
            })
        }catch(e){
            console.warn("[WechatIaaSdkService] rewarded video prediction failed",e)
        }
    }
    reportRoleLevel(e) {
        try{
            var t;
            if(!this.activationAllowed||!this.isEnabled())return;
            var n=Math.max(1,Math.floor(e));
            if(n<=this.reportedRoleLevel)return;
            var i,a=null==(t=this.loginResult)||null==(t=t.data)?void 0:t.userid;
            if(!this.api||!a)return this.pendingRoleLevel=Math.max(null!=(i=this.pendingRoleLevel)?i:0,n),void this.initAndLogin();
            this.reportedRoleLevel=n,this.reportRoleEvent({
                type:"roleup",roleid:a,rolename:a,rolelevel:n,game_levels:n
            })
        }catch(e){
            console.warn("[WechatIaaSdkService] role level report failed",e)
        }
    }
    readUserLabelCounters() {
        var e=this.getLocalDateKey();
        try{
            var t=c.getItem(u);
            if(t){
                var n=JSON.parse(t);
                if((null==n?void 0:n.date)===e&&n.clicks&&n.completions)return n
            }
        }catch(e){
            console.warn("[WechatIaaSdkService] could not read rewarded prediction counters",e)
        }return{
            date:e,clicks:{

            },completions:{

            }
        }
    }
    saveUserLabelCounters(e) {
        try{
            c.setItem(u,JSON.stringify(e))
        }catch(e){
            console.warn("[WechatIaaSdkService] could not save rewarded prediction counters",e)
        }
    }
    getLocalDateKey() {
        var e=new Date;
        return e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")
    }
    initialize() {
        var e=a(r().mark((function e(){
            var t;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.activationAllowed){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(this.loadSdk(),this.isEnabled()){
                        e.next=6;
                        break
                    }return this.hasShownUnavailableWarning||(this.hasShownUnavailableWarning=!0,console.warn("[WechatIaaSdkService] SDK disabled or missing config.")),e.abrupt("return",!1);
                    case 6:if(this.api){
                        e.next=9;
                        break
                    }return this.hasShownUnavailableWarning||(this.hasShownUnavailableWarning=!0,console.warn("[WechatIaaSdkService] __MGSDK__ not injected. Check game.js bootstrap.")),e.abrupt("return",!1);
                    case 9:return t=this.config,e.next=12,this.invokeInit({
                        channelid:t.channelId,appkey:t.appKey,gameversion:t.gameVersion
                    });
                    case 12:if(e.sent){
                        e.next=16;
                        break
                    }return console.warn("[WechatIaaSdkService] init failed or timed out",this.getConfigLogContext()),e.abrupt("return",!1);
                    case 16:return this.initialized=!0,console.info("[WechatIaaSdkService] init success",this.getConfigLogContext()),e.abrupt("return",this.login());
                    case 19:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    loadSdk() {
        var e=this.api;
        if(e)return e;
        var t=this.state.__MGSDK_LOAD__;
        if(t){
            try{
                var n=t();
                n&&(this.state.__MGSDK__=n)
            }catch(e){
                console.warn("[WechatIaaSdkService] MGSDK lazy load failed",e)
            }return this.api
        }
    }
    login() {
        var e=a(r().mark((function e(){
            var n,i=this;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!this.loginPromise){
                        e.next=2;
                        break
                    }return e.abrupt("return",this.loginPromise);
                    case 2:if(this.initialized&&this.api){
                        e.next=4;
                        break
                    }return e.abrupt("return",!1);
                    case 4:return n=this.invokeLogin().then((function(e){
                        var n,a;
                        return i.loginResult=e,0!==e.code?(console.warn("[WechatIaaSdkService] login returned non-zero",t({

                        },i.getConfigLogContext(),{
                            code:e.code,message:e.message
                        })),!1):(console.info("[WechatIaaSdkService] login success",t({

                        },i.getConfigLogContext(),{
                            userid:null==(n=e.data)?void 0:n.userid,login_type:null==(a=e.data)?void 0:a.login_type
                        })),i.reportDefaultRoleState(e),i.flushPendingRoleLevel(),i.flushPendingAdEvents(),!0)
                    })).catch((function(e){
                        return console.warn("[WechatIaaSdkService] login failed",e),!1
                    })),this.loginPromise=n.then((function(e){
                        return i.loginPromise=null,e
                    })),e.abrupt("return",this.loginPromise);
                    case 7:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    reportDefaultRoleState(e) {
        var n,i,a=null!=(n=null==(i=e.data)?void 0:i.userid)?n:"unknown",r={
            roleid:a,rolename:a,rolelevel:1,viplevel:0,serverid:"1",servername:"default",online_minute:0,game_levels:0,condition:"0"
        };
        this.reportedCreateRole||(this.reportedCreateRole=!0,this.reportRoleEvent(t({

        },r,{
            type:"createrole"
        }))),this.reportedEnter||(this.reportedEnter=!0,this.reportRoleEvent(t({

        },r,{
            type:"enter"
        }))),this.reportRoleLevel(r.rolelevel)
    }
    reportRoleEvent(e) {
        if(this.api)try{
            this.api.report(t({

            },e,{
                callback:function(){

                }
            }))
        }catch(t){
            console.warn("[WechatIaaSdkService] report failed",e.type,t)
        }
    }
    queueAdEvent(e) {
        this.pendingAdEvents.length>=20&&this.pendingAdEvents.shift(),this.pendingAdEvents.push(e)
    }
    flushPendingAdEvents() {
        for(var e,t=this.pendingAdEvents.splice(0),i=n(t); !(e=i()).done;
        ){
            var a=e.value;
            this.sendAdEvent(a)
        }
    }
    sendAdEvent(e) {
        try{
            var t;
            null==(t=this.api)||null==t.adReportEvent||t.adReportEvent(e)
        }catch(e){
            console.warn("[WechatIaaSdkService] adReportEvent failed",e)
        }
    }
    flushPendingRoleLevel() {
        if(null!==this.pendingRoleLevel){
            var e=this.pendingRoleLevel;
            this.pendingRoleLevel=null,this.reportRoleLevel(e)
        }
    }
    invokeInit(e) {
        var n=this;
        return this.waitForCallback("init",!1,(function(i){
            var a;
            null==(a=n.api)||a.init(t({

            },e,{
                callback:function(e){
                    var t;
                    i(0===Number(null!=(t=null==e?void 0:e.code)?t:1))
                }
            }))
        }))
    }
    invokeLogin() {
        var e=this;
        return this.waitForCallback("login",{
            code:408,message:"timeout"
        },(function(t){
            var n;
            null==(n=e.api)||n.login({
                callback:function(e){
                    t(null!=e?e:{

                    })
                }
            })
        }))
    }
    waitForCallback(e,t,n) {
        return new Promise((function(i){
            var a=!1,r=Date.now(),o=function(e){
                a||(a=!0,l.off(s.EVENT_AFTER_UPDATE,c),i(e))
            },c=function(){
                Date.now()-r<5e3||(console.warn("[WechatIaaSdkService] "+e+" callback timeout."),o(t))
            };
            l.on(s.EVENT_AFTER_UPDATE,c);
            try{
                n(o)
            }catch(n){
                console.warn("[WechatIaaSdkService] "+e+" threw",n),o(t)
            }c()
        }))
    }
    getConfigLogContext() {
        var e=this.config;
        return{
            platform:null==e?void 0:e.platform,packageName:null==e?void 0:e.packageName,appId:null==e?void 0:e.appId,gameId:null==e?void 0:e.gameId,channelId:null==e?void 0:e.channelId,gameVersion:null==e?void 0:e.gameVersion,hasApi:!!this.api,enabled:this.isEnabled()
        }
    }
    get state() {
        return globalThis
    }
    get config() {
        return this.state.__MGSDK_CONFIG__
    }
    get api() {
        return this.state.__MGSDK__
    }
}

const e = WechatIaaSdkService;
