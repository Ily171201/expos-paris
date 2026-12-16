/* ===== Fluidité : plus de filtre de flou CSS (le flou est dans la petite image elle-même) ===== */
(function(){
var st=document.createElement('style');
st.textContent='.bl{filter:none!important;-webkit-filter:none!important;inset:0!important}.bl:after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.16)}.chips{overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}';
document.head.appendChild(st);
})();
