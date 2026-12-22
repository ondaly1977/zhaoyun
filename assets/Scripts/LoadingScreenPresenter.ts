// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LoadingScreenPresenter.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime } from './babelHelpers';
import { cclegacy, instantiate } from 'cc';
import { LoadingPageController } from './LoadingPageController';

const r = asyncToGenerator;
const n = regeneratorRuntime;
const t = cclegacy;
const o = instantiate;
const a = LoadingPageController;

export class LoadingScreenPresenter {
    [key: string]: any;
    static [key: string]: any;
    static show(_a0,_a1) {
        var e=r(n().mark((function e(r,t){
            var i,s,u;
            return n().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:if(e.prev=0,t&&r.isValid){
                        e.next=3;
                        break
                    }throw new Error("Loading prefab is not assigned on GameRoot.");
                    case 3:if(r.isValid){
                        e.next=5;
                        break
                    }return e.abrupt("return",null);
                    case 5:return s=o(t),this.resetEditorNodeIds(s),r.addChild(s),(u=null!=(i=s.getComponent(a))?i:s.addComponent(a)).setProgress(0,"准备加载"),e.abrupt("return",u);
                    case 13:return e.prev=13,e.t0=e.catch(0),console.error("[LoadingScreenPresenter] Failed to show loading page.",e.t0),e.abrupt("return",null);
                    case 17:case"end":return e.stop()
                }
            }),e,this,[[0,13]])
        })));

        return e.apply(this,arguments)
    }
    static resetEditorNodeIds(e,r) {

    }
}

const e = LoadingScreenPresenter;
