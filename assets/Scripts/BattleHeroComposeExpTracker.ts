// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleHeroComposeExpTracker.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;

var n = 5;
var l = n;
var o = [12,30,60,100,100];
var a = [12,30,60,100,120,120,120,120,120,120,120,120,120,120,120];

function u(e,t){var r=t<=n?o:a;return r[Math.min(r.length-1,Math.max(0,Math.floor(e)-1))]}

export const getHeroComposeExpRequirement = u;

export const HERO_COMPOSE_MAINLINE_MAX_LEVEL = 5;

export const HERO_COMPOSE_HUAGUOSHAN_MAX_LEVEL = n;

export const HERO_COMPOSE_MAX_LEVEL = n;

export const HERO_COMPOSE_HERO_CHAR_FEED_EXP = 20;

export const HERO_COMPOSE_MAINLINE_EXP_REQUIREMENTS = [12,30,60,100,100];

export const HERO_COMPOSE_EXP_REQUIREMENTS = [12,30,60,100,120,120,120,120,120,120,120,120,120,120,120];

export class BattleHeroComposeExpTracker {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        void 0===e&&(e=function(){
            return n
        }),this.expByGroup=new Map,this.getMaxLevel=e
    }
    clear() {
        this.expByGroup.clear()
    }
    get(e) {
        var t=this.expByGroup.get(e);
        return t?{
            level:t.level,currentExp:t.exp,nextLevelExp:this.getRequirement(t.level)
        }:{
            level:1,currentExp:0,nextLevelExp:a[0]
        }
    }
    awardKillExp(e,t) {
        var r=this.getKillExp(t);
        return this.awardFlatExp(e,r)
    }
    awardFlatExp(e,t) {
        var r=Math.max(0,Math.floor(t));
        if(r<=0)return!1;
        var n=this.getOrCreateState(e),l=n.level,o=this.resolveMaxLevel();
        if(n.level>=o)return n.exp=Math.min(n.exp,this.getRequirement(o)),!1;
        for(n.exp+=r; n.level<o;
        ){
            var a=this.getRequirement(n.level);
            if(n.exp<a)return n.level>l;
            n.exp-=a,n.level+=1
        }return n.level>l
    }
    retainGroups(e,r) {
        for(var n,l=t(this.expByGroup.keys()); !(n=l()).done;
        ){
            var o=n.value;
            e.has(o)||null!=r&&r(o)||this.expByGroup.delete(o)
        }
    }
    getOrCreateState(e) {
        var t=this.expByGroup.get(e);
        return t||(t={
            level:1,exp:0
        },this.expByGroup.set(e,t)),t
    }
    getKillExp(e) {
        return"妖"===e.monsterLabel||"鬼"===e.monsterLabel?5:"精"===e.monsterLabel?3:1
    }
    getRequirement(e) {
        return u(e,this.resolveMaxLevel())
    }
    resolveMaxLevel() {
        var e=Math.floor(Number(this.getMaxLevel())||n);
        return Math.max(1,Math.min(l,e))
    }
}

const e = BattleHeroComposeExpTracker;
