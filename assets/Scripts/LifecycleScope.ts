// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LifecycleScope.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const s = createForOfIteratorHelperLoose;
const i = cclegacy;

export class LifecycleScope {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.disposed=!1,this.disposers=[]
    }
    isActive() {
        return!this.disposed
    }
    onDispose(e) {
        this.disposed?e():this.disposers.push(e)
    }
    scheduleOnce(e,s,i) {
        var o=this;
        if(void 0===i&&(i=0),!this.disposed){
            var t=function(){
                o.disposed||s()
            };
            e.scheduleOnce(t,Math.max(0,i)),this.onDispose((function(){
                return e.unschedule(t)
            }))
        }
    }
    onEvent(e,s,i) {
        this.disposed||(e.on(s,i),this.onDispose((function(){
            return e.off(s,i)
        })))
    }
    dispose() {
        if(!this.disposed){
            this.disposed=!0;
            for(var e,i=this.disposers.splice(0,this.disposers.length),o=s(i.reverse()); !(e=o()).done;
            ){
                (0,e.value)()
            }
        }
    }
}

const e = LifecycleScope;
