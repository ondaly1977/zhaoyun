// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleProjectileBurstSkillView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Tween, Sprite, Vec3, UIOpacity, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleNodePool } from './BattleNodePool';

const t = cclegacy;
const i = Tween;
const n = Sprite;
const r = Vec3;
const a = UIOpacity;
const o = tween;
const s = Node;
const l = AudioManager;
const d = BattleNodePool;

var c = "WeaponSkillProjectile";

export class BattleProjectileBurstSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.pool=new d,this.visualBudgetTokens=new WeakMap,this.deps=e
    }
    play(e,t) {
        var s,d=this,u=this.deps.getUnitsLayer(),p=this.deps.getLayout();
        if(u&&p&&0!==e.projectiles.length){
            var g=this.deps.getProjectileSpriteFrame(e.ownerUnitId,e.equippedWeaponId);
            if(g){
                var h=null!=(s=this.deps.getUnitGridPosition(e.ownerUid))?s:{
                    x:0,y:0
                },S=u.getChildByName("Unit_"+e.ownerUid),v=this.toBoardPosition(h.x,h.y,null==S?void 0:S.position);
                "niumaKeyboardOvertime"===e.presentationId?l.playHeroSkillCastVoice(e.ownerUnitId):"projectileBurst"===e.presentationId&&l.playHeroFightVoice(e.ownerUnitId);
                var y=p.cellWidth+p.cellGapX,f=p.cellHeight+p.cellGapY,P=Math.hypot(this.deps.getBoardVisualWidth(),this.deps.getBoardHeight())+240;
                e.projectiles.forEach((function(s,l){
                    var p,S,B,w=l,m=d.deps.getSkillVisualBudget().reserveRequired("projectile"),M=d.pool.acquire(c,(function(){
                        return d.createProjectileNode()
                    }));
                    d.visualBudgetTokens.set(M,m),i.stopAllByTarget(M);
                    var I="niumaKeyboardOvertime"===e.presentationId&&null!=(p=d.deps.getOwnerProjectileStartPosition(e.ownerUid))?p:d.toBoardPosition(s.startX,s.startY,v);
                    M.setPosition(I);
                    var j=.9,b=M.getComponent(n);
                    if(b){
                        b.spriteFrame=g,b.sizeMode=n.SizeMode.TRIMMED;
                        var x=g.originalSize,N=Math.max(x.width,x.height),U=d.getProjectileTargetSize(e.presentationId);
                        j=N>0?U/N:j
                    }M.setScale(new r(j,j,1));
                    var k=d.resolveEndPosition(s,h,I,w,P,y,f),O=d.getDirection(s,h,w,y,f),V=new r(O.x*t.projectileStartOffsetDistance,O.y*t.projectileStartOffsetDistance,0),C=new r(I.x+V.x,I.y+V.y,I.z);
                    M.setPosition(C);
                    var T=k.x-C.x,D=k.y-C.y,X=M.getComponent(a);
                    X&&(X.opacity=0);
                    var F=(null!=(S=s.travelSeconds)?S:2+l%5*(2.8-2)/5)*d.getProjectileVisualDurationScale(e.presentationId),Y=null!=(B=s.launchDelaySeconds)?B:.06,E=Math.min(.16,Math.max(0,Y));
                    u.addChild(M),M.setSiblingIndex(u.children.length-1);
                    var z=180*Math.atan2(D,T)/Math.PI-90;
                    M.angle=z;
                    var L=1080*(l%2==0?1:-1);
                    o(M).delay(d.scaleBattleSeconds(Y)).to(d.scaleBattleSeconds(F),{
                        position:k
                    },{
                        easing:"sineOut"
                    }).call((function(){
                        if(i.stopAllByTarget(M),M.isValid){
                            M.setScale(new r(1,1,1)),M.angle=0;
                            X&&(X.opacity=255),d.releaseProjectile(M)
                        }
                    })).start(),X&&(o(M).delay(d.scaleBattleSeconds(Y+E)).to(d.scaleBattleSeconds(t.projectileStartFadeSeconds),{
                        scale:new r(1.03*j,1.03*j,1)
                    },{
                        easing:"quadOut"
                    }).to(d.scaleBattleSeconds(t.projectileStartFadeSeconds),{
                        scale:new r(j,j,1)
                    },{
                        easing:"quadIn"
                    }).start(),o(X).delay(d.scaleBattleSeconds(Y+E)).to(d.scaleBattleSeconds(t.projectileStartFadeSeconds),{
                        opacity:255
                    },{
                        easing:"linear"
                    }).start()),o(M).delay(d.scaleBattleSeconds(Y)).by(d.scaleBattleSeconds(F),{
                        angle:L
                    },{
                        easing:"sineInOut"
                    }).start()
                }))
            }else this.deps.ensureProjectileSpriteFrame(e.ownerUnitId,e.equippedWeaponId,(function(){
                return d.play(e,t)
            }))
        }
    }
    destroy() {
        this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    scaleBattleSeconds(e) {
        return this.deps.getBattleVisualDelay(e)
    }
    getProjectileTargetSize(e) {
        return"niumaKeyboardOvertime"===e?29:120
    }
    getProjectileVisualDurationScale(e) {
        return"niumaKeyboardOvertime"===e?1.35:1.05
    }
    resolveEndPosition(e,t,i,n,a,o,s) {
        var l=this.getDirection(e,t,n,o,s),d=new r(i.x+l.x*a,i.y+l.y*a,0);
        if(void 0===e.endX||void 0===e.endY)return d;
        var c=this.deps.getMap();
        if(!c)return new r(e.endX,e.endY,0);
        if(this.isGridLikeCoordinatePair(e.endX,e.endY,c)){
            var u={
                x:e.endX,y:e.endY
            };
            return null!==e.targetUid&&void 0!==e.targetUid?d:this.deps.getBoardPosition(u)
        }return new r(e.endX,e.endY,0)
    }
    getDirection(e,t,i,n,a) {
        if("number"==typeof e.directionX&&"number"==typeof e.directionY){
            var o=Math.hypot(e.directionX,e.directionY);
            if(o>0)return new r(e.directionX/o,e.directionY/o,0)
        }var s=2*Math.PI*i/12,l=new r(Math.cos(s),-Math.sin(s),0);
        if(null!==e.targetUid&&void 0!==e.targetUid){
            var d=this.deps.getUnitGridPosition(e.targetUid);
            if(d){
                var c=d.x-t.x,u=d.y-t.y;
                if(0!==c||0!==u){
                    var p=c*n,g=-u*a,h=Math.hypot(p,g);
                    if(h>0)return new r(p/h,g/h,0)
                }
            }
        }return l
    }
    isGridLikeCoordinatePair(e,t,i) {
        var n=Number.isInteger(e)&&Math.abs(e-Math.round(e))<Number.EPSILON,r=Number.isInteger(t)&&Math.abs(t-Math.round(t))<Number.EPSILON,a=e>=-2&&e<=i.width+2,o=t>=-2&&t<=i.height+2;
        return n&&r&&a&&o
    }
    toBoardPosition(e,t,i) {
        var n=this.deps.getMap();
        if(!n)return null!=i?i:new r(0,0,0);
        var a=Number.isInteger(e)&&Math.abs(e-Math.round(e))<Number.EPSILON,o=Number.isInteger(t)&&Math.abs(t-Math.round(t))<Number.EPSILON,s=e>=-2&&e<=n.width+2,l=t>=-2&&t<=n.height+2;
        return a&&o&&s&&l?this.deps.getBoardPosition({
            x:e,y:t
        }):new r(e,t,0)
    }
    createProjectileNode() {
        var e,t=new s("WeaponSkillProjectile");
        return t.addComponent(n).sizeMode=n.SizeMode.CUSTOM,(null!=(e=t.getComponent(a))?e:t.addComponent(a)).opacity=255,t
    }
    releaseProjectile(e) {
        this.releaseVisualBudgetToken(e),this.pool.release(c,e)
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
}

const e = BattleProjectileBurstSkillView;
