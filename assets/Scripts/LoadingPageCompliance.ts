// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LoadingPageCompliance.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const n = cclegacy;

var a;
var i = "wx1111111111111111";
var o = "ks111111111111111111";
var c = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
var l = "111111";
var t = "《健康游戏忠告》";
var r = ["抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。","适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。"];
var u = ((a={wx1111111111111111:{packageName:"取经路上全是妖",copyrightOwner:"上海星河互娱网络科技有限公司",certificationNumber:"2026SA0092278"},wx2222222222222222:{packageName:"取经路上全是妖",copyrightOwner:"陈逸飞",certificationNumber:"2026SA0028902"},wx4444444444444444:{packageName:"取经路上全是妖",copyrightOwner:"上海星河互娱网络科技有限公司",certificationNumber:"2026SA0098324",certificationLabel:"认证号",showPackageName:!1},wx3333333333333333:{packageName:"取经路上全是妖",copyrightOwner:"海南云游网络科技有限公司",certificationNumber:"2026SA0024177"},ks111111111111111111:{packageName:"取经路上全是妖",copyrightOwner:"上海星河互娱网络科技有限公司",certificationNumber:"2026SA0062218"},ks222222222222222222:{packageName:"取经路上全是妖",copyrightOwner:"陈逸飞",certificationNumber:"2026SA0028902"}})[c]={packageName:"取经路上全是妖",copyrightOwner:"",certificationNumber:"",showAgeIcon:!0,showCopyright:!1},a[l]={packageName:"取经路上全是妖",copyrightOwner:"陈逸飞",certificationNumber:"2026SA0028902"},a);

function p(){try{var e,n=globalThis;return!0===n.__JINGDONG_MINIGAME__||!0===(null==(e=n.GameGlobal)?void 0:e.__JINGDONG_MINIGAME__)||"undefined"!=typeof jd}catch(e){return!1}}
function d(){try{var e,n=globalThis;return!0===n.__TAPTAP_MINIGAME__||!0===(null==(e=n.GameGlobal)?void 0:e.__TAPTAP_MINIGAME__)||"undefined"!=typeof tap}catch(e){return!1}}
function g(){var e=function(){try{var e,n,a,i,o,c,l,t,r,u=globalThis;return null!=(e=null!=(n=null!=(a=null!=(i=null!=(o=null!=(c=u.__JINGDONG_APPID__)?c:null==(l=u.GameGlobal)?void 0:l.__JINGDONG_APPID__)?o:u.__TAPTAP_APPID__)?i:null==(t=u.GameGlobal)?void 0:t.__TAPTAP_APPID__)?a:null==(r=u.__MGSDK_CONFIG__)?void 0:r.appId)?n:u.__MGSDK_PACKAGE_APPID__)?e:""}catch(e){return""}}();if(e)return e;var n=p(),a=d(),t="undefined"!=typeof ks,r="undefined"!=typeof wx;if(!(n||a||t||r))return console.info("[LoadingPageCompliance] resolveRuntimeWechatAppId skipped: platform api is undefined."),"";try{var u,g,f,m,_,A,s,I,N=n?null!=(u=null==(g=jd)||null==g.getAccountInfoSync||null==(g=g.getAccountInfoSync())||null==(g=g.miniProgram)?void 0:g.appId)?u:c:a?null!=(f=null==(m=tap)||null==m.getAccountInfoSync||null==(m=m.getAccountInfoSync())||null==(m=m.miniProgram)?void 0:m.appId)?f:l:t?null!=(_=null==(A=ks)||null==A.getAccountInfoSync||null==(A=A.getAccountInfoSync())||null==(A=A.miniProgram)?void 0:A.appId)?_:o:null!=(s=null==(I=wx)||null==I.getAccountInfoSync||null==(I=I.getAccountInfoSync())||null==(I=I.miniProgram)?void 0:I.appId)?s:i;return console.info("[LoadingPageCompliance] resolveRuntimeWechatAppId",{appId:N,fallbackAppId:n?c:a?l:t?o:i}),N}catch(e){console.warn("[LoadingPageCompliance] Failed to resolve runtime app id.",e)}return""}

export const HEALTH_GAME_ADVICE_TITLE = "《健康游戏忠告》";

export const HEALTH_GAME_ADVICE_LINES = ["抵制不良游戏，拒绝盗版游戏。注意自我保护，谨防受骗上当。","适度游戏益脑，沉迷游戏伤身。合理安排时间，享受健康生活。"];

export function buildLoadingPageComplianceLines(e){var n;if(!1===e.showCopyright)return console.info("[LoadingPageCompliance] copyright lines hidden.",{packageName:e.packageName}),[];var a=[].concat(!1===e.showPackageName?[]:["软件名称："+e.packageName],["著作权人："+e.copyrightOwner,(null!=(n=e.certificationLabel)?n:"登记号")+"："+e.certificationNumber]),i=[t].concat(r,["   "],a);return console.info("[LoadingPageCompliance] built compliance lines.",{packageName:e.packageName,lineCount:i.length,lines:i}),i}

export function resolveLoadingPageCompliance(e){var n,a=p(),i=d(),o="undefined"!=typeof ks,c="undefined"!=typeof wx;if(!(a||i||o||c))return console.info("[LoadingPageCompliance] compliance hidden: platform api is undefined."),null;var l=null!=e?e:g(),t=null!=(n=u[l])?n:null;if(!t)return console.info("[LoadingPageCompliance] compliance hidden: app id has no config.",{resolvedAppId:l,supportedAppIds:Object.keys(u)}),null;return console.info("[LoadingPageCompliance] compliance resolved.",{resolvedAppId:l,packageName:t.packageName,certificationNumber:t.certificationNumber}),t}

export const resolveRuntimeWechatAppId = g;
