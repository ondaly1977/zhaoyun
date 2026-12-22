// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleCombatSystem.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { HAMMER_STUN_SECONDS, HAMMER_SPAWN_ZONE_DAMAGE_MULTIPLIER, MONSTER_KILL_RICE_REWARD, HAMMER_STUN_CHANCE, HAMMER_LEVEL6_STUN_CHANCE_BONUS, HAMMER_SPLASH_RADIUS } from './BattleConstants';
import { BattleEvents } from './BattleEvents';
import { HERO_RHYTHM_PROFILES, HERO_RHYTHM_DEFAULT_TARGET_POLL_SECONDS, HERO_RHYTHM_DEFAULT_REST_MIN_SECONDS, HERO_RHYTHM_HIT_DELAY_SECONDS_SCALE } from './HeroAttackRhythmProfiles';
import { applyMonsterKnockbackResistance, applyMonsterStunResistance } from './BattleMonsterControlResistance';
import { getHeroWeaponControlDurationBonus, getHeroWeaponSplashDamageMultiplier, getHeroWeaponBossDamageMultiplier } from './HeroWeaponStats';

const e = createForOfIteratorHelperLoose;
const i = extendsHelper;
const a = cclegacy;
const n = HAMMER_STUN_SECONDS;
const s = HAMMER_SPAWN_ZONE_DAMAGE_MULTIPLIER;
const r = MONSTER_KILL_RICE_REWARD;
const o = HAMMER_STUN_CHANCE;
const h = HAMMER_LEVEL6_STUN_CHANCE_BONUS;
const l = HAMMER_SPLASH_RADIUS;
const c = BattleEvents;
const d = HERO_RHYTHM_PROFILES;
const p = HERO_RHYTHM_DEFAULT_TARGET_POLL_SECONDS;
const g = HERO_RHYTHM_DEFAULT_REST_MIN_SECONDS;
const m = HERO_RHYTHM_HIT_DELAY_SECONDS_SCALE;
const u = applyMonsterKnockbackResistance;
const M = applyMonsterStunResistance;
const f = getHeroWeaponControlDurationBonus;
const v = getHeroWeaponSplashDamageMultiplier;
const y = getHeroWeaponBossDamageMultiplier;

var k = 1/30;
var H = new Set(["hero_wukong","hero_di_bajie","hero_di_shaseng","hero_di_weizheng"]);
var S = new Set(["hero_hgs_tangseng"]);

