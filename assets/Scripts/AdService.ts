// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AdService.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { AudioManager } from './AudioManager';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { AnalyticsSDK } from './AnalyticsSDK';
import { DouyinThAnalytics } from './DouyinThAnalytics';
import { PlatformSDK } from './PlatformSDK';
import { RewardedVideoGamePauseService } from './RewardedVideoGamePauseService';
import { WechatIaaEventTracker } from './WechatIaaEventTracker';
import { BattleRemoteControlService } from './BattleRemoteControlService';
import { isRewardedAdRewardsEnabled } from './ReleaseFeatureFlags';

const r = asyncToGenerator;
const t = regeneratorRuntime;
const a = extendsHelper;
const i = cclegacy;
const o = AudioManager;
const n = ANALYTICS_EVENTS;
const d = ANALYTICS_PARAMS;
const s = AnalyticsSDK;
const u = DouyinThAnalytics;
const c = PlatformSDK;
const l = RewardedVideoGamePauseService;
const E = WechatIaaEventTracker;
const R = BattleRemoteControlService;

var S = n;
var A = d;

export class AdService {
    [key: string]: any;
    static [key: string]: any;
    static setRewardedVideoLoadFailureNotifier(e) {
        this.rewardedVideoLoadFailureNotifier=e
    }
    static wasLastRewardedVideoLoadFailure() {
        return this.lastRewardedVideoLoadFailure
    }
    static reportRewardedPlacementVisible(e) {
        isRewardedAdRewardsEnabled()&&E.reportRewardedPlacementVisible(e)
    }
    static reportRewardedVideoRewardGranted(e) {
        E.reportRewardedVideoFinish(e),R.recordAdRewardGranted(e)
    }
    static showRewardedVideo(_a0,_a1) {
        var e=r(t().mark((function e(r,i){
            var n,d,AdService,w,T,h,f,L,_,I;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(void 0===i&&(i={

                    }),!isRewardedAdRewardsEnabled())return e.abrupt("return",!1);if(d=Date.now(),AdService=this.createRequestId("reward",r),this.lastRewardedVideoLoadFailure=!1,!c.isAppStoreRuntime()){
                        e.next=6;
                        break
                    }return e.abrupt("return",!0);
                    case 6:return R.recordAdRequest(r),E.reportRewardedPlacementClick(r),c.recordRewardedVideoPredictionClick(r),u.trackClickAdButton(r),s.track(S.REWARDED_VIDEO_REQUEST,a(((n={

                    })[A.PLACEMENT]=r,n[A.REQUEST_ID]=AdService,n[A.STAGE]="request",n),i)),w=o.beginExternalAudioInterruption(),T=l.begin(r,(function(){
                        o.endExternalAudioInterruption(w)
                    })),e.prev=13,e.next=16,c.current.showRewardedVideo(r);
                    case 16:return f=e.sent,L=f.completed,_=f.completed?"completed":f.reason,L&&c.reportRewardedVideoPrediction(r),!f.completed&&this.shouldShowLoadFailureToast(f.reason)&&(this.lastRewardedVideoLoadFailure=!0,this.notifyRewardedVideoLoadFailure()),R.recordAdResult(r,L,!L&&this.shouldShowLoadFailureToast(f.reason)),s.track(S.REWARDED_VIDEO_RESULT,a(((h={

                    })[A.PLACEMENT]=r,h[A.REQUEST_ID]=AdService,h[A.SUCCESS]=L,h[A.COMPLETED]=L,h[A.AD_RESULT]=L?"completed":"not_completed",h[A.REASON]=_,h[A.DURATION_MS]=this.elapsedMs(d),h[A.STAGE]="result",h),i)),e.abrupt("return",L);
                    case 26:return e.prev=26,e.t0=e.catch(13),console.warn("[AdService] Rewarded video failed: "+r,e.t0),this.lastRewardedVideoLoadFailure=!0,this.notifyRewardedVideoLoadFailure(),R.recordAdResult(r,!1,!0),s.track(S.REWARDED_VIDEO_RESULT,a(((I={

                    })[A.PLACEMENT]=r,I[A.REQUEST_ID]=AdService,I[A.SUCCESS]=!1,I[A.COMPLETED]=!1,I[A.AD_RESULT]="api_error",I[A.REASON]="api_error",I[A.DURATION_MS]=this.elapsedMs(d),I[A.STAGE]="result",I),i)),e.abrupt("return",!1);
                    case 34:return e.prev=34,l.end(T),o.endExternalAudioInterruption(w),e.finish(34);
                    case 38:case"end":return e.stop()
                }
            }),e,this,[[13,26,34,38]])
        })));

        return e.apply(this,arguments)
    }
    static showInterstitial(_a0,_a1) {
        var e=r(t().mark((function e(r,i){
            var o,n,d,u,l,R;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return void 0===i&&(i={

                    }),n=Date.now(),d=this.createRequestId("interstitial",r),s.track(S.INTERSTITIAL_REQUEST,a(((o={

                    })[A.PLACEMENT]=r,o[A.REQUEST_ID]=d,o[A.STAGE]="request",o),i)),e.prev=4,e.next=7,c.current.showInterstitial(r);
                    case 7:return(l=e.sent)&&E.reportNonRewardedAdImpression("interstitial"),s.track(S.INTERSTITIAL_RESULT,a(((u={

                    })[A.PLACEMENT]=r,u[A.REQUEST_ID]=d,u[A.SUCCESS]=l,u[A.AD_RESULT]=l?"shown":"not_shown",u[A.REASON]=l?"shown":"not_shown",u[A.DURATION_MS]=this.elapsedMs(n),u[A.STAGE]="result",u),i)),e.abrupt("return",l);
                    case 13:return e.prev=13,e.t0=e.catch(4),console.warn("[AdService] Interstitial failed: "+r,e.t0),s.track(S.INTERSTITIAL_RESULT,a(((R={

                    })[A.PLACEMENT]=r,R[A.REQUEST_ID]=d,R[A.SUCCESS]=!1,R[A.AD_RESULT]="api_error",R[A.REASON]="api_error",R[A.DURATION_MS]=this.elapsedMs(n),R[A.STAGE]="result",R),i)),e.abrupt("return",!1);
                    case 18:case"end":return e.stop()
                }
            }),e,this,[[4,13]])
        })));

        return e.apply(this,arguments)
    }
    static createRequestId(e,r) {
        return this.requestSerial+=1,e+"_"+r+"_"+Date.now()+"_"+this.requestSerial
    }
    static elapsedMs(e) {
        return Math.max(0,Date.now()-e)
    }
    static shouldShowLoadFailureToast(e) {
        return"not_completed"!==e
    }
    static notifyRewardedVideoLoadFailure() {
        this.rewardedVideoLoadFailureNotifier?this.rewardedVideoLoadFailureNotifier(this.rewardedVideoLoadFailureMessage):console.warn("[AdService] "+this.rewardedVideoLoadFailureMessage)
    }
}

const e = AdService;

AdService.rewardedVideoLoadFailureMessage="视频加载失败，请检查网络！",AdService.requestSerial=0,AdService.rewardedVideoLoadFailureNotifier=null,AdService.lastRewardedVideoLoadFailure=!1
