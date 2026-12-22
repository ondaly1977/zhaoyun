// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleMonsterMovementSystem.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleGridRules } from './BattleGridRules';

const t = extendsHelper;
const n = cclegacy;
const i = BattleGridRules;

var a = .588;
var l = .385;
var r = .42;
var o = 2;
var u = 3;

export const MONSTER_MOVE_SPEED_GLOBAL_MULTIPLIER = .588;

export const MONSTER_SPAWN_JUMP_SECONDS = .385;

export const MONSTER_ROUTE_JUMP_SECONDS = .42;

export const MONSTER_JUMP_WALK_CELLS = 2;

export const MONSTER_JUMP_ROUTE_CELLS = 3;

export class BattleMonsterMovementSystem {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    update(e) {
        var t=this.deps.getMovedUnitsScratch(),n=this.deps.getUnits();
        t.length=0;
        for(var i=n.length-1; i>=0;
        i-=1){
            var a,l,r,o=n[i];
            "monster"!==o.side||!o.path||o.path.length<2||(this.updateSpawnJump(o,e)||this.updateRouteJump(o,e)||this.updateStun(o,e)?t.push(o):(null!=(a=o.stunTimer)?a:0)>0||(this.updateBossSkillCastRest(o,e)?t.push(o):(null!=(l=o.bossSkillCastRestTimer)?l:0)>0||(this.updateEmergencyKnockbackHold(o,e)?t.push(o):(null!=(r=o.emergencyKnockbackHoldTimer)?r:0)>0||this.updateWalk(o,e)&&t.push(o))))
        }t.length>0&&this.deps.emitUnitsMoved()
    }
    updateSpawnJump(e,n) {
        var i,a,r,o;
        if((null!=(i=e.spawnJumpTimer)?i:0)<=0||!e.path||e.path.length<2)return!1;
        var u=null!=(a=e.spawnJumpTimer)?a:0;
        e.spawnJumpTimer=Math.max(0,u-n),Math.abs(u-l)<1e-6&&this.deps.emitMonsterSpawnJumpStarted(e);
        var p,s=e.path[0],m=null!=(r=e.wallJumpTargetCell)?r:e.path[1],h=1-(null!=(o=e.spawnJumpTimer)?o:0)/l;
        (this.lerpUnitPosition(e,s,m,h),e.spawnJumpTimer<=0)&&(e.position=t({

        },m),e.cell=t({

        },m),e.pathIndex=Math.min(null!=(p=e.wallJumpPathIndex)?p:1,e.path.length-1),e.wallJumpTargetCell=void 0,e.wallJumpPathIndex=void 0);
        return!0
    }
    updateRouteJump(e,n) {
        var i,a,l;
        if((null!=(i=e.jumpMoveTimer)?i:0)<=0||!e.jumpMoveFromCell||!e.jumpMoveTargetCell||!e.path)return!1;
        e.jumpMoveTimer=Math.max(0,(null!=(a=e.jumpMoveTimer)?a:0)-n);
        var o,u,p=1-(null!=(l=e.jumpMoveTimer)?l:0)/r;
        (this.lerpUnitPosition(e,e.jumpMoveFromCell,e.jumpMoveTargetCell,p),e.jumpMoveTimer<=0)&&(e.position=t({

        },e.jumpMoveTargetCell),e.cell=t({

        },e.jumpMoveTargetCell),e.pathIndex=Math.min(null!=(o=null!=(u=e.jumpMoveTargetPathIndex)?u:e.pathIndex)?o:0,e.path.length-1),e.jumpMoveTimer=0,e.jumpMoveFromCell=void 0,e.jumpMoveTargetCell=void 0,e.jumpMoveTargetPathIndex=void 0,e.walkedCellsSinceJump=0);
        return!0
    }
    updateStun(e,t) {
        var n,i,a;
        if((null!=(n=e.stunTimer)?n:0)<=0)return!1;
        var l=null!=(i=e.stunTimer)?i:0;
        return e.stunTimer=Math.max(0,(null!=(a=e.stunTimer)?a:0)-t),l>0&&e.stunTimer<=0&&(e.stunEffect=void 0,!0)
    }
    updateBossSkillCastRest(e,t) {
        var n,i;
        if((null!=(n=e.bossSkillCastRestTimer)?n:0)<=0)return!1;
        var a=null!=(i=e.bossSkillCastRestTimer)?i:0;
        return e.bossSkillCastRestTimer=Math.max(0,a-t),a>0&&e.bossSkillCastRestTimer<=0
    }
    updateEmergencyKnockbackHold(e,t) {
        var n,i;
        if((null!=(n=e.emergencyKnockbackHoldTimer)?n:0)<=0)return!1;
        var a=null!=(i=e.emergencyKnockbackHoldTimer)?i:0;
        return e.emergencyKnockbackHoldTimer=Math.max(0,a-t),a>0&&e.emergencyKnockbackHoldTimer<=0
    }
    updateWalk(e,t) {
        var n;
        if(!e.path||e.path.length<2)return!1;
        if(this.recoverOffRoutePosition(e))return!0;
        var l,r=Math.min((null!=(n=e.pathIndex)?n:0)+1,e.path.length-1),o=e.path[r],u=i.positionDistance(e.position,o);
        if(r===e.path.length-1&&u<=.05)return this.deps.damageCore(this.deps.getUnitTargetCore(e),e.attack,e),!1;
        if(u<=.02)return e.pathIndex=r,e.walkedCellsSinceJump=(null!=(l=e.walkedCellsSinceJump)?l:0)+1,this.tryStartRouteJump(e);
        var p=e.moveSpeed*a*t*this.deps.getSpeedMultiplier(e),s=Math.min(1,p/u);
        return e.position.x+=(o.x-e.position.x)*s,e.position.y+=(o.y-e.position.y)*s,e.cell.x=Math.round(e.position.x),e.cell.y=Math.round(e.position.y),!0
    }
    recoverOffRoutePosition(e) {
        var t;
        if(!e.path||e.path.length<2)return!1;
        var n=Math.max(0,Math.min(null!=(t=e.pathIndex)?t:0,e.path.length-2));
        if(this.pointSegmentDistanceSquared(e.position.x,e.position.y,e.path[n],e.path[n+1])<=.42250000000000004)return!1;
        var i=this.findClosestRouteProjection(e);
        return!(!i||i.distanceSq<=1e-6)&&(e.position.x=i.x,e.position.y=i.y,e.cell.x=Math.round(i.x),e.cell.y=Math.round(i.y),e.pathIndex=i.pathIndex,e.walkedCellsSinceJump=0,!0)
    }
    findClosestRouteProjection(e) {
        var t=e.path;
        if(!t||t.length<2)return null;
        for(var n=0,i=0,a=-1,l=Number.POSITIVE_INFINITY,r=0; r<t.length-1;
        r+=1){
            var o=t[r],u=t[r+1],p=u.x-o.x,s=u.y-o.y,m=e.position.x-o.x,h=e.position.y-o.y,d=p*p+s*s,c=d<=1e-6?0:Math.max(0,Math.min(1,(m*p+h*s)/d)),v=o.x+p*c,M=o.y+s*c,x=e.position.x-v,T=e.position.y-M,S=x*x+T*T;
            S<l&&(n=v,i=M,a=r,l=S)
        }return a>=0?{
            x:n,y:i,pathIndex:a,distanceSq:l
        }:null
    }
    pointSegmentDistanceSquared(e,t,n,i) {
        var a=i.x-n.x,l=i.y-n.y,r=e-n.x,o=t-n.y,u=a*a+l*l,p=u<=1e-6?0:Math.max(0,Math.min(1,(r*a+o*l)/u)),s=e-(n.x+a*p),m=t-(n.y+l*p);
        return s*s+m*m
    }
    tryStartRouteJump(e) {
        var n,a;
        if("enemy_00"!==e.monsterAssetKey||!e.path||(null!=(n=e.walkedCellsSinceJump)?n:0)<o)return!1;
        var l=(null!=(a=e.pathIndex)?a:0)+u;
        if(l>=e.path.length-1)return!1;
        var p=e.path[l];
        return!(i.distance(p,this.deps.getUnitTargetCore(e).cell)<=1)&&(e.jumpMoveTimer=r,e.jumpMoveFromCell=t({

        },e.cell),e.jumpMoveTargetCell=t({

        },p),e.jumpMoveTargetPathIndex=l,!0)
    }
    lerpUnitPosition(e,t,n,i) {
        e.position.x=t.x+(n.x-t.x)*i,e.position.y=t.y+(n.y-t.y)*i,e.cell.x=Math.round(e.position.x),e.cell.y=Math.round(e.position.y)
    }
}

const e = BattleMonsterMovementSystem;
