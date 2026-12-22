// @ts-nocheck
// 逆向生成自 chunks:///_virtual/EditorRuntimeGuard.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { PREVIEW as ENGINE_PREVIEW } from 'cc/env';
import { DEBUG } from './env';

const n = cclegacy;
const e = DEBUG;

export function isEditorOrDevelopmentRuntime(){return e||!!ENGINE_PREVIEW}

export function isEditorPrefabEditing(){return!1}
