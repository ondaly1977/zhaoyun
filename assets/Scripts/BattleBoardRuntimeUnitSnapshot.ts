// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardRuntimeUnitSnapshot.ts（System.register 反编译，局部变量名已混淆）
import { extendsHelper } from './babelHelpers';
import { cclegacy } from 'cc';

const t = extendsHelper;
const o = cclegacy;

function l(e,t){if(t){var o=null!=e?e:{x:0,y:0};return o.x=t.x,o.y=t.y,o}}
function n(e,t){if(t){var o=null!=e?e:[];o.length=t.length;for(var l=0;l<t.length;l+=1)o[l]=t[l];return o}}

export function cloneBattleRuntimeUnitForBoard(e){return t({},e,{cell:t({},e.cell),position:t({},e.position),path:e.path,pathIndex:e.pathIndex,jumpMoveTimer:e.jumpMoveTimer,jumpMoveFromCell:e.jumpMoveFromCell?t({},e.jumpMoveFromCell):void 0,jumpMoveTargetCell:e.jumpMoveTargetCell?t({},e.jumpMoveTargetCell):void 0,jumpMoveTargetPathIndex:e.jumpMoveTargetPathIndex,walkedCellsSinceJump:e.walkedCellsSinceJump,bossCharAssetIds:e.bossCharAssetIds?[].concat(e.bossCharAssetIds):void 0})}

export function copyBattleRuntimeUnitForBoard(e,t){if(e===t)return e;var o=e.cell,s=e.position,r=e.jumpMoveFromCell,i=e.jumpMoveTargetCell,u=e.bossCharAssetIds;return Object.assign(e,t),e.cell=l(o,t.cell),e.position=l(s,t.position),e.jumpMoveFromCell=l(r,t.jumpMoveFromCell),e.jumpMoveTargetCell=l(i,t.jumpMoveTargetCell),e.bossCharAssetIds=n(u,t.bossCharAssetIds),e}

export function hasBattleUnitGridPositionChanged(e,t){return e.cell.x!==t.cell.x||e.cell.y!==t.cell.y||e.position.x!==t.position.x||e.position.y!==t.position.y}
