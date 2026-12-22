// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlatformAccountService.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { DEFAULT_APP_ID_BY_PLATFORM } from './PlatformConfig';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { PlatformSDK } from './PlatformSDK';
import { scheduleRuntimeDelay } from './RuntimeTimer';

const t = asyncToGenerator;
const n = regeneratorRuntime;
const r = extendsHelper;
const u = cclegacy;
const i = GameLocalStorage;
const o = DEFAULT_APP_ID_BY_PLATFORM;
const a = DirectPlayActivationService;
const l = PlatformSDK;
const s = scheduleRuntimeDelay;

var c = "cdyyg_platform_openid_v1";
var f = "scope.userInfo";
var d = /^\d{12,32}$/;

function p(e){if("string"==typeof e)try{return JSON.parse(e)}catch(e){return null}return e&&"object"==typeof e?e:null}
function h(e){try{return i.getItem(e)}catch(e){return null}}
function g(e,t){try{i.setItem(e,t)}catch(e){}}
function m(e){if("string"!=typeof e)return null;var t=e.trim();return d.test(t)?t:null}
function v(e){var t,n,r;if("douyin"===e)return"undefined"==typeof tt?null:null!=(t=tt)?t:null;if("wechat"===e)return"undefined"==typeof wx?null:null!=(n=wx)?n:null;if("kuaishou"===e)return"undefined"==typeof ks?null:null!=(r=ks)?r:null;if("jingdong"===e){var u,i;if("undefined"!=typeof jd)return null!=(u=jd)?u:null;if(function(){try{var e,t=globalThis;return!0===t.__JINGDONG_MINIGAME__||!0===(null==(e=t.GameGlobal)?void 0:e.__JINGDONG_MINIGAME__)}catch(e){return!1}}()&&"undefined"!=typeof wx)return null!=(i=wx)?i:null}if("taptap"===e){var o,a;if("undefined"!=typeof tap)return null!=(o=tap)?o:null;if(function(){try{var e,t=globalThis;return!0===t.__TAPTAP_MINIGAME__||!0===(null==(e=t.GameGlobal)?void 0:e.__TAPTAP_MINIGAME__)}catch(e){return!1}}()&&"undefined"!=typeof wx)return null!=(a=wx)?a:null}return null}
function y(e){var t,n,r,u,i,o,a,l,s,c,f,d,p=null==e?void 0:e.userInfo;if(!p||"object"!=typeof p)return null;var h=(null!=(t=null!=(n=null!=(r=null!=(u=p.nickName)?u:p.nickname)?r:p.userName)?n:p.name)?t:"").trim();if(!h)return null;var g=(null!=(i=null!=(o=null!=(a=null!=(l=p.avatarUrl)?l:p.avatar)?a:p.headUrl)?o:p.headimgurl)?i:"").trim();return{authorized:!0,nickName:h,provinceName:(null!=(s=null!=(c=null!=(f=null!=(d=p.provinceName)?d:p.province)?f:p.regionName)?c:p.region)?s:"").trim(),avatarUrl:g}}

