(() => {
  'use strict';

  // A kept record contains every roll, so we can look back without playing
  // the turn again, advancing the random stream or committing another route.
  function sequence(s, r) {
    const lost = s.miss?.[0] === r.age, box = s.extraLost?.[0] === r.age;
    let spent = 0;
    return r.rolls.map((face,i) => {
      const cost = i ? 2 ** (i-1) : 0;
      const before = r.before - spent;
      spent += cost;
      const crossed = age => before >= age && before - cost < age;
      const shot = {...r,face,band:(face-1)>>1,rolls:r.rolls.slice(0,i+1),last:r.before-spent};
      if (r.kind === 'bond') shot.bond = globalThis.Bonds.result(s,r.age,face);
      // The score is for the final result. Earlier throws don't carry it.
      const kept = i === r.rolls.length-1;
      if (!kept) delete shot.to;
      const cumulative=globalThis.Life.lifespan(s)-shot.last;
      return {shot,cost,spent,cumulative,kept,promise:lost && crossed(s.goal),box:box && crossed(74)};
    });
  }
  const changed = s => s.history.filter(r=>r.rolls.length>1);
  const spent = s => globalThis.Life.lifespan(s)-s.last;
  const complete = s => s?.stage === 'done' && (!s.origin || s.origin.page === 'end');
  const photo = r => !!r && Array.isArray(r.rolls)
    && r.rolls.length>0 && r.rolls.length<=4 && r.rolls.at(-1)===r.face
    && r.rolls.every(n=>Number.isInteger(n) && n>0 && n<7)
    && Number.isInteger(r.before) && Number.isInteger(r.last);
  // Optional chapters did not exist in earlier saves. When present,
  // validate them before a renderer indexes a caption or an illustration.
  const venue=v=>v==null||['vinyl','screening','flowerstand'].includes(v);
  const elective=v=>['bike','paper','camera'].includes(v);
  const club=v=>['bakery','relay','play'].includes(v);
  const opening=v=>v==null||['morning','rain','timer'].includes(v);
  function validYear(y){
    if(!Number.isInteger(y?.age)||y.age<1)return false;
    if(y.study!=null)return globalThis.Paths.validStudy(y);
    if(y.club!=null)return club(y.club)&&y.cause===17&&[0,1].includes(y.choice);
    if(y.school!=null)return elective(y.school)&&y.cause===15&&[0,1].includes(y.choice);
    if(y.idea!=null)return [10,14,16].includes(y.idea)&&(
      (y.age===26&&y.cause===24&&[1,2].includes(y.path))||
      (y.age===29&&y.cause===26&&y.path===40)||
      (y.age===62&&y.cause===26&&y.path===13&&y.idea===10));
    if(y.newsreel!=null)return y.newsreel===true&&y.age===69&&y.cause===64&&[28,29,30].includes(y.path);
    if(y.mailed!=null&&(y.mailed!==true||y.bond!=='quiet'))return false;
    if(y.reprise!=null){
      if(!Number.isInteger(y.reprise)||y.reprise<0)return false;
      if(y.bond==='records'||y.bond==='photowalk')return y.reprise<=4;
      return ['beach','eraser','fence','cups'].includes(y.bond)&&y.reprise<=2&&y.reprise===y.cast?.[0];
    }
    if(y.venue!=null&&!venue(y.venue))return false;
    if(y.date!=null&&(!y.venue || !(y.bond==='windows'?[2,4]:y.bond==='late'?[5]:[]).includes(y.date)))return false;
    return true;
  }
  function playable(s) {
    const story=globalThis.Story.ko;
    if (!s || !Number.isInteger(s.id) || !story.threads[s.id]
        || !Number.isInteger(s.last) || s.goal!==story.threads[s.id][3]
        || (s.road?.people===2 && (!s.road.calendar || typeof s.road.calendar!=='object'))
        || !['행복','재산','관계'].every(k=>Number.isInteger(s.totals?.[k]))
        || !Array.isArray(s.offers) || s.offers.length!==2
        || !s.offers.every(age=>story.groups[2].some(row=>row[0]===age))) return false;
    function event(age,kind) {
      if (!Number.isInteger(age) || age<1) return false;
      if (kind==='base') return age===4 || story.groups.some(group=>group.some(row=>row[0]===age));
      if (kind==='bond') return globalThis.Bonds.isEvent(age,s);
      if (kind==='follow') return story.adds.some(row=>row[2]===age);
      const i=['start','mid','end'].indexOf(kind);
      return i>=0 && age===story.threads[s.id][i+1];
    }
    if (!Array.isArray(s.history) || !s.history.every(r=>photo(r) && event(r.age,r.kind))
        || !Array.isArray(s.queue) || !s.queue.every(q=>Array.isArray(q) && event(q[0],q[1]))) return false;
    // Older saves can lack the entire childhood, growth, or career route.
    const o=s.origin, g=o?.growth;
    if (o!=null) {
      const step=['birth','hundred','nine','first','held','two','three','play','epilogue','farewell','end'].indexOf(o.page);
      if (step<0 || (step>=4 && ![0,1,2].includes(o.item)) || (step>=8 && s.stage!=='done')) return false;
      const w=o.walk;
      if(w?.kites!=null&&w.kites!=='yarn'&&typeof w.kites!=='boolean')return false;
      if([w?.nextClub,w?.photoClub].some(flag=>flag!=null&&typeof flag!=='boolean'))return false;
      if(w?.seen!=null&&(!Number.isInteger(w.seen)||w.seen<0||w.seen>15))return false;
      for(const cast of [w?.lastCast,w?.olderCast]){
        if(cast!=null&&(!Array.isArray(cast)||cast.length!==6||
            !cast.every(i=>Number.isInteger(i)&&i>=0&&i<=2)))return false;
      }
      if (w!=null&&(!g || typeof w!=='object' || Array.isArray(w) || !venue(w.venue) || !venue(w.avoid)
          || (w.reach!=null&&!['call','photo'].includes(w.reach)) || (w.visit!=null&&w.visit!==0&&w.visit!==1)))return false;
      if (g!=null && (!Number.isInteger(g.through) || !g.picks || typeof g.picks!=='object'
        || !Object.values(g.picks).every(n=>n===0 || n===1)
        || !opening(g.opening) || !opening(g.older?.opening)
        || (g.summer!=null && !['radio','tabby','garden'].includes(g.summer))
        || (g.club!=null && !club(g.club))
        || (g.teen!=null && !elective(g.teen)) || (g.newsreel!=null && typeof g.newsreel!=='boolean')
        || (g.years!=null && (!Array.isArray(g.years) || !g.years.every(validYear))))) return false;
    }
    if (s.stage==='done') return s.history.some(r=>r.kind==='start');
    if (s.stage==='career') return s.job===null;
    if (!event(s.age,s.kind) || !Array.isArray(s.rolls)) return false;
    if (s.stage==='ready') return !s.draft && !s.rolls.length;
    const d=s.draft;
    return s.stage==='rolled' && photo(d) && d.age===s.age && d.kind===s.kind && d.last===s.last
      && d.rolls.length===s.rolls.length && d.rolls.every((n,i)=>n===s.rolls[i]);
  }
  const completeBook = b => b && Number.isSafeInteger(b.id) && b.id>0 && playable(b.state)
    && complete(b.state) && b.state.history.some(r=>r.kind==='start');
  const capacity=6;
  function collection(storage) {
    // Pass a storage accessor: in a restricted iframe even reading the
    // localStorage property can throw. Never overwrite an unreadable shelf.
    const inspect=()=>{
      try {
        const raw=storage().getItem('onemoreroll.v03.albums');
        const entries=raw===null?[]:JSON.parse(raw);
        if (Array.isArray(entries)) {
          const seen=new Set();
          const books=entries.filter(b=>{
            if (!completeBook(b) || seen.has(b.id)) return false;
            seen.add(b.id);
            return true;
          });
          return {books,readOnly:books.length!==entries.length};
        }
      } catch { /* No local storage in this browsing context. */ }
      return {books:[],readOnly:true};
    };
    const read=()=>{
      const {books,readOnly}=inspect();
      return readOnly?null:books;
    };
    const write=books=>{
      try {
        const store=storage();
        const raw=JSON.stringify(books);
        store.setItem('onemoreroll.v03.albums',raw);
        return store.getItem('onemoreroll.v03.albums')===raw;
      } catch { return false; }
    };
    const same=(books,state)=>state && books?.find(b=>b.state.seed===state.seed&&JSON.stringify(b.state)===JSON.stringify(state));
    function add(state,lifted) {
      const books=read();
      if (!books) return 'unavailable';
      if (same(books,state)) return 'exists';
      if (books.length>=capacity) return 'full';
      const book={id:Math.max(0,...books.map(b=>b.id))+1,state,lifted:!!lifted};
      if (!completeBook(book)) return 'invalid';
      return write([book,...books])?'saved':'unavailable';
    }
    function remove(entry) {
      const books=read();
      if (!books || !entry || !books.some(b=>b.id===entry.id && JSON.stringify(b)===JSON.stringify(entry))) return false;
      return write(books.filter(b=>b.id!==entry.id));
    }
    return {inspect,read,add,remove,has:state=>!!same(inspect().books,state)};
  }
  globalThis.Albums={sequence,changed,spent,playable,complete,capacity,collection};
})();
