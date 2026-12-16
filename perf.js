/* ===== Fluidité : le fond flou des cartes n'existe que pour les cartes visibles ===== */
(function(){
if(!('IntersectionObserver' in window))return;
var st=document.createElement('style');
st.textContent='.cv .bl{display:none}.cv.vi .bl{display:block}.chips{overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}';
document.head.appendChild(st);
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('vi',e.isIntersecting)})},{rootMargin:'300px 300px'});
function add(c){if(!c.__io){c.__io=1;io.observe(c)}}
function scan(n){if(n.nodeType!==1)return;if(n.classList.contains('cv'))add(n);var l=n.querySelectorAll?n.querySelectorAll('.cv'):[];for(var i=0;i<l.length;i++)add(l[i])}
new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++)scan(a[j])}}).observe(document.body,{childList:true,subtree:true});
scan(document.body);
})();
