// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefenseRankingService.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';
import { PlatformAccountService } from './PlatformAccountService';
import { HuaguoshanDefenseRecordService } from './HuaguoshanDefenseRecordService';
import { PlayerSaveService } from './PlayerSaveService';

const r = asyncToGenerator;
const t = regeneratorRuntime;
const n = cclegacy;
const a = PlatformAccountService;
const o = HuaguoshanDefenseRecordService;
const u = PlayerSaveService;

var s = "cdyyg_huaguoshan_defense_ranking_upload_v1";

export class HuaguoshanDefenseRankingService {
    [key: string]: any;
    static [key: string]: any;
    static getSyncedSnapshotWithAuthorization() {
        var e=r(t().mark((function e(){
            var r,n,u,s,i,c;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(null==(r=a.getCachedRankingUserProfile())){
                        e.next=4;
                        break
                    }e.t0=r,e.next=7;
                    break;
                    case 4:return e.next=6,a.requestRankingUserProfile().catch((function(){
                        return a.createAnonymousProfile()
                    }));
                    case 6:e.t0=e.sent;
                    case 7:return u=e.t0,s=o.getTodayRecord().bestWave,i=u.authorized&&s>this.getUploadedScore(),e.next=12,this.requestSnapshot(i?u:null,i?s:0);
                    case 12:return(c=e.sent).submitted&&!0===(null==(n=c.response)?void 0:n.success)&&this.setUploadedScore(s),e.abrupt("return",this.normalizeSnapshot(c.response));
                    case 15:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static uploadNewDailyBestIfAuthorized() {
        var e=r(t().mark((function e(){
            var r,n,u,s;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(null!=(n=a.getCachedRankingUserProfile())&&n.authorized){
                        e.next=3;
                        break
                    }return e.abrupt("return",!1);
                    case 3:if(!((u=o.getTodayRecord().bestWave)<=0||u<=this.getUploadedScore())){
                        e.next=6;
                        break
                    }return e.abrupt("return",!1);
                    case 6:return e.next=8,this.requestSnapshot(n,u);
                    case 8:if((s=e.sent).submitted&&!0===(null==(r=s.response)?void 0:r.success)){
                        e.next=11;
                        break
                    }return e.abrupt("return",!1);
                    case 11:return this.setUploadedScore(u),e.abrupt("return",!0);
                    case 13:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    static requestSnapshot(_a0,_a1) {
        var e=r(t().mark((function e(r,n){
            var o,u,s,i,c;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(o=a.getPlatformName(),u=a.getRuntimeAppId(),!(null!=r&&r.authorized&&n>0)){
                        e.next=8;
                        break
                    }return e.next=5,a.getOpenId();
                    case 5:e.t0=e.sent,e.next=9;
                    break;
                    case 8:e.t0=null;
                    case 9:return s=e.t0,i=Boolean(s&&(null==r?void 0:r.authorized)&&n>0),e.next=13,a.post("/huaguoshan/ranking/sync",{
                        platform:o,appId:u,openid:s||void 0,playerName:s?null==r?void 0:r.nickName:void 0,avatarUrl:s?null==r?void 0:r.avatarUrl:void 0,score:s?Math.max(0,Math.floor(n)):0
                    });
                    case 13:return c=e.sent,e.abrupt("return",{
                        response:c,submitted:i
                    });
                    case 15:case"end":return e.stop()
                }
            }),e)
        })));

        return e.apply(this,arguments)
    }
    static normalizeSnapshot(e) {
        var r=this,t=!0===(null==e?void 0:e.success)&&Array.isArray(e.leaderboard);
        return{
            entries:t?e.leaderboard.map((function(e,t){
                return{
                    rank:Math.max(1,Math.floor(Number(e.rank)||t+1)),playerName:r.cleanText(e.playerName,64,"匿名玩家"),avatarUrl:r.cleanText(e.avatarUrl,512,""),wave:Math.max(0,Math.floor(Number(e.score)||0))
                }
            })).filter((function(e){
                return e.wave>0
            })).slice(0,3):[],period:"string"==typeof(null==e?void 0:e.period)?e.period:"",syncFailed:!t
        }
    }
    static getUploadedScore() {
        var e=u.readDaily(s,{
            score:0
        });
        return Math.max(0,Math.floor(Number(e.score)||0))
    }
    static setUploadedScore(e) {
        u.writeDaily(s,{
            score:Math.max(0,Math.floor(e))
        })
    }
    static cleanText(e,r,t) {
        return("string"==typeof e?e.trim().slice(0,r):"")||t
    }
}

const e = HuaguoshanDefenseRankingService;
