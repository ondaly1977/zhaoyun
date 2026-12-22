// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RunFlowRoutes.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { SceneKeys } from './SceneKeys';

const t = cclegacy;
const n = SceneKeys;

var a = {appStartup:{id:"appStartup",steps:[{id:"loading",enabled:!0},{id:"lobby",scene:n.Lobby,enabled:!0}]},lobbyHome:{id:"lobbyHome",steps:[{id:"lobby",scene:n.Lobby,enabled:!0}]},normalBattleRun:{id:"normalBattleRun",steps:[{id:"battleEntryGate",enabled:!0},{id:"levelIntro",scene:n.Battle,enabled:!0},{id:"deitySelect",optional:!0,enabled:!0},{id:"cardChoice",optional:!0,enabled:!1},{id:"battle",scene:n.Battle,enabled:!0},{id:"result",scene:n.Battle,enabled:!0}]},huaguoshanDefenseRun:{id:"huaguoshanDefenseRun",steps:[{id:"battleEntryGate",enabled:!0},{id:"levelIntro",scene:n.Battle,enabled:!0},{id:"deitySelect",optional:!0,enabled:!0},{id:"cardChoice",optional:!0,enabled:!1},{id:"battle",scene:n.Battle,enabled:!0},{id:"result",scene:n.Battle,enabled:!0}]},heroWeaponActionTestRun:{id:"heroWeaponActionTestRun",steps:[{id:"battleEntryGate",enabled:!0},{id:"battle",scene:n.Battle,enabled:!0},{id:"result",scene:n.Battle,enabled:!0}]},battleResultReturn:{id:"battleResultReturn",steps:[{id:"lobby",scene:n.Lobby,enabled:!0},{id:"lobbyShop",scene:n.Lobby,optional:!0,enabled:!0}]}};

function l(e){return a[e]}

export function getBattleRunRouteId(e){if("huaguoshanDefense"===e)return"huaguoshanDefenseRun";return"heroWeaponActionTest"===e?"heroWeaponActionTestRun":"normalBattleRun"}

export function getRouteTargetScene(e){var t,n=l(e),a=[].concat(n.steps).reverse().find((function(e){return e.enabled&&e.scene}));return null!=(t=null==a?void 0:a.scene)?t:null}

export const getRunFlowRoute = l;
