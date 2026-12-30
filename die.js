(() => {
  'use strict';
  // Coordinates in die widths. Positive z points towards the reader.
  const PI=Math.PI;
  const hits=[86,420,690,880,1030,1150];
  const rest=1190, hold=470, quick=1.85;
  const align=[null,[0,0],[-PI/2,0],[0,-PI/2],[0,PI/2],[PI/2,0],[0,PI]];
  const sides=[
    {face:1, n:[0,0,1],u:[1,0,0],v:[0,1,0]},
    {face:6, n:[0,0,-1],u:[-1,0,0],v:[0,1,0]},
    {face:2, n:[0,-1,0],u:[1,0,0],v:[0,0,1]},
    {face:5, n:[0,1,0],u:[1,0,0],v:[0,0,-1]},
    {face:3, n:[1,0,0],u:[0,0,-1],v:[0,1,0]},
    {face:4, n:[-1,0,0],u:[0,0,1],v:[0,1,0]}
  ];
  const dots=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  const corners=[];
  for(const x of [-.405,.405]) for(const y of [-.405,.405]) for(const z of [-.405,.405]) corners.push([x,y,z]);
  const lerp=(a,b,t)=>a+(b-a)*t;
  const clip=t=>Math.min(1,Math.max(0,t));
  function rotation(x,y,z) {
    const a=Math.cos(x), b=Math.sin(x), c=Math.cos(y), d=Math.sin(y), e=Math.cos(z), f=Math.sin(z);
    return ([i,j,k])=>{
      const u=i*c+k*d, v=i*b*d+j*a-k*b*c;
      return [u*e-v*f,u*f+v*e,-i*a*d+j*b+k*a*c];
    };
  }
  // Regular ballistic arcs end on the recorded wood impacts. Small contacts
  // reverse the tilt as the last edge falls flat, without swapping the pips.
  function pose(face,time,variant=0,startFace=5) {
    const ms=Math.max(0,Math.min(rest,time));
    const [x,y]=align[face];
    const [x0,y0]=align[startFace];
    const spin=(variant%2===0?1:-1);
    const yaw=-.14+(variant%9-4)*.019;
    const frames=[
      [0,0,0,0,0,0], [86,-.205,.028,.123,-.1,.07],
      [420,-.035,.019,.581,.04,-.14],[690,.049,.032,.835,-.025,.065],
      [880,.088,.015,.967,.16,.16],[1030,.076,.022,1.008,-.07,-.082],
      [1150,.078,.020,1,.017,.025],[rest,.078,.020,1,0,0]
    ];
    let i=0;
    while(i<frames.length-2 && ms>frames[i+1][0]) i++;
    const a=frames[i],b=frames[i+1],t=clip((ms-a[0])/(b[0]-a[0]));
    const u=i===0||i>=3?t*t*(3-2*t):t;
    const height=[.115,.435,.225,.092,.03,.012,0][i]*4*t*(1-t);
    const phase=lerp(a[3],b[3],u);
    const rx=lerp(x0,x+2*PI*spin,phase);
    const ry=lerp(y0,y+4*PI,phase);
    const tiltX=lerp(a[4],b[4],u)*spin;
    const tiltY=lerp(a[5],b[5],u);
    const orient=rotation(rx,ry,0);
    const view=rotation(.215+tiltX,-.135+tiltY,yaw+(1-phase)*(.7*spin-1.0)*phase*2.8);
    const turn=v=>view(orient(v));
    return {
      dx:-spin*lerp(a[1],b[1],u), dy:lerp(a[2],b[2],u),height,turn,
      faces:sides.map(s=>({face:s.face,n:turn(s.n),u:turn(s.u),v:turn(s.v)}))
        .filter(s=>s.n[2]>.002).sort((a,b)=>a.n[2]-b.n[2])
    };
  }
  function hull(points) {
    const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
    function half(points) {
      const out=[];
      for(const point of points) {
        while(out.length>=2 && cross(out[out.length-2],out[out.length-1],point)<=0) out.pop();
        out.push(point);
      }
      out.pop();
      return out;
    }
    const sorted=points.sort((a,b)=>a[0]-b[0] || a[1]-b[1]);
    return [...half(sorted),...half(sorted.reverse())];
  }
  function draw(canvas,state) {
    const dim=canvas.width;
    const ctx=canvas.getContext('2d');
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,dim,dim);
    const k=dim/2.3;
    ctx.setTransform(k,0,0,k,dim/2,dim/2);
    const {turn,faces,height}=state;
    const pts=corners.map(turn);
    const span=Math.max(...pts.map(pt=>pt[1]))+.095;
    const bottom=.59, lift=(span-bottom)*.47+height;
    ctx.save();
    ctx.translate(.065+.12*height,bottom-.109);
    ctx.scale(1+.6*height,.35+.5*height);
    const shade=ctx.createRadialGradient(0,0,.06,0,0,.73);
    shade.addColorStop(0,'rgba(17,22,20,'+(.54-height*.68)+')');
    shade.addColorStop(.58,'rgba(20,24,20,'+(.31-height*.48)+')');
    shade.addColorStop(1,'rgba(23,24,23,0)');
    ctx.fillStyle=shade;
    ctx.fillRect(-.78,-.78,1.56,1.56);
    ctx.restore();
    ctx.translate(0,-lift);
    const body=hull(pts);
    const ivory=ctx.createLinearGradient(-.23,-.51,.18,.6);
    ivory.addColorStop(0,'#ffffef');ivory.addColorStop(.34,'#e4c187');ivory.addColorStop(.84,'#c29359');ivory.addColorStop(1,'#8b5f36');
    ctx.beginPath();
    for(const [x,y] of body) ctx.lineTo(x,y);
    ctx.closePath();ctx.lineWidth=.19;ctx.lineJoin='round';
    ctx.strokeStyle=ivory;ctx.stroke();ctx.fillStyle=ivory;ctx.fill();
    for(const {n,u,v,face} of faces) {
      ctx.save();
      const l=clip(.25+.71*n[2]-.32*n[1]-.21*n[0]);
      const col=(a,b,s=0)=>Math.round(lerp(a,b,clip(l+s)));
      const tint=(s)=>'rgb('+col(177,255,s)+','+col(124,250,s)+','+col(73,222,s)+')';
      ctx.transform(u[0],u[1],v[0],v[1],n[0]*.495,n[1]*.495);
      const fill=ctx.createLinearGradient(-.53,-.41,.48,.51);
      fill.addColorStop(0,tint(.14));fill.addColorStop(1,tint(-.12));
      ctx.fillStyle=fill;
      ctx.beginPath();
      ctx.roundRect(-.465,-.465,.93,.93,.096);
      ctx.fill();
      ctx.lineWidth=.012;ctx.strokeStyle=tint(.055);ctx.stroke();
      for(const p of dots[face]) {
        const px=(p%3-1)*.25, py=(Math.floor(p/3)-1)*.25;
        const r=face===1?.128:.079;
        ctx.beginPath();ctx.arc(px,py+.009,r+.007,0,PI*2);
        ctx.fillStyle='rgba(255,252,231,.68)';ctx.fill();
        const pip=ctx.createLinearGradient(px,py-r,px+.021,py+r);
        pip.addColorStop(0,face===1?'#762911':'#111f24');
        pip.addColorStop(1,face===1?'#c94b2e':'#324c4b');
        ctx.beginPath();ctx.arc(px,py,r,0,PI*2);ctx.fillStyle=pip;ctx.fill();
      }
      ctx.restore();
    }
  }
  function frame(node,face,time,variant,startFace) {
    const poseNow=pose(face,time,variant,startFace), stage=node.parentElement;
    const travel=Math.min(stage.clientWidth,stage.clientHeight*1.65);
    const x=poseNow.dx*travel, y=poseNow.dy*stage.clientHeight;
    node.style.transform='translate3d('+x+'px,'+y+'px,0)';
    draw(node.querySelector('canvas'),poseNow);
  }
  function cast(node,face,variant,reduced,speed=1) {
    if(!node || reduced) return Promise.resolve();
    return new Promise(resolve=>{
      const start=performance.now();
      const startFace=Number(node.querySelector('canvas').dataset.value);
      let stopped=0;
      const tick=now=>{
        const ms=(now-start)*speed;
        if(!stopped) frame(node,face,ms,variant,startFace);
        if(ms>=rest) {
          if(!stopped) {
            stopped=now;
            node.dataset.face=face;
            node.querySelector('canvas').dataset.value=face;
            node.classList.add('settled');
          }
          if((now-stopped)*speed>=hold) {resolve();return;}
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
  function paint(scope) {
    for(const canvas of scope.querySelectorAll('canvas[data-value]')) {
      const value=Number(canvas.dataset.value);
      const variation=Number(canvas.dataset.variant)||0;
      draw(canvas,pose(value,rest,variation));
    }
  }
  globalThis.Die={draw,paint,pose,cast,rest,hold,hits,quick};
})();
