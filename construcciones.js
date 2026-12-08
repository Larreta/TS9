/* Construcciones por etapas: cada acción corresponde a una justificación matemática. */
(function(root){'use strict';const R=Math.PI/180,pol=(r,a)=>[r*Math.cos(a*R),r*Math.sin(a*R)],esc=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
function build(e,p,st,opt={}){let base=MateGraphics.render(e,p,{...opt,aux:false,phase:0}),o=[],legend=[],f=base.frame,a=st.action,idx=opt.index||0,colors={ink:'#253153',a:'#6655e8',b:'#008b9e',c:'#e67451',d:'#c49411',...opt.colors},c=colors;const u=Math.min(630/(f.xmax-f.xmin),390/(f.ymax-f.ymin)),X=x=>360+(x-(f.xmin+f.xmax)/2)*u,Y=y=>245-(y-(f.ymin+f.ymax)/2)*u;
const path=(pts,fill='none',stroke=c.c,op=.25,width=4,closed=true)=>o.push(`<${closed?'polygon':'polyline'} points="${pts.map(p=>X(p[0])+','+Y(p[1])).join(' ')}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`);
const line=(p,q,color=c.c,width=5)=>path([p,q],'none',color,1,width,false);
const txt=(p,t,color=c.ink,size=17)=>o.push(`<text data-current-label="true" x="${X(p[0])}" y="${Y(p[1])}" text-anchor="middle" fill="${color}" font-size="${size}" font-family="DejaVu Sans,Arial,sans-serif">${esc(t)}</text>`);
const dot=(p,t,color=c.c)=>{o.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="6" fill="${color}"/>`);if(t)txt([p[0],p[1]+.07*(f.ymax-f.ymin)],t,color)};
const circ=(p,r,fill='none',color=c.c,op=.25)=>o.push(`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${r*u}" fill="${fill}" fill-opacity="${op}" stroke="${color}" stroke-width="4"/>`);
const arc=(p,r,start,end,color=c.c,sector=false)=>{let pts=sector?[p]:[];for(let t=0;t<=64;t++){let v=pol(r,start+(end-start)*t/64);pts.push([p[0]+v[0],p[1]+v[1]])}path(pts,sector?color:'none',color,.16,4,sector)};
let inner=base.svg.slice(base.svg.indexOf('<g clip-path'),base.svg.lastIndexOf('</svg>'));
const whole=()=>{inner='';};
if(e.kind==='symmetry'){
 let angle=a.startsWith('sym-')?+a.slice(4):p.angle;
 if(a==='finish'){let v=p.variant||0;let axes=[[45,135],[],[0,90],[]][v];axes.forEach(t=>{line(pol(1.4,t),pol(-1.4,t),c.b,4)});if(!axes.length)txt([0,-1.05],'Ningún eje conserva la figura',c.c,16)}
 else if(a.startsWith('sym-')){let result=MateGraphics.render(e,{...p,angle},{...opt,aux:true,phase:0});inner=result.svg.slice(result.svg.indexOf('<g clip-path'),result.svg.lastIndexOf('</svg>'))}
 // El contorno y el color original permanecen; sólo se añade el eje que se prueba.
 if(a==='given'){let result=MateGraphics.render(e,p,{...opt,aux:false,phase:0});inner=result.svg.slice(result.svg.indexOf('<g clip-path'),result.svg.lastIndexOf('</svg>')).replace(/<line[^>]*stroke-dasharray="6 5"[^>]*\/>/g,'')}
} else if(e.kind==='harmonic'){
 let A=[0,0],B=[p.L,0],C=[p.q*p.L/(p.q+1),0],D=[p.q*p.L/(p.q-1),0];
 if(a==='products'){line([A[0],-.3],[C[0],-.3],c.a,7);line([B[0],-.65],[D[0],-.65],c.a,7);line([A[0],.5],[D[0],.5],c.b,5);line([C[0],.85],[B[0],.85],c.b,5)}
 if(['roles','reverse','reciprocal','ratios','finish'].includes(a)){line(C,D,c.b,8);dot(B,'B: interno',c.c);dot(A,'A: externo',c.a)}
 if(['reciprocal','ratios','finish'].includes(a)){line([C[0],-.4],[B[0],-.4],c.c,7);line([A[0],.55],[D[0],.55],c.c,7);line([A[0],-1],[C[0],-1],c.b,5);line([B[0],.95],[D[0],.95],c.b,5)}
} else if(e.kind==='angles'){
 let t=p.theta,O=[0,1],M=[0,-.7],H=[.7/Math.tan(t*R),0];
 if(a==='a'||a==='finish')arc(O,.38,t,90,c.a,true);
 if(a==='b'||a==='finish')arc(O,.38,t+180,270,c.b,true);
 if(a==='c'||a==='finish')arc(O,.57,270,360+t,c.c,true);
 if(a==='de'||a==='finish'){arc(H,.35,0,t,c.b,true);arc(H,.48,t,180,c.d,true)}
 if(a==='finish')arc(M,.36,180+t,270,c.a,true);
 if(a==='given'){line([-.2,0],[-.2,.2],c.b,2);line([-.2,.2],[0,.2],c.b,2);let cross=-1/Math.tan(t*R);arc([cross,0],.3,0,t,c.d,true);txt([cross+.5,.14],'42°',c.d)}
} else if(e.kind==='threeangles'){
 let aa=150-p.top,CC=pol(4,60-aa),B=pol(4*Math.sin(30*R)/Math.sin(p.top*R),60),A=[CC[0]-CC[1]/Math.tan(-p.left*R),0],O=[0,0];
 if(a==='right') {path([O,B,CC],c.a,c.a);arc(O,.85,60-aa,60,c.a,true)}
 if(a==='around'){arc(O,1,60,180,c.b,true);arc(O,.9,180,420-aa,c.c,true)}
 if(a==='left'){path([A,O,CC],c.b,c.b);arc(CC,.65,130,155,c.c,true)}
 if(a==='finish'){arc(O,.7,60-aa,60,c.a,true);arc(O,.9,180,420-aa,c.b,true);dot(CC,'c = 25°',c.c)}
} else if(e.kind==='similar'){
 let A=[0,Math.sqrt(84)],B=[-4,0],C=[4,0],D=A.map((v,i)=>v+.4*(B[i]-v)),EE=A.map((v,i)=>v+.4*(C[i]-v));
 if(a==='similarity'){path([A,B,C],c.b,c.b,.12);path([A,D,EE],c.a,c.a,.3)}
 if(['ratio','compute','finish'].includes(a)){line(A,D,c.a,7);line(A,B,c.b,3);line(D,EE,c.c,7);line(B,C,c.b,4)}
 if(a==='finish')txt([0,D[1]-.45],'DE = 3.2 u',c.c,20);
} else if(e.kind==='bisector'){
 let O=[0,0],P=[.5,Math.sqrt(3)/2],RR=[1,0],Q=pol(p.q,30),T=pol(1.7,30),K=[0,.85-1.7*Math.sqrt(3)/2*Math.tan(10*R)];
 if(idx>=1)line(P,RR,c.b,4);
 if(a==='base'){line(O,P,c.a,6);line(O,RR,c.a,6)}
 if(a==='inner'){path([P,Q,RR],c.b,c.b,.25);line(P,Q,c.c,5);line(Q,RR,c.c,5)}
 if(idx>=3){line(O,Q,c.a,5);line(Q,T,c.a,4)}
 if(a==='axis')arc(O,.25,0,60,c.c,true);
 if(a==='align'){dot(O,'O',c.a);dot(Q,'Q',c.a);dot(T,'T',c.a)}
 if(a==='pink'||a==='finish'){path([O,K,T],c.c,c.c,.2);arc(O,.28,30,90,c.a,true);txt([K[0]+.16,K[1]-.09],'100°',c.c,16);txt([T[0]-.16,T[1]-.06],'20°',c.c,16)}
} else if(e.kind==='hexagon'){
 let ss=p.s,h=Math.sqrt(3)*ss/2,D=[ss/2,-h],EE=[-ss/2,-h],H=[ss/2+h,-h-ss/2];
 if(idx>=1){path([EE,D,H],c.c,c.c,.18);line(EE,H,c.a,4)}
 if(a==='triangle'){line(D,EE,c.b,6);line(D,H,c.b,6)}
 if(a==='vertex')arc(D,.35*ss,180,330,c.c,true);
 if(a==='finish'){arc(H,.55*ss,150,165,c.a,true);dot(H,'15°',c.a)}
} else if(e.kind==='squares'){
 let aa=p.a,cc=p.c,b=Math.sqrt(aa*cc);
 if(a==='slope1'||a==='equation'){path([[0,aa],[aa,aa],[aa,b]],c.c,c.c,.3);txt([aa*.5,aa-.6],'a',c.c)}
 if(a==='slope2'||a==='equation'){path([[aa,b],[aa+b,b],[aa+b,cc]],c.b,c.b,.22);txt([aa+b/2,b-1],'b',c.b)}
 if(a==='side'||a==='finish'){path([[aa,0],[aa+b,0],[aa+b,b],[aa,b]],c.a,c.a,.2);if(a==='finish')txt([aa+b/2,b/2],'P = 36 cm',c.a,16);else txt([aa+b/2,b/2],'b = 9 cm',c.a,16)}
} else if(e.kind==='circleangles'){
 let O=[0,0],E=pol(1,180-p.phi),D=pol(1,240-p.phi),CC=[1,0];
 if(a==='central')arc(O,.35,0,180-p.phi,c.b,true);
 if(idx>=2)line(O,D,c.d,4);
 if(a==='radius')path([O,D,E],c.d,c.d,.2);
 if(a==='sum')arc(O,.55,0,240-p.phi,c.c,true);
 if(a==='finish'){path([O,D,CC],c.a,c.a,.15);arc(CC,.4,160,180,c.c,true);dot(CC,'α = 20°',c.c)}
} else if(e.kind==='incircle'){
 let r=p.s*Math.sqrt(3)/6,O=[0,0],A=pol(r,-45),B=[r,0];
 if(a==='side'){line([-Math.sqrt(3)*r,-r],[Math.sqrt(3)*r,-r],c.a,6);txt([0,-1.22*r],'s = 4 u',c.a)}
 if(a==='radius'){line(O,[0,-r],c.b,6);dot([0,-r],'Tangencia',c.b)}
 if(a==='triangle'||a==='finish'){path([O,A,B],c.c,c.c,.35);line(A,[A[0],0],c.b,4);arc(O,r*.32,-45,0,c.a,true)}
} else if(e.kind==='threecircles'){
 let r=p.r,w=r*(1+Math.sqrt(3)),O1=[-r,r],O2=[r,r],O3=[0,r+r*Math.sqrt(3)],T1=[-r,0],T2=[r,0];
 if(idx>=1){line(O1,T1,c.b,4);line(O2,T2,c.b,4);line(T1,T2,c.a,6)}
 if(a==='ends'){path([[-w,0],T1,O1],c.c,c.c,.28);path([[w,0],T2,O2],c.c,c.c,.28)}
 if(a==='side')line([-w,0],[w,0],c.c,7);
 if(a==='area'||a==='finish'){path([[-w,0],[w,0],[0,r*(3+Math.sqrt(3))]],c.a,c.a,.12);path([O1,O2,O3],'none',c.b,1,3)}
} else if(e.kind==='holes'){
 let rr=p.r,RR=p.R,b=rr+(RR-(1+Math.sqrt(2))*rr)/(2*Math.sqrt(2));
 if(a==='outer')circ([0,0],RR,c.d,c.d,.15);
 if(a==='one')circ([-b,b],rr,c.c,c.c,.6);
 if(a==='four')for(let x of [-b,b])for(let y of [-b,b])circ([x,y],rr,c.c,c.c,.4);
 if(a==='finish'){circ([0,0],RR,'none',c.c);txt([0,-RR*1.13],'Área sombreada: 20π cm²',c.c,19)}
} else if(e.kind==='lunes'){
 let h=p.a/2,RR=p.a/Math.sqrt(2),O=[0,0],A=[-h,h],B=[h,h];
 if(a==='semi')arc([0,h],h,0,180,c.c,true);
 if(a==='sector'){arc(O,RR,45,135,c.b,true);line(O,A,c.b,4);line(O,B,c.b,4)}
 if(a==='triangle'){arc(O,RR,45,135,c.b,true);path([O,A,B],c.d,c.d,.45)}
 if(a==='one'){arc([0,h],h,0,180,c.c);arc(O,RR,45,135,c.b);line(O,A,c.a,3);line(O,B,c.a,3)}
 if(a==='finish'){path([[-h,h],[h,h],[h,-h],[-h,-h]],c.b,c.b,.23);txt([0,-p.a*1.07],'Cuatro lúnulas = área del cuadrado',c.c,17)}
} else if(['space','cubeangle','cubediagonal'].includes(e.kind)){
 whole();let ya=(opt.yaw??35)*R,pi=(opt.pitch??22)*R,zoom=opt.zoom||1,proj=v=>{let x=v[0]*Math.cos(ya)-v[1]*Math.sin(ya),y=v[0]*Math.sin(ya)+v[1]*Math.cos(ya);return[zoom*x,zoom*(v[2]*Math.cos(pi)-y*Math.sin(pi))]},L=(p,q,col=c.c,w=4)=>line(proj(p),proj(q),col,w),P=(pts,col,opacity=.2)=>path(pts.map(proj),col,col,opacity,2),T=(p,t,col=c.a)=>dot(proj(p),t,col),plane=(z,col)=>P([[-1.5,-1.5,z],[1.5,-1.5,z],[1.5,1.5,z],[-1.5,1.5,z]],col);
 if(e.kind==='space'){
 let v=p.variant||0;
 if(v===0){plane(0,c.a);if(idx>=1)[[-1,-1,0],[1,-1,0],[0,1,0]].forEach((q,i)=>T(q,'ABC'[i]));if(idx>=2)T([.4,.2,0],'D',c.c)}
 if(v===1){L([-1.7,0,0],[1.7,0,0],c.a);if(idx>=1)L([0,-1.7,1],[0,1.7,1],c.c);if(idx>=2)L([0,0,0],[0,0,1],c.b,3)}
 if(v===2||v===3){let t=60*R,q=[0,1.7*Math.cos(t),1.7*Math.sin(t)];L([-1.8,0,0],[1.8,0,0],c.ink,4);if(v===3||idx>=1)P([[-1.5,0,0],[1.5,0,0],[1.5,1.7,0],[-1.5,1.7,0]],c.a);if(v===3||idx>=2)P([[-1.5,0,0],[1.5,0,0],[1.5,q[1],q[2]],[-1.5,q[1],q[2]]],c.b);if(v===3&&idx>=1)P([[0,-.5,-.3],[0,1.9,-.3],[0,1.9,1.9],[0,-.5,1.9]],c.d,.12);if((v===3&&idx>=2)||idx===3){L([0,0,0],[0,1.7,0],c.c);L([0,0,0],q,c.c);let pts=[];for(let k=0;k<=30;k++)pts.push(proj([0,.6*Math.cos(t*k/30),.6*Math.sin(t*k/30)]));path(pts,'none',c.c,1,4,false)}}
 if(v===4){T([0,0,0],'V');if(idx>=1){P([[0,0,0],[1.7,0,0],[1.7,1.7,0],[0,1.7,0]],c.a);P([[0,0,0],[1.7,0,0],[1.7,0,1.7],[0,0,1.7]],c.b)}if(idx>=2)P([[0,0,0],[0,1.7,0],[0,1.7,1.7],[0,0,1.7]],c.c)}
 if(v===5){plane(0,c.a);if(idx>=1)plane(1,c.b);if(idx>=2)L([0,0,0],[0,0,1],c.c,4)}
 if(v===6){plane(0,c.a);if(idx>=1){let t=60*R;P([[-1.5*Math.cos(t),-1.5,-1.5*Math.sin(t)],[1.5*Math.cos(t),-1.5,1.5*Math.sin(t)],[1.5*Math.cos(t),1.5,1.5*Math.sin(t)],[-1.5*Math.cos(t),1.5,-1.5*Math.sin(t)]],c.b)}if(idx>=2)L([0,-1.8,0],[0,1.8,0],c.c,6)}
 }else{
 let V=[];for(let z=0;z<2;z++)for(let y=0;y<2;y++)for(let x=0;x<2;x++)V.push([x-.5,y-.5,z-.5].map(v=>v*2));[[0,1,3,2],[0,1,5,4],[1,3,7,5]].forEach((ids,i)=>P(ids.map(j=>V[j]),[c.a,c.b,c.c][i],.05));V.forEach((v,i)=>{for(let d of[1,2,4])if(!(i&d))L(v,V[i|d],c.ink,1.5)});T(V[0],'O');if(e.kind==='cubeangle'){if(idx>=1)L(V[0],V[3],c.b,6);if(idx>=2){L(V[0],V[7],c.c,6);L(V[3],V[7],c.d,5);T(V[3],'F',c.b);T(V[7],'V',c.c)}if(idx>=3){let u=[1/Math.sqrt(2),1/Math.sqrt(2),0],v=[1/Math.sqrt(3),1/Math.sqrt(3),1/Math.sqrt(3)],theta=Math.acos(u.reduce((s,x,i)=>s+x*v[i],0)),pts=[];for(let j=0;j<=30;j++){let t=j/30,point=u.map((x,i)=>V[0][i]+.8*(Math.sin((1-t)*theta)*x+Math.sin(t*theta)*v[i])/Math.sin(theta));pts.push(proj(point))}path(pts,'none',c.a,1,5,false)}}else{L(V[0],V[7],c.c,6);if(idx>=1)L(V[0],V[1],c.d,5);if(idx>=2)L(V[0],V[3],c.b,6);if(idx>=3)P([V[0],V[1],V[3]],c.b,.2)}}
} else if(['power','quotientpower','icycle'].includes(e.kind)){
 whole();let scale=e.kind==='power'?(p.variant===1?36:5.2):e.kind==='quotientpower'?5.2:2.7;
 // Las coordenadas se convierten al marco que usa el motor base: mantiene ejes y longitudes reales.
 let fs=(f.xmax-f.xmin)/2,k=fs/scale,pt=v=>v.map(x=>x*k),L=(p,q,col=c.c,w=4)=>line(pt(p),pt(q),col,w),T=(p,t,col=c.c)=>dot(pt(p),t,col),A=(r,aa,bb,col=c.c)=>arc([0,0],r*k,aa,bb,col,false),C=(r,col=c.b)=>circ([0,0],r*k,'none',col);
 L([-scale,0],[scale,0],c.ink,1);L([0,-scale],[0,scale],c.ink,1);txt(pt([scale*.9,-scale*.12]),'Re');txt(pt([scale*.1,scale*.91]),'Im');
 if(e.kind==='power'){let r=p.r,theta=p.theta,n=p.n,z=pol(r,theta),w=pol(r**n,theta*n);L([0,0],z,c.a);T(z,'z',c.a);legend.push(['z · Número inicial',c.a]);if(idx>=1){C(r**n,c.b);legend.push(['Circunferencia · Módulo de la potencia',c.b])}if(idx>=2){A(r**n,0,n*theta,c.d);T(w,'W',idx>=3?c.c:c.d);legend.push([idx===4?('W · Resultado = '+(p.variant===1?'27':'−4')):'W · Dirección de la potencia',c.c])}if(idx>=3)L([0,0],w,c.c,6);}
 if(e.kind==='quotientpower'){
  if(idx===0){L([0,0],[0,2],c.a);T([0,2],'N',c.a);L([0,0],[1,1],c.b);T([1,1],'D',c.b);legend.push(['N · Numerador: 2i',c.a],['D · Denominador: 1 + i',c.b])}
  if(idx===1){L([0,0],[1,1],c.b);T([1,1],'D',c.b);L([0,0],[1,-1],c.d);T([1,-1],'C',c.d);legend.push(['D · Denominador: 1 + i',c.b],['C · Conjugado: 1 − i',c.d])}
  if(idx>=2){L([0,0],[1,1],c.a);T([1,1],'z',c.a);legend.push(['z · Base simplificada: 1 + i',c.a])}
  if(idx>=3){L([0,0],[0,2],c.b,5);A(2,45,90,c.b);T([0,2],'Q',c.b);legend.push(['Q · Segunda potencia: 2i',c.b])}
  if(idx===4){L([0,0],[-4,0],c.c,6);A(4,90,180,c.c);T([-4,0],'W',c.c);legend.push(['W · Cuarta potencia: −4',c.c])}
 }
 if(e.kind==='icycle'){
  if(idx>=1){C(1,c.b);[[1,0],[0,1],[-1,0],[0,-1]].forEach((p,i)=>T(p,(i===0&&idx>=4)?'D':['1','i','−1','−i'][i],c.b));A(1,0,360,c.d)}
  if(idx>=2){L([0,0],[2,1],idx===5?c.c:c.a,idx===5?7:5);T([2,1],idx===5?'N = Z':'N',idx===5?c.c:c.a);legend.push([idx===5?'N = Z · Numerador y resultado: 2 + i':'N · Numerador: 2 + i',idx===5?c.c:c.a])}
  if(idx>=4){L([0,0],[1,0],c.b,5);legend.push(['D · Denominador: 1',c.b])}
  if(idx>=3)legend.push(['Potencias: i¹⁰ = −1; i¹⁵ = −i',c.d]);
 }

}
inner=inner.replace(/clip-path="url\(#scene-clip\)"/g,'');
if(e.kind==='symmetry'&&(a==='given'||a==='finish'))inner=inner.replace(/<line[^>]*stroke-dasharray="6 5"[^>]*\/>/g,'');
if(e.kind==='squares'&&!['side','finish'].includes(a))inner=inner.replace(/(>)(9)(<\/text>)/g,'$1b$3');
const complex=['power','quotientpower','icycle'].includes(e.kind),height=complex?610:490;
const legendSVG=legend.map(([label,color],i)=>`<text data-fixed="true" x="28" y="${520+i*30}" fill="${color}" font-size="19" font-family="DejaVu Sans,Arial,sans-serif">${esc(label)}</text>`).join('');
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 ${height}" data-plot-height="490" role="img" aria-label="${esc(st.title)}" style="background:${colors.bg||'#f8f9ff'}"><title>${esc(st.title)}</title>${inner}<g class="active-construction">${o.join('')}</g><g data-legend="true">${legendSVG}</g></svg>`;
let finalMetrics=base.metric;
if(e.kind==='symmetry')finalMetrics=[['Ejes de simetría',String([2,0,2,0][p.variant||0])]];
if(e.kind==='hexagon')finalMetrics=[['Lados del isósceles','DE = DH = s'],['Ángulo EDH','150°'],['Ángulo DHE','15°']];
if(e.kind==='bisector')finalMetrics=[['α','30°'],['O, Q, T','Colineales'],['β y x','No requieren valor único']];
if(e.kind==='harmonic')finalMetrics=[['Producto del ejemplo','24'],['Producto recíproco del ejemplo','24'],['Razón del ejemplo para CD','1/3']];
return{svg,metric:a==='finish'?finalMetrics:[],note:st.text};}
root.MateConstruction={build};})(typeof window==='undefined'?globalThis:window);
