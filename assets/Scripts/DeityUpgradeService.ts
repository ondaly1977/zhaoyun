// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DeityUpgradeService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BATTLE_DEITY_OPTIONS } from './BattleDeitySelectionData';
import { normalizeBattleDeityId, normalizeBattleDeityLevel, getBattleDeityMaxLevel, getBattleDeityUpgradeCost } from './BattleDeityUpgradeData';
import { isDeityUpgradeSystemEnabled } from './ReleaseFeatureFlags';
import { GlobalEventBus } from './EventBus';
import { Coin2Service } from './Coin2Service';
import { PlayerSaveService } from './PlayerSaveService';

const t = createForOfIteratorHelperLoose;
const r = extendsHelper;
const n = cclegacy;
const i = BATTLE_DEITY_OPTIONS;
const l = normalizeBattleDeityId;
const u = normalizeBattleDeityLevel;
const v = getBattleDeityMaxLevel;
const a = getBattleDeityUpgradeCost;
const s = isDeityUpgradeSystemEnabled;
const c = GlobalEventBus;
const o = Coin2Service;
const y = PlayerSaveService;

var d = "deity-levels:changed";
var f = "cdyyg_deity_levels_v1";

function D(){return{version:1,levelsByDeityId:{}}}
function g(e){var t=e,r={};if(null!=t&&t.levelsByDeityId&&"object"==typeof t.levelsByDeityId)for(var n=0,i=Object.entries(t.levelsByDeityId);n<i.length;n++){var v=i[n],a=v[0],s=v[1],c=l(a);if(c){var o=u(Number(s));o>1&&(r[c]=o)}}return{version:Math.max(0,Math.floor(Number(null==t?void 0:t.version)||1)),levelsByDeityId:r}}
function B(){var e=g(y.readPermanent(f,D));return e.version<1&&(e.version=1,I(e)),e}
function I(e){y.writePermanent(f,g(e))}
function h(e){c.emit(d,r({},e))}

export const DEITY_LEVELS_CHANGED_EVENT = "deity-levels:changed";

export class DeityUpgradeService {
    [key: string]: any;
    static [key: string]: any;
    static getLevel(e) {
        var t,r=l(e);
        if(!r)return 1;
        var n=B();
        return u(null!=(t=n.levelsByDeityId[r])?t:1)
    }
    static getLevels() {
        for(var e,r=B(),n={

        },l=t(i); !(e=l()).done;
        ){
            var v,a=e.value;
            n[a.id]=u(null!=(v=r.levelsByDeityId[a.id])?v:1)
        }return n
    }
    static getSavedLevels() {
        return r({

        },B().levelsByDeityId)
    }
    static setLevels(e,t) {
        void 0===t&&(t=!0);
        for(var n={
            version:1,levelsByDeityId:{

            }
        },i=0,v=Object.entries(e); i<v.length;
        i++){
            var a=v[i],s=a[0],c=a[1],o=l(s);
            if(o){
                var y=u(c);
                y>1&&(n.levelsByDeityId[o]=y)
            }
        }return I(n),t&&h(n.levelsByDeityId),r({

        },n.levelsByDeityId)
    }
    static mergeLevels(e,t) {
        void 0===t&&(t=!0);
        for(var n=B(),i=!1,v=0,a=Object.entries(e); v<a.length;
        v++){
            var s,c=a[v],o=c[0],y=c[1],d=l(o);
            if(d){
                var f=u(y);
                f>u(null!=(s=n.levelsByDeityId[d])?s:1)&&(n.levelsByDeityId[d]=f,i=!0)
            }
        }return i&&(I(n),t&&h(n.levelsByDeityId)),r({

        },n.levelsByDeityId)
    }
    static getLevelScore(e) {
        return void 0===e&&(e=this.getSavedLevels()),Object.values(e).reduce((function(e,t){
            return e+u(t)
        }),0)
    }
    static canUpgrade(e) {
        var t=l(e);
        if(!t||!s())return!1;
        var r=this.getLevel(t);
        if(r>=v())return!1;
        var n=a(t,r);
        return null!==n&&o.getCurrent()>=n
    }
    static hasUpgradeableDeity() {
        if(!s())return!1;
        var e=o.getCurrent(),t=this.getLevels();
        return i.some((function(r){
            var n=u(t[r.id]),i=a(r.id,n);
            return null!==i&&n<v()&&e>=i
        }))
    }
    static upgrade(e) {
        var t,r=l(e);
        if(!r)return this.createResult(!1,"invalid_deity",null,1,null);
        var n=this.getLevel(r);
        if(!s())return this.createResult(!1,"disabled",r,n,a(r,n));
        var i=B(),c=u(null!=(t=i.levelsByDeityId[r])?t:1);
        if(c>=v())return this.createResult(!1,"max",r,c,null);
        var y=a(r,c);
        if(null===y)return this.createResult(!1,"max",r,c,null);
        if(!o.spend(y))return this.createResult(!1,"insufficient_coin2",r,c,y);
        var d=u(c+1);
        return i.levelsByDeityId[r]=d,I(i),h(i.levelsByDeityId),this.createResult(!0,"upgraded",r,d,a(r,d))
    }
    static createResult(e,t,r,n,i) {
        var l=u(n);
        return{
            success:e,status:t,deityId:r,level:l,nextLevel:Math.min(v(),l+1),cost:i,coin2:o.getCurrent()
        }
    }
}

const e = DeityUpgradeService;
