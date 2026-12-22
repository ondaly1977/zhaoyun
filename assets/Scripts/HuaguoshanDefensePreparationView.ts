// @ts-nocheck
// 逆向生成自 chunks:///_virtual/HuaguoshanDefensePreparationView.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3, Color, Label, UITransform } from 'cc';

const n = createForOfIteratorHelperLoose;
const o = cclegacy;
const e = Node;
const i = Vec3;
const r = Color;
const a = Label;
const s = UITransform;

export class HuaguoshanDefensePreparationView {
    [key: string]: any;
    static [key: string]: any;
    constructor(t) {
        this.root=null,this.countdownLabels=[],this.context=t
    }
    show(t,n) {
        var o,r=this;
        void 0===n&&(n=[]),this.destroy();
        var a=null!=(o=this.context.getEffectRoot())?o:this.context.pageRoot,s=new e("HuaguoshanPreparationCountdown");
        this.context.ensureTransform(s,1,1),s.setPosition(i.ZERO);
        var u=this.getCountdownLocalPositions(a,n);
        this.countdownLabels=u.map((function(t,n){
            return r.createCountdownLabel(s,t,n)
        })),a.addChild(s),this.context.setNodeLayerRecursive(s,a.layer),s.setSiblingIndex(this.context.getNodeChildCount(a)-1),this.root=s,this.update(t)
    }
    update(t) {
        if(0!==this.countdownLabels.length)for(var o,e=Math.max(0,Math.ceil(t)),i=e<=5?new r(255,86,66,255):new r(255,255,255,255),a=n(this.countdownLabels); !(o=a()).done;
        ){
            var s=o.value;
            s.isValid&&(s.string="倒计时\n"+e+"秒",s.color=i)
        }
    }
    finish() {
        this.destroy()
    }
    destroy() {
        var t;
        null!=(t=this.root)&&t.isValid&&this.root.destroy(),this.root=null,this.countdownLabels=[]
    }
    createCountdownLabel(t,n,o) {
        var i=new e("SpawnCountdown"+(o+1));
        this.context.ensureTransform(i,112,80),i.setPosition(n);
        var s=i.addComponent(a);
        return s.fontSize=30,s.lineHeight=34,s.horizontalAlign=a.HorizontalAlign.CENTER,s.verticalAlign=a.VerticalAlign.CENTER,s.enableOutline=!0,s.outlineColor=r.BLACK,s.outlineWidth=3,t.addChild(i),s
    }
    getCountdownLocalPositions(t,n) {
        var o=this,e=n.filter((function(t){
            return!!t
        })).slice(0,2).map((function(n){
            return o.toParentLocalPosition(t,n)
        }));
        return e.length>0?e.map((function(t){
            return new i(t.x,t.y+-2,t.z)
        })):[new i(-300,-320,0),new i(300,-320,0)]
    }
    toParentLocalPosition(t,n) {
        var o=t.getComponent(s);
        return o?o.convertToNodeSpaceAR(n):n.clone()
    }
}

const t = HuaguoshanDefensePreparationView;
