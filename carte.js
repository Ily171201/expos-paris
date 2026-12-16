/* ===== Carte de Paris par arrondissement (schéma) ===== */
(function(){
var C=[[48.8625,2.3364],[48.8683,2.3440],[48.8630,2.3600],[48.8540,2.3570],[48.8445,2.3500],[48.8490,2.3330],[48.8560,2.3125],[48.8745,2.3120],[48.8770,2.3390],[48.8760,2.3600],[48.8590,2.3790],[48.8350,2.4210],[48.8280,2.3620],[48.8300,2.3265],[48.8410,2.2930],[48.8640,2.2620],[48.8870,2.3070],[48.8920,2.3480],[48.8870,2.3830],[48.8640,2.4000]];
var SEINE=[[48.8180,2.3900],[48.8350,2.3800],[48.8420,2.3650],[48.8510,2.3570],[48.8530,2.3490],[48.8570,2.3410],[48.8600,2.3320],[48.8630,2.3210],[48.8640,2.3010],[48.8600,2.2930],[48.8480,2.2820],[48.8390,2.2720]];
var CX=2.347,CY=48.8589,KX=73.2,KY=111.3,RX=9.0,RY=4.85;
function P(lat,lng){return [(lng-CX)*KX,(CY-lat)*KY]}
function ellipse(){var a=[];for(var i=0;i<96;i++){var t=i/96*Math.PI*2;a.push([RX*Math.cos(t),RY*Math.sin(t)])}return a}
function clip(poly,a,b){ /* garde le côté de a par rapport à la médiatrice a|b */
  var mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,nx=b[0]-a[0],ny=b[1]-a[1],out=[];
  var f=function(p){return (p[0]-mx)*nx+(p[1]-my)*ny};
  for(var i=0;i<poly.length;i++){
    var p=poly[i],q=poly[(i+1)%poly.length],fp=f(p),fq=f(q);
    if(fp<=0)out.push(p);
    if((fp<0&&fq>0)||(fp>0&&fq<0)){var t=fp/(fp-fq);out.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t])}
  }
  return out;
}
var cells=null;
function build(){
  if(cells)return cells;
  var pts=C.map(function(c){return P(c[0],c[1])});
  cells=pts.map(function(a,i){var poly=ellipse();for(var j=0;j<pts.length;j++){if(j!==i&&poly.length)poly=clip(poly,a,pts[j])}return {poly:poly,c:a}});
  return cells;
}
function ord(n){return n===1?'1er':n+'e'}
function arr(e){
  if(!e)return 0;var m=/\b75(\d{3})\b/.exec(e.address||'');if(!m)return 0;
  var n=parseInt(m[1].slice(-2),10);return n>=1&&n<=20?n:0;
}
/* entries : liste d'objets {id,a?} ; renvoie {c:{1..20:nb}, n:nb arrondissements, out:nb hors Paris} */
function counts(list){
  var c={},out=0,n=0;
  list.forEach(function(x){var a=x.a||0;if(!a&&typeof S!=='undefined'&&S.by&&S.by[x.id])a=arr(S.by[x.id]);if(a){c[a]=(c[a]||0)+1}else out++});
  for(var k in c)n++;
  var top=0,tv=0;for(var k2 in c){if(c[k2]>tv){tv=c[k2];top=+k2}}
  return {c:c,n:n,out:out,top:top,tv:tv};
}
function svg(cn,o){
  o=o||{};var dark=!!o.dark,anim=!!o.anim,cs=build(),W=360,H=W*(RY/RX),s=W/(2*RX),mx=0;
  for(var k in cn.c)if(cn.c[k]>mx)mx=cn.c[k];
  var X=function(p){return ((p[0]+RX)*s).toFixed(1)},Y=function(p){return ((p[1]+RY)*s).toFixed(1)};
  var line=SEINE.map(function(c,i){var p=P(c[0],c[1]);return (i?'L':'M')+X(p)+' '+Y(p)}).join('');
  var gold=dark?'228,204,150':'107,30,58',inkOff=dark?'255,255,255':'28,26,25';
  var o2='<svg viewBox="0 0 '+W+' '+H.toFixed(0)+'" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block" role="img" aria-label="Carte de Paris par arrondissement">';
  cs.forEach(function(cell,i){
    var n=i+1,v=cn.c[n]||0,d=cell.poly.map(function(p,j){return (j?'L':'M')+X(p)+' '+Y(p)}).join('')+'Z';
    var fill=v?'rgba('+gold+','+(0.42+0.5*v/mx).toFixed(2)+')':'rgba('+inkOff+','+(dark?'.06':'.05')+')';
    var st=dark?'rgba(255,255,255,.28)':'rgba(28,26,25,.22)';
    var an=anim?' class="pc" style="animation-delay:'+(0.5+i*0.07).toFixed(2)+'s"':'';
    o2+='<path d="'+d+'" fill="'+fill+'" stroke="'+st+'" stroke-width=".8" stroke-linejoin="round"'+an+'/>';
  });
  o2+='<path d="'+line+'" fill="none" stroke="'+(dark?'rgba(150,190,230,.55)':'rgba(70,120,170,.45)')+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  cs.forEach(function(cell,i){
    var n=i+1,v=cn.c[n]||0,tx=(((cell.c[0]+RX)*s)).toFixed(1),ty=(((cell.c[1]+RY)*s)+4).toFixed(1);
    var col=v?(dark?'#1C1A19':'#fff'):(dark?'rgba(255,255,255,.55)':'rgba(28,26,25,.5)');
    o2+='<text x="'+tx+'" y="'+ty+'" text-anchor="middle" font-family="Jost,sans-serif" font-size="'+(v?13:11)+'" font-weight="'+(v?600:400)+'" fill="'+col+'">'+n+'</text>';
  });
  return o2+'</svg>';
}
window.ParisMap={arr:arr,counts:counts,svg:svg,ord:ord};
})();
