/* Colocación de rótulos con medidas reales del navegador. Nunca modifica coordenadas geométricas. */
(function(root){'use strict';const NS='http://www.w3.org/2000/svg';let host;
function overlaps(a,b,gap=4){return a.x<b.x+b.width+gap&&a.x+a.width+gap>b.x&&a.y<b.y+b.height+gap&&a.y+a.height+gap>b.y}
function arrange(source){if(typeof document==='undefined')return source;
 if(!host){host=document.createElement('div');host.setAttribute('aria-hidden','true');Object.assign(host.style,{position:'fixed',left:'-20000px',top:'0',visibility:'hidden',pointerEvents:'none',width:'1000px'});document.body.appendChild(host)}
 host.innerHTML=source;const svg=host.querySelector('svg');if(!svg)return source;const v=svg.viewBox.baseVal,W=v.width||720;let H=v.height||490;const plotH=+(svg.getAttribute('data-plot-height')||H),bg=svg.style.backgroundColor||'#ffffff';svg.setAttribute('data-label-layout','3.1');
 const texts=[...svg.querySelectorAll('text')],points=[...svg.querySelectorAll('circle')].filter(e=>+e.getAttribute('r')<=9).map(e=>({x:+e.getAttribute('cx'),y:+e.getAttribute('cy'),r:+e.getAttribute('r')+3}));
 const layer=document.createElementNS(NS,'g');layer.setAttribute('data-labels','true');const leaders=document.createElementNS(NS,'g');leaders.setAttribute('data-label-leaders','true');svg.appendChild(leaders);svg.appendChild(layer);
 const entries=[],visibleWidth=document.querySelector('#scene')?.clientWidth||720,boost=visibleWidth<480?Math.min(1.35,480/visibleWidth):1;
 const fixedTexts=texts.filter(t=>t.getAttribute('data-fixed')==='true');
 if(boost>1&&fixedTexts.length){H=Math.max(H,plotH+30+fixedTexts.length*36*boost);svg.setAttribute('viewBox',`${v.x} ${v.y} ${W} ${H}`);fixedTexts.forEach((t,i)=>t.setAttribute('y',plotH+(28+30*i)*boost))}
 for(const t of texts){if(boost>1)t.setAttribute('font-size',(+t.getAttribute('font-size')||16)*boost)}
 for(const t of texts){let box=t.getBBox(),content=t.textContent.trim(),fixed=t.getAttribute('data-fixed')==='true';let x=+t.getAttribute('x'),y=+t.getAttribute('y');
  if(entries.some(e=>e.content===content&&Math.hypot(e.x-x,e.y-y)<12)){t.remove();continue}
  layer.appendChild(t);t.style.paintOrder='stroke fill';t.style.stroke=bg;t.style.strokeWidth='4px';t.style.strokeLinejoin='round';
  let size=+(t.getAttribute('font-size')||16);while(box.width>W-32&&size>12){t.setAttribute('font-size',--size);box=t.getBBox()}
  let near=points.map(p=>({...p,d:Math.hypot(p.x-(box.x+box.width/2),p.y-(box.y+box.height/2))})).sort((a,b)=>a.d-b.d)[0];
  entries.push({t,x,y,box:{x:box.x,y:box.y,width:box.width,height:box.height},content,fixed,anchor:near&&near.d<65?near:null});
 }
 // Los puntos y letras se colocan antes que las descripciones largas; las leyendas tienen su banda reservada.
 entries.sort((a,b)=>(b.fixed-a.fixed)||(a.content.length-b.content.length));const placed=[];
 for(const e of entries){const b=e.box,bottom=e.fixed?H:plotH,top=e.fixed?plotH+6:12;let candidates=[[0,0]],dy=Math.max(22,b.height+8),dx=Math.max(20,Math.min(85,b.width/2+12));
  for(let ring=1;ring<=4;ring++)for(let [sx,sy] of [[0,-1],[0,1],[1,0],[-1,0],[1,-1],[-1,-1],[1,1],[-1,1]])candidates.push([sx*dx*ring,sy*dy*ring]);
  const score=(delta)=>{let r={x:b.x+delta[0],y:b.y+delta[1],width:b.width,height:b.height};let outside=Math.max(0,12-r.x)+Math.max(0,r.x+r.width-(W-12))+Math.max(0,top-r.y)+Math.max(0,r.y+r.height-(bottom-12));let collisions=placed.filter(p=>overlaps(r,p,5)).length;let pointHits=points.filter(p=>p.x+p.r>r.x&&p.x-p.r<r.x+r.width&&p.y+p.r>r.y&&p.y-p.r<r.y+r.height).length;return{delta,r,cost:outside*100000+collisions*1000000+pointHits*50000+delta[0]**2+delta[1]**2,valid:outside===0&&collisions===0&&pointHits===0}};
  let best=candidates.map(score).sort((a,b)=>a.cost-b.cost)[0];
  if(!best.valid){let all=[];for(let yy=top;yy+b.height<bottom-12;yy+=20)for(let xx=12;xx+b.width<W-12;xx+=20)all.push(score([xx-b.x,yy-b.y]));all.sort((a,b)=>a.cost-b.cost);if(all[0]&&all[0].cost<best.cost)best=all[0]}
  e.t.setAttribute('x',e.x+best.delta[0]);e.t.setAttribute('y',e.y+best.delta[1]);e.t.setAttribute('data-label-original',e.x+','+e.y);placed.push(best.r);
  if(e.anchor&&Math.hypot(...best.delta)>22&&!e.fixed){const line=document.createElementNS(NS,'line');line.setAttribute('x1',e.anchor.x);line.setAttribute('y1',e.anchor.y);line.setAttribute('x2',Math.max(best.r.x,Math.min(e.anchor.x,best.r.x+best.r.width)));line.setAttribute('y2',Math.max(best.r.y,Math.min(e.anchor.y,best.r.y+best.r.height)));line.setAttribute('stroke',e.t.getAttribute('fill')||'#64748b');line.setAttribute('stroke-width','1.2');line.setAttribute('stroke-dasharray','3 3');leaders.appendChild(line)}
 }
 const result=new XMLSerializer().serializeToString(svg);host.innerHTML='';return result;
}
root.MateLabels={arrange};})(typeof window==='undefined'?globalThis:window);
