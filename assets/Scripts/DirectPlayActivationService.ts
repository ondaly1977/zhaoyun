// @ts-nocheck
// 逆向生成自 chunks:///_virtual/DirectPlayActivationService.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';
import { DirectPlayStorageSandbox } from './DirectPlayStorageSandbox';

const i = createForOfIteratorHelperLoose;
const n = cclegacy;
const e = DirectPlayStorageSandbox;

export class DirectPlayActivationService {
    [key: string]: any;
    static [key: string]: any;
    static initialize(t) {
        var i=this;
        if(!this.initialized){
            this.initialized=!0;
            try{
                this.applyFeedStatus(t.getCurrentInfo()),this.statusDisposer=t.subscribe((function(t){
                    return i.applyFeedStatus(t)
                }))
            }catch(t){
                console.warn("[DirectPlayActivationService] direct-play status initialization failed",t)
            }
        }
    }
    static isBusinessActionBlocked() {
        return"sandbox"===this.state||"abandoned"===this.state
    }
    static isSandbox() {
        return"sandbox"===this.state
    }
    static isActive() {
        return"active"===this.state
    }
    static isAbandoned() {
        return"abandoned"===this.state
    }
    static onActivated(t) {
        var i=this;
        return this.activationHandlers.add(t),"active"===this.state&&this.invokeHandler(t),function(){
            i.activationHandlers.delete(t)
        }
    }
    static onAbandoned(t) {
        var i=this;
        return this.abandonmentHandlers.add(t),"abandoned"===this.state&&this.invokeHandler(t),function(){
            i.abandonmentHandlers.delete(t)
        }
    }
    static applyFeedStatus(t) {
        t.isFeedDirect&&"abandoned"!==this.state&&("active"!==t.status?"exit"!==t.status?"active"!==this.state&&this.transitionToSandbox():"active"!==this.state&&this.transitionToAbandoned():this.transitionToActive())
    }
    static transitionToSandbox() {
        "sandbox"!==this.state&&(e.enter(),this.state="sandbox")
    }
    static transitionToActive() {
        if("active"!==this.state){
            e.discard(),this.state="active";
            for(var t,n=i(this.activationHandlers); !(t=n()).done;
            ){
                var DirectPlayActivationService=t.value;
                this.invokeHandler(DirectPlayActivationService)
            }
        }
    }
    static transitionToAbandoned() {
        if("abandoned"!==this.state){
            e.abort(),this.state="abandoned";
            for(var t,n=i(this.abandonmentHandlers); !(t=n()).done;
            ){
                var DirectPlayActivationService=t.value;
                this.invokeHandler(DirectPlayActivationService)
            }
        }
    }
    static invokeHandler(t) {
        try{
            t()
        }catch(t){
            console.warn("[DirectPlayActivationService] activation handler failed",t)
        }
    }
}

const t = DirectPlayActivationService;

DirectPlayActivationService.initialized=!1,DirectPlayActivationService.state="normal",DirectPlayActivationService.statusDisposer=null,DirectPlayActivationService.activationHandlers=new Set,DirectPlayActivationService.abandonmentHandlers=new Set
