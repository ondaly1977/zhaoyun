// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleSpriteFrameAnimationTicker.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const i = cclegacy;

var t = 1/30;

export class BattleSpriteFrameAnimationTicker {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        var i=this;
        this.animations=[],this.scheduledTick=function(){
            return i.tick(t)
        },this.tickerScheduled=!1,this.deps=e
    }
    play(e,i,t,n,s,a,r) {
        0!==t.length&&(s<=0&&(i.spriteFrame=t[0]),this.animations.push({
            node:e,sprite:i,frames:t,frameSeconds:Math.max(.016,n),delaySeconds:Math.max(0,s),elapsedSeconds:0,frameIndex:0,loop:a,token:r
        }),this.scheduleTicker())
    }
    clear() {
        this.animations.length=0,this.tickerScheduled=!1
    }
    scheduleTicker() {
        this.tickerScheduled||0===this.animations.length||(this.tickerScheduled=!0,this.deps.scheduleOnce(this.scheduledTick,t))
    }
    tick(e) {
        this.tickerScheduled=!1;
        for(var i=0,t=0; t<this.animations.length;
        t+=1){
            var n=this.animations[t];
            if(n.node.isValid&&this.deps.isAnimationTokenActive(n.node,n.token)&&0!==n.frames.length){
                if(n.delaySeconds>0){
                    if(n.delaySeconds-=e,n.delaySeconds>0){
                        this.animations[i]=n,i+=1;
                        continue
                    }n.sprite.spriteFrame=n.frames[0],n.elapsedSeconds=0
                }else this.advanceAnimation(n,e);
                !n.loop&&n.frameIndex>=n.frames.length||(this.animations[i]=n,i+=1)
            }
        }this.animations.length=i,this.scheduleTicker()
    }
    advanceAnimation(e,i) {
        for(e.elapsedSeconds+=i; e.elapsedSeconds>=e.frameSeconds;
        ){
            var t;
            if(e.elapsedSeconds-=e.frameSeconds,e.frameIndex+=1,!e.loop&&e.frameIndex>=e.frames.length)return;
            e.sprite.spriteFrame=null!=(t=e.frames[e.frameIndex%e.frames.length])?t:e.frames[0]
        }
    }
}

const e = BattleSpriteFrameAnimationTicker;
