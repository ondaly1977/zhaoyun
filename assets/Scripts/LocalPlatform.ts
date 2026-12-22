// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LocalPlatform.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy } from 'cc';

const e = asyncToGenerator;
const n = regeneratorRuntime;
const t = cclegacy;

export class LocalPlatform {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.name="local",this.capabilities={
            rewardedVideo:!1,interstitial:!1,sidebar:!1,shortcut:!1,gameClub:!1,realtimeLog:!1,preferredFps:!1,keepScreenOn:!1,gc:!1,analytics:!1,share:!1,feedDirect:!1,feedSubscribe:!1,feedData:!1
        }
    }
    init() {

    }
    getLaunchInfo() {
        return{

        }
    }
    getFeedLaunchInfo() {
        return{
            isFeedDirect:!1,channel:"unknown",status:"unknown"
        }
    }
    onFeedDirectStatusChange(r) {
        return r(this.getFeedLaunchInfo()),function(){

        }
    }
    isFromSidebar() {
        return!1
    }
    setPreferredFramesPerSecond(r,e) {

    }
    setKeepScreenOn(r,e) {

    }
    getWindowInfo() {
        return null
    }
    reportStartupInteractive(r) {

    }
    triggerGC(r) {

    }
    logRealtime(r,e,n,t) {
        void 0===t&&(t={

        }),"warn"===r?console.warn("[LocalPlatform]["+e+"] "+n,t):"error"===r&&console.error("[LocalPlatform]["+e+"] "+n,t)
    }
    showRewardedVideo(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        completed:!0
                    });
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    showInterstitial(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",!1);
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    shareAppMessage(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",!0);
                    case 2:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    navigateToSidebar() {
        var r=e(n().mark((function r(){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",!1);
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    checkDesktopShortcut() {
        var r=e(n().mark((function r(){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        supported:!1,exists:!1,reason:"local"
                    });
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    addDesktopShortcut() {
        var r=e(n().mark((function r(){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        success:!1,reason:"local"
                    });
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    createGameClubButton(r) {
        return null
    }
    checkFeedSubscribeStatus(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        supported:!1,subscribed:!1,reason:"local"
                    });
                    case 2:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    requestFeedSubscribe(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        success:!1,reason:"local"
                    });
                    case 2:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    storeFeedData(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        success:!1,reason:"local"
                    });
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    getFeedData(_a0) {
        var r=e(n().mark((function r(e){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",{
                        success:!1,reason:"local"
                    });
                    case 1:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
    trackEvent(r,e) {

    }
    reportPartnerRoleLevel(r) {

    }
    checkSensitiveText(_a0,_a1) {
        var r=e(n().mark((function r(e,t){
            return n().wrap((function(r){
                for(; ;
                )switch(r.prev=r.next){
                    case 0:return r.abrupt("return",!0);
                    case 2:case"end":return r.stop()
                }
            }),r)
        })));

        return r.apply(this,arguments)
    }
}

const r = LocalPlatform;
