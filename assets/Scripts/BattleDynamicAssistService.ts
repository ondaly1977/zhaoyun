// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDynamicAssistService.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';
import { BattleLoadoutProvider } from './BattleLoadoutProvider';

const t = extendsHelper;
const r = cclegacy;
const n = BattleLoadoutProvider;

var i = [{shovelWeightMultiplier:1,heroWeightMultiplier:1,heroPairWeightMultiplier:1,heroDuplicateWeightMultiplier:1,shovelGuaranteeThresholdReduction:0,heroGuaranteeThresholdReduction:0,forceOpeningShovel:!1,forceOpeningHeroChar:!1,hpMultiplier:1},{shovelWeightMultiplier:1,heroWeightMultiplier:1.35,heroPairWeightMultiplier:1.2,heroDuplicateWeightMultiplier:.85,shovelGuaranteeThresholdReduction:0,heroGuaranteeThresholdReduction:0,forceOpeningShovel:!1,forceOpeningHeroChar:!1,hpMultiplier:1},{shovelWeightMultiplier:1,heroWeightMultiplier:1.75,heroPairWeightMultiplier:1.45,heroDuplicateWeightMultiplier:.7,shovelGuaranteeThresholdReduction:0,heroGuaranteeThresholdReduction:1,forceOpeningShovel:!1,forceOpeningHeroChar:!1,hpMultiplier:1},{shovelWeightMultiplier:1,heroWeightMultiplier:2.4,heroPairWeightMultiplier:1.8,heroDuplicateWeightMultiplier:.55,shovelGuaranteeThresholdReduction:0,heroGuaranteeThresholdReduction:1,forceOpeningShovel:!1,forceOpeningHeroChar:!1,hpMultiplier:1}];

function l(e){return Math.max(1,Math.min(81,Math.floor(Number(e)||1)))}
function a(e){return String(l(e))}
function o(e,t){return Math.max(0,Math.min(t,Math.floor(Number(e)||0)))}
function u(e){return Math.max(0,Math.min(100,Number(e)||0))}
function s(e){var t,r=e;return{failCount:o(null==r?void 0:r.failCount,20),adCount:o(null==r?void 0:r.adCount,20),lastProgressPercent:u(null==r?void 0:r.lastProgressPercent),bestProgressPercent:u(null==r?void 0:r.bestProgressPercent),updatedAt:Math.max(0,Math.floor(Number(null!=(t=null==r?void 0:r.updatedAt)?t:0))),updatedDay:"string"==typeof(null==r?void 0:r.updatedDay)?r.updatedDay:""}}
function h(e){var t={version:1,trials:{}},r=null==e?void 0:e.trials;if(!r||"object"!=typeof r)return t;for(var n=0,i=Object.entries(r);n<i.length;n++){var o=i[n],u=o[0],h=o[1],d=l(u),c=s(h);c.failCount<=0&&c.adCount<=0||(t.trials[a(d)]=c)}return t}
function d(e){return e>=3?3:e>=2?2:e>=1?1:0}
function c(e,t){if(!e||e.failCount<=0&&e.adCount<=0)return"none";var r=[];return e.failCount>0&&r.push("fail"),e.adCount>0&&r.push("ad"),e.failCount>0&&e.lastProgressPercent>0&&e.lastProgressPercent<70&&r.push("low_progress"),t&&r.push("returning_stuck"),r.join("+")||"none"}

export class BattleDynamicAssistService {
    [key: string]: any;
    static [key: string]: any;
    static createRunAssistSnapshot(e) {
        var r,o,u,s,h,p,f,v,g,M,P,C,m,y,S,D,W,b,R=l(e),x=null!=(r=this.readState().trials[a(R)])?r:null,A=n.todayKey(),O=!!x&&x.failCount>0&&""!==x.updatedDay&&x.updatedDay!==A,w=Math.max(d(null!=(o=null==x?void 0:x.failCount)?o:0),(S=null!=(u=null==x?void 0:x.adCount)?u:0)>=3?3:S>=2?2:S>=1?1:0),G=(D=w,W=null!=(s=null==x?void 0:x.failCount)?s:0,b=null!=(h=null==x?void 0:x.lastProgressPercent)?h:0,W<=0?D:b>0&&b<40?Math.max(D,Math.min(3,d(W)+1),2):b>0&&b<70?Math.max(D,2):D);
        ((null!=(p=null==x?void 0:x.failCount)?p:0)>=2&&(null!=(f=null==x?void 0:x.adCount)?f:0)>=2||(null!=(v=null==x?void 0:x.failCount)?v:0)>=3&&(null!=(g=null==x?void 0:x.adCount)?g:0)>=1)&&(G=Math.max(G,3)),O&&(G=Math.max(G,1)),G=Math.max(0,Math.min(3,Math.floor(G)));
        var T=null!=(M=i[G])?M:i[0];
        return t({
            enabled:G>0,assistLevel:G,trialFailCount:null!=(P=null==x?void 0:x.failCount)?P:0,trialAdCount:null!=(C=null==x?void 0:x.adCount)?C:0,lastProgressPercent:null!=(m=null==x?void 0:x.lastProgressPercent)?m:0,bestProgressPercent:null!=(y=null==x?void 0:x.bestProgressPercent)?y:0,carriedAcrossDays:O,assistReason:c(x,O)
        },T)
    }
    static recordAdCompleted(e,t) {
        var r=l(e),i=this.readState(),o=a(r),u=s(i.trials[o]);
        u.adCount=Math.min(20,u.adCount+1),u.updatedAt=Date.now(),u.updatedDay=n.todayKey(),i.trials[o]=u,this.writeState(i)
    }
    static recordBattleResult(e) {
        var t=l(e.trialOrder),r=this.readState(),i=a(t);
        if("win"===e.result)return delete r.trials[i],void this.writeState(r);
        var o=s(r.trials[i]),h=u(e.progressPercent);
        o.failCount=Math.min(20,o.failCount+1),o.lastProgressPercent=h,o.bestProgressPercent=Math.max(o.bestProgressPercent,h),o.updatedAt=Date.now(),o.updatedDay=n.todayKey(),r.trials[i]=o,this.writeState(r)
    }
    static readState() {
        return h(n.readDynamicAssistState(null))
    }
    static writeState(e) {
        n.writeDynamicAssistState(h(e))
    }
}

const e = BattleDynamicAssistService;
