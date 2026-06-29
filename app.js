/* ---- ambient rain on title + closing slides ---- */
function makeRain(el, n){
  if(!el) return;
  for(let i=0;i<n;i++){
    const d = document.createElement('i');
    d.style.left = Math.random()*100 + '%';
    d.style.animationDuration = (0.6 + Math.random()*0.9) + 's';
    d.style.animationDelay = (Math.random()*2) + 's';
    d.style.height = (50 + Math.random()*70) + 'px';
    d.style.opacity = 0.15 + Math.random()*0.35;
    el.appendChild(d);
  }
}
makeRain(document.getElementById('heroRain'), 80);
makeRain(document.getElementById('closeRain'), 60);

/* ---- build the cell-to-cell routing grid in the schematic ---- */
(function(){
  const g = document.querySelector('.routing-grid');
  if(!g) return;
  const cols=12, rows=2, cw=58, ch=44, ns='http://www.w3.org/2000/svg';
  // flow direction roughly toward bottom-right outlet
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      const x=c*cw, y=r*ch;
      const rect=document.createElementNS(ns,'rect');
      rect.setAttribute('x',x); rect.setAttribute('y',y);
      rect.setAttribute('width',cw-4); rect.setAttribute('height',ch-4);
      rect.setAttribute('rx',4);
      rect.setAttribute('fill','rgba(23,115,209,0.05)');
      rect.setAttribute('stroke','rgba(23,115,209,0.30)');
      g.appendChild(rect);
      // flow arrow inside each cell
      const line=document.createElementNS(ns,'line');
      line.setAttribute('x1',x+10); line.setAttribute('y1',y+(ch-4)/2);
      line.setAttribute('x2',x+cw-14); line.setAttribute('y2',y+(ch-4)/2);
      line.setAttribute('stroke','#0d9488'); line.setAttribute('stroke-width','2.5');
      line.setAttribute('marker-end','url(#arr)');
      line.setAttribute('stroke-dasharray','5 5');
      line.style.animation = `dash 1s linear infinite`;
      line.style.animationDelay = (c*0.08 + r*0.2) + 's';
      g.appendChild(line);
    }
  }
})();

/* ---- count-up animation, triggered when impact slide shows ---- */
function runCounters(scope){
  scope.querySelectorAll('.num[data-target]').forEach(el=>{
    if(el.dataset.done) return;
    el.dataset.done='1';
    const target=+el.dataset.target, suffix=el.dataset.suffix||'';
    const dur=1500, t0=performance.now();
    function step(t){
      const p=Math.min(1,(t-t0)/dur);
      const ease=1-Math.pow(1-p,3);
      const val=Math.round(target*ease);
      el.textContent = val.toLocaleString() + (p===1?suffix:'');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ---- init reveal ---- */
Reveal.initialize({
  hash:true,
  controls:true,
  progress:true,
  center:false,
  transition:'slide',
  backgroundTransition:'fade',
  loop:true,
  autoSlide:14000,
  autoSlideStoppable:true,
  width:1280, height:720, margin:0.06,
  minScale:0.2, maxScale:2.0
});

Reveal.on('slidechanged', e=>{
  if(e.currentSlide && e.currentSlide.classList.contains('impact-slide')){
    runCounters(e.currentSlide);
  }
});
// in case the impact slide is the entry point
Reveal.on('ready', e=>{
  if(e.currentSlide && e.currentSlide.classList.contains('impact-slide')){
    runCounters(e.currentSlide);
  }
});
