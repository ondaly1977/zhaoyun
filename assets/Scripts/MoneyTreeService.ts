// @ts-nocheck
// 逆向生成自 chunks:///_virtual/MoneyTreeService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, game, Game } from 'cc';
import { isMoneyTreeEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { DirectPlayActivationService } from './DirectPlayActivationService';
import { scheduleRuntimeDelay } from './RuntimeTimer';
import { CoinService } from './CoinService';
import { PlayerSaveService } from './PlayerSaveService';

const e = cclegacy;
const i = game;
const s = Game;
const a = isMoneyTreeEnabled;
const n = GlobalEventBus;
const o = DirectPlayActivationService;
const r = scheduleRuntimeDelay;
const h = CoinService;
const l = PlayerSaveService;

var c;
var d = "cdyyg_money_tree_v1";
var u = 900;
var m = "money-tree:changed";

function g(){return{progressSeconds:u,eligible:!0,hasShaken:!1,pendingReward:0,claimedDay:l.todayKey(),todayClaimedCoins:0,lastSavedAt:Date.now()}}

export const MONEY_TREE_CHANGED_EVENT = "money-tree:changed";

export class MoneyTreeService {
    [key: string]: any;
    static [key: string]: any;
    static init() {
        var t,e,n,r,h,c,m;
        !a()||o.isBusinessActionBlocked()||this.initialized||(this.initialized=!0,this.state=(t=l.readPermanent(d,null),e=Math.max(0,Math.min(u,Number(null==t?void 0:t.progressSeconds)||0)),n=!0===(null==t?void 0:t.hasShaken),r=Math.max(0,Math.floor(Number(null==t?void 0:t.pendingReward)||0)),h=r<=0&&(!n||!0===(null==t?void 0:t.eligible)||e>=u),c=l.todayKey(),m=("string"==typeof(null==t?void 0:t.claimedDay)?t.claimedDay:c)===c?Math.max(0,Math.floor(Number(null==t?void 0:t.todayClaimedCoins)||0)):0,{
            progressSeconds:h?u:e,eligible:h,hasShaken:n,pendingReward:r,claimedDay:c,todayClaimedCoins:m,lastSavedAt:Math.max(0,Math.floor(Number(null==t?void 0:t.lastSavedAt)||Date.now()))
        }),this.active=!0,this.lastTickAt=Date.now(),this.lastPersistAt=this.lastTickAt,i.on(s.EVENT_HIDE,this.onGameHide),i.on(s.EVENT_SHOW,this.onGameShow),"undefined"!=typeof document&&document.addEventListener("visibilitychange",this.onDocumentVisibilityChange),this.scheduleTick())
    }
    static getSnapshot() {
        if(!a()||o.isBusinessActionBlocked())return{
            eligible:!1,progressSeconds:0,remainingSeconds:u,pendingReward:0,todayClaimedCoins:0
        };
        this.init(),this.resetDailyClaimIfNeeded()&&this.persist(!0);
        var t=this.state.eligible?u:Math.max(0,Math.min(u,Math.floor(this.state.progressSeconds)));
        return{
            eligible:this.state.eligible,progressSeconds:t,remainingSeconds:this.state.eligible?0:Math.max(0,u-t),pendingReward:this.state.pendingReward,todayClaimedCoins:this.state.todayClaimedCoins
        }
    }
    static resetRuntimeStateForTest() {
        this.state=g(),this.active=!0,this.lastTickAt=Date.now(),this.lastPersistAt=this.lastTickAt,this.emitChanged()
    }
    static startShake() {
        if(!a()||o.isBusinessActionBlocked())return{
            success:!1,message:"功能暂未开放",snapshot:this.getSnapshot()
        };
        this.init(),this.resetDailyClaimIfNeeded(),this.settleOnlineTime();
        var t=this.getSnapshot();
        if(!t.eligible||t.pendingReward>0)return{
            success:!1,message:"当前没有可摇次数",snapshot:t
        };
        var e=this.createWeightedReward();
        return this.state.eligible=!1,this.state.pendingReward=e,this.persist(!0),this.emitChanged(),{
            success:!0,reward:e,snapshot:this.getSnapshot()
        }
    }
    static claimPendingReward(t) {
        if(void 0===t&&(t=1),!a()||o.isBusinessActionBlocked())return{
            success:!1,message:"功能暂未开放",snapshot:this.getSnapshot()
        };
        this.init(),this.resetDailyClaimIfNeeded();
        var e=this.state.pendingReward;
        if(e<=0)return{
            success:!1,message:"没有待领取的金币",snapshot:this.getSnapshot()
        };
        var i=e*Math.max(1,Math.floor(t));
        this.state.pendingReward=0,this.state.eligible=!1,this.state.progressSeconds=0,this.state.hasShaken=!0,this.state.claimedDay=l.todayKey(),this.state.todayClaimedCoins+=i;
        var s=h.add(i);
        return this.persist(!0),this.emitChanged(),{
            success:!0,reward:i,coinBalance:s,snapshot:this.getSnapshot()
        }
    }
    static skipCooldown() {
        return!a()||o.isBusinessActionBlocked()?{
            success:!1,message:"功能暂未开放",snapshot:this.getSnapshot()
        }:(this.init(),this.resetDailyClaimIfNeeded(),this.state.pendingReward>0?{
            success:!1,message:"请先领取本次金币",snapshot:this.getSnapshot()
        }:(this.state.eligible=!0,this.state.progressSeconds=u,this.persist(!0),this.emitChanged(),{
            success:!0,snapshot:this.getSnapshot()
        }))
    }
    static scheduleTick() {
        var t,e=this;
        null==(t=this.tickHandle)||t.cancel(),this.tickHandle=r((function(){
            e.tickHandle=null,e.tick(),e.scheduleTick()
        }),1)
    }
    static tick() {
        if(!o.isBusinessActionBlocked()){
            var t=this.settleOnlineTime();
            Date.now()-this.lastPersistAt>=5e3&&this.persist(),t&&this.emitChanged()
        }
    }
    static settleOnlineTime() {
        var t=Date.now();
        if(!this.lastTickAt)return this.lastTickAt=t,!1;
        var e=Math.max(0,Math.min(30,(t-this.lastTickAt)/1e3));
        if(this.lastTickAt=t,!this.active||this.state.eligible||this.state.pendingReward>0||e<=0)return!1;
        var i=Math.floor(this.state.progressSeconds);
        return this.state.progressSeconds=Math.min(u,this.state.progressSeconds+e),this.state.progressSeconds>=u&&(this.state.eligible=!0),this.state.eligible||Math.floor(this.state.progressSeconds)!==i
    }
    static resetDailyClaimIfNeeded() {
        var t=l.todayKey();
        return this.state.claimedDay!==t&&(this.state.claimedDay=t,this.state.todayClaimedCoins=0,!0)
    }
    static persist(t) {
        void 0===t&&(t=!1);
        var e=Date.now();
        !t&&e-this.lastPersistAt<5e3||(this.state.lastSavedAt=e,l.writePermanent(d,this.state),this.lastPersistAt=e)
    }
    static emitChanged() {
        n.emit(m,this.getSnapshot())
    }
    static createWeightedReward() {
        var t=Math.random();
        return t<.45?30+Math.floor(30*Math.random()):t<.75?60+Math.floor(30*Math.random()):t<.95?90+Math.floor(20*Math.random()):110+Math.floor(11*Math.random())
    }
}

const t = MoneyTreeService;

c=MoneyTreeService,MoneyTreeService.onlineSecondsPerChance=u,MoneyTreeService.initialized=!1,MoneyTreeService.active=!0,MoneyTreeService.state=g(),MoneyTreeService.lastTickAt=0,MoneyTreeService.lastPersistAt=0,MoneyTreeService.tickHandle=null,MoneyTreeService.onGameHide=function(){o.isBusinessActionBlocked()||(c.settleOnlineTime(),c.active=!1,c.persist(!0))},MoneyTreeService.onGameShow=function(){o.isBusinessActionBlocked()||(c.active=!0,c.lastTickAt=Date.now())},MoneyTreeService.onDocumentVisibilityChange=function(){"undefined"!=typeof document&&("hidden"===document.visibilityState?c.onGameHide():c.onGameShow())}
