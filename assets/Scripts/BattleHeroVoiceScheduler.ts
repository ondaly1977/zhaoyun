// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroVoiceScheduler.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { AudioManager } from './AudioManager';

const t = cclegacy;
const n = AudioManager;

export class BattleHeroVoiceScheduler {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t;
        this.active=!1,this.elapsedSeconds=0,this.nextVoiceInSeconds=0,this.lastHeroUnitId=null,this.lastPlayedSecondsByHero=new Map,this.random=void 0,this.deps=e,this.random=null!=(t=e.random)?t:Math.random
    }
    start() {
        this.active=!0,this.elapsedSeconds=0,this.lastHeroUnitId=null,this.lastPlayedSecondsByHero.clear(),this.nextVoiceInSeconds=this.randomRange(25,40)
    }
    stop(e) {
        void 0===e&&(e=!1),this.active=!1,this.nextVoiceInSeconds=0,e&&n.stopHeroVoice()
    }
    update(e) {
        if(this.active){
            var t=Math.max(0,e);
            this.elapsedSeconds+=t,this.nextVoiceInSeconds-=t,this.nextVoiceInSeconds>0||(this.tryPlayIdleVoice(),this.scheduleNextVoice())
        }
    }
    tryPlayIdleVoice() {
        if(n.canPlayHeroIdleVoice()){
            var e=this.getEligibleHeroUnitIds();
            if(0!==e.length){
                var t=e[Math.floor(this.random()*e.length)];
                n.playHeroIdleVoice(t)&&(this.lastHeroUnitId=t,this.lastPlayedSecondsByHero.set(t,this.elapsedSeconds))
            }
        }
    }
    getEligibleHeroUnitIds() {
        var e=this,t=Array.from(new Set(this.deps.getActiveHeroUnitIds().map((function(e){
            return e.trim()
        })).filter((function(e){
            return e.length>0
        })))).filter((function(t){
            var i;
            if(!n.hasHeroIdleVoice(t))return!1;
            var o=null!=(i=e.lastPlayedSecondsByHero.get(t))?i:-Number.POSITIVE_INFINITY;
            return e.elapsedSeconds-o>=90
        }));
        if(t.length<=1||!this.lastHeroUnitId)return t;
        var i=t.filter((function(t){
            return t!==e.lastHeroUnitId
        }));
        return i.length>0?i:t
    }
    scheduleNextVoice() {
        this.nextVoiceInSeconds=this.randomRange(30,45)
    }
    randomRange(e,t) {
        return e+this.random()*(t-e)
    }
}

const e = BattleHeroVoiceScheduler;
