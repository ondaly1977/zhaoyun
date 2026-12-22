// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardNodeLifecycle.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Tween, UIOpacity, Sprite } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const o = cclegacy;
const r = Tween;
const n = UIOpacity;
const i = Sprite;
const l = getNodeChildren;

export class BattleBoardNodeLifecycle {
    [key: string]: any;
    static [key: string]: any;
    static destroyChildren(e) {
        if(null!=e&&e.isValid)for(var o,r=t(l(e)); !(o=r()).done;
        ){
            var n=o.value;
            this.stopTweensRecursive(n),n.removeFromParent(),n.destroy()
        }
    }
    static stopTweensRecursive(e) {
        if(null!=e&&e.isValid){
            r.stopAllByTarget(e);
            var o=e.getComponent(n);
            o&&r.stopAllByTarget(o);
            var c=e.getComponent(i);
            c&&r.stopAllByTarget(c);
            for(var s,a=t(l(e)); !(s=a()).done;
            ){
                var u=s.value;
                this.stopTweensRecursive(u)
            }
        }
    }
}

const e = BattleBoardNodeLifecycle;
