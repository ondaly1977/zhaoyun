// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DouyinNewUserStartupFlow.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const e = cclegacy;

export function shouldAutoStartDouyinNewUserFirstBattle(t){return"douyin"===t.platform&&t.initialLocalNewUser&&"new"===t.serverPlayerStatus&&!t.directPlayPrepared&&!t.isFeedDirectLaunch&&t.hasStartStamina}

export const DOUYIN_NEW_USER_STATUS_TIMEOUT_MS = 3e3;
