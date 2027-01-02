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
  +'.pp .jr{display:grid;grid-template-columns:var(--mk,0) 8mm 39mm 19mm minmax(0,1fr);break-inside:avoid;page-break-inside:avoid;border:.2mm solid #000;margin-top:-.2mm;font-size:8.4pt;min-height:7mm}'
  +'.pp .jr>div{padding:.7mm 1.3mm;border-left:.2mm solid #000;overflow-wrap:anywhere;display:flex;align-items:center}'
  +'.pp .jr>div:first-child{border-left:0}'
  +'.pp .nk:not(.mk) .jr>.mkc{padding:0;border:0;overflow:hidden}'
  +'.pp .nk:not(.mk) .jr>.no{border-left:0}'
  +'.pp .jr .mkc{padding:0;justify-content:center;font-size:10pt}'
  +'.pp .jr .no{justify-content:flex-end;font-size:7.4pt}'
  +'.pp .jr .q{font-weight:700;font-size:9.6pt;flex-direction:column;align-items:flex-start;justify-content:center;line-height:1.25}'
  +'.pp .jr .q small{display:block;font-size:6pt;font-weight:400;line-height:1.3}'
  +'.pp .jr .yb{padding:.3mm .6mm;align-items:flex-end;justify-content:flex-end;font-size:6pt;color:#000}'
  +'.pp .jr .yb.yr{flex-direction:column;align-items:flex-start;justify-content:center;font-size:6.2pt;line-height:1.2;padding:.4mm .8mm;color:'+c+'}'
  +'.pp .jr .yb.yr b{font-size:8.6pt;font-weight:700}'
  +'.pp .jr .yb.yr span{display:block}'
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
var YB='<div class="yb">年・年号</div>';
/* 年号（元号）。[始まりの年, 名前, 終わりの年（省くと次の始まりの年）]。改元の年は前後の両方を出す。
   年の終わりに改元したもの（天延・長和など）は、ふつうの年表と同じく前の年を始まりにしている */
