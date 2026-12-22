// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimeUnitStatsResolver.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { resolveHeroCombatStats, resolveFallbackHeroCombatStats } from './HeroCombatStatsResolver';
import { getHeroWeaponAttackBonus, getHeroWeaponSecondaryStats } from './HeroWeaponStats';

const e = cclegacy;
const a = resolveHeroCombatStats;
const r = resolveFallbackHeroCombatStats;
const o = getHeroWeaponAttackBonus;
const n = getHeroWeaponSecondaryStats;

export class BattleRuntimeUnitStatsResolver {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.heroStatsFallbackWarnings=new Set,this.heroCombatStatsCache=new Map,this.heroWeaponAttackBonusCache=new Map,this.heroWeaponSecondaryStatsCache=new Map,this.deps=t
    }
    getAttack(t) {
        var e,a,r,o,n=t.attack;
        this.deps.isHeroComposeAttacker(t)&&(n=null!=(a=null==(r=this.getHeroCombatStatsForUnit(t))?void 0:r.attack)?a:n,n+=this.getHeroWeaponAttackBonusForUnit(t));
        ("player"===t.side&&(n*=this.deps.getPlayerAttackMultiplier(t)),(null!=(e=t.weakenTimer)?e:0)>0)&&(n*=null!=(o=t.weakenDamageMultiplier)?o:1);
        return n
    }
    getRange(t) {
        var e,a,r,o=t.range;
        this.deps.isHeroComposeAttacker(t)&&(o=null!=(e=null==(a=this.getHeroCombatStatsForUnit(t))?void 0:a.range)?e:o,o+=Math.max(0,null!=(r=this.getHeroWeaponSecondaryStatsForUnit(t).rangeCells)?r:0));
        return"player"===t.side&&(o+=this.deps.getPlayerRangeBonus()),Math.max(.1,o)
    }
    getAttackSpeed(t) {
        var e,a,r,o=Math.max(.01,t.attackSpeed);
        this.deps.isHeroComposeAttacker(t)&&(o=null!=(e=null==(a=this.getHeroCombatStatsForUnit(t))?void 0:a.attackSpeed)?e:o,o*=1+Math.max(0,null!=(r=this.getHeroWeaponSecondaryStatsForUnit(t).attackSpeedPercent)?r:0)/100);
        return"player"===t.side&&(o*=this.deps.getPlayerAttackSpeedMultiplier()),Math.max(.01,o)
    }
    getAttackType(t) {
        var e,a,r,o;
        return this.deps.isHeroComposeAttacker(t)?null!=(a=null!=(r=null==(o=this.getHeroCombatStatsForUnit(t))?void 0:o.attackType)?r:t.attackType)?a:"single":null!=(e=t.attackType)?e:"single"
    }
    getPierceCount(t) {
        var e;
        if(this.deps.isHeroComposeAttacker(t)){
            var a,r,o,n,s=null!=(a=null!=(r=null==(o=this.getHeroCombatStatsForUnit(t))?void 0:o.pierceCount)?r:t.pierceCount)?a:0,i=Math.max(0,Math.floor(null!=(n=this.getHeroWeaponSecondaryStatsForUnit(t).pierceBonus)?n:0));
            return Math.max(0,s+i)
        }return Math.max(0,null!=(e=t.pierceCount)?e:0)
    }
    getSplashRadius(t) {
        var e;
        if(this.deps.isHeroComposeAttacker(t)){
            var a,r,o,n,s=null!=(a=null!=(r=null==(o=this.getHeroCombatStatsForUnit(t))?void 0:o.splashRadius)?r:t.splashRadius)?a:0,i=Math.max(0,null!=(n=this.getHeroWeaponSecondaryStatsForUnit(t).splashRadiusCells)?n:0);
            return Math.max(0,s+i)
        }return Math.max(0,null!=(e=t.splashRadius)?e:0)
    }
    getCritChance(t) {
        var e;
        if(this.deps.isHeroComposeAttacker(t)){
            var a,r,o,n,s=null!=(a=null!=(r=null==(o=this.getHeroCombatStatsForUnit(t))?void 0:o.critChance)?r:t.critChance)?a:0,i=Math.max(0,null!=(n=this.getHeroWeaponSecondaryStatsForUnit(t).critChancePercent)?n:0)/100;
            return Math.max(0,Math.min(1,s+i))
        }return Math.max(0,Math.min(1,null!=(e=t.critChance)?e:0))
    }
    getCritMultiplier(t) {
        var e;
        if(this.deps.isHeroComposeAttacker(t)){
            var a,r,o,n,s=null!=(a=null!=(r=null==(o=this.getHeroCombatStatsForUnit(t))?void 0:o.critMultiplier)?r:t.critMultiplier)?a:1,i=Math.max(0,null!=(n=this.getHeroWeaponSecondaryStatsForUnit(t).critDamagePercent)?n:0)/100;
            return Math.max(1,s+i)
        }return Math.max(1,null!=(e=t.critMultiplier)?e:1)
    }
    getHeroWeaponAttackBonusForUnit(t) {
        var e=this.getHeroWeaponIdForUnit(t),a=this.heroWeaponAttackBonusCache.get(e);
        if(void 0!==a)return a;
        var r=o(e||null);
        return this.heroWeaponAttackBonusCache.set(e,r),r
    }
    getHeroWeaponSecondaryStatsForUnit(t) {
        var e=this.getHeroWeaponIdForUnit(t),a=this.heroWeaponSecondaryStatsCache.get(e);
        if(a)return a;
        var r=n(e||null);
        return this.heroWeaponSecondaryStatsCache.set(e,r),r
    }
    getHeroWeaponIdForUnit(t) {
        var e,a=this.deps.getHeroComposeGroupIdByUnit(t.uid);
        return a&&null!=(e=this.deps.getHeroComposeWeapon(a))?e:""
    }
    getHeroCombatStatsForUnit(t) {
        var e=this.deps.getHeroComposeHeroUnitIdByUnit(t.uid);
        if(!e)return null;
        var o,n=this.deps.getHeroComposeGroupIdByUnit(t.uid),s=n?this.deps.getHeroComposeLevel(n):1,i=e+":"+s;
        if(this.heroCombatStatsCache.has(i))return null!=(o=this.heroCombatStatsCache.get(i))?o:null;
        try{
            var l=a(this.deps.configs,e,s);
            return this.heroCombatStatsCache.set(i,l),l
        }catch(t){
            var u=r(e,s);
            return this.warnHeroStatsResolveFailed(e,t,!!u),this.heroCombatStatsCache.set(i,u),u
        }
    }
    warnHeroStatsResolveFailed(t,e,a) {
        if(!this.heroStatsFallbackWarnings.has(t)){
            this.heroStatsFallbackWarnings.add(t);
            var r=e instanceof Error?e.message:""+e,o=a?"using fallback stats":"no fallback stats";
            console.warn("[BattleRuntimeUnitStatsResolver] Hero combat config resolve failed, "+o+" hero="+t+" reason="+r)
        }
    }
}

const t = BattleRuntimeUnitStatsResolver;
