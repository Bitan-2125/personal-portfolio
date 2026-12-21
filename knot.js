// A trefoil swept by rings of points. The depth grid hides the back of each strand.
(() => {
 const canvas=document.getElementById('knot'),ctx=canvas.getContext('2d'),control=document.getElementById('motion');
 const {sin,cos,PI,hypot}=Math, tau=2*PI;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let seed=729;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const points=[];
 const curve=t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-1.15*sin(3*t)];
 function unit(x,y,z){const d=hypot(x,y,z);return [x/d,y/d,z/d]}
 function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
 for (let j=0;j<448;j++){
   const t=tau*j/448,c=curve(t);
   const tangent=unit(cos(t)+4*cos(2*t),-sin(t)+4*sin(2*t),-3.45*cos(3*t));
   const u=unit(tangent[1],-tangent[0],0),v=cross(tangent,u);
   for(let k=0;k<78;k++){
    const a=tau*k/78+2*t+.22*sin(t*3),r=.716+.04*cos(3*t);
    const n=u.map((s,i)=>s*cos(a)+v[i]*sin(a));
    points.push([...c.map((s,i)=>s+r*n[i]),...n,.84+.32*random()]);
   }
 }
 const dust=Array.from({length:275},()=>[(random()-.5)*8.45,(random()-.5)*6.55,(random()-.5)*4,random()]);
 let w,h,dpr,drag=null,rotation=0,playing=!reduced.matches,visible=true,raf,prev=0;
 const screen=new Float32Array(points.length*4);
 function render(){
  if(!w||!h)return;
  const dark=document.documentElement.dataset.theme==='dark';
  ctx.clearRect(0,0,w,h);
  const a=.12+.30*sin(rotation), beta=.24+.10*sin(rotation*1.3),theta=-.38+rotation*.56;
  const ca=cos(a),sa=sin(a),cb=cos(beta),sb=sin(beta),ct=cos(theta),st=sin(theta);
  const basis=[ct*ca-st*sb*sa,-st*cb,ct*sa+st*sb*ca,st*ca+ct*sb*sa,ct*cb,st*sa-ct*sb*ca,-cb*sa,sb,cb*ca];
  let minX=9,minY=9,maxX=-9,maxY=-9;
  for(let i=0;i<points.length;i++){
    const p=points[i],j=i*4;
    const x=p[0]*basis[0]+p[1]*basis[1]+p[2]*basis[2],y=p[0]*basis[3]+p[1]*basis[4]+p[2]*basis[5];
    screen[j]=x;screen[j+1]=y;screen[j+2]=p[0]*basis[6]+p[1]*basis[7]+p[2]*basis[8];
    screen[j+3]=p[3]*basis[6]+p[4]*basis[7]+p[5]*basis[8];
    minX=Math.min(x,minX);maxX=Math.max(x,maxX);minY=Math.min(y,minY);maxY=Math.max(y,maxY);
  }
  const scale=Math.min(w*.80/(maxX-minX),h*.805/(maxY-minY));
  const ox=w*.5-(minX+maxX)*scale*.5,oy=h*.49-(minY+maxY)*scale*.5;
  const step=scale*.087,cols=Math.ceil(w/step)+3,grid=new Float32Array(cols*(Math.ceil(h/step)+3)).fill(-9);
  for(let j=0;j<screen.length;j+=4){
    const x=screen[j]=ox+screen[j]*scale,y=screen[j+1]=oy+screen[j+1]*scale;
    const key=Math.floor(x/step)+cols*Math.floor(y/step);
    grid[key]=Math.max(grid[key],screen[j+2]);
  }
  ctx.fillStyle=dark?'#83abff':'#1647ff';
  for(const [x,y,z,r] of dust){
    ctx.globalAlpha=.18+.52*r;
    const size=(.45+r*.95)*dpr;
    ctx.fillRect(w*.50+(x*ca+z*sa)*scale,h*.5+(y+.2*sin(a+x))*scale,size,size);
  }
  const factor=Math.max(.62,scale/dpr/62)*dpr;
  for(let i=0;i<points.length;i++){
    const j=i*4,x=screen[j],y=screen[j+1],z=screen[j+2],nz=screen[j+3];
    const key=Math.floor(x/step)+cols*Math.floor(y/step);
    const diff=Math.max(grid[key],grid[key+1],grid[key-1],grid[key+cols],grid[key-cols])-z;
    if(diff>.55)continue;
    const depth=Math.max(.2,Math.min(1,.67+z*.165));
    const size=(1.53+.67*depth)*points[i][6]*factor;
    const alpha= Math.min(1,(.57+.53*depth)*(1-.34*Math.abs(nz)));
    ctx.globalAlpha=alpha*(diff>.34?.5:1);
    ctx.fillRect(x-size/2,y-size/2,size,size);
  }
  ctx.globalAlpha=1;
 }
 function size(){
  dpr=Math.min(devicePixelRatio||1,2);
  w=canvas.width=Math.round(canvas.clientWidth*dpr);h=canvas.height=Math.round(canvas.clientHeight*dpr);render();
 }
 function frame(t){
  if(!playing||!visible||drag||document.hidden)return;
  if(t-prev>39){rotation+=Math.min(t-prev,60)*.000095;prev=t;render()}
  raf=requestAnimationFrame(frame);
 }
 function sync(){
  cancelAnimationFrame(raf);prev=performance.now();raf=requestAnimationFrame(frame);
  control.innerHTML=icon(playing?'pause':'play');
  control.title=playing?'Pause animation':'Play animation';control.setAttribute('aria-label',control.title);
 }
 control.onclick=()=>{playing=!playing;sync()};
 canvas.onpointerdown=e=>{drag=[e.clientX,rotation];canvas.setPointerCapture(e.pointerId);sync()};
 canvas.onpointermove=e=>{if(drag){rotation=drag[1]+(e.clientX-drag[0])*.014;render()}};
 canvas.onlostpointercapture=()=>{drag=null;sync()};
 new ResizeObserver(size).observe(canvas);
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
 document.addEventListener('visibilitychange',sync);
 window.addEventListener('palette',render);
 reduced.addEventListener('change',()=>{playing=!reduced.matches;sync()});
 size();sync();
})();
