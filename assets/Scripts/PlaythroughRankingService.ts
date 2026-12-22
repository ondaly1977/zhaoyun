// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlaythroughRankingService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { PREVIEW } from './env';
import { EIGHTY_ONE_TRIAL_MAX_ORDER } from './BattleModeConstants';
import { PlatformAccountService } from './PlatformAccountService';
import { DailyRunService } from './DailyRunService';
import { GameLocalStorage } from './GameLocalStorage';
import { TitleService } from './TitleService';
import { getPlaythroughTitleName } from './PlaythroughTitleConfig';

const r = extendsHelper;
const t = asyncToGenerator;
const n = regeneratorRuntime;
const a = cclegacy;
const i = PREVIEW;
const l = EIGHTY_ONE_TRIAL_MAX_ORDER;
const o = PlatformAccountService;
const c = DailyRunService;
const u = GameLocalStorage;
const s = TitleService;
const h = getPlaythroughTitleName;

var d = "global";
var f = "广东";
var p = ["北京","上海","广东","浙江","四川","湖北","山东","福建","河南","江苏"];
var m = ["初入妖岭","小有名气","声名渐起","略有小成","名震一方"];

export class PlaythroughRankingService {
    [key: string]: any;
    static [key: string]: any;
    static getSnapshot(e) {
        void 0===e&&(e=d);
        var r=this.normalizeBoardType(e);
        if(this.isEditorWebPreviewEnabled())return this.createEditorWebPreviewSnapshot(r);
        var t=this.getCurrentProfile();
        return this.createSnapshotFromCache(this.readCurrentCache(),t,r,"cache",!1)
    }
    static getSyncedSnapshot(_a0) {
        var e=t(n().mark((function e(r){
            var t,a,i,l,c,u;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===r&&(r=d),t=this.normalizeBoardType(r),!this.isEditorWebPreviewEnabled()){
                        e.next=4;
                        break
                    }return e.abrupt("return",this.createEditorWebPreviewSnapshot(t));
                    case 4:if(a=this.getCurrentProfile(),i=this.readCurrentCache(),this.shouldSync(i,a)){
                        e.next=8;
                        break
                    }return e.abrupt("return",this.createSnapshotFromCache(i,a,t,"cache",!1));
                    case 8:return e.next=10,o.getOpenId();
                    case 10:if(l=e.sent){
                        e.next=13;
                        break
                    }return e.abrupt("return",this.createSnapshotFromCache(i,a,t,"cache",!0));
                    case 13:return c=this.createSelfCandidate(a,null==i?void 0:i.viewerProvinceName),e.next=16,this.requestV2Snapshot(a,l,c);
                    case 16:if(u=e.sent){
                        e.next=19;
                        break
                    }return e.abrupt("return",this.createSnapshotFromCache(i,a,t,"cache",!0));
                    case 19:return e.abrupt("return",this.createSnapshotFromCache(u,a,t,"server",!1));
                    case 20:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static formatProgress(e) {
        return this.formatCycle(e.cycle)+" "+e.trialOrder+"难"
    }
    static formatDisplayName(e) {
        var r=this.cleanText(e.playerName,64,"匿名玩家"),t=this.cleanOptionalText(e.provinceName,16)||f;
        return r.endsWith("("+t+")")||r.endsWith("（"+t+"）")?r:r+"("+t+")"
    }
    static getCurrentProfile() {
        var e;
        return null!=(e=o.getCachedRankingUserProfile())?e:o.createAnonymousProfile()
    }
    static isEditorWebPreviewEnabled() {
        return i
    }
    static createEditorWebPreviewSnapshot(e) {
        var r=this,t="province"===e,n=p.map((function(e,n){
            var a=Math.max(1,5-Math.floor(n/2)),i=Math.max(1,81-8*n);
            return{
                rank:n+1,playerName:"测试玩家"+String(n+1).padStart(2,"0"),provinceName:t?f:e,titleName:m[Math.min(m.length-1,Math.floor(n/2))],avatarUrl:"",cycle:a,trialOrder:i,score:r.getScore(a,i),isSelf:!1
            }
        }));
        return{
            topEntries:n,selfEntry:{
                rank:n.length+1,playerName:"测试自己",provinceName:f,titleName:"初入妖岭",avatarUrl:"",cycle:1,trialOrder:1,score:this.getScore(1,1),isSelf:!0
            },boardType:e,period:this.getCurrentPeriod(),updatedAt:Date.now(),source:"local",syncFailed:!1
        }
    }
    static isValidV2Response(e) {
        var r,t;
        return!0===(null==e?void 0:e.success)&&Array.isArray(null==(r=e.global)?void 0:r.leaderboard)&&Array.isArray(null==(t=e.province)?void 0:t.leaderboard)
    }
    static requestV2Snapshot(e,r,t) {
        var n,a=this,i=o.getPlatformName(),l=[i,null!=(n=o.getRuntimeAppId())?n:"unknown",r,e.authorized?"authorized":"anonymous",t.playerName,t.titleName,t.score,t.cycle,t.trialOrder].join(":");
        if(this.v2SyncInFlight&&this.v2SyncInFlightKey===l)return this.v2SyncInFlight;
        var c=this.latestV2SyncSequence+1;
        this.latestV2SyncSequence=c;
        var u=o.post("/ranking/v2/sync",{
            platform:i,appId:o.getRuntimeAppId(),openid:r,playerName:t.playerName,avatarUrl:t.avatarUrl,titleName:t.titleName,score:t.score,currentCycle:t.cycle,currentTrialOrder:t.trialOrder
        }).then((function(n){
            if(!a.isValidV2Response(n))return null;
            var i=a.createCacheFromResponse(n,r,t,e);
            return c===a.latestV2SyncSequence&&a.writeCache(i),i
        })).catch((function(){
            return null
        }));
        return this.v2SyncInFlight=u,this.v2SyncInFlightKey=l,u.then((function(){
            a.v2SyncInFlight===u&&(a.v2SyncInFlight=null,a.v2SyncInFlightKey="")
        })),u
    }
    static shouldSync(e,r) {
        return!e||(this.createSelfCandidate(r,e.viewerProvinceName).score>e.selfScore||(Date.now()-e.updatedAt>3e5||r.authorized&&!e.selfProfileAuthorized))
    }
    static createSnapshotFromCache(e,t,n,a,i) {
        var l,o,c,u,s,h=null!=(l=null==e?void 0:e[n])?l:null,d=this.createSelfCandidate(t,null==e?void 0:e.viewerProvinceName),f=(null!=(o=null==h?void 0:h.entries)?o:[]).map((function(e){
            return r({

            },e,{
                rank:e.rank,isSelf:e.isSelf
            })
        })),p=null!=h&&h.selfAccepted?f.find((function(e){
            return e.isSelf
        })):null;
        return{
            topEntries:f,selfEntry:p?r({

            },p,{
                rank:null!=(c=null==h?void 0:h.selfRank)?c:p.rank,isSelf:!0
            }):r({

            },d,{
                rank:null!=h&&h.selfAccepted?h.selfRank:null
            }),boardType:n,period:null!=(u=null==e?void 0:e.period)?u:this.getCurrentPeriod(),updatedAt:null!=(s=null==e?void 0:e.updatedAt)?s:0,source:e?a:"local",syncFailed:i
        }
    }
    static createCacheFromResponse(e,r,t,n) {
        var a;
        return{
            version:2,period:"string"==typeof e.period&&e.period.trim()?e.period.trim():this.getCurrentPeriod(),updatedAt:Date.now(),platform:o.getPlatformName(),appId:null!=(a=o.getRuntimeAppId())?a:"unknown",viewerProvinceName:this.getViewerProvinceName(e)||f,selfScore:t.score,selfProfileAuthorized:n.authorized,global:this.createCachedBoard(e.global,r,n.authorized),province:this.createCachedBoard(e.province,r,n.authorized)
        }
    }
    static createCachedBoard(e,r,t) {
        var n,a,i=this;
        return{
            entries:null!=(n=null==e||null==(a=e.leaderboard)?void 0:a.map((function(e,n){
                var a=i.normalizeCycle(e.currentCycle),l=i.normalizeTrialOrder(e.currentTrialOrder),o=Math.max(0,Math.floor(Number(e.score)||i.getScore(a,l)));
                return{
                    rank:i.normalizeRank(e.rank,n+1),titleName:i.cleanText(e.titleName,64,i.getTitleName(a)),playerName:i.cleanText(e.playerName,64,"匿名玩家"),provinceName:i.getEntryProvinceName(e)||f,avatarUrl:i.cleanText(e.avatarUrl,512,""),cycle:a,trialOrder:l,score:o,isSelf:t&&e.openid===r
                }
            })).slice(0,50))?n:[],selfAccepted:t&&!0===(null==e?void 0:e.accepted),selfRank:t&&!0===(null==e?void 0:e.accepted)&&"number"==typeof e.rank?this.normalizeRank(e.rank,1):null
        }
    }
    static createSelfCandidate(e,r) {
        var t=this.normalizeCycle(c.getCurrentCycle()),n=this.normalizeTrialOrder(c.getCurrentTrialOrder(l));
        return{
            titleName:this.getTitleName(t),playerName:this.cleanText(e.nickName,64,"匿名玩家"),provinceName:this.cleanOptionalText(r,16)||f,avatarUrl:this.cleanText(e.avatarUrl,512,""),cycle:t,trialOrder:n,isSelf:!0,score:this.getScore(t,n)
        }
    }
    static readCurrentCache() {
        var e=this.readStorage(this.getCacheKey());
        if(!e)return null;
        try{
            var r,t=JSON.parse(e);
            return 2===t.version&&t.period===this.getCurrentPeriod()&&t.global&&t.province&&Array.isArray(t.global.entries)&&Array.isArray(t.province.entries)?{
                version:2,period:t.period,updatedAt:Math.max(0,Math.floor(Number(t.updatedAt)||0)),platform:"string"==typeof t.platform?t.platform:o.getPlatformName(),appId:"string"==typeof t.appId?t.appId:null!=(r=o.getRuntimeAppId())?r:"unknown",viewerProvinceName:this.cleanOptionalText(t.viewerProvinceName,16)||f,selfScore:Math.max(0,Math.floor(Number(t.selfScore)||0)),selfProfileAuthorized:!0===t.selfProfileAuthorized,global:this.sanitizeCachedBoard(t.global),province:this.sanitizeCachedBoard(t.province)
            }:null
        }catch(e){
            return null
        }
    }
    static sanitizeCachedBoard(e) {
        var r,t=this;
        return{
            entries:(null!=(r=e.entries)?r:[]).map((function(e,r){
                return t.sanitizeCachedEntry(e,r)
            })).slice(0,50),selfAccepted:!0===e.selfAccepted,selfRank:"number"==typeof e.selfRank?e.selfRank:null
        }
    }
    static sanitizeCachedEntry(e,r) {
        var t=this.normalizeCycle(e.cycle),n=this.normalizeTrialOrder(e.trialOrder);
        return{
            rank:this.normalizeRank(e.rank,r+1),titleName:this.cleanText(e.titleName,64,this.getTitleName(t)),playerName:this.cleanText(e.playerName,64,"匿名玩家"),provinceName:this.cleanOptionalText(e.provinceName,16)||f,avatarUrl:this.cleanText(e.avatarUrl,512,""),cycle:t,trialOrder:n,score:Math.max(0,Math.floor(Number(e.score)||this.getScore(t,n))),isSelf:!0===e.isSelf
        }
    }
    static writeCache(e) {
        try{
            u.setItem(this.getCacheKey(),JSON.stringify(e))
        }catch(e){

        }
    }
    static readStorage(e) {
        try{
            return u.getItem(e)
        }catch(e){
            return null
        }
    }
    static getCacheKey() {
        var e;
        return"cdyyg_playthrough_ranking_v2_cache:"+o.getPlatformName()+":"+(null!=(e=o.getRuntimeAppId())?e:"unknown")
    }
    static normalizeBoardType(e) {
        return"province"===e?"province":d
    }
    static getViewerProvinceName(e) {
        var r;
        return this.cleanOptionalText(null!=(r=e.viewerProvinceName)?r:e.viewerProvince,16)
    }
    static getEntryProvinceName(e) {
        var r,t,n;
        return this.cleanOptionalText(null!=(r=null!=(t=null!=(n=e.provinceName)?n:e.province)?t:e.regionName)?r:e.region,16)
    }
    static getCurrentPeriod() {
        return new Date(Date.now()+288e5).toISOString().slice(0,7)
    }
    static getTitleName(e) {
        return e>1?h(e):s.getCurrentTitleName()
    }
    static getScore(e,r) {
        return(this.normalizeCycle(e)-1)*l+this.normalizeTrialOrder(r)
    }
    static formatCycle(e) {
        var r=this.normalizeCycle(e),t=["零","一","二","三","四","五","六","七","八","九"];
        if(r<10)return t[r]+"周";
        if(10===r)return"十周";
        if(r<20)return"十"+t[r%10]+"周";
        if(r<100){
            var n=r%10;
            return t[Math.floor(r/10)]+"十"+(n>0?t[n]:"")+"周"
        }return r+"周"
    }
    static normalizeCycle(e) {
        return Math.max(1,Math.floor(Number(e)||1))
    }
    static normalizeTrialOrder(e) {
        return Math.max(1,Math.min(l,Math.floor(Number(e)||1)))
    }
    static normalizeRank(e,r) {
        var t=Math.floor(Number(e)||r);
        return Math.max(1,t)
    }
    static cleanText(e,r,t) {
        var n="string"==typeof e?e.trim():"";
        return n?n.slice(0,r):t
    }
    static cleanOptionalText(e,r) {
        var t="string"==typeof e?e.trim():"";
        return t?t.slice(0,r):""
    }
}

const e = PlaythroughRankingService;

PlaythroughRankingService.v2SyncInFlight=null,PlaythroughRankingService.v2SyncInFlightKey="",PlaythroughRankingService.latestV2SyncSequence=0
