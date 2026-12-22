// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardDragVisualController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, instantiate, UIOpacity, Tween } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const o = cclegacy;
const n = instantiate;
const i = UIOpacity;
const r = Tween;
const s = getNodeChildren;

export class BattleBoardDragVisualController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.deps=e
    }
    create(e,t) {
        var o=this.deps.getEffectRoot();
        if(!o||!e.isValid)return null;
        var i=n(e);
        return i.name=e.name+"_DragVisual",o.addChild(i),i.setWorldPosition(e.worldPosition),this.deps.setNodeLayerRecursive(i,o.layer),this.deps.preparePlayerUnitForDrag(t,i),i.setSiblingIndex(this.deps.getNodeChildCount(o)-1),i
    }
    syncToSource(e,t) {
        e&&e.node!==t&&e.node.isValid&&t.isValid&&e.node.setWorldPosition(t.worldPosition)
    }
    bringToTop(e) {
        var t=null==e?void 0:e.node;
        if(null!=t&&t.isValid&&e){
            var o=this.deps.shouldLogDragMove();
            o&&this.deps.logDragLayer("bring-before",t,e.unit);
            var n=this.deps.getEffectRoot();
            if(n)return t.parent!==n&&t.setParent(n,!0),this.deps.setNodeLayerRecursive(t,n.layer),t.setSiblingIndex(this.deps.getNodeChildCount(n)-1),void(o&&this.deps.logDragLayer("bring-after-effect-root",t,e.unit));
            this.deps.bringUnitNodeToTop(t),t.parent&&t.setSiblingIndex(this.deps.getNodeChildCount(t.parent)-1),o&&this.deps.logDragLayer("bring-after-board-fallback",t,e.unit)
        }
    }
    cleanup(e,t) {
        var o,n;
        if(e){
            var i;
            if(t&&null!=(o=e.sourceNode)&&o.isValid)this.setNodeOpacity(e.sourceNode,null!=(i=e.sourceOpacity)?i:255);
            null!=(n=e.node)&&n.isValid&&e.node!==e.sourceNode&&(this.stopTweensRecursive(e.node),e.node.destroy())
        }
    }
    getNodeOpacity(e) {
        var t,o;
        return null!=(t=null==(o=e.getComponent(i))?void 0:o.opacity)?t:null
    }
    setNodeOpacity(e,t) {
        var o=e.getComponent(i);
        o||(o=e.addComponent(i)),o.opacity=t
    }
    stopTweensRecursive(e) {
        r.stopAllByTarget(e);
        var o=e.getComponent(i);
        o&&r.stopAllByTarget(o);
        for(var n,a=t(s(e)); !(n=a()).done;
        ){
            var l=n.value;
            this.stopTweensRecursive(l)
        }
    }
}

const e = BattleBoardDragVisualController;
