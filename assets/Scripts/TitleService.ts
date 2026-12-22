// @ts-nocheck
// 逆向生成自 chunks:///_virtual/TitleService.ts（System.register 反编译，局部变量名已混淆）
import { cclegacy } from 'cc';
import { GameLocalStorage } from './GameLocalStorage';

const t = cclegacy;
const r = GameLocalStorage;

var n = "cdyyg_title_level_v1";
var u = ["初入空门","开坛讲经","三藏法师","西天法使","护教伽蓝","伏魔金身","国师菩萨","灵山世尊"];
var a = ["长安道","华清池","五庄观","小雷音寺","女儿国","火焰山","凌云渡","灵山"];
var l = [0,5,10,20,35,50,70,81];

function i(e){r.setItem(n,""+Math.max(0,Math.min(u.length-1,Math.floor(e))))}

export const TITLE_NAMES = ["初入空门","开坛讲经","三藏法师","西天法使","护教伽蓝","伏魔金身","国师菩萨","灵山世尊"];

export const TITLE_STAGE_LOCATIONS = ["长安道","华清池","五庄观","小雷音寺","女儿国","火焰山","凌云渡","灵山"];

export class TitleService {
    [key: string]: any;
    static [key: string]: any;
    static getCurrentLevel() {
        var e=function(){
            try{
                var e=r.getItem(n),t=Number(null!=e?e:0);
                return Number.isFinite(t)?Math.max(0,Math.min(u.length-1,Math.floor(t))):0
            }catch(e){
                return 0
            }
        }();
        return i(e),e
    }
    static getCurrentTitleName() {
        var e;
        return null!=(e=u[this.getCurrentLevel()])?e:u[0]
    }
    static setCurrentLevel(e) {
        return i(e),this.getCurrentLevel()
    }
    static getCurrentStageLocation() {
        var e;
        return null!=(e=a[this.getCurrentLevel()])?e:a[0]
    }
    static getStageRouteNames() {
        var e,t,r,n=this.getCurrentLevel(),u=null!=(e=a[n])?e:a[0];
        return{
            previous:n>0&&null!=(t=a[n-1])?t:u,current:u,next:n<a.length-1&&null!=(r=a[n+1])?r:u
        }
    }
    static recordClearedOrder(e) {
        var t=this.getLevelByClearedOrder(e),r=this.getCurrentLevel(),n=Math.max(r,t);
        return i(n),n
    }
    static getLevelByClearedOrder(e) {
        for(var t=Math.max(0,Math.floor(e)),r=0,n=0; n<l.length;
        n+=1)t>=l[n]&&(r=n);
        return Math.max(0,Math.min(u.length-1,r))
    }
}

const e = TitleService;