export class BattleCombatSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(t,e) {
        var i=this;
        this.disposeHeroHammerShockwave=void 0,this.pendingHammerAttacks=[],this.pendingBasicMeleeAttacks=[],this.pendingBowAttacks=[],this.pendingHeroRhythmHits=[],this.heroRhythmStates=new Map,this.heroDiOrbitCooldowns=new Map,this.allTargetMonsters=[],this.playerTargetMonsters=[],this.enemyTargetMonsters=[],this.remainingRouteDistanceByMonsterUid=new Map,this.pierceCandidates=[],this.attackDamageResultScratch={
            damage:0,critical:!1
        },this.heroNoTargetDiagnosticTimes=new Map,this.heroAttackDiagnosticLoggedUids=new Set,this.frameAttackStartCount=0,this.framePendingHitWork=0,this.attackBudgetDeniedTotal=0,this.pendingHitBudgetDeniedTotal=0,this.burnDamageSource={
            uid:0,configId:"unit_bow_lv6_burn",side:"player",type:"bow_burn",unitClass:"summon",level:6,hp:1,maxHp:1,attack:1,range:99,attackSpeed:1,moveSpeed:0,cell:{
                x:0,y:0
            },position:{
                x:0,y:0
            },attackTimer:0
        },this.elapsedSeconds=0,this.deps=t,this.events=e,this.disposeHeroHammerShockwave=this.events.on(c.HeroHammerShockwave,(function(t){
            i.applyHeroHammerShockwave(t)
        }))
    }
    dispose() {
        this.disposeHeroHammerShockwave()
    }
    reset() {
        this.pendingHammerAttacks.length=0,this.pendingBasicMeleeAttacks.length=0,this.pendingBowAttacks.length=0,this.pendingHeroRhythmHits.length=0,this.heroRhythmStates.clear(),this.heroDiOrbitCooldowns.clear(),this.allTargetMonsters.length=0,this.playerTargetMonsters.length=0,this.enemyTargetMonsters.length=0,this.remainingRouteDistanceByMonsterUid.clear(),this.pierceCandidates.length=0,this.heroNoTargetDiagnosticTimes.clear(),this.heroAttackDiagnosticLoggedUids.clear(),this.elapsedSeconds=0,this.frameAttackStartCount=0,this.framePendingHitWork=0,this.attackBudgetDeniedTotal=0,this.pendingHitBudgetDeniedTotal=0
    }
    update(t) {
        this.elapsedSeconds+=t,this.frameAttackStartCount=0,this.framePendingHitWork=0,this.remainingRouteDistanceByMonsterUid.clear(),this.rebuildMonsterTargetLists(),this.updateBurningMonsters(t),this.updateUnitAttacks(t),this.updatePendingBasicMeleeAttacks(t),this.updatePendingHammerAttacks(t),this.updatePendingBowAttacks(t),this.updatePendingHeroRhythmHits(t)
    }
    getRuntimeMetrics() {
        return{
            pendingCombatHitCount:this.pendingBasicMeleeAttacks.length+this.pendingHammerAttacks.length+this.pendingBowAttacks.length+this.pendingHeroRhythmHits.length,attackBudgetDeniedTotal:this.attackBudgetDeniedTotal,pendingHitBudgetDeniedTotal:this.pendingHitBudgetDeniedTotal
        }
    }
    damageCore(t,e,i) {
        var a="boss"===i.monsterLabel||"monster_boss_001"===i.configId,n="monster"===i.side?"player"===t.side&&this.deps.shouldPreventPlayerCoreDamage()?0:!0===i.coreDefeatOnReach?t.hp:Math.min(Math.max(1,a?1:i.attack),t.hp):Math.max(0,e);
        t.hp=Math.max(0,t.hp-n),this.events.emit(c.CoreDamaged,{
            core:t,damage:n,attacker:i
        }),"monster"===i.side&&this.deps.removeUnit(i.uid)
    }
    applyDirectDamage(t,e,i,a,n) {
        void 0===n&&(n=!1);
        var s=this.resolveHeroWeaponBossDamage(t,e,i,a);
        if(!(s<=0||"monster"!==e.side||this.isMonsterJumping(e))){
            var r=n?this.resolveCriticalDamage(t,s):this.setAttackDamageResult(s,!1);
            this.applyDamageToMonster(t,e,r.damage,!0,r.critical,a)
        }
    }
    applyDirectDamageWithKnockback(t,e,i,a,n,s,r,o) {
        void 0===s&&(s=.95),void 0===o&&(o=!1);
        var h=this.resolveHeroWeaponBossDamage(t,e,i,r);
        if(!(h<=0||"monster"!==e.side||this.isMonsterJumping(e))){
            var l=o?this.resolveCriticalDamage(t,h):this.setAttackDamageResult(h,!1);
            this.applyDamageToMonster(t,e,l.damage,!0,l.critical,r)&&this.applyKnockbackToUnit(e,a,n,u(e,s))
        }
    }
    applyStunToMonster(t,e,i,a,n) {
        var s,r;
        if(void 0===n&&(n="dizzy"),i<=0||"monster"!==e.side||e.hp<=0||this.isMonsterJumping(e))return!1;
        if(null!=(s=e.immuneTags)&&s.includes("stun"))return!1;
        var o=this.shouldApplyHeroWeaponModifiers(t,a)?f(this.deps.getHeroWeaponId(t)):0,h=M(e,i+o);
        return!(h<=0)&&(e.stunTimer=Math.max(null!=(r=e.stunTimer)?r:0,h),e.stunEffect=n,this.events.emit(c.UnitHit,{
            attacker:t,target:e,damage:0,stunned:!0,statisticsSource:a
        }),!0)
    }
    updateUnitAttacks(t) {
        for(var e=this.deps.getUnits(),i=e.length-1; i>=0;
        i-=1){
            var a,n=e[i];
            if("player"===n.side&&(!this.deps.isPlayerUnitDisabled(n)&&("hero_char"!==n.unitClass||this.deps.isHeroComposeAttacker(n))&&!(this.isSkillOnlyHeroAttacker(n)||"player"===n.side&&(null!=(a=n.bossSuppressionTimer)?a:0)>0))){
                var s=this.getHeroRhythmProfile(n);
                s?this.updateHeroRhythmAttack(n,s,t):(n.attackTimer-=t,n.attackTimer>0||this.reserveUnitAttackStart(n)&&(n.attackTimer=1/this.deps.getUnitAttackSpeed(n),this.attackNearestTarget(n)))
            }
        }
    }
    getHeroRhythmProfile(t) {
        var e;
        if("player"!==t.side||"hero_char"!==t.unitClass||!this.deps.isHeroComposeAttacker(t))return null;
        var i=this.deps.getHeroComposeHeroUnitId(t);
        return i&&null!=(e=d[i])?e:null
    }
    isSkillOnlyHeroAttacker(t) {
        if("player"!==t.side||"hero_char"!==t.unitClass||!this.deps.isHeroComposeAttacker(t))return!1;
        var e=this.deps.getHeroComposeHeroUnitId(t);
        return!!e&&S.has(e)
    }
    updateHeroRhythmAttack(t,e,i) {
        if(this.updateHeroDiOrbitCooldown(t,i),t.attackTimer-=i,!(t.attackTimer>0)&&this.reserveUnitAttackStart(t)&&!this.tryExecuteHeroDiOrbitSkill(t)){
            var a,n=this.findAttackTarget(t);
            if(!n)return this.logHeroRhythmNoTarget(t),void(t.attackTimer=null!=(a=e.targetPollSeconds)?a:p);
            var s=this.getHeroRhythmState(t.uid),r=this.getHeroRhythmStep(e,s);
            this.executeHeroRhythmStep(t,n,r),this.advanceHeroRhythmState(e,s),t.attackTimer=this.getHeroRhythmNextDelay(t,e,r)
        }
    }
    updateHeroDiOrbitCooldown(t,e) {
        var i;
        if(this.isDiRealmHero(t)){
            var a=null!=(i=this.heroDiOrbitCooldowns.get(t.uid))?i:5;
            this.heroDiOrbitCooldowns.set(t.uid,Math.max(0,a-e))
        }
    }
    tryExecuteHeroDiOrbitSkill(t) {
        var e,i;
        if(!this.isDiRealmHero(t)||(null!=(e=this.heroDiOrbitCooldowns.get(t.uid))?e:5)>0)return!1;
        if(!this.hasCompletedHeroRhythmOpeningCycle(t.uid))return!1;
        var a=null!=(i=this.findHeroDiOrbitTarget(t))?i:this.findAttackTarget(t);
        if(!a)return!1;
        this.heroDiOrbitCooldowns.set(t.uid,20),t.attackTimer=5.35,this.events.emit(c.UnitAttack,{
            attacker:t,target:a,attackMotion:"hero_di_weapon_orbit"
        });
        for(var n=.28; n<=5;
        n+=.4)this.deps.scheduleAreaHit(t.uid,{
            centerX:t.position.x,centerY:t.position.y,delaySeconds:n,halfWidthCells:1.5,damageMultiplier:.24
        });
        return!0
    }
    isDiRealmHero(t) {
        if("player"!==t.side||"hero_char"!==t.unitClass||!this.deps.isHeroComposeAttacker(t))return!1;
        var e=this.deps.getHeroComposeHeroUnitId(t);
        return!!e&&H.has(e)
    }
    findHeroDiOrbitTarget(t) {
        for(var i,a=e(this.getMonsterTargetsForSide(t.side)); !(i=a()).done;
        ){
            var n=i.value;
            if(this.isInHeroDiOrbitArea(t,n,t.position.x,t.position.y))return n
        }return null
    }
    getHeroRhythmState(t) {
        var e=this.heroRhythmStates.get(t);
        return e||(e={
            cycleIndex:0,stepIndex:0,completedCycles:0
        },this.heroRhythmStates.set(t,e)),e
    }
    getHeroRhythmStep(t,e) {
        var i,a,n=null!=(i=t.cycles[e.cycleIndex])?i:t.cycles[0];
        return null!=(a=n[e.stepIndex])?a:n[0]
    }
    advanceHeroRhythmState(t,e) {
        var i,a=null!=(i=t.cycles[e.cycleIndex])?i:t.cycles[0];
        e.stepIndex+=1,e.stepIndex<a.length||(e.stepIndex=0,e.completedCycles+=1,e.cycleIndex=(e.cycleIndex+1)%t.cycles.length)
    }
    hasCompletedHeroRhythmOpeningCycle(t) {
        var e,i;
        return(null!=(e=null==(i=this.heroRhythmStates.get(t))?void 0:i.completedCycles)?e:0)>0
    }
    getHeroRhythmNextDelay(t,e,i) {
        var a,n,s,r,o,h,l,c=this.deps.getUnitAttackSpeed(t),d=Math.max(null!=(a=e.actionSpeedMin)?a:.72,Math.min(null!=(n=e.actionSpeedMax)?n:1.45,c)),p=i.isRestAfter?Math.max(null!=(s=e.restRecoverySpeedMin)?s:1,Math.min(null!=(r=e.restRecoverySpeedMax)?r:1.3,c)):Math.max(null!=(o=e.recoverySpeedMin)?o:.85,Math.min(null!=(h=e.recoverySpeedMax)?h:1.3,c)),m=i.actionSeconds/d,u=i.isRestAfter?Math.max(null!=(l=e.restMinSeconds)?l:g,i.recoverySeconds/p):i.recoverySeconds/p;
        return Math.max(.1,m+u)
    }
    executeHeroRhythmStep(t,i,a) {
        this.logHeroRhythmAttack(t,i,a),this.events.emit(c.UnitAttack,{
            attacker:t,target:i,attackMotion:a.motion
        });
        for(var n,s=e(a.hitCues); !(n=s()).done;
        ){
            var r,o=n.value;
            this.pendingHeroRhythmHits.push({
                attackerUid:t.uid,targetUid:i.uid,remainingSeconds:Math.max(0,o.delaySeconds*m),damageMultiplier:Math.max(.1,o.damageMultiplier),damageMode:null!=(r=o.damageMode)?r:"default"
            })
        }
    }
    logHeroRhythmAttack(t,e,i) {

    }
    logHeroRhythmNoTarget(t) {

    }
    attackNearestTarget(t) {
        if("monster"!==t.side){
            var e=this.findAttackTarget(t);
            if(e){
                this.events.emit(c.UnitAttack,{
                    attacker:t,target:e
                });
                var i=this.deps.getUnitAttackType(t);
                if("blade"===t.type)this.pendingBasicMeleeAttacks.push({
                    attackerUid:t.uid,targetUid:e.uid,remainingSeconds:.21,kind:"blade"
                });
                else if("spear"===t.type)this.pendingBasicMeleeAttacks.push({
                    attackerUid:t.uid,targetUid:e.uid,remainingSeconds:.225,kind:"spear"
                });
                else if("hammer"===t.type)this.pendingHammerAttacks.push({
                    attackerUid:t.uid,targetUid:e.uid,remainingSeconds:.285
                });
                else if("bow"===t.type)this.pendingBowAttacks.push({
                    attackerUid:t.uid,targetUid:e.uid,remainingSeconds:.49
                });
                else if("pierce"===i)this.applyPierceAttack(t,e);
                else if("splash"===i)this.applySplashAttack(t,e,this.deps.getUnitSplashRadius(t));
                else{
                    var a=Math.max(1,this.deps.getUnitAttack(t)),n=this.resolveAttackDamage(t,a,e),s=n.damage,r=n.critical;
                    this.applyDamageToMonster(t,e,s,!0,r)
                }
            }
        }
    }
    updatePendingBasicMeleeAttacks(t) {
        for(var e=this.pendingBasicMeleeAttacks.length-1; e>=0;
        e-=1){
            var i=this.pendingBasicMeleeAttacks[e];
            if(i.remainingSeconds-=t,!(i.remainingSeconds>0)&&this.reservePendingCombatHitWork(i,3)){
                this.pendingBasicMeleeAttacks.splice(e,1);
                var a=this.findUnit(i.attackerUid),n=this.findUnit(i.targetUid);
                if(a&&n&&"monster"!==a.side&&"monster"===n.side&&!this.isMonsterJumping(n)&&this.canAttackTarget(a,n))if("spear"!==i.kind){
                    var s=Math.max(1,this.deps.getUnitAttack(a)),r=this.resolveAttackDamage(a,s,n),o=r.damage,h=r.critical;
                    this.applyDamageToMonster(a,n,o,!0,h)
                }else this.applyPierceAttack(a,n)
            }
        }
    }
    applySplashAttack(t,i,a,n) {
        void 0===n&&(n=1);
        for(var s,r=v(this.deps.getHeroWeaponId(t)),o=Math.max(1,Math.floor(this.deps.getUnitAttack(t)*Math.max(.1,n)*r)),h=Math.max(.1,a),l=h*h,c=e(this.getMonsterTargetsForSide(t.side)); !(s=c()).done;
        ){
            var d=s.value;
            if(!(d.hp<=0||this.isMonsterJumping(d))&&this.canAttackTarget(t,d)){
                var p=d.position.x-i.position.x,g=d.position.y-i.position.y;
                if(!(p*p+g*g>l)){
                    var m=this.resolveAttackDamage(t,o,d),u=m.damage,M=m.critical;
                    this.applyDamageToMonster(t,d,u,!0,M)
                }
            }
        }
    }
    updatePendingBowAttacks(t) {
        for(var e=this.pendingBowAttacks.length-1; e>=0;
        e-=1){
            var i=this.pendingBowAttacks[e];
            if(i.remainingSeconds-=t,!(i.remainingSeconds>0)&&this.reservePendingCombatHitWork(i,2)){
                this.pendingBowAttacks.splice(e,1);
                var a=this.findUnit(i.attackerUid),n=this.findUnit(i.targetUid);
                if(a&&n&&"monster"!==a.side&&"monster"===n.side&&!this.isMonsterJumping(n)&&this.canAttackTarget(a,n)){
                    var s=Math.max(1,this.deps.getUnitAttack(a)),r=this.resolveRangeScaledDamage(a,n,s),o=this.resolveAttackDamage(a,r,n),h=o.damage,l=o.critical;
                    this.applyDamageToMonster(a,n,h,!0,l)&&a.level>=6&&this.applyBurning(a,n,h)
                }
            }
        }
    }
    updatePendingHeroRhythmHits(t) {
        for(var e=this.pendingHeroRhythmHits.length-1; e>=0;
        e-=1){
            var i=this.pendingHeroRhythmHits[e];
            if(i.remainingSeconds-=t,!(i.remainingSeconds>0)&&this.reservePendingCombatHitWork(i,3)){
                this.pendingHeroRhythmHits.splice(e,1);
                var a=this.findUnit(i.attackerUid);
                if(a&&"monster"!==a.side){
                    var n=this.findUnit(i.targetUid);
                    (!n||"monster"!==n.side||n.hp<=0||this.isMonsterJumping(n)||!this.canAttackTarget(a,n))&&(n=this.findAttackTarget(a)),n&&this.applyHeroRhythmHit(a,n,i.damageMultiplier,i.damageMode)
                }
            }
        }
    }
    applySquareAreaDamage(t,i,a,n,s,r) {
        if(!("monster"===t.side||n<=0||s<=0))for(var o,h=Math.max(1,Math.floor(this.deps.getUnitAttack(t)*s)),l=e(this.getMonsterTargetsForSide(t.side)); !(o=l()).done;
        ){
            var c=o.value;
            if(this.isInSquareDamageArea(t,c,i,a,n)){
                var d=this.resolveAttackDamage(t,h,c),p=d.damage,g=d.critical;
                this.applyDamageToMonster(t,c,p,!0,g,r)
            }
        }
    }
    isInHeroDiOrbitArea(t,e,i,a) {
        return this.isInSquareDamageArea(t,e,i,a,1.5)
    }
    isInSquareDamageArea(t,e,i,a,n) {
        return!("monster"!==e.side||e.hp<=0||this.isMonsterJumping(e)||!this.canAttackTarget(t,e))&&(Math.abs(e.position.x-i)<=n&&Math.abs(e.position.y-a)<=n)
    }
    applyHeroRhythmHit(t,e,i,a) {
        if(this.canAttackTarget(t,e))if("pierce"!==a)if("bow"!==a)if("splash"!==a)if("splash"!==this.deps.getUnitAttackType(t)){
            var n=Math.max(1,Math.floor(this.deps.getUnitAttack(t)*Math.max(.1,i))),s=this.resolveAttackDamage(t,n,e),r=s.damage,o=s.critical;
            this.applyDamageToMonster(t,e,r,!0,o)
        }else this.applySplashAttack(t,e,this.deps.getUnitSplashRadius(t),i);
        else this.applySplashAttack(t,e,this.getHeroRhythmSplashRadius(t),i);
        else this.applyBowRhythmHit(t,e,i);
        else this.applyPierceAttack(t,e,i)
    }
    getHeroRhythmSplashRadius(t) {
        return Math.max(this.deps.getUnitSplashRadius(t),1.15)
    }
    applyBowRhythmHit(t,e,i) {
        var a=Math.max(1,Math.floor(this.deps.getUnitAttack(t)*Math.max(.1,i))),n=this.resolveRangeScaledDamage(t,e,a,!0),s=this.resolveAttackDamage(t,n,e),r=s.damage,o=s.critical;
        this.applyDamageToMonster(t,e,r,!0,o)&&t.level>=6&&this.applyBurning(t,e,r)
    }
    updatePendingHammerAttacks(t) {
        for(var e=this.pendingHammerAttacks.length-1; e>=0;
        e-=1){
            var i=this.pendingHammerAttacks[e];
            if(i.remainingSeconds-=t,!(i.remainingSeconds>0)&&this.reservePendingCombatHitWork(i,6)){
                this.pendingHammerAttacks.splice(e,1);
                var a=this.findUnit(i.attackerUid),n=this.findUnit(i.targetUid);
                a&&n&&"monster"!==a.side&&"monster"===n.side&&!this.isMonsterJumping(n)&&this.canAttackTarget(a,n)&&this.applyHammerAttack(a,n)
            }
        }
    }
    findAttackTarget(t) {
        for(var e="enemy"===t.side?this.deps.getEnemyCore().cell:this.deps.getPlayerCore().cell,i=this.deps.getUnitRange(t),a=i*i,n=null,s=Number.POSITIVE_INFINITY,r=Number.POSITIVE_INFINITY,o=this.getAttackTargetCandidatesForSide(t.side),h=0; h<o.length;
        h+=1){
            var l=o[h];
            if(!(l.hp<=0||this.isMonsterJumping(l))&&this.canAttackTarget(t,l)){
                var c=t.position.x-l.position.x,d=t.position.y-l.position.y;
                if(!(c*c+d*d>a)){
                    var p=this.getRemainingMonsterRouteDistance(l),g=this.getCoreDistanceSquared(l,e);
                    (!n||p<s||p===s&&g<r)&&(s=p,r=g,n=l)
                }
            }
        }return n
    }
    getRemainingMonsterRouteDistance(t) {
        var e,i=this.remainingRouteDistanceByMonsterUid.get(t.uid);
        if(void 0!==i)return i;
        var a=t.path;
        if(!a||a.length<2)return this.remainingRouteDistanceByMonsterUid.set(t.uid,Number.POSITIVE_INFINITY),Number.POSITIVE_INFINITY;
        for(var n=Math.max(0,Math.min(null!=(e=t.pathIndex)?e:0,a.length-2)),s=this.getRouteSegmentLength(t.position,a[n+1]),r=n+1; r<a.length-1;
        r+=1)s+=this.getRouteSegmentLength(a[r],a[r+1]);
        var o=Math.max(0,s);
        return this.remainingRouteDistanceByMonsterUid.set(t.uid,o),o
    }
    getCoreDistanceSquared(t,e) {
        var i=t.position.x-e.x,a=t.position.y-e.y;
        return i*i+a*a
    }
    applyHammerAttack(t,e) {
        for(var i=this.getHammerStunCount(t.level),a=Math.max(1,this.deps.getUnitAttack(t)),s=this.resolveAttackDamage(t,a,e),r=s.damage,o=s.critical,h=l*l,c=0,d=this.getMonsterTargetsForSide(t.side),p=d.length-1; p>=0;
        p-=1){
            var g=d[p];
            if(!(g.hp<=0||this.isMonsterJumping(g))&&this.canAttackTarget(t,g)){
                var m=g.position.x-e.position.x,u=g.position.y-e.position.y;
                m*m+u*u>h||(this.applyDamageToMonster(t,g,r,!0,o),g.hp>0&&c<i&&this.deps.random()<this.getHammerStunChance(t)&&this.applyStunToMonster(t,g,n)&&(c+=1))
            }
        }
    }
    applyHeroHammerShockwave(t) {
        var e=this.findUnit(t.attackerUid);
        if(e&&"monster"!==e.side)for(var i=Math.max(.1,t.radius),a=i*i,n=Math.max(1,Math.floor(this.deps.getUnitAttack(e)*Math.max(.1,t.damageMultiplier))),s=this.getMonsterTargetsForSide(e.side),r=s.length-1; r>=0;
        r-=1){
            var o=s[r];
            if(!(o.hp<=0||this.isMonsterJumping(o))&&this.canAttackTarget(e,o)){
                var h=o.position.x-t.x,l=o.position.y-t.y;
                if(!(h*h+l*l>a)){
                    var c=this.resolveAttackDamage(e,n,o),d=c.damage,p=c.critical;
                    this.applyDamageToMonster(e,o,d,!0,p),this.applyStunToMonster(e,o,t.stunSeconds)
                }
            }
        }
    }
    applyPierceAttack(i,a,n) {
        void 0===n&&(n=1);
        var s=a.position.x-i.position.x,r=a.position.y-i.position.y,o=Math.hypot(s,r);
        if(o<=0){
            var h=Math.max(1,Math.floor(this.deps.getUnitAttack(i)*Math.max(.1,n))),l=this.resolveAttackDamage(i,h,a),c=l.damage,d=l.critical;
            this.applyDamageToMonster(i,a,c,!0,d)
        }else{
            for(var p,g=s/o,m=r/o,u=this.deps.getUnitRange(i),M=Math.max(1,this.deps.getUnitPierceCount(i)||1),f=this.pierceCandidates,v=0,y=e(this.getMonsterTargetsForSide(i.side)); !(p=y()).done;
            ){
                var k=p.value;
                if(!(k.hp<=0||this.isMonsterJumping(k))&&this.canAttackTarget(i,k)){
                    var H=k.position.x-i.position.x,S=k.position.y-i.position.y,T=H*g+S*m;
                    if(!(T<=0||T>u))if(!(Math.abs(H*m-S*g)>.45)){
                        var A=f[v];
                        A?(A.unit=k,A.projected=T):(A={
                            unit:k,projected:T
                        },f[v]=A),v+=1
                    }
                }
            }f.length=v,f.sort(t.comparePierceCandidates);
            for(var x=Math.max(1,Math.floor(this.deps.getUnitAttack(i)*Math.max(.1,n))),D=Math.min(M,v),R=0; R<D;
            R+=1){
                var U=f[R],C=this.resolveAttackDamage(i,x,U.unit),b=C.damage,_=C.critical;
                this.applyDamageToMonster(i,U.unit,b,!0,_)
            }
        }
    }
    resolveAttackDamage(t,e,i) {
        var a=this.getXiaoDamageMultiplier(t,i),n=this.getHammerSpawnZoneMultiplier(t,i),s=i&&this.deps.isBossMonster(i)?y(this.deps.getHeroWeaponId(t)):1,r=Math.max(1,e*a*n*s);
        return this.resolveCriticalDamage(t,r)
    }
    resolveHeroWeaponBossDamage(t,e,i,a) {
        var n=this.deps.isBossMonster(e)&&this.shouldApplyHeroWeaponModifiers(t,a)?y(this.deps.getHeroWeaponId(t)):1;
        return Math.max(0,Math.floor(i*n))
    }
    shouldApplyHeroWeaponModifiers(t,e) {
        return e?"hero"===e.category:!!this.deps.getHeroWeaponId(t)
    }
    resolveCriticalDamage(t,e) {
        var i=Math.max(1,e),a=Math.max(0,Math.min(1,this.deps.getUnitCritChance(t))),n=Math.max(1,this.deps.getUnitCritMultiplier(t));
        return a<=0||this.deps.random()>=a?this.setAttackDamageResult(Math.max(1,Math.floor(i)),!1):this.setAttackDamageResult(Math.max(1,Math.floor(i*n)),!0)
    }
    setAttackDamageResult(t,e) {
        var i=this.attackDamageResultScratch;
        return i.damage=t,i.critical=e,i
    }
    applyBurning(t,e,i) {
        var a,n;
        "monster"!==e.side||e.hp<=0||this.isMonsterJumping(e)||(e.burnTimer=Math.max(null!=(a=e.burnTimer)?a:0,6),e.burnTickTimer=0,e.burnDamagePerSecond=Math.max(null!=(n=e.burnDamagePerSecond)?n:0,.12*i),this.events.emit(c.UnitBurningApplied,{
            attacker:t,target:e
        }))
    }
    updateBurningMonsters(t) {
        var e=this.burnDamageSource,i=this.deps.getPlayerCore().cell;
        e.cell.x=i.x,e.cell.y=i.y,e.position.x=i.x,e.position.y=i.y;
        for(var a=this.deps.getUnits(),n=a.length-1; n>=0;
        n-=1){
            var s,r,o,h,l=a[n];
            if(!("monster"!==l.side||l.hp<=0||(null!=(s=l.burnTimer)?s:0)<=0)){
                for(l.burnTimer=Math.max(0,(null!=(r=l.burnTimer)?r:0)-t),l.burnTickTimer=(null!=(o=l.burnTickTimer)?o:0)+t; l.hp>0&&(null!=(c=l.burnTickTimer)?c:0)>=1;
                ){
                    var c,d,p;
                    l.burnTickTimer=Math.max(0,(null!=(d=l.burnTickTimer)?d:0)-1);
                    var g=Math.max(1,Math.floor(null!=(p=l.burnDamagePerSecond)?p:0));
                    if(g<=0)break;
                    this.applyDamageToMonster(e,l,g,!0,!1)
                }(null!=(h=l.burnTimer)?h:0)<=0&&(l.burnTimer=0,l.burnTickTimer=0,l.burnDamagePerSecond=0)
            }
        }
    }
    getXiaoDamageMultiplier(t,e) {
        var i;
        return e&&"blade"===t.type&&("enemy_00"===e.monsterAssetKey||"hero_xiao"===e.configId||"xiao"===(null==(i=e.monsterLabel)?void 0:i.toLowerCase()))?2.5:1
    }
    getHammerSpawnZoneMultiplier(t,e) {
        var i;
        if(!e||"hammer"!==t.type||"monster"!==e.side)return 1;
        var a=null==(i=e.path)?void 0:i[0];
        return a&&Math.abs(e.cell.x-a.x)+Math.abs(e.cell.y-a.y)<=1?s:1
    }
    resolveRangeScaledDamage(t,e,i,a) {
        var n,s,r;
        void 0===a&&(a=!1);
        var o=Math.max(0,null!=(n=t.rangeDamageBonusPerCell)?n:0);
        if(!a&&"bow"!==t.type||o<=0)return i;
        var h=t.position.x-e.position.x,l=t.position.y-e.position.y,c=Math.hypot(h,l),d=Math.round(i*(1+c*o)),p=Math.max(0,null!=(s=t.rangeDamageMinBonusDistance)?s:0),g=Math.max(0,null!=(r=t.rangeDamageMinBonus)?r:0),m=c>=p?i+g:i;
        return Math.max(i,m,d)
    }
    applyDamageToMonster(t,e,i,a,n,s) {
        var r;
        if(void 0===a&&(a=!0),void 0===n&&(n=!1),this.isMonsterJumping(e))return!0;
        var o,h=Math.max(0,Math.floor(i)),l=Math.max(0,Math.min(null!=(r=e.shieldHp)?r:0,h));
        l>0&&(e.shieldHp=Math.max(0,(null!=(o=e.shieldHp)?o:0)-l));
        var d=Math.max(0,h-l),p=Math.max(0,Math.min(e.hp,d));
        if(p<=0)return l>0&&a&&this.events.emit(c.UnitMoved,{
            unit:e
        }),e.hp>0;
        if(this.deps.recordHeroComposeDamage(t,e,p),e.hp-=p,a&&this.events.emit(c.UnitHit,{
            attacker:t,target:e,damage:p,critical:n,statisticsSource:s
        }),e.hp<=0){
            this.deps.awardHeroComposeKillExp(t,e);
            var g=this.rewardMonsterKill(t.side,e);
            return this.deps.removeUnit(e.uid),this.events.emit(c.UnitKilled,{
                attacker:t,target:e,riceReward:g,statisticsSource:s
            }),!1
        }return!0
    }
    isMonsterJumping(t) {
        var e,i;
        return"monster"===t.side&&((null!=(e=t.spawnJumpTimer)?e:0)>0||(null!=(i=t.jumpMoveTimer)?i:0)>0)
    }
    canAttackTarget(t,e) {
        var i,a,n,s=null!=(i=t.targetType)?i:"ground";
        if("all"===s)return!0;
        var r=(null==(a=e.tags)?void 0:a.includes("air"))||(null==(n=e.tags)?void 0:n.includes("flying"));
        return"air"===s?!!r:!r
    }
    applyKnockbackToUnit(t,e,i,a) {
        var n=Math.hypot(e,i);
        if(!(!Number.isFinite(n)||n<=0||a<=0)){
            var s=e/n,r=i/n,o=Math.max(0,a);
            "monster"===t.side&&t.path&&t.path.length>=2?this.applyPathBoundKnockbackToMonster(t,o)&&this.events.emit(c.UnitMoved,{
                unit:t,motion:"knockback"
            }):(t.position.x+=s*o,t.position.y+=r*o,t.cell.x=Math.round(t.position.x),t.cell.y=Math.round(t.position.y),this.events.emit(c.UnitMoved,{
                unit:t,motion:"knockback"
            }))
        }
    }
    applyPathBoundKnockbackToMonster(t,e) {
        var i=this.getClosestMonsterRouteProgress(t);
        if(null===i)return!1;
        var a=Math.max(0,i-e);
        return!(i-a<=.001)&&(this.setMonsterRouteProgress(t,a),t.walkedCellsSinceJump=0,!0)
    }
    getClosestMonsterRouteProgress(t) {
        var e=t.path;
        if(!e||e.length<2)return null;
        for(var i=0,a=Number.POSITIVE_INFINITY,n=0,s=0; s<e.length-1;
        s+=1){
            var r=e[s],o=e[s+1],h=o.x-r.x,l=o.y-r.y,c=h*h+l*l,d=Math.sqrt(c),p=c<=1e-6?0:Math.max(0,Math.min(1,((t.position.x-r.x)*h+(t.position.y-r.y)*l)/c)),g=r.x+h*p,m=r.y+l*p,u=t.position.x-g,M=t.position.y-m,f=u*u+M*M;
            f<a&&(a=f,i=n+d*p),n+=d
        }return i
    }
    setMonsterRouteProgress(t,e) {
        var a=t.path;
        if(a&&!(a.length<2)){
            for(var n=Math.max(0,e),s=0; s<a.length-1;
            s+=1){
                var r=a[s],o=a[s+1],h=this.getRouteSegmentLength(r,o);
                if(!(h<=1e-6)){
                    if(!(n>h&&s<a.length-2)){
                        var l=Math.max(0,Math.min(1,n/h));
                        return t.position.x=r.x+(o.x-r.x)*l,t.position.y=r.y+(o.y-r.y)*l,t.cell.x=Math.round(t.position.x),t.cell.y=Math.round(t.position.y),void(t.pathIndex=s)
                    }n-=h
                }
            }var c=a.length-1,d=a[c];
            t.position=i({

            },d),t.cell=i({

            },d),t.pathIndex=Math.max(0,c-1)
        }
    }
    getRouteSegmentLength(t,e) {
        var i=e.x-t.x,a=e.y-t.y;
        return Math.sqrt(i*i+a*a)
    }
    reserveUnitAttackStart(t) {
        return this.frameAttackStartCount<18?(this.frameAttackStartCount+=1,!0):(t.attackTimer=k,this.attackBudgetDeniedTotal+=1,!1)
    }
    reservePendingCombatHitWork(t,e) {
        return this.framePendingHitWork+e<=36?(this.framePendingHitWork+=e,!0):(t.remainingSeconds=k,this.pendingHitBudgetDeniedTotal+=1,!1)
    }
    rewardMonsterKill(t,e) {
        if("player"===t){
            var i=this.getMonsterKillRiceReward(e);
            return this.deps.addRice(i),i
        }return 0
    }
    getMonsterKillRiceReward(t) {
        var e;
        return Number.isFinite(t.riceReward)?Math.max(0,Math.floor(null!=(e=t.riceReward)?e:0)):"鬼"===t.monsterLabel?3:"妖"===t.monsterLabel?6:"精"===t.monsterLabel?3:r
    }
    getHammerStunCount(t) {
        return Math.max(1,Math.min(3,Math.ceil(t/2)))
    }
    getHammerStunChance(t) {
        return o+(t.level>=6?h:0)
    }
    rebuildMonsterTargetLists() {
        this.allTargetMonsters.length=0,this.playerTargetMonsters.length=0,this.enemyTargetMonsters.length=0;
        for(var t,i=e(this.deps.getUnits()); !(t=i()).done;
        ){
            var a=t.value;
            "monster"!==a.side||a.hp<=0||(this.allTargetMonsters.push(a),"player"===a.targetCoreSide?this.playerTargetMonsters.push(a):"enemy"===a.targetCoreSide&&this.enemyTargetMonsters.push(a))
        }
    }
    getMonsterTargetsForSide(t) {
        return"enemy"===t?this.enemyTargetMonsters:this.playerTargetMonsters
    }
    getAttackTargetCandidatesForSide(t) {
        var e=this.getMonsterTargetsForSide(t);
        return e.length>0?e:this.allTargetMonsters
    }
    static comparePierceCandidates(t,e) {
        return t.projected-e.projected
    }
    findUnit(t) {
        return this.deps.getUnit(t)
    }
}

const t = BattleCombatSystem;
