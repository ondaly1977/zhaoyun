// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleRuntimeContext.ts（System.register 反编译，局部变量名已混淆）
import { createClass } from './babelHelpers';
import { cclegacy, Label, Sprite, Graphics } from 'cc';
import { findChildRecursive, setNodeLayerRecursive, ensureTransform, setLabelOutline, removeConflictingRenderable, getSafeNodeChildCount } from './BattlePageNodeUtils';
import { LifecycleScope } from './LifecycleScope';

const t = createClass;
const n = cclegacy;
const o = Label;
const i = Sprite;
const s = Graphics;
const r = findChildRecursive;
const c = setNodeLayerRecursive;
const u = ensureTransform;
const l = setLabelOutline;
const f = removeConflictingRenderable;
const a = getSafeNodeChildCount;
const p = LifecycleScope;

export class BattleRuntimeContext {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.scope=new p,this.deps=e
    }
    isAlive() {
        return this.scope.isActive()&&this.deps.isAlive()&&this.pageRoot.isValid
    }
    getEffectRoot() {
        return this.deps.getEffectRoot()
    }
    scheduleOnce(e,t) {
        var n=this;
        void 0===t&&(t=0),this.scope.scheduleOnce(this.deps.owner,(function(){
            n.isAlive()&&e()
        }),t)
    }
    onDispose(e) {
        this.scope.onDispose(e)
    }
    dispose() {
        this.scope.dispose()
    }
    findNode(e,t) {
        return void 0===t&&(t=this.pageRoot),r(t,e)
    }
    setNodeLayerRecursive(e,t) {
        c(e,t)
    }
    ensureTransform(e,t,n) {
        return u(e,t,n)
    }
    setLabelOutline(e,t,n) {
        l(e,t,n)
    }
    removeConflictingRenderable(e,t) {
        f(e,t)
    }
    getNodeChildCount(e) {
        return a(e)
    }
    keepLabelOnly(e) {
        var t;
        return this.removeConflictingRenderable(e,[o]),null!=(t=e.getComponent(o))?t:e.addComponent(o)
    }
    keepSpriteOnly(e) {
        var t;
        return this.removeConflictingRenderable(e,[i]),null!=(t=e.getComponent(i))?t:e.addComponent(i)
    }
    keepGraphicsOnly(e) {
        var t;
        return this.removeConflictingRenderable(e,[s]),null!=(t=e.getComponent(s))?t:e.addComponent(s)
    }
    get pageRoot() {
        return this.deps.getPageRoot()
    }
}

const e = BattleRuntimeContext;
