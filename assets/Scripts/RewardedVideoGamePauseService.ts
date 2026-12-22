// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RewardedVideoGamePauseService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const r = createForOfIteratorHelperLoose;
const a = cclegacy;

export class RewardedVideoGamePauseService {
    [key: string]: any;
    static [key: string]: any;
    static registerHandler(e) {
        var r=this;
        return this.handler&&this.handler!==e&&this.releasePausesForHandler(this.handler,"handler_replaced",!0),this.handler=e,function(){
            r.handler===e&&(r.handler=null),r.releasePausesForHandler(e,"handler_disposed",!0)
        }
    }
    static begin(e,r) {
        var a=this.handler;
        if(!a)return null;
        var RewardedVideoGamePauseService={
            id:++this.sessionSerial
        },t={
            token:RewardedVideoGamePauseService,handler:a,placement:e,onForcedRecovery:null!=r?r:null
        };
        try{
            a.pauseRewardedVideo(RewardedVideoGamePauseService.id,e)
        }catch(e){
            return console.warn("[RewardedVideoGamePauseService] Failed to pause battle for rewarded video.",e),this.runForcedRecovery(t),null
        }return this.activePauses.set(RewardedVideoGamePauseService.id,t),RewardedVideoGamePauseService
    }
    static end(e) {
        e&&this.release(e.id,"ad_settled",!1)
    }
    static recoverFromBattleInteraction() {
        var e=this.handler;
        if(!e)return!1;
        var a=Array.from(this.activePauses.values()).filter((function(r){
            return r.handler===e
        })).map((function(e){
            return e.token.id
        }));
        if(0===a.length)return!1;
        for(var RewardedVideoGamePauseService,t=r(a); !(RewardedVideoGamePauseService=t()).done;
        ){
            var i=RewardedVideoGamePauseService.value;
            this.release(i,"battle_interaction",!0)
        }return!0
    }
    static releasePausesForHandler(e,a,RewardedVideoGamePauseService) {
        for(var t,i=Array.from(this.activePauses.values()).filter((function(r){
            return r.handler===e
        })).map((function(e){
            return e.token.id
        })),o=r(i); !(t=o()).done;
        ){
            var s=t.value;
            this.release(s,a,RewardedVideoGamePauseService)
        }
    }
    static release(e,r,a) {
        var RewardedVideoGamePauseService=this.activePauses.get(e);
        if(RewardedVideoGamePauseService){
            this.activePauses.delete(e);
            try{
                RewardedVideoGamePauseService.handler.resumeRewardedVideo(e)
            }catch(e){
                console.warn("[RewardedVideoGamePauseService] Failed to resume battle after "+r+".",e)
            }a&&this.runForcedRecovery(RewardedVideoGamePauseService)
        }
    }
    static runForcedRecovery(e) {
        try{
            null==e.onForcedRecovery||e.onForcedRecovery()
        }catch(e){
            console.warn("[RewardedVideoGamePauseService] Forced rewarded-video recovery failed.",e)
        }
    }
}

const e = RewardedVideoGamePauseService;

RewardedVideoGamePauseService.handler=null,RewardedVideoGamePauseService.sessionSerial=0,RewardedVideoGamePauseService.activePauses=new Map
