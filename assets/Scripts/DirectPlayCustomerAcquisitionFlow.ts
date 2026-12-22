// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DirectPlayCustomerAcquisitionFlow.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PARTNER_SDK_PACKAGE_CONFIGS } from './PlatformConfig';
import { PlatformAccountService } from './PlatformAccountService';
import { PlatformSDK } from './PlatformSDK';
import { hasLocalPlayerProgressData, getDouyinCustomerAcquisitionTrialOrder } from './DouyinCustomerAcquisitionFlow';
import { resolveWechatDirectPlayCustomization } from './WechatDirectPlayAcquisitionParameters';

const e = cclegacy;
const t = PARTNER_SDK_PACKAGE_CONFIGS;
const r = PlatformAccountService;
const n = PlatformSDK;
const o = hasLocalPlayerProgressData;
const u = getDouyinCustomerAcquisitionTrialOrder;
const c = resolveWechatDirectPlayCustomization;

var s = !1;

function l(){return!s}
function a(i,e){var s;if(void 0===i&&(i=n.getFeedLaunchInfo()),void 0===e&&(e=!o()),!l())return null;if(!i.isFeedDirect||"exit"===i.status)return null;var a=n.current.name;if("douyin"===a){var f=u(i);return void 0===f?null:{trialOrder:f,isLocalNewUser:e}}if("wechat"!==a||"acquisition"!==i.channel)return null;var v=r.getRuntimeAppId();if(!v||null==(s=t.wechat[v])||!s.enabled)return null;var m=c(n.getLaunchInfo().query);return m?{trialOrder:1,isLocalNewUser:e,customization:m}:{trialOrder:1,isLocalNewUser:e}}

export function closeDirectPlayCustomerAcquisitionFirstVisibleLevel(){s=!0}

export function consumeDirectPlayCustomerAcquisitionFirstVisibleLevel(){if(s)return!1;return s=!0,!0}

export const getDirectPlayCustomerAcquisitionStart = a;

export const isDirectPlayCustomerAcquisitionFirstVisibleLevelAvailable = l;

export function isDirectPlayCustomerAcquisitionNewUser(i,e){var t;void 0===i&&(i=n.getFeedLaunchInfo());void 0===e&&(e=!o());return!0===(null==(t=a(i,e))?void 0:t.isLocalNewUser)}

export function releaseDirectPlayCustomerAcquisitionFirstVisibleLevel(){s=!1}
