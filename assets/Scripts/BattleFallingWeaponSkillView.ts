// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleFallingWeaponSkillView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy, Color, Vec3, Tween, Sprite, UITransform, UIOpacity, tween, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleNodePool } from './BattleNodePool';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';

const t = cclegacy;
const n = Color;
const i = Vec3;
const a = Tween;
const o = Sprite;
const l = UITransform;
const r = UIOpacity;
const s = tween;
const h = Node;
const d = AudioManager;
const p = BattleNodePool;
const u = BattleSpriteSheetFrameCache;

var g = "textures/battle/units/bow_arrow_normal/spriteFrame";
var c = "LijingArrowRain";
var m = "WeizhengSword";
var f = "ChangeMoonfall";
var S = "FallingWeaponImpact";
var w = new n(255,255,255,255);
var y = 24;
var v = 220;
var M = .15;
var x = .08;
var F = .16;
var z = .72;
var W = .7;

export class BattleFallingWeaponSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.pool=new p,this.visualBudgetTokens=new WeakMap,this.weizhengArrowSheet=new u({
            path:"textures/battle/units/bow_arrow_normal/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Weizheng arrow sprite frame"
        }),this.weizhengArrowImpactSheet=new u({
            path:"textures/battle/effects/yjj2/spriteFrame",columns:4,rows:2,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Weizheng arrow impact sprite frame"
        }),this.yangjianSpearSheet=new u({
            path:"textures/battle/effects/yjj/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Yangjian spear sprite frame"
        }),this.yangjianSpearImpactSheet=new u({
            path:"textures/battle/effects/yjj2/spriteFrame",columns:4,rows:2,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Yangjian spear impact sprite frame"
        }),this.changeMoonfallSheet=new u({
            path:"textures/battle/effects/ce_01/spriteFrame",columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Change moonfall sprite frame"
        }),this.changeMoonfallImpactSheet=new u({
            path:"textures/battle/effects/jian02/spriteFrame",columns:2,rows:3,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Change moonfall impact sprite frame"
        }),this.lijingArrowSheet=new u({
            path:g,columns:1,rows:1,sourceMode:"full",warningLabel:"[BattleFallingWeaponSkillView] Failed to load Lijing arrow sprite frame"
        }),this.deps=e
    }
    preloadSkillAssets() {
        this.weizhengArrowSheet.preload(),this.weizhengArrowImpactSheet.preload(),this.yangjianSpearSheet.preload(),this.yangjianSpearImpactSheet.preload(),this.changeMoonfallSheet.preload(),this.changeMoonfallImpactSheet.preload(),this.lijingArrowSheet.preload()
    }
    playWeizhengArrowRain(e) {
        this.playFallingWeaponRain(e,this.weizhengArrowSheet,this.weizhengArrowImpactSheet,180)
    }
    playLijingArrowRain(e) {
        var t,n,i=this,a=this.deps.getUnitsLayer(),o=this.deps.getLayout();
        if(a&&o){
            var l=null!=(t=this.deps.getUnitGridPosition(e.ownerUid))?t:{
                x:0,y:0
            },r=a.getChildByName("Unit_"+e.ownerUid),s=null!=(n=this.deps.getOwnerProjectileStartPosition(e.ownerUid))?n:this.toBoardPosition(l.x,l.y,null==r?void 0:r.position);
            this.lijingArrowSheet.load((function(t){
                var n=t.frames,o=t.sheetFrame;
                if(a.isValid){
                    var l=null!=o?o:n[0];
                    i.yangjianSpearImpactSheet.load((function(t){
                        var n=t.frames;
                        if(a.isValid){
                            var o=i.buildFallingWeaponRouteDrops(e.ownerUid,15),r=i.buildWeizhengSwordDrops(s,e.ownerUid).slice(0,15),h=o.length>0?o:r,p=i.buildLijingHitEventDrops(e),u=p.length>0?[].concat(p,h.slice(p.length)).slice(0,15):h;
                            l&&0!==u.length&&(d.playHeroFightVoice(e.ownerUnitId),u.forEach((function(e,t){
                                i.playLijingFallingArrow(a,l,n,s,e,t)
                            })))
                        }
                    }))
                }
            }))
        }
    }
    playYangjianSpearRain(e) {
        this.playFallingWeaponRain(e,this.yangjianSpearSheet,this.yangjianSpearImpactSheet,0)
    }
    playChangeMoonfall(e) {
        var t,n=this,i=this.deps.getUnitsLayer(),a=this.deps.getLayout();
        if(i&&a){
            var o=null!=(t=this.deps.getUnitGridPosition(e.ownerUid))?t:{
                x:0,y:0
            },l=i.getChildByName("Unit_"+e.ownerUid),r=this.toBoardPosition(o.x,o.y,null==l?void 0:l.position);
            this.changeMoonfallSheet.load((function(t){
                var a=t.frames,o=t.sheetFrame;
                n.changeMoonfallImpactSheet.load((function(t){
                    var l,s=t.frames;
                    if(i.isValid){
                        var h=null!=(l=a[0])?l:o;
                        d.playHeroSkillCastVoice(e.ownerUnitId);
                        var p=n.buildFallingWeaponRouteDrops(e.ownerUid),u=n.buildWeizhengSwordDrops(r,e.ownerUid),g=n.mergeFallingWeaponHitEventDrops(e,p.length>0?p:u);
                        if(0!==g.length){
                            var c=Math.min.apply(Math,g.map((function(e){
                                return e.position.y
                            }))),m=Math.max.apply(Math,g.map((function(e){
                                return e.position.y
                            }))),f=Math.max(1,m-c);
                            [].concat(g).sort((function(e,t){
                                return t.position.y-e.position.y
                            })).forEach((function(e,t){
                                var a=(e.position.y-c)/f,o=e.scale*(1-.2*a);
                                n.playChangeFallingMoonblade(i,h,s,e.position,o,n.getFallingWeaponStartDelaySeconds(e,t),t)
                            }))
                        }
                    }
                }))
            }))
        }
    }
    destroy() {
        this.weizhengArrowSheet.reset(),this.weizhengArrowImpactSheet.reset(),this.yangjianSpearSheet.reset(),this.yangjianSpearImpactSheet.reset(),this.changeMoonfallSheet.reset(),this.changeMoonfallImpactSheet.reset(),this.lijingArrowSheet.reset(),this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    playFallingWeaponRain(e,t,n,i) {
        var a,o=this,l=this.deps.getUnitsLayer(),r=this.deps.getLayout();
        if(l&&r){
            var s=null!=(a=this.deps.getUnitGridPosition(e.ownerUid))?a:{
                x:0,y:0
            },h=l.getChildByName("Unit_"+e.ownerUid),p=this.toBoardPosition(s.x,s.y,null==h?void 0:h.position);
            t.load((function(t){
                var a,r=t.frames,s=t.sheetFrame,h=null!=(a=r[0])?a:s;
                n.load((function(t){
                    var n=t.frames;
                    if(l.isValid&&0!==n.length){
                        d.playHeroFightVoice(e.ownerUnitId);
                        var a=o.buildFallingWeaponRouteDrops(e.ownerUid),r=o.buildWeizhengSwordDrops(p,e.ownerUid),s=o.mergeFallingWeaponHitEventDrops(e,a.length>0?a:r);
                        if(0!==s.length){
                            var u=Math.min.apply(Math,s.map((function(e){
                                return e.position.y
                            }))),g=Math.max.apply(Math,s.map((function(e){
                                return e.position.y
                            }))),c=Math.max(1,g-u);
                            [].concat(s).sort((function(e,t){
                                return t.position.y-e.position.y
                            })).forEach((function(e,t){
                                var a=(e.position.y-u)/c,r=e.scale*(1-.2*a);
                                o.playWeizhengFallingSword(l,h,n,e.position,r,o.getFallingWeaponStartDelaySeconds(e,t),null!=i?i:e.angle,t)
                            }))
                        }
                    }
                }))
            }))
        }
    }
    buildFallingWeaponRouteDrops(e,t) {
        var n=this;
        void 0===t&&(t=y);
        var a=this.deps.getLayout();
        if(!a)return[];
        var o=this.deps.getFallingWeaponRoutePath();
        if(o.length<2)return[];
        for(var l=o.map((function(e){
            return n.deps.getBoardPosition(e)
        })),r=Math.min(a.cellWidth,a.cellHeight),s=.32*r,h=.18*r,d=[],p=this.hashSeed(e,o.length,Math.round(l[0].x+l[l.length-1].y)),u=function(){
            return(p=1664525*p+1013904223>>>0)/4294967295
        },g=Math.max(1,t),c=0; c<g;
        c+=1){
            var m,f=g<=1?0:c/(g-1),S=f*(l.length-1),w=Math.min(l.length-2,Math.max(0,Math.floor(S))),v=Math.max(0,Math.min(1,S-w)),M=l[w],x=null!=(m=l[w+1])?m:M,F=new i(x.x-M.x,x.y-M.y,0);
            F.length()<=.001?F.set(0,-1,0):F.normalize();
            var W=new i(-F.y,F.x,0),I=2*(u()-.5)*s,C=2*(u()-.5)*h;
            d.push({
                position:new i(M.x+(x.x-M.x)*v+W.x*I+F.x*C,M.y+(x.y-M.y)*v+W.y*I+F.y*C,M.z+(x.z-M.z)*v),delaySeconds:f*z+.08*u(),scale:.66+.34*u(),angle:18*(u()-.5)
            })
        }return d
    }
    buildLijingHitEventDrops(e) {
        var t,n=this,i=null!=(t=e.hitEvents)?t:[];
        return 0===i.length?[]:i.slice(0,15).map((function(e,t){
            return{
                position:n.toRouteBoardPosition(e.impactX,e.impactY),delaySeconds:0,launchDelaySeconds:Math.max(0,e.delaySeconds-.92),scale:.86+t%4*.025,angle:0
            }
        }))
    }
    mergeFallingWeaponHitEventDrops(e,t) {
        var n=this.buildFallingWeaponHitEventDrops(e);
        return 0===n.length?t:[].concat(n,t.slice(n.length)).slice(0,y)
    }
    buildFallingWeaponHitEventDrops(e) {
        var t,n=this,i=null!=(t=e.hitEvents)?t:[];
        return 0===i.length?[]:i.slice(0,y).map((function(e,t){
            return{
                position:n.toRouteBoardPosition(e.impactX,e.impactY),delaySeconds:0,impactDelaySeconds:Math.max(0,e.delaySeconds),scale:.66+t%5*.07,angle:0
            }
        }))
    }
    getFallingWeaponStartDelaySeconds(e,t) {
        return void 0===e.impactDelaySeconds?e.delaySeconds:Math.max(0,e.impactDelaySeconds-this.getFallingWeaponImpactOffsetSeconds(t))
    }
    getFallingWeaponImpactOffsetSeconds(e) {
        return 1.28+F*(.86+e%4*.045)
    }
    buildWeizhengSwordDrops(e,t) {
        var n=this.deps.getLayout();
        if(!n)return[];
        for(var a=4*(n.cellWidth+n.cellGapX),o=4*(n.cellHeight+n.cellGapY),l=.46*Math.min(n.cellWidth,n.cellHeight),r=[],s=this.hashSeed(t,Math.round(e.x),Math.round(e.y)),h=function(){
            return(s=1664525*s+1013904223>>>0)/4294967295
        },d=0,p=function(){
            d+=1; var t=h()*Math.PI*2,n=Math.sqrt(h()),s=Math.cos(t)*a*n,p=Math.sin(t)*o*n*.82,u=new i(e.x+s,e.y+p,e.z);
            if(r.some((function(e){
                return i.distance(e.position,u)<l
            }))&&r.length<17.28)return 1;
            r.push({
                position:u,delaySeconds:h()*z,scale:.55+.45*h(),angle:0
            })
        };
        r.length<y&&d<432;
        )p();
        for(; r.length<y;
        ){
            var u=r.length,g=2*Math.PI*u/y,c=.45+u%5*.11;
            r.push({
                position:new i(e.x+Math.cos(g)*a*c,e.y+Math.sin(g)*o*c*.82,e.z),delaySeconds:u/y*z,scale:.64+u%5*.09,angle:0
            })
        }return r
    }
    playLijingFallingArrow(e,t,n,h,d,p) {
        var u,g,m,f,S=this;
        if(e.isValid){
            var y=this.deps.getSkillVisualBudget().reserveRequired("fallingWeapon"),v=this.pool.acquire(c,(function(){
                return S.createLijingArrowNode()
            }));
            this.visualBudgetTokens.set(v,y),a.stopAllByTarget(v);
            var M=null!=(u=v.getComponent(o))?u:v.addComponent(o);
            M.spriteFrame=t,M.sizeMode=o.SizeMode.CUSTOM,M.color=w,(null!=(g=v.getComponent(l))?g:v.addComponent(l)).setContentSize(24,88);
            var x=null!=(m=v.getComponent(r))?m:v.addComponent(r);
            a.stopAllByTarget(x),x.opacity=0;
            var F=null!=(f=d.launchDelaySeconds)?f:.055*p+.2*d.delaySeconds,z=new i(h.x+5*(p%3-1),h.y+p%2*4,h.z),W=new i(d.position.x,d.position.y+12,d.position.z),I=new i(z.x+(W.x-z.x)*(.34+p%4*.045)+42*(p%5-2),Math.max(z.y,W.y)+360+p%3*26,z.z),C=new i(z.x+.32*(I.x-z.x),z.y+244.8,z.z),B=new i(I.x+.56*(W.x-I.x)+10*(p%3-1),I.y-360*.12,z.z),b=.86+p%4*.025,P={
                t:0
            };
            v.name="LijingArrowRain_"+p,v.setPosition(z),v.setScale(new i(b,b,1)),v.setRotationFromEuler(0,0,0),e.addChild(v),v.setSiblingIndex(e.children.length-1);
            var j=function(e,t,n,a){
                var o=Math.max(0,Math.min(1,a)),l=1-o;
                return new i(l*l*e.x+2*l*o*t.x+o*o*n.x,l*l*e.y+2*l*o*t.y+o*o*n.y,e.z)
            },V=function(e){
                var t=Math.max(0,Math.min(1,e)),n=.43;
                if(t<=n){
                    var i=Math.sin(t/n*Math.PI*.5);
                    return j(z,C,I,i)
                }var a=(t-n)/(1-n);
                return j(I,B,W,a*a)
            },U=function(){
                if(v.isValid){
                    var e=V(P.t),t=V(Math.min(1,P.t+.025));
                    v.setPosition(e),v.setRotationFromEuler(0,0,S.getUpwardSpriteAngleFromPoints(e,t));
                    var n=b*(1-.06*Math.sin(Math.PI*Math.max(0,Math.min(1,P.t))));
                    v.setScale(new i(n,n,1))
                }
            };
            U(),s(x).delay(F).to(.06,{
                opacity:255
            },{
                easing:"quadOut"
            }).start(),s(P).delay(F).to(.92,{
                t:1
            },{
                easing:"linear",onUpdate:U
            }).call((function(){
                v.isValid&&(v.setPosition(W),S.playWeizhengSwordImpact(e,n,W,b),S.releasePooledSkillNode(c,v))
            })).start()
        }
    }
    hashSeed(e,t,n) {
        var i=73856093*e^19349663*t^83492791*n;
        return(i>>>=0)||2463534242
    }
    getUpwardSpriteAngleFromPoints(e,t) {
        return 180*Math.atan2(t.y-e.y,t.x-e.x)/Math.PI-90
    }
    playWeizhengFallingSword(e,t,n,a,l,h,p,u) {
        var g,c,f=this;
        if(e.isValid){
            var S=this.deps.getSkillVisualBudget().reserveRequired("fallingWeapon"),w=this.pool.acquire(m,(function(){
                return f.createTrimmedSpriteNode("WeizhengSword")
            }));
            this.visualBudgetTokens.set(w,S),w.name="WeizhengSword_"+u;
            var y=null!=(g=w.getComponent(o))?g:w.addComponent(o);
            y.spriteFrame=t,y.sizeMode=o.SizeMode.TRIMMED;
            var z=null!=(c=w.getComponent(r))?c:w.addComponent(r);
            z.opacity=0;
            var I=Math.max(t.originalSize.width,t.originalSize.height),C=(I>0?173/I:1)*l;
            w.setScale(new i(C,C,1)),w.angle=p;
            var B=new i(a.x,a.y+v,a.z),b=new i(a.x,a.y+v+32,a.z),P=new i(b.x,b.y+10*(u%2==0?1:-1),b.z),j=new i(b.x,b.y+26,b.z);
            w.setPosition(B),e.addChild(w),w.setSiblingIndex(e.children.length-1),s(z).delay(h).to(.24,{
                opacity:255
            },{
                easing:"quadOut"
            }).start(),s(w).delay(h).to(M,{
                position:b
            },{
                easing:"quadOut"
            }).to(.525,{
                position:P
            },{
                easing:"sineInOut"
            }).to(.525,{
                position:b
            },{
                easing:"sineInOut"
            }).to(x,{
                position:j,scale:new i(1.08*C,1.08*C,1)
            },{
                easing:"quadOut"
            }).to(F*(.86+u%4*.045),{
                position:a,scale:new i(C*W,C*W,1)
            },{
                easing:"quartIn"
            }).call((function(){
                w.isValid&&f.releasePooledSkillNode(m,w),u%4==0&&d.playHeroWeaponSpearSfx(),f.playWeizhengSwordImpact(e,n,a,C)
            })).start()
        }
    }
    playChangeFallingMoonblade(e,t,n,a,l,h,p) {
        var u,g,c=this;
        if(e.isValid){
            var m=this.deps.getSkillVisualBudget().reserveRequired("fallingWeapon"),S=this.pool.acquire(f,(function(){
                return c.createTrimmedSpriteNode("ChangeMoonfall")
            }));
            this.visualBudgetTokens.set(S,m),S.name="ChangeMoonfall_"+p;
            var w=null!=(u=S.getComponent(o))?u:S.addComponent(o);
            w.spriteFrame=t,w.sizeMode=o.SizeMode.TRIMMED;
            var y=null!=(g=S.getComponent(r))?g:S.addComponent(r);
            y.opacity=0;
            var z=Math.max(t.originalSize.width,t.originalSize.height),I=(z>0?64/z:1)*l;
            S.setScale(new i(I,I,1)),S.angle=0;
            var C=new i(a.x,a.y+v,a.z),B=new i(a.x,a.y+v+32,a.z),b=new i(B.x,B.y+10*(p%2==0?1:-1),B.z),P=new i(B.x,B.y+26,B.z);
            S.setPosition(C),e.addChild(S),S.setSiblingIndex(e.children.length-1),s(y).delay(h).to(.24,{
                opacity:255
            },{
                easing:"quadOut"
            }).start(),s(S).delay(h).to(M,{
                position:B
            },{
                easing:"quadOut"
            }).to(.525,{
                position:b
            },{
                easing:"sineInOut"
            }).to(.525,{
                position:B
            },{
                easing:"sineInOut"
            }).to(x,{
                position:P,scale:new i(1.08*I,1.08*I,1)
            },{
                easing:"quadOut"
            }).to(F*(.86+p%4*.045),{
                position:a,scale:new i(I*W,I*W,1)
            },{
                easing:"quartIn"
            }).call((function(){
                S.isValid&&c.releasePooledSkillNode(f,S),p%4==0&&d.playHeroWeaponSpearSfx(),c.playWeizhengSwordImpact(e,n,a,I)
            })).start()
        }
    }
    playWeizhengSwordImpact(e,t,n,a) {
        var l,h,d=this;
        if(e.isValid&&0!==t.length&&!(this.pool.getActiveCount(S)>=24)){
            var p=this.reserveVisualBudget("impact");
            if(p){
                var u=this.pool.acquire(S,(function(){
                    return d.createTrimmedSpriteNode("WeizhengSwordImpact")
                }));
                this.visualBudgetTokens.set(u,p),u.name="WeizhengSwordImpact";
                var g=null!=(l=u.getComponent(o))?l:u.addComponent(o);
                g.sizeMode=o.SizeMode.TRIMMED,(null!=(h=u.getComponent(r))?h:u.addComponent(r)).opacity=255;
                var c=t[0],m=Math.max(c.originalSize.width,c.originalSize.height),f=(m>0?96/m:1)*Math.max(.85,Math.min(1.18,1.08*a));
                u.setScale(new i(f,f,1)),u.setPosition(n),e.addChild(u),u.setSiblingIndex(e.children.length-1),g.spriteFrame=c;
                s({
                    f:0
                }).to(.26,{
                    f:t.length-1
                },{
                    easing:"linear",onUpdate:function(e){
                        var n;
                        if(u.isValid){
                            var i=Math.min(t.length-1,Math.floor(Math.max(0,e.f)));
                            g.spriteFrame=null!=(n=t[i])?n:c
                        }
                    }
                }).call((function(){
                    u.isValid&&d.releasePooledSkillNode(S,u)
                })).start()
            }
        }
    }
    toBoardPosition(e,t,n) {
        var a=this.deps.getMap();
        if(!a)return null!=n?n:new i(0,0,0);
        var o=Number.isInteger(e)&&Math.abs(e-Math.round(e))<Number.EPSILON,l=Number.isInteger(t)&&Math.abs(t-Math.round(t))<Number.EPSILON,r=e>=-2&&e<=a.width+2,s=t>=-2&&t<=a.height+2;
        return o&&l&&r&&s?this.deps.getBoardPosition({
            x:e,y:t
        }):new i(e,t,0)
    }
    toRouteBoardPosition(e,t) {
        var n=this.deps.getMap();
        if(!n)return new i(e,t,0);
        var a=e>=-2&&e<=n.width+2,o=t>=-2&&t<=n.height+2;
        return a&&o?this.deps.getBoardPosition({
            x:e,y:t
        }):new i(e,t,0)
    }
    createLijingArrowNode() {
        var e=new h("LijingArrowRain");
        return e.addComponent(l).setContentSize(24,88),e.addComponent(o).sizeMode=o.SizeMode.CUSTOM,e.addComponent(r).opacity=255,e
    }
    createTrimmedSpriteNode(e) {
        var t=new h(e);
        return t.addComponent(o).sizeMode=o.SizeMode.TRIMMED,t.addComponent(r).opacity=255,t
    }
    reserveVisualBudget(e) {
        return this.deps.getSkillVisualBudget().tryReserve(e)
    }
    releasePooledSkillNode(e,t) {
        this.releaseVisualBudgetToken(t),this.pool.release(e,t)
    }
    releaseVisualBudgetToken(e) {
        var t=this.visualBudgetTokens.get(e);
        t&&(t.release(),this.visualBudgetTokens.delete(e))
    }
}

const e = BattleFallingWeaponSkillView;
