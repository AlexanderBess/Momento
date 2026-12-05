# MP-07 — Living Flow: extracted prototype reference

Source: approved `MOMENTO_MP-07_Living_Flow.html`. This is a reference extract, not a drop-in Vue module. It omits the prototype's base64 images, page markup, and lab controls. The prototype default was SVG with mobile animation enabled; for the first production iteration use static WebP on mobile as agreed in the follow-up. Do not copy the prototype homepage.

## Production contract

- Desktop: intensity 0.84, amplitude 55 (prototype units, not CSS px), period 28 seconds, 3 visible wave groups. Phase offsets and palettes below preserve variation. Target at most about 30 geometry updates/s; measure rather than claiming an FPS guarantee.
- Four transition slots: `0` Hero → Worlds; `1` Worlds → Philosophy; `2` Philosophy → Occasions; `3` Occasions → CTA. Place near the top of the incoming section, behind content, not over faces, buttons, or the photobook. Preserve the intentional plum footer boundary. Adjust position and size to current Nuxt layout, not the old prototype's layout.
- Reusable Vue component (suggested `app/components/decor/LivingCanvasWave.vue`), typed configuration, theme/variant, deterministic SSR-safe static initial geometry or fallback, unique gradient IDs per instance. Only homepage integration now. Use the existing CSS background and avoid duplicate old curves where they conflict.
- Mobile (existing breakpoint or 767px): static WebP, no geometry updates. Reduced motion, user pause, unsupported APIs, or initialization failure: static fallback. Preserve both local WebP files, with smooth horizontal masks to remove residual edge alpha. Respect actual aspect ratios and avoid edge seams. No base64 runtime assets. No lab panel; provide a discreet keyboard-accessible pause/resume control for ongoing desktop animation.
- One shared animation scheduler or equivalent bounded lifecycle: requestAnimationFrame, time-based phase, max ~30 geometry updates/s; only visible instances via IntersectionObserver; cancel callbacks when none visible, tab hidden, paused or reduced motion; restart smoothly without a phase jump. Clean up observer/listeners/RAF on unmount and route changes. Do not use Vue reactive state for each frame. The prototype uses 7 nested feather shapes and 2 highlights per wave group; retain the appearance but reduce work if profiling requires it. Do not animate blur filters.
- Decorative elements: aria-hidden, pointer-events:none, contained overflow, independent of content, no layout shift; preserve all existing functionality and owner-corrected Header. Do not change backend or other pages. No dependencies/WebGL.
- Targeted QA: 1440, 390, 360px; verify actual changing SVG paths on desktop, static mobile and reduced-motion, pause/resume, offscreen and hidden-tab suspension, route cleanup, no horizontal overflow or blocked CTA, occasion switching. Capture desktop and mobile screenshots after the animation settles. Report existing typecheck errors separately; don't expand scope.

## Extracted prototype construction and geometry

The following snippets are from the exact HTML prototype, except embedded asset URLs replaced with repo URLs and mobile default set false. Adapt DOM construction to Vue refs, use unique IDs (the demo IDs are only unique inside one homepage), and implement lifecycle safeguards above. The lab-specific `renderAll`, status UI and event handlers have been deliberately omitted.

