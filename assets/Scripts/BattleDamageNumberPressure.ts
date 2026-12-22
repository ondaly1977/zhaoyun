// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDamageNumberPressure.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

var r = ["full","merged","criticalBossOnly","hidden"];

export class BattleDamageNumberPressureController {
    [key: string]: any;
    static [key: string]: any;
    constructor() {
        this.tierIndex=0,this.recoverySamples=0
    }
    update(e) {
        var t=this.resolveRequestedTierIndex(e);
        return t>this.tierIndex?(this.tierIndex=t,this.recoverySamples=0,this.getTier()):t===this.tierIndex?(this.recoverySamples=0,this.getTier()):(this.recoverySamples+=1,this.recoverySamples>=3&&(this.tierIndex=Math.max(t,this.tierIndex-1),this.recoverySamples=0),this.getTier())
    }
    reset() {
        this.tierIndex=0,this.recoverySamples=0
    }
    getTier() {
        return r[this.tierIndex]
    }
    resolveRequestedTierIndex(e) {
        var t=Math.max(1,e.frames),r=Math.max(0,e.slowFrameCount)/t,i=Math.max(0,e.hitchFrameCount)/t,s=Number.isFinite(e.avgFps)?Math.max(0,e.avgFps):0,a=Number.isFinite(e.maxFrameMs)?Math.max(0,e.maxFrameMs):0;
        return s>0&&s<18||i>=.3||s>0&&s<24&&a>=120?3:s>0&&s<28||i>=.12||r>=.55||s>0&&s<35&&a>=90?2:s>0&&s<50||e.hitchFrameCount>0||r>=.08||a>=45?1:0
    }
}

const e = BattleDamageNumberPressureController;
