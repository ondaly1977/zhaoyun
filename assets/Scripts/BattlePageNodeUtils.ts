// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattlePageNodeUtils.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, UITransform, Label, Sprite, Graphics } from 'cc';
import { getNodeChildren, getNodeChildCount } from './NodeChildren';
import { ResourceLoadCache } from './ResourceLoadCache';

const n = createForOfIteratorHelperLoose;
const o = cclegacy;
const t = UITransform;
const r = Label;
const i = Sprite;
const u = Graphics;
const l = getNodeChildren;
const a = getNodeChildCount;
const c = ResourceLoadCache;

export function ensureTransform(e,n,o){var r=e.getComponent(t);r||(r=e.addComponent(t));return r.setContentSize(n,o),r}

export const findChildRecursive = function e(o,t){if(o.name===t)return o;for(var r,i=n(l(o));!(r=i()).done;){var u=r.value,a=e(u,t);if(a)return a}return null};

export function getSafeNodeChildCount(e){if(null==e||!e.isValid)return 1;return a(e)||1}

export function loadSpriteFrameAsync(e,n){return new Promise((function(o){c.loadSpriteFrame(e,(function(t,r){if(t||!r)return console.warn(n+": "+e,t),void o(null);o(r)}))}))}

export function removeConflictingRenderable(e,n){var o=n.includes(r),t=n.includes(i),l=n.includes(u),a=e.getComponent(i),c=e.getComponent(r),s=e.getComponent(u);a&&!t&&e.removeComponent(a);c&&!o&&e.removeComponent(c);s&&!l&&e.removeComponent(s)}

export function setLabelOutline(e,n,o){e.enableOutline=!0,e.outlineColor=o,e.outlineWidth=n}

export const setNodeLayerRecursive = function e(o,t){o.layer=t;for(var r,i=n(l(o));!(r=i()).done;){var u=r.value;e(u,t)}};
