// @ts-nocheck
// 逆向生成自 chunks:///_virtual/PlatformAdapterFactory.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { DouyinPlatform } from './DouyinPlatform';
import { JingdongPlatform } from './JingdongPlatform';
import { KuaishouPlatform } from './KuaishouPlatform';
import { LocalPlatform } from './LocalPlatform';
import { TapTapPlatform } from './TapTapPlatform';
import { WechatPlatform } from './WechatPlatform';

const a = cclegacy;
const n = DouyinPlatform;
const r = JingdongPlatform;
const o = KuaishouPlatform;
const e = LocalPlatform;
const i = TapTapPlatform;
const f = WechatPlatform;

export function createPlatformAdapter(){if(n.isAvailable())return new n;if(o.isAvailable())return new o;if(r.isAvailable())return new r;if(i.isAvailable())return new i;if(f.isAvailable())return new f;return new e}
