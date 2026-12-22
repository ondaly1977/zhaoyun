// @ts-nocheck
// 逆向生成自 chunks:///_virtual/RunFlowStepExecutor.ts（System.register 反编译，局部变量名已混淆）
import { asyncToGenerator, regeneratorRuntime, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const t = asyncToGenerator;
const r = regeneratorRuntime;
const n = createForOfIteratorHelperLoose;
const o = cclegacy;

export class RunFlowStepExecutor {
    [key: string]: any;
    static [key: string]: any;
    constructor(e,t) {
        this.route=e,this.handlers=t
    }
    run() {
        var e=t(r().mark((function e(){
            var t,o,u,a,s;
            return r().wrap((function(e){
                for(; ;
                )switch(e.prev=e.next){
                    case 0:t=n(this.route.steps);
                    case 1:if((o=t()).done){
                        e.next=16;
                        break
                    }if((u=o.value).enabled){
                        e.next=5;
                        break
                    }return e.abrupt("continue",14);
                    case 5:if(a=this.handlers[u.id]){
                        e.next=12;
                        break
                    }if(s="[RunFlowStepExecutor] Missing handler for enabled route step: "+this.route.id+"."+u.id,u.optional){
                        e.next=10;
                        break
                    }throw new Error(s);
                    case 10:return console.warn(s),e.abrupt("continue",14);
                    case 12:return e.next=14,a(u);
                    case 14:e.next=1;
                    break;
                    case 16:case"end":return e.stop()
                }
            }),e,this)
        })));

        return e.apply(this,arguments)
    }
}

const e = RunFlowStepExecutor;
