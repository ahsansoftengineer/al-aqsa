import {S as S$1,bq as Bh,T as Th,H,br as Je,bs as Se,bt as $e,bu as ge,aj as ft,h as K,al as be,i as J,bv as Ww,m as dn,$ as $$1,bw as Gw,bx as SP,B as B$1,V,Z as Ze,by as en,bz as tt,bA as et,A as oo,bB as kee,bC as dae,G as xi,bD as Ace,I as bt$1,bE as Nr,bF as fs,bG as eae,bH as Kr,W as Wh,k as ke,a3 as y$1,M as d$1,a7 as W,bI as Mo,bJ as Ur,ak as Ne,am as Fe,ap as Pe,ay as ht,bK as Cs,bo as xt,bp as Mt$1,bL as Oh,bM as Ph,bN as kh,be as Oy,w as w0,au as rl,X as Xf,g as wI,s as se,r as rr,u as ue,E as Es,aW as bt$2,R as Rn,o as ws}from'./main-ROGIR2WB.js';var T$1=[[["","Content",""]],[["","SideNavRight",""]]],N=["[Content]","[SideNavRight]"],w$1=class s{constructor(m,t){this.sideNav=m;this._template=t;}sideNav;_template;ngOnInit(){}static \u0275fac=function(t){return new(t||s)(S$1(Bh),S$1(Th))};static \u0275cmp=H({type:s,selectors:[["template-wrapper"]],ngContentSelectors:N,decls:5,vars:6,consts:[[2,"position","relative","height","100%",3,"hasBackdrop"],[1,"p-0"],[1,"theme-sidenav-right","p-0",2,"position","absolute","border-radius","0px",3,"openedChange","disableClose","mode","opened","position","fixedInViewport"]],template:function(t,e){t&1&&(ft(T$1),K(0,"mat-sidenav-container",0)(1,"mat-sidenav-content",1),be(2),J(),K(3,"mat-sidenav",2),Ww("openedChange",function(n){return SP(e._template.TM_Listz.filterShows,n)||(e._template.TM_Listz.filterShows=n),n}),be(4,1),J()()),t&2&&(dn("hasBackdrop",e.sideNav?.Left?.mode=="over"),$$1(3),dn("disableClose",false)("mode",e.sideNav?.Left?.mode),Gw("opened",e._template.TM_Listz.filterShows),dn("position",e.sideNav?.Right?.position)("fixedInViewport",true));},dependencies:[Je,Se,$e,ge],encapsulation:2,changeDetection:1})};var d=(()=>{class t{static \u0275fac=function(o){return new(o||t)};static \u0275mod=B$1({type:t});static \u0275inj=V({imports:[Ze]})}return t})();var M=class{tracker;columnIndex=0;rowIndex=0;get rowCount(){return this.rowIndex+1}get rowspan(){let e=Math.max(...this.tracker);return e>1?this.rowCount+e-1:this.rowCount}positions;update(e,t){this.columnIndex=0,this.rowIndex=0,this.tracker=new Array(e),this.tracker.fill(0,0,this.tracker.length),this.positions=t.map(i=>this._trackTile(i));}_trackTile(e){let t=this._findMatchingGap(e.colspan);return this._markTilePosition(t,e),this.columnIndex=t+e.colspan,new R(this.rowIndex,t)}_findMatchingGap(e){if(e>this.tracker.length)throw Error(`mat-grid-list: tile with colspan ${e} is wider than grid with cols="${this.tracker.length}".`);let t=-1,i=-1;do{if(this.columnIndex+e>this.tracker.length){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),i=this._findGapEndIndex(t);continue}if(t=this.tracker.indexOf(0,this.columnIndex),t==-1){this._nextRow(),t=this.tracker.indexOf(0,this.columnIndex),i=this._findGapEndIndex(t);continue}i=this._findGapEndIndex(t),this.columnIndex=t+1;}while(i-t<e||i==0);return Math.max(t,0)}_nextRow(){this.columnIndex=0,this.rowIndex++;for(let e=0;e<this.tracker.length;e++)this.tracker[e]=Math.max(0,this.tracker[e]-1);}_findGapEndIndex(e){for(let t=e+1;t<this.tracker.length;t++)if(this.tracker[t]!=0)return t;return this.tracker.length}_markTilePosition(e,t){for(let i=0;i<t.colspan;i++)this.tracker[e+i]=t.rowspan;}},R=class{row;col;constructor(e,t){this.row=e,this.col=t;}};var bt=["*"];var kt=`.mat-grid-list {
  display: block;
  position: relative;
}

.mat-grid-tile {
  display: block;
  position: absolute;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-tile-header,
.mat-grid-tile .mat-grid-tile-footer {
  display: flex;
  align-items: center;
  height: 48px;
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
  padding: 0 16px;
  position: absolute;
  left: 0;
  right: 0;
}
.mat-grid-tile .mat-grid-tile-header > *,
.mat-grid-tile .mat-grid-tile-footer > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-tile-header.mat-2-line,
.mat-grid-tile .mat-grid-tile-footer.mat-2-line {
  height: 68px;
}
.mat-grid-tile .mat-grid-list-text {
  display: flex;
  flex-direction: column;
  flex: auto;
  box-sizing: border-box;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-list-text > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-list-text:empty {
  display: none;
}
.mat-grid-tile .mat-grid-tile-header {
  top: 0;
}
.mat-grid-tile .mat-grid-tile-footer {
  bottom: 0;
}
.mat-grid-tile .mat-grid-avatar {
  padding-right: 16px;
}
[dir=rtl] .mat-grid-tile .mat-grid-avatar {
  padding-right: 0;
  padding-left: 16px;
}
.mat-grid-tile .mat-grid-avatar:empty {
  display: none;
}

.mat-grid-tile-header {
  font-size: var(--mat-grid-list-tile-header-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-header .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-header .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-header-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-footer {
  font-size: var(--mat-grid-list-tile-footer-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-footer .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-footer .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-footer-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-content {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0;
  margin: 0;
}
`,vt=new y$1("MAT_GRID_LIST"),B=(()=>{class n{_element=d$1(W);_gridList=d$1(vt,{optional:true});_rowspan=1;_colspan=1;get rowspan(){return this._rowspan}set rowspan(t){this._rowspan=Math.round(Mo(t));}get colspan(){return this._colspan}set colspan(t){this._colspan=Math.round(Mo(t));}_setStyle(t,i){this._element.nativeElement.style[t]=i;}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=H({type:n,selectors:[["mat-grid-tile"]],hostAttrs:[1,"mat-grid-tile"],hostVars:2,hostBindings:function(i,r){i&2&&Pe("rowspan",r.rowspan)("colspan",r.colspan);},inputs:{rowspan:"rowspan",colspan:"colspan"},exportAs:["matGridTile"],ngContentSelectors:bt,decls:2,vars:0,consts:[[1,"mat-grid-tile-content"]],template:function(i,r){i&1&&(ft(),Ne(0,"div",0),be(1),Fe());},styles:[`.mat-grid-list {
  display: block;
  position: relative;
}

.mat-grid-tile {
  display: block;
  position: absolute;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-tile-header,
.mat-grid-tile .mat-grid-tile-footer {
  display: flex;
  align-items: center;
  height: 48px;
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
  padding: 0 16px;
  position: absolute;
  left: 0;
  right: 0;
}
.mat-grid-tile .mat-grid-tile-header > *,
.mat-grid-tile .mat-grid-tile-footer > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-tile-header.mat-2-line,
.mat-grid-tile .mat-grid-tile-footer.mat-2-line {
  height: 68px;
}
.mat-grid-tile .mat-grid-list-text {
  display: flex;
  flex-direction: column;
  flex: auto;
  box-sizing: border-box;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-list-text > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-list-text:empty {
  display: none;
}
.mat-grid-tile .mat-grid-tile-header {
  top: 0;
}
.mat-grid-tile .mat-grid-tile-footer {
  bottom: 0;
}
.mat-grid-tile .mat-grid-avatar {
  padding-right: 16px;
}
[dir=rtl] .mat-grid-tile .mat-grid-avatar {
  padding-right: 0;
  padding-left: 16px;
}
.mat-grid-tile .mat-grid-avatar:empty {
  display: none;
}

.mat-grid-tile-header {
  font-size: var(--mat-grid-list-tile-header-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-header .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-header .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-header-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-footer {
  font-size: var(--mat-grid-list-tile-footer-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-footer .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-footer .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-footer-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-content {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0;
  margin: 0;
}
`],encapsulation:2})}return n})();var zt=/^-?\d+((\.\d+)?[A-Za-z%$]?)+$/,y=class{_gutterSize;_rows=0;_rowspan=0;_cols;_direction;init(e,t,i,r){this._gutterSize=Mt(e),this._rows=t.rowCount,this._rowspan=t.rowspan,this._cols=i,this._direction=r;}getBaseTileSize(e,t){return `(${e}% - (${this._gutterSize} * ${t}))`}getTilePosition(e,t){return t===0?"0":a(`(${e} + ${this._gutterSize}) * ${t}`)}getTileSize(e,t){return `(${e} * ${t}) + (${t-1} * ${this._gutterSize})`}setStyle(e,t,i){let r=100/this._cols,o=(this._cols-1)/this._cols;this.setColStyles(e,i,r,o),this.setRowStyles(e,t,r,o);}setColStyles(e,t,i,r){let o=this.getBaseTileSize(i,r),s=this._direction==="rtl"?"right":"left";e._setStyle(s,this.getTilePosition(o,t)),e._setStyle("width",a(this.getTileSize(o,e.colspan)));}getGutterSpan(){return `${this._gutterSize} * (${this._rowspan} - 1)`}getTileSpan(e){return `${this._rowspan} * ${this.getTileSize(e,1)}`}getComputedHeight(){return null}},L=class extends y{fixedRowHeight;constructor(e){super(),this.fixedRowHeight=e;}init(e,t,i,r){super.init(e,t,i,r),this.fixedRowHeight=Mt(this.fixedRowHeight),zt.test(this.fixedRowHeight);}setRowStyles(e,t){e._setStyle("top",this.getTilePosition(this.fixedRowHeight,t)),e._setStyle("height",a(this.getTileSize(this.fixedRowHeight,e.rowspan)));}getComputedHeight(){return ["height",a(`${this.getTileSpan(this.fixedRowHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["height",null]),e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null);});}},$=class extends y{rowHeightRatio;baseTileHeight;constructor(e){super(),this._parseRatio(e);}setRowStyles(e,t,i,r){let o=i/this.rowHeightRatio;this.baseTileHeight=this.getBaseTileSize(o,r),e._setStyle("marginTop",this.getTilePosition(this.baseTileHeight,t)),e._setStyle("paddingTop",a(this.getTileSize(this.baseTileHeight,e.rowspan)));}getComputedHeight(){return ["paddingBottom",a(`${this.getTileSpan(this.baseTileHeight)} + ${this.getGutterSpan()}`)]}reset(e){e._setListStyle(["paddingBottom",null]),e._tiles.forEach(t=>{t._setStyle("marginTop",null),t._setStyle("paddingTop",null);});}_parseRatio(e){let t=e.split(":");t.length,this.rowHeightRatio=parseFloat(t[0])/parseFloat(t[1]);}},F=class extends y{setRowStyles(e,t){let i=100/this._rowspan,r=(this._rows-1)/this._rows,o=this.getBaseTileSize(i,r);e._setStyle("top",this.getTilePosition(o,t)),e._setStyle("height",a(this.getTileSize(o,e.rowspan)));}reset(e){e._tiles&&e._tiles.forEach(t=>{t._setStyle("top",null),t._setStyle("height",null);});}};function a(n){return `calc(${n})`}function Mt(n){return n.match(/([A-Za-z%]+)$/)?n:`${n}px`}var Ct="fit",St=(()=>{class n{_element=d$1(W);_dir=d$1(Ur,{optional:true});_cols;_tileCoordinator;_rowHeight;_gutter="1px";_tileStyler;_tiles;get cols(){return this._cols}set cols(t){this._cols=Math.max(1,Math.round(Mo(t)));}get gutterSize(){return this._gutter}set gutterSize(t){this._gutter=`${t??""}`;}get rowHeight(){return this._rowHeight}set rowHeight(t){let i=`${t??""}`;i!==this._rowHeight&&(this._rowHeight=i,this._setTileStyler(this._rowHeight));}ngOnInit(){this._checkCols(),this._checkRowHeight();}ngAfterContentChecked(){this._layoutTiles();}_checkCols(){this.cols;}_checkRowHeight(){this._rowHeight||this._setTileStyler("1:1");}_setTileStyler(t){this._tileStyler&&this._tileStyler.reset(this),t===Ct?this._tileStyler=new F:t&&t.indexOf(":")>-1?this._tileStyler=new $(t):this._tileStyler=new L(t);}_layoutTiles(){this._tileCoordinator||(this._tileCoordinator=new M);let t=this._tileCoordinator,i=this._tiles.filter(o=>!o._gridList||o._gridList===this),r=this._dir?this._dir.value:"ltr";this._tileCoordinator.update(this.cols,i),this._tileStyler.init(this.gutterSize,t,this.cols,r),i.forEach((o,s)=>{let P=t.positions[s];this._tileStyler.setStyle(o,P.row,P.col);}),this._setListStyle(this._tileStyler.getComputedHeight());}_setListStyle(t){t&&(this._element.nativeElement.style[t[0]]=t[1]);}static \u0275fac=function(i){return new(i||n)};static \u0275cmp=H({type:n,selectors:[["mat-grid-list"]],contentQueries:function(i,r,o){if(i&1&&Cs(o,B,5),i&2){let s;xt(s=Mt$1())&&(r._tiles=s);}},hostAttrs:[1,"mat-grid-list"],hostVars:1,hostBindings:function(i,r){i&2&&Pe("cols",r.cols);},inputs:{cols:"cols",gutterSize:"gutterSize",rowHeight:"rowHeight"},exportAs:["matGridList"],features:[ht([{provide:vt,useExisting:n}])],ngContentSelectors:bt,decls:2,vars:0,template:function(i,r){i&1&&(ft(),Ne(0,"div"),be(1),Fe());},styles:[kt],encapsulation:2})}return n})(),S=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=B$1({type:n});static \u0275inj=V({imports:[d,Ze,d]})}return n})();var w=class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=B$1({type:n});static \u0275inj=V({imports:[oo,kee,dae,S,xi,Ace,bt$1,Je,Nr,fs,eae,Kr]})};var Ht=[[["","HeaderActions",""]],[["","FooterActions",""]]],Dt=["[HeaderActions]","[FooterActions]"];function Et(n,e){if(n&1&&(K(0,"mat-grid-list",8)(1,"mat-grid-tile",9)(2,"section")(3,"h1",10)(4,"a",11)(5,"mat-icon"),ue(6,"apps"),J()(),ue(7),Es(8,"translate"),J()()(),rr(9,"mat-grid-tile",12),J()),n&2){let t=bt$2();dn("cols",12),$$1(),dn("colspan",10),$$1(3),dn("routerLink",t._template.linkIndex),$$1(3),Rn(" ",ws(8,5,t._template?.title)," "),$$1(2),dn("colspan",2);}}var T=class n extends Wh{settings={cols:1};static \u0275fac=(()=>{let e;return function(i){return (e||(e=ke(n)))(i||n)}})();static \u0275cmp=H({type:n,selectors:[["template-simple"]],inputs:{settings:"settings"},features:[se],ngContentSelectors:Dt,decls:12,vars:1,consts:[[1,"dashboard-card","p-0","m-1"],[1,"dashboard-card-content","p-1"],["cols","1",3,"rowHeight"],["colspan","1"],[1,"m-1","mx-0",2,"width","100%","height","100%","overflow-x","auto"],["cols","1","rowHeight","60px",1,"mt-2"],["colspan","1",1,"flex--end"],["align","end",1,"px-0"],["rowHeight","55px",1,"mb-2",3,"cols"],[1,"flex--start",3,"colspan"],[1,"m-0","mt-1","fs-6","d-flex","align-items-center"],["mat-icon-button","","type","button","aria-label","Feature Index",3,"routerLink"],[1,"flex--end",3,"colspan"]],template:function(t,i){t&1&&(ft(Ht),K(0,"mat-card",0)(1,"mat-card-content",1),be(2,0,null,Et,10,7),K(4,"mat-grid-list",2)(5,"mat-grid-tile",3)(6,"div",4),rr(7,"router-outlet"),J()()(),K(8,"mat-grid-list",5)(9,"mat-grid-tile",6)(10,"mat-card-actions",7),be(11,1),J()()()()()),t&2&&($$1(4),dn("rowHeight",i._template?.LG?"76.5vh":"73vh"));},dependencies:[dae,Oh,Ph,kh,S,St,B,oo,Oy,w0,rl,Xf,wI],styles:[`@charset "UTF-8";.flex--start{display:flex;justify-content:flex-start}.flex--end{display:flex;justify-content:flex-end}.flex--start--top{display:flex;align-items:flex-start;justify-content:flex-start}.flex--start .mat-grid-tile-content{justify-content:flex-start}.flex--end .mat-grid-tile-content{justify-content:flex-end}.flex--start--top .mat-grid-tile-content{align-items:flex-start;justify-content:flex-start}[dir=rtl] .flex--start{justify-content:flex-end}[dir=rtl] .flex--end{justify-content:flex-start}[dir=rtl] .mat-sort-header-container{justify-content:flex-end}.parent-active{background-color:#b9b9b9}.child-active{background-color:#cccbcb}.form-action-buttons{margin-right:5px}[dir=rtl] input,[dir=rtl] textarea,[dir=rtl] .mat-input-element{text-align:right}.mat-sort-header-container{justify-content:flex-start}tbl-cntrl-txt input[type=text]{border:0;border-bottom:1px solid #673ab7;height:40px;font-size:16px;font-weight:400}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-track{background:#0a0a0a41;border-radius:10px}::-webkit-scrollbar-thumb{background:#673ab7;border-radius:10px}::-webkit-scrollbar-thumb:hover{background:#5a2ea6}a{color:inherit;text-decoration:none}a:visited,a:hover,a:active,a:focus{color:inherit;text-decoration:none}a[href]{cursor:pointer}.empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:20%}.empty-state .mat-headline-small{margin:0}.empty-state .mat-body-medium{color:var(--mat-sys-on-surface-variant);max-width:320px}.empty-state button{margin-top:8px}.row-extra{background:#2f4f4f;border-radius:0 0 10px 10px;padding-right:5px;margin-bottom:10px;border-top:1.5px solid black;padding-top:15px}.form-header{background-color:#00bfbf94}.form-body{background-color:#f2ff0051}.form-footer{background-color:#00ffbf51}.header{display:flex;justify-content:space-between;flex-wrap:wrap}.left,.right{flex:1 1 100%}@media(min-width:768px){.left{flex:0 0 60%}.right{flex:0 0 40%}}.mat-mdc-card-actions{width:100%}
`],encapsulation:2})};var Gt=[w,en,tt,w$1,T,et];var Tt=class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=B$1({type:n});static \u0275inj=V({imports:[Gt,w,en,tt]})};export{B,S,Tt as T,T as a,St as b,w$1 as w};