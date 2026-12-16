/* ===== Wrapped Atrium (style story) ===== */
(function(){
var GOLD='#E4CC96',TXT=[],cur=0,SL=[],el=null,shareBlob=null,live=false;
var css=document.createElement('style');
css.textContent=
'#wr2{position:fixed;inset:0;z-index:80;display:none;color:#fff;overflow:hidden;background:#1C1A19;-webkit-user-select:none;user-select:none;touch-action:manipulation}#wr2.open{display:block}'+
'.w2s{position:absolute;inset:0;overflow:hidden}'+
'.w2g{position:absolute;inset:0;transition:opacity .5s}'+
'.w2p{position:absolute;inset:-40px;background-size:cover;background-position:center;filter:blur(30px) brightness(.5) saturate(1.2);transform:scale(1.15)}'+
'.w2v{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28),rgba(0,0,0,0) 30%,rgba(0,0,0,.45))}'+
'.w2c{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:84px 28px 60px}'+
'.w2c>*{opacity:0;animation:w2u .8s cubic-bezier(.2,.8,.2,1) forwards}.w2c>*:nth-child(2){animation-delay:.18s}.w2c>*:nth-child(3){animation-delay:.36s}.w2c>*:nth-child(4){animation-delay:.58s}.w2c>*:nth-child(5){animation-delay:.8s}.w2c>*:nth-child(6){animation-delay:1s}'+
'@keyframes w2u{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}'+
'@keyframes w2z{from{transform:scale(1.18)}to{transform:scale(1)}}'+
'.w2p{animation:w2z 7s ease-out forwards}'+
'.w2b{position:absolute;top:calc(env(safe-area-inset-top) + 12px);left:12px;right:12px;display:flex;gap:4px;z-index:3}.w2b i{flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.28);overflow:hidden;display:block}.w2b u{display:block;height:100%;width:0;background:#fff}.w2b i.d u{width:100%}.w2b i.n u{animation:w2f var(--d) linear forwards}#wr2.hold .w2b i.n u{animation-play-state:paused}@keyframes w2f{to{width:100%}}'+
'.w2x{position:absolute;top:calc(env(safe-area-inset-top) + 22px);right:10px;z-index:4;font-size:34px;line-height:1;color:#fff;padding:6px 12px;opacity:.9;background:none;border:0}'+
'.w2k{font:500 11px/1 Jost,sans-serif;letter-spacing:.24em;text-transform:uppercase;opacity:.75}'+
'.w2h{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:46px;line-height:1.04;margin:16px 0}'+
'.w2n{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;font-size:168px;line-height:.9;color:'+GOLD+';letter-spacing:-2px}'+
'.w2t{font:400 16px/1.5 Jost,sans-serif;opacity:.92;max-width:310px}'+
'.w2q{font-family:"Cormorant Garamond",Georgia,serif;font-style:italic;font-size:23px;line-height:1.3;margin-top:16px;max-width:320px}'+
'.w2m{display:flex;align-items:flex-end;gap:6px;height:170px;margin:26px 0 10px}.w2m div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;width:20px;font:400 11px Jost,sans-serif}.w2m i{display:block;width:100%;border-radius:4px 4px 0 0;background:'+GOLD+';min-height:3px;transform-origin:bottom;animation:w2g2 1s cubic-bezier(.2,.8,.2,1) both;animation-delay:.5s}.w2m span{margin-top:6px;opacity:.7}@keyframes w2g2{from{transform:scaleY(0)}to{transform:none}}'+
'.w2l{list-style:none;margin:20px 0 0;padding:0;width:100%;max-width:330px;text-align:left}.w2l li{display:flex;align-items:center;gap:14px;margin:0 0 14px;opacity:0;animation:w2u .7s cubic-bezier(.2,.8,.2,1) forwards}.w2l li:nth-child(1){animation-delay:.5s}.w2l li:nth-child(2){animation-delay:.75s}.w2l li:nth-child(3){animation-delay:1s}'+
'.w2l em{font:600 40px "Cormorant Garamond",Georgia,serif;color:'+GOLD+';width:28px;font-style:normal}.w2l img,.w2l .ph{width:58px;height:74px;object-fit:cover;border-radius:6px;background:rgba(255,255,255,.14);flex:none}.w2l b{display:block;font:600 19px/1.15 "Cormorant Garamond",Georgia,serif}.w2l span{font:400 12.5px Jost,sans-serif;opacity:.75}'+
'.w2r{width:100%;max-width:310px;margin:22px 0 0;text-align:left}.w2r div{margin:0 0 15px;font:400 14px Jost,sans-serif}.w2r b{font-weight:500}.w2r i{display:block;height:8px;border-radius:4px;background:'+GOLD+';margin-top:6px;transform-origin:left;animation:w2h2 1s cubic-bezier(.2,.8,.2,1) both;animation-delay:.6s}@keyframes w2h2{from{transform:scaleX(0)}to{transform:none}}'+
'.w2card{width:210px;height:270px;border-radius:12px;object-fit:cover;box-shadow:0 24px 60px rgba(0,0,0,.5);margin:0 0 22px;background:rgba(255,255,255,.12)}'+
'.w2st{font-size:30px;letter-spacing:4px;color:'+GOLD+';margin:6px 0}'+
'.w2btn{margin-top:22px;padding:14px 30px;border:1px solid rgba(255,255,255,.7);border-radius:999px;font:500 15px Jost,sans-serif;color:#fff;background:rgba(255,255,255,.08)}.w2btn.f{background:'+GOLD+';color:#1C1A19;border-color:'+GOLD+'}'+
'.w2map{width:100%;max-width:370px;margin:16px 0 8px}.w2map .pc{opacity:0;animation:w2f2 .7s ease forwards}@keyframes w2f2{to{opacity:1}}';
document.head.appendChild(css);
el=document.createElement('div');el.id='wr2';document.body.appendChild(el);

function V(){return window.VU}
function E(s){return V().esc(String(s==null?'':s))}
function hrs(n){return Math.max(1,Math.round(n*1.5))}
function topOf(list,key){var c={};list.forEach(function(x){c[x[key]]=(c[x[key]]||0)+1});return Object.keys(c).map(function(k){return[k,c[k]]}).sort(function(a,b){return b[1]-a[1]})}
function imgOf(x){var it=S.by&&S.by[x.id];return it&&it.image||''}
function pers(h){
  h=h||'';
  if(/photo/i.test(h))return['Le Regard Photographe','Tu cherches la lumière dans chaque cadre.'];
  if(/mode|design|textile/i.test(h))return['L’Âme Couture','Tu lis l’art dans les matières et les gestes.'];
  if(/histoire|civilis|antiq|arch/i.test(h))return['Le Voyageur du Temps','Tu aimes que chaque salle ouvre une autre époque.'];
  if(/contemp|moderne/i.test(h))return['L’Œil Contemporain','Tu es toujours là où l’art se fait maintenant.'];
  return['Le Flâneur des Musées','Tu laisses Paris te surprendre, salle après salle.'];
}
var BG=['linear-gradient(165deg,#6B1E3A,#1C1A19 85%)','linear-gradient(165deg,#1C1A19,#5b3322 90%)','linear-gradient(165deg,#3a2a14,#6B1E3A 90%)','linear-gradient(165deg,#10243a,#6B1E3A 95%)','linear-gradient(165deg,#2b1220,#8a5a2b 100%)','linear-gradient(165deg,#6B1E3A,#2a1a3a 95%)'];

function build(){
  var yr=String(TODAY.getFullYear()),me=V().entries(V().seen()).filter(function(x){return x.d.slice(0,4)===yr}),sl=[],n=me.length;
  if(!n){
    sl.push({bg:BG[0],h:'<div class="w2k">Atrium · '+yr+'</div><div class="w2h">Ton année<br>commence</div><div class="w2t">Marque les expositions que tu vois avec « Je l’ai vue » : elles composeront ton Wrapped, avec tes lieux, tes thèmes et ton coup de cœur.</div><button class="w2btn" data-w2="x">Fermer</button>',last:true});
    return sl;
  }
  var vn=topOf(me,'v'),th=topOf(me,'h'),rated=me.filter(function(x){return x.r>0}).sort(function(a,b){return b.r-a.r||(a.d<b.d?1:-1)}),mo=[0,0,0,0,0,0,0,0,0,0,0,0];
  me.forEach(function(x){mo[+x.d.slice(5,7)-1]++});
  var mx=Math.max.apply(null,mo),mi=mo.indexOf(mx),P=V().P(),pn='',H2={};for(var w in P){pn=w;H2=P[w]}
  var top3=(rated.length?rated:me).slice(0,3),best=rated[0]||me[0],tv=vn[0][0];
  var venImg='';me.some(function(x){if(x.v===tv&&imgOf(x)){venImg=imgOf(x);return true}});
  var pr=pers(th[0][0]);
  sl.push({bg:BG[0],ph:imgOf(best),h:'<div class="w2k">Atrium · '+yr+'</div><div class="w2h" style="font-size:54px">Ton année<br>en expositions</div><div class="w2t">Touche l’écran pour avancer</div>'});
  sl.push({bg:BG[1],h:'<div class="w2k">Cette année</div><div class="w2n" data-count="'+n+'">0</div><div class="w2h" style="font-size:34px">'+(n>1?'expositions vues':'exposition vue')+'</div><div class="w2t">dans '+V().pl(vn.length,'lieu','lieux')+' de Paris</div>'});
  sl.push({bg:BG[2],h:'<div class="w2k">Temps passé</div><div class="w2n" data-count="'+hrs(n)+'" style="font-size:150px">0</div><div class="w2h" style="font-size:34px">heures environ</div><div class="w2t">à regarder, à ralentir, à te laisser surprendre.<br><span style="opacity:.6;font-size:12px">Estimation : 1 h 30 par visite</span></div>'});
  sl.push({bg:BG[3],ph:venImg,h:'<div class="w2k">Ton lieu préféré</div><div class="w2h" style="font-size:42px">'+E(tv)+'</div><div class="w2t">'+V().pl(vn[0][1],'visite','visites')+' cette année'+(vn[1]?'<br>puis '+E(vn[1][0]):'')+'</div>'});
  sl.push({bg:BG[4],h:'<div class="w2k">Ton regard</div><div class="w2h" style="font-size:36px">Ce que tu aimes voir</div><div class="w2r">'+th.slice(0,3).map(function(t){return '<div><b>'+E(t[0])+'</b> · '+t[1]+'<i style="width:'+Math.round(t[1]/th[0][1]*100)+'%"></i></div>'}).join('')+'</div>'});
  sl.push({bg:BG[5],h:'<div class="w2k">Mois par mois</div><div class="w2m">'+mo.map(function(c,i){return '<div>'+(c?'<span style="opacity:1;margin:0 0 4px">'+c+'</span>':'')+'<i style="height:'+(c?Math.max(10,Math.round(c/mx*100)):2)+'%"></i><span>'+'JFMAMJJASOND'.charAt(i)+'</span></div>'}).join('')+'</div><div class="w2t">Ton mois d’expositions : <b>'+V().MO[mi]+'</b></div>'});
  sl.push({bg:BG[0],h:'<div class="w2k">Ton top '+top3.length+'</div><ul class="w2l">'+top3.map(function(x,i){var im=imgOf(x);return '<li><em>'+(i+1)+'</em>'+(im?'<img src="'+E(im)+'" alt="">':'<div class="ph"></div>')+'<div><b>'+E(x.t)+'</b><span>'+E(x.v)+(x.r?' · '+V().stars(x.r):'')+'</span></div></li>'}).join('')+'</ul>'});
  if(rated.length)sl.push({bg:BG[1],ph:imgOf(best),h:'<div class="w2k">Ton coup de cœur</div>'+(imgOf(best)?'<img class="w2card" src="'+E(imgOf(best))+'" alt="">':'')+'<div class="w2st">'+V().stars(best.r)+'</div><div class="w2h" style="font-size:32px;margin:6px 0">'+E(best.t)+'</div><div class="w2t">'+E(best.v)+'</div>'+(best.n?'<div class="w2q">« '+E(best.n)+' »</div>':'')});
  var pcn=window.ParisMap&&ParisMap.counts(me);if(pcn&&pcn.n>0)sl.push({bg:BG[4],h:'<div class="w2k">Ta carte de Paris</div><div class="w2n" data-count="'+pcn.n+'" style="font-size:110px">0</div><div class="w2h" style="font-size:28px;margin:24px 0 0">arrondissement'+(pcn.n>1?'s':'')+' sur 20</div><div class="w2map">'+ParisMap.svg(pcn,{dark:true,anim:true})+'</div>'+(pcn.top?'<div class="w2t">Ton quartier : Paris '+ParisMap.ord(pcn.top)+' ('+pcn.tv+(pcn.tv>1?' expos':' expo')+')</div>':'')});
  sl.push({bg:BG[3],h:'<div class="w2k">Tu es</div><div class="w2h" style="font-size:50px;margin:18px 0">'+pr[0]+'</div><div class="w2t">'+pr[1]+'</div>'});
  if(pn&&Object.keys(H2).length){
    var both=me.filter(function(x){return H2[x.id]});
    sl.push({bg:BG[2],h:both.length?'<div class="w2k">À deux</div><div class="w2n" data-count="'+both.length+'">0</div><div class="w2h" style="font-size:30px">'+(both.length>1?'expositions vues ensemble':'exposition vue ensemble')+'</div><div class="w2t">'+both.slice(0,3).map(function(x){return E(x.t)}).join('<br>')+'</div>':'<div class="w2k">Côté '+E(pn)+'</div><div class="w2n" data-count="'+Object.keys(H2).length+'">0</div><div class="w2h" style="font-size:30px">'+(Object.keys(H2).length>1?'expositions vues':'exposition vue')+'</div><div class="w2t">Pas encore de visite en commun cette année : ça se prépare.</div>'});
  }
  sl.push({bg:BG[0],ph:imgOf(best),last:true,share:true,sum:{n:n,hrs:hrs(n),nv:vn.length,v:tv,p:pr[0],img:imgOf(best),yr:yr,bt:best.t,bv:best.v,br:best.r,top:top3.map(function(x){return{t:x.t,v:x.v}})},h:'<div class="w2k">Atrium · '+yr+'</div><div class="w2h" style="font-size:40px">Merci pour<br>cette année</div><div class="w2t">'+V().pl(n,'exposition','expositions')+' · '+V().pl(vn.length,'lieu','lieux')+' · environ '+hrs(n)+' h<br>'+E(pr[0])+'</div><button class="w2btn f" data-w2="s">Enregistrer ma carte</button><button class="w2btn" data-w2="x">Fermer</button>'});
  return sl;
}

function paint(){
  var s=SL[cur],bars='';
  for(var i=0;i<SL.length;i++)bars+='<i class="'+(i<cur?'d':(i===cur&&!s.last?'n':(i===cur?'d':'')))+'" style="--d:'+(SL[i].dur||6500)+'ms"><u></u></i>';
  el.innerHTML='<div class="w2s"><div class="w2g" style="background:'+s.bg+'"></div>'+(s.ph?'<div class="w2p" style="background-image:url(&quot;'+String(s.ph).replace(/["()\s]/g,encodeURIComponent)+'&quot;)"></div>':'')+'<div class="w2v"></div><div class="w2c">'+s.h+'</div></div><div class="w2b">'+bars+'</div><button class="w2x" data-w2="x" aria-label="Fermer">×</button>';
  var u=el.querySelector('.w2b i.n u');if(u)u.addEventListener('animationend',function(){go(1)});
  el.querySelectorAll('[data-count]').forEach(function(c){var t=+c.getAttribute('data-count'),t0=Date.now();(function f(){var p=Math.min(1,(Date.now()-t0)/1100),e=1-Math.pow(1-p,3);c.textContent=Math.round(t*e);if(p<1)requestAnimationFrame(f)})()});
  if(s.share)prep(s.sum);
  try{if(navigator.vibrate)navigator.vibrate(6)}catch(e){}
}
function go(d){var k=cur+d;if(k<0)k=0;if(k>=SL.length)return;cur=k;paint()}
function close(){el.className='';el.innerHTML='';live=false;document.body.style.overflow=''}

/* ---- carte à partager ---- */
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function prep(s){
  shareBlob=null;
  var QM=String.fromCharCode(63);
  var load=function(u){return new Promise(function(res){if(!u){res(null);return}var im=new Image(),d=false,fin=function(v){if(!d){d=true;res(v)}};im.crossOrigin='anonymous';im.onload=function(){fin(im)};im.onerror=function(){fin(null)};setTimeout(function(){fin(null)},6000);im.src='https://images.weserv.nl/'+QM+'url='+encodeURIComponent(String(u).replace(/^https?:\/\//,''))+'&w=1000&output=jpg'})};
  var fitT=function(c,txt,font,w){var z=parseInt(font,10),f;do{f=font.replace(/\d+px/,z+'px');c.font=f;z-=2}while(c.measureText(txt).width>w&&z>20);return txt};
  var cut=function(c,txt,w){if(c.measureText(txt).width<=w)return txt;while(txt.length>3&&c.measureText(txt+'…').width>w)txt=txt.slice(0,-1);return txt+'…'};
  Promise.all([load(s.img),(document.fonts&&document.fonts.ready)||Promise.resolve()]).then(function(r){
    var img=r[0],cv=document.createElement('canvas');cv.width=1080;cv.height=1920;var c=cv.getContext('2d');
    c.fillStyle='#1C1A19';c.fillRect(0,0,1080,1920);
    if(img){var sm=document.createElement('canvas');sm.width=27;sm.height=48;var sc=sm.getContext('2d');var q=Math.max(27/img.width,48/img.height);sc.drawImage(img,(27-img.width*q)/2,(48-img.height*q)/2,img.width*q,img.height*q);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(sm,0,0,1080,1920)}
    var g=c.createLinearGradient(0,0,0,1920);g.addColorStop(0,img?'rgba(107,30,58,.78)':'#6B1E3A');g.addColorStop(.55,img?'rgba(28,26,25,.72)':'#2a1620');g.addColorStop(1,img?'rgba(28,26,25,.95)':'#1C1A19');c.fillStyle=g;c.fillRect(0,0,1080,1920);
    c.textAlign='center';c.fillStyle='rgba(255,255,255,.8)';c.font='500 32px Jost,sans-serif';c.fillText('A T R I U M    ·    '+s.yr,540,130);
    c.strokeStyle='rgba(228,204,150,.55)';c.lineWidth=2;c.beginPath();c.moveTo(440,170);c.lineTo(640,170);c.stroke();
    c.fillStyle='#E4CC96';c.font='600 300px "Cormorant Garamond",Georgia,serif';c.fillText(String(s.n),540,470);
    c.fillStyle='#fff';c.font='600 64px "Cormorant Garamond",Georgia,serif';c.fillText(s.n>1?'expositions vues':'exposition vue',540,560);
    c.fillStyle='rgba(255,255,255,.82)';c.font='400 36px Jost,sans-serif';c.fillText('environ '+s.hrs+' h · '+s.nv+(s.nv>1?' lieux':' lieu'),540,625);
    c.fillText('',540,0);
    var top=s.top||[];
    if(img){
      var pw=500,ph=640,px=290,py=700;
      c.save();c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=60;c.shadowOffsetY=24;c.fillStyle='#000';rr(c,px,py,pw,ph,22);c.fill();c.restore();
      c.save();rr(c,px,py,pw,ph,22);c.clip();var k=Math.max(pw/img.width,ph/img.height);c.drawImage(img,px+(pw-img.width*k)/2,py+(ph-img.height*k)/2,img.width*k,img.height*k);c.restore();
      c.fillStyle='#E4CC96';c.font='500 26px Jost,sans-serif';c.fillText('M O N   C O U P   D E   C Œ U R',540,py+ph+62);
      c.fillStyle='#fff';c.font='600 54px "Cormorant Garamond",Georgia,serif';var tt=cut(c,s.bt||'',900);c.fillText(tt,540,py+ph+128);
      c.fillStyle='rgba(255,255,255,.75)';c.font='400 32px Jost,sans-serif';c.fillText(cut(c,s.bv||'',900),540,py+ph+180);
      if(s.br){c.fillStyle='#E4CC96';c.font='400 44px Jost,sans-serif';c.fillText('★★★★★'.slice(0,s.br)+'☆☆☆☆☆'.slice(0,5-s.br),540,py+ph+244)}
      var by=py+ph+330;
    }else{
      c.fillStyle='#E4CC96';c.font='500 26px Jost,sans-serif';c.fillText('M O N   T O P',540,760);
      c.textAlign='left';top.slice(0,3).forEach(function(x,i){var y=860+i*190;c.fillStyle='#E4CC96';c.font='600 110px "Cormorant Garamond",Georgia,serif';c.fillText(String(i+1),130,y+40);c.fillStyle='#fff';c.font='600 50px "Cormorant Garamond",Georgia,serif';c.fillText(cut(c,x.t||'',740),260,y);c.fillStyle='rgba(255,255,255,.72)';c.font='400 30px Jost,sans-serif';c.fillText(cut(c,x.v||'',740),260,y+50)});c.textAlign='center';
      var by=1520;
    }
    c.fillStyle='#E4CC96';c.font='italic 600 78px "Cormorant Garamond",Georgia,serif';c.fillText(s.p,540,Math.max(by,1600));
    c.fillStyle='rgba(255,255,255,.55)';c.font='400 28px Jost,sans-serif';c.fillText('Mon année au musée',540,1850);
    try{cv.toBlob(function(b){shareBlob=b},'image/png')}catch(e){shareBlob=null}
  });
}
function save(btn){
  if(!shareBlob){btn.textContent='Un instant…';setTimeout(function(){btn.textContent='Enregistrer ma carte'},1200);return}
  var f=null;try{f=new File([shareBlob],'atrium-wrapped.png',{type:'image/png'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});return}
  var a=document.createElement('a');a.href=URL.createObjectURL(shareBlob);a.download='atrium-wrapped.png';document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);
}

/* ---- interactions ---- */
var t0=0,x0=0,y0=0;
el.addEventListener('pointerdown',function(e){if(e.target.closest('[data-w2]'))return;t0=Date.now();x0=e.clientX;y0=e.clientY;el.classList.add('hold')});
function rel(e){el.classList.remove('hold')}
el.addEventListener('pointercancel',rel);
el.addEventListener('pointerup',function(e){
  var b=e.target.closest('[data-w2]');
  if(b){var k=b.getAttribute('data-w2');if(k==='x')close();else if(k==='s')save(b);return}
  rel();
  if(!t0)return;var dt=Date.now()-t0,mv=Math.abs(e.clientX-x0)+Math.abs(e.clientY-y0);t0=0;
  if(dt<260&&mv<14){if(e.clientX<innerWidth*0.33)go(-1);else if(cur<SL.length-1)go(1);else if(!SL[cur].share)close()}
});
document.addEventListener('keydown',function(e){if(!live)return;if(e.key==='Escape')close();else if(e.key==='ArrowRight')go(1);else if(e.key==='ArrowLeft')go(-1)});
window.openWrapped=function(){if(!V())return false;SL=build();cur=0;live=true;el.className='open';document.body.style.overflow='hidden';paint();return true};
})();