```js
const NS='http://www.w3.org/2000/svg';
const initial={mode:'svg',intensity:84,amplitude:55,period:28,layers:3,mobile:false,paused:false};
const state={...initial}; // Demo state; replace with typed props/shared settings in Vue.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const narrow=matchMedia('(max-width:767px)');
const palette=[{colors:['#c7acd7','#f4e5f3','#fdf2df'],flip:1},{colors:['#bca1d0','#e9d3ed','#fff3df'],flip:-1},{colors:['#e6c3a1','#fff3dd','#ddc1d4'],flip:1},{colors:['#bc9ed1','#ead9f1','#fff5e7'],flip:-1}];
const zones=[];
function svgEl(tag,attrs={}){const n=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n;}
function gradient(def,id,stops){const g=svgEl('linearGradient',{id,x1:'0%',y1:'0%',x2:'100%',y2:'18%'});for(const [o,c,a] of stops)g.append(svgEl('stop',{offset:o,'stop-color':c,'stop-opacity':a}));def.append(g);}
for(const el of document.querySelectorAll('.flow-zone')){
 const i=+el.dataset.zone, cfg=palette[i];const svg=svgEl('svg',{viewBox:'0 0 1200 340',preserveAspectRatio:'none','aria-hidden':'true'});const def=svgEl('defs');svg.append(def);
 const groups=[];
 for(let j=0;j<4;j++){
  const id=`lc-${i}-${j}`, col=cfg.colors[j%3], light=cfg.colors[(j+1)%3];
  gradient(def,id,[[0,col,.035],[.16,col,.42],[.45,light,.68],[.69,col,.51],[.88,light,.37],[1,col,.035]]);
  gradient(def,id+'-line',[[0,'#fff9ef',0],[.18,'#fff9ef',.55],[.52,'#fffdf8',.94],[.83,light,.4],[1,light,0]]);
  const g=svgEl('g');const paths=[];
  for(let k=0;k<7;k++){
   const p=svgEl('path',{fill:`url(#${id})`,opacity:[.22,.19,.17,.13,.1,.09,.065][k]});g.append(p);paths.push(p);
  }
  const top=svgEl('path',{fill:'none',stroke:`url(#${id}-line)`,'stroke-width':1.4,opacity:.63});
  const inner=svgEl('path',{fill:'none',stroke:`url(#${id}-line)`,'stroke-width':.75,opacity:.52});g.append(top,inner);svg.append(g);groups.push({g,paths,top,inner});
 }
 gradient(def,`gold-${i}`,[[0,'#c7a36a',0],[.19,'#c7a36a',.65],[.55,'#d8b77d',.4],[.88,'#c7a36a',.75],[1,'#c7a36a',0]]);
 const gold=svgEl('path',{fill:'none',stroke:`url(#gold-${i})`,'stroke-width':1.05,opacity:.77});svg.append(gold);
 const star=svgEl('path',{d:'M0 -8L1.7 -1.7L8 0L1.7 1.7L0 8L-1.7 1.7L-8 0L-1.7 -1.7Z',fill:'#c7a36a',opacity:.78});svg.append(star);
 el.append(svg);const still=document.createElement('img');still.className='still';still.alt='';still.src=i===2?'/images/shared/art/warm-light-wave.webp':'/images/shared/art/lavender-veil.webp';el.append(still);zones.push({el,i,cfg,groups,gold,star,visible:false});
}
// Catmull-Rom interpolation: smooth continuously changing geometry, no per-frame framework renders.
const xs=Array.from({length:9},(_,k)=>-70+k*167.5);
function curve(pts,move=true){let d=`${move?'M':'L'}${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;for(let k=0;k<pts.length-1;k++){const p0=pts[Math.max(0,k-1)],p1=pts[k],p2=pts[k+1],p3=pts[Math.min(pts.length-1,k+2)];d+=`C${(p1[0]+(p2[0]-p0[0])/6).toFixed(1)} ${(p1[1]+(p2[1]-p0[1])/6).toFixed(1)} ${(p2[0]-(p3[0]-p1[0])/6).toFixed(1)} ${(p2[1]-(p3[1]-p1[1])/6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;}return d;}
let phase=.7, raf=0,last=0,lastDraw=0,drawCount=0,fps=0,lastFps=0;
function render(z){const a=state.amplitude*.7;const j0=z.i*.97;const mirror=z.cfg.flip;
 function points(j,t){return xs.map(x=>{const u=x/1200;const p=phase+j*.79+j0;const base=145+(j-1.5)*24+mirror*38*(u-.5);const y=base+Math.sin(u*5.9+p)*a+Math.sin(u*10.1-2*p+j*.35)*a*.28;const thickness=52+18*Math.cos(u*5.2-p+j*.66)+13*Math.sin(u*8+2*p);return [x,y+(t-.44)*thickness+Math.sin(u*4.5+p+j)*t*a*.45];});}
 for(let j=0;j<4;j++){const group=z.groups[j];group.g.style.display=j<state.layers?'':'none';if(j>=state.layers)continue;
  group.paths.forEach((path,k)=>{const inset=k*.063;const upper=points(j,inset),lower=points(j,1-inset*.86).reverse();path.setAttribute('d',curve(upper)+curve(lower,false)+'Z');});
  group.top.setAttribute('d',curve(points(j,.06)));group.inner.setAttribute('d',curve(points(j,.63)));
 }
 const gp=points(0,-.15);z.gold.setAttribute('d',curve(gp));const si=z.i%2===0?6:2;z.star.setAttribute('transform',`translate(${gp[si][0]} ${gp[si][1]})`);
}
```

## Scheduler principle (adapt from prototype)

```js
function frame(now){raf=0;if(!effective()||!zones.some(z=>z.visible)){last=0;return;}if(!last)last=now;const dt=Math.min(now-last,80);last=now;phase=(phase+dt/1000*2*Math.PI/state.period)%(2*Math.PI);if(now-lastDraw>=31){zones.filter(z=>z.visible).forEach(render);lastDraw=now;drawCount++;}raf=requestAnimationFrame(frame);}
```

The snippet above references demo variables and is illustrative only. In production, ensure elapsed time is reset on resume, visibility and media-query changes, and cancel pending frames and observers when unmounted. Use static artwork when motion is disabled; the prototype instead froze the SVG in some modes.

## Extracted CSS placement reference

```css
.flow-zone{position:absolute;z-index:1;left:0;right:0;top:-125px;height:310px;pointer-events:none;opacity:var(--flow-strength);overflow:hidden;mask-image:linear-gradient(180deg,transparent 0%,#000 19%,#000 73%,transparent 100%)}.flow-zone[data-zone="0"]{top:-110px;height:260px}.flow-zone[data-zone="1"]{top:-110px;height:360px}.flow-zone[data-zone="2"]{top:-130px;height:340px}.flow-zone[data-zone="3"]{top:-120px;height:380px;z-index:0}.flow-zone svg,.flow-zone .still{display:block;width:100%;height:100%;position:absolute;inset:0}.flow-zone svg{overflow:visible}.flow-zone .still{display:none;object-fit:fill;mask-image:linear-gradient(90deg,transparent,#000 10% 90%,transparent)}.flow-zone[data-zone="1"] .still{transform:scaleX(-1) scale(1.14)}.flow-zone[data-zone="2"] .still{transform:scaleX(-1) scale(1.12)}.flow-zone[data-zone="3"] .still{transform:scale(1.12)}
main[data-mode="static"] .flow-zone svg{display:none}main[data-mode="static"] .flow-zone .still{display:block}main[data-mode="off"] .flow-zone{visibility:hidden}

@media(max-width:767px){.flow-zone{height:190px;top:-65px;opacity:calc(var(--flow-strength) * .85)}.flow-zone[data-zone="0"]{top:-60px;height:170px}.flow-zone[data-zone="1"]{top:-70px;height:220px}.flow-zone[data-zone="2"]{top:-72px;height:210px}.flow-zone[data-zone="3"]{top:-65px;height:230px}.flow-zone svg{width:145%;left:-22.5%}}
```

Do not copy lab CSS or old page layouts. Production layering and breakpoints must be reconciled with the actual homepage.
