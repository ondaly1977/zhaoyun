// @ts-nocheck
// 逆向生成自 chunks:///_virtual/AnalyticsSDK.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { ANALYTICS_EVENTS, ANALYTICS_PARAMS } from './AnalyticsKeys';
import { PlatformSDK } from './PlatformSDK';
import { DirectPlayActivationService } from './DirectPlayActivationService';

const n = extendsHelper;
const e = cclegacy;
const i = ANALYTICS_EVENTS;
const c = ANALYTICS_PARAMS;
const a = PlatformSDK;
const r = DirectPlayActivationService;

var s = i;
var o = c;

export class AnalyticsSDK {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        try{
            if(r.isBusinessActionBlocked())return;
            if(this.initialized)return;
            this.initialized=!0,this.track(s.APP_START)
        }catch(t){
            console.warn("[AnalyticsSDK] init failed",t)
        }
    }
    static track(t,e) {
        void 0===e&&(e={

        });
        try{
            if(r.isBusinessActionBlocked())return;
            this.initialized||t===s.APP_START||this.init();
            var i=this.cleanParams(n({

            },this.createCommonParams(),e));
            a.current.trackEvent(t,i)
        }catch(n){
            console.warn("[AnalyticsSDK] track failed: "+t,n)
        }
    }
    static createCommonParams() {
        var t,n=a.current,e=n.getLaunchInfo(),i=n.getFeedLaunchInfo();
        return(t={

        })[o.PLATFORM]=n.name,t[o.LAUNCH_SCENE]=e.scene,t[o.FROM_SIDEBAR]=n.isFromSidebar(),t[o.IS_FEED_DIRECT]=i.isFeedDirect,t[o.FEED_GAME_SCENE]=i.feedGameScene,t[o.FEED_GAME_EXTRA]=i.feedGameExtra,t[o.FEED_GAME_CONTENT_ID]=i.feedGameContentId,t[o.FEED_GAME_CHANNEL]=i.feedGameChannel,t[o.FEED_CHANNEL]=i.channel,t[o.FEED_STATUS]=i.status,t
    }
    static cleanParams(t) {
        var n={

        };
        return Object.keys(t).forEach((function(e){
            var i=t[e];
            void 0!==i&&(n[e]=i)
        })),n
    }
}

const t = AnalyticsSDK;
