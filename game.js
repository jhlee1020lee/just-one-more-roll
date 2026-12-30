(() => {
  'use strict';
  const $ = q => document.querySelector(q);
  const root = $('#game'), modal = $('#overlay'), narrator = $('#narrator');
  const audio = globalThis.Soundtrack;
  const slot = 'onemoreroll.v03.';
  let unreadable=false,sessionOnly=false;
  function read(name) {
    try { return JSON.parse(localStorage.getItem(slot+name)); }
    catch(e) {
      if(name==='game'){
        unreadable=e instanceof SyntaxError;
        sessionOnly=!unreadable;
      }
      return null;
    }
  }
  function write(name,data) {
    try { localStorage.setItem(slot+name,JSON.stringify(data));return true; }
    catch { return false; }
  }
  const prefs = Object.assign({
    lang: 'en', sawIntro:false,
    music: true, effects: true, quick:false, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
  },read('prefs'));
  let lang = prefs.lang === 'ko' ? 'ko' : 'en';
  let s = null, busy = false, lifted = false;
  let saved = read('game'), prev = read('previous');
  let dialogPage = '', albumIndex = 0, flipped = false, modalFrom = '';
  let albumGroup='';
  const shelf=Albums.collection(()=>localStorage);
  let firstAndLast=false;
  let archiveView=false, selectedBook=null, libraryMessage='', traceIndex=0;
  let episode = '', lastInput = 0, blockedDraft = null;
  if (saved!=null && !Albums.playable(saved?.state)){unreadable=true;saved=null;}
  if (!prev?.firsts || !Array.isArray(prev.firsts)) prev = null;
  const seedParam = new URLSearchParams(location.search).get('seed');
  let requestedSeed = /^\d{1,10}$/.test(seedParam || '') ? Number(seedParam) >>> 0 : null;
  const T = (ko,en) => lang === 'ko' ? ko : en;
  const title = () => T('인생은 한 번만 더','Just One More Roll');
  const ageText = age => age===100/365?T('백일','100 days'):age===9/12?T('생후 9개월','9 months'):T(age+'살','Age '+age);
  const countText = n => T(n+'장',n+(n === 1 ? ' photo':' photos'));
  const years = n => T(n+'년',n+(n === 1 ? ' year':' years'));
  const statName = key => T(key,({재산:'Wealth',관계:'Bonds',행복:'Joy'})[key]);
  const thread = () => Story[lang].threads[s.id];
  const named = age => Story.title(age,lang,s);
  const kept = kind => s.history.find(r => r.kind === kind);
  const now = () => Passages.next(s,lifted)?.age ?? Growing.pending(s) ??
    (dueKeepsake()?74:s.stage === 'career' ? 21 : s.stage === 'done' ? s.last : s.age);
  const scoreIcon = key => ({행복:'heart',재산:'wallet',관계:'pair'})[key];
  const fx = ['studio','bakery','radio','letter'];
  const icons = {
    download:'<path d="M12 2v12m-5-5 5 5 5-5M3 15v6h18v-6"/>',
    archive:'<path d="M3 3h18v5H3zM5 8v13h14V8M9 12h6"/>',
    arrow:'<path d="M2 12h19m-7-7 7 7-7 7"/>',
    pencil:'<path d="M3 21l1-6L16 3q1-1 2 0l3 3q1 1 0 2L9 20zM14 5l5 5M4 15l5 5"/>',
    journal:'<path d="M5 3h15v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v18M10 8h7M10 12h5"/>',
    photos:'<path d="M5 5H2v16h16v-3M6 2h16v15H6zM7 13l4-4 3 3 3-2 4 4"/><circle cx="17" cy="6" r="1"/>',
    gear:'<path d="m10 2-.6 2.6-2 .9-2.4-1-2 3 1.7 2-.3 2-2.4 1v3l2.6.5.9 2-.8 2 3 1.7 1.8-1.6 2 .3.9 1.6h3l.3-2.6 2.2-1 2 .8 1.6-3-1.6-1.9.3-2.4 2-1V8l-2.6-.4-1.4-1.9.5-2.1-2.8-1.3L14 4l-1.4-.2-.4-1.8Z"/><circle cx="12" cy="12" r="3.6"/>',
    home:'<path d="M2 10 12 2l10 8M5 8v13h5v-7h4v7h5V8"/>',
    back:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
    heart:'<path d="M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z"/>',
    wallet:'<path d="M20 7H4q-4-2 0-3l13-2v5M2 5v13q0 2 2 2h16V7M22 11h-6a2 2 0 0 0 0 4h6Z"/>',
    pair:'<circle cx="9" cy="8" r="4"/><path d="M2 20a7 7 0 0 1 14 0M16 4q7 4 0 8M18 14q4 1 4 6"/>',
    redo:'<path d="M3 10A9 9 0 1 1 6 19M3 4v6h6"/>',
    box:'<path d="M2 8h20v4H2zM4 12v9h16v-9M12 8v13M12 8C2 8 5-3 12 8c7-11 10 0 0 0Z"/>',
    flip:'<path d="M6 7V4h12v16H6v-3M4 9q-6 6 9 5l-3-3m3 3-3 3M20 9q3 3 0 5"/>',
  };
  const ico = name => `<svg class="ico icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const button = (action,body,cls='',attr='') => `<button type="button" class="${cls}" data-act="${action}" ${attr}>${body}</button>`;
  const tool = (action,icon,text) => button(action,ico(icon),'tool',`aria-label="${text}" title="${text}"`);
  const grainOf = r => ((s?.seed||0) + (r?.age||0)*7 + (r?.rolls.length||0)*11) % 64;
  function die(face,cls='',variant=4) {
    return `<span class="die ${cls}" aria-hidden="true"><canvas width="344" height="344" data-value="${face}" data-variant="${variant}"></canvas></span>`;
  }
  const previousLife=state=>({id:state.id,firsts:state.firsts,initial:Life.lifespan(state),
    offers:state.job!=null?state.offers:null,road:{previousId:state.road?.previousId}});
  // An empty frame still comes first. A fulfilled promise we have seen
  // before opens on this life's own keepsake and its final photograph.
  function startWithKeepsake(state) {
    return !!((state.origin?.walk?.seen||0)&(1<<state.id)) && state.history.some(r=>r.kind==='end');
  }
  function save() {
    if (!s || archiveView) return;
    saved = {state:s,lifted};
    const atRisk=!write('game',saved);
    if(atRisk&&!sessionOnly&&s.origin?.page!=='birth')warnStorage();
    sessionOnly=atRisk;
    if (s.stage === 'done' && (!s.origin||s.origin.page==='end')) {
      prev=previousLife(s);
      write('previous',prev);
    }
  }
  function warnStorage(){
    let msg=document.getElementById('storage-warning');
    if(msg)return;
    msg=document.createElement('div');
    msg.id='storage-warning';msg.setAttribute('role','alert');
    msg.textContent=T('진행 기록을 저장하지 못했어요. 새로고침하거나 탭을 닫으면 최근 장면이 사라질 수 있어요.',
      'Couldn’t save your progress. Reloading or closing this tab may lose recent photos.');
    document.body.appendChild(msg);
    setTimeout(()=>msg.remove(),8000);
  }
  function language() {
    document.documentElement.lang = lang;
    document.documentElement.classList.toggle('still',!!prefs.reduced);
    document.title = title();
    root.setAttribute('aria-label',title());
    audio.set(prefs.music,prefs.effects);
  }
  const escapeHtml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const player=(state=s)=>escapeHtml(Childhood.name(state,lang));
  const pictures=()=>[...Childhood.list(s,lang),...Growing.list(s,lang),...Passages.list(s,lang),...s.history].sort((a,b)=>a.age-b.age);
  const grouped=all=>Bonds.groups(s,all,lang);
  const byPerson=()=>T('함께한 사람들','People');
  const photoData=r=>r.src?{title:r.title,text:r.text,note:''}:Story.describe(s,r,lang);
  const inIntro=()=>s?.origin && ['birth','hundred','nine','first','held','two','three'].includes(s.origin.page);
  const inFinale=()=>s?.stage==='done' && s.origin?.page==='epilogue';
  const atFarewell=()=>s?.stage==='done' && s.origin?.page==='farewell';
  const dueKeepsake=()=>s.bonus && !lifted && Story.box(s,lang) && (s.age??s.last)>=74;
  const dueBox=()=>dueKeepsake()&&!Passages.next(s,lifted);
  const notice=message=>`<p class="guide">${message}</p>`;
  const line=(text,extra='')=>`<p class="line ${extra}">${text}</p>`;
  const hint=text=>text?`<p class="hand">${text}</p>`:'';
  const actions=html=>`<div class="actions">${html}</div>`;
  const advance=(action,text)=>button(action,`<span>${text}</span>`+ico('arrow'),'primary');
  const art=(src,label='')=>`<span class="picture">${Art.paint(src,label)}</span>`;
  const heading=(age,text)=>`<h1 class="scene-name">${age==null?'':`<span class="age">${ageText(age)}</span>`}<span>${text}</span></h1>`;
  const transient=()=>sessionOnly?`<p class="session-note" role="status">${T('이 탭에서만 이어 할 수 있어요. 새로고침하면 최근 기록이 사라질 수 있어요.','Progress stays in this tab only. Reloading may lose your latest changes.')}</p>`:'';
  const availableBooks=()=>shelf.inspect().books;
  function cover() {
    const resume=!!saved;
    const complete=resume && Albums.complete(saved.state);
    const stored=availableBooks().length?button('library',ico('journal')+'<span>'+T('보관함','Saved albums')+'</span>','library-link',`aria-label="${T('보관함','Saved albums')}"`):'';
    const primary=resume?advance('resume',complete?T('지난 이야기 보기','My last story'):T('이어하기','Continue')):advance('birth',T('시작하기','Start'));
    const other=resume?button('new',T('새로 시작','New game'),'quiet'):'';
    return `<section class="cover">
      <picture class="keyart"><source media="(max-aspect-ratio:4/5)" srcset="${Art.url('sky-tall')}"><img alt="" src="${Art.url('sky')}" fetchpriority="high"></picture>
      <nav class="top-tools">
        <div class="languages" role="group" aria-label="${T('언어 선택','Language')}">
          ${['en','ko'].map(code=>button('select-'+code,code==='en'?'English':'한국어','',
            `lang="${code}" aria-pressed="${code===lang}"`)).join('')}
        </div>${stored}
        ${tool('settings','gear',T('설정','Settings'))}</nav>
      <div class="logo"><h1 aria-label="${title()}"><span>${T('인생은','Just One')}</span><strong>${T('한 번만 더','More Roll')}</strong></h1></div>
      <p class="question">${T('내 인생의 1년을 걸고 다시 굴릴까?','Would you trade a year for another roll?')}</p>
      <div class="start-menu">${primary}${other}${button('rules',T('게임 방법','How to play'),'quiet')}</div>
      ${unreadable?`<p class="session-note" role="status">${T('이전 진행 기록을 읽지 못했어요. 새로 시작할 때까지 그대로 둘게요.','Couldn’t load the previous save. It will stay untouched until you start over.')}</p>`:transient()}
    </section>`;
  }
  function header(age,label,showRecord=true,extra=null) {
    const over=finished();
    const total=over || (s.stage==='rolled' && !inIntro() && !episode) ? Albums.spent(s) : 0;
    const labelText=T('내 기록','My story');
    const spent=over?T('다시 굴리는 데 쓴 시간 '+years(total),years(total)+' spent on retakes')
      :total?T('쓴 시간 '+years(total),years(total)+' spent'):'';
    const recap=over?`<span class="spent-short">${T('쓴 시간','Spent')}<b>${years(total)}</b></span>`:'';
    const record=showRecord?button('stats',ico('journal')+`<span>${spent||labelText}</span>${recap}`,'record'+(spent?' elapsed':''),`aria-label="${[labelText,spent].filter(Boolean).join(', ')}"`):'';
    const album=s.origin?.page==='birth'?'':button('album',ico('photos')+`<span>${T('사진첩','Album')}</span>`,'open-album',`aria-label="${T('사진첩','Album')} ${countText(pictures().length)}"`);
    return `<header class="hud">${heading(age,label)}<nav class="top-tools">${record}${extra??album}${tool('settings','gear',T('설정','Settings'))}</nav></header>`;
  }
  function scene(src,head,words,controls,cls='',over='') {
    return `<section class="stage ${cls}"${src[0]==='table'?` style="--portrait:url(${Art.url('table-tall')})"`:''}>
      <div class="scenery" aria-hidden="true">${art(src)}</div>
      ${head}${over}<div class="script"><div class="copy">${words}</div>${controls}</div>
    </section>`;
  }
  const passageLine=(time,text)=>text?`<p class="passage">${time?`<b>${time}</b> `:''}${text}</p>`:'';
  function passage(target) {
    const {time,text}=Passages.read(s,target,lang,lifted);
    // The date was already on the two cards. Nothing elapsed after picking one.
    return passageLine(target===s.age&&Meetings.decided(s)?'':time,text);
  }
  const either=(prefix,labels)=>actions(labels.map((v,i)=>button(prefix+i,v,'pick')).join(''));
  function growing(age) {
    const r=Growing.picture(s,age,lang);
    const options=Growing.labels(age,lang,s);
    const controls=options.length?either('step',options):actions(advance('step0',T('다음 해로','Next year')));
    return scene(r.src,header(age,r.title),line(r.text),controls,'growing'+(options.length?' decision':''));
  }
  function interlude(next) {
    const r=Passages.snapshot(next,lang);
    const q=FamilyScenes.ask(s,next,lang);
    if(q)return pairOfChoices(q,r.age,r.time,'visit');
    const showedPrompt=next.age===Bonds.when(s,60)&&s.origin?.walk?.visit!=null;
    return scene(r.src,header(r.age,r.title),(showedPrompt?'':hint(r.time))+line(r.text),
      actions(advance('turn',T('다음 장면으로','Next scene'))),'interlude',linkPhoto(next.cause));
  }
  function intro() {
    const o=s.origin, intro=Childhood.list(s,lang);
    if(o.page==='birth'){
      const who=`<label class="name-line"><span>${T('내 이름','Name')}</span>
        <span class="name-edit"><input id="my-name" aria-label="${T('주인공 이름','Character name')}" spellcheck="false" autocomplete="off" autocapitalize="words" maxlength="12" enterkeyhint="next" value="${player()}" />${ico('pencil')}</span></label>`;
      return scene(intro[0].src,header(null,intro[0].title,false),line(intro[0].text),
        actions(who+advance('named',o.growth?T('백일 사진 찍기','100-day photo'):T('첫 생일로','First birthday')))+transient(),'intro naming');
    }
    if(['hundred','nine','two'].includes(o.page)){
      const r=intro.at(-1);
      const opts=o.page==='hundred'
        ?either('reach',T(['손가락을 잡는다','활짝 웃는다'],['Hold on tight','Smile']))
        :actions(o.page==='nine'?advance('birthday',T('첫 생일로','First birthday')):advance('three',T('다음 해로','Next year')));
      return scene(r.src,header(r.age,r.title,false),line(r.text),opts,'intro infancy'+(o.page==='hundred'?' decision':''));
    }
    if(o.page==='first'){
      const call=escapeHtml(Childhood.callName(Childhood.name(s,lang)));
      const words=line(T(`“${call}, 뭐 잡을래?”`,`“Which one, ${player()}?”`));
      const options=Childhood.items.map((item,i)=>button('pick'+i,`<i class="spot" aria-hidden="true"></i><span>${item[lang==='ko'?0:1]}</span>`,'pick')).join('');
      return scene(['table'],header(1,T('돌잡이','First birthday'),false),words,'','intro birthday',`<div class="on-table">${options}</div>`);
    }
    const baby=intro.find(r=>r.age===1),child=intro.find(r=>r.age===3);
    if(o.page==='held')return scene(baby.src,header(1,baby.title,false),line(baby.text),actions(advance('grow',o.growth?T('다음 해로','Next year'):T('두 해 뒤','Two years later'))),'intro grasp');
    return scene(child.src,header(3,child.title,false),line(child.text),actions(advance('begin',o.growth?T('다음 해로','Next year'):T('다음 장면으로','Next scene'))),'intro toddler');
  }

  function linkPhoto(age) {
    if(age==null)return '';
    const index=pictures().findIndex(r=>r.age===age);
    if(index===-1)return '';
    const text=kept('start')?.age===age?T(ageText(age)+'의 약속','Promise at '+age):T(ageText(age)+' 때 사진','Photo at '+age);
    return button('photo',ico('photos')+text,'echo',`data-pos="${index}"`);
  }
  function rollLine(r) {
    const older=r.rolls.slice(0,-1).map(n=>die(n,'old',grainOf(r))).join('');
    return `<span class="rollline" aria-label="${T('나온 눈 ','Rolls ')}${r.rolls.join(', ')}">${older}${die(r.face,'landed',grainOf(r))}<span class="sr-only">${T('주사위 ','Die ')}${r.face}</span></span>`;
  }
  function lead(rolling=false) {
    const prev=s.draft?.rolls.at(-2)||s.history.at(-1)?.face||5;
    const variant=grainOf(s.draft||{age:s.age,rolls:[prev]});
    const location=Art.before(s.age,s);
    const first=s.history.length===0;
    const h=header(s.age,named(s.age),!first||s.rolls.length>1);
    const words=escapeHtml(Childhood.prompt(s,lang));
    const promise=kept('start');
    const artNote=s.kind==='end' && promise
      ?hint(`<span class="promise-year">${T(promise.age+'살의 약속','At '+promise.age)}</span> “${thread()[8]}”`):'';
    const cta=button('roll',die(prev,'hand-die',variant)+T('주사위 굴리기','Roll the die'),'primary throw');
    const intro=first?notice(T('어떤 눈이 나와도 이야기는 이어져요.','Whatever you roll, your story goes on.')):'';
    const tray=rolling?`<div class="throw-zone"><span class="cast">${die(prev,'loose',variant)}</span></div>`:'';
    const echo=linkPhoto(Passages.reference(s,lang));
    return scene(location,h,passage(s.age)+artNote+line(words),actions(cta)+intro,(rolling?'rolling':'ready')+(s.age===4?' first-roll':''),echo+tray);
  }
  function choices(r) {
    // Never look ahead at the next throw or whether a promise is still reachable.
    const {cost}=Life.preview(s);
    const action=r.kind==='bond'?'':Paths.action(s,r,lang);
    const next=advance('keep',action||T('사진 간직하기','Keep photo'));
    const canTry=cost && r!==blockedDraft;
    const redo=canTry?button('ask',ico('redo')+`<span>${T('다시 굴리기','Roll again')}</span><b>${T('수명 −'+years(cost),'−'+years(cost))}</b>`,'retake'):'';
    let tip='';
    if(r===blockedDraft)tip=notice(T('이번엔 다시 굴릴 수 없어요. 시간은 줄지 않았어요.','You can’t reroll this photo. No time was spent.'));
    else if(!cost)tip=notice(T('이 장면에서는 더 굴릴 수 없어요.','You’ve used all three rerolls here.'));
    else if(!s.history.length && r.rolls.length===1)tip=notice(T('1이든 6이든 마음에 들면 간직하세요. 다시 굴리면 수명이 1년 줄어요.','Keep any photo you like, even on a 1. Rolling again costs a year of your life.'));
    else if(r.kind==='start' && r.rolls.length===1)tip=notice(T('위쪽 수첩을 열면 이 약속을 다시 볼 수 있어요.','The journal at the top keeps a copy of this promise.'));
    return actions(redo+next)+tip;
  }
  function result() {
    const r=s.draft,d=Story.describe(s,r,lang);
    const copy=busy&&r.kind==='base'&&r.age===68&&r.face===1
      ?d.text.replace(/^(.+?\.) (.+)$/,'$1 <span class="beat">$2</span>'):d.text;
    const words=line(copy)+hint(d.note)+hint(Paths.invitation(s,r,lang));
    const compare=r.rolls.length>1?button('compare',ico('photos')+T('사진 비교','Compare photos'),'echo compare'):'';
    return scene(Art.print(s,r),header(s.age,d.title),words,choices(r),[13,45,80,18,38,76,22,50,82,37,78,57,61,63,67,68].includes(r.age)?'shot wide':'shot',compare+`<div class="roll-stamp">${rollLine(r)}</div>`);
  }
  function pairOfChoices(q,age,time,prefix) {
    const picks=q.options.map(({src,label,detail},i)=>button(prefix+i,art(src)+
      `<span class="path-label"><strong>${label}</strong><span>${detail||''} ${ico('arrow')}</span></span>`,'path')).join('');
    return `<section class="stage career ${prefix==='visit'?'visit':'outing'}">${header(age,q.title)}
      <div class="fork"><div class="copy">${passageLine(time,q.text)}${q.question?line(q.question):''}</div>
        <div class="paths">${picks}</div></div></section>`;
  }
  function afternoon() {
    return pairOfChoices(Meetings.ask(s,lang),s.age,Passages.read(s,s.age,lang,lifted).time,'plan');
  }
  function career() {
    const jobs=T({24:'회사에 취직한다',27:'골목에 책방을 연다',32:'사진관을 차린다',35:'한 회사에서 오래 일한다'},
      {24:'Take my first office job',27:'Open a bookshop',32:'Start a photo studio',35:'Work toward a promotion'});
    const note=T({24:'첫 월급날',27:'내 책방의 첫 손님',32:'내 사진관을 연다',35:'인사 발표'},
      {24:'my first paycheck',27:'open my own bookshop',32:'open my own studio',35:'promotion day'});
    const paths=s.offers.map((age,i)=>button('job'+i,art(age===24?['returnsheet',2,0]:Art.before(age))+`<span class="path-label"><strong>${s.road?Paths.plan(age,lang):jobs[age]}</strong>${s.road?`<small>${Paths.inspiration(s,age,lang)}</small>`:''}<span>${T(age+'살, ', 'At '+age+', ')}${note[age]} ${ico('arrow')}</span></span>`,'path')).join('');
    const choice=T('어떤 일을 해 볼까?','What kind of work will I do?');
    return `<section class="stage career">${header(21,T('진로','Two paths'),false)}
      <div class="fork"><div class="copy">${passage('career')}${s.origin?.growth?'':hint(Childhood.career(s,lang))}${line(choice)}</div><div class="paths">${paths}</div></div></section>`;
  }
  function boxPage(){
    return scene(Art.keepsake(s),header(74,T('기억 상자','A keepsake')),
      passage('box')+hint(T(s.bonus[0]+'살 때 넣어 둔 물건','A keepsake from age '+s.bonus[0]))+line(Story.box(s,lang)),actions(advance('continue',T('다음 장면으로','Next scene'))),'box-page');
  }
  const lastTitle=()=>T(['엄마 얼굴','초록 털실','나무 숟가락'][s.origin.item],['A picture of Mom','Green yarn','The wooden spoon'][s.origin.item]);
  function lastPhoto(){
    const arrival=Passages.read(s,'last',lang,lifted);
    return dialogFrame(ageText(s.last)+'　'+lastTitle(),
      art(Art.before(100+s.origin.item))+`<p>${arrival.text}</p>`+line(Childhood.closing(s,lang))
      +actions(button('close',T('돌아가기','Go back'),'primary')),'last-photo');
  }
  function epilogue() {
    return scene(Art.before(100+s.origin.item),header(s.last,lastTitle(),false),
      passage('last')+line(Childhood.closing(s,lang)),actions(advance('farewell',T('마지막 장 넘기기','Turn the last page'))),'epilogue',linkPhoto(3));
  }
  function farewell(){
    const childhood=Childhood.list(s,lang).find(r=>r.age===3);
    const caption=childhood?T('세 살 때의 '+player(),player()+', age 3'):player();
    return `<section class="stage farewell">
      ${tool('settings','gear',T('설정','Settings'))}
      <figure>${art(childhood?.src||Art.before(100+s.origin.item))}<figcaption>${caption}</figcaption></figure>
      <h1>${T('나는 <strong>'+s.last+'살</strong>에 세상을 떠났다.','I passed away at <strong>'+s.last+'</strong>.')}</h1>
      ${advance('finish',T('내 이야기 돌아보기','Look back on my life'))}
    </section>`;
  }
  function ending() {
    const early=kept('start'), late=kept('end');
    const half=(r,age)=> {
      if(!r)return button('loss',`<span class="absent"><b>${T('왜 비었을까?','Why?')}${ico('next')}</b></span><span>${T(age+'살의 약속','No photo at '+age)}</span>`,'memory empty');
      const index=pictures().findIndex(record=>record.age===age);
      return button('photo',art(Art.print(s,r))+`<span>${ageText(age)}　${named(age)}</span>`,'memory',`data-pos="${index}"`);
    };
    const title=s.origin?T(player()+'의 '+s.last+'년',player()+'’s '+years(s.last)):T('내가 살아온 '+s.last+'년','My '+years(s.last));
    const used=Albums.spent(s);
    const stored=archiveView||shelf.has(s);
    const pin=archiveView?'':button('pin',ico('archive')+(stored?T('보관 중','Saved'):T('보관하기','Save album')),'keep-book');
    const left=archiveView?button('libraryBack',ico('back')+T('보관함','Saved albums'),'outline'):button('new',ico('redo')+T('새로 시작','New game'),'outline');
    const album=pictures(),first=album.findIndex(r=>r.age===1);
    const hasBoth=first>=0&&s.origin?.page==='end';
    const lastNote=T(['엄마 글씨였다. ‘세 살. 엄마 얼굴을 처음 그려 준 날.’','내가 쳐 놓은 털실 앞에서 엄마는 통행료를 열 번이나 내셨다.','세 살 때 우리 부엌에서 나던 소리다.'],
      ['In Mom’s hand. “Age three. The first time she drew me.”','Mom paid the toll at my yarn gate ten times that day.','The same sound as our kitchen when I was three.']);
    const objects=hasBoth&&firstAndLast;
    const toggle=hasBoth?`<div class="pair-options" role="group" aria-label="${T('사진 두 장','Two photos')}">
      ${button('ourPromise',T('오래된 약속','Our promise'),'quiet',`aria-pressed="${!objects}"`)}
      ${button('firstAndLast',T('돌잡이와 마지막 사진','First birthday & last photo'),'quiet',`aria-pressed="${objects}"`)}</div>`:'';
    const photos=objects?
      button('photo',art(Art.print(s,album[first]))+`<span>${T('돌잡이','At 1')}　${Childhood.items[s.origin.item][lang==='ko'?0:1]}</span>`,'memory',`data-pos="${first}"`)
      +button('lastPhoto',art(Art.before(100+s.origin.item))+`<span>${ageText(s.last)}　${T(['엄마 얼굴','통행료','부엌에서'][s.origin.item],['Mom','Toll gate','The kitchen'][s.origin.item])}</span>`,'memory')
      :half(early,thread()[1])+half(late,s.goal);
    const pair=`<div class="pair">${photos}</div>`;
    const after=s.last-s.goal;
    const when=!early?'':late?(after===0
      ?T('마지막 해에 약속을 지켰다.','I kept my promise in my last year.')
      :T(`약속을 지키고 ${after}년을 더 살았다.`,`I lived ${years(after)} after keeping my promise.`))
      :T(`약속한 날까지 ${-after}년이 남아 있었다.`,`Our promise was still ${years(-after)} away.`);
    const endingWords=objects?(Childhood.lastNote(s,lang)||lastNote[s.origin.item]):Story.closing(s,lang);
    const time=!objects&&when?`<span class="promise-time">${when}</span>`:'';
    return `<section class="stage ending">${header(null,title,true,pin)}
      <div class="ending-body">${toggle}${pair}${line(endingWords+time)}
        ${actions(left+advance('sheets',T('사진첩 보기','Open album')))}
        <div class="end-links">
          ${used?button('traces',ico('redo')+T('다시 굴린 날들','Retakes'),'quiet'):''}
          ${grouped(pictures()).length?button('people',ico('pair')+T('함께한 사람들','People'),'quiet'):''}
          ${cardEnabled()?button('postcard',ico('photos')+cardText(),'quiet'):''}
        </div></div></section>`;
  }
  function panel() {
    if(!s)return cover();
    if (inIntro())return intro();
    const at=Growing.pending(s);
    if (at!=null)return growing(at);
    const next=Passages.next(s,lifted);
    if(next)return interlude(next);
    if (episode==='rolling')return lead(true);
    if (dueBox())return boxPage();
    if (s.stage==='career')return career();
    if (Meetings.pending(s))return afternoon();
    if (s.stage==='done')return inFinale()?epilogue():atFarewell()?farewell():ending();
    return s.stage==='rolled'?result():lead();
  }
  function focusAction(action,scope=root) {
    scope.querySelector('button[data-act="'+action+'"]:not(:disabled)')?.focus({preventScroll:true});
  }
  function render(focus='') {
    root.innerHTML=panel();
    root.classList.toggle('local-warning',sessionOnly&&!archiveView);
    sizeName();
    root.setAttribute('aria-busy',String(busy));
    root.inert=busy;
    Die.paint(root);
    if(focus && !busy)focusAction(focus);
    narrator.textContent=Array.from(root.querySelectorAll('figcaption,h1,.passage,.line,.hand,.guide,.rollline')).map(n=>n.textContent).filter(Boolean).join('. ');
  }
  function showNext(userAction=true,landing=false){
    episode='';
    busy=landing;
    const next=Passages.next(s,lifted);
    const box=dueBox(),done=s.stage==='done'&&!box&&!next;
    const career=s.stage==='career';
    if(done&&s.origin?.page==='play')s.origin.page='epilogue';
    save();
    let focus=box?'continue':done?(inFinale()?'farewell':atFarewell()?'finish':'sheets'):career?'job0':s.stage==='ready'?'roll':'keep';
    const at=Growing.pending(s);
    if(Meetings.pending(s))focus='plan0';
    if(at!=null)focus='step0';
    if(next)focus=FamilyScenes.ask(s,next,lang)?'visit0':'turn';
    if(inIntro())focus=({birth:'named',hundred:'reach0',nine:'birthday',first:'pick0',held:'grow',two:'three',three:'begin'})[s.origin.page];
    render(landing?'':focus);
    if(done){
      audio.end(!s.miss);
      if(atFarewell())audio.duck(true);
    }
    else if(box)audio.cue('letter');
    else if(next){
      Art.preload([Passages.snapshot(next,lang).src]);
      if(dueKeepsake())Art.preload([Art.keepsake(s)]);else Art.prepare(s,s.age);
    }
    else if(inIntro()){
      const sheet=Childhood.firstSheet(s),frames=[[sheet]];
      if(sheet==='bud')frames.push(['first']);
      else if(s.origin.page==='first'||s.origin.page==='held'){
        frames.push(['smallhands']);
        if(sheet==='flash')frames.push(['frontdoor']);
      }
      Art.preload(frames);
      if(s.origin.page==='three')Art.prepare(s,s.age);
    }
    else if(at!=null){
      if(at<20&&at+1!==s.age)Art.preload([Growing.picture(s,at+1,lang).src]);
      else if(career)Art.preload(s.offers.map(a=>Art.before(a)));
      else Art.prepare(s,s.age);
    }
    else if(career)s.offers.forEach(age=>Art.prepare(s,age));
    else if(Meetings.pending(s))Art.preload(Meetings.ask(s,lang).options.map(o=>o.src));
    else {
      Art.prepare(s,s.age);
      if(s.stage==='ready'&&userAction){
        if(s.kind==='bond'){
          const id=Bonds.slot(s,s.age);
          audio.cue(id===25||id===48?'radio':id===20?'letter':'turn');
        }
        else if(s.kind!=='base'&&s.kind!=='follow')audio.cue(fx[s.id]);
      }
      if(s.stage==='rolled'&&s.queue.length)Art.prepare(s,s.queue[0][0]);
      // Load the separate box illustration while the preceding photo is still on screen.
      if(s.bonus && !lifted && s.age<74 && (s.queue[0]?.[0]??Infinity)>74)Art.preload([Art.keepsake(s)]);
    }
    if(userAction)window.scrollTo(0,0);
  }
  const cancelLabel = () => T('돌아가기','Go back');
  function dialogFrame(title,body,cls='',nav='') {
    return `<section class="sheet ${cls}"><header><h2 id="dialog-title">${title}</h2>${nav}${tool('close','close',T('닫기','Close'))}</header>${body}</section>`;
  }
  const flip = (key,text) => button('toggle',`${text}<span class="switch" aria-hidden="true"></span>`,'setting',`role="switch" data-key="${key}" aria-checked="${prefs[key]}"`);
  const pace=()=>flip('quick',T('주사위 빠르게 굴리기','Quick rolls'));
  function options() {
    return dialogFrame(T('설정','Settings'),`${archiveView?'':transient()}<div class="settings">
      ${button('language',T('언어','Language')+`<b>${T('English','한국어')} ${ico('next')}</b>`,'setting')}
      ${flip('music',T('배경 음악','Music'))}
      ${flip('effects',T('효과음','Sound effects'))}
      ${!prefs.reduced?pace():''}
      ${flip('reduced',T('동작 줄이기','Reduce motion'))}
      ${button('rules',T('게임 방법','How to play')+ico('next'),'setting')}
      ${button('credits',T('제작 정보','Credits')+ico('next'),'setting')}
      ${s&&!inIntro()?button('stats',T('내 기록','My story')+ico('next'),'setting'):''}
      ${s ? button('home',T('시작 화면으로','Title screen')+ico('home'),'setting') : ''}
      </div>${button('close',cancelLabel(),'primary')}`);
  }
  function credits(){
    const notes=T([
      ['기획과 개발','사람이 쓴 게임 기획안을 바탕으로 Codex를 사용해 코드와 한국어, 영어 대본을 만들고 다듬었습니다.'],
      ['그림과 소리','삽화는 OpenAI의 이미지 생성 도구로 그렸습니다. Sound로 만든 음악과 효과음을 편집하고, 일부 효과음은 직접 합성했습니다.'],
      ['글꼴','고운바탕과 고운돋움은 각각 Gowun Batang, Gowun Dodum 프로젝트의 글꼴이며, 나눔손글씨 펜은 NHN의 글꼴입니다. 세 글꼴은 SIL Open Font License 1.1에 따라 필요한 글자만 골라 이름을 바꿔 넣었습니다.'],
      ['편집과 테스트','FFmpeg, fontTools, Playwright']
    ],[
      ['Design and development','Based on a human-written game concept. Most of the code and the Korean and English scripts were created and revised with Codex.'],
      ['Illustrations and audio','Illustrations were made with OpenAI’s image generator. Music and effects were made with Sound, with additional editing and synthesized effects.'],
      ['Type','Gowun Batang and Gowun Dodum by the respective Gowun project authors. Nanum Pen Script by NHN Corporation. All three fonts are subset and renamed under the SIL Open Font License 1.1.'],
      ['Editing and testing','FFmpeg, fontTools, Playwright']
    ]);
    return dialogFrame(T('제작 정보','Credits'),
      `<div class="rules"><p>AI Browser Game Jam 6　/　SHAPE UP</p>
      ${notes.map(([k,v])=>`<h3>${k}</h3><p>${v}</p>`).join('')}</div>`+
      button('settings',cancelLabel(),'primary'));
  }
  let helpFromSettings=false, helpAlbum=false;
  let leaf=0,leafCount=0,starting=false;
  function prologue(){
    const pages=[
      [['first',0,1],
        T('태어난 날, 사진 한 장','The very first photo'),
        T('엄마 품에 안긴 아기. 사진을 뒤집어 보니 엄마 글씨로 내 이름이 적혀 있다.',
          'A baby in Mom’s arms. On the back, in her handwriting, is my name.'),
        T('이제 이 아이의 한평생을 사진첩에 담아 보세요. 먼저 이름을 짓고, 백일엔 엄마 손가락을 잡을지, 활짝 웃을지 골라 보세요. 첫돌엔 뭘 집을까요?',
          'This is your life in photos. Start by choosing a name. At 100 days, will you hold Mom’s finger or give her a big smile? On your first birthday, choose what to reach for.')],
      [['puddles',2,2],
        T('네 살, 첫 주사위','Your first roll at four'),
        T('내 종이배가 저 아이한테까지 닿으면, 우리도 친구가 될까?',
          'If my boat makes it all the way across the puddle, will she come over to play?'),
        T('네 살에 처음 주사위를 굴려요. 어떤 선택을 했는지, 몇이 나왔는지에 따라 만나는 사람도, 하는 일도 달라져요. 1이 나와도 그날이 마음에 들면 ‘사진 간직하기’를 누르세요.',
          'Roll the die at four. Your choices and rolls shape who you meet and what work you do. If you like how the day went, choose “Keep photo” even if you rolled a 1.')],
      [['o',1,0],
        T('한 번만 더 굴린다면','Just one more roll?'),
        T('그날을 다시 살 수 있다면, 내게 남은 한 해를 내줄 수 있을까?',
          'Would I give up a year of my life to live that day again?'),
        T('처음 굴릴 때는 수명이 줄지 않아요. 한 장면에서 ‘다시 굴리기’를 세 번까지 누를 수 있어요. 그때마다 수명이 1년, 2년, 4년씩 줄어요. 같은 결과가 나올 수도 있어요. 이전 사진으로는 돌아갈 수 없어요.',
          'The first roll in each scene is free. Choose “Roll again” up to three times. It costs 1 year of your life, then 2, then 4. You may get the same result, and you can’t switch back to the old photo.')],
      [['o',1,2],
        T('마지막 장은 비워 두고','One page at a time'),
        T('“다음엔 꼭 같이 가자.” 그 약속을 지킬 시간이 내게 얼마나 남았을까?',
          '“Next time, let’s go together.” I wonder if we’ll get the chance.'),
        T('몇 살까지 살지는 몰라요. 한 해 차이로 약속을 못 지킬 수도 있어요. ‘내 기록’에서 약속을, ‘사진첩’에서 지나온 날들을 볼 수 있어요. 마지막엔 ‘보관하기’로 사진첩을 남겨 두세요.',
          'You won’t know how long you’ll live. One year could cost you the chance to keep a promise. Check “My story” for plans and “Album” for past photos. At the end, choose “Save album” to keep it in this browser.')]
    ];
    leafCount=pages.length;
    const [src,headline,memory,tip]=pages[leaf],last=leaf===pages.length-1;
    const next=last?(starting?T('이름 짓기','Name the baby'):T('게임 방법','How to play')):T('다음','Next');
    if(!last)Art.preload([pages[leaf+1][0]]);
    return dialogFrame(T('프롤로그','Prologue')+'<small>'+(leaf+1)+' / '+pages.length+'</small>',
      `<div class="leaf-art">${art(src)}${leaf===1||leaf===2?die(leaf===1?1:4):''}</div>
      <div class="leaf-copy" id="leaf-text" aria-live="polite"><h3>${headline}</h3><p class="memory-line">${memory}</p><p>${tip}</p></div>
      <footer>${leaf?button('leaf-prev',ico('back')+T('이전','Back'),'quiet'):''}${advance('leaf-next',next)}</footer>`,
      'prologue',starting&&!last?button('skip-intro',T('건너뛰기','Skip'),'quiet'):'');
  }
  function turnLeaf(dir){
    if(dialogPage!=='prologue'||leaf+dir<0)return;
    if(leaf+dir===leafCount)return endPrologue();
    leaf+=dir;
    audio.cue('turn');
    popup('prologue','leaf-next');
  }
  function endPrologue(){
    if(dialogPage!=='prologue')return;
    if(!starting)return popup('rules','read-intro');
    prefs.sawIntro=true;
    write('prefs',prefs);
    unreadable=false;
    birth();
  }
  function rules() {
    const people=s&&!Bonds.people(s)
      ?T('예전 사진첩을 이어 보고 있어요. 새로 시작하면 친구나 가족과 만나는 날에도 주사위를 굴려요.',
         'You’re in an older album. New lives include rolls for friendships and family.')
      :T('첫 짝꿍을 만나면 ‘내 기록’에서 한 사람과 함께한 날만 모아 볼 수 있어요.',
         'After you meet your deskmate, open My story to see all your photos with one person.');
    const tips=helpAlbum?[
      [T('사진 뒤집기','Turn a photo over'),T('주사위를 굴린 날의 사진을 열고 ‘뒷면 보기’를 눌러 보세요. 그날까지 무슨 일이 있었는지 다시 읽을 수 있어요.',
        'Open a photo from a roll and flip it over to read what led up to that day.')],
      [T('함께한 사람들','People'),people],
      [T('다음 판에도 남기려면','Keeping an album'),T('결말에서 ‘보관하기’를 누르면 이 브라우저에 사진첩이 남아요.',
        'Choose Save album at the end to keep it in this browser when you start a new life.')]
    ]:[
      [T('네 살에 처음 굴려요','Your first roll is at four'),T('앞서 한 선택에 따라 같은 눈도 다른 만남으로 이어져요. 1이 나와도 마음에 들면 간직하세요.',
        'Your choices shape what a roll means. You might want to keep a 1.')],
      [T('다시 굴리면','Rolling again'),T('한 장면에 세 번까지예요. 수명은 1년, 2년, 4년씩 줄어요. 눈이 달라도 결과는 같을 수 있어요. 앞의 사진은 못 골라요.',
        'Up to three times per scene, for 1, 2, then 4 years of life. A different number can give the same result. No going back.')],
      [T('몇 살까지 살까요?','How long will I live?'),T('미리 알 수 없어요. 한 해 차이로 약속한 날을 못 볼 수도 있어요.',
        'You won’t know in advance. A single year can cost you a promise.')]
    ];
    const pages=[['help-die',T('주사위','The die')],['help-pics',T('사진첩','The album')]];
    return dialogFrame(T('게임 방법','How to play'),
      `<div class="help-nav" role="group" aria-label="${T('읽을 내용','Topics')}">${pages.map(([action,label],i)=>
        button(action,label,'',`aria-pressed="${i===Number(helpAlbum)}"`)).join('')}</div>
      <div class="help-text" aria-live="polite">${tips.map(([a,b])=>`<div><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`+
      '<footer>'+button('read-intro',T('프롤로그 보기','Read prologue'),'quiet')+
      button(helpFromSettings?'settings':'close',T('확인','Got it'),'primary')+'</footer>','help-sheet');
  }
  function secondChance(r,topic) {
    const choices=r.kind==='bond'?Bonds.outcomes(s,r,lang,true):(
      r.age===12?T(['신발이 벗겨짐','중간 순위','일등'],['Lose a shoe','Mid-pack','First place']):
      r.age===14?T(['빈 봉투','파출소에 맡김','주인에게 돌려줌'],['Empty bag','Hand it in','Return it']):
        T(['그대로','월급 인상','승진'],['No change','A raise','Promotion'])
    ).map((label,i)=>({faces:[i*2+1,i*2+2],label}));
    const groups=choices.map(({label,faces})=>{
      const current=faces.includes(r.face);
      const mark=current?` <small>${T('지금','Now')}</small>`:'';
      return `<span class="outcome"${current?' aria-current="true"':''}><strong class="outcome-faces">${faces.join(', ')}</strong> ${label}${mark}</span>`;
    }).join(' ');
    return `<p class="at-stake"><b>${topic}</b><span class="outcomes" role="group" aria-label="${T('눈에 따른 결과','Outcomes by roll')}">${groups}</span></p>`;
  }
  function warn() {
    const {cost}=Life.preview(s);
    const promise=kept('start')||(s.kind==='start'?s.draft:null);
    const later=promise && s.age<s.goal;
    const total=Albums.spent(s), today=s.draft.before-s.last;
    const question=T(`${cost}년을 쓰고 다시 굴릴까요?`,`Give up ${years(cost)} to roll again?`);
    const memory=later?`<figure class="promise-slip">${art(Art.print(s,promise))}
      <figcaption><b>${T(promise.age+'살의 약속','A promise at '+promise.age)}</b>“${thread()[8]}”</figcaption></figure>`:'';
    const reminder=later
      ?T('다시 굴리다 보면 약속한 나이까지 살지 못할 수도 있어요.','You might not live long enough to keep this promise.')
      :!promise&&total?T('같은 눈이 나와도 시간은 돌아오지 않아요. 나중에 하게 될 약속을 지키지 못할 수도 있어요.','Even the same roll costs time. You might not live to keep a promise you’ll make later.')
      :T('지금 사진 대신 다음 사진이 남아요. 같은 눈이 나와도 쓴 시간은 돌아오지 않아요.','You can’t go back to this roll. Even if the same number comes up, the time is gone.');
    const time=today?T(`이 사진에 ${today}년을 썼어요. 한 번 더 굴리면 이 한 장에만 ${today+cost}년이 들어요.`,`You’ve spent ${years(today)} on this photo. One more roll brings that to ${years(today+cost)}.`)
      :later?T('같은 눈이 나와도 쓴 시간은 돌아오지 않아요.','Even the same number will cost you the time.')
      :promise?T('다시 굴리면 수명이 줄어요. 얼마나 더 살지는 알 수 없어요.','Each reroll shortens your life. You won’t know how much time you have left.')
      :T('지금 쓰는 1년은 인생의 맨 끝에서 빠져요. 훗날 누군가와 약속한 날까지 살지 못할 수도 있어요.','This year comes off the end of your life. You might miss a promise you haven’t even made yet.');
    const returning=cost===1&&total>0;
    const topic=s.kind==='bond'?Bonds.question(s,s.age,lang)
      :s.kind==='base'&&s.age===12?T('이번엔 몇 등으로 들어올까?','Where will I finish this time?')
      :s.kind==='base'&&s.age===14?T('빨간 지갑은 어떻게 될까?','What will happen to the red purse?')
      :s.kind==='base'&&s.age===35?T('이번 인사 발표에서 승진할까?','Will I get the promotion?'):'';
    const stake=topic?secondChance(s.draft,topic):'';
    const six=!topic&&s.draft.face===6?`<p class="loss-line">${T('6이 나왔어요. 다른 사진도 보고 싶나요?','You rolled a six. Curious what else might happen?')}</p>`:'';
    const sum=total?`<p class="time-sum">${T('지금까지 쓴 시간','Time spent on all rerolls')}<b>${years(total)} → ${years(total+cost)}</b></p>`:'';
    return dialogFrame(question,`<div class="warning">${memory}<div class="warning-copy">${stake}${six}<p>${reminder}</p>
      ${returning||(topic&&later&&!today)?'':`<p>${time}</p>`}${sum}</div></div>
      ${actions(button('cancel',T('취소','Cancel'),'outline')+button('confirm',T(`${cost}년 쓰고 굴리기`,`Spend ${years(cost)}`),'primary danger'))}`,'warning-sheet');
  }
  function scores() {
    return `<div class="scores">${Object.entries(s.totals).map(([key,v])=>`<div>${ico(scoreIcon(key))} ${statName(key)} <b>${v}</b></div>`).join('')}</div>`;
  }
  const finished=()=>s?.stage==='done' && (!s.origin || atFarewell() || s.origin.page==='end') && !dueBox() && !Passages.next(s,lifted);
  function statistics(){
    const pending=s.kind==='start'&&s.stage==='rolled'&&s.draft;
    const promise=kept('start')||pending;
    const current=now(), over=finished();
    const rows=[
      [over?T('세상을 떠난 나이','Age at death'):T('지금 나이','Current age'),over?T(current+'살',String(current)):ageText(current)],
      [T('간직한 사진','Photos kept'),countText(pictures().length)],
      [T('다시 굴리는 데 쓴 시간','Time spent on rerolls'),years(Albums.spent(s))]
    ];
    const quote=promise&&!over?`<p class="pact">“${thread()[8]}”</p>`:'';
    const developing=pending?`<p class="caption developing">${T('‘사진 간직하기’를 누르면 사진첩에 담겨요.',
      '“Keep photo” saves it to your album.')}</p>`:'';
    const status=over&&s.miss?button('loss',T(s.goal+'살의 사진을 놓친 이유','Why there is no photo at '+s.goal)+ico('next'),'text-link'):promise?`<p class="reminder">${kept('end')?T('지킨 약속','Promise kept'):T('약속한 날','Plans for later')}<br><b>${ageText(s.goal)}　${Story.goal(s.id,lang)}</b></p>`:'';
    const memo=status?`<div class="journal-memo">${status}${quote}${developing}</div>`:'';
    const links=[
      grouped(pictures()).length?button('people',ico('pair')+byPerson()+ico('next'),'setting people-button'):'',
      over&&Albums.spent(s)?button('traces',ico('redo')+T('다시 굴린 날들','Retakes')+ico('next'),'setting people-button'):'',
      s.bonus?button('box',ico('box')+T('74살의 기억 상자','My box at 74')+ico('next'),'setting people-button'):''
    ].join('');
    return dialogFrame(T('내 기록','My story'),
      `<div class="journal-pages">
        <div class="journal-side">${memo}
          <div class="tally">${rows.map(([k,v])=>`<p><span>${k}</span><b>${v}</b></p>`).join('')}</div>
        </div>
        <div class="journal-side">
          ${links?`<div class="journal-links">${links}</div>`:''}
          ${scores()}<p class="caption">${T('각 항목은 10점 만점이에요. 연애와 결혼, 아이를 키우는 일에는 점수를 매기지 않아요. 점수는 수명이나 결말을 바꾸지 않아요.',
            'Each score is out of ten. Dating, marriage and parenthood are unscored. Scores don’t change your lifespan or ending.')}</p>
          ${button('close',T('닫기','Close'),'primary')}
        </div>
      </div>`,'journal-sheet');
  }
  function showPeople(){
    const all=pictures(),rows=grouped(all);
    const html=rows.map(({id,name,indexes})=>{
      const frames=indexes.map(i=>{
        const p=all[i],label=ageText(p.age)+' '+photoData(p).title;
        return button('person-photo',art(Art.print(s,p))+`<span>${ageText(p.age)}</span>`,'proof',
          `aria-label="${name} ${label}" data-person="${id}" data-pos="${i}"${i===albumIndex&&(!albumGroup||id===albumGroup)?' aria-current="true"':''}`);
      }).join('');
      return `<section class="strip"><h3>${name}</h3><div class="contact">${frames}</div></section>`;
    }).join('');
    return dialogFrame(byPerson(),html+button('sheets',ico('photos')+T('사진 전체 보기','All photos'),'outline'),'people-sheet');
  }
  function rollOfFilm(all=pictures()){
    const row=albumGroup&&grouped(all).find(gr=>gr.id===albumGroup);
    const indexes=row?row.indexes:all.map((_,i)=>i);
    return {name:row?.name,indexes,position:indexes.indexOf(albumIndex)};
  }
  function pageBy(step,focus){
    const film=rollOfFilm(),next=film.indexes[film.position+step];
    if(next!=null)browse(next,false,focus);
  }
  function album() {
    const all=pictures(),r=all[albumIndex];
    if(!r)return dialogFrame(T('사진첩','Album'),`<p>${T('다음 장면으로 넘어가면 첫 사진이 여기에 남아요.','Move on to keep your first photo here.')}</p>`);
    const film=rollOfFilm(all);
    const d=photoData(r);
    const past=flipped?Passages.recall(s,r,lang,lifted):null;
    const caption=past?.text?line((past.time?`<b>${past.time}</b> `:'')+past.text,'recalled'):line(d.text);
    const pact=!flipped && r.kind==='start'?`<p class="pact">${d.note}</p>`:'';
    let back='';
    if(r.kind==='memory') {
      back=`<strong>${player()}　${ageText(r.age)}</strong>${hint(r.title)}`;
    }else if(r.kind==='child') {
      const pick=s.origin.growth?.picks[r.age];
      const label=Growing.labels(r.age,lang,s)[pick];
      const note=label|| (r.age===0?T('엄마가 남긴 첫 사진','Mom’s first picture of me'):r.age===1?Childhood.items[s.origin.item][lang==='ko'?0:1]:d.title);
      back=`<strong>${player()}　${ageText(r.age)}</strong>${hint(note)}`;
    }else{
      const notes=[d.note,r.kind==='base'&&Paths.invitation(s,r,lang)];
      if(s.bonus?.[0]===r.age && lifted)notes.push(Story.box(s,lang));
      if(finished() && s.miss?.[0]===r.age)notes.push(T(s.goal+'살의 사진을 찍지 못했다.','No photo at '+s.goal+'.'));
      back=`${rollLine(r)}
        <span>${r.kind==='bond'?Paths.action(s,r,lang):statName(r.stat)+'　'+r.from+' → '+r.to}</span>
        <span>${T('다시 굴리는 데 쓴 시간','Time spent on rerolls')}　${years(r.before-r.last)}</span>
        ${notes.filter(Boolean).map(t=>`<span class="written">${t}</span>`).join('')}`;
    }
    const face=flipped?`<span class="backside">${back}</span>`:art(Art.print(s,r),d.text);
    const flip=flipped?T('앞면 보기','Show photo'):T('뒷면 보기','Read the back');
    const retakes=finished() && r.rolls?.length>1?button('retake-detail',ico('redo')+T('다시 굴리기 전 사진','See the other rolls')+ico('next'),'text-link',`data-age="${r.age}"`):'';
    return dialogFrame((film.name||T('사진첩','Album'))+`<small>${film.position+1} / ${film.indexes.length}</small>`,
      `<div class="album-photo">${button('flip',face+`<span class="flip-label">${ico('flip')}${flip}</span>`,'flippable')}
       <h3>${ageText(r.age)}　${d.title}</h3>${caption}${pact}${retakes}</div>
       <div class="pager">${button('prev',ico('back')+T('이전','Prev'),'',!film.position?'disabled':'')+button(film.name?'people':'sheets',ico('photos')+(film.name?T('사람들','People'):T('모아 보기','All photos')))+button('next',T('다음','Next')+ico('next'),'',film.position+1===film.indexes.length?'disabled':'')}</div>`,'album-sheet');
  }
  function contactSheet(){
    const photos=pictures();
    if(!photos.length)return album();
    const memories=photos.map((r,i)=>{
      const label=ageText(r.age)+' '+photoData(r).title;
      return button('photo',art(Art.print(s,r))+`<span>${label}</span>`,'proof',`data-pos="${i}" ${i===albumIndex?'aria-current="true"':''}`);
    });
    return dialogFrame(T('사진 모아 보기','All photos')+`<small>${countText(photos.length)}</small>`,
      `<div class="sheet-links">${grouped(photos).length?button('people',ico('pair')+byPerson()+ico('next'),'text-link'):''}
        ${cardEnabled()?button('postcard',ico('photos')+cardText()+ico('next'),'text-link'):''}</div><div class="contact">${memories.join('')}</div>`,'contact-sheet');
  }
  function takeCaption(shot,d){
    const extra=shot.kind==='bond'&&d.note&&(shot.bond==='solo'||FamilyScenes.split(s,shot.bond))
      ?`<p class="home-note">${d.note}</p>`:'';
    return `<p>${d.text}</p>${extra}`;
  }
  // In play, compare only photographs already developed. Consequences
  // for later birthdays belong exclusively to the finished-album view.
  function compare(){
    const r=s.draft;
    const items=Albums.sequence(s,r).map(({shot,cost,kept},i)=>{
      const label=i?T(`${cost}년 사용`,`${years(cost)} spent`):T('첫 사진','First roll');
      const d=Story.describe(s,shot,lang);
      const stamp=kept?`<span>${T('지금 사진','Current')}</span>`:'';
      return `<li class="take${kept?' chosen':''}">
        <div class="proof-print">${art(Art.print(s,shot))}${stamp}</div>
        <div class="imprint"><div>${die(shot.face,'tiny',grainOf(shot))}<span class="sr-only">${T('나온 눈 ','Rolled ')}${shot.face}. </span>
        <b>${label}</b></div>${takeCaption(shot,d)}</div></li>`;
    }).join('');
    return dialogFrame(ageText(r.age)+'　'+T('사진 비교','Compare photos'),
      `<ol class="retakes">${items}</ol>`+actions(button('close',T('지금 사진으로','Back to this roll'),'primary')),'trace-sheet');
  }
  function traces() {
    const list=Albums.changed(s);
    traceIndex=Math.max(0,Math.min(traceIndex,list.length-1));
    const r=list[traceIndex];
    if(!r)return statistics();
    const frames=Albums.sequence(s,r), times=frames.length-1;
    const total=Albums.spent(s);
    const index=pictures().findIndex(p=>p.age===r.age);
    const title=T('다시 굴린 날들','Retakes');
    const tip=T(`이날은 ${['','한','두','세'][times]} 번 다시 굴려 ${r.before-r.last}년을 썼어요.`,
      `${times===1?'One reroll':times+' rerolls'} on this day cost ${years(r.before-r.last)}.`);
    const after=s.last-s.goal;
    const timing=kept('end') ? (after===0
       ?T(`약속을 지킨 ${s.goal}살에 마지막 사진을 찍었어요.`,`I kept my promise at ${s.goal}, in my last year.`)
       :T(`${s.goal}살에 약속을 지키고 ${after}년을 더 살았어요.`,`I lived ${years(after)} after keeping my promise at ${s.goal}.`))
       :kept('start')?T(`약속을 지키려면 ${-after}년이 더 필요했어요.`,
           `I needed ${years(-after)} more to keep my promise.`):'';
    const dates=list.length<2?'':`<nav class="trace-dates" aria-label="${T('시간을 쓴 날','Years spent by age')}">
      ${list.map((day,i)=>{
        const cost=years(day.before-day.last);
        const info=ageText(day.age)+' '+named(day.age)+T(', '+cost+' 사용',', '+cost+' spent');
        return button('trace-day',ageText(day.age)+`<b>−${cost}</b>`,'',
          `data-age="${day.age}" aria-label="${escapeHtml(info)}" aria-current="${i===traceIndex}"`);
      }).join('')}</nav>`;
    const crossed=(key,date)=>{
      const i=frames.findIndex(item=>item[key]);
      if(i<1)return '';
      const which=T(`${['','첫','두','세'][i]} 번째로 다시 굴리면서 ${frames[i].cost}년을 더 썼어요.`,`The ${['','first','second','third'][i]} reroll cost ${years(frames[i].cost)}.`);
      if(key==='promise'){
        const {cumulative,spent,shot}=frames[i];
        const short=date-shot.last;
        const earlier=cumulative-spent, early=r.age<thread()[1];
        const ordinal=['','첫','두','세'][i]+' 번째';
        const turn=['','first','second','third'][i];
        // Use a whole-day total only if this was the day's only retake.
        const count=traceIndex===1&&frames.length===2
          ?T(`${list[0].age}살에 ${earlier}년, 이날 ${spent}년. 모두 ${cumulative}년을 썼어요.`,
            `${years(earlier)} at age ${list[0].age} and ${years(spent)} here added up to ${years(cumulative)}.`)
          :T(`이날 ${ordinal}로 다시 굴려 모두 ${cumulative}년을 썼어요.`,
            `The ${turn} reroll brought the total to ${years(cumulative)}.`);
        const later=shot.last-s.last;
        const finale=later>0?T(` 이후 ${later}년을 더 써서 결국 ${date-s.last}년이 모자랐어요.`,
          ` I spent ${later} more ${later===1?'year':'years'} and ended up ${years(date-s.last)} short.`):'';
        return count+' '+(early
          ?T(`약속을 한 건 ${thread()[1]}살이었어요. 그 전에 이미 ${date}살까지 ${short}년이 모자랐어요.`,
            `I was ${years(short)} short of ${date} before I even made my promise at ${thread()[1]}.`)
          :T(`그때 ${['다시 사진을 찍기로 한','동생과 빵을 굽기로 한','함께 테이프를 틀기로 한','편지를 열기로 한'][s.id]} ${date}살까지 ${short}년이 모자랐어요.`,
            `That left me ${years(short)} short of ${['our next photo','baking with my sister','playing our tape again','opening my letter'][s.id]} at ${date}.`))+finale;
      }
      return T(`${which} ${date}살에 열기로 한 상자는 끝내 열지 못했어요.`,`${which} The box for your ${date}th birthday stayed shut.`);
    };
    const reason=[crossed('promise',s.goal),crossed('box',74)].filter(Boolean);
    const summary=reason.length?`<p class="trace-reason">${reason.join(' ')}</p>`:'';
    const lost=frames.findIndex(frame=>frame.promise||frame.box);
    const shortfall=frames.some(frame=>frame.promise);
    const active=lost>=0?lost:frames.length-1;
    const strip=`<div class="take-strip" role="group" aria-label="${T('다시 굴린 순서대로 보기','View rolls in order')}">${
      frames.map(({shot,cost,kept},i)=>{
        const label=T(`${i+1}번째 사진, 나온 눈 ${shot.face}, ${cost}년 사용`,`Photo ${i+1}, rolled ${shot.face}, ${years(cost)} spent`);
        return button('take-view',art(Art.print(s,shot))+`<span>${i+1}</span>`,'',
          `aria-label="${label}${kept?T(', 간직한 사진',', kept'):''}" aria-pressed="${i===active}" data-frame="${i}"`);
      }).join('')
    }</div>`;
    const photos=frames.map(({shot,cost,cumulative,kept,promise,box},i)=>{
      const data=Story.describe(s,shot,lang);
      const label=i?T(`${cost}년 사용`,`${years(cost)} spent`):T('첫 사진','First roll');
      const stamp=kept?T('간직한 사진','Kept'):'';
      const again=i>0 && shot.face===r.rolls[i-1]?`<em>${T('같은 눈','Same roll')}</em>`:'';
      const sum=cost&&(cumulative>cost||promise||box)?`<span class="take-total">${T('여기까지 '+years(cumulative),years(cumulative)+' total')}</span>`:'';
      return `<li class="take${kept?' chosen':''}${promise||box?' crossed':''}${i===active?' selected':''}">
        <div class="proof-print">${art(Art.print(s,shot))}${stamp?`<span>${stamp}</span>`:''}</div>
        <div class="imprint"><div>${die(shot.face,'tiny',grainOf(shot))}<span class="sr-only">${T('나온 눈 ','Rolled ')}${shot.face}. </span><b>${label}</b>${sum}${again}</div>
        ${takeCaption(shot,data)}</div>
      </li>`;
    }).join('');
    const nav=button('trace-prev',ico('back')+T('이전','Prev'),'',traceIndex?'':'disabled')
      +button('photo',ico('photos')+T('그날 사진','Kept photo'),'',`data-pos="${index}"`)
      +button('trace-next',T('다음','Next')+ico('next'),'',traceIndex===list.length-1?'disabled':'');
    return dialogFrame(title+`<small>${traceIndex+1} / ${list.length}</small>`,
      `${dates}<div class="trace-lead"><div><h3>${ageText(r.age)}　${named(r.age)}</h3>${summary&&times===1?'':`<p>${tip}</p>`}</div>${summary}</div>
       <div class="roll-view">${strip}<ol aria-live="polite" class="retakes">${photos}</ol></div>
       <p class="time-sum"><b>${T(`다시 굴리는 데 쓴 시간 ${years(total)}`,`All rerolls cost ${years(total)}`)}</b>${timing&&!shortfall?`<span>${timing}</span>`:''}</p>`,
       'trace-sheet ledger',`<div class="pager">${nav}</div>`);
  }
  function traceAt(age,focus='close') {
    if(!finished() || !Albums.spent(s)) return;
    traceIndex=Math.max(0,Albums.changed(s).findIndex(r=>r.age===age));
    albumGroup='';
    return popup('traces',focus);
  }
  function traceBy(dir) {
    const next=traceIndex+dir;
    if(next<0 || next>=Albums.changed(s).length)return;
    traceIndex=next;
    audio.cue('turn');
    popup('traces',dir<0?(next?'trace-prev':'photo'):(next<Albums.changed(s).length-1?'trace-next':'photo'));
  }
  function memoryBox() {
    const at=s.bonus[0],all=pictures(),pos=all.findIndex(r=>r.age===at);
    const record=all[pos]??s.draft;
    const d=Story.describe(s,record,lang);
    return dialogFrame(T('74살의 기억 상자','Memory box at 74'),
      `<div class="reason">${lifted?art(Art.keepsake(s)):art(Art.print(s,record),d.text)}<p>${lifted?Story.box(s,lang):d.note}</p></div>
      ${pos>=0 ? button('photo',ico('flip')+T('그날 사진 보기','View this photo'),'outline',`data-pos="${pos}"`):button('close',cancelLabel(),'primary')}`);
  }

  let cardSelection=null,replacing=0,cardURL=null;
  const cardText=()=>T('네 컷 사진','Photo card');
  const cardEnabled=()=>finished() && pictures().length>=4;
  function cleanCard(){
    if(cardURL)URL.revokeObjectURL(cardURL);
    cardURL=null;
  }
  function postcard() {
    const all=pictures();
    const slots=Postcard.geometry.map(([x,y],i)=>{
      const r=all[cardSelection[i]];
      const label=T('바꿀 사진','Replace photo')+' '+(i+1)+', '+ageText(r.age)+' '+photoData(r).title;
      const box=`left:${100*x/Postcard.size}%;top:${100*y/Postcard.size}%;width:${100*Postcard.width/Postcard.size}%;height:${100*Postcard.frameHeight/Postcard.size}%`;
      return button('swap',ico('pencil'),'replace-photo',`data-frame="${i}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" style="${box}"`);
    }).join('');
    const hint=T('바꾸고 싶은 사진을 누르세요. 이름은 이미지에 넣지 않아요.','Tap a photo to replace it. Your name stays off the card.');
    return dialogFrame(cardText(),`<div class="postcard">
      <canvas role="img" width="1080" height="1080"></canvas>${slots}</div>
      <p class="card-note" role="status">${hint}</p>
      ${actions(button('sheets',T('사진첩','Album'),'outline')+button('download',ico('download')+T('이미지 저장','Save image'),'primary','disabled'))}`,'card-sheet');
  }
  async function develop() {
    const canvas=modal.querySelector('.postcard canvas'),note=modal.querySelector('.card-note');
    const download=modal.querySelector('[data-act=download]');
    const all=pictures();
    const items=cardSelection.map(i=>({src:Art.print(s,all[i]),title:photoData(all[i]).title,age:ageText(all[i].age)}));
    const closing=Story.closing(s,lang);
    const alt=items.map(r=>r.age+' '+r.title).join(', ')+'. '+closing;
    canvas.setAttribute('aria-label',alt);
    canvas.setAttribute('aria-busy','true');
    try{
      await Postcard.paint(canvas,{title:title(),years:T('살아온 '+years(s.last),years(s.last)),closing,items,lang});
      if(!canvas.isConnected || dialogPage!=='postcard')return;
      canvas.setAttribute('aria-busy','false');
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
      if(!blob)throw Error('No image');
      if(!canvas.isConnected || dialogPage!=='postcard')return;
      cardURL=URL.createObjectURL(blob);
      const img=new Image();
      img.alt=alt;
      img.src=cardURL;
      canvas.replaceWith(img);
      download.disabled=false;
    }catch{
      if(!canvas.isConnected)return;
      note.textContent=canvas.getAttribute('aria-busy')==='false'?
        T('이 화면은 캡처해서 간직해 주세요. 단일 HTML 파일이나 웹 버전에서는 이미지로 저장할 수 있어요.',
          'Take a screenshot here, or open the single-file or web edition to save an image.'):
        T('사진을 불러오지 못했어요. 사진첩에서 다시 골라 주세요.','Couldn’t load a photo. Please try again from your album.');
    }
  }
  function chooseFrame(){
    const all=pictures();
    const cells=all.map((r,i)=>{
      const label=ageText(r.age)+' '+photoData(r).title;
      const current=cardSelection[replacing]===i;
      const other=cardSelection.includes(i)&&!current;
      return button('substitute',art(Art.print(s,r))+`<span>${label}</span>`,'proof',
        `data-pos="${i}" ${current?'aria-current="true"':other?'disabled':''}`);
    });
    return dialogFrame(T('어떤 사진으로 바꿀까요?','Choose a replacement'),
      `<div class="contact">${cells.join('')}</div>${button('return-card',cancelLabel(),'outline')}`,'contact-sheet');
  }
  function downloadCard() {
    if(!cardURL || dialogPage!=='postcard')return;
    const anchor=document.createElement('a');
    anchor.href=cardURL;
    anchor.download=T('인생은_한번만더_네컷.png','Just-One-More-Roll.png');
    modal.appendChild(anchor);
    anchor.click();
    anchor.remove();
    modal.querySelector('.card-note').textContent=T('저장이 안 되면 이미지의 글씨 부분을 길게 누르거나 마우스 오른쪽 버튼을 눌러 보세요.',
      'If it didn’t download, press and hold or right-click the title on the image to save it.');
  }

  function newStory() {
    const state=s||saved?.state;
    const complete=Albums.complete(state);
    const stored=complete&&shelf.has(state);
    const note=unreadable?T('새 이야기를 시작하면 읽을 수 없는 이전 진행 기록을 새 기록으로 바꿔요. 보관함은 그대로 남아요.','Starting over replaces the unreadable progress. Your saved albums will stay in place.'):stored?T('보관함에 있는 사진첩은 그대로 남아요.','The copy in Saved albums will stay there.'):complete
      ?T('지금 사진첩은 새 이야기로 바뀌어요. 다시 보고 싶다면 먼저 보관해 주세요.','Starting a new life replaces this album. Save it first if you’d like to read it again.')
      :T('지금까지 모은 사진과 진행 기록이 지워져요.','A fresh album will replace your current life and photos.');
    const pin=complete&&!stored?button('pin',ico('journal')+T('이 사진첩 보관하기','Save this album')+ico('next'),'text-link'):'';
    return dialogFrame(T('새 이야기를 시작할까요?','Start a new life?'),
      `<p class="prompt">${note}</p>${pin}${complete&&!prefs.reduced?pace():''}${actions(button('cancel',T('취소','Cancel'),'outline')+button('birth',T('새로 시작','Start over'),stored?'primary':'primary danger'))}`);
  }
  function pin() {
    const state=s||saved?.state;
    const stored=shelf.has(state);
    const label=stored?T('사진첩을 보관했어요','Album saved'):T('이 사진첩을 보관할까요?','Save this album?');
    const list=shelf.read();
    const limit=list?.length>=Albums.capacity;
    const issue=libraryMessage==='unavailable'||!list ||libraryMessage==='invalid';
    const note=issue?T('이 브라우저에서 사진첩을 저장할 수 없어요. 지금 이야기는 계속 볼 수 있어요.','This browser couldn’t save your album. You can still view this story here.')
      :stored?T('시작 화면의 보관함에서 다시 볼 수 있어요. 새로 시작해도 이 사진첩은 남아요.','Open Saved albums on the title screen to find this story again, even after starting another life.')
      :limit?T(`사진첩 ${Albums.capacity}권을 모두 채웠어요. 보관함에서 한 권을 지우면 이 이야기를 남길 수 있어요.`,`All ${Albums.capacity} spaces are full. Remove one saved album to make room for this story.`)
      :T(`이 브라우저에 주인공의 이름과 사진첩을 ${Albums.capacity}권까지 보관할 수 있어요. 브라우저의 사이트 데이터를 지우면 함께 사라져요.`,
      `Keep up to ${Albums.capacity} albums, including character names, in this browser. Clearing site data will erase them.`);
    const frame=state.history.find(r=>r.kind==='start')||state.history[0];
    const card=`<div class="book-label">${art(Art.print(state,frame))}<b>${player(state)}<br>${years(state.last)}</b></div>`;
    const buttons=issue?button('close',cancelLabel(),'primary')
      :stored||limit?actions(button('close',T('닫기','Close'),'outline')+button('libraryBack',T('보관함 보기','Saved albums'),'primary'))
      :actions(button('cancel',T('취소','Cancel'),'outline')+button('store',T('보관하기','Save album'),'primary'));
    return dialogFrame(label,card+`<p class="prompt" role="status">${note}</p>`+buttons);
  }
  function library() {
    const {books:list,readOnly}=shelf.inspect();
    const note=readOnly?T('일부 기록을 읽지 못했어요. 남아 있는 사진첩은 보기만 할 수 있어요.','Some data couldn’t be read. You can still view these albums, but saving and deleting are disabled.')
      :libraryMessage==='unavailable'||!list?T('이 브라우저의 보관함을 열 수 없어요.','Saved albums aren’t available in this browser.')
      :libraryMessage==='invalid'?T('이 사진첩은 읽을 수 없어요. 다른 사진첩은 그대로예요.','Couldn’t open this album. The others are unchanged.')
      :list.length?T('사진첩을 꺼내 봐도 지금 하던 이야기는 그대로예요.','Looking through these albums won’t change your current story.')
      :T('아직 보관한 사진첩이 없어요.','No albums saved here.');
    const books=(list||[]).map(({id,state})=>{
      const shot=state.history.find(r=>r.kind==='start');
      const attr=`data-book="${id}"`;
      const name=player(state);
      return `<div class="book">
        ${button('read-book',art(Art.print(state,shot))+`<span><strong>${name}</strong><b>${years(state.last)}</b><small>${Story.goal(state.id,lang)}</small></span>`+ico('next'),'book-label',attr)}
        ${readOnly?'':button('remove-book',T('삭제','Remove'),'remove-book',attr+` aria-label="${name} ${T('사진첩 삭제','Remove album')}"`)}
      </div>`;
    }).join('');
    return dialogFrame(T('보관함','Saved albums')+`<small>${list?.length||0} / ${Albums.capacity}</small>`,
      `<p class="prompt" role="status">${note}</p><div class="books">${books}</div>`,'library');
  }
  function removeBook() {
    const state=selectedBook.state;
    return dialogFrame(T('보관함에서 지울까요?','Remove this album?'),
      `<p class="prompt">${T(`${player(state)}의 ${years(state.last)}이 담긴 사진첩을 보관함에서 지워요. 되돌릴 수 없어요. 지금 하던 이야기는 그대로예요.`,
      `Remove ${player(state)}’s ${years(state.last)} from Saved albums? You can’t undo this. Your current story won’t change.`)}</p>
      ${actions(button('library',T('취소','Cancel'),'outline')+button('forget',T('삭제','Remove'),'primary danger'))}`);
  }
  function titleScreen(openShelf=false) {
    dismiss(false);
    save();
    s=null;
    cardSelection=null;
    archiveView=false;
    libraryMessage='';
    selectedBook=null;
    audio.stop();
    render(openShelf?'library':'resume');
    window.scrollTo(0,0);
    if(openShelf)popup('library');
  }
  function openBook() {
    const entry=selectedBook;
    if(!entry)return;
    dismiss(false);
    archiveView=true;
    s=entry.state;
    firstAndLast=startWithKeepsake(s);
    cardSelection=null;
    lifted=entry.lifted;
    albumIndex=0;
    try {
      render('libraryBack');
      window.scrollTo(0,0);
    } catch {
      archiveView=false;
      s=null;
      libraryMessage='invalid';
      render('library');
      popup('library');
    }
  }
  // Keep the way down beside the sticky heading, even after rotation.
  function morePrints(move=false){
    if(!modal.open||!['traces','compare'].includes(dialogPage))return;
    const jump=modal.querySelector('.more-prints');
    if(!jump)return;
    const bottom=modal.getBoundingClientRect().bottom;
    const below=[...modal.querySelectorAll('.take')].filter(el=>el.getBoundingClientRect().bottom>bottom+2);
    const count=below.length;
    if(move&&count){
      const top=modal.querySelector('header').getBoundingClientRect().bottom;
      modal.scrollBy({top:Math.max(below[0].getBoundingClientRect().top-top-5,(bottom-top)*.4),behavior:prefs.reduced?'instant':'smooth'});
      return;
    }
    if(!count&&document.activeElement===jump)focusAction('close',modal);
    jump.hidden=!count;
    const label=T(count+'장 더',count+' more');
    if(count&&jump.textContent.trim()!==label)jump.innerHTML=label+ico('next');
  }
  modal.addEventListener('scroll',()=>morePrints(),{passive:true});
  window.addEventListener('resize',()=>morePrints(),{passive:true});
  function popup(page,focus='close',key='') {
    const dialogs = {
      settings:options, rules, prologue, credits, stats:statistics, warn, album, sheets:contactSheet,people:showPeople,
      traces,compare,lastPhoto,box:memoryBox,
      new:newStory, pin, library, removeBook, postcard, chooseFrame
    };
    if(dialogPage==='postcard')cleanCard();
    if (!modal.open) modalFrom = document.activeElement?.dataset.act || '';
    if (page==='rules'&&dialogPage!=='rules'&&dialogPage!=='prologue'){
      helpFromSettings=dialogPage==='settings';
      helpAlbum=false;
    }
    dialogPage = page;
    modal.innerHTML = dialogs[page]();
    Die.paint(modal);
    if(page==='prologue')modal.setAttribute('aria-describedby','leaf-text');
    else modal.removeAttribute('aria-describedby');
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    if(page==='traces'||page==='compare'){
      modal.querySelector('.trace-sheet header h2').insertAdjacentHTML('afterend',
        button('morePrints','','more-prints',`hidden aria-label="${T('아래에 있는 사진 보기','Show photos below')}"`));
      morePrints();
      document.fonts?.ready.then(()=>morePrints());
    }
    if(page==='traces'){
      const active=modal.querySelector('.trace-dates [aria-current="true"]');
      if(active){
        const nav=active.parentNode;
        nav.scrollLeft=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;
        if(focus==='trace-day'){active.focus({preventScroll:true});return;}
      }
    }
    if(page==='postcard')develop();
    if (page==='sheets'||page==='people'||page==='chooseFrame') (modal.querySelector('[aria-current="true"]')||modal.querySelector('.proof'))?.focus();
    else if (page==='traces'&&focus!=='close')focusAction(focus,modal);
    else if (key) modal.querySelector('[data-key="'+key+'"]')?.focus({preventScroll:true});
    else focusAction(focus,modal);
    if (!modal.contains(document.activeElement)) focusAction('close',modal);
  }
  function dismiss(focus=true) {
    if (!modal.open) return;
    if (dialogPage==='warn') audio.duck(false);
    cleanCard();
    modal.close();
    dialogPage = '';
    albumGroup='';
    if (focus && modalFrom){
      focusAction(modalFrom);
      if(!root.contains(document.activeElement))focusAction(s?'sheets':(saved?'resume':'birth'));
    }
  }
  function browse(index,back=false,focus='flip') {
    albumIndex = Math.max(0,Math.min(index,pictures().length-1));
    flipped = back;
    audio.cue('turn');
    const film=rollOfFilm();
    if (focus==='next' && film.position===film.indexes.length-1 || focus==='prev' && film.position===0) focus='flip';
    popup('album',focus);
  }
  function block() {
    busy = true;
    root.inert = true;
    root.setAttribute('aria-busy','true');
  }
  const pause = ms => prefs.reduced ? Promise.resolve() : new Promise(resolve=>setTimeout(resolve,ms));
  async function roll() {
    const retake = s.stage === 'rolled', p = Life.preview(s);
    if (retake && p.cost && !p.allowed) {
      // A declined attempt leaves the die, the photo and the elapsed years intact.
      blockedDraft=s.draft;
      render('keep');
      return;
    }
    if (!Life.roll(s)) return;
    blockedDraft=null;
    block();
    save();
    if (retake) {
      root.querySelector('.stage')?.classList.add('discard');
      audio.cue('loss');
      audio.cue('turn');
      await pause(230);
    }
    episode = 'rolling';
    render();
    const speed=prefs.quick?Die.quick:1;
    audio.cue('roll',prefs.reduced,speed);
    const roller = root.querySelector('.cast');
    await Die.cast(roller,s.draft.face,grainOf(s.draft),prefs.reduced,speed);
    const start = roller?.querySelector('.loose')?.getBoundingClientRect();
    showNext(true,!prefs.reduced);
    if (prefs.reduced) return;
    const dest = root.querySelector('.rollline .landed');
    const beat = root.querySelector('.shot .beat');
    try {
      const animations=[];
      if(beat?.animate){
        const reveal=beat.animate([{opacity:0},{opacity:1}],{
          delay:690/speed,duration:250/speed,fill:'backwards',easing:'ease-out'
        });
        animations.push(reveal.finished);
      }
      if (start && dest?.animate) {
        const end=dest.getBoundingClientRect();
        const x=start.left+start.width/2-end.left-end.width/2;
        const y=start.top+start.height/2-end.top-end.height/2;
        const zoom=start.width/end.width;
        const flight=dest.animate([
          {transform:`translate(${x}px,${y}px) scale(${zoom})`},
          {transform:'translate(0,0) scale(1)'}
        ], {duration:310/speed,easing:'cubic-bezier(.32,.02,.19,1)'});
        animations.push(flight.finished);
      }
      await Promise.all(animations);
    } catch { /* A cancelled transition leaves the rolled face in place. */ }
    finally {
      busy = false;
      root.inert = false;
      root.setAttribute('aria-busy','false');
      focusAction('keep');
    }
  }
  function takeRequestedSeed(){
    const seed=requestedSeed;
    requestedSeed=null;
    if(seed!=null){
      try {
        const url=new URL(location.href);
        url.searchParams.delete('seed');
        history.replaceState(history.state,'',url.href);
      } catch { /* Some local files cannot change the URL. */ }
    }
    return seed;
  }
  function birth() {
    dismiss(false);
    archiveView=false;
    cardSelection=null;
    const request = takeRequestedSeed(), manual=request!=null;
    const seed = manual ? request : (Math.random()*4294967296)>>>0;
    const previous=s||saved?.state;
    if(previous)prev=previousLife(previous);
    firstAndLast=false;
    s=Life.create(seed,manual?null:prev);
    s.origin=Childhood.start(seed,manual?null:previous);
    albumIndex=0;
    blockedDraft=null;
    lifted=false;
    audio.start();
    showNext();
  }
  function chooseName(){
    if(s?.origin?.page!=='birth')return;
    const raw=$('#my-name')?.value||'';
    s.origin.name=Childhood.clean(raw)||Childhood.name(s,lang);
    s.origin.page=s.origin.growth?'hundred':'first';
    audio.cue('turn');
    showNext();
  }
  function grab(which){
    if(s?.origin?.page!=='first')return;
    s.origin.item=which;
    s.origin.page='held';
    audio.cue('keep');
    showNext();
  }
  async function keep() {
    if (!Life.keep(s)) return;
    block();save();
    root.querySelector('.stage')?.classList.add('keeping');
    audio.cue('keep');
    await pause(210);
    showNext();
  }
  function ask() {
    const p = Life.preview(s);
    if(!p.cost||blockedDraft===s.draft)return;
    // The price may change. The gesture that spends time never does.
    audio.duck(true);
    popup('warn','cancel');
  }
  function respond(target) {
    const action = target.dataset.act;
    if (target.disabled || busy || (modal.open && !modal.contains(target))) return;
    if(archiveView && ['birth','new','keep','ask','roll','finish','continue','confirm','resume','store'].includes(action))return;
    switch(action) {
      case 'birth':
        if(unreadable&&dialogPage!=='new')return popup('new','cancel');
        if(!prefs.sawIntro){
          starting=true;
          leaf=0;
          return popup('prologue','leaf-next');
        }
        unreadable=false;
        return birth();
      case 'read-intro':
        starting=false;
        leaf=0;
        return popup('prologue','leaf-next');
      case 'leaf-prev':return turnLeaf(-1);
      case 'leaf-next':return turnLeaf(1);
      case 'skip-intro':return endPrologue();
      case 'named': return chooseName();
      case 'reach0': case 'reach1':
        if(s.origin?.page!=='hundred')return;
        s.origin.growth.picks[0]=Number(action.slice(-1));
        s.origin.page='nine';
        audio.cue('turn');
        return showNext();
      case 'birthday':
        s.origin.page='first';
        audio.cue('turn');
        return showNext();
      case 'pick0': case 'pick1': case 'pick2':return grab(Number(action.slice(-1)));
      case 'grow': case 'three':
        s.origin.page=action==='grow'&&s.origin.growth?'two':'three';
        audio.cue('turn');
        return showNext();
      case 'begin':
        s.origin.page='play';
        audio.cue('turn');
        return showNext();
      case 'visit0': case 'visit1':
        if(!archiveView&&FamilyScenes.pick(s,lifted,Number(action.slice(-1)))){
          audio.cue('turn');
          showNext(false);
        }
        return;
      case 'turn':
        if(!archiveView&&!FamilyScenes.ask(s,Passages.next(s,lifted),lang)&&Passages.turn(s,lifted)){
          audio.cue('turn');
          showNext();
        }
        return;
      case 'plan0': case 'plan1':
        if(!archiveView&&!Passages.next(s,lifted)&&Meetings.pick(s,Number(action.slice(-1)))){
          audio.cue('turn');
          showNext(false);
        }
        return;
      case 'step0': case 'step1':
        if(Growing.remember(s,Number(action.slice(-1)))){
          audio.cue('turn');
          showNext();
        }
        return;
      case 'farewell':
        if(!inFinale())return;
        s.origin.page='farewell';
        audio.cue('turn');
        showNext();
        return;
      case 'finish':
        if(!atFarewell()||getComputedStyle(target).opacity==='0')return;
        audio.duck(false);
        s.origin.page='end';
        firstAndLast=startWithKeepsake(s);
        audio.cue('turn');
        save(); render('sheets');
        return;
      case 'resume':
        if (!saved) return;
        // Resuming a life must not leave a seed waiting for the next new game.
        takeRequestedSeed();
        s=saved.state;
        firstAndLast=startWithKeepsake(s);
        lifted=saved.lifted;
        audio.start();
        try{return showNext()}
        catch{
          s=null;saved=null;unreadable=true;
          audio.stop();
          render('birth');
          return;
        }
      case 'home':return titleScreen();
      case 'libraryBack':return titleScreen(true);
      case 'library':
        libraryMessage='';
        return popup('library');
      case 'pin':
        if(archiveView||!Albums.complete(s||saved?.state))return;
        libraryMessage='';
        return popup('pin','cancel');
      case 'store':
        if(dialogPage!=='pin'||archiveView)return;
        libraryMessage=shelf.add(s||saved?.state,s?lifted:saved.lifted);
        render();
        return popup('pin');
      case 'read-book': case 'remove-book':
        if(dialogPage!=='library'||s)return;
        selectedBook=availableBooks().find(b=>b.id===Number(target.dataset.book));
        if(!selectedBook)return popup('library');
        if(action==='read-book')return openBook();
        return popup('removeBook','library');
      case 'forget':
        if(dialogPage!=='removeBook'||!selectedBook)return;
        libraryMessage=shelf.remove(selectedBook)?'':'unavailable';
        selectedBook=null;
        render();
        return popup('library');
      case 'settings':
        if(s?.origin?.page==='birth' && $('#my-name')?.value!==Childhood.name(s,lang)){
          s.origin.name=Childhood.clean($('#my-name')?.value);
          save();
        }
        return popup('settings');
      case 'loss': if(finished()&&s.miss)return traceAt(s.miss[0]);return;
      case 'box':
        if(finished()&&s.extraLost)return traceAt(s.extraLost[0]);
        if(s.bonus)return popup('box');
        return;
      case 'postcard':
        if(!cardEnabled())return;
        cardSelection??=Postcard.selection(s,pictures());
        return popup('postcard');
      case 'swap':
        if(dialogPage!=='postcard')return;
        replacing=Number(target.dataset.frame);
        return popup('chooseFrame');
      case 'substitute':
        if(dialogPage!=='chooseFrame')return;
        cardSelection=Postcard.exchange(cardSelection,replacing,Number(target.dataset.pos),pictures().length);
        audio.cue('keep');
        return popup('postcard');
      case 'return-card':return popup('postcard');
      case 'download':return downloadCard();
      case 'compare':
        if(!archiveView&&s?.stage==='rolled'&&s.draft?.rolls?.length>1)return popup('compare');
        return;
      case 'traces': return traceAt();
      case 'retake-detail':return traceAt(Number(target.dataset.age));
      case 'trace-day':
        if(dialogPage!=='traces'||!finished())return;
        audio.cue('turn');
        return traceAt(Number(target.dataset.age),'trace-day');
      case 'take-view': {
        if(dialogPage!=='traces'||target.getAttribute('aria-pressed')==='true')return;
        const i=Number(target.dataset.frame),frames=modal.querySelectorAll('.take');
        if(!frames[i])return;
        modal.querySelectorAll('.take-strip button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
        frames.forEach((el,j)=>el.classList.toggle('selected',i===j));
        audio.cue('turn');
        morePrints();
        return;
      }
      case 'morePrints':return morePrints(true);
      case 'trace-prev': case 'trace-next':return traceBy(action==='trace-prev'?-1:1);
      case 'help-die': case 'help-pics':
        if(dialogPage!=='rules')return;
        helpAlbum=action==='help-pics';
        return popup('rules',action);
      case 'rules': case 'stats': case 'credits': return popup(action);
      case 'new': return popup(action,'cancel');
      case 'select-en': case 'select-ko': case 'language':
        lang = prefs.lang = action==='language'?T('en','ko'):action.slice(-2);
        write('prefs',prefs);
        language();
        render(action);
        if (modal.open) popup('settings','language');
        return;
      case 'toggle': {
        const key = target.dataset.key;
        prefs[key] = !prefs[key];
        write('prefs',prefs);
        language();
        target.setAttribute('aria-checked',String(prefs[key]));
        if (key==='effects' && prefs.effects) audio.cue('turn');
        if (key==='reduced')popup('settings','toggle',key);
        return;
      }
      case 'close': case 'cancel': return dialogPage==='chooseFrame'?popup('postcard'):dismiss();
      case 'album': return browse(pictures().length-1);
      case 'ourPromise': case 'firstAndLast':
        if(s?.stage==='done'&&s.origin?.page==='end'&&!modal.open){
          if(firstAndLast!==(action==='firstAndLast'))audio.cue('turn');
          firstAndLast=action==='firstAndLast';
          render(action);
        }
        return;
      case 'lastPhoto':
        if(firstAndLast&&s?.stage==='done'&&s.origin?.page==='end')return popup('lastPhoto');
        return;
      case 'people':
        if(dialogPage!=='album'&&dialogPage!=='sheets'){albumIndex=0;albumGroup='';}
        return popup('people');
      case 'person-photo':albumGroup=target.dataset.person;return browse(Number(target.dataset.pos));
      case 'sheets': albumGroup='';if(!modal.open)albumIndex=0;return popup('sheets');
      case 'photo': return browse(Number(target.dataset.pos));
      case 'flip': return browse(albumIndex,!flipped);
      case 'prev': case 'next': return pageBy(action==='prev'?-1:1,action);
      case 'job0': case 'job1':
        if (Life.choose(s,Number(action.slice(-1)))) {
          audio.cue('turn');
          showNext();
        }
        return;
      case 'continue':
        lifted=true;
        audio.cue('turn');
        return showNext();
      case 'keep': return keep();
      case 'roll': if (s.stage==='ready'&&!Meetings.pending(s)) return roll(); return;
      case 'ask': return ask();
      case 'confirm': if (dialogPage==='warn') { dismiss(false); return roll(); } return;
    }
  }
  document.addEventListener('click',e=>{
    const target = e.target.closest('button[data-act]');
    if (!target || busy) return;
    const now = performance.now();
    // Secondary clicks only count after a change of scene has settled.
    const guarded = ['birth','named','reach0','reach1','birthday','pick0','pick1','pick2','grow','three','begin','step0','step1','plan0','plan1','visit0','visit1','turn','farewell','finish','keep','roll','ask','confirm','job0','job1','continue'];
    if (guarded.includes(target.dataset.act)) {
      if (now-lastInput<180 && lastInput>0) return;
      lastInput=now;
    }
    respond(target);
  });
  modal.addEventListener('cancel',e=>{ e.preventDefault();if(dialogPage==='chooseFrame')popup('postcard');else dismiss(); });
  modal.addEventListener('click',e=>{
    if (e.target===modal) {
      const r=modal.getBoundingClientRect();
      if (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dismiss();
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.target.id==='my-name'){
      if(e.key==='Enter'&&!e.isComposing&&!e.repeat&&!busy&&!modal.open){e.preventDefault();chooseName()}
      return;
    }
    if (e.key==='Enter' || e.key===' ') {
      if (busy || e.repeat) e.preventDefault();
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if(dialogPage==='prologue'&&['ArrowLeft','ArrowRight'].includes(e.key)){
      e.preventDefault();
      if(!e.repeat)turnLeaf(e.key==='ArrowLeft'?-1:1);
      return;
    }
    if(dialogPage==='traces'){
      if(e.target.closest('.take-strip')&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
        e.preventDefault();
        const choices=[...modal.querySelectorAll('.take-strip button')];
        const next=choices.indexOf(e.target.closest('button'))+(e.key==='ArrowRight'?1:-1);
        const item=e.key==='Home'?choices[0]:e.key==='End'?choices.at(-1):choices[next];
        if(item){item.focus({preventScroll:true});item.click();}
        return;
      }
      if(e.key==='ArrowLeft')traceBy(-1);
      if(e.key==='ArrowRight')traceBy(1);
      return;
    }
    if (dialogPage!=='album')return;
    if (e.key==='ArrowLeft')pageBy(-1,'flip');
    if (e.key==='ArrowRight')pageBy(1,'flip');
  });
  language();
  render();
  function sizeName(){
    const field=root.querySelector('#my-name');
    if(field)field.classList.toggle('long-name',field.value.length>6);
  }
  root.addEventListener('input',e=>{if(e.target.id==='my-name')sizeName()});
  root.addEventListener('focusin',e=>{if(e.target.id==='my-name') e.target.select()});
  Art.preload([['first'],[matchMedia('(max-aspect-ratio:2/3)').matches?'table-tall':'table']]);
})();
