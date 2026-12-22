// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardEffectsLayerController.ts（System.register 反编译，局部变量名已混淆）
import { createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, Node, Vec3 } from 'cc';
import { getNodeChildren } from './NodeChildren';

const t = createForOfIteratorHelperLoose;
const r = cclegacy;
const a = Node;
const s = Vec3;
const i = getNodeChildren;

var n = "BoardGuideLayer";
var o = "CombatEffectsLayer";
var u = "EffectsLayer";
var d = "BoardUiLayer";

export class BattleBoardEffectsLayerController {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.guideLayer=null,this.combatEffectsLayer=null,this.statusLayer=null,this.boardUiLayer=null,this.deps=e
    }
    reset() {
        this.guideLayer=null,this.combatEffectsLayer=null,this.statusLayer=null,this.boardUiLayer=null
    }
    createAndAttach() {
        var e=this.deps.getBoardRoot();
        return null!=e&&e.isValid?(this.guideLayer=this.ensureLayer(n,this.guideLayer),this.combatEffectsLayer=this.ensureLayer(o,this.combatEffectsLayer),this.statusLayer=this.ensureLayer(u,this.statusLayer),this.boardUiLayer=this.ensureLayer(d,this.boardUiLayer),this.normalizeBoardLayers(),this.statusLayer):null
    }
    getLayer() {
        return this.getStatusLayer()
    }
    getGuideLayer() {
        var e=this.deps.getBoardRoot();
        return this.deps.hasBoardContext()&&e?(this.guideLayer=this.ensureLayer(n,this.guideLayer),this.guideLayer):null
    }
    getCombatEffectsLayer() {
        var e=this.deps.getBoardRoot();
        return this.deps.hasBoardContext()&&e?(this.combatEffectsLayer=this.ensureLayer(o,this.combatEffectsLayer),this.combatEffectsLayer):null
    }
    getBoardUiLayer() {
        var e=this.deps.getBoardRoot();
        return this.deps.hasBoardContext()&&e?(this.boardUiLayer=this.ensureLayer(d,this.boardUiLayer),this.boardUiLayer):null
    }
    placeInGuideLayer(e) {
        this.placeInLayer(e,this.getGuideLayer())
    }
    normalizeBoardLayers() {
        var e=this,r=this.deps.getBoardRoot();
        if(null!=r&&r.isValid){
            for(var a,s=r.children,i=Number.NEGATIVE_INFINITY,n=!0,o=t(s); !(a=o()).done;
            ){
                var u=a.value,d=this.getBoardRootChildWeight(u.name);
                if(d<i){
                    n=!1;
                    break
                }i=d
            }if(!n)[].concat(s).sort((function(t,r){
                return e.getBoardRootChildWeight(t.name)-e.getBoardRootChildWeight(r.name)
            })).forEach((function(e,t){
                e.parent===r&&e.getSiblingIndex()!==t&&e.setSiblingIndex(t)
            }))
        }
    }
    bringToTop() {
        this.normalizeBoardLayers()
    }
    getStatusLayer() {
        var e=this.deps.getBoardRoot();
        return this.deps.hasBoardContext()&&e?(this.statusLayer=this.ensureLayer(u,this.statusLayer),this.statusLayer):null
    }
    placeInLayer(e,t) {
        null!=e&&e.isValid&&null!=t&&t.isValid&&(e.parent!==t&&e.setParent(t,!0),this.setNodeLayerRecursive(e,t.layer),e.setSiblingIndex(this.deps.getNodeChildCount(t)-1))
    }
    ensureLayer(e,t) {
        if(null!=t&&t.isValid)return t;
        var r=this.deps.getBoardRoot();
        if(null==r||!r.isValid)return null;
        var s=r.getChildByName(e);
        if(null!=s&&s.isValid)return this.ensureLayerTransform(s),s;
        var i=new a(e);
        return i.layer=r.layer,this.ensureLayerTransform(i),r.addChild(i),this.normalizeBoardLayers(),i
    }
    ensureLayerTransform(e) {
        this.deps.ensureTransform(e,this.deps.getBoardWidth(),this.deps.getBoardHeight()),e.setPosition(new s(0,0,0))
    }
    setNodeLayerRecursive(e,r) {
        e.layer=r;
        for(var a,s=t(i(e)); !(a=s()).done;
        ){
            var n=a.value;
            this.setNodeLayerRecursive(n,r)
        }
    }
    getBoardRootChildWeight(e) {
        return"GroundDecorationLayer"===e?0:e.startsWith("Cell_")?10:"EnemyExitLayer"===e?20:"TangSengLayer"===e?30:e===n||"DividerPath"===e||"BoardGridLines"===e||"HuangquanGhostRoadLayer"===e?40:"UnitsLayer"===e?50:e===o?60:e===u?70:e===d||"PlayerCoreHearts"===e||"EnemyCoreHearts"===e||"TangSengDangerousHint"===e||"EnemySpawnIntroBubble"===e||"TangSengWarningBubble"===e?80:45
    }
}

const e = BattleBoardEffectsLayerController;
