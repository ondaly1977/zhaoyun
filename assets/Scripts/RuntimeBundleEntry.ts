// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RuntimeBundleEntry.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { App } from './App';
import { PlayerSaveService } from './PlayerSaveService';

const t = cclegacy;
const n = App;
const r = PlayerSaveService;


globalThis.__CDYYG_RESET_LEVEL_FOR_TESTING__=function(){
	var e=r.resetLevelProgressForTesting();
	return console.info("[Test] Level progress cleared locally. Restart the game; cloud saves may restore progress.",e),e
};
globalThis.__CDYYG_RUNTIME__={start:function(t){return void 0===t&&(t={}),n.start(t)}}
