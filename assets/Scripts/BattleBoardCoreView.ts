// @ts-nocheck
// 逆向生成自 chunks:///_virtual/BattleBoardCoreView.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';

const t = cclegacy;

export class BattleBoardCoreView {
    [key: string]: any;
    static [key: string]: any;
    constructor(e) {
        this.coreHp=new Map,this.coreHeartsVisible=!1,this.coreHeartsIntroPending=!1,this.coreTangSengVisible=!1,this.hideCorePresentationDuringIntro=!0,this.tangSengIntroActive=!1,this.tangSengIntroSerial=0,this.deps=e
    }
    reset() {
        this.coreHp.clear(),this.coreHeartsVisible=!1,this.coreHeartsIntroPending=!1,this.coreTangSengVisible=!1,this.hideCorePresentationDuringIntro=!0,this.tangSengIntroActive=!1,this.tangSengIntroSerial+=1
    }
    getHp(e) {
        var t;
        return null!=(t=this.coreHp.get(e))?t:null
    }
    setHp(e,t,n) {
        this.coreHp.set(e,{
            hp:Math.max(0,Math.floor(t)),maxHp:Math.max(0,Math.floor(n))
        }),this.coreHeartsVisible&&this.renderHearts(e)
    }
    setTangSengAlert(e) {
        this.deps.staticLayers.setTangSengAlert(e)
    }
    playTangSengAttack() {
        this.deps.staticLayers.playTangSengAttack()
    }
    playEnemySpawnIntroBubble() {
        this.deps.staticLayers.playEnemySpawnIntroBubble()
    }
    setHideCorePresentationDuringIntro(e) {
        this.hideCorePresentationDuringIntro=e
    }
    revealHearts() {
        this.coreHeartsVisible?this.renderHearts("player"):(this.coreHeartsVisible=!0,this.coreHeartsIntroPending=!0,this.renderHearts("player",!0))
    }
    renderAllHearts() {
        if(this.coreHeartsVisible){
            var e=this.coreHeartsIntroPending&&this.deps.hasHeartSpriteFrame();
            this.deps.staticLayers.renderCoreHearts("player",e),e&&(this.coreHeartsIntroPending=!1)
        }
    }
    renderHearts(e,t) {
        void 0===t&&(t=!1),t&&"player"===e&&!this.deps.hasHeartSpriteFrame()&&(this.coreHeartsIntroPending=!0,t=!1),this.deps.staticLayers.renderCoreHearts(e,t),t&&"player"===e&&(this.coreHeartsIntroPending=!1)
    }
    beginTangSengIntro() {
        var e,t=++this.tangSengIntroSerial;
        return this.tangSengIntroActive=!0,null==(e=this.deps.getTangSengIntroLayer())||null==(e=e.getChildByName("TangSengIntroRun"))||e.destroy(),this.hideCorePresentationDuringIntro&&this.setTangSengVisible(!1),this.deps.staticLayers.clearTangSengWarningBubble(),t
    }
    finishTangSengIntro(e) {
        var t;
        e===this.tangSengIntroSerial&&(this.tangSengIntroActive=!1,null==(t=this.deps.getTangSengIntroLayer())||null==(t=t.getChildByName("TangSengIntroRun"))||t.destroy(),this.setTangSengVisible(!0))
    }
    setTangSengVisibleFromIntro(e) {
        (e||this.hideCorePresentationDuringIntro)&&(e&&this.tangSengIntroActive&&this.hideCorePresentationDuringIntro||this.setTangSengVisible(e))
    }
    setTangSengVisible(e) {
        var t,n;
        (this.coreTangSengVisible=e,e)?null!=(t=this.deps.getBoardRoot())&&t.getChildByName("TangSengLayer")?this.applyTangSengVisible():this.renderTangSengLayer():null==(n=this.deps.getBoardRoot())||null==(n=n.getChildByName("TangSengLayer"))||n.destroy()
    }
    renderTangSengLayer() {
        var e;
        this.coreTangSengVisible?(this.deps.staticLayers.renderTangSengLayer(),this.applyTangSengVisible()):null==(e=this.deps.getBoardRoot())||null==(e=e.getChildByName("TangSengLayer"))||e.destroy()
    }
    getTangSengPosition() {
        var e,t=null==(e=this.deps.getBoardRoot())||null==(e=e.getChildByName("TangSengLayer"))?void 0:e.getChildByName("PlayerTangSeng");
        return null!=t&&t.isValid?t.worldPosition.clone():null
    }
    applyTangSengVisible() {
        var e,t=null==(e=this.deps.getBoardRoot())||null==(e=e.getChildByName("TangSengLayer"))?void 0:e.getChildByName("PlayerTangSeng");
        t&&(t.active=this.coreTangSengVisible)
    }
}

const e = BattleBoardCoreView;
