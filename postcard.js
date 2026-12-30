(() => {
  'use strict';

  // Index into the real album. No roll, scheduling or hidden scene lookup.
  function selection(s,all) {
    const chosen=[];
    const pick=i=>{if(i>=0&&chosen.length<4&&!chosen.includes(i))chosen.push(i);};
    pick(all.findIndex(r=>r.kind==='start'));
    pick(all.findIndex(r=>r.kind==='end'));
    if(!all.some(r=>r.kind==='end'))pick(all.length-1);
    const people=all.map((r,i)=>({r,i})).filter(({r})=>r.kind==='bond' && r.age>21);
    const rerolled=people.filter(({r})=>r.rolls.length>1);
    const closest=rerolled.length?rerolled:people;
    if(closest.length)pick(closest[Math.floor((closest.length-1)/2)].i);
    pick(all.findIndex(r=>r.age===s.offers?.[s.job] && r.kind==='base'));
    pick(all.findIndex(r=>r.age===4));
    for(let i=0;i<all.length&&chosen.length<4;i++)pick(i);
    return chosen.sort((a,b)=>a-b);
  }

  function exchange(positions,pos,next,count) {
    if(!Number.isInteger(pos)||pos<0||pos>=positions.length||
        !Number.isInteger(next)||next<0||next>=count||positions.includes(next))return positions;
    return positions.map((old,i)=>i===pos?next:old).sort((a,b)=>a-b);
  }

  // The shareable image deliberately excludes the editable character name,
  // all identifiers and any information from local storage.
  const geometry=[[49,148,-.022],[552,145,.021],[50,553,.016],[551,556,-.019]];
  const size=1080, height=1080, width=480, frameHeight=374;
  async function load(src) {
    const img=new Image();
    img.src=globalThis.Art.url(src);
    await img.decode();
    return img;
  }
  function photo(c,img,source,x,y,w,h) {
    const [u,v,k]=globalThis.Art.crop(source);
    const sx=u*img.naturalWidth,sy=v*img.naturalHeight;
    const sw=k*img.naturalWidth,sh=k*img.naturalHeight;
    const crop=Math.min(sw/w,sh/h);
    c.drawImage(img,sx+(sw-crop*w)/2,sy+(sh-crop*h)/2,crop*w,crop*h,x,y,w,h);
  }
  function texture(c){
    const tile=document.createElement('canvas');
    tile.width=151;tile.height=153;
    const ctx=tile.getContext('2d'),pixels=ctx.createImageData(tile.width,tile.height);
    let n=1704;
    for(let i=0;i<pixels.data.length;i+=4){
      n=(Math.imul(1664525,n)+1013904223)>>>0;
      const v=n>>>24;
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=v>127?255:0;
      pixels.data[i+3]=Math.abs(v-128)*.135;
    }
    ctx.putImageData(pixels,0,0);
    c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(0,0,size,height);
  }
  function lines(c,text,maxWidth) {
    const words=text.trim().split(/\s+/);
    let best=[text],score=Infinity;
    if(c.measureText(text).width<=maxWidth)return best;
    for(let i=1;i<words.length;i++){
      const split=[words.slice(0,i).join(' '),words.slice(i).join(' ')];
      const widths=split.map(line=>c.measureText(line).width);
      const diff=Math.abs(widths[0]-widths[1]);
      if(Math.max(...widths)<=maxWidth&&diff<score){best=split;score=diff;}
    }
    return best;
  }
  async function paint(canvas,{title,years,closing,items,lang}){
    const images=await Promise.all(items.map(item=>load(item.src[0])));
    const labels=items.map(item=>item.title+' '+item.age).join(' ');
    try {
      await Promise.all([document.fonts.load('400 60px Pen',title+' '+labels),
        document.fonts.load('400 32px Label',years+' '+labels),document.fonts.load('700 38px Page',closing)]);
    }catch{/* Browser fallback fonts keep the memento usable. */}
    canvas.width=size;canvas.height=height;
    const c=canvas.getContext('2d');
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    const cover=c.createRadialGradient(300,140,20,380,130,1040);
    cover.addColorStop(0,'#285876');cover.addColorStop(.7,'#163950');cover.addColorStop(1,'#102c41');
    c.fillStyle=cover;c.fillRect(0,0,size,height);
    c.save();
    c.translate(54,103);c.rotate(-.034);
    c.font=(lang==='ko'?'95px':'85px')+' Pen, cursive';
    const first=lang==='ko'?'인생은':'Just One';
    c.fillStyle='#fff6e1';c.fillText(first,0,0,290);
    const start=Math.min(290,c.measureText(first).width)+21;
    c.fillStyle='#ffdd8d';
    const rest=title.slice(first.length).trim();
    c.fillText(rest,start,0,675-start);
    const end=start+Math.min(c.measureText(rest).width,675-start);
    c.beginPath();c.moveTo(start+15,18);c.quadraticCurveTo((start+end)/2,5,end,14);
    c.quadraticCurveTo((start+end)/2,11,start+15,18);c.fill();
    c.restore();
    c.textAlign='right';c.font='400 39px Label, sans-serif';c.fillStyle='#fff6e6';c.fillText(years,1020,95,295);
    geometry.forEach(([x,y,a],i)=>{
      c.save();
      c.translate(x+width/2,y+frameHeight/2);c.rotate(a);c.translate(-width/2,-frameHeight/2);
      c.shadowColor='rgba(2,15,26,.4)';c.shadowBlur=16;c.shadowOffsetY=8;
      c.fillStyle='#fff7df';c.fillRect(0,0,width,frameHeight);
      c.shadowColor='transparent';c.shadowBlur=c.shadowOffsetY=0;
      photo(c,images[i],items[i].src,12,12,width-24,286);
      const item=items[i];
      c.textAlign='left';c.fillStyle='#8c3926';c.font='400 45px Pen, cursive';
      const tag=Math.min(140,c.measureText(item.age).width);
      c.fillText(item.age,24,349,140);
      const left=tag+50;
      c.fillStyle='#1d3040';c.font='400 44px Pen, cursive';
      c.fillText(item.title,left,349,width-20-left);
      c.restore();
    });
    c.textAlign='center';c.fillStyle='#fff5dd';
    let split;
    for(let fs=35;fs>=22;fs--){
      c.font='700 '+fs+'px Page, serif';
      split=lines(c,closing,965);
      if(split.every(line=>c.measureText(line).width<=965))break;
    }
    split.forEach((line,i)=>c.fillText(line,size/2,split.length===1?1015:988+48*i,968));
    texture(c);
  }
  globalThis.Postcard={selection,exchange,paint,geometry,size,width,frameHeight};
})();
