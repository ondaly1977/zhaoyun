// @ts-nocheck
// 逆向生成自 chunks:///_virtual/EightyOneTrialRepository.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const e = cclegacy;

export class EightyOneTrialRepository {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.trials=new Map,this.orderedTrials=[]
    }
    load(r) {
        this.trials.clear(),this.orderedTrials=[].concat(r).sort((function(r,t){
            return r.order-t.order
        }));
        for(var e,i=t(this.orderedTrials); !(e=i()).done;
        ){
            var n=e.value;
            if(this.trials.has(n.id))throw new Error("Duplicate eighty-one trial id: "+n.id);
            this.trials.set(n.id,n)
        }
    }
    getAll() {
        return[].concat(this.orderedTrials)
    }
    getById(r) {
        var t=this.trials.get(r);
        if(!t)throw new Error("Eighty-one trial config not found: "+r);
        return t
    }
    getByOrder(r) {
        var t=this.orderedTrials.find((function(t){
            return t.order===r
        }));
        if(!t)throw new Error("Eighty-one trial order not found: "+r);
        return t
    }
    getByChapter(r) {
        return this.orderedTrials.filter((function(t){
            return t.chapter===r
        }))
    }
    getNextTrial(r) {
        var t,e=this.getById(r);
        return null!=(t=this.orderedTrials.find((function(r){
            return r.order===e.order+1
        })))?t:null
    }
}

const r = EightyOneTrialRepository;
