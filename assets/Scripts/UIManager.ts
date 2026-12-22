// @ts-nocheck
// 逆向生成自 chunks:///_virtual/UIManager.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, instantiate } from 'cc';
import { getNodeChildren } from './NodeChildren';
import { AudioManager } from './AudioManager';
import { ResourceLoadCache } from './ResourceLoadCache';
import { AdService } from './AdService';
import { ToastService } from './ToastService';

const r = asyncToGenerator;
const t = regeneratorRuntime;
const n = createForOfIteratorHelperLoose;
const a = cclegacy;
const o = instantiate;
const i = getNodeChildren;
const u = AudioManager;
const s = ResourceLoadCache;
const c = AdService;
const f = ToastService;

export class UIManager {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.layers=new Map
    }
    registerLayer(e,r) {
        this.layers.set(e,r),"toast"===e&&(f.registerLayer(r),c.setRewardedVideoLoadFailureNotifier((function(e){
            return f.show(e)
        })))
    }
    openPage(_a0) {
        var e=r(t().mark((function e(r){
            var a,o,s,c;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return a=this.requireLayer("page"),e.next=3,this.instantiatePrefab(r);
                    case 3:for(o=e.sent,s=n(i(a)); !(c=s()).done;
                    )c.value.destroy();
                    return a.addChild(o),u.bindDefaultButtonClickSounds(o),e.abrupt("return",o);
                    case 8:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    openPopup(_a0) {
        var e=r(t().mark((function e(r){
            var n,a;
            return t().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:return n=this.requireLayer("popup"),e.next=3,this.instantiatePrefab(r);
                    case 3:return a=e.sent,n.addChild(a),u.bindDefaultButtonClickSounds(a),e.abrupt("return",a);
                    case 7:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
    closePopup(e) {
        e.removeFromParent(),e.destroy()
    }
    instantiatePrefab(e) {
        return new Promise((function(r,t){
            s.loadPrefab(e,(function(n,a){
                if(!n&&a){
                    var i=o(a);
                    r(i)
                }else t(null!=n?n:new Error("UI prefab not found: "+e))
            }))
        }))
    }
    requireLayer(e) {
        var r=this.layers.get(e);
        if(!r)throw new Error("UI layer not registered: "+e);
        return r
    }
}

const e = UIManager;
