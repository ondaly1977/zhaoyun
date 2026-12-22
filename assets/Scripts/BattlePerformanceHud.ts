// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePerformanceHud.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Color, Node, Graphics, Vec3, Label, UITransform } from 'cc';
import { setLabelOutline, setNodeLayerRecursive, ensureTransform } from './BattlePageNodeUtils';
import { getNodeChildCount } from './NodeChildren';

const e = createForOfIteratorHelperLoose;
const o = cclegacy;
const l = Color;
const a = Node;
const i = Graphics;
const n = Vec3;
const r = Label;
const s = UITransform;
const u = setLabelOutline;
const d = setNodeLayerRecursive;
const m = ensureTransform;
const h = getNodeChildCount;

var c = 356;
var p = new l(0,0,0,178);
var f = new l(220,245,222,255);
var v = new l(255,231,153,255);
var b = new l(255,138,112,255);
var g = new l(0,0,0,255);

export class BattlePerformanceHud {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.root=null,this.label=null,this.currentHeight=0,this.collapsed=!1,this.deps=t
    }
    render(t) {
        var e;
        if(this.isEnabled()){
            var o=this.deps.getParent();
            null!=o&&o.isValid&&(this.ensureNode(o),this.label&&null!=(e=this.root)&&e.isValid&&(this.layout(o),this.label.string=this.collapsed?this.formatCompact(t):this.formatExpanded(t),this.label.color=this.resolveTextColor(t)))
        }else this.dispose()
    }
    dispose() {
        var t;
        null!=(t=this.root)&&t.isValid&&this.root.destroy(),this.root=null,this.label=null
    }
    ensureNode(t) {
        var e;
        if(null==(e=this.root)||!e.isValid||this.root.parent!==t||!this.label){
            this.dispose();
            var o=new a("BattlePerformanceHud");
            o.layer=t.layer,t.addChild(o),o.setSiblingIndex(Math.max(0,h(t)-1)),o.addComponent(i);
            var l=new a("Label");
            l.layer=o.layer,l.setPosition(n.ZERO),o.addChild(l);
            var s=l.addComponent(r);
            s.fontSize=17,s.lineHeight=21,s.horizontalAlign=r.HorizontalAlign.LEFT,s.verticalAlign=r.VerticalAlign.TOP,s.enableWrapText=!1,s.overflow=r.Overflow.SHRINK,u(s,2,g),o.on(a.EventType.TOUCH_END,this.onTap,this),d(o,t.layer),this.root=o,this.label=s,this.currentHeight=0
        }
    }
    layout(t) {
        var e;
        if(null!=(e=this.root)&&e.isValid){
            var o=this.collapsed?46:262;
            this.applySize(o);
            var l=t.getComponent(s),a=(null==l?void 0:l.contentSize.width)||720,i=(null==l?void 0:l.contentSize.height)||1280;
            this.root.setPosition(-a/2+14+178,i/2-72-o/2,0),this.root.setSiblingIndex(Math.max(0,h(t)-1))
        }
    }
    applySize(t) {
        var e,o;
        if(null!=(e=this.root)&&e.isValid&&this.currentHeight!==t){
            m(this.root,c,t);
            var l=this.root.getComponent(i);
            l&&(l.clear(),l.fillColor=p,l.roundRect(-178,-t/2,c,t,10),l.fill()),null!=(o=this.label)&&o.node.isValid&&m(this.label.node,328,t-24),this.currentHeight=t
        }
    }
    formatCompact(t) {
        var e,o;
        return"PERF "+this.formatNumber(t.avgFps,0)+"fps  max "+this.formatNumber(t.maxFrameMs,1)+"ms  M "+(null!=(e=null==(o=t.simulator)?void 0:o.monsterUnitCount)?e:0)
    }
    formatExpanded(t) {
        var e,o,l,a,i,n,r,s,u,d,m,h,c,p=t.simulator,f=t.board,v=t.pagePool,b=null==f?void 0:f.transientPool,g=null==f?void 0:f.monsterPool,C=this.sumWeaponSkillPools(null==f?void 0:f.weaponSkillPools),N=null==f?void 0:f.skillVisualBudget,x=p?""+p.waveIndex:"-",S=p?this.formatNumber(p.elapsedSeconds,1)+"s":"-",P=p?p.unitCount+" P"+p.playerUnitCount+"/M"+p.monsterUnitCount:"-",T=null==p?void 0:p.updateTimings,F=T?this.formatNumber(1e3*T.lastInputDeltaSeconds,0)+">"+this.formatNumber(1e3*T.lastUpdateDeltaSeconds,0)+"ms clamp "+T.clampedFrameCount+"/"+this.formatNumber(T.clampedDiscardedSeconds,1)+"s":"-",M=T?"total "+this.formatNumber(T.maxTotalMs,1)+" weapon "+this.formatNumber(T.maxWeaponSkillsMs,1)+" combat "+this.formatNumber(T.maxCombatMs,1)+" move "+this.formatNumber(T.maxEnemyMovementMs,1):"-",y=T?"hit "+this.formatNumber(T.maxHitSchedulerMs,1)+" wave "+this.formatNumber(T.maxWaveSpawnsMs,1)+" faction "+this.formatNumber(T.maxFactionSynergiesMs,1)+" boss "+this.formatNumber(T.maxBossSkillsMs,1):"-";
        return["PERF "+this.formatNumber(t.avgFps,1)+"fps  max "+this.formatNumber(t.maxFrameMs,1)+"ms  slow "+t.slowFrameCount+"/"+t.frames+" hitch "+t.hitchFrameCount,"Update sim "+this.formatNumber(t.avgSimulatorUpdateMs,2)+"/"+this.formatNumber(t.maxSimulatorUpdateMs,2)+"ms  page "+this.formatNumber(t.avgPageUpdateMs,2)+"/"+this.formatNumber(t.maxPageUpdateMs,2)+"ms","SimDelta "+F,"SimStage "+M,"SimStage "+y,"Battle wave "+x+"  time "+S+"  units "+P+"  timers "+(null!=(e=null==p?void 0:p.weaponSkillTimerCount)?e:0)+" hits "+(null!=(o=null==p?void 0:p.scheduledHitCount)?o:0)+"/"+(null!=(l=null==p?void 0:p.pendingCombatHitCount)?l:0),"Nodes board "+(null!=(a=null==f?void 0:f.boardNodeCount)?a:0)+"  unit "+(null!=(i=null==f?void 0:f.unitNodeCount)?i:0)+"  fx "+(null!=(n=null==f?void 0:f.combatEffectNodeCount)?n:0)+"+"+(null!=(r=null==f?void 0:f.statusEffectNodeCount)?r:0)+"  pageFx "+t.pageEffectNodeCount,"Pool page A"+v.activeTotal+"/P"+v.pooledTotal+"/C"+v.created+"/R"+v.reused+"  board A"+(null!=(s=null==b?void 0:b.activeTotal)?s:0)+"/P"+(null!=(u=null==b?void 0:b.pooledTotal)?u:0),"SkillPools A"+C.active+"/P"+C.pooled+"/C"+C.created+"/R"+C.reused+"  top "+C.topKey,"MonsterPool A"+(null!=(d=null==g?void 0:g.activeTotal)?d:0)+"/P"+(null!=(m=null==g?void 0:g.pooledTotal)?m:0)+"  skillVisual A"+(null!=(h=null==N?void 0:N.activeTotal)?h:0)+"/D"+(null!=(c=null==N?void 0:N.deniedTotal)?c:0)].join("\n")
    }
    sumWeaponSkillPools(t) {
        if(!t)return{
            active:0,pooled:0,created:0,reused:0,topKey:"-"
        };
        for(var o=0,l=0,a=0,i=0,n="-",r=0,s=0,u=Object.entries(t); s<u.length;
        s++){
            var d=u[s],m=d[0],h=d[1];
            o+=h.activeTotal,l+=h.pooledTotal,a+=h.created,i+=h.reused;
            for(var c,p=e(h.keys); !(c=p()).done;
            ){
                var f=c.value;
                f.active>r&&(r=f.active,n=m+":"+f.key+"("+f.active+")")
            }
        }return{
            active:o,pooled:l,created:a,reused:i,topKey:n
        }
    }
    resolveTextColor(t) {
        return t.avgFps<30||t.hitchFrameCount>0||t.maxFrameMs>=50?b:t.avgFps<50||t.slowFrameCount>0||t.maxFrameMs>=33.4?v:f
    }
    formatNumber(t,e) {
        return Number.isFinite(t)?t.toFixed(e):"-"
    }
    isEnabled() {
        return!0===globalThis.BATTLE_PERF_HUD
    }
    onTap(t) {
        t.propagationStopped=!0,this.collapsed=!this.collapsed
    }
}

const t = BattlePerformanceHud;
