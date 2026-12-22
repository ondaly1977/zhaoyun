// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemySpawnArrowHintView.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Tween, UIOpacity, tween, Sprite } from 'cc';
import { MONSTER_SPAWN_WARNING_LEAD_SECONDS, GRID_DIRECTIONS } from './BattleConstants';
import { BattleGridRules } from './BattleGridRules';

const t = extendsHelper;
const r = createForOfIteratorHelperLoose;
const n = cclegacy;
const a = Node;
const i = Vec3;
const o = Tween;
const s = UIOpacity;
const p = tween;
const l = Sprite;
const u = MONSTER_SPAWN_WARNING_LEAD_SECONDS;
const y = GRID_DIRECTIONS;
const w = BattleGridRules;

var d = .12;
var h = u-d;

export class BattleEnemySpawnArrowHintView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.preSpawnArrowLayer=null,this.deps=e
    }
    playSpawnArrowHint(e) {
        "monster"!==e.side||!e.path||e.path.length<2||this.playSpawnArrowHintForRoute(e.path)
    }
    playSpawnArrowHintForCell(e) {
        var t=this.findMonsterRoutePath(e);
        t.length<2||this.playSpawnArrowHintForRoute(t)
    }
    playSpawnArrowHintForRoute(e) {
        var r=this,n=this.deps.getEnemySpawnArrowSpriteFrame();
        if(n){
            var a=this.deps.getEffectsLayer();
            a&&this.createEnemySpawnArrowPair(a,e[1],e[0],e[1],n)
        }else{
            var i=e.map((function(e){
                return t({

                },e)
            }));
            this.deps.ensureEnemySpawnArrowSpriteFrame((function(){
                r.playSpawnArrowHintForRoute(i)
            }))
        }
    }
    showPreSpawnRouteArrowHints() {
        var e,t=this,n=this.deps.getMap();
        if(n){
            var o=this.deps.getEnemySpawnArrowSpriteFrame();
            if(o){
                if(null==(e=this.preSpawnArrowLayer)||!e.isValid){
                    var s=this.deps.getEffectsLayer();
                    if(s){
                        var p=new a("PreSpawnArrowLayer");
                        this.deps.ensureTransform(p,this.deps.getBoardVisualWidth(),this.deps.getBoardVisualHeight()),p.setPosition(new i(0,0,0)),s.addChild(p),this.preSpawnArrowLayer=p;
                        for(var l,u=r(n.enemySpawnCells); !(l=u()).done;
                        ){
                            var y=l.value,w=this.findMonsterRoutePath(y);
                            w.length<2||this.createEnemySpawnArrowPair(p,w[1],w[0],w[1],o,!0)
                        }
                    }
                }
            }else this.deps.ensureEnemySpawnArrowSpriteFrame((function(){
                return t.showPreSpawnRouteArrowHints()
            }))
        }
    }
    hidePreSpawnRouteArrowHints() {
        var e,t=this.preSpawnArrowLayer;
        if(this.preSpawnArrowLayer=null,null!=t&&t.isValid){
            o.stopAllByTarget(t);
            var r=null!=(e=t.getComponent(s))?e:t.addComponent(s);
            o.stopAllByTarget(r),p(r).to(.25,{
                opacity:0
            },{
                easing:"quadIn"
            }).call((function(){
                return t.destroy()
            })).start()
        }
    }
    reset() {
        this.preSpawnArrowLayer=null
    }
    createEnemySpawnArrowPair(e,t,r,n,o,p) {
        void 0===p&&(p=!1);
        var u={
            x:Math.max(-1,Math.min(1,n.x-r.x)),y:Math.max(-1,Math.min(1,n.y-r.y))
        };
        if(Math.abs(u.x)+Math.abs(u.y)===1)for(var y=this.deps.getCellPosition(t),w=.28*Math.min(this.deps.getCellWidth(),this.deps.getCellHeight()),d=.08*Math.min(this.deps.getCellWidth(),this.deps.getCellHeight()),h=this.getEnemySpawnArrowRotation(u),f=0; f<2;
        f+=1){
            var c=new a("EnemySpawnArrow_"+r.x+"_"+r.y+"_"+f);
            c.addComponent(l).spriteFrame=o,this.deps.ensureTransform(c,62,30);
            var S=c.addComponent(s);
            S.opacity=0===f?45:85,c.setRotationFromEuler(0,0,h);
            var m=(f-.5)*w,v=new i(y.x+u.x*m,y.y-u.y*m,0),g=new i(v.x-u.x*d,v.y+u.y*d,0),A=new i(v.x+u.x*d,v.y-u.y*d,0);
            c.setPosition(g),e.addChild(c),this.playArrowTween(c,S,g,A,f,p)
        }
    }
    playArrowTween(e,t,r,n,a,i) {
        if(i)return p(e).delay(a*d).repeatForever(p().set({
            position:r
        }).to(h,{
            position:n
        },{
            easing:"quadOut"
        }).delay(d)).start(),void p(t).delay(a*d).repeatForever(p().set({
            opacity:20
        }).to(.35*h,{
            opacity:110
        },{
            easing:"quadOut"
        }).to(.65*h,{
            opacity:22
        },{
            easing:"quadIn"
        }).delay(d)).start();
        p(e).delay(a*d).set({
            position:r
        }).to(h,{
            position:n
        },{
            easing:"quadOut"
        }).call((function(){
            return e.destroy()
        })).start(),p(t).delay(a*d).set({
            opacity:20
        }).to(.35*h,{
            opacity:110
        },{
            easing:"quadOut"
        }).to(.65*h,{
            opacity:0
        },{
            easing:"quadIn"
        }).start()
    }
    getEnemySpawnArrowRotation(e) {
        return e.x>0?90:e.x<0?-90:e.y<0?180:0
    }
    findMonsterRoutePath(e) {
        var n,a=this.deps.getMap();
        if(!a)return[t({

        },e)];
        var i=w.isEnemySideCell(a,e)?a.enemyCoreCell:a.playerCoreCell,o=new Set((null!=(n=a.guaranteedRoute)?n:[]).map((function(e){
            return w.key(e)
        })));
        o.add(w.key(e)),o.add(w.key(i));
        var s=[t({

        },e)],p=new Map;
        for(p.set(w.key(e),null); s.length>0;
        ){
            var l=s.shift();
            if(w.sameCell(l,i))break;
            for(var u,d=r(y); !(u=d()).done;
            ){
                var h=u.value,f={
                    x:l.x+h.x,y:l.y+h.y
                },c=w.key(f);
                w.isInside(a,f)&&o.has(c)&&!p.has(c)&&(p.set(c,w.key(l)),s.push(f))
            }
        }var S=w.key(i);
        if(!p.has(S))return[t({

        },e)];
        for(var m=[],v=S; v;
        ){
            var g;
            m.push(w.parseKey(v)),v=null!=(g=p.get(v))?g:null
        }return m.reverse()
    }
}

const e = BattleEnemySpawnArrowHintView;
