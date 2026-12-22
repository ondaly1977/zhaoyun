// @ts-nocheck
// 逆向生成自 chunks:///_virtual/EventBus.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const n = cclegacy;

export class EventBus {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.handlers=new Map
    }
    on(e,t) {
        var n=this,EventBus=this.handlers.get(e);
        return EventBus||(EventBus=new Set,this.handlers.set(e,EventBus)),EventBus.add(t),function(){
            return n.off(e,t)
        }
    }
    off(e,t) {
        var n=this.handlers.get(e);
        n&&(n.delete(t),0===n.size&&this.handlers.delete(e))
    }
    emit(e,n) {
        var EventBus=this.handlers.get(e);
        if(EventBus)for(var s,o=t(EventBus); !(s=o()).done;
        ){
            var a=s.value;
            try{
                a(n)
            }catch(t){
                console.error('[EventBus] Handler failed for event "'+e+'".',t)
            }
        }
    }
    clear() {
        this.handlers.clear()
    }
}

const e = EventBus;

export const GlobalEventBus = new EventBus;
