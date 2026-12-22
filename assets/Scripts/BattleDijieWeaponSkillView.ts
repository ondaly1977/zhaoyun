// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDijieWeaponSkillView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose, extendsHelper } from './babelHelpers';
import { cclegacy, Tween, UITransform, Sprite, UIOpacity, tween, Vec3, Node } from 'cc';
import { AudioManager } from './AudioManager';
import { BattleNodePool } from './BattleNodePool';
import { BattleSpriteSheetFrameCache } from './BattleSpriteSheetFrameCache';

const t = createForOfIteratorHelperLoose;
const n = extendsHelper;
const a = cclegacy;
const i = Tween;
const o = UITransform;
const s = Sprite;
const r = UIOpacity;
const l = tween;
const h = Vec3;
const d = Node;
const u = AudioManager;
const c = BattleNodePool;
const g = BattleSpriteSheetFrameCache;

var p = "ShasengQuicksandCell";
var f = "ShasengWavePath";
var m = "BajieLandingSmoke";
var v = .36;

export class BattleDijieWeaponSkillView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.pool=new c,this.activeBajieReturnMotion=null,this.activeShasengFlowMotion=null,this.shasengTrailNodes=[],this.animationTokens=new WeakMap,this.nextAnimationToken=1,this.shasengQuicksandSheet=new g({
            path:"textures/battle/effects/quicksand/spriteFrame",columns:2,rows:4,sourceMode:"full",warningLabel:"[BattleDijieWeaponSkillView] Failed to load Shaseng quicksand sprite frame"
        }),this.shasengWaveSheet=new g({
            path:"textures/battle/effects/shaseng/spriteFrame",columns:2,rows:4,sourceMode:"full",warningLabel:"[BattleDijieWeaponSkillView] Failed to load Shaseng wave sprite frame"
        }),this.bajieLandingSmokeSheet=new g({
            path:"textures/battle/effects/effect_smoke3/spriteFrame",columns:4,rows:4,sourceMode:"full",warningLabel:"[BattleDijieWeaponSkillView] Failed to load Bajie landing smoke sprite frame"
        }),this.deps=e
    }
    preloadSkillAssets() {
        this.shasengQuicksandSheet.preload(),this.shasengWaveSheet.preload(),this.bajieLandingSmokeSheet.preload()
    }
    playPresentationEffects(e,t) {
        "shasengWavePath"!==e.presentationId?("shasengFlow"===t.textMotion&&this.playShasengTextFlow(e,t),"shasengQuicksand"===t.areaTrail&&this.playShasengQuicksandTrail(e,t),"bajieOrbit"===t.textMotion&&this.playBajieTextOrbit(e,t)):this.playShasengWavePath(e)
    }
    destroy() {
        this.activeBajieReturnMotion&&(i.stopAllByTarget(this.activeBajieReturnMotion),this.activeBajieReturnMotion=null),this.activeShasengFlowMotion&&(i.stopAllByTarget(this.activeShasengFlowMotion),this.activeShasengFlowMotion=null);
        for(var e=0,t=[].concat(this.shasengTrailNodes); e<t.length;
        e++){
            var n=t[e];
            this.removeShasengTrailNode(n)
        }this.shasengTrailNodes.length=0,this.shasengQuicksandSheet.reset(),this.shasengWaveSheet.reset(),this.bajieLandingSmokeSheet.reset(),this.pool.clear()
    }
    getPoolStats() {
        return this.pool.getStats()
    }
    playShasengWavePath(e) {
        var t=this,n=this.deps.getUnitsLayer(),a=this.deps.getLayout(),h=this.deps.getMap();
        if(n&&a&&h){
            var d=this.getShasengWaveRouteGridPath(h);
            d.length<2||this.shasengWaveSheet.load((function(h){
                var c,g,p,m,S=h.frames,y=h.sheetFrame;
                if(n.isValid){
                    var x=null!=(c=S[0])?c:y,M=t.pool.acquire(f,(function(){
                        return t.createShasengWaveNode()
                    })),w=t.activateAnimationToken(M);
                    i.stopAllByTarget(M),M.name="ShasengWavePath",M.layer=n.layer,M.setPosition(t.deps.getBoardPosition(d[0])),t.applyShasengWaveDirection(M,d[0],d[1]);
                    var T=null!=(g=M.getComponent(o))?g:M.addComponent(o),C=t.getShasengWaveDisplaySize(a,x);
                    T.setContentSize(C.width,C.height);
                    var R=null!=(p=M.getComponent(s))?p:M.addComponent(s);
                    R.sizeMode=s.SizeMode.CUSTOM,R.spriteFrame=x;
                    var k=null!=(m=M.getComponent(r))?m:M.addComponent(r);
                    i.stopAllByTarget(k),k.opacity=0,n.addChild(M),M.setSiblingIndex(n.children.length-1),u.playHeroFightVoice(e.ownerUnitId);
                    var P=Math.max(0,(d.length-1)*v);
                    l(k).to(.06,{
                        opacity:255
                    },{
                        easing:"quadOut"
                    }).delay(Math.max(0,P-.06-.16)).to(.16,{
                        opacity:0
                    },{
                        easing:"quadIn"
                    }).start();
                    for(var j=l(M),B=function(){
                        var e=d[F],n=d[F+1],a=t.deps.getBoardPosition(n); j=j.call((function(){
                            M.isValid&&t.isAnimationTokenActive(M,w)&&(t.applyShasengWaveDirection(M,e,n),t.playShasengWaveSegmentFrames(M,R,S,w))
                        })).to(v,{
                            position:a
                        },{
                            easing:"linear"
                        })
                    },F=0;
                    F<d.length-1;
                    F+=1)B();
                    j.call((function(){
                        M.isValid&&t.isAnimationTokenActive(M,w)&&(i.stopAllByTarget(k),M.angle=0,k.opacity=255,t.releasePooledSkillNode(f,M))
                    })).start()
                }
            }))
        }
    }
    playShasengQuicksandTrail(e,n) {
        var a=this,i=e.areaEffects;
        if(i&&0!==i.length){
            var d=this.deps.getUnitsLayer();
            if(d){
                var u=this.deps.getLayout(),c=this.deps.getMap();
                if(u&&c){
                    var g=function(e,t,i){
                        var c,g,f,m=a.shasengQuicksandSheet.frames,v=Math.max(1,m.length),S=a.pool.acquire(p,(function(){
                            return a.createShasengQuicksandNode()
                        }));
                        S.name="ShasengQuicksandCell_"+e.x+"_"+e.y;
                        var y=a.activateAnimationToken(S);
                        S.setPosition(a.deps.getBoardPosition(e)),d.addChild(S),(null!=(c=S.getComponent(o))?c:S.addComponent(o)).setContentSize(u.cellWidth,u.cellHeight);
                        var x=null!=(g=S.getComponent(s))?g:S.addComponent(s),M=null!=(f=S.getComponent(r))?f:S.addComponent(r);
                        x.sizeMode=s.SizeMode.CUSTOM,x.spriteFrame=i,S.setScale(new h(1,1,1)),S.angle=0,S.setSiblingIndex(d.children.length-1),a.shasengTrailNodes.push(S),M.opacity=255;
                        var w={
                            f:0
                        };
                        if(v>1){
                            var T=Math.max(.04,n.shasengQuicksandLoopSeconds/Math.max(1,v));
                            !function e(){
                                S.isValid&&d.isValid&&a.isAnimationTokenActive(S,y)&&l(w).set({
                                    f:0
                                }).to(T,{
                                    f:v-1
                                },{
                                    easing:"linear",onUpdate:function(e){
                                        var t;
                                        if(S.isValid&&a.isAnimationTokenActive(S,y)){
                                            var n=Math.min(v-1,Math.floor(Math.max(0,e.f)));
                                            x.spriteFrame=null!=(t=m[n])?t:i
                                        }
                                    }
                                }).call((function(){
                                    S.isValid&&a.isAnimationTokenActive(S,y)&&e()
                                })).start()
                            }()
                        }else x.spriteFrame=i;
                        a.scheduleTrailRemoval(S,t)
                    };
                    this.ensureShasengQuicksandFrames((function(e){
                        var n;
                        if(d.isValid){
                            var o=null!=(n=a.shasengQuicksandSheet.frames[0])?n:e,s=a.deps.getMonsterRouteGridPath();
                            if(s.length>0)for(var r,l,h,u=new Set,c=null!=(r=null==(l=i[0])?void 0:l.durationSeconds)?r:10,p=t(s); !(h=p()).done;
                            ){
                                var f=h.value,m=f.x+","+f.y;
                                u.has(m)||(u.add(m),g(f,c,o))
                            }else for(var v,S=t(i); !(v=S()).done;
                            ){
                                var y=v.value;
                                "slowZone"===y.areaType&&g({
                                    x:Math.round(y.startX),y:Math.round(y.startY)
                                },y.durationSeconds,o)
                            }
                        }
                    }))
                }
            }
        }
    }
    getShasengWaveRouteGridPath(e) {
        var t,a=this.deps.getMonsterRouteGridPath(),i=(a.length>=2?a:null!=(t=e.guaranteedRoute)?t:[]).map((function(e){
            return{
                x:e.x,y:e.y
            }
        }));
        if(i.length<2)return i;
        var o=this.findNearestRouteIndex(i,e.playerCoreCell),s=this.findNearestRouteIndex(i,this.getClosestEnemySpawnCell(e)),r=o>=0&&s>=0&&o>s?[].concat(i).reverse():i,l=r[0];
        return!l||l.x===e.playerCoreCell.x&&l.y===e.playerCoreCell.y?r:[n({

        },e.playerCoreCell)].concat(r)
    }
    applyShasengWaveDirection(e,t,n) {
        var a=this.deps.getBoardPosition(t),i=this.deps.getBoardPosition(n),o=i.x-a.x,s=i.y-a.y;
        if(Math.abs(o)>=Math.abs(s))return e.angle=0,void e.setScale(new h(o<0?-1:1,1,1));
        e.angle=s>=0?90:-90,e.setScale(new h(1,1,1))
    }
    playShasengWaveSegmentFrames(e,t,n,a) {
        var i=this,o=n.length;
        if(o<=1){
            var s;
            t.spriteFrame=null!=(s=n[0])?s:t.spriteFrame
        }else{
            t.spriteFrame=n[0];
            l({
                f:0
            }).to(v,{
                f:o
            },{
                easing:"linear",onUpdate:function(s){
                    var r;
                    if(e.isValid&&t.isValid&&i.isAnimationTokenActive(e,a)){
                        var l=Math.floor(Math.max(0,s.f))%o;
                        t.spriteFrame=null!=(r=n[l])?r:n[0]
                    }
                }
            }).start()
        }
    }
    getShasengWaveDisplaySize(e,t) {
        var n=t.originalSize.width||t.rect.width||1,a=t.originalSize.height||t.rect.height||n,i=1.75*e.cellWidth;
        return{
            width:i,height:i*(a/n)
        }
    }
    scheduleTrailRemoval(e,t) {
        var n=this,a=Math.max(.05,t),i=e.getComponent(r);
        if(i){
            var o=Math.max(.4,.2*a),s=Math.max(0,a-o);
            l(i).delay(s).to(o,{
                opacity:0
            },{
                easing:"quadOut"
            }).call((function(){
                return n.removeShasengTrailNode(e)
            })).start()
        }else this.removeShasengTrailNode(e)
    }
    removeShasengTrailNode(e) {
        if(null!=e&&e.isValid){
            var t=this.shasengTrailNodes.indexOf(e);
            t>=0&&this.shasengTrailNodes.splice(t,1),this.releasePooledSkillNode(p,e)
        }
    }
    playBajieTextOrbit(e,t) {
        var n,a,o=this,s=null!=(n=this.deps.getComposeTextNode(e.ownerUid))?n:this.deps.getUnitTextNode(e.ownerUid);
        if(null!=s&&s.isValid&&s.parent){
            var r=s.parent,d=s.worldPosition.clone(),c=null!=(a=this.deps.getTangSengPosition())?a:d,g=this.getBajieExitWorldPosition(),p=Math.min.apply(Math,e.projectiles.map((function(e){
                var n;
                return null!=(n=e.launchDelaySeconds)?n:t.bajieDashDelayOffsetSeconds
            }))),f=this.toLocalPosition(r,c),m=this.toLocalPosition(r,g),v=this.toLocalPosition(r,d),S=this.getBajieRouteToExitLocal(r,f,m,t);
            if(new h(S[S.length-1].x-f.x,S[S.length-1].y-f.y,0).length()<=.001)s.setPosition(v);
            else{
                i.stopAllByTarget(s),s.setPosition(f);
                for(var y=l(s).delay(p),x=Math.max(1,S.length-1),M=t.bajieDashToExitDurationSeconds/x,w=1; w<S.length;
                w+=1){
                    var T=w===S.length-1?"sineIn":"sineOut";
                    y=y.to(M,{
                        position:S[w]
                    },{
                        easing:T
                    })
                }var C=S[S.length-1],R=h.distance(C,v),k=Math.max(84,Math.min(190,.45*R)),P=this.activeBajieReturnMotion;
                P&&i.stopAllByTarget(P);
                var j={
                    t:0
                };
                this.activeBajieReturnMotion=j;
                y.call((function(){
                    l(j).to(t.bajieReturnDurationSeconds,{
                        t:1
                    },{
                        easing:"quadOut",onUpdate:function(){
                            !function(){
                                if(s.isValid&&o.activeBajieReturnMotion===j){
                                    var e=j.t,n=e*e*(3-2*e),a=Math.min(1,e/t.bajieReturnAscentRatio),i=1-t.bajieReturnAscentRatio,r=e<=t.bajieReturnAscentRatio?0:Math.min(1,(e-t.bajieReturnAscentRatio)/i),l=k*(1-Math.pow(1-a,1.25)),d=k*Math.pow(Math.max(0,1-r),t.bajieReturnArcSmoothness),u=e<=t.bajieReturnAscentRatio?l:k*d,c=e>=.92?.7*Math.pow((e-.92)/.08,2):0;
                                    s.setPosition(new h(C.x+(v.x-C.x)*n,C.y+(v.y-C.y)*n+Math.max(0,u-k*c),0))
                                }
                            }()
                        }
                    }).call((function(){
                        if(o.activeBajieReturnMotion===j&&s.isValid){
                            if(s.setPosition(v),u.playHeroFightVoice(e.ownerUnitId),o.playBajieLandingSmoke(r,v,t),s.isValid){
                                var n=s,a=new h(.96,.96,1),i=new h(1,1,1);
                                l(n).to(.05,{
                                    scale:a
                                },{
                                    easing:"quadOut"
                                }).to(.08,{
                                    scale:i
                                },{
                                    easing:"bounceOut"
                                }).start()
                            }o.activeBajieReturnMotion=null
                        }
                    })).start()
                })).start()
            }
        }
    }
    playShasengTextFlow(e,t) {
        var n,a,o=this,s=null!=(n=this.deps.getComposeTextNode(e.ownerUid))?n:this.deps.getUnitTextNode(e.ownerUid);
        if(null!=s&&s.isValid&&s.parent){
            var r=s.parent,d=s.worldPosition.clone(),c=null!=(a=this.deps.getTangSengPosition())?a:d,g=this.getBajieExitWorldPosition(),p=Math.min.apply(Math,e.projectiles.map((function(e){
                var t;
                return null!=(t=e.launchDelaySeconds)?t:0
            }))),f=this.toLocalPosition(r,c),m=this.toLocalPosition(r,g),v=this.toLocalPosition(r,d),S=this.getBajieRouteToExitLocal(r,f,m,t);
            if(new h(S[S.length-1].x-f.x,S[S.length-1].y-f.y,0).length()<=.001)s.setPosition(v);
            else{
                i.stopAllByTarget(s),s.setPosition(f);
                for(var y=l(s).delay(p),x=Math.max(1,S.length-1),M=t.shasengDashToExitDurationSeconds/x,w=1; w<S.length;
                w+=1)y=y.to(M,{
                    position:S[w]
                },{
                    easing:"sineOut"
                });
                var T=S[S.length-1],C=h.distance(T,v),R=Math.max(18,Math.min(60,.25*C)),k=this.activeShasengFlowMotion;
                k&&i.stopAllByTarget(k);
                var P={
                    phase:"go",t:0
                };
                this.activeShasengFlowMotion=P;
                l({
                    t:0
                }).delay(p).call((function(){
                    s.isValid&&o.activeShasengFlowMotion===P&&"go"===P.phase&&u.playHeroFightVoice(e.ownerUnitId)
                })).start();
                y.call((function(){
                    P.phase="return",P.t=0,l(P).to(t.shasengReturnDurationSeconds,{
                        t:1
                    },{
                        easing:"quadOut",onUpdate:function(){
                            !function(){
                                if(s.isValid&&o.activeShasengFlowMotion===P&&"return"===P.phase){
                                    var e=P.t,n=e*e*(3-2*e),a=Math.min(1,e/t.shasengFlowReturnAscentRatio),i=1-t.shasengFlowReturnAscentRatio,r=e<=t.shasengFlowReturnAscentRatio?0:Math.min(1,(e-t.shasengFlowReturnAscentRatio)/i),l=R*(1-Math.pow(1-a,1.25)),d=R*Math.pow(Math.max(0,1-r),t.shasengFlowReturnArcSmoothness),u=e<=t.shasengFlowReturnAscentRatio?l:R*d,c=e>=.93?.6*Math.pow((e-.93)/.07,2):0;
                                    s.setPosition(new h(T.x+(v.x-T.x)*n,T.y+(v.y-T.y)*n+Math.max(0,u-R*c),0))
                                }
                            }()
                        }
                    }).call((function(){
                        if(o.activeShasengFlowMotion===P&&s.isValid){
                            s.setPosition(v);
                            var e=new h(.96,.96,1),t=new h(1,1,1);
                            l(s).to(.05,{
                                scale:e
                            },{
                                easing:"quadOut"
                            }).to(.08,{
                                scale:t
                            },{
                                easing:"bounceOut"
                            }).start(),o.activeShasengFlowMotion=null
                        }
                    })).start()
                })).start()
            }
        }
    }
    ensureShasengQuicksandFrames(e) {
        this.shasengQuicksandSheet.load((function(t){
            var n=t.sheetFrame;
            return e(n)
        }))
    }
    playBajieLandingSmoke(e,t,n) {
        var a=this;
        e.isValid&&this.ensureBajieLandingSmokeFrames((function(){
            var i,o=a.bajieLandingSmokeSheet.frames;
            if(e.isValid&&0!==o.length){
                var r=a.pool.acquire(m,(function(){
                    return a.createBajieLandingSmokeNode()
                }));
                r.name="BajieLandingSmoke";
                var d=null!=(i=r.getComponent(s))?i:r.addComponent(s);
                d.sizeMode=s.SizeMode.CUSTOM,r.setPosition(t),r.setScale(new h(.9,.9,1)),e.addChild(r);
                l({
                    f:0
                }).set({
                    f:0
                }).to(n.bajieLandingSmokeDurationSeconds,{
                    f:o.length-1
                },{
                    easing:"linear",onUpdate:function(e){
                        if(r.isValid&&d.isValid){
                            var t=Math.min(o.length-1,Math.floor(e.f));
                            d.spriteFrame=o[t]
                        }
                    }
                }).call((function(){
                    r.isValid&&a.releasePooledSkillNode(m,r)
                })).start(),d.spriteFrame=o[0]
            }
        }))
    }
    ensureBajieLandingSmokeFrames(e) {
        this.bajieLandingSmokeSheet.load((function(){
            return e()
        }))
    }
    getBajieRouteToExitLocal(e,t,n,a) {
        var i=this,o=this.deps.getMonsterRouteGridPath();
        if(o&&o.length>=2){
            var s=o.map((function(t){
                return i.boardToParentLocal(e,i.deps.getBoardPosition(t))
            })),r=this.deps.getMap(),l=this.getBajieRouteFromPoints(t,s,o,!0,r);
            if(l.length>1)return l
        }var h=this.deps.getMap();
        if(!h||!h.guaranteedRoute||h.guaranteedRoute.length<2)return this.getBajieFallbackRouteLocal(t,n,a);
        var d=h.guaranteedRoute.map((function(t){
            return i.boardToParentLocal(e,i.deps.getBoardPosition(t))
        })),u=this.getBajieRouteFromPoints(t,d,h.guaranteedRoute,!1,h);
        return u.length>1?u:this.getBajieFallbackRouteLocal(t,n,a)
    }
    getBajieRouteFromPoints(e,t,n,a,i) {
        if(void 0===a&&(a=!1),t.length<2)return[e];
        var o=a?i:null,s=this.orientRouteForBajie(n,t,e,o);
        if(s.length<2)return[e];
        var r=this.projectPointToRoute(s,e),l=[e];
        return this.isVecApproximatelyEqual(e,r.projectedPoint)||l.push(r.projectedPoint),r.segmentIndex>=s.length-1?[e,s[s.length-1]]:(l.push.apply(l,s.slice(r.segmentIndex+1)),l)
    }
    orientRouteForBajie(e,t,n,a) {
        if(e.length<2||e.length!==t.length)return t;
        if(!a){
            var i=h.distance(n,t[0]);
            return h.distance(n,t[t.length-1])<i?[].concat(t).reverse():t
        }var o=this.findNearestRouteIndex(e,a.playerCoreCell),s=this.findNearestRouteIndex(e,this.getClosestEnemySpawnCell(a));
        if(o>=0&&s>=0&&o!==s)return o<s?[].concat(t):[].concat(t).reverse();
        var r=h.distance(n,t[0]);
        return h.distance(n,t[t.length-1])<r?[].concat(t).reverse():t
    }
    findNearestRouteIndex(e,t) {
        for(var n=-1,a=Number.POSITIVE_INFINITY,i=0; i<e.length;
        i+=1){
            var o=e[i],s=o.x-t.x,r=o.y-t.y,l=s*s+r*r;
            l<a&&(a=l,n=i)
        }return n
    }
    getClosestEnemySpawnCell(e) {
        if(0===e.enemySpawnCells.length)return e.playerCoreCell;
        if(1===e.enemySpawnCells.length)return e.enemySpawnCells[0];
        for(var n,a=e.playerCoreCell.x,i=e.playerCoreCell.y,o=e.enemySpawnCells[0],s=Number.POSITIVE_INFINITY,r=t(e.enemySpawnCells); !(n=r()).done;
        ){
            var l=n.value,h=l.x-a,d=l.y-i,u=h*h+d*d;
            u<s&&(s=u,o=l)
        }return o
    }
    projectPointToRoute(e,t) {
        for(var n=0,a=Number.POSITIVE_INFINITY,i=e[0].clone(),o=0; o<e.length-1;
        o+=1){
            var s=e[o],r=e[o+1],l=new h(r.x-s.x,r.y-s.y,0),d=l.x*l.x+l.y*l.y;
            if(d<=1e-4){
                var u=h.distance(t,s);
                u<a&&(a=u,n=o,i=s.clone())
            }else{
                var c=new h(t.x-s.x,t.y-s.y,0),g=(c.x*l.x+c.y*l.y)/d,p=Math.max(0,Math.min(1,g)),f=new h(s.x+l.x*p,s.y+l.y*p,0),m=h.distance(t,f);
                m<a&&(a=m,n=o,i=f)
            }
        }return{
            segmentIndex:n,projectedPoint:i
        }
    }
    isVecApproximatelyEqual(e,t) {
        return Math.abs(e.x-t.x)<1&&Math.abs(e.y-t.y)<1
    }
    boardToParentLocal(e,t) {
        var n=this.deps.getUnitsLayer(),a=null==n?void 0:n.getComponent(o),i=e.getComponent(o);
        if(!a||!i)return t;
        var s=a.convertToWorldSpaceAR(t);
        return i.convertToNodeSpaceAR(s)
    }
    getBajieFallbackRouteLocal(e,t,n) {
        var a=new h(t.x-e.x,t.y-e.y,0);
        if(a.length()<=.001)return[e];
        var i=a.normalize(),o=Math.min(a.length()*n.bajieOrbitBendRatio,n.bajieOrbitBendOffset),s=new h(-i.y,i.x,0);
        return[e,new h(e.x+i.x*a.length()*.38,e.y+i.y*a.length()*.38,0).add(new h(s.x*o,s.y*o,0)),new h(e.x+i.x*a.length()*.75,e.y+i.y*a.length()*.75,0).add(new h(-s.x*o,-s.y*o,0)),t]
    }
    getBajieExitWorldPosition() {
        var e,t=this.deps.getMap();
        if(!t||!t.enemySpawnCells.length)return null!=(e=this.deps.getTangSengPosition())?e:h.ZERO;
        var n=t.enemySpawnCells.reduce((function(e,t){
            return!e||t.x>e.x||t.x===e.x&&t.y>e.y?t:e
        }),t.enemySpawnCells[0]);
        return this.deps.getBoardPosition(n)
    }
    toLocalPosition(e,t) {
        var n,a=e.getComponent(o);
        return a&&null!=(n=a.convertToNodeSpaceAR(t))?n:t
    }
    createShasengQuicksandNode() {
        var e=new d("ShasengQuicksandCell");
        return e.addComponent(o).setContentSize(2,4),e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(r).opacity=255,e
    }
    createShasengWaveNode() {
        var e=new d("ShasengWavePath");
        return e.addComponent(o).setContentSize(1,1),e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(r).opacity=255,e
    }
    createBajieLandingSmokeNode() {
        var e=new d("BajieLandingSmoke");
        return e.addComponent(s).sizeMode=s.SizeMode.CUSTOM,e.addComponent(r).opacity=255,e
    }
    activateAnimationToken(e) {
        var t=this.nextAnimationToken;
        return this.nextAnimationToken+=1,this.animationTokens.set(e,t),t
    }
    isAnimationTokenActive(e,t) {
        return this.animationTokens.get(e)===t
    }
    releasePooledSkillNode(e,t) {
        this.animationTokens.delete(t),this.pool.release(e,t)
    }
}

const e = BattleDijieWeaponSkillView;
