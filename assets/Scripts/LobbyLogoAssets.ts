// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LobbyLogoAssets.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DEFAULT_APP_ID_BY_PLATFORM } from './PlatformConfig';

const o = cclegacy;
const t = DEFAULT_APP_ID_BY_PLATFORM;

var n;
var e = {qm:"textures/ui/common/logo_qm/spriteFrame",cd:"textures/ui/common/logo_cd/spriteFrame",xy:"textures/ui/common/logo_xy/spriteFrame",ll:"textures/ui/common/logo_ll/spriteFrame",sddg:"textures/ui/common/logo_sddg/spriteFrame",degwz:"textures/ui/common/logo_degwz/spriteFrame",ybstg:"textures/ui/common/logo_ybstg/spriteFrame",qstgdtz:"textures/ui/common/logo_qstgdtz/spriteFrame",tsnlp:"textures/ui/common/logo_tsnlp/spriteFrame",tgwzl:"textures/ui/common/logo_tgwzl/spriteFrame",dwblp:"textures/ui/common/logo_dwblp/spriteFrame",hw:"textures/ui/common/logo_hw/spriteFrame",xxcg:"textures/ui/common/logo_xxcg/spriteFrame",xynbz:"textures/ui/common/logo_xynbz/spriteFrame"};
var u = ((n={tt111111111111111111:"cd",tt222222222222222222:"qm",wx1111111111111111:"xy",wx2222222222222222:"cd",wx4444444444444444:"ll",wx3333333333333333:"sddg",ks111111111111111111:"degwz",ks222222222222222222:"cd",tt333333333333333333:"ybstg",wx6666666666666666:"qstgdtz",wx5555555555555555:"tsnlp",wx7777777777777777:"dwblp",wx8888888888888888:"hw",wx9999999999999999:"xxcg",wxaaaaaaaaaaaaaa:"xynbz",AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA:"tgwzl"})[t.taptap]="cd",n);
var r = new Set(["wx8888888888888888"]);
var d = {qm:"qm",logoqm:"qm",cd:"cd",logocd:"cd",xy:"xy",logoxy:"xy",ll:"ll",logoll:"ll",sddg:"sddg",logosddg:"sddg",degwz:"degwz",logodegwz:"degwz",logologodegwz:"degwz",ybstg:"ybstg",logoybstg:"ybstg",qstgdtz:"qstgdtz",logoqstgdtz:"qstgdtz",tsnlp:"tsnlp",logotsnlp:"tsnlp",tgwzl:"tgwzl",logotgwzl:"tgwzl",dwblp:"dwblp",logodwblp:"dwblp",hw:"hw",logohw:"hw",xxcg:"xxcg",logoxxcg:"xxcg",xynbz:"xynbz",logoxynbz:"xynbz"};

function g(){var l=function(){try{var l,o,t,n,e,u,r,d,g,c,i,s,a,_=globalThis;return null!=(l=null!=(o=null!=(t=null!=(n=null!=(e=null!=(u=null!=(r=null!=(d=_.__JINGDONG_APPID__)?d:_.__TAPTAP_APPID__)?r:null==(g=_.GameGlobal)?void 0:g.__JINGDONG_APPID__)?u:null==(c=_.GameGlobal)?void 0:c.__TAPTAP_APPID__)?e:null==(i=_.__MGSDK_CONFIG__)?void 0:i.appId)?n:null==(s=_.GameGlobal)||null==(s=s.__MGSDK_CONFIG__)?void 0:s.appId)?t:_.__MGSDK_PACKAGE_APPID__)?o:null==(a=_.GameGlobal)?void 0:a.__MGSDK_PACKAGE_APPID__)?l:""}catch(l){return""}}();if(l)return l;try{var o,n,e,u,r,d,g,c,i,s;if("undefined"!=typeof tt)return null!=(o=null==(n=tt)||null==n.getAccountInfoSync||null==(n=n.getAccountInfoSync())||null==(n=n.miniProgram)?void 0:n.appId)?o:t.douyin;if("undefined"!=typeof ks)return null!=(e=null==(u=ks)||null==u.getAccountInfoSync||null==(u=u.getAccountInfoSync())||null==(u=u.miniProgram)?void 0:u.appId)?e:t.kuaishou;if("undefined"!=typeof jd)return null!=(r=null==(d=jd)||null==d.getAccountInfoSync||null==(d=d.getAccountInfoSync())||null==(d=d.miniProgram)?void 0:d.appId)?r:t.jingdong;if("undefined"!=typeof tap)return null!=(g=null==(c=tap)||null==c.getAccountInfoSync||null==(c=c.getAccountInfoSync())||null==(c=c.miniProgram)?void 0:c.appId)?g:t.taptap;if("undefined"!=typeof wx)return null!=(i=null==(s=wx)||null==s.getAccountInfoSync||null==(s=s.getAccountInfoSync())||null==(s=s.miniProgram)?void 0:s.appId)?i:t.wechat}catch(l){console.warn("[LobbyLogoAssets] Failed to resolve runtime app id.",l)}return""}
function c(l){var o=null!=l?l:g();return r.has(o)}

export function resolveLobbyLogoSpritePath(l){var o,t=null!=l?l:g();if(c(t))return null;var n=function(){try{var l,o,t=globalThis;return n=null!=(l=t.__CDYYG_LOBBY_LOGO_KEY__)?l:null==(o=t.GameGlobal)?void 0:o.__CDYYG_LOBBY_LOGO_KEY__,u=function(l){return(null!=l?l:"").trim().toLowerCase().replace(/[\s_\-，。,.·:：]/g,"")}(n),null!=(e=d[u])?e:null}catch(l){return null}var n,e,u}();if(n)return e[n];var r=null!=(o=u[t])?o:t?"qm":"cd";return e[r]}

export const resolveRuntimeAppId = g;

export const shouldHideLobbyLogo = c;
