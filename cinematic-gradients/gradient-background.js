/* Cinematic Film-Grade Dynamic Gradients — TristanArchDigitalAI
   10 palettes recreated frame-by-frame from reference study.
   Usage: <canvas id="bg"></canvas>[script src=gradient-background.js]
          const cg = new CinematicGradients(document.getElementById('bg'));
          cg.next(); cg.prev(); cg.goTo(3); cg.onChange = p => {...};
   No dependencies. MIT-style free use with attribution. */
(function (global) {
  'use strict';
  const PALETTES = [
    { name:'Parisian Dawn',    colors:['#F8F2EC','#D6A4A8','#5E758E','#171C24'] },
    { name:'Nordic Winter',    colors:['#EFF4F6','#9CB8C6','#335B5E','#0D171C'] },
    { name:'Tokyo Midnight',   colors:['#F4E6D2','#E59654','#1F6E6A','#0A1114'] },
    { name:'California Haze',  colors:['#FCE3C4','#E08266','#6A587B','#181722'] },
    { name:'Hong Kong 1962',   colors:['#F7DFC2','#B23532','#265952','#120A0A'] },
    { name:'Arrakis Gold',     colors:['#FAF0DC','#E2AF6F','#9E5B34','#1A130F'] },
    { name:'Ocean Solitude',   colors:['#EAF3F5','#78B0BE','#244A73','#07111F'] },
    { name:'Silver Gelatin',   colors:['#F4F3EE','#BAB8B1','#545558','#0D0E10'] },
    { name:'Roman Afternoon',  colors:['#FAF1E1','#D97B54','#5E6B47','#1C1612'] },
    { name:'Seoul Afterglow',  colors:['#F2EDF6','#D47B9E','#3A589C','#0C1020'] },
  ];
  const hexRgb = h => [1,3,5].map(i => parseInt(h.substr(i,2),16));
  const mix = (a,b,t) => a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const css = c => `rgb(${c[0]},${c[1]},${c[2]})`;
  const ease = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;

  class CinematicGradients {
    constructor(canvas, opts={}) {
      this.cv = canvas; this.ctx = canvas.getContext('2d');
      this.duration = opts.duration || 2300;      // ms per palette (reference ~2.3s)
      this.autoplay = opts.autoplay !== false;
      this.index = 0; this.from = 0; this.start = performance.now();
      this.onChange = opts.onChange || null;
      this._grain();
      this._resize = () => { const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio||1,2);
        canvas.width = r.width*d; canvas.height = r.height*d; };
      this._resize(); addEventListener('resize', this._resize);
      if (this.onChange) this.onChange(PALETTES[0], 0);
      this._loop = this._loop.bind(this); requestAnimationFrame(this._loop);
    }
    _grain(){ const g=document.createElement('canvas'); g.width=g.height=140;
      const x=g.getContext('2d'), d=x.createImageData(140,140);
      for(let i=0;i<d.data.length;i+=4){ const v=Math.random()*255|0;
        d.data[i]=d.data[i+1]=d.data[i+2]=v; d.data[i+3]=16; }
      x.putImageData(d,0,0); this.grain=g; }
    goTo(i){ this.from=this.index; this.index=(i+PALETTES.length)%PALETTES.length;
      this.start=performance.now();
      if(this.onChange) this.onChange(PALETTES[this.index], this.index); }
    next(){ this.goTo(this.index+1); } prev(){ this.goTo(this.index-1); }
    /* progress 0..1 of current sweep; percent counter 10..100 like reference */
    progress(now){ return Math.min(1,(now-this.start)/this.duration); }
    percent(now){ return Math.round(10 + 90*ease(this.progress(now))); }
    _palette(now){
      const t = ease(Math.min(1,(now-this.start)/900)); // crossfade 0.9s
      const A=PALETTES[this.from].colors.map(hexRgb), B=PALETTES[this.index].colors.map(hexRgb);
      return B.map((c,i)=>mix(A[i],c,t));
    }
    _loop(now){
      const {ctx,cv}=this, W=cv.width, H=cv.height;
      if(this.autoplay && now-this.start>=this.duration) this.next();
      const p=this._palette(now), sweep=ease(this.progress(now)), t=now/1000;
      // base diagonal gradient: light -> mid -> accent -> dark
      const g=ctx.createLinearGradient(0,0,W,H);
      g.addColorStop(0,css(p[0])); g.addColorStop(.38,css(p[1]));
      g.addColorStop(.72,css(p[2])); g.addColorStop(1,css(p[3]));
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
      // drifting colour blobs (film light leaks)
      const blob=(x,y,r,c,a)=>{ const rg=ctx.createRadialGradient(x,y,0,x,y,r);
        rg.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${a})`); rg.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle=rg; ctx.fillRect(x-r,y-r,r*2,r*2); };
      blob(W*(.22+.10*Math.sin(t*.35)), H*(.28+.08*Math.cos(t*.28)), W*.55, p[0], .75);
      blob(W*(.72+.09*Math.cos(t*.30)), H*(.55+.10*Math.sin(t*.24)), W*.50, p[1], .65);
      blob(W*(.45+.12*Math.sin(t*.20+2)), H*(.85+.06*Math.cos(t*.32)), W*.55, p[2], .55);
      // light wave sweeping left -> right, synced to percent counter
      const sx = -W*.25 + sweep*W*1.5;
      const lg=ctx.createLinearGradient(sx-W*.28,0,sx+W*.28,0);
      lg.addColorStop(0,'rgba(255,255,255,0)');
      lg.addColorStop(.5,`rgba(${p[0][0]},${p[0][1]},${p[0][2]},.55)`);
      lg.addColorStop(1,'rgba(255,255,255,0)');
      ctx.save(); ctx.translate(W/2,H/2); ctx.rotate(-.18); ctx.translate(-W/2,-H/2);
      ctx.fillStyle=lg; ctx.fillRect(-W*.3,-H*.3,W*1.6,H*1.6); ctx.restore();
      // thin contour lines in dark zone
      ctx.save(); ctx.globalAlpha=.16; ctx.strokeStyle=css(p[0]); ctx.lineWidth=Math.max(1,W/900);
      for(let i=0;i<7;i++){ ctx.beginPath();
        for(let x=0;x<=W;x+=W/60){ const y=H*(.62+i*.05)+Math.sin(x/W*5+t*.6+i)*H*.012;
          x===0?ctx.moveTo(x,y):ctx.lineTo(x,y); } ctx.stroke(); }
      ctx.restore();
      // vignette
      const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);
      vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.38)');
      ctx.fillStyle=vg; ctx.fillRect(0,0,W,H);
      // film grain
      ctx.save(); ctx.globalAlpha=.5;
      const pat=ctx.createPattern(this.grain,'repeat');
      ctx.translate(-(Math.random()*140|0),-(Math.random()*140|0));
      ctx.fillStyle=pat; ctx.fillRect(0,0,W+140,H+140); ctx.restore();
      requestAnimationFrame(this._loop);
    }
  }
  CinematicGradients.PALETTES = PALETTES;
  global.CinematicGradients = CinematicGradients;
})(window);
