// @ts-nocheck
// 逆向生成自 chunks:///_virtual/LoadingPageController.ts（System.register 反编译，局部变量名已混淆）
import { applyDecoratedDescriptor, inheritsLoose, initializerDefineProperty, assertThisInitialized, createForOfIteratorHelperLoose } from './babelHelpers';
import { cclegacy, _decorator, Color, SpriteFrame, Vec3, Label, view, UITransform, Node, Sprite, Component } from 'cc';
import { resolveLoadingPageCompliance, buildLoadingPageComplianceLines } from './LoadingPageCompliance';
const { ccclass, property } = _decorator;

const t = inheritsLoose;
const n = initializerDefineProperty;
const o = assertThisInitialized;
const r = createForOfIteratorHelperLoose;
const s = cclegacy;
const a = _decorator;
const l = Color;
const c = SpriteFrame;
const d = Vec3;
const h = Label;
const u = view;
const g = UITransform;
const p = Node;
const m = Sprite;
const f = Component;
const P = resolveLoadingPageCompliance;
const v = buildLoadingPageComplianceLines;

var C;
var b;
var y;
var L;
var N;
var k = a.ccclass;
var M = a.property;
var S = "ComplianceRoot";
var T = new l(220,220,220,255);

@ccclass('LoadingPageController')
export class LoadingPageController extends Component {
    [key: string]: any;
    static [key: string]: any;
    @property(SpriteFrame)
    complianceAgeIconFrame: SpriteFrame = null;
    constructor() {
        super();
        this.backgroundNode=null,this.progressTrackNode=null,this.progressMarkerNode=null,this.statusLabel=null,this.percentLabel=null,this.targetProgress=0,this.displayedProgress=0,this.statusText="加载中",this.animationTime=0,this.nodesBound=!1,this.complianceBuilt=!1,this.markerScale=new d(1,1,1)
    }
    onLoad() {
        this.bindNodes(),this.setupComplianceNotice(),this.fitBackgroundToVisibleSize(),this.applyProgress(0)
    }
    onEnable() {
        this.bindNodes(),this.setupComplianceNotice(),this.fitBackgroundToVisibleSize(),this.applyProgress(this.displayedProgress)
    }
    update(e) {
        var i;
        this.bindNodes(),this.animationTime+=e;
        var t=this.targetProgress-this.displayedProgress;
        if(Math.abs(t)>.001&&(this.displayedProgress+=t*Math.min(1,6*e),this.targetProgress>=1&&Math.abs(1-this.displayedProgress)<.004&&(this.displayedProgress=1),this.applyProgress(this.displayedProgress)),null!=(i=this.progressMarkerNode)&&i.isValid){
            var n=1+.06*Math.sin(7*this.animationTime);
            this.markerScale.set(n,n,1),this.progressMarkerNode.setScale(this.markerScale)
        }
    }
    setProgress(e,i) {
        this.targetProgress=this.clamp01(e),i&&(this.statusText=i),this.bindNodes(),this.updateLabels(this.targetProgress),(this.targetProgress<=this.displayedProgress||this.targetProgress>=1)&&(this.displayedProgress=this.targetProgress,this.applyProgress(this.displayedProgress))
    }
    bindNodes() {
        var e,i,t,n;
        this.nodesBound||(this.backgroundNode=this.findChildRecursive(this.node,"Background"),this.progressTrackNode=this.findChildRecursive(this.node,"ProgressTrack"),this.progressMarkerNode=this.findChildRecursive(this.node,"ProgressMarker"),this.statusLabel=null!=(e=null==(i=this.findChildRecursive(this.node,"StatusLabel"))?void 0:i.getComponent(h))?e:null,this.percentLabel=null!=(t=null==(n=this.findChildRecursive(this.node,"PercentLabel"))?void 0:n.getComponent(h))?t:null,this.nodesBound=!0)
    }
    fitBackgroundToVisibleSize() {
        var e=this.backgroundNode;
        if(null!=e&&e.isValid){
            var i=u.getVisibleSize(),t=i.width||720,n=i.height||1280,o=Math.max(t/720,n/1560),r=e.getComponent(g);
            null==r||r.setContentSize(720*o,1560*o)
        }
    }
    applyProgress(e) {
        var i,t,n,o,r,s=this.clamp01(e),a=null!=(i=null==(t=this.progressTrackNode)||null==(t=t.getComponent(g))?void 0:t.contentSize.width)?i:664,l=null!=(n=null==(o=this.progressMarkerNode)||null==(o=o.getComponent(g))?void 0:o.contentSize.width)?n:31,c=-a/2+l/2+Math.max(0,a-l)*s;
        null!=(r=this.progressMarkerNode)&&r.isValid&&this.progressMarkerNode.setPosition(c,1,0),this.updateLabels(s)
    }
    updateLabels(e) {
        this.statusLabel&&(this.statusLabel.string=this.statusText),this.percentLabel&&(this.percentLabel.string=Math.round(100*this.clamp01(e))+"%")
    }
    setupComplianceNotice() {
        var e=this;
        if(this.complianceBuilt)console.info("[LoadingPageController] compliance setup skipped: already built.");
        else{
            var i=P();
            if(i){
                if(this.findChildRecursive(this.node,S))return console.info("[LoadingPageController] compliance root already exists."),void(this.complianceBuilt=!0);
                var t=new p(S);
                t.layer=this.node.layer,t.setParent(this.node),i.showAgeIcon&&this.createAgeIcon(t);
                var n=v(i);
                n.forEach((function(i,n){
                    var o=-520-28*n;
                    e.createComplianceLabel(t,i,o),console.info("[LoadingPageController] compliance label created.",{
                        index:n,y:o,text:i
                    })
                })),this.complianceBuilt=!0,console.info("[LoadingPageController] compliance notice mounted.",{
                    lineCount:n.length,rootChildCount:t.children.length,startY:-520
                })
            }
        }
    }
    createAgeIcon(e) {
        var i=new p("ComplianceAgeIcon");
        i.layer=e.layer,i.setParent(e),i.setPosition(0,-548,0);
        var t=i.addComponent(g);
        t.setContentSize(70,91),t.setAnchorPoint(.5,.5);
        var n=i.addComponent(m);
        n.sizeMode=m.SizeMode.CUSTOM,n.spriteFrame=this.complianceAgeIconFrame
    }
    createComplianceLabel(e,i,t) {
        var n=new p("ComplianceLine");
        n.layer=e.layer,n.setParent(e),n.setPosition(0,t,0);
        var o=n.addComponent(g);
        o.setContentSize(680,32),o.setAnchorPoint(.5,.5);
        var r=n.addComponent(h);
        return r.string=i,r.fontSize=20,r.lineHeight=28,r.color=T,r.horizontalAlign=h.HorizontalAlign.CENTER,r.verticalAlign=h.VerticalAlign.CENTER,r.overflow=h.Overflow.SHRINK,r.enableWrapText=!0,r
    }
    findChildRecursive(e,i) {
        if(e.name===i)return e;
        try{
            for(var t,n=r(e.children); !(t=n()).done;
            ){
                var o=t.value;
                if(null!=o&&o.isValid){
                    var s=this.findChildRecursive(o,i);
                    if(s)return s
                }
            }
        }catch(e){
            return null
        }return null
    }
    clamp01(e) {
        return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0
    }
}

const i = LoadingPageController;