export class PlatformAccountService {
    [key: string]: any;
    static [key: string]: any;
    static getPlatformName() {
        return l.current.name
    }
    static getRuntimeAppId() {
        var e=this.getPlatformName(),t=v(e);
        try{
            var n,r=null==t||null==t.getAccountInfoSync||null==(n=t.getAccountInfoSync())||null==(n=n.miniProgram)?void 0:n.appId;
            if(null!=r&&r.trim())return r.trim()
        }catch(e){

        }try{
            var u,i,a,l,s,c=globalThis,f=null==(u=c.__MGSDK_CONFIG__)?void 0:u.appId;
            if(null!=f&&f.trim())return f.trim();
            var d=c.__MGSDK_PACKAGE_APPID__;
            if(null!=d&&d.trim())return d.trim();
            var p=null!=(i=c.__JINGDONG_APPID__)?i:null==(a=c.GameGlobal)?void 0:a.__JINGDONG_APPID__;
            if(null!=p&&p.trim())return p.trim();
            var h=null!=(l=c.__TAPTAP_APPID__)?l:null==(s=c.GameGlobal)?void 0:s.__TAPTAP_APPID__;
            if(null!=h&&h.trim())return h.trim()
        }catch(e){

        }return"local"!==e?o[e]:null
    }
    static getCachedRankingUserProfile() {
        var e=h(this.getProfileStorageKey());
        if(!e)return null;
        try{
            var t=JSON.parse(e);
            if(!0===t.authorized&&"string"==typeof t.nickName&&t.nickName.trim())return{
                authorized:!0,nickName:t.nickName.trim(),provinceName:"string"==typeof t.provinceName?t.provinceName.trim():"",avatarUrl:"string"==typeof t.avatarUrl?t.avatarUrl.trim():""
            }
        }catch(e){
            return null
        }return null
    }
    static requestRankingUserProfile() {
        var e=t(n().mark((function e(){
            var t,r;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!a.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",this.createAnonymousProfile());
                    case 2:if(!(t=this.getCachedRankingUserProfile())){
                        e.next=5;
                        break
                    }return e.abrupt("return",t);
                    case 5:return e.next=7,this.requestPlatformUserProfile();
                    case 7:if(null==(r=e.sent)||!r.authorized){
                        e.next=11;
                        break
                    }return g(this.getProfileStorageKey(),JSON.stringify(r)),e.abrupt("return",r);
                    case 11:return e.abrupt("return",this.createAnonymousProfile());
                    case 12:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static createAnonymousProfile() {
        return{
            authorized:!1,nickName:"匿名玩家",provinceName:"",avatarUrl:""
        }
    }
    static getOpenId() {
        if(a.isBusinessActionBlocked())return Promise.resolve(null);
        var e=this.getPlatformName();
        if("jingdong"===e){
            var t,n=null==(t=h(this.getJingdongXidStorageKey()))?void 0:t.trim();
            return n?(console.info("[JingdongLogin] xid cached",{
                xid:n
            }),Promise.resolve(n)):this.getAccountIdentity().then((function(e){
                var t;
                return null!=(t=null==e?void 0:e.xid)?t:null
            }))
        }if("douyin"===e){
            var r=this.getIdentityKey(),u=this.processIdentities.get(r);
            return null!=u&&u.openid?Promise.resolve(u.openid):this.getAccountIdentity().then((function(e){
                var t;
                return null!=(t=null==e?void 0:e.openid)?t:null
            }))
        }var i=h(this.getOpenIdStorageKey());
        return null!=i&&i.trim()?Promise.resolve(i.trim()):this.getAccountIdentity().then((function(e){
            var t;
            return null!=(t=null==e?void 0:e.openid)?t:null
        }))
    }
    static getDisplayId() {
        if(a.isBusinessActionBlocked())return Promise.resolve(null);
        if("douyin"===this.getPlatformName()){
            var e=this.getIdentityKey(),t=this.processIdentities.get(e);
            return t?Promise.resolve(t.displayId):this.getAccountIdentity().then((function(e){
                var t;
                return null!=(t=null==e?void 0:e.displayId)?t:null
            }))
        }var n=m(h(this.getDisplayIdStorageKey()));
        if(n)return Promise.resolve(n);
        var r=h(this.getOpenIdStorageKey());
        return null!=r&&r.trim()?Promise.resolve(null):this.getAccountIdentity().then((function(e){
            var t;
            return null!=(t=null==e?void 0:e.displayId)?t:null
        }))
    }
    static getServerIdentityStatus() {
        var e;
        return null!=(e=this.serverIdentityStatuses.get(this.getIdentityKey()))?e:"unknown"
    }
    static getAccountIdentity() {
        var e=this,t=this.getIdentityKey(),n=this.identityPromises.get(t);
        if(n)return n;
        var r=this.requestAccountIdentity().then((function(n){
            var r;
            return e.serverIdentityStatuses.set(t,null!=(r=null==n?void 0:n.identityStatus)?r:"unknown"),null!=n&&n.openid&&(e.processIdentities.set(t,n),g(e.getOpenIdStorageKey(),n.openid)),"jingdong"===e.getPlatformName()&&(null!=n&&n.xid?(g(e.getJingdongXidStorageKey(),n.xid),console.info("[JingdongLogin] xid resolved",{
                xid:n.xid
            })):null!=n&&n.openid&&console.warn("[JingdongLogin] xid missing from identity exchange",{
                openid:n.openid
            })),null!=n&&n.displayId&&g(e.getDisplayIdStorageKey(),n.displayId),e.identityPromises.delete(t),n
        }));
        return this.identityPromises.set(t,r),r
    }
    static post(e,t) {
        if(a.isBusinessActionBlocked())return Promise.resolve(null);
        var n="https://api.example-game.com"+e,r=v(this.getPlatformName());
        return null!=r&&r.request?this.platformRequest(r,n,t):this.xhrRequest(n,t)
    }
    static requestAccountIdentity() {
        var e=t(n().mark((function e(){
            var t,r,u,i,o,l,s,c;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!a.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:return i=this.getPlatformName(),o=this.getRuntimeAppId(),e.next=6,this.login();
                    case 6:if(l=e.sent,!a.isBusinessActionBlocked()){
                        e.next=9;
                        break
                    }return e.abrupt("return",null);
                    case 9:if(null!=l&&l.code){
                        e.next=11;
                        break
                    }return e.abrupt("return",null);
                    case 11:return s={
                        platform:i,appId:o,code:l.code,anonymousCode:null!=(t=l.anonymousCode)?t:l.anonymous_code
                    },e.next=14,this.post("/openid",s);
                    case 14:if(!0===(null==(c=e.sent)?void 0:c.success)&&c.openid){
                        e.next=18;
                        break
                    }return"jingdong"===i&&console.warn("[JingdongLogin] identity exchange failed",{
                        appId:o,hasResponse:!!c
                    }),e.abrupt("return",null);
                    case 18:return e.abrupt("return",{
                        openid:c.openid,displayId:m(null!=(r=null!=(u=c.displayId)?u:c.publicUserId)?r:c.userNo),xid:"string"==typeof c.xid&&c.xid.trim()?c.xid.trim():null,identityStatus:(n=c.identityStatus,"new"===n||"existing"===n?n:"unknown")
                    });
                    case 19:case"end":return e.stop()
                }var n
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static login() {
        var e=t(n().mark((function e(){
            var t,r,u;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!a.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:if(t=this.getPlatformName(),r=v(t),"jingdong"!==t||null==r||!r.getAuthCode){
                        e.next=10;
                        break
                    }return e.next=7,this.getJingdongAuthCode(r);
                    case 7:if(!(u=e.sent)){
                        e.next=10;
                        break
                    }return e.abrupt("return",u);
                    case 10:if(null!=r&&r.login){
                        e.next=12;
                        break
                    }return e.abrupt("return",null);
                    case 12:return e.abrupt("return",new Promise((function(e){
                        try{
                            null==r.login||r.login({
                                success:function(t){
                                    return e(t)
                                },fail:function(){
                                    return e(null)
                                }
                            })
                        }catch(t){
                            e(null)
                        }
                    })));
                    case 13:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static getJingdongAuthCode(_a0) {
        var e=t(n().mark((function e(t){
            var u,i,o,a,l;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:u=[{
                        scope:"snsapi_base"
                    },{
                        scopes:["snsapi_base"]
                    },{

                    }],i=n().mark((function e(){
                        var u,i;
                        return n().wrap((function(e){
                            for(; ;
                            )switch(e.prev=e.next){
                                case 0:return u=l[a],e.next=3,new Promise((function(e){
                                    try{
                                        null==t.getAuthCode||t.getAuthCode(r({

                                        },u,{
                                            success:function(t){
                                                var n,r,u=(null!=(n=null!=(r=null==t?void 0:t.authCode)?r:null==t?void 0:t.code)?n:"").trim();
                                                e(u?{
                                                    code:u,authCode:u
                                                }:null)
                                            },fail:function(){
                                                return e(null)
                                            }
                                        }))
                                    }catch(t){
                                        e(null)
                                    }
                                }));
                                case 3:if(null==(i=e.sent)||!i.code){
                                    e.next=6;
                                    break
                                }return e.abrupt("return",{
                                    v:i
                                });
                                case 6:case"end":return e.stop()
                            }
                        }),e)
                    })),a=0,l=u;
                    case 3:if(!(a<l.length)){
                        e.next=11;
                        break
                    }return e.delegateYield(i(),"t0",5);
                    case 5:if(!(o=e.t0)){
                        e.next=8;
                        break
                    }return e.abrupt("return",o.v);
                    case 8:a++,e.next=3;
                    break;
                    case 11:return e.abrupt("return",null);
                    case 12:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    static requestPlatformUserProfile() {
        var e=t(n().mark((function e(){
            var t,r,u;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!a.isBusinessActionBlocked()){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:if(t=this.getPlatformName(),r=v(t)){
                        e.next=6;
                        break
                    }return e.abrupt("return",null);
                    case 6:if("kuaishou"!==t){
                        e.next=8;
                        break
                    }return e.abrupt("return",this.requestKuaishouUserProfile(r));
                    case 8:if("taptap"!==t){
                        e.next=10;
                        break
                    }return e.abrupt("return",this.requestTapTapUserProfile(r));
                    case 10:if("wechat"!==t){
                        e.next=12;
                        break
                    }return e.abrupt("return",this.requestWechatUserProfile(r));
                    case 12:if("jingdong"!==t){
                        e.next=14;
                        break
                    }return e.abrupt("return",this.requestWechatUserProfile(r));
                    case 14:if(!r.getUserProfile){
                        e.next=20;
                        break
                    }return e.next=17,new Promise((function(e){
                        try{
                            null==r.getUserProfile||r.getUserProfile({
                                desc:"用于排行榜展示昵称和头像",success:function(t){
                                    return e(y(t))
                                },fail:function(){
                                    return e(null)
                                }
                            })
                        }catch(t){
                            e(null)
                        }
                    }));
                    case 17:if(!(u=e.sent)){
                        e.next=20;
                        break
                    }return e.abrupt("return",u);
                    case 20:if(r.getUserInfo){
                        e.next=22;
                        break
                    }return e.abrupt("return",null);
                    case 22:return e.abrupt("return",this.requestUserInfo(r));
                    case 23:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static requestTapTapUserProfile(e) {
        var t=this;
        if(this.tapTapProfilePromise)return this.tapTapProfilePromise;
        var n=this.requestTapTapUserProfileOnce(e);
        return this.tapTapProfilePromise=n,n.then((function(){
            t.tapTapProfilePromise===n&&(t.tapTapProfilePromise=null)
        }),(function(){
            t.tapTapProfilePromise===n&&(t.tapTapProfilePromise=null)
        })),n
    }
    static requestTapTapUserProfileOnce(_a0) {
        var e=t(n().mark((function e(t){
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t.getUserInfo){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:return e.next=4,this.getTapTapUserInfoAuthorization(t);
                    case 4:if(!0!==e.sent){
                        e.next=7;
                        break
                    }return e.abrupt("return",this.requestUserInfo(t));
                    case 7:if(t.createUserInfoButton){
                        e.next=10;
                        break
                    }return console.warn("[TapTapUserProfile] createUserInfoButton unavailable."),e.abrupt("return",null);
                    case 10:return e.abrupt("return",this.requestTapTapUserInfoWithButton(t));
                    case 11:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static getTapTapUserInfoAuthorization(e) {
        return e.getSetting?new Promise((function(t){
            try{
                null==e.getSetting||e.getSetting({
                    success:function(e){
                        var n,r=null==e||null==(n=e.authSetting)?void 0:n[f];
                        t("boolean"==typeof r?r:null)
                    },fail:function(){
                        return t(null)
                    }
                })
            }catch(e){
                t(null)
            }
        })):Promise.resolve(null)
    }
    static requestTapTapUserInfoWithButton(e) {
        var t=this;
        return new Promise((function(n){
            var r,u,i=l.getWindowInfo(),o=Math.max(240,Math.round(null!=(r=null==i?void 0:i.width)?r:375)),a=Math.max(320,Math.round(null!=(u=null==i?void 0:i.height)?u:667)),c=Math.min(280,Math.max(208,o-48)),f={
                left:Math.round((o-c)/2),top:Math.round((a-48)/2),width:c,height:48,lineHeight:48,backgroundColor:"#e9ad56",color:"#2b2118",textAlign:"center",fontSize:16,borderRadius:6
            },d=null,p=!1,h=null,g=function(){
                var e;
                null==(e=h)||e.cancel(),h=null;
                try{
                    var t,n,r;
                    null==(t=d)||null==t.offTap||t.offTap(v),null==(n=d)||null==n.hide||n.hide(),null==(r=d)||null==r.destroy||r.destroy()
                }catch(e){

                }d=null
            },m=function(e){
                p||(p=!0,g(),n(e))
            },v=function(r){
                var u=y(r);
                u?m(u):("string"==typeof(null==r?void 0:r.errMsg)?r.errMsg:"").includes(":ok")?p||(p=!0,g(),t.requestUserInfo(e).then(n,(function(){
                    return n(null)
                }))):m(null)
            };
            try{
                var PlatformAccountService;
                if(!(d=null!=(PlatformAccountService=null==e.createUserInfoButton?void 0:e.createUserInfoButton({
                    type:"text",text:"授权昵称并打开排行榜",style:f
                }))?PlatformAccountService:null))return void m(null);
                d.onTap(v),null==d.show||d.show(),h=s((function(){
                    return m(null)
                }),30)
            }catch(e){
                console.warn("[TapTapUserProfile] createUserInfoButton failed.",e),m(null)
            }
        }))
    }
    static requestWechatUserProfile(_a0) {
        var e=t(n().mark((function e(t){
            var r;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(!t.getUserProfile){
                        e.next=6;
                        break
                    }return e.next=3,new Promise((function(e){
                        try{
                            null==t.getUserProfile||t.getUserProfile({
                                desc:"用于排行榜展示昵称和头像",success:function(t){
                                    return e(y(t))
                                },fail:function(){
                                    return e(null)
                                }
                            })
                        }catch(t){
                            e(null)
                        }
                    }));
                    case 3:if(!(r=e.sent)){
                        e.next=6;
                        break
                    }return e.abrupt("return",r);
                    case 6:if(t.getUserInfo&&t.authorize){
                        e.next=8;
                        break
                    }return e.abrupt("return",null);
                    case 8:return e.next=10,this.authorizeWechatUserInfo(t);
                    case 10:if(e.sent){
                        e.next=13;
                        break
                    }return e.abrupt("return",null);
                    case 13:return e.abrupt("return",this.requestUserInfo(t));
                    case 14:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static authorizeWechatUserInfo(e) {
        return new Promise((function(t){
            var n=!1,r=function(e){
                n||(n=!0,t(e))
            };
            try{
                var u=null==e.authorize?void 0:e.authorize({
                    scope:f,success:function(){
                        return r(!0)
                    },fail:function(){
                        return r(!1)
                    },complete:function(e){
                        var t="string"==typeof(null==e?void 0:e.errMsg)?e.errMsg:"";
                        t.includes(":ok")?r(!0):t&&r(!1)
                    }
                });
                u&&"function"==typeof u.then&&u.then((function(){
                    return r(!0)
                })).catch((function(){
                    return r(!1)
                }))
            }catch(e){
                r(!1)
            }
        }))
    }
    static requestKuaishouUserProfile(_a0) {
        var e=t(n().mark((function e(t){
            var r;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(t.getUserInfo){
                        e.next=2;
                        break
                    }return e.abrupt("return",null);
                    case 2:if(t.authorize){
                        e.next=4;
                        break
                    }return e.abrupt("return",null);
                    case 4:return e.next=6,this.login();
                    case 6:if(null!=(r=e.sent)&&r.code){
                        e.next=9;
                        break
                    }return e.abrupt("return",null);
                    case 9:return e.next=11,this.authorizeKuaishouUserInfo(t);
                    case 11:if(e.sent){
                        e.next=14;
                        break
                    }return e.abrupt("return",null);
                    case 14:return e.abrupt("return",this.requestUserInfo(t));
                    case 15:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static authorizeKuaishouUserInfo(e) {
        return new Promise((function(t){
            var n=!1,r=function(e){
                n||(n=!0,t(e))
            };
            try{
                var u=null==e.authorize?void 0:e.authorize({
                    scope:"scope.userInfo",success:function(){
                        return r(!0)
                    },fail:function(){
                        return r(!1)
                    }
                });
                u&&"function"==typeof u.then&&u.then((function(){
                    return r(!0)
                })).catch((function(){
                    return r(!1)
                }))
            }catch(e){
                r(!1)
            }
        }))
    }
    static requestUserInfo(e) {
        return new Promise((function(t){
            try{
                null==e.getUserInfo||e.getUserInfo({
                    withCredentials:!1,success:function(e){
                        t(y(e))
                    },fail:function(){
                        return t(null)
                    }
                })
            }catch(e){
                t(null)
            }
        }))
    }
    static platformRequest(e,t,n) {
        var r=this;
        return a.isBusinessActionBlocked()?Promise.resolve(null):new Promise((function(u){
            var i="jingdong"===r.getPlatformName()&&t.endsWith("/openid");
            try{
                null==e.request||e.request({
                    url:t,method:"POST",data:n,header:{
                        "content-type":"application/json"
                    },timeout:8e3,success:function(e){
                        var t,n,r=null!=(t=null==e?void 0:e.statusCode)?t:200;
                        r<200||r>=300?(i&&console.warn("[JingdongLogin] /openid HTTP request failed",{
                            statusCode:r,response:null!=(n=null==e?void 0:e.data)?n:null
                        }),u(null)):u(p(e.data))
                    },fail:function(e){
                        i&&console.warn("[JingdongLogin] /openid request failed",e),u(null)
                    }
                })
            }catch(e){
                i&&console.warn("[JingdongLogin] /openid request threw",e),u(null)
            }
        }))
    }
    static xhrRequest(e,t) {
        return a.isBusinessActionBlocked()?Promise.resolve(null):new Promise((function(n){
            var r=new XMLHttpRequest;
            r.open("POST",e,!0),r.timeout=8e3,r.setRequestHeader("Content-Type","application/json"),r.onreadystatechange=function(){
                r.readyState===XMLHttpRequest.DONE&&(r.status<200||r.status>=300?n(null):n(p(r.responseText)))
            },r.onerror=function(){
                n(null)
            },r.ontimeout=function(){
                n(null)
            },r.send(JSON.stringify(t))
        }))
    }
    static getProfileStorageKey() {
        return"cdyyg_ranking_user_profile_v1:"+this.getIdentityKey()
    }
    static getOpenIdStorageKey() {
        return("jingdong"===this.getPlatformName()?c+":xid_v2":c)+":"+this.getIdentityKey()
    }
    static getJingdongXidStorageKey() {
        return"cdyyg_jingdong_xid_v1:"+this.getIdentityKey()
    }
    static getDisplayIdStorageKey() {
        return"cdyyg_platform_display_id_v1:"+this.getIdentityKey()
    }
    static getIdentityKey() {
        var e;
        return this.getPlatformName()+":"+(null!=(e=this.getRuntimeAppId())?e:"unknown")
    }
}

const e = PlatformAccountService;

PlatformAccountService.identityPromises=new Map,PlatformAccountService.processIdentities=new Map,PlatformAccountService.serverIdentityStatuses=new Map,PlatformAccountService.tapTapProfilePromise=null
