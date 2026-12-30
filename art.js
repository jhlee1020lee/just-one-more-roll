(() => {
  'use strict';
  const ages = [
    [5,7,10], [12,14,16], [19,21,24], [27,32,35], [39,42,46], [49,51,54],
    [57,61,64], [66,68,72], [13,45,80], [18,38,76], [22,50,82], [9,37,78],
    [47,53,55], [59,63,67]
  ];
  const address = new Map();
  ages.forEach((line,i) => line.forEach((age,row) => address.set(age, ['abcdefghijklmn'[i],row])));
  const locations = [[5,7,10,12,14,16,19,21,24],[27,32,35,39,42,46,49,51,54],[57,61,64,66,68,72,47,53,55],[59,63,67,13,45,80,18,38,76],[22,50,82,9,37,78,100,101,102]];
  const views = new Map();
  locations.forEach((ages,i)=>ages.forEach((age,j)=>views.set(age,['before-'+'abcde'[i],Math.floor(j/3),j%3])));
  function before(age,s) {
    if(globalThis.Bonds?.isEvent(age,s))return globalThis.Bonds.before(s,age);
    if(age===61&&s?.origin?.walk)return ['auction'];
    if(age!==4)return views.get(age);
    const side=(s?.seed>>>11)&1;
    return s?.origin?.growth?.winter?['snow',0,side]:['bud',2,1+side];
  }
  const reprints = {7:'bows',12:'race',19:'college',24:'savings',27:'customers',32:'tripod',35:'desks'};
  const booth = [['68'],['h',1,0],['h',1,1],['o',0,0],['h',1,2],['o',0,1]];
  const objects = [['o',1,0],['o',2,0],['o',2,1],['o',2,2]];
  const box = ['o',1,1];
  function keepsake(s) {
    const [age,bonus]=s.bonus||[];
    if(age===27&&bonus){
      const r=s.history.find(x=>x.age===59&&x.kind==='follow');
      return ['reunion',0,r?.band??1];
    }
    if(age===24)return ['reunion',1,bonus];
    if(age===27)return ['reunion',1,2];
    if(age===32)return ['reunion',2,bonus];
    if(age===35&&!bonus)return ['reunion',2,2];
    return box;
  }
  function at(s,r) {
    if(r.src) return r.src;
    if(globalThis.Bonds?.isEvent(r.age,s))return globalThis.Bonds.photo(s,r);
    const band=r.band??((r.face-1)>>1);
    const first = s.history.find(item => item.kind === 'start');
    if(s.origin?.walk){
      // Use the next illustration for each repeat of the same outcome.
      // Decide from the visible roll history, even on a discarded photo.
      const repeat=r.rolls?.slice(0,-1).filter(n=>((n-1)>>1)===band).length||0;
      if(r.age===14){
        if(!band)return repeat===3?['terminal',2,2]:['coinpurse',0,repeat];
        if(repeat)return ['coinpurse',band,repeat-1];
      }
      if(r.age===4&&repeat){
        const winter=s.origin.growth.winter;
        if(repeat===1)return ['retake',winter?2:1,band];
        return [winter?'mittens':'puddles',repeat-1,band];
      }
      if(repeat&&reprints[r.age])return [reprints[r.age],band,repeat-1];
      if(r.age===13)return [['deskmates','retake','puddles','mittens'][repeat],0,band];
      if(r.age===21&&((repeat+(s.seed>>>4))%2))return ['returnsheet',1,band];
      if(r.age===57||r.age===59||r.age===61)return ['autumndays',(r.age-57)/2,band];
      if(r.age===64&&s.origin.growth?.newsreel)return ['matinee',repeat%2,band];
      if(r.age===46){
        if(s.road?.job===9&&s.road.first===46){
          return repeat?['weekend',band,repeat-1]:['smallstage',2,band];
        }
        const n=globalThis.Story.marketView(s,repeat);
        if(n)return ['weekend',band,n-1];
      }
      if(r.age===45)return ['deskmates',1,band];
      if(r.age===80){
        if(!band)return first?.band===0&&repeat%2?['deskmates',2,0]:['returnsheet',0,1];
        if(first?.band===0)return ['returnsheet',0,0];
        if(first?.band===2)return repeat%2?['returnsheet',0,2]:['deskmates',2,2];
        return ['deskmates',2,1];
      }
    }
    if(r.age===4) {
      const result=r.band??((r.face-1)>>1);
      if(s.origin?.growth?.winter)return ['snow',Math.floor((2+result)/3),(2+result)%3];
      return ['rain',0,result];
    }
    if (r.age === 68) return booth[r.face-1];
    if (r.age === 13 && !band) return ['13'];
    if (r.age === 38 && !band && first?.band !== 0) return ['38'];
    // Only one childhood letter contains a drawing of a house.
    if (r.age === 78 && band === 1 && first && first.band !== 1) return ['l',2,2];
    if (r.age === 80 && band) return first?.band === 0 ? ['80'] : ['i',2,first?.band || band];
    return [...address.get(r.age),band];
  }
  // Keep the crop with the image address. The full scene, prints in the
  // album and exported postcard all use the very same part of the sheet.
  const focus=[[1,.5,.5],[1.14,.32,.45],[1.08,.84,.18],[1.18,.57,.62]];
  function crop([,row,col,view=0]){
    const size=row==null?1:1/3.075;
    const offset=i=>i==null?0:(1-size)*[.006,.5,.994][i];
    const [zoom,fx,fy]=focus[view]||focus[0],w=size/zoom;
    return [offset(col)+(size-w)*fx,offset(row)+(size-w)*fy,w];
  }
  function print(s,r) {
    const source=at(s,r);
    if(!s.origin?.walk||!r.rolls||r.rolls.length<2)return source;
    let count=0;
    for(let i=0;i<r.rolls.length-1;i++){
      const face=r.rolls[i];
      const prev=at(s,{...r,face,band:(face-1)>>1,rolls:r.rolls.slice(0,i+1)});
      if(prev.join('/')===source.join('/'))count++;
    }
    if(!count)return source;
    return [source[0],source[1],source[2],count];
  }
  function url(key) {
    const path = 'art/' + key + '.webp';
    return globalThis.AlbumAssets?.[path] || path;
  }
  function paint(src, label='') {
    const key=src[0];
    const [x,y,w]=crop(src);
    const size=100/w;
    const offset = w===1 ? '' : ';background-size:'+size+'% '+size+'%;background-position:' + (100*x/(1-w)) + '% ' + (100*y/(1-w)) + '%';
    const alt = label ? 'role="img" aria-label="' + label.replaceAll('"','&quot;') + '"' : 'aria-hidden="true"';
    return '<span class="painting" ' + alt + ' style="background-image:url(' + url(key) + ')' + offset + '"></span>';
  }
  const seen = new Map();
  function preload(list) {
    for (const [key] of list) {
      if (seen.has(key)) continue;
      const img = new Image();
      img.src = url(key);
      seen.set(key,img);
      if (seen.size > 8) seen.delete(seen.keys().next().value);
    }
  }
  function prepare(s,age) {
    if (!age) return;
    const past=age===s.age?s.draft?.rolls||[]:[];
    const next=face=>at(s,{age,face,rolls:[...past,face]});
    // Future relationship outcomes may need a meeting not yet in the album.
    if(globalThis.Bonds?.isEvent(age,s)){
      const frames=[before(age,s)];
      if(age===s.age)for(let face=1;face<=6;face++)frames.push(next(face));
      preload(frames);return;
    }
    preload([before(age,s),...[1,2,3,4,5,6].map(next)]);
  }
  globalThis.Art = {at,print,crop,paint,prepare,preload,objects,box,keepsake,before,url};
})();
