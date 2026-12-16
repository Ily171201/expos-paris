/* ===== Carnet de visites + Wrapped ===== */
(function(){
var SB='https://zskdiyzbevpyeofnfgff.supabase.co/rest/v1/partage',KEY='sb_publishable_6xXTLVoYFlMHJn-w_k2RIg_OVoHhZ9G';
var seen=ls('seen',{}),pj=ls('vu_pushed',{code:'',m:{}}),inited=ls('vu_init',''),P={},deb=null,busy=false,cur='',wi=0,ws=[];
var enc=encodeURIComponent,DEF='Art moderne & contemporain';
function raw(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function sp(){return ls('space',null)}
function iso(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function H(c,x){var h={'apikey':KEY,'x-space-code':c,'Content-Type':'application/json'};if(x)for(var k in x)h[k]=x[k];return h}
function chk(r){if(!r.ok)throw new Error(r.status);return r}
function stars(r){var s='';for(var i=1;i<=5;i++)s+=i<=r?'★':'☆';return s}
function pl(n,a,b){return n+' '+(n>1?b:a)}
function fdate(s){var d=D(s);return d?fd(d,true):''}
function partner(){var s=sp();if(!s)return '';for(var w in P)return w;return ''}
function pname(){var s=sp(),n=partner();if(n)return n;try{var R=ls('sp_R',{me:{}});for(var w in R.me)if(w!==s.me)return w}catch(e){}return ''}
function save(){raw('seen',seen);clearTimeout(deb);deb=setTimeout(sync,700)}

/* ---- synchronisation ---- */
function flush(s){
  if(pj.code!==s.code)pj={code:s.code,m:{}};
  var snap={},rows=[],del=[],m=pj.m;
  Object.keys(seen).forEach(function(id){var j=JSON.stringify(seen[id]);snap[id]=j;if(m[id]!==j)rows.push({code:s.code,kind:'seen',item:id,who:s.me,data:seen[id]})});
  Object.keys(m).forEach(function(id){if(!(id in seen))del.push(id)});
  var p=[];
  if(rows.length)p.push(fetch(SB,{method:'POST',headers:H(s.code,{'Prefer':'resolution=merge-duplicates'}),body:JSON.stringify(rows)}).then(chk));
  del.forEach(function(id){p.push(fetch(SB+'?code=eq.'+enc(s.code)+'&kind=eq.seen&item=eq.'+enc(id)+'&who=eq.'+enc(s.me),{method:'DELETE',headers:H(s.code)}).then(chk))});
  return Promise.all(p).then(function(){pj={code:s.code,m:snap};raw('vu_pushed',pj)});
}
function pull(s){
  return fetch(SB+'?select=item,who,data&kind=eq.seen&code=eq.'+enc(s.code),{headers:H(s.code)}).then(chk).then(function(r){return r.json()}).then(function(rows){
    var n={},ch=false;
    rows.forEach(function(r){
      if(r.who===s.me){if(inited!==s.code&&!seen[r.item]&&r.data){seen[r.item]=r.data;ch=true}}
      else{(n[r.who]=n[r.who]||{})[r.item]=r.data}
    });
    if(inited!==s.code){inited=s.code;raw('vu_init',inited)}
    if(ch)raw('seen',seen);
    var b=JSON.stringify(P);P=n;return ch||b!==JSON.stringify(P);
  });
}
function refresh(){
  if(cur==='car'){drawCar();return}
  if(S.view==='envies'&&$('#sheet').className!=='open')keep(render);
}
function sync(){
  var s=sp();if(!s||busy)return Promise.resolve();busy=true;
  return flush(s).then(function(){return pull(s)}).then(function(ch){busy=false;if(ch)refresh()}).catch(function(){busy=false});
}
setInterval(function(){if(!document.hidden)sync()},30000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)sync()});
window.addEventListener('online',function(){sync()});

/* ---- styles ---- */
var css=document.createElement('style');css.textContent=
'.vu{margin-top:14px;padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:#fff}'+
'.vu.on{border-color:#C9A96A}.vu .vh{display:flex;align-items:baseline;gap:8px;font-size:13px;color:var(--mute)}.vu .vh b{font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;color:var(--ink);font-weight:600}'+
'.vu .vh a{margin-left:auto;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'+
'.vu .st{display:flex;gap:2px;margin:8px 0 6px}.vu .st button{font-size:30px;line-height:1;color:#C9A96A;padding:2px 5px}'+
'.vu textarea{width:100%;min-height:74px;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit;font-size:16px;background:var(--bg);resize:none;outline:0}'+
'.vu input[type=date]{font:inherit;font-size:16px;border:1px solid var(--line);border-radius:10px;padding:4px 8px;background:var(--bg);-webkit-appearance:none;appearance:none;min-height:34px}'+
'.vu .vm{font-size:12px;color:var(--mute);margin-top:6px;min-height:15px}'+
'.vt{color:var(--mute)!important}'+
'.vl{display:flex;justify-content:space-between;margin:12px 22px 0;font-size:13px}.vl a{text-decoration:underline;text-underline-offset:3px;cursor:pointer;color:var(--ink)}.vl a+a{color:var(--wine)}'+
'.vc{padding:12px 0;border-top:1px solid var(--line)}.vc:first-of-type{border-top:0}.vc b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:20px;line-height:1.15;font-weight:600}.vc span{font-size:12.5px;color:var(--mute)}.vc .g{color:#C9A96A;letter-spacing:2px;font-size:14px}.vc p{font-size:14px;line-height:1.4;margin-top:4px;font-style:italic;color:var(--ink)}'+
'.vg{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin:22px 0 4px}'+
'#wrap{position:fixed;inset:0;z-index:70;display:none;background:#1C1A19;color:#fff;-webkit-user-select:none;user-select:none}#wrap.open{display:block}'+
'.wp{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:60px 30px}'+
'.wp>*{animation:wup .7s both}.wp>*:nth-child(2){animation-delay:.15s}.wp>*:nth-child(3){animation-delay:.3s}.wp>*:nth-child(4){animation-delay:.45s}.wp>*:nth-child(5){animation-delay:.6s}'+
'@keyframes wup{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}'+
'.wb{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:14px;right:14px;display:flex;gap:4px;z-index:2}.wb i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.28)}.wb i.on{background:#fff}'+
'.wx{position:absolute;top:calc(env(safe-area-inset-top) + 24px);right:12px;z-index:2;font-size:32px;line-height:1;color:#fff;padding:6px 10px;opacity:.85}'+
'.wk{font-size:11px;letter-spacing:.2em;text-transform:uppercase;opacity:.7}'+
'.wh{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:46px;line-height:1.05;margin:14px 0}'+
'.wn{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:150px;line-height:.95;color:#E4CC96}'+
'.wt{font-size:16px;line-height:1.45;opacity:.9;max-width:320px}'+
'.ws{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:22px;line-height:1.3;margin-top:18px;max-width:320px}'+
'.wm{display:flex;align-items:flex-end;gap:6px;height:150px;margin:26px 0 8px}.wm div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;width:20px;font-size:11px;opacity:.95}.wm i{display:block;width:100%;background:#E4CC96;border-radius:4px 4px 0 0;min-height:3px}.wm span{margin-top:6px;opacity:.7}'+
'.wl{list-style:none;margin-top:16px;font-size:17px;line-height:1.6}.wl li{opacity:.95}.wl b{color:#E4CC96;font-weight:500}'+
'.wg{color:#E4CC96;font-size:34px;letter-spacing:4px;margin:12px 0}'+
'.wbt{margin-top:28px;padding:13px 30px;border:1px solid rgba(255,255,255,.6);border-radius:999px;font-size:15px;color:#fff}';
document.head.appendChild(css);
var wr=document.createElement('div');wr.id='wrap';document.body.appendChild(wr);

/* ---- fiche exposition ---- */
function vuBlock(id){
  var v=seen[id],h='';
  if(!v){h='<div class="vu"><button class="btn" data-act="vseen" data-id="'+esc(id)+'" style="width:100%">Je l’ai vue</button></div>'}
  else{
    h='<div class="vu on"><div class="vh"><b>Vue</b><label>le <input type="date" data-vdate="'+esc(id)+'" value="'+esc(v.d)+'" max="'+iso(TODAY)+'"></label><a data-act="vunsee" data-id="'+esc(id)+'">Retirer</a></div>'+
      '<div class="st" data-st="'+esc(id)+'">'+[1,2,3,4,5].map(function(i){return '<button data-act="vstar" data-id="'+esc(id)+'" data-v="'+i+'" aria-label="'+i+' sur 5">'+(i<=(v.r||0)?'★':'☆')+'</button>'}).join('')+'</div>'+
      '<textarea data-vnote="'+esc(id)+'" maxlength="300" placeholder="Un mot sur cette visite…">'+esc(v.n||'')+'</textarea><div class="vm"></div></div>';
  }
  var pn=pname(),pv=null,s=sp();
  if(s)for(var w in P)if(P[w][id])pv=[w,P[w][id]];
  if(pv)h+='<div class="spn">'+esc(pv[0])+' l’a vue'+(pv[1].r?' · '+stars(pv[1].r):'')+(pv[1].n?'<br><i>« '+esc(pv[1].n)+' »</i>':'')+'</div>';
  return h;
}
var _os=openSheet;
openSheet=function(id){cur='';_os(id);var ac=document.querySelector('#shc .acts');if(ac)ac.insertAdjacentHTML('afterend',vuBlock(id))};
function reopen(id){var y=$('#shc').scrollTop;openSheet(id);$('#shc').scrollTop=y}
var _row=row;
row=function(e){var h=_row(e),v=seen[e.id];if(v)h=h.replace('</div><button class="hb','<div class="pl vt">Vue'+(v.r?' · '+stars(v.r):'')+'</div></div><button class="hb');return h};

/* ---- page Envies ---- */
var _re=renderEnvies;
renderEnvies=function(){
  var h=_re(),n=Object.keys(seen).length;
  return h.replace('<div class="seg','<div class="vl"><a data-act="vcar">Carnet de visites · '+pl(n,'vue','vues')+'</a><a data-act="vwrap">Wrapped '+TODAY.getFullYear()+' ›</a></div><div class="seg');
};
function entries(o){return Object.keys(o).map(function(id){var v=o[id];return {id:id,d:v.d||'',r:v.r||0,n:v.n||'',t:v.t||id,v:v.v||'',h:v.h||DEF,a:v.a||0}}).sort(function(a,b){return a.d<b.d?1:a.d>b.d?-1:0})}
function item(x,own){
  var open=own&&S.by[x.id]?' data-act="open" data-id="'+esc(x.id)+'" style="cursor:pointer"':'';
  return '<div class="vc"'+open+'><b>'+esc(x.t)+'</b><span>'+esc(x.v)+(x.d?' · '+esc(fdate(x.d)):'')+'</span>'+(x.r?'<div class="g">'+stars(x.r)+'</div>':'')+(x.n?'<p>« '+esc(x.n)+' »</p>':'')+'</div>';
}
function mapSec(me){if(!window.ParisMap||!me.length)return '';var pc=ParisMap.counts(me);return '<div class="vg">Ma carte de Paris · '+pc.n+'/20 arrondissements</div><div style="padding:6px 4px 2px">'+ParisMap.svg(pc,{dark:false})+'</div>'+(pc.top?'<p class="m" style="margin:4px 0 14px">Ton arrondissement favori : '+ParisMap.ord(pc.top)+' ('+pc.tv+(pc.tv>1?' expos':' expo')+')</p>':'')}
function drawCar(){
  var me=entries(seen),o='<button class="x" data-act="close" aria-label="Fermer">×</button><div class="sb ab spw"><div class="rv">Carnet de visites</div><h3>Nos expositions vues</h3>';
  o+=mapSec(me);o+='<div class="vg">Mes visites ('+me.length+')</div>'+(me.length?me.map(function(x){return item(x,true)}).join(''):'<p class="m">Ouvre une exposition et touche « Je l’ai vue » pour la noter ici.</p>');
  for(var w in P){var l=entries(P[w]);o+='<div class="vg">Visites de '+esc(w)+' ('+l.length+')</div>'+(l.length?l.map(function(x){return item(x,false)}).join(''):'<p class="m">Rien pour l’instant.</p>')}
  o+='<button class="btn pri" data-act="vwrap" style="width:100%;margin-top:22px">Voir le Wrapped '+TODAY.getFullYear()+'</button></div>';
  $('#shc').innerHTML=o;
}
/* ---- Wrapped ---- */
function top(list,key){var c={};list.forEach(function(x){c[x[key]]=(c[x[key]]||0)+1});var a=Object.keys(c).map(function(k){return [k,c[k]]}).sort(function(a,b){return b[1]-a[1]});return a}
var MS=['J','F','M','A','M','J','J','A','S','O','N','D'];
function build(){
  var yr=String(TODAY.getFullYear()),me=entries(seen).filter(function(x){return x.d.slice(0,4)===yr}),sl=[];
  var BG=['linear-gradient(160deg,#6B1E3A,#2b1220)','linear-gradient(160deg,#1C1A19,#4a2a1f)','linear-gradient(160deg,#2b1220,#6B1E3A)','linear-gradient(160deg,#3a2a14,#1C1A19)','linear-gradient(160deg,#6B1E3A,#1C1A19)'];
  if(!me.length){
    sl.push('<div class="wk">Atrium · '+yr+'</div><div class="wh">Ton année commence</div><div class="wt">Marque les expositions que tu vois avec « Je l’ai vue » : elles composeront ton Wrapped.</div><button class="wbt" data-wc="1">Fermer</button>');
    return sl.map(function(h,i){return {bg:BG[0],h:h}});
  }
  var n=me.length,vn=top(me,'v'),th=top(me,'h'),rated=me.filter(function(x){return x.r>0}).sort(function(a,b){return b.r-a.r||(a.d<b.d?1:-1)}),mo=[0,0,0,0,0,0,0,0,0,0,0,0];
  me.forEach(function(x){mo[+x.d.slice(5,7)-1]++});
  var mx=Math.max.apply(null,mo),mi=mo.indexOf(mx);
  sl.push('<div class="wk">Atrium · '+yr+'</div><div class="wh">Ton année<br>en expositions</div><div class="wt">Touche l’écran pour continuer</div>');
  sl.push('<div class="wk">Cette année</div><div class="wn">'+n+'</div><div class="wh" style="font-size:32px">'+(n>1?'expositions vues':'exposition vue')+'</div><div class="wt">dans '+pl(vn.length,'lieu','lieux')+' de Paris</div>');
  sl.push('<div class="wk">Ton lieu préféré</div><div class="wh">'+esc(vn[0][0])+'</div><div class="wt">'+pl(vn[0][1],'visite','visites')+' cette année</div>');
  sl.push('<div class="wk">Ton regard</div><div class="wh">'+esc(th[0][0])+'</div><ul class="wl">'+th.slice(0,3).map(function(t){return '<li><b>'+t[1]+'</b> · '+esc(t[0])+'</li>'}).join('')+'</ul>');
  sl.push('<div class="wk">Mois par mois</div><div class="wm">'+mo.map(function(c,i){return '<div>'+(c?'<span style="opacity:1;margin:0 0 4px">'+c+'</span>':'')+'<i style="height:'+(c?Math.max(8,Math.round(c/mx*100)):3)+'%"></i><span>'+MS[i]+'</span></div>'}).join('')+'</div><div class="wt">Ton mois d’expositions : <b>'+MO[mi]+'</b></div>');
  if(rated.length){var b=rated[0];sl.push('<div class="wk">Ton coup de cœur</div><div class="wg">'+stars(b.r)+'</div><div class="wh" style="font-size:38px">'+esc(b.t)+'</div><div class="wt">'+esc(b.v)+'</div>'+(b.n?'<div class="ws">« '+esc(b.n)+' »</div>':''))}
  var pn=pname(),H2={};for(var w in P)H2=P[w];
  var both=me.filter(function(x){return H2[x.id]}),hn=Object.keys(H2).length;
  if(pn&&hn){
    if(both.length)sl.push('<div class="wk">À deux</div><div class="wn">'+both.length+'</div><div class="wh" style="font-size:30px">'+(both.length>1?'expositions vues ensemble':'exposition vue ensemble')+'</div><ul class="wl">'+both.slice(0,3).map(function(x){return '<li>'+esc(x.t)+'</li>'}).join('')+'</ul>');
    else sl.push('<div class="wk">Côté '+esc(pn)+'</div><div class="wn">'+hn+'</div><div class="wh" style="font-size:30px">'+(hn>1?'expositions vues':'exposition vue')+'</div><div class="wt">Pas encore de visite en commun cette année : ça se prépare.</div>');
  }
  sl.push('<div class="wk">Merci pour cette année</div><div class="wh">À la prochaine<br>exposition</div><div class="wt">Ton Wrapped continue de se remplir jusqu’au 31 décembre.</div><button class="wbt" data-wc="1">Fermer</button>');
  return sl.map(function(h,i){return {bg:BG[i%BG.length],h:h}});
}
function slide(){
  var s=ws[wi],bar='<div class="wb">'+ws.map(function(_,i){return '<i class="'+(i<=wi?'on':'')+'"></i>'}).join('')+'</div>';
  wr.innerHTML=bar+'<button class="wx" data-wc="1" aria-label="Fermer">×</button><div class="wp" style="background:'+s.bg+'">'+s.h+'</div>';
}
function openWrap(){ws=build();wi=0;slide();wr.className='open';document.body.style.overflow='hidden'}
function closeWrap(){wr.className='';wr.innerHTML='';document.body.style.overflow=$('#sheet').className==='open'?'hidden':''}
wr.addEventListener('click',function(ev){
  if(ev.target.closest('[data-wc]')){closeWrap();return}
  var x=ev.clientX/window.innerWidth;
  if(x<.33){if(wi>0){wi--;slide()}}else{if(wi<ws.length-1){wi++;slide()}else closeWrap()}
});

/* ---- événements ---- */
document.addEventListener('click',function(ev){
  var t=ev.target.closest('[data-act]');if(!t)return;var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  if(a.charAt(0)!=='v'||a==='vsel')return;
  if(a==='vseen'){var e=S.by[id];if(!e)return;seen[id]={d:iso(TODAY),r:0,n:'',t:T(e),v:e.venue||'',h:(typeof THM!=='undefined'&&THM[id])||DEF,a:(window.ParisMap?ParisMap.arr(e):0)};save();reopen(id);keep(render);return}
  if(a==='vunsee'){if(confirm('Retirer cette exposition de ton carnet ?')){delete seen[id];save();reopen(id);keep(render)}return}
  if(a==='vstar'){var v=seen[id];if(!v)return;var r=+t.getAttribute('data-v');v.r=(v.r===r?0:r);save();var bs=document.querySelectorAll('#shc [data-st="'+id+'"] button');[].forEach.call(bs,function(b,i){b.textContent=i<v.r?'★':'☆'});return}
  if(a==='vcar'){cur='car';drawCar();$('#sheet').className='open';document.body.style.overflow='hidden';$('#shc').scrollTop=0;return}
  if(a==='vwrap'){closeSheet();cur='';if(!(window.openWrapped&&window.openWrapped()))openWrap();return}
});
var nt=null;
document.addEventListener('input',function(ev){
  var t=ev.target;if(!t.hasAttribute||!t.hasAttribute('data-vnote'))return;
  var id=t.getAttribute('data-vnote'),val=t.value;clearTimeout(nt);
  nt=setTimeout(function(){if(seen[id]){seen[id].n=val.slice(0,300);save();var m=document.querySelector('#shc .vm');if(m)m.textContent='Enregistré'}},500);
});
document.addEventListener('change',function(ev){
  var t=ev.target;if(!t.hasAttribute||!t.hasAttribute('data-vdate'))return;
  var id=t.getAttribute('data-vdate');if(seen[id]&&t.value){seen[id].d=t.value;save()}
});
var _cs=closeSheet;closeSheet=function(){cur='';_cs()};
sync();
window.VU={esc:esc,pl:pl,MO:MO,stars:stars,entries:entries,seen:function(){return seen},P:function(){return P}};
})();
