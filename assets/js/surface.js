(() => {
  'use strict';
  const slider = document.getElementById('corr');
  const field = document.getElementById('mesh');
  const rho = document.getElementById('rho');
  const sigma = document.getElementById('sigma');
  const figure = document.getElementById('model');
  // Normalised by the peak so that the width is comparable across correlations.
  // Project rows from back to front and occlude the hidden part of each slice.
  const path = (points, cls, opacity=1) =>
    '<path class="'+cls+'" opacity="'+opacity+'" d="'+points+'"/>';
  function render() {
    const r = Number(slider.value)/100;
    const label = (r < 0 ? '−' : '+') + Math.abs(r).toFixed(2);
    const sd = Math.sqrt((1+r)/2).toFixed(3);
    const n=60, d=6/n;
    let art='', back;
    for (let i=0; i<=n; i++) {
      const y=3-i*d, row=[];
      for (let j=0; j<=n; j++) {
        const x=-3+j*d;
        const z=Math.exp(-(x*x-2*r*x*y+y*y)/(2*(1-r*r)));
        const a=300+54*x+39*y;
        const b=212+14*x-19*y-177*z;
        row.push(a.toFixed(1)+','+b.toFixed(1));
      }
      const line='M'+row.join('L');
      const opacity=(0.44+0.52*i/n).toFixed(2);
      art+=path(line+'L'+(462+39*y)+',332L'+(138+39*y)+',332Z','veil');
      if(back) {
        let wire='';
        for(let j=0; j<=n; j+=1) wire+='M'+back[j]+'L'+row[j];
        art+=path(wire,'net',0.58);
      }
      art+=path(line,'ridge',opacity);
      back=row;
    }
    field.innerHTML=art;
    rho.textContent='ρ = '+label;
    sigma.textContent=sd;
    slider.setAttribute('aria-valuetext','Correlation '+r.toFixed(2)+', standard deviation of the average '+sd);
    slider.style.setProperty('--pos', ((r+0.9)/1.8*100).toFixed(1)+'%');
  }
  let pending=false;
  slider.addEventListener('input', () => {
    if(pending) return;
    pending=true;
    requestAnimationFrame(() => { render(); pending=false; });
  });
  render();
  figure.classList.add('ready');
})();
