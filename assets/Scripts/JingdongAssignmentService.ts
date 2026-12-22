// @ts-nocheck
// 逆向生成自 chunks:///_virtual/JingdongAssignmentService.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';
import { PlatformAccountService } from './PlatformAccountService';
import { PlatformSDK } from './PlatformSDK';

const e = asyncToGenerator;
const r = regeneratorRuntime;
const t = cclegacy;
const i = GameLocalStorage;
const a = PlatformAccountService;
const s = PlatformSDK;

var u = "cdyyg_jingdong_assignment_reported_v1";
var o = ["assignmentParams","assignment_params","jdAssignmentParams","interactiveAssignmentParams"];

export class JingdongAssignmentService {
    [key: string]: any;
    static [key: string]: any;
    static reportFirstTrialClear(n) {
        var e,r,t,i,s,u,o,l,c,g=this;
        if("jingdong"===a.getPlatformName()&&("win"===n.state&&!(null!=(e=n.runConfig)&&e.isTestRun||null!=(r=n.runConfig)&&r.directPlayPreviewOnly)&&1===this.normalizeTrialOrder(null!=(t=null!=(i=null!=(s=null==(u=n.snapshot)?void 0:u.trialOrder)?s:null==(o=n.runConfig)?void 0:o.trialOrder)?i:null==(l=n.snapshot)?void 0:l.difficulty)?t:null==(c=n.runConfig)?void 0:c.difficulty))){
            var m=this.getLaunchAssignmentParams(),f=this.createReportStorageKey(m);
            this.isReported(f)||this.pendingReportKeys.has(f)||(this.pendingReportKeys.add(f),this.submitFirstTrialClear(m,f).then((function(){
                g.pendingReportKeys.delete(f)
            }),(function(){
                g.pendingReportKeys.delete(f)
            })))
        }
    }
    static submitFirstTrialClear(_a0,_a1) {
        var n=e(r().mark((function n(e,t){
            return r().wrap((function(n){
                for(; ;
                )switch(n.prev=n.next){
                    case 0:if(e){
                        n.next=3;
                        break
                    }return console.warn("[JingdongAssignmentService] Assignment report skipped: task launch parameters are missing."),n.abrupt("return");
                    case 3:return n.next=5,this.submitFirstTrialClearToServer(e,t);
                    case 5:case"end":return n.stop()
                }
            }),n,this)
        })));

        return n.apply(this,arguments)
    }
    static submitFirstTrialClearToServer(_a0,_a1) {
        var n=e(r().mark((function n(e,t){
            var i,s;
            return r().wrap((function(n){
                for(; ;
                )switch(n.prev=n.next){
                    case 0:return n.next=2,a.getOpenId();
                    case 2:if(i=n.sent){
                        n.next=6;
                        break
                    }return console.warn("[JingdongAssignmentService] Assignment report skipped: Jingdong XID is unavailable."),n.abrupt("return");
                    case 6:return n.next=8,a.post("/jingdong/assignment/finish",{
                        platform:"jingdong",appId:a.getRuntimeAppId(),xid:i,assignmentParams:e,trialOrder:1,result:"win",actionType:100011,score:1
                    });
                    case 8:!0!==(null==(s=n.sent)?void 0:s.success)&&!0!==(null==s?void 0:s.alreadyCompleted)||this.markReported(t);
                    case 10:case"end":return n.stop()
                }
            }),n,this)
        })));

        return n.apply(this,arguments)
    }
    static getLaunchAssignmentParams() {
        for(var n,e=s.getLaunchInfo(),r=null!=(n=e.query)?n:{

        },t=0,i=o; t<i.length;
        t++){
            var a=i[t],u=this.parseAssignmentParams(r[a]);
            if(u)return u
        }var l=this.parseNestedAssignmentParams(r);
        if(l)return l;
        for(var c=this.getRawLaunchQuery(e.raw),g=0,m=o; g<m.length;
        g++){
            var f=m[g],p=this.parseAssignmentParams(null==c?void 0:c[f]);
            if(p)return p
        }var d=this.parseNestedAssignmentParams(c);
        return d||null
    }
    static getRawLaunchQuery(n) {
        if(!n||"object"!=typeof n)return null;
        var e=n.query;
        return e&&"object"==typeof e?e:null
    }
    static parseNestedAssignmentParams(n) {
        if(!n)return null;
        var e=this.parseAssignmentParams(n.param);
        if(!e)return null;
        for(var r=0,t=o; r<t.length;
        r++){
            var i=t[r],a=this.parseAssignmentParams(e[i]);
            if(a)return a
        }return null
    }
    static parseAssignmentParams(n) {
        if(!n)return null;
        if("object"==typeof n)return n;
        if("string"!=typeof n)return null;
        var e=n.trim();
        if(!e||e.includes("__assignmentParams__"))return null;
        for(var r=0; r<3;
        r+=1){
            try{
                var t=JSON.parse(e);
                return t&&"object"==typeof t?t:null
            }catch(n){

            }var i=e.replace(/\\"/g,'"');
            if(i===e)try{
                var a=decodeURIComponent(e);
                if(a===e)break;
                e=a
            }catch(n){
                break
            }else e=i
        }return null
    }
    static createReportStorageKey(n) {
        var e,r,t;
        if(!n)return u+":first_trial_clear";
        var i=null!=(e=this.cleanParam(n.assignmentToken))?e:"no_token",a=null!=(r=null!=(t=this.cleanParam(n.encryptAssignmentId))?t:this.cleanParam(n.encryptAssignmentID))?r:"no_assignment";
        return u+":"+this.hashString(i+":"+a)
    }
    static cleanParam(n) {
        if("string"!=typeof n&&"number"!=typeof n)return null;
        var e=(""+n).trim();
        return e||null
    }
    static isReported(n) {
        try{
            return"1"===i.getItem(n)
        }catch(n){
            return!1
        }
    }
    static markReported(n) {
        try{
            i.setItem(n,"1")
        }catch(n){

        }
    }
    static normalizeTrialOrder(n) {
        return Math.max(1,Math.floor(Number(n)||1))
    }
    static hashString(n) {
        for(var e=2166136261,r=0; r<n.length;
        r+=1)e^=n.charCodeAt(r),e=Math.imul(e,16777619);
        return(e>>>0).toString(16)
    }
}

const n = JingdongAssignmentService;
