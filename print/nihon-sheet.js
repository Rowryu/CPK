/* 日本史 逆一問一答プリントの紙面。アプリ（画面の見本）と印刷ページ（print/nihon.html）で同じものを使う。
   SHEET.css(o) … 紙面のCSS（.pp の中だけに効く）
   SHEET.html(items, o) … items=[{k,t,r,x,yl}]（k=用語のID、t=用語、r=読み、x=説明、yl=年）
   o = {sheet:色の名前, mark:丸つけ欄, lay:'side'（横・赤シート用）|'sep'（答えはうしろ）|'q'（用語だけ）, title:見出し, id:プリントの記号} */
(function(){
var SHEETS={pko:['ピンクオレンジ','#ff7a66'],pnk:['ピンク','#ff6b9e'],plo:['淡いオレンジ','#ffad7a'],bor:['明るいオレンジ','#ff8f3f'],lrd:['明るい赤','#ff5a5a'],lt:['薄オレンジ','#ff9a3c'],ora:['オレンジ','#ff7a00'],shu:['朱','#ff4b1f'],red:['赤','#ff1a1a']};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function color(o){return (SHEETS[o&&o.sheet]||SHEETS.pko)[1]}
function css(o){
  var c=color(o);
  return ''
  +'.pp{background:#fff;color:#000;font-family:"Zen Kaku Gothic New","Hiragino Sans","Yu Gothic UI",system-ui,sans-serif;line-height:1.35;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
  +'.pp *{box-sizing:border-box}'
  +'.pp .ttl{font-size:9pt;font-weight:700;margin:0 0 1.5mm;display:flex;justify-content:space-between;align-items:baseline;gap:4mm}'
  +'.pp .ttl span{font-weight:400;white-space:nowrap}'
  +'.pp .ttl .pid{font-weight:700;border:.3mm solid #000;padding:0 1.5mm;margin-left:3mm;letter-spacing:.08em}'
  +'.pp .rs{color:'+c+'}'
  +'.pp .nk{padding-top:.2mm}'
  +'.pp .nk.mk{--mk:6.5mm}'
  +'.pp .jr{display:grid;grid-template-columns:var(--mk,0) 8mm 41mm 15mm minmax(0,1fr);break-inside:avoid;page-break-inside:avoid;border:.2mm solid #000;margin-top:-.2mm;font-size:8.4pt;min-height:7mm}'
  +'.pp .jr>div{padding:.7mm 1.3mm;border-left:.2mm solid #000;overflow-wrap:anywhere;display:flex;align-items:center}'
  +'.pp .jr>div:first-child{border-left:0}'
  +'.pp .nk:not(.mk) .jr>.mkc{padding:0;border:0;overflow:hidden}'
  +'.pp .nk:not(.mk) .jr>.no{border-left:0}'
  +'.pp .jr .mkc{padding:0;justify-content:center;font-size:10pt}'
  +'.pp .jr .no{justify-content:flex-end;font-size:7.4pt}'
  +'.pp .jr .q{font-weight:700;font-size:9.6pt;flex-direction:column;align-items:flex-start;justify-content:center;line-height:1.25}'
  +'.pp .jr .q small{display:block;font-size:6pt;font-weight:400;line-height:1.3}'
  +'.pp .jr .yb{padding:.3mm .6mm;align-items:flex-end;justify-content:flex-end;font-size:6pt;color:#000}'
  +'.pp .jr .a{display:block;line-height:1.42}'
  +'.pp .jr .a b{font-weight:700;margin-right:1.2mm}'
  /* 用語だけ（答えはうしろ／なし）：3列 */
  +'.pp .nk.c3{column-count:3;column-gap:4mm}'
  +'.pp .nk.c3 .jr{grid-template-columns:var(--mk,0) 7mm minmax(0,1fr) 13mm;min-height:8.2mm}'
  +'.pp .nk.wt .jr{min-height:15mm}'
  +'.pp .nk.wt .jr .wl{background:repeating-linear-gradient(to bottom,transparent 0,transparent 6.6mm,#bbb 6.6mm,#bbb 6.8mm,transparent 6.8mm,transparent 7.2mm);background-position:0 .4mm}'
  +'.pp .brk{break-before:page;page-break-before:always;height:3mm}'
  +'@media print{.pp .brk{height:0}}'
  +'.pp .nk.an .jr{font-size:7.8pt;min-height:5.5mm;grid-template-columns:8mm 36mm minmax(0,1fr)}'
  +'.pp .nk.an .jr .q{font-size:8.4pt}'
  +'@media screen and (max-width:700px){.pp .nk.c3{column-count:1}.pp .jr{grid-template-columns:var(--mk,0) 7mm 28% 13mm minmax(0,1fr)}}';
}
function ttl(o,n,tail){
  return '<div class="ttl"><div>'+esc(o.title||'日本史 逆一問一答')+(tail||'')+(o.id?'<span class="pid">'+esc(o.id)+'</span>':'')+'</div><span>'+n+'語　　月　　日　　　／'+n+'</span></div>';
}
var YB='<div class="yb">年</div>';
function term(e){return '<div class="q">'+esc(e.t)+(e.r?'<small>'+esc(e.r)+'</small>':'')+'</div>'}
function expl(e,red){return '<div class="a'+(red?' rs':'')+'">'+(e.yl?'<b>'+esc(e.yl)+'</b>':'')+esc(e.x)+'</div>'}
function side(items,o){
  var h=ttl(o,items.length)+'<div class="nk'+(o.mark?' mk':'')+'">';
  items.forEach(function(e,i){h+='<div class="jr" data-no="'+esc(e.k)+'"><div class="mkc"></div><div class="no">'+(i+1)+'</div>'+term(e)+YB+expl(e,true)+'</div>'});
  return h+'</div>';
}
function qonly(items,o){
  var h=ttl(o,items.length)+'<div class="nk c3'+(o.mark?' mk':'')+'">';
  items.forEach(function(e,i){h+='<div class="jr" data-no="'+esc(e.k)+'"><div class="mkc"></div><div class="no">'+(i+1)+'</div>'+term(e)+YB+'</div>'});
  return h+'</div>';
}
/* テスト用：用語を見て、年と説明を自分で書く */
function wtest(items,o){
  var h=ttl(o,items.length)+'<div class="nk wt'+(o.mark?' mk':'')+'">';
  items.forEach(function(e,i){h+='<div class="jr" data-no="'+esc(e.k)+'"><div class="mkc"></div><div class="no">'+(i+1)+'</div>'+term(e)+YB+'<div class="a wl"></div></div>'});
  return h+'</div>';
}
function answers(items,o){
  var h=ttl(o,items.length,'　答え')+'<div class="nk an">';
  items.forEach(function(e,i){h+='<div class="jr"><div class="no">'+(i+1)+'</div>'+term(e)+expl(e,false)+'</div>'});
  return h+'</div>';
}
var BRK='<div class="brk"></div>';
/* o.test={id:テスト用の記号, order:[並べかえた順の添字]} があれば、うしろに「テスト用（シャッフル・用語だけ）」と「答え合わせ用」をつける */
function html(items,o){
  o=o||{}; var lay=o.lay||'side', h='<div class="pp">';
  if(lay==='side') h+=side(items,o);
  else{h+=qonly(items,o); if(lay==='sep') h+=BRK+answers(items,o)}
  var t=o.test;
  if(t&&t.order&&t.order.length&&items.length){
    var ti=t.order.map(function(i){return items[i]}).filter(Boolean), o2={}, k; for(k in o) o2[k]=o[k];
    o2.id=t.id; o2.title=(o.title||'日本史 逆一問一答')+'　テスト';
    h+=BRK+wtest(ti,o2)+BRK+answers(ti,o2);
  }
  return h+'</div>';
}
window.SHEET={SHEETS:SHEETS,css:css,esc:esc,html:html};
})();
