// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PartnerSDKBridge.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper, createClass, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, director, Director } from 'cc';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const i = createClass;
const r = asyncToGenerator;
const a = regeneratorRuntime;
const o = cclegacy;
const s = director;
const l = Director;

export class PartnerSDKBridge {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.activationAllowed=!0,this.initialized=!1,this.initPromise=null,this.loginPromise=null,this.loginResult=null,this.reportedEnter=!1,this.reportedCreateRole=!1,this.reportedRoleLevel=0,this.pendingRoleLevel=null,this.pendingAdEvents=[],this.hasLoggedAllRight=!1
    }
    setActivationAllowed(e) {
        e?this.activationAllowed=!0:(this.activationAllowed=!1,this.pendingRoleLevel=null,this.pendingAdEvents=[])
    }
    isEnabled() {
        var e=this.config;
        return this.activationAllowed&&!1!==(null==e?void 0:e.enabled)&&!(null==e||!e.channelId)&&!(null==e||!e.appKey)&&!(null==e||!e.gameVersion)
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
    initAndLogin() {
        var e=r(a().mark((function e(){
            var t=this;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.activationAllowed){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(!this.initPromise){
                        e.next=4;
                        break
                    }return e.abrupt("return",this.initPromise);
                    case 4:return this.initPromise=this.initialize().catch((function(){
                        return!1
                    })).then((function(e){
                        return e||(t.initPromise=null),e
                    })),e.abrupt("return",this.initPromise);
                    case 6:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    checkSensitiveText(_a0,_a1) {
        var e=r(a().mark((function e(t,n){
            var i,r;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===n&&(n=4),this.activationAllowed){
                        e.next=3;
                        break
                    }return e.abrupt("return",!0);
                    case 3:if(this.isEnabled()&&this.api){
                        e.next=5;
                        break
                    }return e.abrupt("return",!0);
                    case 5:return e.next=7,this.initAndLogin();
                    case 7:if(e.sent&&this.api){
                        e.next=10;
                        break
                    }return e.abrupt("return",!0);
                    case 10:return e.next=12,this.invokeCheck(t,n);
                    case 12:if(12001!==(i=e.sent).code){
                        e.next=22;
                        break
                    }return e.next=16,this.login();
                    case 16:if(!e.sent){
                        e.next=22;
                        break
                    }return e.next=20,this.invokeCheck(t,n);
                    case 20:return r=e.sent,e.abrupt("return",this.isContentAllowed(r));
                    case 22:return e.abrupt("return",this.isContentAllowed(i));
                    case 23:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    reportEnterRole(e) {
        try{
            var t;
            if(!this.isEnabled()||!this.api||this.reportedEnter)return;
            this.reportedEnter=!0,this.api.report({
                type:"enter",roleid:e.roleId,rolename:e.roleName,rolelevel:e.roleLevel,viplevel:e.vipLevel,serverid:e.serverId,servername:e.serverName,online_minute:e.onlineMinute,game_levels:e.gameLevels,condition:null!=(t=e.condition)?t:"0",callback:function(){

                }
            })
        }catch(e){

        }
    }
    reportCreateRole(e) {
        try{
            var t;
            if(!this.isEnabled()||!this.api||this.reportedCreateRole)return;
            this.reportedCreateRole=!0,this.api.report({
                type:"createrole",roleid:e.roleId,rolename:e.roleName,rolelevel:e.roleLevel,viplevel:e.vipLevel,serverid:e.serverId,servername:e.serverName,online_minute:e.onlineMinute,game_levels:e.gameLevels,condition:null!=(t=e.condition)?t:"0",callback:function(){

                }
            })
        }catch(e){

        }
    }
    reportAdEvent(e) {
        try{
            var t,n;
            if(!this.activationAllowed||!this.isEnabled()||null==(t=this.api)||!t.adReportEvent)return;
            if(null==(n=this.loginResult)||null==(n=n.data)||!n.userid)return this.queueAdEvent(e),void this.initAndLogin();
            this.sendAdEvent(e)
        }catch(e){

        }
    }
    queueAdEvent(e) {
        this.pendingAdEvents.length>=20&&this.pendingAdEvents.shift(),this.pendingAdEvents.push(e)
    }
    flushPendingAdEvents() {
        for(var e,n=this.pendingAdEvents.splice(0),i=t(n); !(e=i()).done;
        ){
            var r=e.value;
            this.sendAdEvent(r)
        }
    }
    reportJingdongAssignment(_a0) {
        var e=r(a().mark((function e(t){
            var n;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.activationAllowed&&this.isEnabled()){
                        e.next=2;
                        break
                    }return e.abrupt("return",{
                        code:409,message:"mgsdk disabled"
                    });
                    case 2:return e.next=4,this.initAndLogin();
                    case 4:if(e.sent&&null!=(n=this.api)&&n.jdAssignmentReport){
                        e.next=7;
                        break
                    }return e.abrupt("return",{
                        code:404,message:"jdAssignmentReport unavailable"
                    });
                    case 7:return e.abrupt("return",this.invokeJingdongAssignmentReport(t));
                    case 8:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    sendAdEvent(e) {
        try{
            var t;
            null==(t=this.api)||null==t.adReportEvent||t.adReportEvent(e)
        }catch(e){

        }
    }
    reportRoleLevel(e) {
        try{
            var t;
            if(!this.activationAllowed||!this.isEnabled())return;
            var n=Math.max(1,Math.floor(e));
            if(n<=this.reportedRoleLevel)return;
            var i,r=null==(t=this.loginResult)||null==(t=t.data)?void 0:t.userid;
            if(!this.api||!r)return this.pendingRoleLevel=Math.max(null!=(i=this.pendingRoleLevel)?i:0,n),void this.initAndLogin();
            this.reportedRoleLevel=n;
            var a=""+r,o=a;
            this.api.report({
                type:"roleup",roleid:a,rolename:o,rolelevel:n,viplevel:0,serverid:"1",servername:"default",online_minute:0,game_levels:n,condition:"0",callback:function(){

                }
            })
        }catch(e){

        }
    }
    flushPendingRoleLevel() {
        if(null!==this.pendingRoleLevel){
            var e=this.pendingRoleLevel;
            this.pendingRoleLevel=null,this.reportRoleLevel(e)
        }
    }
    trackEvent(e,t) {
        if(void 0===t&&(t={

        }),this.activationAllowed){
            var i=this.api;
            if(i)try{
                i.report(n({
                    event_name:e
                },t))
            }catch(e){

            }
        }
    }
    initialize() {
        var e=r(a().mark((function e(){
            var t;
            return a().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(this.activationAllowed){
                        e.next=2;
                        break
                    }return e.abrupt("return",!1);
                    case 2:if(this.loadSdk(),this.isEnabled()){
                        e.next=5;
                        break
                    }return e.abrupt("return",!1);
                    case 5:if(this.api){
                        e.next=7;
                        break
                    }return e.abrupt("return",!1);
                    case 7:return t=this.config,e.next=10,this.invokeInit({
                        channelid:t.channelId,appkey:t.appKey,gameversion:t.gameVersion
                    });
                    case 10:if(e.sent){
                        e.next=13;
                        break
                    }return e.abrupt("return",!1);
                    case 13:return this.initialized=!0,e.abrupt("return",this.login());
                    case 15:case"end":return e.stop()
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
                console.warn("[PartnerSDKBridge] MGSDK lazy load failed",e)
            }return this.api
        }
    }
    login() {
        var e=r(a().mark((function e(){
            var t,n=this;
            return a().wrap((function(e){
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
                    case 4:return t=this.invokeLogin().then((function(e){
                        var t;
                        return n.loginResult=e,0===e.code&&(n.reportDefaultRoleState(e),n.flushPendingRoleLevel(),n.flushPendingAdEvents(),"kuaishou"!==(null==(t=n.config)?void 0:t.platform)||n.hasLoggedAllRight||(n.hasLoggedAllRight=!0,console.info("mgsdk all right")),!0)
                    })).catch((function(){
                        return!1
                    })),this.loginPromise=t.then((function(e){
                        return n.loginPromise=null,e
                    })),e.abrupt("return",this.loginPromise);
                    case 7:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    reportDefaultRoleState(e) {
        var t,n=void 0===(null==(t=e.data)?void 0:t.userid)?"unknown":""+e.data.userid,i={
            roleId:n,roleName:n,roleLevel:1,vipLevel:0,serverId:"1",serverName:"default",onlineMinute:0,gameLevels:0,condition:"0"
        };
        this.reportCreateRole(i),this.reportEnterRole(i),this.reportRoleLevel(i.roleLevel)
    }
    isContentAllowed(e) {
        return 0===e.code||(e.code,!1)
    }
    invokeInit(e) {
        var t=this;
        return this.waitForCallback("init",!1,(function(i){
            var r;
            null==(r=t.api)||r.init(n({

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
                callback:function(n){
                    t(e.normalizeLoginResult(n))
                }
            })
        }))
    }
    normalizeLoginResult(e) {
        if(!e)return{

        };
        var t=e.data;
        return n({

        },e,{
            code:void 0===e.code?void 0:Number(e.code),data:t?n({

            },t,{
                userid:void 0===t.userid?void 0:""+t.userid
            }):t
        })
    }
    invokeJingdongAssignmentReport(e) {
        var t=this;
        return this.waitForCallback("jdAssignmentReport",{
            code:408,message:"timeout"
        },(function(i){
            var r;
            null==(r=t.api)||null==r.jdAssignmentReport||r.jdAssignmentReport(n({
                actionType:e.actionType,score:e.score
            },e.assignmentParams?{
                assignmentParams:e.assignmentParams
            }:{

            },{
                callback:function(e){
                    i(null!=e?e:{

                    })
                }
            }))
        }))
    }
    invokeCheck(e,t) {
        var n=this;
        return this.waitForCallback("msgSecCheck",{
            code:408,message:"timeout"
        },(function(i){
            var r;
            null==(r=n.api)||r.msgSecCheck({
                content:e,scene:t,callback:function(e){
                    i(null!=e?e:{

                    })
                }
            })
        }))
    }
    waitForCallback(e,t,n) {
        return new Promise((function(e){
            var i=!1,r=Date.now(),a=function(t){
                i||(i=!0,s.off(l.EVENT_AFTER_UPDATE,o),e(t))
            },o=function(){
                Date.now()-r<5e3||a(t)
            };
            s.on(l.EVENT_AFTER_UPDATE,o);
            try{
                n(a)
            }catch(e){
                a(t)
            }o()
        }))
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

const e = PartnerSDKBridge;
