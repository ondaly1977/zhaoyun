// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleDragDebugLogger.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Sprite, UIOpacity, Component } from 'cc';
import { getNodeChildren } from './NodeChildren';

const n = createForOfIteratorHelperLoose;
const t = cclegacy;
const r = Sprite;
const o = UIOpacity;
const i = Component;
const a = getNodeChildren;

export class BattleDragDebugLogger {
    [key: string]: any;
    static [key: string]: any;
    static logBoardDragLayer(e,n,t,r,o) {
        if(e){
            var i=t.worldPosition,a={
                stage:n,unitUid:r.uid,unitType:r.type,node:this.describeNode(t),nodePath:this.getNodePath(t),world:{
                    x:Math.round(i.x),y:Math.round(i.y),z:Math.round(i.z)
                },boardRoot:this.describeNode(o.boardRoot),handRoot:this.describeNode(o.handRoot),effectRoot:this.describeNode(o.effectRoot),pageChildren:this.describeChildren(o.pageRoot),nodeParentChildren:this.describeChildren(t.parent),effectChildren:this.describeChildren(o.effectRoot),sprites:this.describeSprites(t)
            };
            console.log("[BoardUnitDragLayer] "+JSON.stringify(a))
        }
    }
    static describeNode(e) {
        var n,t;
        if(null==e||!e.isValid)return"null";
        var r=null!=(n=null==(t=e.parent)?void 0:t.name)?n:"null";
        return e.name+"(idx="+e.getSiblingIndex()+", parent="+r+", active="+e.active+")"
    }
    static describeChildren(e) {
        return null!=e&&e.isValid?a(e).map((function(e,n){
            return n+":"+e.name
        })):[]
    }
    static describeSprites(e) {
        var t=this,d=[];
        return function e(l){
            var u=l.getComponent(r);
            if(u){
                var s,c,h,p=l.worldPosition,g=l.position,f=l.getComponent(o);
                d.push({
                    node:t.describeNode(l),path:t.getNodePath(l),activeInHierarchy:l.activeInHierarchy,layer:l.layer,local:{
                        x:Math.round(g.x),y:Math.round(g.y),z:Math.round(g.z)
                    },world:{
                        x:Math.round(p.x),y:Math.round(p.y),z:Math.round(p.z)
                    },opacity:null!=(s=null==f?void 0:f.opacity)?s:null,spriteEnabled:u.enabled,spriteFrame:null!=(c=null==(h=u.spriteFrame)?void 0:h.name)?c:null,components:l.getComponents(i).map((function(e){
                        var n,t;
                        return null!=(n=null==(t=e.constructor)?void 0:t.name)?n:"Component"
                    }))
                })
            }for(var b,v=n(a(l)); !(b=v()).done;
            ){
                e(b.value)
            }
        }(e),d
    }
    static getNodePath(e) {
        if(null==e||!e.isValid)return"null";
        for(var n=[],t=e; t;
        )n.push(t.name+"["+t.getSiblingIndex()+"]"),t=t.parent;
        return n.reverse().join(" > ")
    }
}

const e = BattleDragDebugLogger;
