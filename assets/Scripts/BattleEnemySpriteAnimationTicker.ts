// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleEnemySpriteAnimationTicker.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy } from 'cc';

const t = createForOfIteratorHelperLoose;
const i = cclegacy;

export class BattleEnemySpriteAnimationTicker {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var t=this;
        this.animations=new Map,this.invalidUidsScratch=[],this.ticker=function(){
            return t.update()
        },this.scheduled=!1,this.deps=e
    }
    start(e,t,i,s,n) {
        var r;
        this.stop(e),n.length<=1||!i.isValid||!s.isValid||(s.spriteFrame=null!=(r=n[0])?r:null,this.animations.set(e,{
            node:t,spriteNode:i,sprite:s,frames:n,frameIndex:0
        }),this.ensureTicker())
    }
    stop(e) {
        this.animations.delete(e)&&this.stopTickerIfIdle()
    }
    clear() {
        this.animations.clear(),this.scheduled&&(this.deps.unschedule(this.ticker),this.scheduled=!1)
    }
    reschedule() {
        this.scheduled&&(this.deps.unschedule(this.ticker),this.scheduled=!1,this.ensureTicker())
    }
    ensureTicker() {
        this.scheduled||(this.deps.schedule(this.ticker,.12),this.scheduled=!0)
    }
    stopTickerIfIdle() {
        !this.scheduled||this.animations.size>0||(this.deps.unschedule(this.ticker),this.scheduled=!1)
    }
    update() {
        var e=this.invalidUidsScratch;
        e.length=0;
        for(var i,s=t(this.animations.entries()); !(i=s()).done;
        ){
            var n,r=i.value,a=r[0],h=r[1];
            h.node.isValid&&h.spriteNode.isValid&&h.sprite.isValid&&!(h.frames.length<=1)?(h.frameIndex=(h.frameIndex+1)%h.frames.length,h.sprite.spriteFrame=null!=(n=h.frames[h.frameIndex])?n:h.sprite.spriteFrame):e.push(a)
        }for(var c,d=t(e); !(c=d()).done;
        ){
            var u=c.value;
            this.animations.delete(u)
        }e.length=0,this.stopTickerIfIdle()
    }
}

const e = BattleEnemySpriteAnimationTicker;
