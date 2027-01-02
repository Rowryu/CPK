/* 熟語・英文プリントの紙面。アプリ（画面の見本）と印刷ページ（print2）で同じものを使う。
   SHEET.css(o) … 紙面のCSS（.pp の中だけに効く）
   SHEET.html(kind, items, o) … kind 'j'=熟語 / 'b'=英文
   o = {sheet:色の名前, mark:丸つけ欄, blank:'none'|'a'|'q', cols:'1'|'2'（熟語）,
        lay:'side'|'below'|'sep'|'q'（英文）, sv:主語と動詞を出す, kai:解釈を出す, title:見出し} */
(function(){
var SHEETS={pko:['ピンクオレンジ','#ff7a66'],pnk:['ピンク','#ff6b9e'],plo:['淡いオレンジ','#ffad7a'],bor:['明るいオレンジ','#ff8f3f'],lrd:['明るい赤','#ff5a5a'],lt:['薄オレンジ','#ff9a3c'],ora:['オレンジ','#ff7a00'],shu:['朱','#ff4b1f'],red:['赤','#ff1a1a']};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function nl(s){return esc(s).replace(/\n/g,'<br>')}
function color(o){return (SHEETS[o&&o.sheet]||SHEETS.pko)[1]}
function css(o){
  var c=color(o);
  return ''
  +'.pp{background:#fff;color:#000;font-family:"Zen Kaku Gothic New","Hiragino Sans","Yu Gothic UI",system-ui,sans-serif;line-height:1.35;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
  +'.pp *{box-sizing:border-box}'
  +'.pp .ttl{font-size:9pt;font-weight:700;margin:0 0 1.5mm;display:flex;justify-content:space-between;gap:4mm}'
  +'.pp .ttl span{font-weight:400}'
  +'.pp .rs{color:'+c+'}'
  /* 熟語 */
  +'.pp .jk{column-gap:5mm;padding-top:.2mm}'
  +'.pp .jk.c2{column-count:2}'
  +'.pp .jr{display:grid;grid-template-columns:var(--mk,0) 8.5mm 42% 1fr;break-inside:avoid;page-break-inside:avoid;border:.2mm solid #000;margin-top:-.2mm;font-size:8.6pt;min-height:5.7mm}'
  +'.pp .jk.c1 .jr{font-size:10pt;min-height:7mm;grid-template-columns:var(--mk,0) 10mm 40% 1fr}'
  +'.pp .jk.mk{--mk:6.5mm}'
  +'.pp .jr>div{padding:.6mm 1.2mm;border-left:.2mm solid #000;overflow-wrap:anywhere;display:flex;align-items:center}'
  +'.pp .jr>div:first-child{border-left:0}'
  +'.pp .jk:not(.mk) .jr>.mkc{padding:0;border:0;overflow:hidden}'
  +'.pp .jk:not(.mk) .jr>.no{border-left:0}'
  +'.pp .jr .mkc{padding:0;justify-content:center;font-size:9pt}'
  +'.pp .jr .no{justify-content:flex-end;font-size:7.4pt;color:#000}'
  +'.pp .jr .q{font-weight:500}'
  +'.pp .jr .q,.pp .jr .a{flex-direction:column;align-items:flex-start;justify-content:center}'
  +'.pp .jr small{display:block;font-size:6.8pt;font-weight:400;line-height:1.3}'
  /* 単語：100語で1ページ（1行の高さを固定、長い意味は…で切る） */
  +'.pp .jk.fit .jr{height:5.4mm;min-height:0;font-size:8.4pt;grid-template-columns:var(--mk,0) 7mm 27mm minmax(0,1fr)}'
  +'.pp .jk.fit .jr .a{font-size:7.6pt}.pp .jk.fit .jr .a.s1{font-size:6.6pt}.pp .jk.fit .jr .a.s2{font-size:5.6pt;letter-spacing:-.02em}'
  +'.pp .jk.fit .jr .a.s3{font-size:5.6pt;letter-spacing:-.02em;white-space:normal;line-height:2mm;text-overflow:clip}'
  +'.pp .jk.fit .jr>div{padding:.7mm 1mm}'
  +'.pp .jk.fit .jr .q,.pp .jk.fit .jr .a{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:4mm;min-width:0}'
  +'.pp .jk.fit+.jk.fit{break-before:page;page-break-before:always;margin-top:3mm}'
  +'@media print{.pp .jk.fit+.jk.fit{margin-top:0}}'
  /* 英文 */
  +'.pp .bn{break-inside:avoid;page-break-inside:avoid;border:.2mm solid #000;margin-top:-.2mm;font-size:9.4pt}'
  +'.pp .bh{display:flex;align-items:center;gap:2mm;border-bottom:.2mm solid #000;font-size:8pt;padding:0 1.5mm 0 0;min-height:5.5mm}'
  +'.pp .bh .mkc{width:6.5mm;align-self:stretch;border-right:.2mm solid #000;display:flex;align-items:center;justify-content:center;font-size:9pt}'
  +'.pp .bh b{font-size:9pt;padding-left:1.5mm}'
  +'.pp .bh .src{margin-left:auto;font-size:6.8pt}'
  +'.pp .bb.side{display:grid;grid-template-columns:53% 1fr}'
  +'.pp .bb.side .ba{border-left:.2mm solid #000}'
  +'.pp .bb.below .ba{border-top:.2mm dashed #000}'
  +'.pp .bq,.pp .ba{padding:1.4mm 2mm}'
  +'.pp .bq{font-family:"Times New Roman",Georgia,serif;font-size:10.4pt;line-height:1.5}'
  +'.pp .bq p{margin:0 0 1mm}'
  +'.pp .bq .bg{font-family:inherit;font-size:7.6pt;line-height:1.35;margin-top:1mm}'
  +'.pp .ba{font-size:8.2pt;line-height:1.45}'
  +'.pp .ba p{margin:0 0 1mm}'
  +'.pp .ba .lb{color:#000;font-size:6.6pt;border:.2mm solid #000;border-radius:.6mm;padding:0 .8mm;margin-right:1mm;white-space:nowrap}'
  +'.pp .bw{min-height:20mm}'
  +'.pp .brk{break-before:page;page-break-before:always}'
  +'.pp .bn.an{font-size:8.6pt}.pp .bn.an .ba{color:#000}'
  +'@media screen and (max-width:700px){.pp .jk.c2{column-count:1}.pp .bb.side{display:block}.pp .bb.side .ba{border-left:0;border-top:.2mm dashed #000}}';
}
function ttl(o,n){return o&&o.title?'<div class="ttl">'+esc(o.title)+'<span>'+n+(o.unit||'')+'　　月　　日　　　／'+n+'</span></div>':''}
/* 意味の長さ（全角=1、半角=0.55）で字を小さくする */
function wd(s){var n=0; s=String(s||''); for(var i=0;i<s.length;i++) n+=s.charCodeAt(i)<256?0.6:1; return n>25?' s3':n>21?' s2':n>18.5?' s1':''}
function juku(items,o){
  var open='<div class="jk c'+(o.cols==='1'?'1':'2')+(o.mark?' mk':'')+(o.fit?' fit':'')+'">';
  var h=ttl(o,items.length)+open;
  items.forEach(function(e,i){
    if(o.fit&&i&&i%100===0) h+='</div>'+open;
    h+='<div class="jr" data-no="'+e.no+'"><div class="mkc"></div><div class="no">'+(i+1)+'</div><div class="q">'+(o.blank==='q'?'':esc(e.q))+(o.ex&&e.ex?'<small>'+esc(e.ex)+'</small>':'')+'</div><div class="a'+(o.black?'':' rs')+(o.fit?wd(e.a):'')+'">'+(o.blank==='a'?'':esc(e.a))+(o.ex&&e.exj&&o.blank!=='a'?'<small>'+esc(e.exj)+'</small>':'')+'</div></div>';
  });
  return h+'</div>';
}
function ans(e,o,black){
  var h='<p><span class="lb">訳</span>'+nl(e.a)+'</p>';
  if(o.sv!==false&&e.sv) h+='<p><span class="lb">主語と動詞</span>'+nl(e.sv)+'</p>';
  if(o.kai!==false&&e.k) h+='<p><span class="lb">解釈</span>'+nl(e.k)+'</p>';
  return '<div class="ba'+(black?'':' rs')+'">'+h+'</div>';
}
function qbox(e){
  var h='<div class="bq">'+e.q.split('\n').map(function(s){return '<p>'+esc(s)+'</p>'}).join('');
  if(e.g) h+='<div class="bg">'+nl(e.g)+'</div>';
  return h+'</div>';
}
function head(e,i,o){return '<div class="bh">'+(o.mark?'<div class="mkc"></div>':'')+'<b>'+(i+1)+'</b><span class="src">'+esc(e.src||'')+'　No.'+e.no+'</span></div>'}
function bun(items,o){
  var lay=o.lay||'side', h=ttl(o,items.length);
  if(o.blank==='a'&&lay!=='sep') lay='q';
  items.forEach(function(e,i){
    h+='<div class="bn" data-no="'+e.no+'">'+head(e,i,o);
    if(lay==='side'||lay==='below') h+='<div class="bb '+lay+'">'+qbox(e)+ans(e,o)+'</div>';
    else h+='<div class="bb">'+qbox(e)+'<div class="bw"></div></div>';
    h+='</div>';
  });
  if(lay==='sep'){
    h+='<div class="brk"></div>'+(o.title?'<div class="ttl">'+esc(o.title)+'　答え<span></span></div>':'');
    items.forEach(function(e,i){h+='<div class="bn an"><div class="bh"><b>'+(i+1)+'</b><span class="src">'+esc(e.src||'')+'　No.'+e.no+'</span></div>'+ans(e,o,true)+'</div>'});
  }
  return h;
}
function cp(o,x){var r={},k; for(k in o) r[k]=o[k]; for(k in x) r[k]=x[k]; return r}
/* o.test=[並べかえた順の添字] があれば、うしろに「テスト用（シャッフル・答えは空欄）」と「答え合わせ用」をつける */
function whole(kind,items,o){
  o=o||{}; o.fit=(kind==='w'&&o.cols!=='1'&&!o.ex);
  var h=(kind==='b'?bun(items,o):juku(items,o)), t=o.test;
  if(t&&t.length===items.length&&items.length){
    var ti=t.map(function(i){return items[i]}).filter(Boolean), tt=(o.title||'')+'　テスト';
    h+='<div class="brk"></div>';
    if(kind==='b') h+=bun(ti,cp(o,{lay:'sep',blank:'none',title:tt}));
    else h+=juku(ti,cp(o,{blank:o.blank==='q'?'q':'a',title:tt}))+'<div class="brk"></div>'+juku(ti,cp(o,{blank:'none',black:true,mark:false,title:tt+'　答え'}));
  }
  return '<div class="pp">'+h+'</div>';
}
window.SHEET={SHEETS:SHEETS,css:css,esc:esc,html:whole};
})();