function eras(s){var a=[]; s.split(' ').forEach(function(p){var m=p.split(','); a.push([+m[0],m[1],m[2]?+m[2]:0])}); a.forEach(function(e,i){if(!e[2]) e[2]=a[i+1]?a[i+1][0]:9999}); return a}
var EM=eras('645,大化 650,白雉,654 686,朱鳥,686 701,大宝 704,慶雲 708,和銅 715,霊亀 717,養老 724,神亀 729,天平 749,天平感宝,749 749,天平勝宝 757,天平宝字 765,天平神護 767,神護景雲 770,宝亀 781,天応 782,延暦 806,大同 810,弘仁 824,天長 834,承和 848,嘉祥 851,仁寿 854,斉衡 857,天安 859,貞観 877,元慶 885,仁和 889,寛平 898,昌泰 901,延喜 923,延長 931,承平 938,天慶 947,天暦 957,天徳 961,応和 964,康保 968,安和 970,天禄 973,天延 976,貞元 978,天元 983,永観 985,寛和 987,永延 989,永祚 990,正暦 995,長徳 999,長保 1004,寛弘 1012,長和 1017,寛仁 1021,治安 1024,万寿 1028,長元 1037,長暦 1040,長久 1044,寛徳 1046,永承 1053,天喜 1058,康平 1065,治暦 1069,延久 1074,承保 1077,承暦 1081,永保 1084,応徳 1087,寛治 1094,嘉保 1096,永長 1097,承徳 1099,康和 1104,長治 1106,嘉承 1108,天仁 1110,天永 1113,永久 1118,元永 1120,保安 1124,天治 1126,大治 1131,天承 1132,長承 1135,保延 1141,永治 1142,康治 1144,天養 1145,久安 1151,仁平 1154,久寿 1156,保元 1159,平治 1160,永暦 1161,応保 1163,長寛 1165,永万 1166,仁安 1169,嘉応 1171,承安 1175,安元 1177,治承 1181,養和 1182,寿永 1184,元暦 1185,文治 1190,建久 1199,正治 1201,建仁 1204,元久 1206,建永 1207,承元 1211,建暦 1213,建保 1219,承久 1222,貞応 1224,元仁 1225,嘉禄 1227,安貞 1229,寛喜 1232,貞永 1233,天福 1234,文暦 1235,嘉禎 1238,暦仁 1239,延応 1240,仁治 1243,寛元 1247,宝治 1249,建長 1256,康元 1257,正嘉 1259,正元 1260,文応 1261,弘長 1264,文永 1275,建治 1278,弘安 1288,正応 1293,永仁 1299,正安 1302,乾元 1303,嘉元 1306,徳治 1308,延慶 1311,応長 1312,正和 1317,文保 1319,元応 1321,元亨 1324,正中 1326,嘉暦,1329 1390,明徳,1394 1394,応永 1428,正長 1429,永享 1441,嘉吉 1444,文安 1449,宝徳 1452,享徳 1455,康正 1457,長禄 1460,寛正 1466,文正 1467,応仁 1469,文明 1487,長享 1489,延徳 1492,明応 1501,文亀 1504,永正 1521,大永 1528,享禄 1532,天文 1555,弘治 1558,永禄 1570,元亀 1573,天正 1592,文禄 1596,慶長 1615,元和 1624,寛永 1644,正保 1648,慶安 1652,承応 1655,明暦 1658,万治 1661,寛文 1673,延宝 1681,天和 1684,貞享 1688,元禄 1704,宝永 1711,正徳 1716,享保 1736,元文 1741,寛保 1744,延享 1748,寛延 1751,宝暦 1764,明和 1772,安永 1781,天明 1789,寛政 1801,享和 1804,文化 1818,文政 1830,天保 1844,弘化 1848,嘉永 1854,安政 1860,万延 1861,文久 1864,元治 1865,慶応 1868,明治 1912,大正 1926,昭和 1989,平成 2019,令和');
/* 南北朝（1329〜1393年はこちらを使う） */
var EN=eras('1326,嘉暦,1329 1329,元徳,1332 1332,正慶,1333 1334,建武,1338 1338,暦応 1342,康永 1345,貞和 1350,観応 1352,文和 1356,延文 1361,康安 1362,貞治 1368,応安 1375,永和 1379,康暦 1381,永徳 1384,至徳 1387,嘉慶 1389,康応 1390,明徳,1394');
var ES=eras('1326,嘉暦,1329 1329,元徳,1331 1331,元弘,1334 1334,建武,1336 1336,延元 1340,興国 1346,正平 1370,建徳 1372,文中 1375,天授 1381,弘和 1384,元中,1392');
function eraIn(L,y){var r=[]; L.forEach(function(e){if(e[0]<=y&&y<=e[2]){var n=y-e[0]+1; r.push(e[1]+(n===1?'元':n))}}); return r.join('／')}
function nengo(y){
  if(typeof y!=='number'||y<645||y>2100) return [];
  if(y>=1329&&y<=1393){var n=eraIn(EN,y), s=eraIn(ES,y); if(n===s||!s) return n?[n]:[]; if(!n) return ['南 '+s]; return ['北 '+n,'南 '+s]}
  var m=eraIn(EM,y); return m?[m]:[];
}
function yearOf(e){if(typeof e.y==='number') return e.y; var m=/^(\d{3,4})年$/.exec(e.yl||''); return m?+m[1]:null}
function ng(e){var y=yearOf(e); return y==null?[]:nengo(y)}
/* 赤シート用：年の欄に、赤シートで消える色で西暦と年号 */
function ybRed(e){
  var y=yearOf(e), n=ng(e), w=y!=null?String(y):(e.yl||'');
  if(!w&&!n.length) return YB;
  return '<div class="yb yr rs"><b>'+esc(w)+'</b>'+n.map(function(s){return '<span>'+esc(s)+'</span>'}).join('')+'</div>';
}
function term(e){return '<div class="q">'+esc(e.t)+(e.r?'<small>'+esc(e.r)+'</small>':'')+'</div>'}
function expl(e,red,era){var n=era?ng(e):[], y=e.yl||(yearOf(e)!=null?yearOf(e)+'年':''); return '<div class="a'+(red?' rs':'')+'">'+(y?'<b>'+esc(y)+(n.length?'（'+esc(n.join('・'))+'）':'')+'</b>':'')+esc(e.x)+'</div>'}
function side(items,o){
  var h=ttl(o,items.length)+'<div class="nk'+(o.mark?' mk':'')+'">';
  items.forEach(function(e,i){h+='<div class="jr" data-no="'+esc(e.k)+'"><div class="mkc"></div><div class="no">'+(i+1)+'</div>'+term(e)+ybRed(e)+expl(e,true)+'</div>'});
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
  items.forEach(function(e,i){h+='<div class="jr"><div class="no">'+(i+1)+'</div>'+term(e)+expl(e,false,true)+'</div>'});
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
