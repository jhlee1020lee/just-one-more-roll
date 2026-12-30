(() => {
  'use strict';
  if(typeof module!=='undefined'&&module.exports){
    require('./meetings.js');
    require('./family.js');
  }
  const meetings=globalThis.Meetings, relatives=globalThis.FamilyScenes;

  // In older albums each scene number also stood for a birthday. Keep
  // those numbers as stable IDs for the art, the dice and saved albums.
  const scenesWithDice=[20,25,28,31,33,40,41,43,44,48,52];
  const moving=s=>s?.road?.people===2;
  const when=(s,id)=>moving(s)?s.road.calendar[id]:id;
  const slot=(s,age)=>typeof age==='number'?scenesWithDice.find(id=>when(s,id)===age):undefined;
  const isEvent=(age,s)=>slot(s,age)!=null;
  const reunion=id=>id===28||id===40||id===43;
  const saved=(s,id)=>s.history.find(r=>r.kind==='bond'&&(r.slot??r.age)===id);
  const found=(s,id)=>saved(s,id)?.bond;
  const friend=s=>s.history.find(r=>r.kind==='bond'&&reunion(r.slot??r.age));
  const laterLove=s=>saved(s,41)||saved(s,44);
  const people=s=>!!s?.road?.people;

  // Pick from years the other storylines really leave free. A separate
  // stream per scene depends only on the seed and a *kept* die. Planning
  // does not peek at the lifespan or advance the work or relationship dice.
  function planner(s,r) {
    const years=s.road.calendar;
    const busy=new Set([...s.queue.map(([age])=>age),...Object.values(years),
      ...globalThis.Paths.reserved(s),...globalThis.Story.ko.adds.map(row=>row[2]),45,74]);
    const free=(min,max)=>{
      const list=[];
      for(let a=min;a<=max;a++)if(!busy.has(a))list.push(a);
      return list;
    };
    function book(id,options,quiet=false){
      if(!options.length)throw Error('No free year for scene '+id);
      const stream={rng:(s.seed ^ Math.imul(id,0x95d617a7) ^ Math.imul(r.face,0x27d4eb2d))>>>0};
      const age=options[globalThis.Life.draw(stream,options.length)];
      years[id]=age;
      busy.add(age);
      if(!quiet)s.queue.push([age,'bond']);
      return age;
    }
    return {free,book};
  }
  // Once both are known, the selected career and the farewell determine
  // which years are available for the first meeting and the old school diner.
  function begin(s) {
    if(!moving(s)||s.job==null||when(s,25)!=null)return;
    const r=saved(s,20);
    if(!r)return;
    const {free,book}=planner(s,r);
    const earliestMeeting=Math.max(22,r.age+2);
    const first=book(25,free(earliestMeeting,34).flatMap(a=>Array(a<26?4:a<30?2:1).fill(a)));
    const id=[43,40,28,43,28,40][r.face-1];
    const earliest={28:25,40:31,43:36}[id];
    const start=Math.max(earliest,first+1);
    book(id,free(start,id===28?Math.max(33,start+4):44));
  }
  function planNext(s,r) {
    const {free,book}=planner(s,r);
    const age=r.age;
    if(age===4){
      book(20,free(18,22).filter(a=>a!==21));
      return;
    }
    // A child has to reach school festival age, with enough room for
    // another conversation at home (or several autumns at the market).
    const autumn=found(s,31)==='solo';
    // Three independent uniform waits would pile late births up against
    // the last available year. Give shorter waits more room in the draw.
    const earlier=(options,years)=>options.flatMap(a=>a<=age+years?[a,a,a]:[a]);
    const conversations=(start,end)=>free(start+(autumn?7:5),end-1);
    const festivals=start=>free(start+13,start+16).filter(end=>conversations(start,end).length);
    switch(r.slot){
      case 20:begin(s);return;
      case 25:{
        const wait=r.bond==='gone'?3:r.bond==='music'?2:1;
        const choices=free(age+wait,Math.min(age+9,40));
        book(31,earlier(choices,4));
        return;
      }
      case 31:{
        const choices=free(age+1,Math.min(age+8,43)).filter(a=>festivals(a).length);
        book(33,earlier(choices,3));
        return;
      }
      case 33:{
        const start=r.bond==='sky'?9:r.bond==='adopt'?11:13;
        const dates=free(age+start,age+16).filter(end=>conversations(age,end).length);
        const younger=dates.filter(a=>a<=age+14);
        const show=book(48,r.bond==='adopt'&&younger.length?younger:dates);
        const talk=book(autumn?44:41,conversations(age,show));
        // Reserve the quieter photos too. Their chronological order can
        // vary. The late family picture follows all three, if reached.
        const adult=book(60,free(Math.max(58,show+(r.bond==='sky'?11:7)),70),true);
        const pair=book(65,free(Math.max(58,talk+7),70),true);
        const pal=book(58,free(58,70),true);
        book(70,[70,77,79,81].filter(a=>a>=Math.max(adult,pair,pal)+4),true);
        break;
      }
    }
    // Wait for both branches, so the call can't take a reserved school
    // year. A class reunion at 45 may already have patched things up.
    if(friend(s)?.bond!=='chill'||!saved(s,33)||when(s,52)!=null)return;
    if(s.queue.some(([a])=>a===45)||s.history.some(x=>x.age===45&&x.band>0))return;
    book(52,free(46,56));
  }
  const person=s=>s.origin?.name?.trim().toLowerCase()||'';
  // Each alternative has the same Korean final-vowel pattern. No user
  // input is ever interpolated into a caption or used as raw HTML.
  const names=[
    [['수아','Sua'],['보라','Bora'],['예지','Yeji']],
    [['도하','Doha'],['지우','Jiu'],['민호','Minho']],
    [['유나','Yuna'],['하나','Hana'],['은재','Eunjae']],
    [['지호','Jiho'],['현우','Hyeonu'],['태오','Taeo']],
    [['정우','Jeongu'],['태수','Taesu'],['재하','Jaeha']],
    [['미주','Miju'],['나리','Nari'],['선미','Seonmi']]
  ];
  function cast(s) {
    const all=[person(s)];
    if(!s.origin?.name&&globalThis.Childhood)for(const lang of ['ko','en'])all.push(globalThis.Childhood.name(s,lang).toLowerCase());
    return names.map((pool,i)=>{
      const n=(s.seed>>>(4+i*4))%pool.length;
      const last=s.origin?.walk?.lastCast?.[i];
      const older=s.origin?.walk?.olderCast?.[i];
      const choices=[n,(n+1)%3,(n+2)%3].filter(j=>j!==last&&!pool[j].some(word=>all.includes(word.toLowerCase())));
      return choices.find(j=>j!==older)??choices[0];
    });
  }
  function fill(roles,line,lang) {
    const side=lang==='en'?1:0;
    return line[side].replace(/\{([FPLDSC])\}/g,(_,symbol)=>{
      const i='FPDSLC'.indexOf(symbol);
      return names[i][roles[i]][side];
    });
  }
  const say=(s,line,lang)=>fill(cast(s),line,lang);
  // The friend at the station isn't a former partner. Use a different
  // pool from the romantic and school tracks, including in older photos.
  const hosts=[['준호','Junho'],['건우','Geonu'],['준서','Junseo']];
  function host(s,lang){
    const taken=person(s);
    const pool=hosts.filter(row=>!row.some(word=>word.toLowerCase()===taken));
    return pool[(s.seed>>>13)%pool.length][lang==='en'?1:0];
  }
  function radio(s,age,lang){
    if(s.id!==2||!s.origin?.walk)return '';
    const who=host(s,lang);
    const t=(ko,en)=>lang==='en'?en:ko;
    const job=s.offers[s.job], g=s.origin.growth;
    if(age===22){
      if(g?.summer==='radio'&&g.picks[11])return t(
        `열한 살에 이름도 안 쓰고 엽서를 부친 방송국이다. 오늘은 심야 방송 대본 첫 줄에 ${who}와 내 이름을 써넣었다.`,
        `At eleven I sent this station an unsigned postcard. Tonight I put two names on the script for the night show. ${who}’s and mine.`);
      if(job===24)return t(`같이 취업을 준비하던 ${who}가 면접 연습 삼아 동네 라디오에 지원해 보잔다. 그게 덜컥 붙었다.`,
        `${who} and I were looking for work. We tried out for local radio as interview practice and got a late-night show.`);
      if(job===27)return t(`헌책방에서 만난 ${who}와 좋아하는 소설을 한 쪽씩 번갈아 읽었다. 동네 라디오에서 그걸 들려 달란다.`,
        `I met ${who} at the bookshop. We took turns reading our favorite novel aloud. Now the local station wanted us on air.`);
      if(job===32)return t(`사진관에서 함께 일하는 ${who}와 손님들 얘기를 써 보냈다. 동네 방송국에서 우리더러 직접 읽어 보란다.`,
        `${who} and I sent in stories from the portrait studio where we worked. The local station asked us to read them on air.`);
      if(job===35)return t(`입사 동기 ${who}와 야근하다가 라디오에서 진행자를 구한다는 얘길 들었다. 둘이 지원했더니 덜컥 뽑혔다.`,
        `Working late, ${who} and I heard the call for radio hosts. Two rookies from the same office got the night show.`);
    }
    if(age===35&&job===35)return t(`나란히 입사해서 심야 방송도 같이 하던 ${who}와 내가 올해 승진 심사에 올랐다.`,
      `${who} and I started at the firm together, then hosted the night show. Now we were both up for promotion.`);
    if(age===50)return t(`${who}와 내가 방송국에 빌려준 첫 방송 테이프가 사라진 지 십 년이 됐다. 오늘 모르는 번호로 전화가 왔다.`,
      `Ten years ago ${who} and I lent the station our first tape. They lost it. Today my phone rang. An unfamiliar number.`);
    if(age===82){
      const box=s.history.find(r=>r.kind==='mid');
      if(s.history.some(r=>r.kind==='start'&&r.band===0))return t(
        `첫 방송을 한 지 꼭 육십 년. ${who}와 그날의 테이프를 들고 방송국에 왔다. ‘무음 30분. 마이크 안 켰음.’`,
        `Sixty years ago we left the mic off. ${who} and I brought the tape back to the studio. The label read “30 minutes of silence.”`);
      if(box?.band===0)return t(`첫 방송을 한 지 꼭 육십 년. ${who}와 나란히 앉아 재생 버튼부터 눌러 봤다. 이번엔 잘 눌린다.`,
        `Sixty years since our first show. ${who} and I tried the play button before going live. It worked this time.`);
      return box?t(`첫 방송을 한 지 꼭 육십 년. 분실물 보관소에서 찾은 테이프를 들고 ${who}와 다시 방송국에 왔다.`,
        `Sixty years to the day. ${who} and I went back on air with the tape we’d rescued from lost and found.`)
        :t(`첫 방송을 한 지 꼭 육십 년. ${who}가 먼저 와서 그날처럼 마이크 두 개를 나란히 놓아뒀다.`,
          `Sixty years since our first show. ${who} was already at the studio. Two microphones, side by side, just as before.`);
    }
    return '';
  }
  const birthFamily=key=>['baby','twins','adopt'].includes(key);
  const tile=(sheet,n)=>[sheet,Math.floor(n/3),n%3];
  const rain={
    part:['gone','gone','gone','music','love','love'],
    mail:['gone','music','music','music','love','love'],
    pals:['gone','gone','music','love','love','love']
  };
  // If an old flame never became a date, the market may be where an
  // entirely platonic circle of friends forms.
  const platonic=s=>found(s,31)==='solo'&&found(s,25)!=='love';
  const home={
    gone:['solo','solo','solo','solo','share','wed'],
    music:['solo','solo','share','share','wed','wed'],
    love:['solo','share','share','wed','wed','wed']
  };
  const family={
    solo:['sky','niece','sky','adopt','niece','adopt'],
    share:['baby','sky','adopt','twins','baby','sky'],
    wed:['sky','baby','twins','adopt','sky','baby']
  };
  const couple={
    solo:['own','newDate','own','newDate','lateWed','own'],
    share:['apart','apart','table','table','register','register'],
    wed:['divorce','divorce','table','table','dance','dance']
  };
  const friendships={
    part:['chill','chill','chill','meet','meet','kitchen'],
    mail:['chill','meet','meet','meet','kitchen','kitchen'],
    pals:['chill','meet','meet','kitchen','kitchen','kitchen']
  };
  // Look back only at confirmed events earlier than this one. Also used
  // for a discarded image in the post-game explanation of a lost promise.
  function result(s,year,face) {
    const age=slot(s,year);
    const b=(face-1)>>1, f=face-1;
    if(age===20)return ['part','mail','pals'][b];
    if(age===25)return rain[found(s,20)][meetings.face(s,age,face)-1];
    if(reunion(age))return friendships[found(s,20)][meetings.face(s,age,face)-1];
    if(age===31)return home[found(s,25)][f];
    if(age===33)return family[found(s,31)][f];
    if(age===44&&platonic(s)&&couple.solo[f]==='own')return 'circle';
    if(age===41||age===44)return couple[found(s,31)][f];
    if(age===52)return ['unsent','ring','clay'][b];
    if(age===48){
      const child=found(s,33);
      if(child==='sky')return ['cloud','wish','lunar'][b];
      if(child==='twins')return ['fight','soloists','band'][b];
      return ['door','listen','stage'][b];
    }
  }
  function commit(s,r) {
    if(!people(s))return;
    if(moving(s)){
      if(r.kind==='bond'){
        r.slot=slot(s,r.age);
        r.bond=result(s,r.age,r.face);
      }
      if(r.kind==='bond'||r.age===4||r.age===45)planNext(s,r);
      return;
    }
    // Finish an existing fixed-date album on its original calendar.
    const add=a=>s.queue.push([a,'bond']);
    if(r.age===4){add(20);return;}
    if(r.age===45&&r.band===0&&friend(s)?.bond==='chill')add(52);
    if(r.kind!=='bond')return;
    r.bond=result(s,r.age,r.face);
    switch(r.age){
      case 20:
        add(25);
        add([43,40,28,43,28,40][r.face-1]);
        break;
      case 25:add(31);break;
      case 28:case 40:case 43:
        if(r.bond==='chill'&&!s.queue.some(([a])=>a===45))add(52);
        break;
      case 31:
        add(33);
        add(r.bond==='solo'?44:41);
        break;
      case 33:add(48);break;
    }
  }
  function source(s,yearAt) {
    if(!people(s))return;
    const age=slot(s,yearAt);
    if(age===52)return s.history.find(r=>r.age===45)||friend(s);
    if(reunion(age)&&s.origin?.walk?.reach==='photo')return {age:meetings.photoAge(s)};
    const year=age===20?8:age===25||reunion(age)?20:age===31?25:
      age===33?31:age===41||age===44?31:age===48?33:0;
    if(!year)return;
    return year===8?{age:8}:saved(s,year);
  }
  const titles={
    20:['터미널에서','At the terminal'],25:['빨간 우산','A red umbrella'],
    28:['다시 마주 앉아','Across the table'],40:['오래된 단골집','The old diner'],
    43:['마지막 영업일','Closing day'],31:['두 개의 찻잔','Two blue mugs'],
    33:['작은 방','The little room'],41:['늦은 저녁','A late supper'],
    44:['가을 장터','Autumn market'],48:['처음 듣는 노래','A song I hadn’t heard'],
    52:['저장된 번호','An old number']
  };
  function title(s,year,lang) {
    const age=slot(s,year);
    const caption=meetings.title(s,age,lang);
    if(caption)return caption;
    if(age===31&&s&&found(s,25)==='gone')return say(s,['우산꽂이','The umbrella stand'],lang);
    if(age===48&&s&&relatives.kite(s))return say(s,['노란 꼬리 둘','Two yellow tails'],lang);
    if(age===48&&s&&relatives.puppet(s))return say(s,['토끼의 목소리','The rabbit’s voice'],lang);
    if(age===48&&s&&found(s,33)==='twins')return say(s,['축제 신청서','The festival form'],lang);
    if(age===48&&s&&found(s,33)==='sky')return say(s,['별똥별이 내리는 밤','Meteor night'],lang);
    return titles[age]?.[lang==='en'?1:0];
  }
  // Only restate what is at stake today. Do not read any future roll
  // or calculate whether the player will reach a later birthday.
  function question(s,year,lang) {
    const id=slot(s,year), t=line=>say(s,line,lang);
    if(reunion(id))return t(['다시 {F}와 가까워질까?','Will {F} and I be close again?']);
    switch(id){
      case 20:return t(['{F}와 계속 연락할까?','Will {F} and I keep in touch?']);
      case 25:return t(['{P}와 사귀게 될까?','Will I start dating {P}?']);
      case 31:return t(['{P}와 같이 살까?','Will I live with {P}?']);
      case 33:return t(['아이를 키울까?','Will I raise a child?']);
      case 41:return t(['{P}와 계속 함께할까?','Will {P} and I stay together?']);
      case 44:return t(platonic(s)?['{L}와 친구로 남을까?','Will {L} and I stay friends?']:
        ['{L}와 계속 만날까?','Will I keep seeing {L}?']);
      case 48:
        if(found(s,33)==='sky')return t(['오늘 밤 별을 볼 수 있을까?','Will we see stars tonight?']);
        if(found(s,33)==='twins')return t(['둘이 같이 연주할까?','Will the twins play together?']);
        if(relatives.kite(s))return t(['{D}의 연이 뜰까?','Will {D}’s kite fly?']);
        return t(relatives.puppet(s)?['{D}의 연극은 어떻게 될까?','How will {D}’s play go?']:
          ['{D}의 노래는 어떻게 될까?','What will become of {D}’s song?']);
      case 52:return t(['{F}와 다시 연락이 닿을까?','Will I get back in touch with {F}?']);
    }
    return '';
  }
  // Compare all six possibilities with this photo using the same table as
  // keep(). No seed advance and no inference from the next die.
  function alternatives(s,r){
    if(r.kind!=='bond')return [];
    const current=result(s,r.age,r.face);
    return [1,2,3,4,5,6].filter(n=>result(s,r.age,n)!==current);
  }
  // Short, present-day descriptions for the confirmation slip. Group the
  // numbers by the actual result, not by pairs. The player's route can
  // make 1 and 3 match while 2 leads somewhere completely different.
  const outcomeNames={
    part:['연락이 끊김','Lose touch'],mail:['편지를 주고받음','Write letters'],pals:['매달 만남','Meet monthly'],
    gone:['그냥 헤어짐','Part ways'],music:['친구가 됨','Make friends'],love:['연애 시작','Start dating'],
    chill:['서먹한 사이','Drift apart'],meet:['다시 가까워짐','Reconnect'],kitchen:['함께 요리','Cook together'],
    solo:['혼자 살기','Live alone'],share:['같이 살기','Move in'],wed:['결혼','Get married'],
    sky:['아이 없이 살기','No children'],niece:['조카 돌보기','A niece'],adopt:['딸 입양','Adopt a girl'],
    baby:['딸이 태어남','A daughter'],twins:['쌍둥이가 태어남','Twins'],
    apart:['헤어짐','Split up'],divorce:['이혼','Divorce'],table:['둘만의 저녁','Dinner dates'],
    dance:['다시 춤을 춤','Dance again'],register:['혼인 신고','Get married'],
    own:['헤어짐','Break up'],circle:['친구로 남음','Stay friends'],newDate:['연애 시작','Start dating'],lateWed:['결혼','Get married'],
    fight:['합주 거절','No duet'],soloists:['각자 연주','Two shows'],band:['함께 연주','A duet'],
    door:['마음이 상함','Hurt feelings'],listen:['둘만의 노래','Private song'],stage:['축제 무대','School show'],
    cloud:['흐린 하늘','Cloud cover'],wish:['별똥별','Meteors'],lunar:['달 관측','The moon'],
    unsent:['문자를 못 보냄','Unsent text'],ring:['전화가 옴','A call back'],clay:['새 친구','A new friend']
  };
  const performance={
    door:['연극 중단','Play stops'],listen:['관객 한 명','One guest'],stage:['생일 공연','Birthday play']
  };
  const kiteFlight={
    door:['연이 찢어짐','Torn kite'],listen:['무릎 높이','Knee high'],stage:['높이 날아감','High flight']
  };
  function outcome(s,key,lang) {
    const label=(relatives.kite(s)&&kiteFlight[key])||(relatives.puppet(s)&&performance[key])||
      (key==='newDate'&&!platonic(s)&&['따로 사는 연인','Date, live apart'])||
      (key==='table'&&found(s,31)==='share'&&['동거 유지','Stay as we are'])||outcomeNames[key];
    return label[lang==='en'?1:0];
  }
  function outcomes(s,r,lang,includeCurrent=false) {
    const byResult=new Map();
    for(const face of includeCurrent?[1,2,3,4,5,6]:alternatives(s,r)){
      const key=result(s,r.age,face);
      if(!byResult.has(key))byResult.set(key,{key,label:outcome(s,key,lang),faces:[]});
      byResult.get(key).faces.push(face);
    }
    return [...byResult.values()];
  }
  function before(s,year) {
    const age=slot(s,year);
    if(age===33&&s?.origin?.walk&&found(s,31)==='solo'){
      const place=s.origin.walk.venue;
      return ['windowseat',2,place==='screening'?1:place==='flowerstand'?2:0];
    }
    if(s?.origin?.walk&&age===41){
      const place=s.origin.walk.venue;
      return ['homeagain',found(s,31)==='wed'?0:1,place==='screening'?1:place==='flowerstand'?2:0];
    }
    if(s?.origin?.walk&&age===48&&['adopt','baby'].includes(found(s,33)))return ['homeagain',2,cast(s)[2]];
    const venue=meetings.before(s,age);
    if(venue)return tile(...venue);
    if(age===48&&s&&relatives.kite(s))return tile('kites',0);
    if(age===48&&s&&relatives.puppet(s))return tile('puppet',0);
    if(age===48&&s&&found(s,33)==='sky')return tile('starlight',2);
    if(age===48&&s&&found(s,33)==='twins')return tile('twins',6);
    if(age===41&&s&&found(s,31)==='share')return tile('crossroads',8);
    if(age===20&&s?.origin?.growth&&(s.seed&4))return tile('twins',s.origin.growth.picks[8]?8:7);
    if(age===31&&s&&found(s,25)==='gone')return tile('detour',0);
    if(age===52)return tile('detour',2);
    const index=reunion(age)?3:({20:0,25:1,31:2,33:4,41:5,44:7,48:6})[age];
    return tile('crossroads',index);
  }
  const art={
    part:['friends',0],mail:['friends',1],pals:['friends',2],
    chill:['friends',3],meet:['friends',4],kitchen:['friends',5],
    gone:['raincoat',0],music:['raincoat',1],love:['raincoat',2],
    solo:['raincoat',3],share:['raincoat',4],wed:['raincoat',5],
    apart:['raincoat',6],divorce:['autumnlove',0],table:['raincoat',7],dance:['raincoat',8],
    own:['afterglow',0],newDate:['autumnlove',3],lateWed:['autumnlove',4],register:['afterglow',2],
    baby:['family',0],adopt:['family',1],twins:['family',2],
    door:['family',3],listen:['family',4],stage:['family',5],
    sky:['starlight',0],niece:['starlight',1],cloud:['starlight',3],wish:['starlight',4],lunar:['starlight',5],
    circle:['detour',1],unsent:['detour',3],ring:['detour',4],clay:['detour',5],
    fight:['twins',0],soloists:['twins',1],band:['twins',2]
  };
  // Pair a line with the moment it describes, including old retakes.
  function take(s,r,key){
    const repeats=r.rolls?.slice(0,-1).filter(face=>result(s,r.age,face)===key).length||0;
    if(s.origin?.walk?.reach&&(key==='chill'||key==='meet'))return repeats%4;
    return ((s.seed>>>((r.age*7)%24))+repeats)%4;
  }
  function keptTake(s,id){
    const r=saved(s,id);
    return r&&take(s,r,r.bond);
  }
  function photo(s,r){
    const key=result(s,r.age,r.face);
    if(s.origin?.walk){
      const i=take(s,r,key);
      const home=relatives.picture(s,key,i);
      if(home)return home;
      if(key==='circle')return tile(s.origin.walk.photoClub?'photowalk':'friday',i);
      if(key==='dance'){
        const step=[1,2,0,3][i];
        if(step)return ['wednesday',0,step-1];
      }
      if(i&&(key==='register'||key==='table'))return ['wednesday',key==='table'?1:2,i-1];
      if(i&&s.origin.growth?.teen&&['door','listen','stage'].includes(key))return ['firstsong',{door:0,listen:1,stage:2}[key],i-1];
      if((key==='chill'||key==='meet')&&s.origin.walk.reach){
        const row=key==='meet'?0:1;
        if(!i)return ['tables',row+1,cast(s)[0]];
        if(i===1)return ['saucers',row,cast(s)[0]];
        if(i===2)return ['saucers',2,row];
      }
      if(key==='kitchen'&&s.origin.walk.reach&&i<3)return ['lunchbox',cast(s)[0],i];
      if(key==='kitchen'&&i)return tile('saturday',[null,5,7,8][i]);
      if(key==='chill'&&i%2===0)return tile('saturday',i===0?6:3);
      if(key==='meet'&&i%2===0)return tile('saturday',4);
      if(key==='part'&&i)return ['terminal',0,i-1];
      if(key==='mail'){
        if(!i&&s.seed%2)return ['saturday',0,1];
        if(i)return ['terminal',1,i-1];
      }
      if(key==='pals'&&i===3)return ['lastbell',cast(s)[0],2];
      if(key==='pals'&&i===1)return s.seed%2?['saturday',0,2]:['terminal',2,1];
      if(key==='pals'&&i===2)return ['terminal',2,0];
    }
    const shot=meetings.photo(s,key,take(s,r,key),r.face);
    if(shot)return tile(...shot);
    if(key==='music'&&r.face===4)return tile('afterglow',1);
    return tile(...art[key]);
  }

  // Give the reader one clock. The preceding photo may be from work,
  // while the important interval here began when the couple first met.
  function time(s,year,lang) {
    const id=slot(s,year);
    if(!people(s)||id==null)return '';
    const en=lang==='en';
    const elapsed=from=>year-when(s,from);
    const length=n=>n+(n===1?' year':' years');
    if(id===31){
      const n=elapsed(25);
      if(found(s,25)==='love')return en?length(n)+' together':'사귄 지 '+n+'년';
      return en?length(n)+' since we met':'처음 만난 지 '+n+'년';
    }
    if(id===33||id===41){
      const n=elapsed(31);
      if(found(s,31)==='wed')return en?length(n)+' married':'결혼한 지 '+n+'년';
      if(found(s,31)==='share')return en?length(n)+' under one roof':'같이 산 지 '+n+'년';
      return en?length(n)+' since I chose to live alone':'혼자 살기로 한 지 '+n+'년';
    }
    if(id===48){
      const n=elapsed(33);
      switch(found(s,33)){
        case 'baby':return en?'My daughter at '+n:'딸이 '+n+'살이던 해';
        case 'twins':return en?'The twins at '+n:'쌍둥이가 '+n+'살이던 해';
        case 'niece':return en?'My niece at '+n:'조카가 '+n+'살이던 해';
        case 'adopt':return en?length(n)+' as a family':'가족이 된 지 '+n+'년';
        case 'sky':return en?length(n)+' of stargazing':'별을 보러 다닌 지 '+n+'년';
      }
    }
    return '';
  }
  function entry(s,year,lang) {
    const age=slot(s,year);
    const t=pair=>say(s,pair,lang);
    const scene=meetings.entry(s,age,lang);
    if(scene)return scene;
    const a=found(s,20), love=found(s,25), joined=found(s,31), child=found(s,33);
    switch(age) {
      case 20:
        if(year===18&&s.origin?.growth?.club==='relay')return s.origin.growth.picks[17]
          ?t(['체육대회가 끝나고 {F}가 이사 소식을 전했다. “버스가 얼마나 늦는지 그 시계로 재 봐.”',
            'After the sports meet {F} told me she was moving. “Bring that watch. See how late the bus is.”'])
          :t(['계주에서 내게 바통을 넘겨준 {F}가 다음 달에 이사를 간다. 내년엔 누구랑 뛰지.',
            '{F} handed me the baton in our relay. Next month she was moving away. Who would I run with next year?']);
        if(year===18&&s.origin?.growth?.club==='play')return s.origin.growth.picks[17]
          ?t(['“그 달, 나 가져도 돼?” 공연이 끝나고 {F}가 물었다. 이사 갈 집에 걸고 싶단다.',
            '“Can I have that moon?” {F} asked after the show. She wanted to hang it in the house she was moving to.'])
          :t(['“전하, 저 이사 가요.” 공연이 끝나고 {F}가 그랬다. 왕관을 벗고 나서야 다시 물었다. “정말로?”',
            '“Your Majesty, I’m moving away.” I had to take off my crown before I could ask {F}, “For real?”']);
        if(year===18)return s.origin?.growth?.picks?.[17]
          ?t(['토요일마다 빵 굽는 법을 배웠다. 오늘은 {F}에게 줄 단팥빵 두 개를 따로 싸 뒀다.',
              'I’d been learning to bake on Saturdays. Today I wrapped two red bean buns for {F}.'])
          :t(['자습실에서 나오자 교문 앞에 {F}가 서 있었다. “나 다음 달에 전학 가.”',
              'I came out of study hall to find {F} at the school gate. “I’m changing schools next month.”']);
        if(year===19)return t(['졸업식이 끝나고 {F}와 나란히 사물함을 비웠다. 봄부터는 서로 다른 동네에서 살게 됐다.',
          'After graduation {F} and I emptied our lockers side by side. Come spring we’d be living in different towns.']);
        if(year===20&&s.origin?.growth&&globalThis.Growing){
          const exam=s.history.find(r=>r.kind!=='bond'&&r.age===19);
          if(exam?.band>0)return t(['전문대 앞에 방을 얻었다. 이삿짐을 날라 준 {F}가 다음 주엔 자기 짐도 좀 싸 달란다.',
            'I rented a room by the college. {F} helped me move in. “Next week, will you help me pack?”']);
          if(!exam&&!s.origin.growth.picks[17])return t(['나는 옆 동네에 방을 얻었다. {F}의 새집까지는 버스로 네 시간이 걸린다.',
            'I rented a room a few stops away. {F} was moving four hours away by bus.']);
          return globalThis.Growing.picture(s,year,lang).text;
        }
        return t(['오랜만에 집에 갔더니 책상 위에 사진 한 장이 놓여 있었다. {F}와 처음 짝이 된 날 찍은 사진이다.','Back home I found a photo on my desk from the day {F} and I first shared a desk at school.']);
      case 25:
        if(year-when(s,20)>=9){
          if(a==='pals')return t(['한 달에 한 번, {F}와 떡볶이를 먹는 날이다. 오늘은 친구를 소개해 준다기에 음반 가게에서 비를 피하며 기다렸다.',
            'Our monthly lunch was still on. {F} wanted to introduce me to a friend. I waited out the rain in the record shop.']);
          if(a==='mail')return t(['{F}의 편지가 벌써 두 상자다. 이번 봉투엔 낯선 음반 가게 약도와 쪽지가 들어 있었다. ‘가서 내 이름 대 봐.’',
            'Two boxes of letters from {F} by now. This one held a map to a record shop and a note. “Tell them I sent you.”']);
          return t(['라디오에서 {F}와 따라 부르던 노래가 나왔다. 그 애 목소리까지 생각나서 퇴근길에 음반 가게에 들렀다.',
            'A song we used to sing came on the radio. I could almost hear {F} singing along. I stopped at a record shop after work.']);
        }
        if(a==='mail')return t(['{F}가 보낸 엽서에 음반 가게 지도가 그려져 있었다. 가게 앞에서 우산을 접는데 누가 내 이름을 불렀다.',
          '{F} drew me a map to a record shop. As I folded my umbrella outside, I heard my name.']);
        if(a==='pals')return t(['{F}가 늦는다기에 분식집 옆 음반 가게에서 비를 피했다. {F}가 소개해 주겠다던 사람도 거기 있었다.',
          '{F} was running late. I ducked into a record shop. The man she wanted me to meet was there too.']);
        return t(['{F} 생각이 나서 둘이 즐겨 듣던 음반을 사러 갔다. 나오려니 장대비가 내렸다.',
          'I missed {F}. I went looking for a record we used to play and got caught in the rain.']);
      case 52:
        return s.history.some(r=>r.age===45)
          ?t(['동창회 날 서로 다른 냉면집에 간 뒤로 {F}를 못 봤다. 휴대폰을 바꾸다 그 애 번호가 눈에 띄었다.',
              'We ended up in different restaurants at the reunion. I hadn’t seen {F} since. Moving my contacts, I found her number.'])
          :t(['그날 식당에서 헤어진 뒤로 {F}와는 새해 인사도 뜸해졌다. 휴대폰을 바꾸던 참에 그 애 번호가 눈에 띄었다.',
              'Since that lunch, even New Year’s greetings from {F} had dwindled. I found her number while setting up my new phone.']);
      case 28:case 40:case 43:
        if(a==='part')return t(['버스가 떠난 뒤로 연락이 끊겼던 {F}에게서 문자가 왔다. ‘번호 안 바꿨네.’',
          'I hadn’t heard from {F} since the bus pulled out. Then a text. “Same number after all.”']);
        if(a==='mail')return t(['{F}의 편지를 상자에 넣다 말고 소인을 다시 봤다. 우리 동네다. 봉투 뒷면에는 약속 장소가 적혀 있었다.',
          'I was putting away a letter from {F} when I noticed the postmark. My own town. On the back she’d written where to meet.']);
        return t(['{F}와는 만나면 늘 떡볶이를 먹었다. 한 달에 한 번이던 약속이 어느새 일 년에 한 번이 됐다.',
          '{F} and I still met for spicy rice cakes. Once a month had quietly become once a year.']);
      case 31:{
        const gap=year-when(s,25);
        if(love==='gone')return t(['이사할 집을 보러 갔다가 낯익은 골목에 들어섰다. 비를 피하던 그 음반 가게가 아직 있었다.',
          'While looking for a flat I turned into a familiar alley. The record shop where I’d sheltered from the rain was still there.']);
        if(love==='music')return gap<5
          ?t(['{P}와 음반을 바꿔 들었다. 요즘은 돌려줄 음반이 없어도 서로의 집에 간다.',
              '{P} and I traded records. These days we visit even when we have nothing to return.'])
          :t(['음반을 정리하다 {P}의 글씨를 발견했다. ‘다 들으면 전화해.’ 다 듣기도 전에 전화를 걸었다.',
              'I found a note from {P} in an old sleeve. “Call me when the record ends.” I didn’t wait that long.']);
        if(gap===1)return t(['첫 데이트 날처럼 비가 내렸다. 오늘은 우산을 하나만 챙겨 {P}를 만나러 갔다.',
          'It rained as hard as on our first date. This time I took just one umbrella to meet {P}.']);
        if(gap>=6)return t(['{P}가 우리 집에 두고 간 책을 모았다. 한 칸이면 될 줄 알았는데 책장 하나가 다 찼다.',
          'I gathered the books {P} had left at my place. I thought one shelf would do. They filled the bookcase.']);
        return t(['{P}의 집에 내 칫솔이 생겼다. 우리 집에선 그 사람 슬리퍼가 내 것보다 먼저 닳았다.',
          'My toothbrush had a spot at his place. At mine, {P} wore through his slippers before I did.']);
      }
      case 33:{
        const gap=year-when(s,31);
        if(joined==='solo')return gap<4
          ?t(['엄마가 작은 방에 달 커튼을 지어 오셨다. 창문 길이는 언제 재고 가셨을까.',
              'Mom brought curtains she’d sewn for the little room. When had she measured the window?'])
          :t(['작은 방에 쌓아 둔 상자를 다 꺼냈다. 마침 엄마가 커튼을 달아 주러 오셨다.',
              'I emptied the last boxes out of the little room just as Mom arrived to hang the curtains.']);
        if(gap===1)return joined==='share'
          ?t(['{P}와 짐을 합치고도 작은 방 하나가 남았다. 어젯밤엔 둘이 거기 누워 천장 무늬를 셌다.',
              'When {P} moved in we had one room to spare. We lay there last night counting the flowers on the ceiling.'])
          :t(['작은 방 창문을 열자 벽지의 꽃들이 햇살에 환해졌다. {P}는 여기서 아침을 먹자고 했다.',
              'The flowers on the wallpaper lit up as I opened the window. {P} wanted to have breakfast in the little room.']);
        if(joined==='share')return t(['{P}와 작은 방을 비우다가 이삿날 잃어버린 찻잔을 찾았다. 저 상자는 몇 번이나 뒤졌는데.',
          '{P} and I cleared out the little room. There was the cup we’d lost on moving day, in a box I’d searched a dozen times.']);
        return gap<5
          ?t(['작은 방에 볕이 들었다. 신혼 때 {P}와 한나절에 걸쳐 바른 꽃무늬 벽지가 아직도 곱다.',
              'Sunlight filled the little room. The flowers on the wallpaper {P} and I hung as newlyweds were still bright.'])
          :t(['작은 방 벽지가 들떴다. 한 귀퉁이를 들추니 신혼 때 {P}와 몰래 써 둔 우리 이름이 나왔다.',
              'A corner of the wallpaper had come loose. Underneath were the names {P} and I had written there as newlyweds.']);
      }
      case 41:
        if(joined==='share')return t(['친구한테서 온 청첩장을 펴 놓고 {P}와 우리 얘기를 꺼냈다. 식탁 위에서 봉투만 몇 번을 뒤집었다.',
          'A friend’s wedding invitation got {P} and me talking about us. I kept turning the envelope over.']);
        if(child==='twins'||child==='baby'||child==='adopt')return t(['냉장고에 붙인 쪽지를 떼어 보았다. 장 볼 것과 저녁 메뉴를 빼니 {P}와 내가 나눈 말이 몇 줄 남지 않았다.',
          'I took our notes off the fridge. Once I set aside the ones about groceries and meals, {P} and I had barely spoken.']);
        return t(['요새는 한집에 살면서도 {P}의 소식을 냉장고에 붙인 쪽지로 읽는다. 오늘은 아무것도 없었다.',
          'These days I get most of my news about {P} from notes on the fridge. Today there was nothing there.']);
      case 44:
        if(platonic(s)){
          if(s.origin?.walk?.photoClub){
            if(child==='sky')return t(['별 사진을 찍으러 갔다가 {L}를 만났다. 가을 장터에 가면 사진 좋아하는 친구 둘이 더 온다.',
              'I met {L} taking pictures of the stars. Two more friends join us at the autumn market, cameras in hand.']);
            return t(child==='adopt'?
              ['딸 {D}의 사진을 뽑으러 갔다가 {L}를 알게 됐다. 장날이면 친구 둘이 더 와서 네 사람이 골목을 찍고 다닌다.',
               'I met {L} picking up prints of my daughter {D}. On market days two of his friends join us to photograph the back streets.']:
              ['조카 {D}와 장터 사진 가게에 들렀다가 {L}를 만났다. 장날이면 친구 둘이 더 와서 넷이 골목을 찍고 다닌다.',
               'I met {L} at the camera stall with my niece {D}. On market days two friends join us to photograph the back streets.']);
          }
          if(child==='sky')return t(['별 보러 다니다 만난 {L}가 친구 둘을 데려왔다. 가을이면 넷이 장터에 음반을 사러 간다.',
            'I met {L} stargazing. He brought two friends along. Now the four of us hunt for records every fall.']);
          return child==='adopt'
            ?t(['딸 {D}가 부탁한 음반을 {L}와 그 친구 둘이 찾아 줬다. 그 뒤로 넷이 장터를 누비고 다닌다.',
                '{L} and two of his friends found a record my daughter {D} wanted. Now the four of us go hunting together.'])
            :t(['조카 {D}를 따라간 장터에서 {L}를 만났다. 다음 장날엔 {L}의 친구 둘과 나까지 넷이서 장터를 돌았다.',
                'My niece {D} took me to the market. I met {L} there. Next time he brought two friends. That made four of us.']);
        }
        if(child==='adopt')return t(['삼 년 전 딸 {D}가 좋아하는 음반을 찾다가 {L}를 만났다. 요즘은 딸이 먼저 묻는다. “엄마, 오늘도 데이트야?”',
          'Three years ago I met {L} hunting for my daughter’s favorite record. These days {D} asks, “Another date, Mom?”']);
        if(child==='niece')return t(['조카 {D}가 내 손을 잡고 음반 좌판으로 끌고 갔다. 거기서 만난 {L}와 벌써 세 번째 가을을 맞는다.',
          'My niece {D} dragged me to a record stall. It’s my third autumn now with {L}, the man I met there.']);
        return t(['별을 보러 다니면서 알게 된 {L}와 삼 년째 만나고 있다. 맨 처음 둘이 같이 나온 곳이 이 장터였다.',
          'I met {L} through stargazing three years ago. Our first date was at this street market.']);
      case 48: {
        const change=laterLove(s)?.bond;
        if(child==='sky'){
          if(change==='apart'||change==='divorce')return t(['{P}와 헤어진 뒤로 혼자 망원경을 들고 옥상에 올랐다. 오늘은 이웃 셋이 같이 별을 보러 온다.',
            'After {P} and I split I went up to the roof alone with my telescope. Tonight three neighbors are joining me.']);
          return t(['작은 방 창가에 놓았던 망원경을 옥상에 들고 올라왔다. 오늘은 이웃 셋도 올라오기로 했다.',
            'I carried the little telescope upstairs. Three neighbors had asked to join me on the roof.']);
        }
        if(child==='twins'){
          if(change==='apart'||change==='divorce')return t(['{P}와 헤어진 뒤로 아이들은 두 집을 오간다. 오늘은 {D}가 내 방에서 기타를, {S}가 아빠 집에서 북채를 챙겨 왔다.',
            'Since we split up, the twins have had two homes. Today {D} brought her guitar from my place and {S} his drumsticks from Dad’s.']);
          return t(['{D}는 기타를 치고 {S}는 드럼을 친다. 둘이 연습을 시작하면 아래층까지 들썩인다.',
            'When {D} and {S} practice guitar and drums together, even the floor downstairs shakes.']);
        }
        if(relatives.kite(s))return t(s.origin.item===1?
          ['조카 {D}가 연을 만들자며 초록 털실을 찾아 왔다. 세 살 때 부엌에 쳐 둔 실이다. “이모, 이걸로 날려도 돼?”',
           'My niece {D} wanted to make a kite. She found the green yarn I used to tie across the kitchen doorway. “Can we fly it with this?”']:
          ['사촌 언니가 기저귀를 한 아름 들고 오던 방이다. 오늘은 조카 {D}가 대나무 살이랑 한지를 잔뜩 안고 왔다.',
           'My cousin used to come in here with armfuls of diapers. Today my niece {D} came in with bamboo strips and a roll of paper.']);
        if(relatives.puppet(s))return t(['방학을 우리 집에서 보내러 온 조카 {D}가 장롱을 뒤졌다. 아기 때 그 애를 웃겨 주던 손인형이 나왔다.',
          'My niece {D} was staying for the summer. Digging through the closet she found the rabbit puppet I used to make her laugh as a baby.']);
        if(child==='niece')return t(['손인형만 보면 깔깔 웃던 조카 {D}가 방학을 우리 집에서 보낸다. 짐의 절반이 기타와 악보다.',
          'My niece {D}, who once laughed at my hand puppet, moved in for the summer with her guitar and a mountain of music.']);
        if(change==='apart'||change==='divorce')return t(['{P}와 헤어지고도 딸이 기타를 배우는 날엔 셋이 저녁을 먹는다. 오늘은 {D}가 밥을 먹다 말고 나를 제 방으로 불렀다.',
          'Since our split, {P} and I still have supper with our daughter after guitar class. Tonight {D} asked me to come to her room.']);
        if(child==='adopt'&&s.origin?.growth?.opening==='rain')return t([
          '딸 {D}가 처음 집에 온 날도 이렇게 비가 왔다. 기타 줄을 튕기는 소리가 빗소리 틈으로 들렸다.',
          'It rained like this the day my daughter came home. Between the drops I could hear {D} picking out a tune.']);
        if(child==='adopt'&&s.origin?.growth?.opening==='timer')return t([
          '딸 {D}와 처음 찍은 사진을 기타 가방에서 찾았다. 내 얼굴이 반쯤 잘렸다. “엄마, 나 이게 제일 좋아.”',
          'In the guitar case I found my first photo with my daughter {D}. Half my face was missing. “Mom, this one’s my favorite.”']);
        if(child==='adopt')return t(['딸 {D}가 처음 집에 오던 날 안고 온 곰 인형은 이제 기타 옆에 앉아 있다. 매일 첫 곡은 저 녀석 차지다.',
          'The bear my daughter brought home now sits beside her guitar. Every day he gets to hear {D} play first.']);
        return t(['내 손가락 하나를 겨우 쥐던 {D}가 이제 기타 줄 여섯 개를 한 손으로 짚는다. 방문 틈으로 낯선 가락이 샜다.',
          'The tiny hand that held my finger now spans six guitar strings. A tune I didn’t know slipped under {D}’s door.']);
      }
    }
    return '';
  }

  function lead(s,lang) {
    const t=pair=>say(s,pair,lang);
    const scene=meetings.lead(s,slot(s,s.age),lang);
    if(scene)return scene;
    switch(slot(s,s.age)) {
      case 20:
        if(s.age===18&&s.origin?.growth?.club==='relay')return s.origin.growth.picks[17]
          ?t(['터미널에서 초시계를 꺼냈다. 오늘따라 버스가 제시간에 온다.',
            'I pulled out the stopwatch at the terminal. Of all days for the bus to be on time.'])
          :t(['터미널까지 한달음에 달려갔다. {F}가 버스 옆에서 손을 내밀었다.',
            'I ran all the way to the terminal. {F} held out her hand by the bus.']);
        if(s.age===18&&s.origin?.growth?.club==='play')return s.origin.growth.picks[17]
          ?t(['버스에 실을 수 있게 달을 작게 한 번 더 그렸다. {F}가 기다리는 터미널로 가져갔다.',
            'I painted a smaller moon to fit on the bus. {F} was waiting at the terminal.'])
          :t(['터미널에서 {F}를 보자 준비해 간 작별 인사가 다 날아갔다.',
            'At the terminal I saw {F} and forgot every word of the goodbye I’d rehearsed.']);
        if(s.age===18)return s.origin?.growth?.picks?.[17]
          ?t(['{F}가 이사 가는 날, 터미널까지 쫓아갔다. “버스에서 배고프면 먹어.”',
              'I ran to the terminal the day {F} moved away. “Here. In case you get hungry on the bus.”'])
          :t(['{F}가 떠나는 날 터미널로 나갔다. 이제 자습실이 끝나면 누구랑 집에 가지.',
              'I saw {F} off at the terminal. Who would walk home with me after study hall now?']);
        if(s.age===19)return t(['{F}가 떠나는 날, 터미널 벤치에 붙어 앉았다. 버스가 조금만 늦게 왔으면.',
          'At the terminal {F} and I squeezed together on a bench. For once I wanted the bus to be late.']);
        if(s.age===20&&s.origin?.walk){
          if(s.origin.growth.picks[8])return t(['이사 가는 {F}를 배웅하러 나갔다. “우리 종이컵 전화, 이제 줄이 얼마나 더 필요할까?”',
            'I saw {F} off at the bus station. “Remember our paper cup phone? How much more string will we need?”']);
          return t(['이사 가는 {F}를 배웅하러 나갔다. “지우개 다 쓰면 연락해. 또 반 잘라서 부쳐 줄게.”',
            'I saw {F} off at the station. “When your eraser runs out, let me know. I’ll mail you half of mine.”']);
        }
        if(s.id===3&&s.origin?.growth?.picks?.[8])return t(['{F}가 먼 도시로 떠나던 날, 종이컵 전화를 꺼냈다. 우리 집에 처음 놀러 왔을 때 같이 만든 거다.',
          'That summer {F} moved away. At the terminal I brought the paper-cup phone we made on her first visit.']);
        return s.origin?.growth?.picks?.[8]
        ?t(['{F}가 먼 곳으로 이사를 간다. 터미널에서 버스를 기다리며 둘이 처음 만든 종이컵 전화 얘길 했다.','{F} was moving far away. While we waited for her bus we talked about the paper cup phone we’d made as kids.'])
        :t(['어릴 적 지우개를 반씩 나눠 쓰던 {F}가 이사를 간다. 터미널까지 가는 내내 둘 다 말이 없었다.','{F} and I used to split our erasers in half. Today she was moving away. Neither of us spoke on the way to the bus.']);
      case 25:return found(s,20)==='mail'
        ?t(['“{F}한테 얘기 많이 들었어요. 전 {P}예요.” 우산을 꽂으려다 둘이 같은 빨간 우산을 쥐고 웃었다.',
           '“{F} told me about you. I’m {P}.” We laughed. We had both grabbed the same red umbrella.'])
        :t(['둘이 같은 빨간 우산을 집었다. “제 건데요.” 그 말까지 겹쳤다. 먼저 웃은 쪽은 {P}였다.',
           'We reached for the same red umbrella. “That’s mine,” we both said. {P} laughed first.']);
      case 28:return t(['“밥 먹었어?” {F}가 물었다. 배는 불렀지만 같이 국수 한 그릇 더 먹을 시간은 있었다.','“Have you eaten?” {F} asked. I was full, but I had time for another bowl of noodles with her.']);
      case 40:return t(['우리 학교 앞 식당은 그대로였다. {F}가 내 몫까지 수저를 놓았다.','The diner by our old school hadn’t changed. {F} set out chopsticks for both of us.']);
      case 43:return t(['학교 앞 분식집이 오늘 문을 닫는다. 둘이 늘 앉던 자리에 {F}가 먼저 와 있었다.','Our old snack bar was closing for good. {F} had saved our usual seats.']);
      case 52:return t(['동네 도예 교실에 두 자리가 났다. “나랑 그릇 만들러 갈래?” 여기까지 쓰고 한참 화면을 들여다봤다.',
          'Two spots left in a pottery class. “Want to make bowls with me?” I stared at the text for a long while.']);
      case 31:
        if(found(s,25)==='gone')return t(['우산꽂이에 빨간 우산이 하나 있었다. 그날처럼 버스 한 대가 문 앞에 섰다.',
          'A red umbrella in the stand. A bus pulled up outside, just as it had that day.']);
        return found(s,25)==='love'
        ?t(['다음 달이면 방 계약이 끝난다. {P}가 한참 찻잔을 만지작거렸다. “우리, 이제 어떡할까?”',
           'My lease was up next month. {P} turned his mug in his hands. “What about us?”'])
        :t(['그날 저녁 {P}와 차를 마셨다. “나, 친구로만 보이니?” 잔을 내려놓다 차를 쏟았다.',
           'Over tea that evening {P} asked, “Do you think of me as just a friend?” I spilled my tea.']);
      case 33:
        if(found(s,31)==='solo')return t(['커튼 고리를 하나씩 건네다가 엄마한테 물었다. “나도 아이를 키워 볼까?”','I passed Mom the curtain rings one by one. “Do you think I’d be a good mom?”']);
        if(found(s,31)==='share')return t(['작년 봄, 음반을 정리하다가 물었다. “우리한테 아이가 생기면 자장가는 누가 불러?”',
          'Last spring, sorting our records, I asked, “If we have a baby, who gets to sing the lullabies?”']);
        return t(['“여기서 아이를 키우면 어떨까?” 작년 봄에 처음 그 말을 꺼냈다. 해가 뜰 때까지 얘기한 밤이었다.',
           '“Could we raise a child here?” Last spring, the first time we asked that question, we talked until dawn.']);
      case 41:return found(s,31)==='share'
        ?t(['“우리, 결혼은 하고 싶어?” 이번에는 둘 다 농담으로 넘기지 않았다.','“Do we want to get married?” This time neither of us laughed it off.'])
        :t(['오늘은 둘 다 일찍 왔다. 내가 연습해 둔 말을 {P}가 먼저 했다. “우리 얘기 좀 해.”',
           'We both came home early. {P} said the very words I’d rehearsed. “Can we talk?”']);
      case 44:
        if(platonic(s))return t(['지난가을, 친구 둘이 먼저 돌아가자 {L}가 물었다. “다음엔 우리 둘이서만 만날까?”',
            'Last fall {L} waited until the others had gone. “How about just us next time?”']);
        return t(['{L}가 음반을 고르다 말고 내 손을 잡았다. “앞으로도 각자 사는 게 좋을까?”',
          '{L} put the record down and took my hand. “Do you still want a place of your own?”']);
      case 48:{
        const child=found(s,33), opening=s.origin?.growth?.opening;
        if(child==='sky'&&opening==='rain')return t(['별똥별 예보를 듣고 모였는데 하늘이 흐리다. 오늘 밤만큼은 빗소릴 안 듣고 싶은데.',
          'We’d gathered for the meteor shower. Clouds everywhere. For once I didn’t want to hear the rain.']);
        if(child==='sky')return t(['자정 무렵 별똥별이 쏟아진다는데, 서쪽 하늘에 구름이 몰려왔다.','A meteor shower at midnight, they said. Clouds were rolling in from the west.']);
        if(child==='twins'&&opening==='rain'&&s.origin.item===2)return t(['내가 식탁을 두 번 두드리자 {S}가 세 번 받아쳤다. “학교 축제 때도 둘이 같이 할 거야?”',
          'I tapped twice on the table. {S} tapped back three times. “Are you two playing together at the school festival?”']);
        if(child==='twins')return t(['학교 축제 신청서가 식탁에 놓였다. “둘이 한 팀으로 나갈 거야?”','A school festival form lay on the table. “Will you two play together?”']);
        if(relatives.kite(s))return t(s.origin.item===1?
          ['털실은 무거워서 가는 실로 바꿨다. {D}가 연에 제비를 그렸다. “이모, 강둑까지 뛰자!”',
           'Too heavy. We found some lighter string. {D} painted a swallow on the kite. “Race you to the river, Auntie!”']:
          ['{D}가 연 한가운데에 파란 제비를 그렸다. 노란 꼬리 두 가닥을 달고 강둑으로 나갔다.',
           '{D} painted a blue swallow on the kite. We tied on two yellow tails and headed for the river.']);
        if(relatives.puppet(s))return t(['“이모, 얘 목소리가 이랬지?” {D}가 토끼를 손에 끼웠다. “내가 쓴 거 한번 봐 줄래?”',
          '“Is this how she sounded, Auntie?” {D} slipped the rabbit on. “Will you watch this little play I wrote?”']);
        if(s.origin?.item===2&&child!=='niece'){
          if(opening==='rain')return t(['{D}가 기타를 두 번 두드렸다. 나는 무릎을 세 번. “엄마, 내 노래 어떻게 알았어?”',
            '{D} tapped twice on her guitar. I tapped three times on my knee. “Mom, how did you know my song?”']);
          if(opening==='timer')return t(['“엄마, 내 노래 좀 들어 봐.” 나도 모르게 아빠 흉내를 냈다. “난 언제 들어가?”',
            '“Mom, listen to my song.” Out came my dad’s old line. “When do I come in?”']);
        }
        if(child==='adopt'&&opening==='rain')return t([
          '“곡은 다 썼는데 제목이 없어. 엄마, 일단 들어 봐.” 창문에 빗방울이 맺혔다.',
          '“I finished my song, but it needs a name. Listen, Mom.” Raindrops dotted the glass.']);
        if(child==='adopt'&&opening==='timer')return t([
          '“엄마, 이번엔 동영상으로 찍어 줘. 내가 만든 곡이야.” 휴대폰을 옆으로 돌렸다.',
          '“Mom, take a video this time. I wrote this one.” I turned my phone sideways.']);
        return child==='niece'?t(['“이모, 엄마한테는 아직 비밀이야.” {D}가 기타를 꺼냈다.','“Auntie, don’t tell Mom yet.” {D} took out her guitar.'])
          :t(['“엄마, 나 노래 하나 만들었는데.” {D}가 줄을 두어 번 퉁기고 나를 쳐다봤다.',
             '“Mom, I wrote a song.” {D} plucked a string, then looked up at me.']);
      }
    }
    return '';
  }

  // A photo subtitle and four views of the same event. Even on a
  // repeated face, the next view never changes what actually happened.
  const scenes={
    part:[
      ['차창 너머의 작별','Goodbye through the glass'],
      ['“언제 와?” 차창이 닫히고 나서야 입이 떨어졌다. {F}는 못 듣고 손만 흔들었다.','“When will you be back?” The window was already shut. {F} just waved.'],
      ['어제는 왜 이사 가는 게 좋겠다고 비꼬았을까. 사과하려고 산 사탕 두 봉지가 주머니에 그대로 남았다.','“Must be nice to leave,” I’d snapped yesterday. Both bags of candy I’d bought to say sorry were still in my pocket.'],
      ['괜히 어제 다퉜다. 창문 너머로 서로 손을 흔드는 동안엔 둘 다 웃었다.','Why did we have to argue yesterday? At least we smiled as we waved through the glass.'],
      ['“배웅 안 가.” 어제 홧김에 한 말이 걸렸다. 차창에 비친 내 손이 {F}의 손에 겹쳤다.','“I’m not coming.” I wished I could take back yesterday’s words. My hand in the glass met hers.']
    ],
    mail:[
      ['이삿날 받은 편지','A letter on moving day'],
      ['“버스 떠나고 읽어.” 둘이 똑같은 소리를 하면서 봉투를 바꿔 들었다.','“Read it after the bus leaves.” We said it together and traded envelopes.'],
      ['{F}가 봉투 두 장을 줬다. 하나는 빈 봉투였다. 답장 받을 주소까지 써 놓고.','{F} gave me two envelopes. One was empty, already addressed for my reply.'],
      ['봉투를 건네는데 {F}도 가방을 뒤졌다. 그 애 편지는 벌써 두 번이나 뜯었다 붙인 흔적이 났다.','I handed over my letter. Hers had been opened and resealed twice before she gave it to me.'],
      ['{F}가 봉투에 우표 한 장을 더 넣어 줬다. “바쁘다는 핑계는 딱 한 번만 봐준다.”','{F} slipped in a stamp. “You only get to be too busy once.”']
    ],
    pals:[
      ['한 달에 한 번, 떡볶이','Our monthly rice cakes'],
      ['버스 한 대를 보내고 떡볶이를 먹었다. 둘째 토요일마다 여기서 만나기로 했다.','We let one bus go and shared rice cakes. Second Saturday of every month, right here.'],
      ['버스가 오기 전에 떡볶이 한 접시. “매달 내려올게. 대신 네가 사.” {F}가 마지막 떡을 집어 갔다.','Rice cakes before the bus. {F} took the last one. “I’ll be back every month. You’re buying.”'],
      ['버스를 기다리다 들어간 분식집. 떡볶이가 식는 동안 둘이 만날 토요일에 동그라미를 열두 개 쳤다.','We ducked into a snack bar to wait for the bus. Our rice cakes went cold as we circled twelve Saturdays.'],
      ['터미널 앞에서 떡볶이를 먹었다. {F}가 우리 자리를 맡아 달란다. “다음 달에도, 그다음 달에도요.”','Over rice cakes by the bus station, {F} asked the cook to save our seats. “Next month and the month after.”']
    ],
    gone:[
      ['떠나 버린 버스','The bus that took him away'],
      ['연락처를 물어볼까 하는 사이 {P}가 버스에 올랐다. 우산을 빙그르르 돌리며 집까지 걸었다.','By the time I thought to ask for his number, {P} was on the bus. I twirled my umbrella all the way home.'],
      ['{P}가 버스에 오르며 인사를 했다. 다음에 또 보자는 말이라도 해 볼걸.','{P} waved from the bus. I wished I’d said I wanted to see him again.'],
      ['“다음에 또 봐요.” 버스가 모퉁이를 돌았다. 다음이 언젠지 물어볼걸.','“See you again.” His bus turned the corner. I should have asked when.'],
      ['버스가 떠난 자리에 빗물이 고였다. 못 물어본 전화번호가 자꾸 마음에 걸렸다.','Rain filled the tracks of his bus. Why hadn’t I asked for his number?']
    ],
    music:[
      ['음반 가게에서 만난 친구','A record shop friend'],
      ['{P}가 이어폰 한쪽을 건넸다. 그날부터 우린 서로 음반을 빌려 들었다.','{P} passed me an earbud. That was how I found a friend to trade records with.'],
      ['한 곡만 듣자던 게 가게 문 닫을 때까지 갔다. {P}와 다음에 바꿔 들을 음반을 골랐다.','We meant to stay for one song. By closing time we’d picked out records to swap next time.'],
      ['“이건 빌려줄게요. 대신 그쪽 것도 한 장.” {P}가 빈 음반 봉투에 번호를 적었다.','“You can borrow this if I can borrow one of yours.” {P} wrote his number on the sleeve.'],
      ['내가 좋아하는 곡을 {P}도 좋아했다. 딱 하나, 누가 부른 게 더 좋은지는 끝내 합의를 못 봤다.','We loved the same song. We never did agree on whose recording was better.']
    ],
    headphones:[
      ['장터에서 함께 들은 노래','A song at the market'],
      ['비가 그치자 둘이 장터를 한 바퀴 돌았다. {P}가 헤드폰을 내밀었다. “이 노래 알아요?”','When the rain let up we walked through the market. {P} held out a pair of headphones. “Know this one?”'],
      ['우산을 접고 장터까지 같이 걸었다. {P}와 한 곡만 듣자던 게 셔터를 내릴 때까지 갔다.','We walked to the market. One song, we said. We were still listening when the shutters came down.'],
      ['장터에서 헤드폰을 내려놓자 {P}가 음반 봉투에 번호를 썼다. “다 들어 보고 전화해요.”','At the stall I set down the headphones. {P} wrote his number on the sleeve. “Call when you’ve heard it all.”'],
      ['장터에서 {P}는 달이 그려진 음반을, 나는 해가 그려진 음반을 골랐다. 일주일만 바꿔 듣기로 했다.','At the market {P} picked an album with a moon on the cover. I picked the sun. We traded for a week.']
    ],
    love:[
      ['비 오던 날의 첫 데이트','Our first date in the rain'],
      ['한 우산을 쓰고 세 정거장을 걸었다. 일요일에 또 만나기로 했다. 비가 안 와도.','We walked three stops under one umbrella. Another date on Sunday, rain or shine.'],
      ['{P}가 우산을 내 쪽으로 기울여 주었다. 두 번째 데이트 때도 그쪽 어깨만 젖었다.','{P} tilted the umbrella my way. On our second date he got the same shoulder wet.'],
      ['집 앞에서 {P}가 말했다. “비 그친 거 아까부터 알았죠?” 나도 모르게 웃었다.','Outside my house {P} grinned. “You knew it stopped raining ages ago, didn’t you?”'],
      ['버스를 두 대나 보냈다. 나중에 {P}는 그날부터 우리가 사귄 줄 알았단다.','We let two buses pass. {P} later told me that was the day he started calling me his girlfriend.']
    ],
    chill:[
      ['말이 뜸해진 식탁','A table gone quiet'],
      ['“다음에 또 보자.” 둘 다 달력을 꺼내지 않았다. 찻잔 밑에 물 자국이 동그랗게 남았다.','“Let’s do this again.” Neither of us checked a date. Our cups left two wet rings.'],
      ['어릴 때 얘기를 다 하고 나니 할 말이 없었다. {F}가 내 찻잔에 물만 자꾸 따랐다.','Once we’d finished talking about school, {F} kept filling my cup. Neither of us knew what to say.'],
      ['{F}가 시계를 봤다. 나는 집에 갈 핑계를 찾다가 괜히 한 번 더 물을 마셨다.','{F} checked her watch. I took another sip while I thought of an excuse to leave.'],
      ['계산서를 반으로 접었다. “내가 낼게.” 오늘 처음으로 둘이 동시에 한 말이었다.','I folded the bill in half. “I’ve got it.” The first thing we’d said in unison all day.']
    ],
    meet:[
      ['다시 가까워진 짝꿍','Old classmates, close again'],
      ['{F}가 내 국수에서 오이를 골라 갔다. 그게 그렇게 반가워서 내가 먼저 또 보자고 했다.','{F} picked the cucumber out of my noodles for me. I asked when we could have lunch again.'],
      ['국수 한 그릇을 다 먹기도 전에 다시 열세 살이 됐다. 다음 주엔 내가 살 차례다.','Half a bowl of noodles and we were thirteen again. Next week lunch is on me.'],
      ['{F}가 웃다 말고 내 손을 잡았다. “나 너 좀 자주 보고 싶어.”','{F} stopped laughing and took my hand. “I’d like to see more of you.”'],
      ['빈 그릇을 치우러 온 아주머니가 웃으셨다. “너희는 아직도 할 얘기가 남았니?”','The owner came for our empty bowls. “You two still have more to say?”']
    ],
    kitchen:[
      ['토요일의 두 앞치마','Two aprons on Saturdays'],
      ['밥을 먹다 {F}가 토요일마다 아이들 점심을 해 준다고 했다. 그 주말부터 내 앞치마도 거기 걸렸다.','Over lunch {F} told me she cooked for the neighborhood kids on Saturdays. That weekend I hung up my apron beside hers.'],
      ['“토요일에 아이들 국수 좀 같이 끓여 줄래?” {F}를 따라 급식소에 갔더니 파가 두 단이나 기다리고 있었다.','“Help me make noodles for the kids on Saturday?” I said yes. {F} handed me two bunches of scallions that weekend.'],
      ['“우리도 이 맛 낼 수 있을까?” 그 주 토요일에 {F}와 동네 아이들한테 국수를 끓여 줬다. 한 솥이 더 나갔다.','“Think we could make this?” That Saturday {F} and I tried it at the kids’ lunch club. They asked for a second pot.'],
      ['메뉴판을 보며 {F}가 토요일에 아이들한테 싸 줄 도시락 걱정을 했다. “반찬 한 가지는 내가 해 갈게.”','“What should I pack for the kids on Saturday?” {F} studied the menu. I pointed to the egg rolls. “I’ll bring these.”']
    ],
    emptyFlat:[
      ['나 혼자 이사한 집','A place of my own'],
      ['우산 주인은 가게 아저씨였다. 새집에서 혼자 들을 음반을 한 장 골랐다.','The shopkeeper picked up the umbrella. I chose a record for my first night alone in the new flat.'],
      ['{P}를 다시 만나지는 못했다. 혼자 살 집의 창가에 찻잔 하나를 놓고 그날 산 음반을 틀었다.','I never ran into {P} again. In my new place I set a cup by the window and played the record I’d bought that day.'],
      ['그날 나 혼자 집을 계약했다. 이삿짐을 푸는데 신문지에 둘둘 만 찻잔 하나가 나왔다. 귀퉁이가 깨져 있었다.','I signed the lease alone. Inside a bundle of newspaper I found a single blue cup, chipped at the rim.'],
      ['다른 사람 우산이었다. 아쉬운 마음에 산 음반이 이사 온 날 밤새 돌았다.','It belonged to a stranger. I bought a record to cheer myself up and played it all night in my new place.']
    ],
    backTogether:[
      ['우산 둘이 놓인 현관','Two umbrellas, one home'],
      ['우산을 집어 든 건 {P}였다. 그해 겨울, 둘이 같은 현관에 우산을 꽂았다.','{P} picked up the umbrella. By winter we shared an umbrella stand.'],
      ['“이번에도 제 건데요.” {P}가 웃었다. 그날부터 사귀기 시작해 겨울에 살림을 합쳤다.','“Mine again,” laughed {P}. We started dating that day and moved in together that winter.'],
      ['이번엔 {P}에게 전화번호를 물었다. 둘이 이삿짐을 풀다가 그 쪽지를 다시 봤다.','This time I got his number. I found the slip of paper again as we unpacked in our new home.'],
      ['우산 덕에 {P}와 다시 만났다. 이삿날 현관에 똑같은 우산 두 개가 나란히 섰다.','The umbrella brought us back together. When {P} moved in, two identical umbrellas stood by the front door.']
    ],
    rainWedding:[
      ['다시 만난 둘의 결혼식','Our wedding after we met again'],
      ['{P}도 날 알아봤다. 봄 내내 같이 걸었다. 겨울엔 식장 앞에 빨간 우산 두 개를 나란히 꽂았다.','{P} remembered me too. We took long walks all spring. By winter two red umbrellas stood at our wedding.'],
      ['이번엔 {P}가 버스를 그냥 보냈다. 그날부터 사귀었다. 결혼식 날 그 사람이 속삭였다. “그 차 놓치길 잘했지?”','This time {P} let the bus go. We started dating that day. At our wedding he whispered, “Glad I missed that bus.”'],
      ['우산 주인은 {P}였다. 봄부터 일요일마다 데이트를 했다. 겨울 어느 일요일엔 둘이 결혼식을 올렸다.','It was {P}’s umbrella. We spent every Sunday together from spring on. One Sunday that winter we got married.'],
      ['“이번엔 번호 좀 알려 줘요.” {P}와 밤마다 통화했다. 결혼식 전날엔 둘 다 잠을 설쳐 날이 샐 때까지.','“Can I get your number this time?” {P} and I called every night. The night before our wedding we talked until dawn.']
    ],
    firstDance:[
      ['친구와 결혼한 날','The day I married my friend'],
      ['“나도 좋아해.” 그날 차를 닦으며 한 대답이다. 가을에 {P}와 결혼했다.','“I like you too.” I said it while mopping up the tea. That autumn I married {P}.'],
      ['그날부터 {P}와 사귀었다. 결혼식에 쓸 음악을 고르는 데만 두 달이 걸렸다.','That was the day {P} and I started dating. Picking our wedding song alone took two months.'],
      ['우린 그날을 첫 데이트로 치기로 했다. 청첩장에 그때 듣던 음반 표지를 그렸다.','We agreed that was our first date. I drew the record sleeve from that evening on our wedding invitations.'],
      ['“친구한테 이렇게 떨리겠어?” 결혼식 날 {P}가 내 대답을 흉내 냈다. 쏟을 찻잔이 없어 다행이었다.','“Would a friend make me this nervous?” {P} quoted me at our wedding. No tea to spill this time.']
    ],
    friendOnly:[
      ['친구로 남은 우리','Still friends'],
      ['“응. 난 네가 친구라서 좋아.” 이사한 날 {P}가 새집에서 들으라며 음반 한 장을 보냈다.','“Yes. I like being your friend.” On moving day {P} sent me a record to play in my new place.'],
      ['“응.” 겨우 한 글자가 나왔다. 혼자 살 집에서 한참이나 빈 찻잔을 만지작거렸다.','“Yes.” One word was all I could manage. In my new flat I sat turning an empty cup in my hands.'],
      ['“우린 그냥 친구로 지내자.” 새집에 혼자 짐을 풀며 그 말을 몇 번이나 되뇌었다.','“Let’s stay friends.” I kept hearing my own voice as I unpacked alone in the new flat.'],
      ['“친구로 남고 싶어.” 새집에 혼자 앉아 음반을 들었다. 다 듣고도 전화는 못 걸었다.','“I’d like to stay friends.” In my new flat I listened to the whole record by myself. I couldn’t make the call.']
    ],
    twoKeys:[
      ['한집에서 듣는 음반','Our records under one roof'],
      ['“아니.” 내 손이 먼저 {P}의 손을 잡았다. 이삿날 우리 둘의 음반만 네 상자가 나왔다.','“No.” I was already holding his hand. When we moved in together, our records alone filled four boxes.'],
      ['“나도 널 좋아해.” 그해 겨울 둘이 살 집을 얻었다. 제일 먼저 푼 짐은 찻잔 두 개였다.','“I like you too.” That winter we moved in together. The first things we unpacked were two teacups.'],
      ['그날부터 {P}와 사귀었다. 이삿날 한 주방에 서서 말도 없이 각자 물을 올렸다. 똑같은 주전자가 두 개였다.','We started dating that evening. When we moved in, we both put the kettle on. Two kettles, exactly alike.'],
      ['“너 좋아한 지 벌써 한참 됐어.” 같이 살게 된 뒤로도 {P}는 가끔 그 말을 또 해 달란다.','“I’ve liked you for ages.” Even now that we live together, {P} sometimes asks me to say it again.']
    ],
    solo:[
      ['내 몫의 찻잔','One cup for me'],
      ['{P}와는 거기까지였다. 새집에서 제일 볕 좋은 자리에 내가 좋아하는 음반을 늘어놓았다.','That was as far as {P} and I went. I gave my favorite records the sunniest spot in my new flat.'],
      ['{P}와 헤어지고 혼자 살 집을 얻었다. 식탁을 창가로 옮겼다가 새벽에 한 번 더 옮겼다.','We went our separate ways. In my own place I moved the table to the window, then moved it again at dawn.'],
      ['헤어지던 날 찻잔을 하나씩 나눠 가졌다. 내 잔엔 {P}가 실수로 낸 작은 흠이 있다.','We took a cup each. I kept the one {P} had chipped by accident.'],
      ['{P}와 마지막 인사를 나누고 꽃을 샀다. 제일 큰 꽃병은 오늘부터 내 방에 둬야지.','On my way home from saying goodbye to {P}, I bought flowers. The biggest vase would go in my room.']
    ],
    share:[
      ['둘이 처음 쓴 주소','Our first shared address'],
      ['결혼은 미뤄 두고 살림부터 합쳤다. 같은 음반이 열한 장, 파란 컵은 넷이었다.','We set marriage aside and moved in together. Eleven duplicate records and four identical blue mugs.'],
      ['혼인 신고는 하지 않고 함께 살기로 했다. 이삿날 {P}가 제일 먼저 풀어 놓은 짐은 내 찻잔이었다.','We moved in together without getting married. The first thing {P} unpacked was my mug.'],
      ['“같이 살아 보자.” {P}의 짐이 들어오던 날, 주전자 두 개가 나란히 끓었다.','“Let’s live together.” The day {P} moved in, we had two kettles boiling at once.'],
      ['{P}와 처음으로 같은 주소를 썼다. 예식장 대신 일요일 아침에 같이 갈 시장을 골랐다.','Our first shared address. Instead of looking for a venue we went looking for a Sunday market.']
    ],
    wed:[
      ['우리 둘의 결혼식','Our wedding day'],
      ['가을에 {P}와 결혼했다. 식장에 들어서자마자 내 드레스 자락을 밟았다. “잠깐만, 나 두고 가지 마.”','That autumn I married {P}. One step down the aisle and I trod on my hem. “Wait! Don’t go without me.”'],
      ['우리 결혼식 날은 거짓말처럼 맑았다. {P}가 빨간 우산을 들고 들어와 다들 웃었다.','A cloudless wedding day. When {P} walked in carrying a red umbrella everyone laughed.'],
      ['{P}와 결혼하던 날, 내가 먼저 울 줄 알았다. 안경을 벗고 눈을 닦는 건 그 사람이었다.','I thought I’d cry first at our wedding. It was {P} who took off his glasses to wipe his eyes.'],
      ['결혼식이 끝나고도 우리 노래가 흘러나왔다. 둘이 손을 잡고 빈 식장을 한 바퀴 더 돌았다.','Our song was still playing after the wedding. We walked down the empty aisle once more, hand in hand.']
    ],
    baby:[
      ['딸 {D}가 태어난 날','The day {D} was born'],
      ['딸 {D}가 태어났다. 품에 안았더니 손가락 하나를 쥐고 여간해서 놓질 않았다.','Our daughter {D} was born. She got hold of my finger and wouldn’t let it go.'],
      ['딸 {D}가 처음 눈을 떴다. {P}가 렌즈 뚜껑을 벗기는 사이 다시 잠들었다.','Our daughter {D} opened her eyes for the first time. By the time {P} got the lens cap off, she was asleep again.'],
      ['딸이 태어나던 날, {P}와 작은 목소리로 {D}의 이름을 번갈아 불렀다.','The day our daughter arrived, {P} and I took turns whispering her name, {D}.'],
      ['{D}를 안고 방에 처음 들어간 밤, 울음이 뚝 그쳤다. 재우려고 외운 노래가 세 곡이나 되는데.','Our baby girl {D} stopped crying the moment I carried her in. I’d learned three whole lullabies.']
    ],
    adopt:[
      ['{D}와 곰 인형의 첫날','{D} and her bear at home'],
      ['입양을 기다리는 동안 현관에 작은 신발을 한 켤레 놓아뒀다. 오늘 딸 {D}가 곰 인형을 내려놓고 내게 걸어왔다.','A tiny pair of shoes waited by the door for months during the adoption. Today my daughter {D} put her bear down and walked to me.'],
      ['입양을 기다리며 작은 방에 곰 인형 자리도 마련했다. 정작 딸 {D}가 곰을 앉힌 곳은 내 무릎이었다.','While I waited for the adoption to go through, I made a spot for the bear, too. My daughter {D} had a better one. My lap.'],
      ['딸 {D}가 집에 왔다. 입양을 기다리며 연습한 첫인사는 다 잊고 “곰돌이도 왔네” 했다.','I’d practiced a welcome speech for months while we waited for the adoption. Out came “Bear’s here too!” My daughter {D} grinned.'],
      ['입양 서류에 나란히 적힌 이름 두 개를 몇 번이나 읽었다. 그날 밤 딸 {D}는 곰 인형부터 내 이불에 재웠다.','I kept reading our two names on the adoption papers. That night my daughter {D} tucked her bear under my quilt first.']
    ],
    twins:[
      ['나란히 앉은 쌍둥이','Twins side by side'],
      ['쌍둥이가 태어난 지 반년. {D}가 한 입 먹을 때마다 옆에서 {S}도 입을 벌렸다.','The twins were six months old. Every time {D} took a bite, {S} opened his mouth too.'],
      ['쌍둥이를 낳고 여섯 달. {D}와 {S}에게 이유식을 먹일 땐 팔이 하나만 더 있었으면 싶다.','Six months after the twins arrived, {D} and {S} started on solids. I could use a third arm.'],
      ['반년 전 태어난 쌍둥이가 죽을 먹는다. {D}의 턱을 닦아 주면 {S}의 턱에서 죽이 흘렀다.','Our twins at six months. I’d wipe the porridge off one chin and it would drip off the other. {D} and {S} took turns.'],
      ['{D}와 {S}가 태어난 지 여섯 달. 작은 방이 꽉 찼다. 아기 의자까지 똑같은 게 두 개다.','Six months since the twins arrived. Two of everything for {D} and {S}, down to the high chairs.']
    ],
    niece:[
      ['내가 이모가 된 해','The year I became an aunt'],
      ['사촌 언니가 딸을 낳았다. 토요일마다 조카 {D}가 오니 작은 방은 온통 장난감 차지다.','My cousin had a baby. My niece {D} visits on Saturdays. Her toys have claimed the little room.'],
      ['사촌 언니의 딸 {D}가 놀러 왔다. 내가 이모라니. 손인형 뒤에서 입꼬리가 안 내려갔다.','My cousin brought baby {D} over. I was an aunt! I grinned behind the puppet until my cheeks hurt.'],
      ['사촌 언니가 조카 {D}를 내 품에 안겼다. 작은 방 한쪽에 기저귀랑 손인형을 챙겨 뒀다.','My cousin handed me my niece {D}. I made space for diapers and a hand puppet in the little room.'],
      ['사촌 언니와 번갈아 아기를 보기로 했다. 첫날부터 조카 {D}는 나보다 토끼한테 더 반갑게 웃었다.','I started taking care of my niece {D} on weekends. From day one the rabbit got more smiles than I did.']
    ],
    sky:[
      ['창가의 망원경','A telescope by the window'],
      ['작은 방을 천문대로 꾸몄다. 창문을 활짝 열고 처음으로 토성의 고리를 봤다.','I made the little room my observatory. I opened the window wide and saw Saturn’s rings for the first time.'],
      ['천장에 야광별을 붙이고 창가에 망원경을 세웠다. 이 방에선 밤이 더디 왔다.','Glow-in-the-dark stars on the ceiling, a telescope by the window. In this room night couldn’t come soon enough.'],
      ['창틀에 턱을 괴고 달을 보다가 큰맘 먹고 망원경을 샀다. 어찌나 들떴는지 밤새 한숨도 못 잤다.','I finally bought a telescope for my moon-watching window. I was too excited to sleep.'],
      ['어릴 적 꿈꾸던 별 보는 방이 생겼다. 망원경을 들인 첫 주는 내내 비가 왔다.','I had the star room I’d dreamed of as a child. The week I got my telescope it rained every night.']
    ],
    apart:[
      ['두 집으로 나뉜 살림','One home became two'],
      ['결혼 얘기를 하다 둘 다 오래전부터 헤어질 말을 고르고 있었다는 걸 알았다. 찻잔은 하나씩 나눠 가졌다.','Talking about marriage, we realized we’d both been looking for the words to part. A mug each.'],
      ['한집살이는 여기까지다. 이삿짐을 나눠 싸다 주전자 두 개를 발견하고 둘이 잠깐 웃었다.','Our last week under one roof. We found two kettles while packing and managed a laugh.'],
      ['{P}와 헤어졌다. 주소를 고쳐 적다가 마지막으로 내 이름만 쓴 게 언제였나 세어 봤다.','{P} and I split up. I tried to remember when I’d last put only my name on the mailbox.'],
      ['살림을 나눴다. 어느 쪽 짐에도 안 들어간 우산 하나가 한참 현관에 서 있었다.','We divided up the apartment. One umbrella stood in the hall long after we’d parted.']
    ],
    divorce:[
      ['부부로 지낸 마지막 날','Our last day as a couple'],
      ['몇 달을 더 얘기하고 이혼했다. 서류를 내고 나와 갈림길에서 버릇처럼 같은 쪽으로 걸었다.','Months of talking, then a divorce. Leaving the office, we turned the same way out of habit.'],
      ['{P}와 이혼했다. 같이 쓰던 우산은 내가, 파란 찻잔은 그 사람이 가져갔다.','{P} and I divorced. I kept the umbrella. He took the blue mugs.'],
      ['이혼 서류에 서명하던 날도 {P}는 내 쪽으로 펜을 돌려 놨다. 왼손잡이가 쓰기 편하게.','Even signing our divorce papers, {P} turned the pen round for me. He knew I write left-handed.'],
      ['이혼하고 집을 나서던 날, {P}가 현관 열쇠를 두고 갔다. 열쇠 끝에 빨간 실이 달려 있었다.','The day he moved out after our divorce, {P} left the key. It still had a red thread tied to it.']
    ],
    table:[
      ['둘이 비워 둔 수요일','Wednesdays for two'],
      ['“일단 밥부터 같이 먹자.” 그날부터 수요일 저녁은 둘 다 비워 뒀다.','“Let’s start with supper.” From that night on we kept Wednesdays free for each other.'],
      ['둘 다 집에 오면 잠부터 잤다는 얘기에 웃음이 났다. 수요일 저녁만큼은 같이 깨어 있기로 했다.','We laughed at how often we fell asleep on coming home. We’d stay awake for each other on Wednesdays.'],
      ['얘기하다 보니 찌개가 식었다. 다시 끓여 오면서 {P}가 물었다. “다음 수요일엔 뭘 먹지?”','The stew went cold as we talked. Warming it up, {P} asked, “What shall we have next Wednesday?”'],
      ['같이 살면서도 같이 밥을 먹은 게 언제였지. 달력에 매주 수요일 저녁이라고 적었다.','When had we last shared a meal under this roof? We marked every Wednesday night on the calendar.']
    ],
    dance:[
      ['거실에서 춘 춤','A living room dance'],
      ['예식장에서 듣던 노래를 틀었다. “당신 아직도 그 발부터 나가네.” 이번엔 내가 먼저 발을 밟았다.','We put on our wedding song. “Still that foot first?” This time I stepped on his toes.'],
      ['결혼기념일을 까맣게 잊은 건 둘 다 마찬가지였다. 식탁을 밀고 그때 그 곡에 맞춰 춤을 췄다.','We’d both forgotten our anniversary. We pushed the table back and danced to our wedding song.'],
      ['{P}가 손을 내밀어 일으켜 주었다. 레코드 한 면이 끝날 때까지 둘이 거실을 돌았다.','{P} offered me his hand. We danced round the room for one whole side of the record.'],
      ['춤추기엔 거실이 좁았다. 자꾸 부딪혀서 가만히 안고만 있었는데, 그게 참 좋았다.','There was barely room to dance. In the end we just held each other. I liked that best.']
    ],
    register:[
      ['혼인 신고를 한 날','The day we made it official'],
      ['오늘 혼인 신고를 했다. 기념일은 여태껏 그래 왔듯이 이삿날에 챙기기로 했다.','We registered our marriage today. Moving day would still be our anniversary.'],
      ['혼인 신고서에 {P}의 이름을 쓰다 혼자 웃었다. “이제 어디 가서 남편이라고 해도 돼?”','I smiled at his name on our marriage form. “So can I call you my husband now?”'],
      ['오래 산 집 주소를 나란히 써서 냈다. 부부가 되어 처음 한 일은 쓰레기봉투를 사는 거였다.','Our old address went on the marriage form twice. Our first errand as newlyweds was to buy bin bags.'],
      ['둘이 구청에 다녀왔다. 그날은 {P}를 부를 때마다 괜히 “여보”부터 붙여 봤다.','We got married at the district office. All day I kept finding excuses to say “my husband.”']
    ],
    circle:[
      ['음반으로 만난 친구 넷','Four friends and a record'],
      ['“난 지금처럼 넷이 좋거든.” {L}가 고개를 끄덕였다. 돌아오는 길에 넷이서 들을 전축을 샀다.','“I like the four of us.” {L} nodded. On the way home we bought a turntable to share.'],
      ['“너랑은 오래 친구 하고 싶어.” {L}가 웃더니 내 팔에 음반을 세 장이나 얹었다. “그럼 이거 좀 들어 줘.”','“I’d like us to stay friends.” {L} smiled and handed me a stack of records. “Then help me carry these.”'],
      ['나는 친구로 지내고 싶다고 했다. 잠깐 멋쩍었지만 이번에 넷이 모이자 또 같은 음반을 두고 다퉜다.','I wanted to stay friends. It was awkward until the others arrived. Then we were fighting over a record as usual.'],
      ['{L}와 나는 친구로 남았다. 그날부터 넷이 돌아가며 한 주에 한 장씩 음반을 골라 왔다.','{L} and I stayed friends. The four of us took turns picking a record to share each week.']
    ],
    own:[
      ['혼자 듣던 음반','Records for one'],
      ['{L}와는 그 가을에 헤어졌다. 장터에서 산 음반을 혼자 들었다. 좋아하는 한 소절만 몇 번이고.','{L} and I parted that autumn. Alone, I played one favorite line of the record over and over.'],
      ['바라는 게 서로 달랐다. {L}와 인사하고 집으로 돌아와 밤새 음반을 들었다.','We wanted different things. I said goodbye to {L} and stayed up all night with my records.'],
      ['{L}와 헤어졌다. 집에 오는 길, 눈여겨본 중고 전축을 사서 끙끙대며 들고 왔다.','We ended it. I stopped on the way home to buy that old record player and lugged it upstairs.'],
      ['마지막 데이트였다. {L}가 골라 준 음반이 뜻밖에 좋아서 한 달 내내 그것만 들었다.','Our last date. The record {L} chose for me was so good it stayed on my turntable for a month.']
    ],
    marketDates:[
      ['장터에서 시작한 연애','Our first date at the market'],
      ['“좋아. 내일은 어때?” 그날부터 {L}와 사귀었다. 주말이면 번갈아 서로의 집에 음반을 들고 간다.','“How about tomorrow?” That was our first date. Now we take turns bringing a record to the other’s place on weekends.'],
      ['처음 둘이 만난 날, {L}가 기다리던 음반을 찾았다. 사귄 지 일 년이 된 오늘도 그걸 들었다.','On our first date we found the record {L} had been looking for. We played it again today, a year to the day.'],
      ['그렇게 {L}와 데이트를 시작했다. 내 전축이 고장 난 뒤로는 매주 토요일 그 사람 집에 간다.','That’s how {L} and I started dating. Since my turntable broke I’ve been going to his place every Saturday.'],
      ['작년 가을부터 {L}와 사귄다. 음반을 다 듣고 집에 갈 때쯤이면 꼭 한 장을 더 꺼내는 사람이다.','We’ve been together since last fall. Every time I get up to go home, {L} finds one more record to play.']
    ],
    marketWedding:[
      ['첫 데이트에서 꼭 일 년','A year after our first date'],
      ['첫 데이트 날에도 장이 섰다. 꼭 일 년 뒤, {L}와 결혼식을 올리고 그 좌판 앞에서 사진을 찍었다.','On our first date we stopped at the record stall. A year later {L} and I went back for our wedding photo.'],
      ['겨우내 {L}와 데이트를 했다. 봄엔 둘이 살 집을 보러 다녔다. 올해 가을 장터엔 부부가 되어 왔다.','All winter we went on dates. In spring we looked for a home. This fall {L} and I came back to the market as newlyweds.'],
      ['첫 데이트 때 {L}가 골라 준 음반을 결혼식장에 가져갔다. 행진곡 대신 그 노래를 틀었다.','I brought the record {L} picked out on our first date to our wedding. We walked down the aisle to it.'],
      ['사귄 지 꼭 일 년 만에 {L}와 결혼했다. 친구 둘이 입을 모았다. “너희만 장터에 안 온 날부터 알았어.”','“We knew when you both missed the market.” Both friends said it at our wedding, a year after our first date.']
    ],
    newDate:[
      ['따로 사는 연인','A couple with two homes'],
      ['{L}와 나는 따로 산다. 주말마다 음반 한 장을 옆에 끼고 번갈아 서로의 집으로 데이트를 간다.','{L} and I kept our own homes. On weekends we’d take turns bringing a record over for a date.'],
      ['“집은 따로. 저녁은 같이.” {L}가 고개를 끄덕이며 헤드폰을 내 귀에 씌워 줬다.','“Separate houses. Supper together.” {L} nodded and slipped the headphones over my ears.'],
      ['같이 살지는 않기로 했다. {L}가 시장 맞은편 빈집을 보러 간다기에 나도 따라갔다.','We kept our own places. When {L} went to see a house across the market, I tagged along.'],
      ['내일 또 만나자고 했다. 집이 둘이라 갈 때마다 데이트하는 기분이라면서.','We made a date for tomorrow. I told him I liked that visiting each other still felt special.']
    ],
    lateWed:[
      ['{L}와 결혼한 가을','The fall I married {L}'],
      ['가을이 다 가기 전에 {L}와 결혼했다. 혼인 신고를 하러 간 날에도 장터부터 들렀다.','I married {L} before autumn was out. Even on our wedding day we stopped at the record stall first.'],
      ['“그럼 우리 집부터 합칠까?” {L}와 혼인 신고를 했다. 별생각 없이 쓴 내 서명이 꽤 근사해 보였다.','“Let’s start with one home.” I married {L}. My ordinary signature looked rather grand on the form.'],
      ['{L}와 결혼하는 날, 둘이 고른 음반을 들고 사진을 찍었다. 내가 신랑보다 음반을 더 꼭 안았다.','On our wedding day I held the record we chose tighter than I held {L}.'],
      ['구청에서 혼인 신고를 마쳤다. “이제 우리 집으로 가자.” {L}가 내 손을 잡았다.','We registered our marriage at city hall. “Let’s go home.” {L} took my hand.']
    ],
    door:[
      ['{D}에게 미안했던 날','The day I let {D} down'],
      ['끝까지 듣지도 않고 충고부터 해 버렸다. 방문이 닫혔다. 문틈으로 빨간 기타 피크 하나가 굴러 나왔다.','I gave advice before I’d even heard the song. The door shut. A red guitar pick slid out under it.'],
      ['“그냥 좋다고 한마디만 해 주면 되잖아.” 닫힌 문 앞에 한참 앉아 있었다.','“All I wanted was for you to say you liked it.” I sat outside the closed door for a long time.'],
      ['“나한테 먼저 물어봐야지.” {D}가 나갔다. 친구에게 보내려던 녹음 파일을 지웠다.','“You have to ask me first.” {D} walked out. I deleted the recording I’d meant to send a friend.'],
      ['허락도 없이 찍은 영상을 지웠다. ‘{D}의 첫 노래’라고 써 둔 한 줄도 지웠다.','I deleted the video I’d taken without asking. Then I erased the one line left on the screen. “{D}’s first song.”']
    ],
    listen:[
      ['둘이서만 들은 노래','A song just for us'],
      ['{D}가 이어폰 한쪽을 내줬다. 무슨 말을 할까 고르다 그냥 한 번 더 들려 달라고 했다.','{D} gave me one earbud. I thought of a dozen things to say and settled on “Again?”'],
      ['다른 데는 안 들려주기로 약속했다. {D}가 어깨에 기댔다. 두 번째 곡도 있었구나.','I promised to keep it between us. {D} leaned against me. There was a second song.'],
      ['후렴에서 내 발끝이 까딱거리자 {D}가 웃었다. “거기 내가 제일 좋아하는 데야.”','My toes kept time with the chorus. {D} grinned. “That’s my favorite part.”'],
      ['{D}와 이어폰을 한쪽씩 나눠 꼈다. 창밖이 캄캄해질 때까지 소파에 붙어 앉았다.','We sat shoulder to shoulder on the sofa, an earbud each, until the windows went black.']
    ],
    stage:[
      ['{D}의 학교 축제 무대','{D} at the school festival'],
      ['가을에 {D}가 그 곡으로 학교 축제에 나갔다. 첫 음을 듣기도 전에 박수를 쳤다.','{D} decided to play the school festival herself. I started clapping before the first note.'],
      ['“맨 앞에 와 줄 거지?” 축제 날, {D}가 객석에서 나를 찾아내고 나서야 기타를 잡았다.','“Front row, okay?” At the school concert {D} waited till she found me in the crowd to pick up her guitar.'],
      ['축제에서 {D}가 부른 노래를 집에 오는 길에 흥얼거렸다. 옆에서 틀린 데를 세 군데나 고쳐 줬다.','I hummed the song from the festival on the way home. {D} corrected me three times.'],
      ['학교 축제 날, 무대에서 {D}가 나를 보고 윙크했다. 박수 치는 걸 깜빡하고 두 손으로 하트만 만들었다.','{D} winked at me from the stage. I forgot to clap. I was too busy making a heart with my hands.']
    ],
    fight:[
      ['한 팀이 싫은 쌍둥이','No duet for the twins'],
      ['“쌍둥이라고 꼭 붙어 다녀야 돼?” 둘이 동시에 외쳤다. 그 말만은 기가 막히게 잘 맞았다.','“Do twins have to do everything together?” Perfect timing. On that, at least, they agreed.'],
      ['{D}가 신청서에서 이름을 지웠다. {S}도 지웠다. 식탁 위에 지우개 가루만 뽀얗게 남았다.','{D} erased her name. {S} did the same. The table was dusted in eraser crumbs.'],
      ['같은 팀으로 신청했다는 말에 숟가락 두 개가 동시에 내려갔다. 다음 날 내가 가서 취소했다.','When I told them I’d signed them up together, two spoons hit the table. I withdrew the form the next day.'],
      ['“두 사람 이름을 한 칸에 쓰는 게 싫어.” 접어 둔 신청서를 다시 펴고 사과부터 했다.','“I hate seeing two names in one box.” I unfolded the form and told them I was sorry.']
    ],
    soloists:[
      ['쌍둥이의 두 무대','Two stages for the twins'],
      ['둘은 다른 팀으로 나갔다. {D}가 노래를 마치자마자 운동장을 가로질러 {S}의 무대로 뛰었다.','They signed up separately. The minute {D} finished I ran across the yard to catch {S} on drums.'],
      ['기타는 강당, 드럼은 운동장. 운동화를 신고 가서 다행이다. 둘 다 첫 곡부터 들었다.','Guitar in the hall, drums in the yard. Good thing I wore sneakers. I caught both opening songs.'],
      ['신청서를 두 장 받아 왔다. 집에선 벽 하나를 사이에 두고 전혀 다른 박자가 들렸다.','They brought back two forms. Two very different rhythms came through the walls at home.'],
      ['{D}는 조용한 노래를, {S}는 록을 골랐다. 두 무대를 오갈 길을 학교 지도에 그려 뒀다.','A ballad for {D}, rock for {S}. I drew a route between the two stages on the school map.']
    ],
    band:[
      ['둘이서 꾸린 밴드','A band of two'],
      ['둘이서만 나가겠다더니 집에서 연습할 때는 나한테도 마라카스를 쥐여 줬다.','A duo for the festival. At home they pressed a pair of maracas into my hands.'],
      ['{D}가 노래하고 {S}가 드럼을 쳤다. 내 몫은 마라카스를 딱 네 번 흔들고 가만히 있기.','{D} began to sing. {S} lifted his sticks. My part was four shakes and then a long silence.'],
      ['둘이 우리 집 주소로 밴드 이름을 지었다. 아무래도 번지수는 빼는 게 좋겠다고 했다.','The twins named the band after our address. I suggested leaving out the house number.'],
      ['쌍둥이 밴드가 생겼다. 셋이 연습하다가 문득 조용해졌다. 현관 밖에서 박수가 들렸다.','The twins had a band. When the three of us stopped rehearsing, someone outside the door applauded.']
    ],
    unsent:[
      ['끝내 못 보낸 문자','The text I never sent'],
      ['마침표를 지웠다 붙였다 하다가 문장을 다 지웠다. 창문에 빗방울이 하나씩 부딪혔다.','I added a period, took it out, then erased the whole thing. Rain tapped the window.'],
      ['번호는 새 전화기에 옮겼다. 보낼 곳을 잃은 한 줄은 수첩 귀퉁이에 옮겨 적었다.','I kept the number in my new phone. I copied the message into a corner of my notebook.'],
      ['이런 말로 시작해도 될까. 묻고 싶은 사람도 {F}여서 그만 전화기를 엎어 뒀다.','Was that any way to start? The friend I wanted to ask was {F}. I set the phone face down.'],
      ['문자를 고치는 사이 수업이 마감됐다. 난 한참 더 그 애 이름을 들여다봤다.','The class filled up while I was editing. I sat looking at her name a little longer.']
    ],
    ring:[
      ['오랜만에 들은 목소리','A familiar voice at last'],
      ['보내자마자 전화가 왔다. “너 아직도 왼쪽 귀로 전화 받아?” 그릇 얘기는 꺼내지도 못했다.','My phone rang at once. “Still taking calls on your left ear?” We never got to the bowls.'],
      ['전화기 너머에서 {F}가 울다가 웃었다. “나 그릇은 많은데. 그냥 너 보러 가도 돼?”','{F} laughed through tears. “I have plenty of bowls. Can I just come and see you?”'],
      ['“나 네 전화 기다렸어.” 냉장고에 기댄 채로 통화하다 보니 창밖에서 새가 울었다.','“I’d been waiting for your call.” I was still sitting against the fridge when the birds began to sing.'],
      ['벨이 한 번 울리기도 전에 {F}가 받았다. “나도 방금 네 번호 눌렀는데.”','{F} picked up before the first ring ended. “I was just dialing you.”']
    ],
    clay:[
      ['도예 교실 옆자리','Side by side in pottery class'],
      ['답장이 없어 혼자 갔다. 옆자리 {C}가 내 그릇을 보더니 말했다. “어머, 우리 둘 다 물결무늬네.”','No reply. I went alone. {C} at the next wheel looked at my bowl. “Yours has waves too!”'],
      ['{F}는 시간이 안 된다고 했다. 첫 수업 날 옆자리 {C}와 찌그러진 그릇을 맞바꿨다.','{F} was busy. My classmate {C} and I traded our lopsided bowls after the first lesson.'],
      ['혼자 등록했다. 나는 찻잔을, 옆자리 {C}는 접시를 만들었다. “이거, 한 벌 같은데요?”','I signed up alone. I made a cup, {C} a saucer. “Looks like we’ve got ourselves a set.”'],
      ['답장이 오기 전에 한 자리만 남았다. 옆자리 {C}가 내 볼에 묻은 흙을 닦아 줬다.','Only one place left and no reply yet. That’s how I met {C}, who wiped the clay off my cheek.']
    ],
    cloud:[
      ['옥상에 내린 비','Rain on the rooftop'],
      ['별 한 개 못 보고 다들 내려갔다. 혼자 남아 망원경에 우산을 씌워 줬다.','Not a star. Everyone went downstairs. I stayed behind to hold an umbrella over the telescope.'],
      ['빗방울이 렌즈에 떨어졌다. 별 보러 온 이웃들이 하나둘 집으로 돌아갔다.','A drop landed on the lens. One by one the neighbors who’d come to watch the sky went home.'],
      ['하늘이 어두워진 게 구름 탓인 줄도 모르고 불을 다 껐다. 온 동네가 빗소리로 가득 찼다.','I switched off every light before I noticed the clouds. Rain filled the neighborhood.'],
      ['내가 예보를 잘못 봤나 보다. 별똥별 대신 옥상 난간에 빗방울이 줄줄이 맺혔다.','I must have misread the forecast. A string of raindrops hung from the railing where the stars should have been.']
    ],
    wish:[
      ['넷이서 본 밤하늘','Four under the stars'],
      ['옥상에선 안 보여 다 같이 강둑에 누웠다. 첫 별이 떨어지자 옆 사람이 내 손을 꽉 쥐었다.','We moved to the riverbank and lay down. When the first star fell, someone squeezed my hand.'],
      ['강둑까지 달려갔다. 별똥별 하나에 넷이 동시에 손가락을 뻗었다. 다음에는 돗자리 두 장을 가져와야겠다.','We ran to the riverbank. Four fingers pointed at one shooting star. Next time we’d need two picnic blankets.'],
      ['구름 사이로 별이 떨어졌다. 옆에서 누가 소원을 소리 내어 빌었다. “다음 달에도 다 같이 오게 해 주세요.”','One star slipped between clouds. A wish out loud beside me. “Please let us all come again next month.”'],
      ['밤이 깊어 강가로 자리를 옮겼다. 다 같이 누워서 별을 세다 보니 서로 존댓말을 잊었다.','We moved down to the river. By the time we’d counted the stars together we were on first-name terms.']
    ],
    lunar:[
      ['아이들과 본 달','Moonwatching with the kids'],
      ['구름이 걷히고 달이 나왔다. 아이들 키에 맞춰 망원경을 낮춰 줬더니 옥상 계단까지 줄이 늘어섰다.','The moon came out. I lowered the telescope for the children. A queue formed all the way down the stairs.'],
      ['한 아이가 달을 보더니 친구 세 명을 더 불러왔다. 다음 주에도 옥상 문을 열기로 했다.','One look at the moon and a girl ran off to get three friends. We decided to open the roof again next week.'],
      ['별똥별 대신 달을 보여 줬다. “우리 집에서도 저 구멍 보여요?” 그날부터 옥상에서 별 수업을 했다.','We looked at the moon instead. “Can I see those holes from my house?” That was my first rooftop lesson.'],
      ['“이거 달이 자꾸 도망가요.” 옆집 아이가 망원경으로 달을 쫓는 동안 나도 오랜만에 맨눈으로 하늘을 봤다.','“The moon keeps running away!” While the girl next door chased it through the lens, I looked up with my own eyes.']
    ]
  };

  const homecoming={
    rain:[
      ['비 오던 첫날','A rainy homecoming'],
      ['입양 절차를 마치고 딸 {D}와 집에 왔다. 현관에 노란 장화 한 켤레가 늘었다.','The adoption was final. My daughter {D} came home, and a pair of yellow boots joined mine by the door.'],
      ['딸 {D}를 입양한 날, 우산 끝에서 물이 똑똑 떨어졌다. 아이가 내 손등을 똑똑 두드렸다.','The day I adopted {D}, water dripped from our umbrella. My daughter tapped the same beat on my hand.'],
      ['입양을 기다리며 붙인 별 스티커를 딸 {D}가 하나씩 뗐다. 비 오는 창에 별이 떴다.','My daughter {D} moved the stars I’d stuck up while waiting for the adoption. Now they shone on the rainy window.'],
      ['입양 서류는 비에 젖을까 봐 품에 안았다. 딸 {D}도 곰을 꼭 그렇게 안고 있었다.','I held the adoption papers close to keep them dry. My daughter {D} held her bear just the same way.']
    ],
    timer:[
      ['처음 함께 찍은 사진','Our first picture'],
      ['딸 {D}의 입양을 기념해 사진을 찍었다. 아이를 무릎에 앉히다 내 얼굴이 반만 나왔다.','We took a photo to celebrate the adoption. As I helped my daughter {D} onto my lap, the camera cut off half my face.'],
      ['입양한 딸 {D}와 첫 사진을 찍었다. 아빠보다 빨리 뛰었는데도 내 얼굴은 반쪽이다.','My first photo with my daughter {D} after the adoption. I ran faster than Dad ever did. Still only half a face.'],
      ['입양 서류를 넣어 둔 사진첩에 딸 {D}와 찍은 사진도 끼웠다. 나는 눈 한쪽만 나왔다.','I slipped our first picture in beside the adoption papers. There was my daughter {D}, and one of my eyes.'],
      ['입양을 기다리며 사 둔 액자에 첫 사진을 넣었다. 딸 {D}는 활짝 웃고 나는 볼만 보인다.','The frame I’d bought while waiting for the adoption finally held a photo. My daughter {D} beaming, and one of my cheeks.']
    ]
  };
  const supper={
    rain:[
      ['비 오는 수요일','A rainy Wednesday'],
      ['{P}와 비를 피해 들어간 식당에서 두 시간이나 얘기했다. “다음 수요일에도 여기서 볼까?”','We ducked in out of the rain and talked for two hours over dinner. “Same place next Wednesday?”'],
      ['찌개가 끓는 동안 빗소리를 들었다. 수요일마다 이렇게 둘이 밥을 먹기로 했다.','Rain pattered as the stew bubbled. We decided to keep Wednesday suppers for ourselves.'],
      ['“수요일 저녁 어때?” {P}가 물었다. “그날도 비 온대.” “그럼 부침개 해 먹자.”','“Dinner on Wednesday?” {P} asked. “It’ll rain again.” “Perfect for pancakes.”'],
      ['우산을 접고 들어온 {P}가 젖은 달력을 폈다. 매주 수요일에 파란 동그라미가 번져 있었다.','{P} came in with a wet calendar. The blue circles around our Wednesday dinners had run.']
    ],
    timer:[
      ['나란히 앉는 날','Side by side'],
      ['둘이 찍힌 마지막 사진을 찾다가 작년까지 거슬러 올라갔다. 수요일 밤은 둘이서 밥을 먹기로 했다.','We had to go back a year to find a photo of us together. We set aside Wednesday nights for dinner.'],
      ['수요일 저녁마다 밥상을 찍기로 했다. 첫 사진엔 국자에 비친 우리 얼굴도 나왔다.','We decided to photograph our Wednesday dinners. The first picture caught both our faces in the ladle.'],
      ['“다음 수요일엔 마주 보고 먹자.” {P}가 휴대폰을 엎어 두었다. 나도 따라 했다.','“Next Wednesday, let’s look at each other over dinner.” {P} turned the phone face down. So did I.'],
      ['수요일 저녁은 둘만 먹기로 했다. 사진을 찍으려니 {P}가 얼른 내 옆으로 의자를 끌어왔다.','Wednesday supper would be just us. When I took out the camera, {P} pulled a chair up beside me.']
    ]
  };
  function script(s,key,face) {
    const opening=s.origin?.growth?.opening;
    if(key==='adopt'&&homecoming[opening])return homecoming[opening];
    if(key==='table'&&supper[opening])return supper[opening];
    if(relatives.flight[key]&&relatives.kite(s))return relatives.flight[key];
    if(relatives.play[key]&&relatives.puppet(s))return relatives.play[key];
    const local=meetings.script(s,key,scenes[key],face);
    if(local)return local;
    if(key==='music'&&face===4)return scenes.headphones;
    // Last autumn he asked for a first date. A couple who already spent
    // several autumns together gets a different conversation about home.
    if(key==='newDate'&&platonic(s))return scenes.marketDates;
    if(key==='lateWed'&&platonic(s))return scenes.marketWedding;
    if(found(s,25)==='music'){
      if(key==='solo')return scenes.friendOnly;
      if(key==='share')return scenes.twoKeys;
      if(key==='wed')return scenes.firstDance;
    }
    if(found(s,25)==='gone'){
      if(key==='solo')return scenes.emptyFlat;
      if(key==='share')return scenes.backTogether;
      if(key==='wed')return scenes.rainWedding;
    }
    return scenes[key];
  }
  function describe(s,r,lang) {
    const key=result(s,r.age,r.face);
    const lines=script(s,key,r.face);
    const shot=take(s,r,key);
    const caption=say(s,lines[1+shot],lang);
    let note='';
    if(key==='sky'){
      const solo=found(s,31)==='solo';
      const answer=say(s,solo
        ?['나는 아이 없이 살기로 했다.','I decided not to have children.']
        :['“우리, 아이 없이 둘이 살자.”','“Let’s keep it just the two of us.”'],lang);
      const nights=say(s,solo
        ?['금요일 밤이면 친구들이 별을 보러 왔다.','Friends came over to stargaze on Fridays.']
        :['금요일 밤마다 둘이 창가에 앉았다.','Friday nights by the window were ours.'],lang);
      return {title:title(s,r.age,lang),text:answer+' '+caption,note:nights};
    }
    if(key==='niece'){
      const answer=say(s,['내 아이를 키우는 일은 미뤄 뒀다.','I put off raising a child of my own.'],lang);
      return {title:title(s,r.age,lang),text:answer+' '+caption,note:''};
    }
    if(key==='table')note=say(s,found(s,31)==='share'
      ?['“결혼은?” “그냥 지금처럼 살자.”','We decided to stay together without getting married.']
      :['냉장고에 붙인 쪽지가 하나만 남았다. ‘수요일에 봐.’','Only one note stayed on the fridge. “See you Wednesday.”'],lang);
    if(key==='adopt'&&found(s,31)==='solo')note=say(s,['엄마도 자고 가셨다. 이불 밖으로 발이 여섯 개나 나와 있었다.','Mom stayed the night. Six feet poked out from under the quilt.'],lang);
    const detail=relatives.note(s,key,shot,lang)||meetings.note(s,key,lang,shot)||note;
    if(key==='solo'&&detail)return {title:title(s,r.age,lang),text:detail,note:caption};
    return {title:title(s,r.age,lang),text:caption,note:detail};
  }
  function action(s,r,lang) {
    return say(s,script(s,result(s,r.age,r.face),r.face)[0],lang);
  }

  // A saved quiet photo contains references, never translated text or a
  // prediction. This keeps both sides of a photo stable across reloads.
  const endings={
    school:['detour',6,['운동장 가는 길','The old schoolyard'],
      ['그날 밤새 통화한 뒤로 봄마다 {F}와 학교를 찾는다. 작년엔 닿던 가지가 올해는 손끝을 간질인다.',
       'Ever since our long phone call, {F} and I go back to school each spring. The branch seems a little higher every year.']],
    pots:['detour',7,['두 사람의 그릇','The cups we made'],
      ['도예 교실 짝꿍 {C}와 장터에 나왔다. 찻잔 한 벌 판 돈으로 팥빙수를 사서 둘이 나눠 먹었다.',
       '{C} and I took our pottery to market. We sold a pair of cups and spent it all on a big bowl of shaved ice.']],
    drive:['detour',8,['첫차보다 먼저','Before the first bus'],
      ['동창회에서 다시 가까워진 {F}가 새벽에 차를 몰고 왔다. “자, 이번엔 해 뜨는 거 보러 가자.”',
       'We’d grown close again since the reunion. {F} pulled up before dawn. “Let’s go see the sun come up.”']],
    aisle:['unison',0,['통로 양쪽에서','Across the aisle'],
      ['쌍둥이 공연에 {P}도 왔다. 통로 건너로 눈인사를 했다. 앙코르를 외치던 우리 목소리가 옛날처럼 딱 맞았다.',
       '{D} and {S} saved us seats across the aisle. Calling for an encore, {P} and I caught each other’s eye. We were both hoarse.']],
    together:['unison',0,['엇박자','Off the beat'],
      ['{P}와 쌍둥이 공연에 갔다. 내가 한 박자 빨리 박수를 쳤다. 무대에서 {D}와 {S}가 동시에 내 쪽을 봤다.',
       '{P} and I went to see the twins play. I clapped a beat early. {D} and {S} both turned to look at me.']],
    triptych:['unison',1,['같이 찍은 건 두 장','Two prints, please'],
      ['셋이 어깨를 붙이고 사진을 찍었다. {D}와 {S}가 한목소리로 두 장을 달란다. “내 것도 있어야지. 세 장 주세요.”',
       '{D} and {S} asked for two prints of our portrait, in unison. “Make it three,” I said. “I want one too.”']],
    littleHand:['unison',2,['작은 손','Tiny hands'],
      ['{D}가 어릴 때 치던 기타를 손녀가 퉁겼다. 줄 하나가 가만히 울렸다. “할머니, 한 번 더 해 줄까?”',
       'My granddaughter plucked one string on the guitar {D} played as a girl. A single note. “Want another one, Grandma?”']],
    kitchenSong:['unison',3,['토요일 신청곡','A Saturday request'],
      ['급식소에 {D}가 기타를 메고 왔다. 첫 곡은 {F}와 내가 밥을 지으며 부르던 노래였다. 다들 숟가락을 놓고 박수를 쳤다.',
       '{D} brought her guitar to the soup kitchen and played the song {F} and I used to sing at the stove. Everyone put down their spoons to clap.']],
    vinyl:['unison',4,['양면에 한 곡씩','Both sides'],
      ['{D}가 제 노래를 음반에 담아 왔다. {P}와 내가 동시에 손을 뻗었다. 빨간 우산을 집던 날처럼.',
       '{D} brought her songs home on vinyl. {P} and I reached for the sleeve at the same time, just like that red umbrella.']],
    lateVinyl:['autumnlove',7,['새로 나온 음반','Just out'],
      ['{D}의 첫 음반에 꽃이 그려져 있다. {L}와 처음 둘이서 장터에 갔을 때 사 온 꽃이다.',
       'Flowers on {D}’s first record. The same kind {L} and I brought home from our first trip to the market together.']],
    replay:['unison',5,['한쪽씩','An ear each'],
      ['{D}가 이어폰 한쪽을 건넸다. 노랫소리 뒤로 내 목소리가 들렸다. “좋다. 한 번만 더 들려줄래?”',
       '{D} handed me an earbud. Behind her singing I heard my own voice. “That’s lovely. Can I hear it once more?”']],
    glaze:['unison',6,['가마를 여는 날','Out of the kiln'],
      ['{C}와 가마 앞에 쪼그려 앉았다. 접시 가득 수국이 피었다. 이번 건 팔지 말고 같이 쓰기로 했다.',
       '{C} and I crouched by the kiln. Blue hydrangeas had bloomed on the plate. We’d keep this one for ourselves.']],
    coffee:['unison',7,['식어 버린 차','Our tea went cold'],
      ['{P}가 파란 찻잔 두 개를 들고 왔다. 차가 식을 때까지 작은 방에 망원경을 들인 날 얘기를 했다.',
       '{P} brought two blue mugs. Our tea went cold as we talked about the day we put the telescope by our window.']],
    secondSky:['autumnlove',8,['금성 하나','The evening star'],
      ['금성을 보러 온 {L}가 창가에서 졸았다. 어깨를 빌려준 채 별이 질 때까지 꼼짝도 안 했다.',
       '{L} came to see Venus and fell asleep by the window. I let him lean on my shoulder, very still, until it set.']],
    picnic:['unison',8,['밤 소풍','After dark'],
      ['이웃들과 언덕에 올랐다. 누가 그러자고 한 적도 없는데 다들 보온병에 코코아를 타 왔다. 별 하나에 한 모금씩.',
       'Up on the hill we unpacked our flasks. Without planning it, we’d all brought hot cocoa. A sip for every star.']],
    oldSky:['unison',8,['가장 먼 소풍','A night picnic'],
      ['내 옆에 앉은 {F}가 별 하나를 가리켰다. “저기까지 실을 이으면 내 목소리가 언제쯤 들릴까?”',
       'Between our neighbors on the hill, {F} pointed at a star. “How long would my voice take to get there on a string?”']],
    quiet:['friends',6,['부치지 않은 편지','An unsent letter'],
      ['‘나랑 그릇 만들러 갈래?’ {F}에게 쓴 편지를 끝내 부치지 못했다. 우표만 붙인 채 수첩에 도로 끼웠다.',
       '“Want to make bowls with me?” I never mailed my letter to {F}. I slipped it back into my notebook, stamp and all.']],
    posted:['friends',6,['우체통 앞에서','At the mailbox'],
      ['‘나랑 그릇 만들러 갈래?’ 문자로 못 보낸 말을 {F}에게 편지로 부쳤다. 봉투가 툭 떨어지는 소리까지 듣고 돌아섰다.',
       '“Want to make bowls with me?” I mailed {F} the words I couldn’t text. I waited for the soft thud before I walked away.']],
    beach:['friends',7,['바다에 가는 날','Our day by the sea'],
      ['{F}와 국수를 먹다 말고 바다를 보러 왔다. 파도 소리가 듣고 싶다더니 둘이서 파도보다 더 떠들었다.',
       'Halfway through lunch {F} and I took off for the beach. We came to hear the waves but talked louder than the sea.']],
    fence:['friends',8,['담 너머 저녁','Over the wall'],
      ['토요일마다 함께 밥을 짓던 {F}가 뒷집으로 이사 왔다. “부침개 식어!” 담장 너머로 먼저 접시가 넘어왔다.',
       '{F}, my Saturday cooking partner, moved in next door. “Pancakes!” A plate sailed over the wall before I could answer.']],
    cups:['friends',8,['담 하나 사이','One wall apart'],
      ['{F}가 우리 뒷집으로 이사 왔다. 종이컵 전화를 다시 이을까 했는데 담 너머로 부침개 접시까지 오간다.',
       '{F} moved in next door. I thought of stringing up our paper cups again. Now we pass pancakes over the wall instead.']],
    eraser:['friends',7,['딱 반씩','Two halves'],
      ['{F}와 바다에 왔다. 내가 기차표를 반듯하게 포개자 {F}가 말했다. “넌 지우개도 그렇게 딱 반으로 잘랐잖아.”',
       'At the seaside I lined up our two tickets. “You were just as precise cutting that eraser,” said {F}.']],
    sorry:['family',6,['문밖에서 못 한 말','Outside the door'],
      ['{D}와 눈길을 걸으며 그날 얘기를 꺼냈다. “미안해. 네 노래였는데.” 따끈한 붕어빵 반쪽이 내 손에 들어왔다.',
       'Walking in the snow, I finally said it. “I’m sorry. That was your song.” {D} pressed half a warm pastry into my hand.']],
    demo:['family',7,['첫 청중','The first listener'],
      ['가스 불을 끄고 {D}에게 전화를 걸었다. “처음부터 한 번 더 불러 줄래?” 이번엔 발로 박자 맞추는 소리까지 들렸다.',
       'I turned off the stove and called {D}. “Sing it again from the top?” This time I could hear her foot tapping.']],
    encore:['family',8,['맨 앞자리','Front row'],
      ['{D}의 공연에 왔다. 맨 앞자리 하나에만 쪽지가 붙어 있었다. ‘학교 축제 때부터 지정석.’',
       'At {D}’s concert only one seat in the front row had a note on it. “Reserved since the school festival.”']],
    splitNames:['twins',3,['각자의 이름','Their own names'],
      ['쌍둥이 사진첩을 둘로 나눴다. {D}가 먼저 한 권을 잡았다. “엄마, 같이 찍은 건 우리 둘 다 줘.”',
       'We made the twins two albums. {D} grabbed the first. “Mom, make two prints if we’re both in it.”']],
    train:['twins',4,['플랫폼에서','On the platform'],
      ['{D}가 첫 순회공연을 떠났다. {S}가 누나 짐을 실어 주고 돌아왔다. “엄마, 내 공연도 이번 주인 거 알지?”',
       '{D} left on tour. {S} put her bags on the train. “Mom, you know I have a gig this week too, right?”']],
    tour:['twins',5,['쌍둥이 밴드','Still a duo'],
      ['{D}와 {S}가 앙코르를 받았다. {S}가 내 쪽을 보고 마라카스를 흔들었다. 오늘은 객석에서 박자만 맞췄다.',
       'An encore for {D} and {S}. He waved a maraca at me from the stage. This time I kept the beat from my seat.']],
    lens:['starlight',6,['다시 맑음','Clearing skies'],
      ['수없이 비를 맞은 망원경을 분해했다. 렌즈를 닦고 들여다보니 맞은편 옥상 고양이 수염까지 보였다.',
       'So many rainy nights. I took my telescope apart, cleaned the lens and counted whiskers on the cat across the way.']],
    camp:['starlight',7,['별 보러 가는 날','A night away'],
      ['별똥별을 같이 보던 넷이 올해도 산에 올랐다. 소원은 이제 다들 소리 내서 빈다. “내년에도 이대로.”',
       'The four of us went up the hill again to see the stars. We wish aloud now. “All of us here next year.”']],
    dome:['starlight',8,['가장 큰 망원경','The biggest telescope'],
      ['옥상에서 발돋움하던 아이가 천문대에 취직했다. 견학을 갔더니 나한테도 발판을 내줬다.',
       'The child who stood on tiptoe on our roof works at an observatory now. On my visit she gave me a step to stand on.']],
    flat:['afterglow',3,['음반 한 장','Side one'],
      ['{L}와 헤어진 가을에 산 음반이 또 튄다. 바늘을 조금만 옮기면 바로 내가 좋아하는 대목이다.',
       'The record I bought when {L} and I parted still skips. One nudge to the needle and there’s my favorite bit.']],
    alone:['afterglow',4,['빗속의 횡단보도','A rainy crossing'],
      ['건널목 저편에 {P}를 닮은 사람이 서 있었다. 신호가 바뀌고 보니 내가 쓰고 온 우산도 빨간색이었다.',
       'Someone across the street looked like {P}. When the light changed I noticed the umbrella I’d brought was red.']],
    invite:['autumnlove',2,['빨간 우산 둘','Two red umbrellas'],
      ['쌍둥이를 마중 나갔다가 {P}를 만났다. 멀리서도 알아봤다. 둘 다 아직 빨간 우산을 쓰고 다닌다.',
       'We’ve been apart for years, but we meet for the twins. Today {P} and I spotted each other at once. Two red umbrellas.']],
    inviteOne:['autumnlove',1,['약속 장소','Where to meet'],
      ['{D} 생일이라 {P}와 셋이 저녁을 먹기로 했다. 우리가 헤어진 지 오래됐어도 만나는 곳은 늘 그 정류장이다.',
       'Birthday dinner for {D}. Long after our split, {P} and I still meet our daughter at the old bus stop.']],
    records:['afterglow',5,['금요일의 선곡','Friday records'],
      ['음반 가게에 모이는 친구가 벌써 넷이다. 금요일엔 돌아가면서 딱 한 곡씩 고른다. 누가 고르든 춤은 다 같이 춘다.',
       'Four of us meet at the record shop on Fridays. One song each, and we all dance no matter who chose it.']],
    windows:['autumnlove',5,['마주 보는 창','Facing windows'],
      ['나와 {L}는 지금도 각자 집에서 산다. 아침마다 창문을 열어 커피 잔으로 건배할 만큼 가깝다.',
       '{L} and I still keep our own homes. They’re close enough for a toast with our morning coffee through the windows.']],
    rain:['afterglow',7,['수요일의 비','Wednesday rain'],
      ['수요일이라 {P}와 저녁을 먹고 나왔다. 우산이 둘인데도 하나만 폈다. 오늘도 한쪽 어깨가 다 젖었다.',
       'Wednesday supper with {P}. We brought two umbrellas, opened just one and walked home with one wet shoulder each.']],
    oldWed:['afterglow',6,['이삿날','Our moving day'],
      ['{P}와 살림을 합친 날이다. 기념일 아침엔 마당을 사이에 두고 첫 커피로 건배한다.',
       'It’s the anniversary of our first home. {P} and I raised our morning mugs to each other across the courtyard.']],
    turn:['afterglow',8,['우리 노래','Our song'],
      ['결혼식에서 틀었던 노래가 나오면 {P}는 아직도 손을 내민다. 한 바퀴만 돌자던 게 어느새 두 곡째다.',
       'Whenever our wedding song comes on, {P} still holds out his hand. One little turn, we said. We’re two songs in.']],
    late:['autumnlove',6,['가을마다','Every autumn'],
      ['{L}와 결혼한 가을부터 해마다 음반을 한 장씩 샀다. 올해 산 음반을 틀고 나란히 발끝으로 박자를 맞췄다.',
       'One record every autumn since I married {L}. We put on this year’s record and tapped our feet in time.']]
  };
  function moment(s,from,to) {
    if(!people(s))return null;
    const make=(id,r,scene)=>meetings.mark(s,{age:when(s,id),from,cause:r.age,bond:scene,cast:cast(s)});
    const next=[58,60,65].filter(id=>from<when(s,id)&&when(s,id)<=to)
      .sort((a,b)=>when(s,a)-when(s,b))[0];
    if(next===58){
      const r=friend(s);
      if(r){
        if(r.bond==='chill'){
          const call=saved(s,52), reunion=s.history.find(x=>x.age===45);
          if(call){
            const photo=make(58,call,({unsent:'quiet',ring:'school',clay:'pots'})[call.bond]);
            if(s.origin?.walk&&call.bond==='unsent'&&call.face===1)photo.mailed=true;
            return photo;
          }
          if(reunion?.band>0)return make(58,reunion,'drive');
        }
        let key={chill:'quiet',meet:'beach',kitchen:'fence'}[r.bond];
        if(r.face%2===0){
          if(key==='fence'&&s.origin?.growth?.picks?.[8]===1)key='cups';
          if(key==='beach'&&s.origin?.growth?.picks?.[8]===0)key='eraser';
        }
        return make(58,r,key);
      }
    }
    if(next===60){
      const r=saved(s,48);
      if(r&&relatives.kite(s))return make(60,r,relatives.outing(s,relatives.windReturns[r.bond]));
      if(r&&relatives.puppet(s))return make(60,r,relatives.outing(s,relatives.returns[r.bond]));
      if(r)return make(60,r,relatives.outing(s,({door:'sorry',listen:'demo',stage:'encore',fight:'splitNames',soloists:'train',band:'tour',
        cloud:'lens',wish:'camp',lunar:'dome'})[r.bond]));
    }
    if(next===65){
      const r=laterLove(s), family=found(s,33);
      const apart=family==='twins'?'invite':birthFamily(family)?'inviteOne':'alone';
      if(r)return make(65,r,({apart,divorce:apart,own:'flat',circle:'records',newDate:'windows',lateWed:'late',
        table:'rain',register:'oldWed',dance:'turn'})[r.bond]);
    }
    if(to>=70){
      const photo=lateVisit(s);
      if(photo&&from<photo.age&&photo.age<=to)return meetings.mark(s,{...photo,from,cast:cast(s)});
    }
    return null;
  }

  // Several branches can meet in one picture, which is filed with each
  // participant only once that picture has actually been turned.
  function lateVisit(s) {
    const teen=saved(s,48), couple=laterLove(s), pal=friend(s);
    if(!teen||!couple||!pal)return;
    const child=found(s,33), partner=couple.bond, call=found(s,52);
    const apart=['apart','divorce'].includes(partner);
    const paired=!apart&&!['own','circle'].includes(partner);
    const late=(couple.slot??couple.age)===44;
    const two=late?'autumn':'love';
    const shot=(age,bond,cause,...people)=>({age:moving(s)?when(s,70):age,bond,cause:when(s,cause),people});
    const response=relatives.later(s);
    if(response)return shot(70,response,60,'family');
    if(child==='twins'){
      if(teen.bond==='fight')return shot(70,'triptych',60,'family');
      return shot(77,apart?'aisle':'together',60,'family','love');
    }
    if(relatives.kite(s))return shot(77,relatives.windEnd[teen.bond],60,'family');
    if(relatives.puppet(s))return shot(77,teen.bond==='door'?'duet':'stitch',60,'family');
    if(call==='clay'&&teen.face%2===0)return shot(70,'glaze',58,'pottery');
    if(child==='sky'){
      if(paired)return shot(77,late?'secondSky':'coffee',65,'family',two);
      if(s.origin?.growth?.picks?.[8]&&(pal.bond!=='chill'||call==='ring'||!call))
        return shot(70,'oldSky',58,'friend','family');
      return shot(70,'picnic',60,'family');
    }
    if(pal.bond==='kitchen'&&teen.face%2===1)return shot(70,'kitchenSong',58,'family','friend');
    if(child!=='niece'&&[2,3,6].includes(teen.face))return shot(70,'littleHand',60,'family');
    if(paired&&teen.bond!=='door')return shot(77,late?'lateVinyl':'vinyl',65,'family',two);
    return shot(79,'replay',60,'family');
  }
  function print(r,lang) {
    const scene=r.bond==='quiet'&&r.mailed?'posted':r.bond;
    const [sheet,cell,title,caption]=relatives.shows[scene]||meetings.print(r,endings[scene]);
    return {src:tile(sheet,cell),title:fill(r.cast,title,lang),text:fill(r.cast,caption,lang)};
  }

  function thread(s,age,lang) {
    if(!people(s))return '';
    const station=radio(s,age,lang);
    if(station)return station;
    const t=pair=>say(s,pair,lang);
    if(age===13)return t(['졸업식 날 {F}와 사진관 앞에 섰다. 창가에 우리처럼 팔짱을 낀 할머니 두 분의 사진이 걸려 있었다.',
      'On graduation day {F} and I saw a picture in the studio window. Two old friends, arm in arm, just like us.']);
    const tie=friend(s)?.bond;
    if(age===47&&tie==='kitchen')return t(['토요일마다 밥을 먹으러 오는 아이들이 연극을 봐 달랬다. 첫 연습 날, 일곱 살 때 대사를 잊고 절만 두 번 한 얘기를 해 줬다.',
      'The kids from our Saturday kitchen asked me to coach their play. I told them how at seven I forgot my lines and bowed twice.']);
    if(age===45&&tie){
      if(tie==='chill')return t(['동창회에 갈까 말까 망설이는데 {F}에게서 연락이 왔다. “지난번엔 미안했어. 냉면 먹을래?”',
        'I was wavering about the reunion when {F} called. “Sorry about last time. Want to get noodles?”']);
      if(tie==='kitchen')return t(['어제 {F}와 배식을 하다가 냉면 얘기가 나왔다. 오늘 동창회에 가기 전에 둘이 한 그릇씩 먹기로 했다.',
        'Yesterday {F} and I were craving cold noodles as we served lunch. We agreed to meet for a bowl before today’s reunion.']);
      return t(['동창회 날이다. 그날 국수를 먹은 뒤로 {F}와 만날 때면 둘 중 하나는 꼭 냉면 얘기를 꺼낸다.',
        'Our class reunion. Ever since our lunch together, {F} and I can’t meet up without someone suggesting cold noodles.']);
    }
    if(age===80&&tie==='chill'&&(found(s,52)==='ring'||!saved(s,52)))return t(['{F}가 새벽부터 전화를 했다. “일어나. 우리 오늘 사진 찍는 날이야.” 벌써 사진관 앞이란다.',
      'At dawn {F} called. “Wake up. It’s picture day.” She was already outside the studio.']);
    if(age===80&&tie==='chill')return t(['일 년에 한 번 안부도 묻지 못하는 사이가 됐다. 그런데 오늘 아침 {F}에게서 사진관 주소가 왔다. “안 잊었지?”',
        'Whole years went by without a word. This morning {F} sent the studio address. “You remember, right?”']);
    return '';
  }

  // The supporting cast can wander into the work and neighborhood stories.
  // Keep the original event and its die. Never introduce a future relative.
  function visit(s,age,lang) {
    if(!people(s))return '';
    const t=pair=>say(s,pair,lang);
    const pal=friend(s)?.bond, family=found(s,33), joined=found(s,31), partner=laterLove(s)?.bond;
    const mom=birthFamily(family);
    const since=age-when(s,33);
    if(age===27&&found(s,25)==='music'&&!joined)return meetings.opening(s,lang)||t(['{P}가 개업 선물로 음반을 한 장 보냈다. 노래가 한 면 다 지나도록 문은 열리지 않았다.',
      '{P} sent a record for opening day. A whole side went by without the door opening.']);
    if(age===32&&joined==='wed'&&!partner)return t(['{P}와 찍은 결혼사진을 액자에 넣어 창가에 걸었다. 이번엔 내가 카메라 뒤에 선다.',
      'I chose a frame for our wedding photo. Today I’d be on the other side of the camera.']);
    if(age===35&&family==='twins'&&since<=3)return t(['새벽부터 쌍둥이가 번갈아 깼다. 커피를 두 잔 마시고 인사 발표를 기다렸다.',
      'The twins took turns waking up before dawn. Two coffees later I waited for news of the promotion.']);
    if(age===45&&pal==='chill')return t(['냉면집에 거의 다 왔을 때 {F}가 졸업사진을 보내 왔다. “나 이거 아직도 갖고 있어.”',
      'As I reached the noodle shop, {F} sent me our graduation photo. “I still have it.”']);
    if(age===39){
      if(mom&&since<5)return family==='twins'
        ?t(['이삿짐을 다 쌌는데 상자 하나가 비었다. 쌍둥이가 그 안에 들어앉아 나올 생각을 않는다.',
            'One box left to pack. The twins had climbed in, and neither wanted to get out.'])
        :t(['마지막 상자에 딸의 곰 인형을 넣었다가 얼른 꺼냈다. 새집에서 제일 먼저 찾을 텐데.',
            'I packed my daughter’s bear, then took it straight back out. She’d want it first thing at the new place.']);
      if(mom&&since>10)return family==='twins'
        ?t(['쌍둥이 방에서 나온 상자마다 이름이 둘씩 적혀 있었다. 그 많은 짐 중에 혼자 쓰는 게 하나도 없나.',
            'Two names on every box from the twins’ room. Did they really share everything?'])
        :t(['딸이 제 짐은 제가 싸겠다며 문을 닫았다. 잠시 뒤 문이 열렸다. “엄마, 테이프 좀.”',
            'My daughter shut the door to do her own packing. A moment later it swung open. “Mom? Tape?”']);
      if(family==='twins')return t(['{D}와 {S}가 각자 제 상자에 자기 이름을 썼다. 두 상자 모두 열면 장난감뿐이다.',
        '{D} and {S} labeled a box each. Both held nothing but toys.']);
      if(mom)return t(['우리 딸 {D}가 제일 먼저 이삿짐을 쌌다. 곰 인형의 얼굴만 상자 밖으로 나와 있었다.',
        'My daughter {D} packed first. Only her bear’s face peeked out of the box.']);
      if(family==='sky')return t(['망원경은 등 뒤에 메고 삼각대는 옆구리에 꼈다. 저 두 개만큼은 내가 나르기로 했다.',
        'Telescope on my back, tripod under one arm. These two things I’d carry myself.']);
    }
    if(age===42&&pal==='kitchen')return t(['토요일마다 {F}와 밥을 짓다 흥얼거리던 노래가 악보 첫 장에 있었다.',
      'The very first song was one {F} and I hum over the Saturday soup pot.']);
    if(age===46&&pal==='kitchen')return t(['{F}가 토요일 밥상에 올릴 반찬을 사러 왔다가 내 수레부터 밀어 줬다.',
      '{F} came for Saturday lunch ingredients and stayed to push my cart.']);
    if(age===49&&relatives.kite(s)&&since>=8)return t(['조카 {D}가 풀어 둔 실타래를 쫓아 고양이가 담장 끝까지 갔다.',
      'My niece {D} let a ball of string unroll. The cat followed it along the wall.']);
    if(age===49&&relatives.puppet(s)&&since>=8)return t(['조카 {D}가 토끼 손인형으로 녀석을 웃겨 보겠단다. 고양이가 웃을 줄 아나?',
      'My niece {D} wants to make that cat laugh with the rabbit puppet. Can cats laugh?']);
    if(age===49&&family==='niece'&&since>=8)return t(['조카 {D}가 녀석을 위한 노래까지 지어 줬다. 살금살금 다가가며 작게 불러 봤다.',
      'My niece {D} wrote a song for this cat. I sang it under my breath as I approached.']);
    if(age===51&&found(s,48)==='band')return t(['쌍둥이가 녹음해 준 곡을 들으며 탑승구를 찾았다. 세 번째 후렴이 나오는 중이다.',
      'I played the twins’ recording on the way to the gate. Third chorus already.']);
    if(age===54&&partner==='table')return t(['저녁 수영은 화요일과 목요일로 골랐다. 수요일은 여전히 {P}와 밥을 먹는다.',
      'Tuesday and Thursday for evening swims. Wednesday is still supper with {P}.']);
    if(age===61&&partner==='newDate')return t(['{L}가 골라 준 의자가 경매에 나왔다. 차를 마실 때마다 한쪽에 걸터앉는 게 영 불편해 보였단다.',
      '{L} had spotted a chair for me. He was tired of seeing me perched on the edge of a stool at tea.']);
    if(age===64&&relatives.kite(s)&&found(s,48)==='stage')return t(['영화 포스터에 제비 한 마리가 보였다. 조카 {D}에게 사진을 한 장 보냈다. “네가 그린 애 맞지?”',
      'There was a swallow on the poster. I sent my niece {D} a picture. “Isn’t that your bird?”']);
    if(age===64&&relatives.puppet(s)&&found(s,48)==='stage')return t(['오늘 영화에는 토끼가 한 마리 나온단다. “이모, 걔 목소리 잘 들어 봐.” {D}가 내 귀에 속삭였다.',
      'My niece {D} whispered, “There’s a rabbit in this film, Auntie. Listen to the voice.”']);
    if(age===64&&found(s,48)==='stage'&&since>=20)return t(['{D}가 영화에 자기 노래가 잠깐 나온다고 했다. 맨 앞줄 한가운데 앉았다.',
      '{D} said I’d hear a little of her song in this film. Front row, dead center.']);
    if(age===66&&family==='sky')return t(['망원경을 올려 두던 자리에 물이 고였다. 수리하시는 분이 내려가며 비 소식이 있다고 하셨다.',
      'Water used to pool under the telescope. On his way down the roofer said it would rain tonight.']);
    if(age===72&&pal==='kitchen')return t(['{F}와 새벽부터 졸업식에 가져갈 김밥을 말았다. 교실에 가서 책상마다 한 줄씩 놓았다.',
      '{F} and I made seaweed rice rolls at dawn for graduation. I put one on each desk.']);
    return '';
  }
  function groups(s,photos,lang) {
    if(!people(s))return [];
    const rows=[];
    function add(id,name,ages){
      const indexes=[];
      const shared=s.origin?.growth?.years?.filter(y=>y.people?.includes(id)).map(y=>y.age)||[];
      photos.forEach((p,index)=>{if(ages.includes(p.age)||shared.includes(p.age))indexes.push(index)});
      if(indexes.length)rows.push({id,name:say(s,name,lang),indexes});
    }
    const timeline=(...ids)=>ids.map(id=>when(s,id)).filter(Number.isFinite);
    const tie=friend(s);
    const start=found(s,31);
    const family=found(s,33);
    const pottery=found(s,52)==='clay';
    const club=found(s,44)==='circle';
    const holidays=meetings.photoAge(s)===11?[11,12]:[];
    if(s.origin?.growth?.newsreel&&s.history.some(r=>r.age===64&&r.band===1))holidays.push(64,69);
    add('friend',['첫 짝꿍 {F}','My deskmate {F}'],[8,s.id===3?null:9,s.origin?.walk&&s.history.some(r=>r.age===10)?10:null,...holidays,13,tie?.age,45,80,...timeline(20,pottery?null:52,pottery?null:58)]);
    add('love',['{P}와 나','{P} and me'],timeline(25,31,41,start==='solo'?null:65));
    if(family){
      const names={baby:['딸 {D}','My daughter {D}'],adopt:['딸 {D}','My daughter {D}'],
        twins:['쌍둥이 {D}와 {S}','The twins, {D} and {S}'],niece:['조카 {D}','My niece {D}'],
        sky:['별을 보는 사람들','Stargazers']};
      const separated=relatives.split(s,found(s,41));
      add('family',names[family],timeline(33,48,60,...(separated?[41,65]:[])));
    }
    if(start==='solo'){
      const friends=s.origin?.walk?.photoClub?['사진 찍는 친구들','Photo club']:['장터에서 만난 친구들','Record club'];
      add('autumn',club?friends:['{L}와 나','{L} and me'],timeline(44,65));
    }
    if(s.id===2&&s.origin?.walk&&s.history.some(r=>r.kind==='start')) {
      const years=s.history.filter(r=>['start','mid','end'].includes(r.kind)).map(r=>r.age);
      if(s.offers[s.job]===35&&s.history.some(r=>r.age===35))years.push(35);
      add('radio',[`함께 방송한 ${host(s,'ko')}`,`My co-host ${host(s,'en')}`],years);
    }
    if(pottery)add('pottery',['도예 교실 짝꿍 {C}','My pottery friend {C}'],timeline(52,58));
    return rows;
  }
  globalThis.Bonds={begin,when,slot,time,groups,isEvent,reunion,people,cast,say,result,commit,source,keptTake,title,question,alternatives,outcomes,before,photo,entry,lead,describe,action,
    moment,print,thread,visit,host,birthFamily,friend,laterLove,found};
})();
