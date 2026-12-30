(() => {
  'use strict';

  // The route lives with this particular album. An album with no walk
  // predates the two decisions and retains its original photos and rolls.
  const walk=s=>s?.origin?.walk;
  const place=s=>walk(s)?.venue;
  const isNew=v=>v==='screening'||v==='flowerstand';
  const side=lang=>lang==='en'?1:0;
  const say=(s,line,lang)=>globalThis.Bonds.say(s,line,lang);
  const found=(s,id)=>globalThis.Bonds.found(s,id);
  const choices={
    vinyl:[['crossroads',0,1],['음반 가게에 간다','Browse the records'],['비가 쏟아지기 전에','Before the rain']],
    screening:[['screening',0,0],['골목 극장에 간다','Catch a movie'],['앞에서 두 번째 줄','A seat in the second row']],
    flowerstand:[['flowerstand',0,0],['꽃시장에 간다','Visit the flower market'],['창가에 놓을 화분 하나','A pot for the windowsill']],
    call:[['detour',0,2],['먼저 전화한다','Make the call'],['“밥 먹었어?”','“Have you eaten?”']],
    photo:[null,['옛날 사진을 보낸다','Send an old photo'],['“이날 기억나?”','“Remember this?”']]
  };
  function routes(s) {
    const list=['flowerstand','vinyl','screening'].filter(v=>v!==walk(s)?.avoid);
    const face=s.history.find(p=>p.kind==='bond'&&(p.slot??p.age)===20)?.face||1;
    const n=((s.seed>>>3)+face)%list.length;
    return [list[n],list[(n+1)%list.length]];
  }
  function pending(s) {
    const w=walk(s);
    if(!w||s.kind!=='bond'||s.stage!=='ready'||s.road?.people!==2||s.origin.page!=='play')return '';
    const id=globalThis.Bonds.slot(s,s.age);
    if(id===25&&!w.venue)return 'venue';
    if(globalThis.Bonds.reunion(id)&&!w.reach)return 'reach';
    return '';
  }
  function decided(s){
    if(s.kind!=='bond'||!walk(s))return false;
    const slot=globalThis.Bonds.slot(s,s.age);
    return slot===25?!!place(s):globalThis.Bonds.reunion(slot)&&!!walk(s).reach;
  }
  function photoAge(s){
    return ['garden','tabby'].includes(s?.origin?.growth?.summer)?11:8;
  }
  // The same farewell can lead to three different reasons to get in touch.
  // Use the summer already in this album, without drawing a new result.
  const reunions={
    radio:{
      part:['{F}가 이사 간 뒤로 연락이 끊겼다. 휴대폰에 그 애 번호가 아직 남아 있다.','We lost touch after {F} moved away. I still have her number.'],
      mail:['{F}의 편지를 정리하다 소인을 다시 봤다. 우리 동네다. 언제 여기까지 왔지?','I checked the postmark on a letter from {F}. My own town. When was she here?'],
      pals:['{F}와 한 달에 한 번씩 먹던 떡볶이. 올해는 아직 한 번도 못 먹었다.','{F} and I used to meet for spicy rice cakes every month. Not once this year.']
    },
    garden:{
      part:['봉숭아 씨를 받다가 문득 {F} 생각이 났다. 헤어질 때 미안하단 말을 못 했다. 아직 같은 번호를 쓸까?','Saving balsam seeds, I thought of {F}. I never did say sorry. Would her number still work?'],
      mail:['{F}의 편지에서 봉숭아 씨가 쏟아졌다. ‘반은 심고 반은 나 올 때까지 남겨 둬.’','Balsam seeds spilled out of a letter from {F}. “Plant half. Save the rest till I get there.”'],
      pals:['분식집 화단이 온통 봉숭아다. 지난번에 {F}랑 떡볶이를 먹을 땐 눈이 왔는데.','Balsam in bloom outside the snack bar. It was snowing the last time {F} and I ate here.']
    },
    tabby:{
      part:['빈 줄 알았던 상자에서 코 고는 소리가 났다. 옛날 같으면 대문 앞에서 {F}부터 불렀을 텐데. 번호를 찾아봤다.','A snore came from a box I’d thought was empty. Once I’d have run to get {F}. I looked up her number.'],
      mail:['{F}가 편지 끝에 노란 고양이를 그려 놨다. ‘다음 주에 얘 살던 골목 한번 가 볼래?’','{F} drew a ginger cat at the end of her letter. “Shall we visit its old alley next week?”'],
      pals:['떡볶이 먹을 때 {F}가 보여 준 아기 고양이 사진을 다시 봤다. 방금 보내온 녀석은 소파를 혼자 다 쓴다.','{F} used to show me kitten pictures over rice cakes. I just saw a new one. That cat is huge.']
    }
  };
  function ask(s,lang) {
    const key=pending(s);
    if(!key)return null;
    const k=side(lang);
    const out=key==='venue';
    const line=out
      ?['집에 가려다 발을 돌렸다. 아직 해가 한참 높았다.','I turned back at the corner. Plenty of daylight left.']
      :(reunions[s.origin.growth?.summer]||reunions.radio)[found(s,20)];
    const question=out?['어디 들렀다 갈까?','Where shall I go?']:['{F}한테 뭐라고 할까?','What should I say to {F}?'];
    const options=(out?routes(s):['call','photo']).map(id=>{
      const [src,label,detail]=choices[id];
      return {id,src:src||globalThis.Growing.picture(s,photoAge(s),lang).src,label:label[k],detail:detail[k]};
    });
    return {key,title:out?['돌아가는 길','A detour'][k]:say(s,['첫 짝꿍 {F}','My deskmate {F}'],lang),
      text:say(s,line,lang),question:say(s,question,lang),options};
  }
  function pick(s,index) {
    const key=pending(s);
    if(!key||(index!==0&&index!==1))return false;
    walk(s)[key]=(key==='venue'?routes(s):['call','photo'])[index];
    return true;
  }

  // These permutations change which chance arrives on a given face.
  // Neither action buys better odds or touches any other random stream.
  const patterns={screening:[4,1,6,2,5,3],flowerstand:[5,3,2,6,1,4],photo:[4,6,5,1,2,3]};
  function face(s,slot,n) {
    const key=slot===25?place(s):globalThis.Bonds.reunion(slot)?walk(s)?.reach:'';
    return patterns[key]?.[n-1]||n;
  }
  const captions={
    screening:{
      25:['나란히 두 자리','Side by side'],31:['표를 모은 깡통','The ticket tin'],
      33:['하얀 벽 한 면','One white wall'],41:['못 본 영화','A film we missed']
    },
    flowerstand:{
      25:['마지막 화분','The last pot'],31:['나란히 놓인 화분','Side by side'],
      33:['볕 드는 방','The sunny room'],41:['물을 두 번 준 날','Watered twice']
    }
  };
  function title(s,id,lang) {
    const v=place(s);
    if(!isNew(v))return '';
    if(id===31&&found(s,25)==='gone')return (v==='screening'?['같은 자리','The same seat']:['그해의 꽃','Those daisies'])[side(lang)];
    return captions[v][id]?.[side(lang)]||'';
  }
  function before(s,id) {
    if(id===44&&market(s))return [market(s).sheet,0];
    if(globalThis.Bonds.reunion(id)&&walk(s)?.reach)return ['tables',globalThis.Bonds.cast(s)[0]];
    if(!isNew(place(s)))return;
    if(id===25)return [place(s),0];
    if(id===33)return ['returnsheet',place(s)==='screening'?7:8];
    if(id===31)return [place(s),found(s,25)==='gone'?0:4];
  }
  function photo(s,key,take=0,face) {
    if(key==='newDate'&&market(s))return [market(s).sheet,(face===2?1:5)+take];
    // Some of the original frames show the second line, not the first.
    // Keep the chosen line and its still together, including in retakes.
    const date=({gone:0,music:1,love:2})[key];
    const venue=place(s);
    const opening=({vinyl:'shower',screening:'houselights',flowerstand:'seedling'})[venue];
    if(date!=null&&opening){
      const pos=venue==='screening'||(venue==='flowerstand'&&date===0)?[1,0,2,3][take]:take;
      if(pos)return [opening,date*3+pos-1];
    }
    // Each of the four readings of the moving / marriage scene has its
    // own negative. The teacups in the record-shop story are reading #2.
    const row=({solo:0,share:1,wed:2})[key];
    const sheet=({vinyl:'slowdance',screening:'marquee',flowerstand:'daisies'})[place(s)];
    if(row!=null&&sheet){
      const pos=place(s)==='vinyl'&&row!==2?[1,0,2,3][take]:take;
      if(pos)return [sheet,row*3+pos-1];
    }
    const n=({gone:1,music:2,love:3,solo:5,share:6,wed:7})[key];
    if(isNew(place(s))&&n!=null)return [place(s),n];
  }
  // At the autumn market two faces both mean a relationship with two
  // homes. What they do together depends on the outing and the exact roll.
  const dates={
    vinyl:{
      sheet:'sideb',row:0,
      first:['{L}가 음반을 고르다 말고 내 손을 잡았다. “다음엔 우리 둘이서만 올까?”',
             '{L} put the record down and took my hand. “How about a date this time? Just the two of us?”'],
      next:['{L}가 음반을 고르다 말고 내 손을 잡았다. “앞으로도 각자 사는 게 좋을까?”',
            '{L} put the record down and took my hand. “Do you still want a place of your own?”'],
      2:[
        ['헤드폰 한쪽씩','An ear each'],
        ['{L}가 헤드폰을 씌워 줬다. 입술이 움직이길래 벗었더니 웃기만 했다. 뭐라고 했을까.',
         '{L} put the headphones on me. His lips moved. I took them off to hear him, but all he did was smile.'],
        ['헤드폰을 반씩 나눠 꼈다. 드럼은 {L} 쪽에서만 들린대서 도중에 자리를 바꿨다.',
         'We shared the headphones. Only {L} could hear the drums, so we swapped sides halfway through.'],
        ['음반값을 치르는데 {L}가 헤드폰도 달라고 했다. “하나면 돼요.”',
         'I was paying for the record when {L} asked for headphones too. “One pair will do.”'],
        ['버스 정류장까지 헤드폰을 목에 걸고 왔다. 돌아보니 {L}가 웃으며 뛰어오고 있었다.',
         'I got as far as the bus stop with the stall’s headphones round my neck. There was {L}, running after me, laughing.']
      ],
      4:[
        ['밤 열 시에 듣는 곡','A song at ten'],
        ['밤 열 시, 전축 앞에 수화기를 대고 있었다. {L}가 전화 너머로 한 곡 더 청했다.',
         'Ten at night. I held the phone up to the record player. At the other end of the line {L} asked for an encore.'],
        ['“전화 끊지 말고 들어 봐.” 전축에 바늘을 올렸다. {L}는 차가 다 식도록 듣고 있었다.',
         '“Stay on the line. Listen.” I lowered the needle. {L} listened until his tea went cold.'],
        ['노래를 들려주려고 전화했는데 자꾸 따라 불렀다. {L}가 어느 쪽이 가수냐고 물었다.',
         'I called to play him a song but kept singing along. “Which one’s the singer?” asked {L}.'],
        ['레코드판이 다 돌고도 한참 동안 수화기를 내려놓지 못했다. 지직거리는 소리 사이로 {L}가 하품을 했다.',
         'The record ended. Neither of us hung up. Somewhere in the crackle I heard {L} yawn.']
      ],
      later:[
        [['안 들리는 쪽','The other ear'],['“당신은 드럼이 들려?” 장터에 올 때마다 {L}와 헤드폰을 나눠 낀다. 곡이 끝나기 전에 꼭 한 번씩 자리를 바꾼다.',
          '“Can you hear the drums?” {L} and I still share headphones at the market. We always swap sides before the song ends.']],
        [['밤 열 시','Ten o’clock'],['전화를 받는데 창 너머로 {L}가 보인다. “오늘은 당신이 한 곡 골라 봐.”',
          'I picked up the phone. I could see {L} in the window opposite. “Your turn to pick a song tonight.”']],
        [['맨 위 칸','The top shelf'],['결혼한 가을부터 {L}와 해마다 음반을 한 장씩 샀다. 이제 맨 위 칸에 겨우 한 장 더 들어가겠다.',
          'We’ve bought one record every fall since we married. There’s just enough room on the top shelf for one more.']]
      ]
    },
    screening:{
      sheet:'flicker',row:1,
      first:['골목 극장 앞에서 {L}가 영화 음악 음반을 들어 보였다. “이 영화, 오늘 우리 둘만 보러 갈까?”',
             'Outside the little cinema {L} held up a soundtrack album. “Shall we see this one tonight? Just us?”'],
      next:['골목 극장 앞에서 {L}가 영화 음악 음반을 고르며 물었다. “난 이렇게 데이트가 좋은데, 넌 같이 살고 싶어?”',
            'At the stall by the little cinema {L} picked out a soundtrack. “I love our dates. Do you want to live together too?”'],
      2:[
        ['말발굽 소리','Hoofbeats'],
        ['골목에 흰 천을 걸고 무성 영화를 틀었다. 말이 달리기 시작하자 바로 옆에서 따그닥 소리가 났다.',
         'They hung a sheet across the lane for a silent movie. A horse broke into a gallop. Right beside me, the clop of hooves.'],
        ['화면에 말이 나오자 {L}가 코코넛 껍데기 두 쪽을 맞부딪쳤다. 말이 멈춰도 웃느라 다음 장면을 못 봤다.',
         'A horse appeared on screen. {L} clapped two coconut shells together. I laughed right through the next scene.'],
        ['무성 영화에 비가 내렸다. 콩이 든 과자 통을 살살 흔들었더니 {L}가 눈을 감았다. “진짜 오네.”',
         'It rained in the silent movie. I shook a tin of peas. {L} shut his eyes. “I can hear it.”'],
        ['말발굽 소리는 코코넛 껍데기로, 빗소리는 콩이 든 과자 통으로. 장터에서 다음 무성 영화에 쓸 소리를 샀다.',
         'Coconut shells for hooves. A tin of peas for rain. We bought the sounds for our next silent film at the market.']
      ],
      4:[
        ['팝콘 자리','A seat for the popcorn'],
        ['골목 극장에서 팝콘 작은 걸 달라고 했다. {L}가 통 뒤로 고개를 들이밀었다. “거기 있어?”',
         'I’d asked for a small popcorn. {L} peered round the tub. “Are you back there?”'],
        ['팝콘 통이 너무 커서 빈자리에 앉혔다. 집어 먹으려다 손끝이 닿았다. 둘 다 손을 안 뺐다.',
         'The popcorn was so big we gave it a seat. Our fingertips met over the tub. Neither of us pulled away.'],
        ['끝나고 보니 {L} 어깨에 팝콘이 한 알 남아 있었다. 영화가 어땠는지 물어보려다 그걸 집어 먹었다.',
         'One piece of popcorn made it through the whole film on his shoulder. I meant to ask {L} about the film. Instead I ate the popcorn.'],
        ['둘이서 팝콘 통을 엎었다. 영화가 끝나고 불이 들어올 때까지 범인이 누군지 다퉜다.',
         'We tipped the popcorn over. By the time the lights came up we still hadn’t settled whose fault it was.']
      ],
      later:[
        [['비 오는 장면','The rain scene'],['골목 극장에서 무성 영화를 틀었다. {L}가 말발굽 소리를 내는데 내 과자 통에서 빗소리가 먼저 났다. 맑은 날이었는데.',
          'Another silent film at the little cinema. {L} made hoofbeats. I rattled my tin and it rained a scene too soon.']],
        [['세 번째 손님','Our third guest'],['골목 극장 주인이 우리 옆 빈자리를 가리켰다. “오늘은 한 분 안 오셨네?” {L}가 얼른 팝콘을 사러 갔다.',
          'The owner pointed to the empty seat. “Only two of you today?” {L} hurried off to buy the popcorn.']],
        [['불이 켜지고 나서','After the credits'],['둘만 남은 극장에 결혼식 날 들은 곡이 흘러나왔다. {L}와 통로를 한 바퀴 돌았다. 이번엔 드레스 밑단을 밟을 일도 없다.',
          'Just us left in the cinema, and our wedding song came on. We waltzed down the aisle. No long dress to trip on this time.']]
      ]
    },
    flowerstand:{
      sheet:'cuttings',row:2,
      first:['꽃시장 옆 음반 좌판에서 {L}가 꽃 한 송이를 내밀었다. “다음 장날엔 우리 둘이서만 올까?”',
             'At a record stall by the flower market {L} handed me a flower. “Next time, how about just the two of us?”'],
      next:['꽃시장 옆 음반 좌판에서 {L}가 꽃 한 송이를 내밀었다. “우리 집에 네 꽃병도 가져다 놓을까?”',
            'At a record stall by the flower market {L} offered me a flower. “Should we move your vases into my place too?”'],
      2:[
        ['음반 속에 핀 꽃','A flower in the sleeve'],
        ['{L}에게 빌려줄 음반 속에 코스모스를 한 송이 끼웠다. 오늘은 굳이 저녁까지 기다렸다가 빌려줬다.',
         'I slipped a cosmos flower into the record I was lending {L}. I made sure he came by for it at suppertime.'],
        ['빌려준 음반에 코스모스 한 송이를 끼워 뒀다. {L}도 나처럼 은행잎 하나를 숨겨 왔단다.',
         'I’d slipped a flower inside the record I lent him. {L} had brought a ginkgo leaf to hide in mine.'],
        ['우리 집에서 나갈 땐 코스모스 한 송이였는데, {L}네 집에 다녀오더니 노란 은행잎이랑 나란히 누워 있다.',
         'A single cosmos went to his place in a record sleeve. It came back from {L} with a yellow ginkgo leaf tucked beside it.'],
        ['“음반은 내일 돌려줄게. 꽃은 내가 가져도 돼?” {L}가 집에 닿자마자 전화를 걸어왔다.',
         '“I’ll return the record tomorrow. Can I keep the flower?” {L} called as soon as he got home.']
      ],
      4:[
        ['화분이 오가는 길','A traveling plant'],
        ['아이비를 일주일씩 맡아 키우기로 했다. 화분을 들고 갔더니 {L}가 앞치마 차림으로 문을 열었다.',
         'We’d take turns with the ivy, a week at each house. When I brought the pot over, {L} answered the door in an apron.'],
        ['일요일 아침, 문 앞에 아이비랑 빵 봉지가 있었다. 이번 주는 내가 물을 줄 차례다.',
         'Sunday morning. Ivy and a bag of bread on my doorstep. My turn to water the plant this week.'],
        ['일주일 만에 돌아온 아이비에 잎이 세 장이나 났다. “너희 집에만 가면 왜 이렇게 잘 커?”',
         'The ivy came back with three new leaves after a week at his place. “What are you feeding it over there?”'],
        ['아이비가 두 집을 오간다. 오늘은 내가 갖다주는 날. 저 위 부엌 창문에 불이 켜졌다.',
         'The ivy goes back and forth between our homes. My turn to carry it up the hill. A light came on in his kitchen.']
      ],
      later:[
        [['꽃이 든 쪽','The one with the flower'],['낡은 음반 속에 아직도 코스모스 한 송이가 들어 있다. {L}가 손바닥을 펴서 그 아래에 받쳤다.',
          'A cosmos blossom was still tucked inside the old record sleeve. {L} held out his palm to catch it.']],
        [['바퀴 달린 화분','A pot on wheels'],['두 집을 오가는 아이비가 어찌나 컸는지. 이번 일요일엔 {L}가 수레를 끌고 왔다.',
          'The ivy that lives a week in each house has grown so big that this Sunday {L} brought a cart.']],
        [['귀에 꽂은 꽃','One for your hair'],['결혼기념일 아침, {L}가 내 귀에 꽃 한 송이를 꽂아 줬다. 흰머리에 흰 꽃이라 잘 안 보인다며 둘이 웃었다.',
          'Our anniversary. {L} tucked a daisy behind my ear. White on white. We laughed at how hard it was to spot.']]
      ]
    }
  };
  const market=s=>dates[place(s)];
  const courting=s=>found(s,25)==='love';
  function dateNote(s,key,lang) {
    if(!market(s)||key!=='newDate')return '';
    return say(s,courting(s)
      ?['우린 계속 따로 살기로 했다.','We decided to keep our own homes.']
      :['그해 가을, {L}와 나는 연인이 됐다.','That fall {L} and I started dating.'],lang);
  }

  const entrances={
    screening:[
      ['골목 극장에서 어릴 때 {F}와 보던 영화를 다시 틀어 준다. 앞에서 두 번째 줄, 우리가 좋아하던 자리다.',
       'The little cinema was showing a film I used to watch with {F}. Second row from the front, our old seats.'],
      ['{F}의 엽서에 그려진 골목 극장을 찾았다. 그 애가 그린 빨간 의자에 앉아 봤다.',
       'I found the little cinema from the postcard {F} sent me and sat in one of the red seats she’d drawn.'],
      ['{F} 말대로 팝콘은 제일 작은 걸 샀다. 이 극장에선 그게 내 얼굴만 했다.',
       'I tried the cinema {F} told me about. “Get a small popcorn if you go alone.” The small was a bucket.']
    ],
    flowerstand:[
      ['학교 가는 길에 {F}와 꽃점을 치곤 했다. 꽃시장 한쪽에 그때 그 흰 꽃이 피어 있었다.',
       'On our walk to school, {F} and I used to tell fortunes with daisy petals. There they were at the market.'],
      ['꽃시장에 갔다. {F}가 편지에 눌러 보낸 것과 똑같은 꽃을 찾았다. 가운데가 샛노랗다.',
       'At the flower market I found the very daisies {F} had pressed in her letter. Such yellow centers.'],
      ['{F}가 떡볶이집 옆에 꽃시장이 섰다더니 골목 어귀부터 흙냄새가 났다.',
       '{F} told me about a flower market by the snack bar. I could smell the damp earth a street away.']
    ]
  };
  const homecoming={
    screening:{
      gone:['지난봄에 그 극장에서 {P}와 다시 만났다. 그날부터 토요일 아침마다 둘이서 영화를 봤다.',
        'I ran into {P} at the old cinema last spring. We’ve been to the early show together every Saturday since.'],
      music:['영화 끝나면 {P}와 전단 뒷면에 별점을 매겼다. 점수가 다를수록 집에 늦게 들어갔다.',
        'After each film, {P} and I drew stars on the back of a flyer. The more we disagreed, the later we got home.'],
      love:['데이트할 때마다 모은 영화표로 과자 통이 꽉 찼다. 그 안에서 {P}가 못 보던 열쇠를 꺼냈다.',
        'The biscuit tin was full of tickets from our dates. Out of it {P} fished a key I’d never seen.']
    },
    flowerstand:{
      gone:['봄에 화분을 사러 그 시장에 갔다. “그 꽃, 아직 잘 있어요?” {P}가 웃으며 서 있었다.',
        'I went back for a bigger pot in spring. “How are those daisies?” I turned around. It was {P}.'],
      music:['꽃시장에서 알게 된 {P}와 화분 사진을 주고받았다. 꽃도 안 피는 겨울엔 저녁 먹은 사진까지.',
        '{P} and I traded photos of our plants. Come winter, with nothing in bloom, we traded pictures of our suppers.'],
      love:['{P}와 사귀는 동안 누가 먼저 꽃을 피우나 내기를 했다. 올해는 같은 날 피었다. 둘 다 약속이나 한 듯 화분을 들고 나왔다.',
        '{P} and I always had a bet on whose flowers would open first. This year it was a tie. We both brought our pots to the date.']
    }
  };
  const homes={
    screening:{
      solo:['엄마와 작은 방에서 영화를 봤다. 밤하늘에 끝까지 남은 별 하나는 벽지에 튄 흰 페인트였다.',
        'I put on a film for Mom. The last star in the night sky was a fleck of white paint on the wall.'],
      share:['{P}와 영사기를 옮기다가 방문에 흠집을 냈다. 둘이 쪼그려 앉아 흰 물감으로 칠했다.',
        'We nicked the door moving the projector. {P} and I crouched down with a dab of white paint.'],
      wed:['{P}와 결혼식 영상을 틀어 봤다. 작은 방 벽 한쪽에 그날 못 뵌 할머니 얼굴이 크게 나왔다.',
        'We put on our wedding film. There was Grandma on the wall, beaming from the back row where I’d missed her.']
    },
    flowerstand:{
      solo:['엄마가 작은 화분을 들고 오셨다. “네가 준 꽃이 이렇게 불었어. 반은 네가 키워.”',
        'Mom brought over a little pot. “Your daisies have grown so much, I’ve brought you half.”'],
      share:['{P}와 긴 화분을 옮기려고 한쪽씩 들었다. “이거, 이사 올 때도 이렇게 무거웠나?”',
        '{P} and I took an end each of the long planter. “Was it this heavy when we moved in?”'],
      wed:['이 방 창가엔 결혼식 꽃다발을 말려 걸어 뒀다. 창을 열 때마다 마른 꽃잎이 방바닥으로 내려앉는다.',
        'My wedding bouquet hung drying by the window. Each time we let in a breeze another petal floated down.']
    }
  };
  const distance={
    screening:[
      ['{P}와 영화 보자고 사 둔 표 두 장이 나왔다. 바빠서 날짜를 넘긴 게 벌써 세 번째다.',
       'I found the tickets for a film {P} and I had wanted to see. The third time we’d been too busy to go.'],
      ['같이 보자고 미뤄 온 영화를 {P}가 혼자 봤단다. 실은 나도 지난주에 혼자 봤다.',
       '{P} confessed he’d seen the movie we were saving for a night together. So had I, a week ago.']
    ],
    flowerstand:[
      ['화분 밑으로 물이 뚝뚝 떨어졌다. {P}가 아침에 물을 준 걸 몰랐다. 요새 몇 시에 일어나는지도 모른다.',
       'Water dripped out of the pot. I hadn’t known {P} had watered it. I didn’t even know when he got up.'],
      ['처음 같이 키운 꽃이 시들었다. 물을 안 줘서인 줄 알았는데 {P}도 나도 매일 한 번씩 줬다.',
       'Our first daisies drooped. I thought we’d forgotten to water them. {P} and I had both done it every day.']
    ]
  };
  function entry(s,id,lang) {
    const v=place(s);
    const t=line=>say(s,line,lang);
    if(globalThis.Bonds.reunion(id)){
      const key=walk(s)?.reach;
      if(key==='call'&&found(s,20)==='mail'){
        if(s.origin.growth.summer==='garden')return t([
          '전화로 밥 먹었냐고 물었더니 {F}가 웃었다. “씨앗은 반 남겼지? 나 지금 버스 타.”',
          'I called {F} to ask if she’d eaten. “Did you save me half the seeds? I’m getting on the bus.”']);
        if(s.origin.growth.summer==='tabby')return t([
          '“밥 먹었어?” {F}가 대답 대신 물었다. “너도 아직 그 골목 찾아갈 줄 알지?”',
          'I called to ask if {F} had eaten. “You still know the way to that alley, right?”']);
      }
      if(key==='call')return t(found(s,20)==='part'?
        ['전화를 걸었다. “밥 먹었어?” 한참 만에 {F}가 대답했다. “너 목소리 그대로네.”',
         'I called. “Have you eaten?” A long pause. “You sound exactly the same,” said {F}.']:
        ['{F}에게 전화를 걸어 밥 먹었냐고 물었다. “그거 지금 만나자는 말이지?”',
         'I called {F} and asked if she’d eaten. “Is that an invitation?”']);
      if(key==='photo'&&s.origin.growth.summer==='garden')return t(s.origin.growth.picks[11]?
        ['분홍 봉숭아 사진을 보냈다. {F}가 사진으로 답했다. 펼친 책에 꽃 한 송이와 네잎클로버가 나란히 누워 있었다.',
         'I sent the photo of my pink flower. {F} sent one back. A pressed flower and four-leaf clover still lay side by side.']:
        ['봉숭아가 핀 사진을 보내자 {F}에게서 답이 왔다. ‘아직도 첫눈 오면 새끼손톱부터 봐.’',
         'I sent a photo of the balsam. {F} wrote, “At the first snow I still look at my little fingernail.”']);
      if(key==='photo'&&s.origin.growth.summer==='tabby')return t(s.origin.growth.picks[11]?
        ['상자에서 자던 고양이 사진을 보냈다. {F}가 웃었다. ‘네가 문도 달아 줬는데 걘 꼭 지붕으로만 올라가더라.’',
         'I sent a photo of that cat asleep in the box. “You even made it a door,” wrote {F}. “It still preferred the roof.”']:
        ['상자에서 자던 고양이 사진을 보냈다. ‘네 그림인 줄 알았어.’ {F}가 덧붙였다. ‘또 눈 감고 있길래.’',
         'I sent the picture of the sleeping cat. “Thought it was one of your drawings,” wrote {F}. “Same closed eyes.”']);
      if(key==='photo')return t(s.origin.growth.picks[8]?
        ['{F}에게 처음 짝이 된 날 사진을 보냈다. 곧 답이 왔다. ‘우리 집에 종이컵 전화 아직 있어. 가져갈까?’',
         'I sent {F} our first picture as deskmates. She wrote back, “I still have our paper-cup phone. Shall I bring it?”']:
        ['{F}에게 처음 짝이 된 날 사진을 보냈다. 답장이 왔다. ‘나 아직 그 지우개 갖고 있어. 네가 반 잘라 준 거.’',
         'I sent {F} our first picture as deskmates. “Guess who still has her half of that eraser,” she wrote back.']);
    }
    if(!isNew(v))return '';
    if(id===25){
      const tie=found(s,20);
      if(tie==='mail'&&globalThis.Bonds.when(s,25)-globalThis.Bonds.when(s,20)>=9){
        return t(v==='screening'?
          ['{F}의 편지가 벌써 두 상자다. 이번 봉투에 든 극장 초대권을 들고 골목 끝까지 왔다.',
           'Two boxes of letters from {F}. This one held a ticket for the cinema at the end of the lane.']:
          ['{F}의 편지가 벌써 두 상자다. 이번 편지에 눌러 보낸 흰 꽃을 시장에서 찾았다.',
           'Two boxes of letters from {F} by now. At the market I found the daisies she’d pressed in the latest one.']);
      }
      return t(entrances[v][['part','mail','pals'].indexOf(tie)]);
    }
    if(id===31)return t(homecoming[v][found(s,25)]);
    if(id===33)return t(homes[v][found(s,31)]);
    if(id===41)return t(distance[v][found(s,31)==='share'?0:1]);
    return '';
  }
  const beginnings={
    screening:{
      first:['눈물을 닦는데 옆자리에서도 훌쩍이는 소리가 났다. “혹시 휴지 있어요?” {P}와 내가 동시에 물었다.',
        'As the credits rolled I heard a sniff from the next seat. “Got a tissue?” we both asked. That was {P}.'],
      gone:['오늘은 {P}가 영화표 대신 열쇠를 내밀었다. “같이 살 집을 봐 뒀어. 구경 갈래?”',
        'Today {P} held out a key instead of tickets. “I found a place for the two of us. Want to see it?”'],
      music:['과자 통에서 맨 처음 본 영화표를 꺼내며 {P}가 물었다. “영화 안 보는 날은 나랑 데이트할래?”',
        'Holding up the very first ticket, {P} asked, “Would you go out with me even if we didn’t see a movie?”'],
      love:['“집을 보러 다니는데, 여기 벽이 너한테 딱이야.” {P}가 열쇠를 내 손에 놓았다. “같이 보러 갈래?”',
        '“I found a flat with a wall you’d love.” {P} put the key in my hand. “Want to come see it?”']
    },
    flowerstand:{
      first:['마지막 화분에 손 두 개가 나란히 얹혔다. “먼저 고르세요.” 둘 다 손은 안 뗐다. 그게 {P}와 나눈 첫인사였다.',
        'Two hands on the last pot. “You have it,” we both said. Neither let go. That was how I met {P}.'],
      gone:['여름 내내 {P}와 꽃시장을 다녔다. 이사 갈 집을 보여 줬더니 “화분 말고 나도 자리 하나 줄래?”',
        'We spent the summer at the flower market. I showed {P} my new flat. “Any room for me among those pots?”'],
      music:['창가에 화분을 모아 놓고 사진을 찍는데 {P}가 물었다. “이번 일요일엔 꽃 말고 나 보러 올래?”',
        'I put the two pots together for a picture. “Next Sunday,” asked {P}, “will you come just to see me?”'],
      love:['새집 열쇠를 화분 사이에 놓았다. “우리, 내년엔 한 창가에서 키워 볼까?”',
        'I set the key to my new flat between our pots. “How about one windowsill next year?”']
    }
  };
  // If we called, the remembered detail comes up over noodles. When
  // we sent a photo, it already came back in the friend's reply.
  const overLunch={
    garden:[
      ['“너도 첫눈 오면 새끼손톱부터 봐?”','“First snow of the year. Do you still check your pinky too?”'],
      ['“책 속에 내가 넣어 둔 네잎클로버 찾았어?”','“Did you ever find the four-leaf clover I put in your book?”']
    ],
    tabby:[
      ['“나 그 고양이 눈 색깔 기억났어. 연두색.”','“I finally remembered the color of that cat’s eyes. Pale green.”'],
      ['“걔 지붕에서 잔 거 알아? 네가 문까지 달아 줬는데.”','“You made that cat a door and he still slept on the roof.”']
    ],
    radio:[
      ['“솔직히 말해 봐. 지우개 반 자를 때 네 쪽이 더 컸지?”','“Admit it. You kept the bigger half of that eraser.”'],
      ['“너 목소리, 전화로 들으니까 그때 그 종이컵 같더라.”','“Your voice on the phone still sounds like it did through those paper cups.”']
    ]
  };
  function lead(s,id,lang) {
    if(id===41&&isNew(place(s))){
      const together=found(s,31)==='share';
      if(place(s)==='screening')return say(s,together?
        ['표를 버리려는데 {P}가 불쑥 물었다. “우리, 결혼하면 지금이랑 좀 다를까?”',
         'I was about to throw the tickets away. “Do you think it’d be different if we got married?” asked {P}.']:
        ['“어디 앉았어?” 내가 물었다. 앞에서 두 번째 줄. 우리가 늘 가던 자리였다.',
         '“Where did you sit?” I asked. Second row from the front. Our usual seats.'],lang);
      return say(s,together?
        ['걸레를 빨아 온 {P}가 물었다. “우리, 결혼 얘기 좀 해 볼까?”',
         '{P} came back with a towel. “Can we talk about getting married?”']:
        ['“꽃 말고 우리 얘기 좀 하자.” {P}가 물뿌리개를 문간에 내려놓았다.',
         '“Could we talk about us for a bit?” {P} set the watering can down in the doorway.'],lang);
    }
    if(id===44&&market(s))return say(s,market(s)[courting(s)?'next':'first'],lang);
    const v=place(s);
    const t=line=>say(s,line,lang);
    if(globalThis.Bonds.reunion(id)&&walk(s)?.reach){
      const intro=id===43?['학교 앞 분식집의 마지막 영업일.','Our school diner’s last day.']
        :id===40?['학교 앞 그 국숫집, 우리 자리도 그대로다.','Same noodle shop by the school. Same seats.']
        :['국수를 두 그릇 시켰다.','We ordered two bowls of noodles.'];
      const habit=[
        ['{F}는 벌써 수저 봉투로 배를 한 척 접었다.','{F} had already folded a paper boat out of a chopstick sleeve.'],
        ['{F}가 단무지를 한 접시 더 받아 왔다.','{F} brought an extra dish of pickles.'],
        ['{F}가 물컵에 꽃을 한 송이 꽂았다.','{F} put a daisy in a water glass.']
      ];
      const who=globalThis.Bonds.cast(s)[0],g=s.origin.growth;
      const memory=walk(s).reach==='call'&&overLunch[g.summer]?.[g.picks[photoAge(s)]];
      const line=memory||[
        ['“보고만 있을 거야? 너도 하나 접어.”','“Go on, fold one too.”'],
        ['“우리 이걸로 싸운 거 기억나?”','“Remember fighting over these?”'],
        ['“우리 반 창가 생각나지?”','“Like on our classroom windowsill.”']
      ][who];
      return [intro,habit[who],line].map(t).join(' ');
    }
    if(!isNew(v))return '';
    if(id===25||id===31)return t(beginnings[v][id===25?'first':found(s,25)]);
    if(id===33&&found(s,31)==='solo')return t(v==='screening'?
      ['영화가 끝나고도 엄마 어깨에 기대 있었다. “나도 언젠가 여기서 아이랑 영화를 볼까?”',
       'I kept my head on Mom’s shoulder through the credits. “Think I’ll watch movies here with a kid of my own someday?”']:
      ['둘이 꽃을 옮겨 심다 말고 한참 망설이던 얘기를 꺼냈다. “엄마, 나도 아이를 키워 볼까?”',
       'We were potting the daisies when I finally asked. “Mom, do you think I could raise a child on my own?”']);
    if(id===33){
      const married=found(s,31)==='wed';
      if(v==='screening')return t(married?
        ['작년 봄에도 이 영상을 봤다. “나중에 우리 아이가 이걸 보면 엄마 아빠를 알아볼까?”',
         'We watched this last spring too. “If we have a child, do you think they’ll recognize us in it?”']:
        ['“아이가 생기면 맨 처음 무슨 영화를 보여 줄까?” 작년 봄에 꺼낸 얘기다. 아직도 둘이 고른 영화가 다르다.',
         '“If we have a kid, what’s the first movie we’ll show them?” We’ve been debating that one since last spring.']);
      return t(married?
        ['작년 봄, 마른 꽃잎을 한 장 주워 책에 끼웠다. “우리 아이한테도 처음 만난 날 얘길 해 줄 수 있을까?”',
         'Last spring I pressed a petal in a book. “Think we’ll ever get to tell our kid how we met?”']:
        ['작년 봄에 처음 아이 얘기가 나왔다. “여기 애가 기어 다니면 화분부터 다 올려야겠다.”',
         'We first talked about kids last spring. “With a baby crawling around, we’d need a higher shelf for the plants.”']);
    }
    return '';
  }

  // Each line can be the first print or any of three retakes. The promise
  // made in the first scene is the only thing a later scene may assume.
  const cinema={
    gone:[
      ['한 장 남은 표','A stray ticket'],
      ['불이 켜졌을 땐 옆자리에 표만 남아 있었다. 엔딩 자막에 {P}라는 이름이 있나 괜히 끝까지 읽었다.',
       'By lights up only a ticket was left. I stayed through the credits looking for the name {P}.'],
      ['{P}가 먼저 나갔다. 놓고 간 표를 내 옆에 두고 불이 켜질 때까지 조금 더 울었다.',
       '{P} left first. I set his ticket beside me and cried a little longer, until the lights came up.'],
      ['{P}가 놓고 간 표에 눈물 자국이 동그랗게 났다. 내 건지 그 사람 건지 모르겠다.',
       'A tear had dried on the ticket {P} left behind. I couldn’t tell whose it was.'],
      ['주머니에서 휴지를 찾았다. 옆을 보니 {P}는 가고 표가 한 장 있었다. 내 눈부터 닦았다.',
       'I found a tissue in my pocket. But {P} had gone, leaving a ticket on the seat. I wiped my own eyes.']
    ],
    music:[
      ['영화 친구','Movie pals'],
      ['극장 밖에서 {P}와 다음 달 상영표에 동그라미를 쳤다. 둘이 고른 게 겹친 날엔 같이 보기로 했다.',
       'We circled films in next month’s program. If {P} and I picked the same one we’d see it together.'],
      ['“다음엔 코미디요.” {P}와 전단을 바꿔 들었다. 각자 뒷면에 번호를 적어서.',
       '“A comedy next time.” We swapped flyers outside the cinema, our numbers written on the backs.'],
      ['{P}와 영화 얘기를 하다가 막차 시간이 다 됐다. 토요일마다 같이 조조를 보기로 했다.',
       'We talked films until the last bus. From then on {P} and I caught the early show on Saturdays.'],
      ['전단에 적힌 줄거리가 영 딴판이었다. {P}와 틀린 데를 찾다 보니 영화를 한 번 더 보게 됐다.',
       'The blurb on the flyer was all wrong. Finding the mistakes got {P} and me to see the film again.']
    ],
    love:[
      ['극장 앞 첫 데이트','Our first date'],
      ['극장 문을 나서다 빈 통을 봤다. “제가 다 먹었네요.” {P}가 웃었다. “다음 데이트 땐 좀 남겨 줘요.”',
       'I’d eaten the whole bucket. “Sorry about the popcorn.” {P} smiled. “Save me some on our next date.”'],
      ['{P}와 팝콘을 사서 극장 앞을 세 바퀴 돌았다. 첫 데이트 날 본 영화 제목은 둘 다 기억을 못 한다.',
       'Three laps around the cinema with {P} and a bucket of popcorn. Neither of us remembers the title of our first date movie.'],
      ['“내일도 여기서 볼까요?” {P}가 물었다. “내일도 이 영화인데요.” “영화 말고요.”',
       '“Meet here tomorrow?” {P} asked. “But it’s the same movie.” “I didn’t mean the movie.”'],
      ['팝콘 통 바닥에 남은 옥수수 한 알을 서로 먹겠다고 했다. 두 번째 데이트 땐 한 통씩 샀다.',
       'We fought over the last kernel. On our second date we bought two buckets.']
    ],
    solo:[
      ['내 방 첫 상영','Opening night at home'],
      ['새집 벽에 영화에 나오던 바다 사진을 붙였다. 첫날 밤엔 혼자서 파도 소리를 틀어 놓고 잤다.',
       'I taped a picture of the beach from the film to my new wall. My first night alone I fell asleep to recorded waves.'],
      ['혼자 살 집에 제일 먼저 들인 건 바다 사진 한 장이다. 베개를 이쪽저쪽 옮겨 제일 잘 보이는 자리를 골랐다.',
       'First thing in my own flat was a picture of the sea. I moved my pillow around till I found the best seat.'],
      ['새집엔 혼자 들어왔다. 바다 사진을 붙이고 찬장을 여니 이삿짐센터 아저씨가 두고 간 커피가 있었다.',
       'I moved in on my own. Once the seascape was up I found a coffee the movers had left me.'],
      ['혼자 사는 첫날, 벽에 바다를 붙여 놓았다. 잘 때도 안경을 벗기가 아까웠다.',
       'I had a place all to myself. I liked the sea on my wall so much I hated taking my glasses off at bedtime.']
    ],
    share:[
      ['둘이 쓰는 영사기','A projector for two'],
      ['{P}와 짐을 합쳤다. 빈 벽에 영사기부터 켰다. 아직 의자가 없어서 상자에 나란히 걸터앉았다.',
       '{P} and I moved in together. We tried the projector on the bare wall and sat on boxes for lack of chairs.'],
      ['한집에 살게 된 날, {P}가 낡은 영사기를 꺼냈다. 해가 질 때까지 둘이 암막 커튼을 달았다.',
       'On moving day {P} unpacked an old projector. We spent all afternoon hanging blackout curtains in our new flat.'],
      ['이삿짐이 다 들어오기도 전에 {P}와 첫 영화를 틀었다. 같이 살 집에 제일 먼저 울린 건 뱃고동 소리였다.',
       'We started a movie before we’d even unpacked. The first sound in our home together was a ship’s horn.'],
      ['같이 사는 첫날 밤엔 영사기 고치는 법을 배웠다. 어깨가 닿을 때마다 {P}가 나사를 한 개씩 떨어뜨렸다.',
       'Our first night living together, we fixed the projector. Each time our shoulders touched, {P} dropped a screw.']
    ],
    wed:[
      ['극장을 빌린 날','A cinema wedding'],
      ['{P}와 결혼식을 올린 곳은 그 극장이었다. 객석 불이 켜지자 엄마가 맨 앞줄에서 손을 흔들었다.',
       'We got married at the cinema. When the lights came up Mom was waving from the front row.'],
      ['우리 결혼식 청첩장은 영화표였다. {P}가 신랑 신부 자리는 맨 뒷줄로 잡아 뒀다.',
       'Our wedding invitations were movie tickets. {P} reserved two seats in the back for the bride and groom.'],
      ['{P}와 결혼하던 날, 영사기 앞을 지나느라 스크린에 둘이 손잡은 그림자가 크게 비쳤다.',
       'Walking past the projector on our wedding day, we saw two enormous shadows holding hands on the screen.'],
      ['극장에서 결혼했다. 신랑 주머니에 휴지가 한 뭉치였다. 내가 울기도 전에 {P}가 다 썼다.',
       'We got married in the cinema. The groom packed a whole wad of tissues. He used them up before I shed a tear.']
    ]
  };
  const flowers={
    gone:[
      ['혼자 들고 온 꽃','My own pot'],
      ['{P}가 내 쪽으로 화분을 슬쩍 밀어 놨다. 고맙다고 인사하려는데 밀짚모자들 사이로 사라지고 없었다.',
       '{P} slid the pot my way. Before I could thank him he’d vanished into a sea of straw hats.'],
      ['화분은 내 차지가 됐다. {P}를 찾느라 시장을 한 바퀴 더 돌았다. 봄 냄새가 났다.',
       'I got the pot. I walked all the way around the market again looking for {P}. It smelled of spring.'],
      ['화분을 안고 나와 한참 두리번거렸다. {P}에게 물어볼 게 있었다. 이 꽃 이름이 뭐냐고.',
       'I stood there with my pot, looking for {P}. I had one more question. What were these flowers called?'],
      ['{P}가 먼저 손을 뗐다. 꽃을 안고 나온 내 옷에 흙이 묻어 있었다. 털어 내면서 웃음이 났다.',
       '{P} let go first. I left with the pot and a stripe of soil on my dress. I laughed as I brushed it off.']
    ],
    music:[
      ['한 포기씩','Half each'],
      ['{P}가 가게 주인에게 앞치마를 빌렸다. 뿌리를 갈라 나눠 심고 누가 더 잘 키우나 내기를 했다.',
       '{P} borrowed an apron from the stallholder. We split the roots between two pots and bet on whose would grow taller.'],
      ['“살살 당기면 돼요.” {P}가 뿌리를 둘로 나눴다. 잘 크는지 사진을 보내 주기로 했다.',
       '“Gently, like this.” {P} teased the roots apart. We promised to send pictures as they grew.'],
      ['한 포기씩 나눠 갖고 손을 씻었다. {P}가 젖은 손으로 적어 준 번호를 번지기 전에 휴대폰에 옮겼다.',
       'A plant each. I saved the number {P} had written with wet fingers before the ink could run.'],
      ['빈 화분 두 개를 사서 한 포기씩 심었다. 그때부터 시든 잎이 보이면 {P}한테 사진부터 보냈다.',
       'We bought two pots and planted half in each. From then on, every drooping leaf meant a photo for {P}.']
    ],
    love:[
      ['귀에 꽂은 꽃','Behind my ear'],
      ['바람에 꺾인 꽃을 {P}가 귀에 꽂아 주었다. 첫 데이트 사진마다 내 고개는 한쪽으로 기울어 있다.',
       '{P} tucked a windblown daisy behind my ear. In every picture of our first date my head tilts to one side.'],
      ['꽃 한 송이를 귀에 꽂고 둘이 시장을 돌았다. 집에 와 보니 {P}에게서 문자가 와 있었다. ‘다음 장날엔 몇 시에 봐요?’',
       'We walked the market with a daisy behind my ear. A text from {P} beat me home. “What time next market day?”'],
      ['“다음에 또 만날까요?” 고개를 크게 끄덕이다 귀에 꽂은 꽃을 떨어뜨렸다. {P}가 얼른 주워 줬다.',
       '“Another date?” I nodded so hard the daisy fell from behind my ear. {P} caught it.'],
      ['{P}가 귀에 꽂아 준 꽃 한 송이를 버스 차창에 비춰 봤다. 벌써 내일 또 보기로 했다.',
       'I checked the daisy behind my ear in the bus window. I had another date with {P} tomorrow.']
    ],
    solo:[
      ['나 혼자 맞는 봄','Spring on my own'],
      ['혼자 살 집을 골랐다. 부엌이 좀 좁아도 아침마다 창가로 해가 길게 드는 곳이다.',
       'I chose a flat for one. A tiny kitchen, but long bars of morning sun across the windowsill.'],
      ['혼자 이사 온 날엔 창문부터 열었다. 바람에 꽃이 살랑거렸다. 이름을 지어 줘야겠다.',
       'I opened the window in my flat for one. The daisies nodded in the breeze. I’d have to give them names.'],
      ['계약서에는 내 이름만 썼다. 이삿짐은 다 풀지도 않고 해를 따라 화분만 세 번 옮겼다.',
       'My own name on the lease. Before I’d unpacked, I’d moved the pot three times to follow the sun.'],
      ['혼자 살기에 이만하면 넓다 싶었다. 창가에 화분을 늘어놓고 보니 한 사람 앉을 자리가 딱 남았다.',
       'Plenty of room for me, I thought. Once the pots lined the window there was just enough space for one to sit.']
    ],
    share:[
      ['둘이 들어야 하는 화분','A four-handed planter'],
      ['{P}와 한집에 살게 됐다. 이삿짐 중에 제일 무거운 건 둘이 키운 꽃을 모아 심은 화분이었다.',
       '{P} and I moved in together. Our heaviest box was the planter we’d filled with both our daisies.'],
      ['같이 이사한 날, 화분을 든 채로 {P}와 문 앞에서 한참 웃었다. 둘이 동시에 들어갈 수가 없었다.',
       'Moving in together, we got the giggles at the door. The planter fit. The two of us side by side didn’t.'],
      ['{P}와 살림을 합쳤다. 화분을 옮기다가 장판을 찍었는데 둘 다 숨기려고 같은 자리에 발을 올려놓았다.',
       'We dented the floor with the planter in our new home. {P} and I both put a foot over the dent to hide it.'],
      ['같이 사는 첫날, 침대 놓을 자리를 화분한테 내줬다. 덕분에 {P}와 나는 해가 뜨고도 한참 더 잤다.',
       'First night together, we gave the sunny spot meant for our bed to the daisies. We slept past sunrise.']
    ],
    wed:[
      ['꽃시장에서 온 부케','A market bouquet'],
      ['{P}와 결혼하던 날, 시장에서 산 흰 꽃으로 부케를 만들었다. 한 송이는 귀에 꽂았다.',
       'On our wedding day I made a bouquet of daisies from the market. I tucked one behind my ear.'],
      ['결혼식 날도 꽃시장에 갔다. {P}의 옷깃에 달 꽃을 고르다 보니 미용실 예약에 늦었다.',
       'Even on our wedding day I went to the flower market. Picking a flower for his lapel made me late for the hairdresser.'],
      ['{P}와 마당에서 결혼식을 올렸다. 엄마가 부케를 받으려고 맨 앞에 서 계셨다.',
       '{P} and I had a garden wedding. Mom stood right at the front, ready to catch the bouquet.'],
      ['결혼식 내내 {P}의 옷깃에 꽃잎이 하나 붙어 있었다. 사진사가 떼려 하자 그 사람이 고개를 저었다.',
       'A loose petal clung to his lapel through our wedding. When the photographer tried to brush it off, {P} shook his head.']
    ]
  };
  const farewell={
    screening:{
      apart:['{P}와 살림을 나눴다. 영사기는 그 사람이, 영화표를 담은 통은 내가 가져갔다.',
        'We split up. {P} took the projector. I kept the ticket tin.'],
      divorce:['{P}와 이혼했다. 과자 통의 영화표를 반씩 나눴더니 한 장이 남았다. 그건 그냥 거기 두었다.',
        'After the divorce we split the tickets down the middle. One left over. We left it in the tin.']
    },
    flowerstand:{
      apart:['{P}와 살림을 나눴다. 긴 화분을 각자 집에 가져갈 수 없어 한 포기씩 나눠 심었다.',
        'We split up. The long planter couldn’t go to two homes, so we divided the roots.'],
      divorce:['{P}와 이혼했다. 이삿짐을 다 싣고도 꽃에 물을 주려 현관 비밀번호를 누를 뻔했다.',
        'Divorced, with all my things in the van, I nearly let myself back in to water the flowers.']
    }
  };
  // The sleeve, the extra dish and the flower are already on the table.
  // A new roll can bring us closer or leave us with the same awkward meal.
  const lunch={
    meet:[
      [
        ['내가 접은 배는 자꾸만 한쪽으로 기울었다. {F}가 웃었다. “넌 그때도 꼭 여기서 틀렸어.”',
         'My boat kept listing to one side. {F} laughed. “You always got that fold wrong.”'],
        ['{F}가 종이배를 국물에 띄웠다. “어어, 가라앉는다!” 배를 건지려다 둘이 이마를 찧었다.',
         '{F} floated her boat in the broth. “She’s sinking!” We knocked heads trying to save it.']
      ],[
        ['마지막 단무지 위에서 젓가락이 딱 마주쳤다. {F}가 웃다 사레가 들렸다.',
         'All four chopsticks went for the last slice of pickle. {F} nearly choked laughing.'],
        ['{F}가 단무지를 한 접시 더 내밀었다. “이게 몇 접시야?” “넌 옛날에도 꼭 세더라.”',
         '{F} slid another dish of pickles over. “How many is that?” “You always did keep count.”']
      ],[
        ['꽃잎 하나가 손등에 떨어졌다. {F}가 떼어 주고도 손을 한참 잡고 있었다. “우리 자주 보자.”',
         'A petal fell on my hand. {F} brushed it off and held on. “Let’s do this more often.”'],
        ['{F}가 내 귀에도 꽃을 꽂아 줬다. “자, 이번엔 눈 감지 마.” 볼을 맞대고 사진을 찍었다.',
         '{F} tucked a daisy behind my ear too. “Eyes open this time.” We posed cheek to cheek.']
      ]
    ],
    chill:[
      [
        ['{F}가 찻잔을 내려놓았다. 종이배 밑이 젖어 가는 걸 둘 다 보고만 있었다.',
         '{F} set down her cup. We both watched the bottom of the paper boat go soft.'],
        ['{F}와 종이배를 도로 펼쳤다. 손톱으로 금을 문지르는 소리만 났다.',
         'We unfolded the boat together. All I could hear was our fingernails smoothing the creases.']
      ],[
        ['단무지가 두 접시나 남았다. “너도 이제 안 먹어?” {F}가 고개를 끄덕였다.',
         'Two dishes of pickles left. “You don’t eat them anymore either?” {F} shook her head.'],
        ['{F}와 내가 서로 먹으라고 미뤄 둔 단무지 두 접시가 그대로 상 가운데 남았다.',
         'We’d each been saving the pickles for the other. Both dishes sat untouched between us.']
      ],[
        ['“우리 반 창가에 이 꽃이 있었나?” {F}가 꽃을 보다가 작게 대답했다. “옆 반이었나 봐.”',
         '“Was it our class that grew daisies?” {F} looked at the flower. “Maybe it was next door.”'],
        ['내가 벽시계를 올려다봤다. {F}는 아까부터 물컵에 꽂은 꽃만 빙빙 돌리고 있었다.',
         'I looked up at the clock. {F} was still twirling that daisy in its glass.']
      ]
    ]
  };
  const monthly=[
    ['터미널에서 떡볶이를 먹었다. {F}가 접은 배를 내 쪽으로 밀었다. “다음 달에도 이 배 타고 올게.”',
     'We shared rice cakes at the terminal. {F} slid a paper boat across the table. “I’ll sail back in this next month.”'],
    ['막차 전에 떡볶이 한 접시. {F}가 단무지를 더 받아 왔다. “다음 달엔 네가 사. 차비는 내가 낼 테니까.”',
     'Rice cakes before the last bus. {F} came back with pickles. “Next month, you buy. I’ve got a bus ticket to pay for.”'],
    ['떡볶이집 아주머니가 물었다. “다음 달에도 둘이 올 거지?” {F}와 내가 젓가락을 번쩍 들었다.',
     '“Will you two be back next month?” asked the woman at the rice cake stall. {F} and I shot our chopsticks into the air.']
  ];
  const saturdays=[
    [
      ['{F}와 토요일마다 아이들 점심을 차리기로 했다. 첫날엔 국수보다 수저 옆 종이배가 먼저 동이 났다.',
       'I joined {F} at the Saturday lunch club. The kids went through our little paper boats faster than the noodles.'],
      ['첫 배식 날, {F}가 접어 준 배를 아이 하나가 국에 띄웠다. 그 뒤로 토요일엔 색종이를 식후에 꺼낸다.',
       'On my first Saturday a child launched {F}’s paper boat in his soup. Now we save the folding paper till after lunch.'],
      ['{F}와 토요일마다 아이들 밥을 짓는다. 오늘은 설거지를 마치자 꼬마 하나가 종이배를 내밀었다. “두 분 타세요.”',
       'Every Saturday {F} and I cook for the kids. After washing up today, a little boy offered us a paper boat. “Room for two!”']
    ],[
      ['{F}와 토요일 급식소에서 단무지를 썰었다. “애들이 너무 얇대.” “이렇게 썰어야 두 번씩 먹지.”',
       'I joined {F} at the Saturday lunch club. “The kids say your pickles are too thin.” “This way they all get seconds.”'],
      ['토요일마다 {F}와 아이들 밥을 짓기로 했다. 내 몫은 단무지 한 병. 첫날 다섯 아이가 뚜껑을 열어 주러 왔다.',
       'I joined {F} to cook for the kids on Saturdays. My job was the pickle jar. Five children came to help me open it.'],
      ['{F}와 토요일마다 김밥을 말기 시작했다. “오늘 몇 줄이야?” “어른 둘, 애들 스물넷. 넌 두 줄이지?”',
       'I started making rice rolls with {F} on Saturdays. “How many?” “Two cooks, twenty-four kids. You still eat two, right?”']
    ],[
      ['토요일마다 {F}와 아이들 점심을 차린다. 꽃을 꽂은 컵을 상에 놓자 다들 제 앞에 놓아 달란다.',
       'I joined {F} to cook for the kids every Saturday. We put a daisy on the table. Everyone wanted it by their bowl.'],
      ['{F}를 따라 토요일 급식소에 갔다. 아이 하나가 꽃을 내밀었다. “다음 주에도 오실 거죠?” 앞치마를 두고 왔다.',
       'I went with {F} to cook lunch on Saturday. A child handed me a daisy. “Coming back next week?” I left my apron there.'],
      ['{F}와 처음으로 아이들 점심을 차렸다. 그 뒤로 토요일마다 밥을 먹고 꽃을 꽂고 단체 사진을 찍는다.',
       '{F} and I cooked for the kids. That first lunch started a Saturday ritual. Eat up, daisies behind our ears, group photo.']
    ]
  ];
  const cameraFriends=[
    ['장터 사진반','Four friends, one camera'],
    ['“난 지금처럼 넷이 좋아.” {L}가 고개를 끄덕이고 우리 쪽으로 바짝 붙었다. 사진기 불빛이 세 번 깜빡였다.',
     '“I like the four of us.” {L} stepped back into the group. The timer on our camera blinked three times.'],
    ['“오래오래 친구 하자.” {L}가 고개를 끄덕였다. “그럼 사진이나 찍어 줘.” 렌즈가 자기 쪽을 향한 줄도 모르고.',
     '“Let’s stay friends.” {L} nodded. “Get a picture of us, then.” I pointed at the lens. He had it facing himself.'],
    ['{L}와는 친구로 지내기로 했다. 다시 넷이 장터에 갔다가 똑같은 사진기에 손을 뻗었다. “돈 모을까?”',
     '{L} and I stayed friends. Back at the market four hands reached for the same camera. “Shall we go halves?” “Quarters!”'],
    ['{L}와 나는 친구로 남았다. 넷이 돌아가며 사진을 한 장씩 찍었다. 한 달에 한 번은 인화한 걸 들고 만났다.',
     '{L} and I stayed friends. The four of us took turns with one camera and met once a month to see the prints.']
  ];
  function script(s,key,original,face) {
    if(key==='circle'&&walk(s)?.photoClub)return cameraFriends;
    if(walk(s)&&key==='pals'){
      const who=globalThis.Bonds.cast(s)[0];
      return [...original.slice(0,4),monthly[who]];
    }
    if(walk(s)?.reach&&key==='kitchen'){
      const i=globalThis.Bonds.cast(s)[0];
      return [original[0],...saturdays[i],original[4]];
    }
    if(walk(s)?.reach&&lunch[key]){
      const [first,second]=lunch[key][globalThis.Bonds.cast(s)[0]];
      const till=['“내가 낼게.” 계산대에서 카드를 내밀다가 손등이 부딪혔다. 오늘 처음으로 둘이 동시에 한 말이었다.',
        '“I’ve got it.” Our cards collided at the till. The first thing we’d said in unison all day.'];
      return [original[0],first,second,key==='meet'?original[4]:till,original[2]];
    }
    if(key==='newDate'&&market(s))return market(s)[face];
    const v=place(s);
    if(!isNew(v))return;
    if(key==='apart'||key==='divorce'){
      const copy=original.slice();
      copy[key==='apart'?4:2]=farewell[v][key];
      return copy;
    }
    return (v==='screening'?cinema:flowers)[key];
  }
  const ownDoor={
    music:[
      ['“나는 지금처럼 친구로 지내고 싶어.” {P}가 고개를 끄덕였다.','“I’d like us to stay friends.” {P} nodded.'],
      ['친구로 남자고 했다. {P}가 물었다. “그럼 집들이는 가도 되지?”','I asked to stay friends. “Can I still come to the housewarming?” asked {P}.'],
      ['“사귀지는 말자.” 한참 뒤 {P}가 말했다. “그럼 우리 여전히 친구인 거지?”','“I don’t want to date.” A long pause. “We’re still friends, though?” asked {P}.'],
      ['친구로 지내자고 해 놓고는 {P}에게 ‘보고 싶다’고 썼다 지웠다.','I’d just asked {P} to stay friends. I typed “I miss you,” then erased it.']
    ],
    screening:[
      ['“난 아직 같이 살 자신이 없어.” {P}의 손에 열쇠를 돌려줬다.',
       '“I’m not ready to live together.” I pressed the key back into {P}’s hand.'],
      ['“난 엄마 곁에 있고 싶어.” {P}도 그랬다. 두 집은 기차로 다섯 시간 거리였다.',
       '“I want to stay near Mom.” So did {P}. Our mothers lived five hours apart by train.'],
      ['“계속 주말에만 보면 안 돼?” {P}가 고개를 저었다. 그게 마지막 데이트였다.',
       '“Couldn’t we keep meeting on weekends?” {P} shook his head. That was our last date.'],
      ['“난 혼자 살고 싶어.” {P}가 열쇠를 도로 쥐었다. 그 뒤론 영화도 따로 봤다.',
       '“I want a place of my own.” {P} took the key back. From then on we saw our films separately.']
    ],
    flowerstand:[
      ['{P}는 고향으로 돌아가고 싶다고 했다. “난 여기 남을래.” 그해 봄에 헤어졌다.',
       '{P} wanted to go back to his hometown. “I want to stay here.” We parted that spring.'],
      ['“같이 살자고 하기엔 우린 너무 자주 다투잖아.” 이번엔 {P}도 고개를 끄덕였다.',
       '“We fight too much to share a home.” For once, {P} agreed.'],
      ['“난 아직 혼자가 편해.” 한참 뒤 {P}가 말했다. “그럼 여기까지 하자.”',
       '“I still like living alone.” It took {P} a while to say, “Then let’s leave it here.”'],
      ['“우리, 꽃 말고 무슨 얘길 했더라?” {P}도 한 가지를 못 댔다. 그날 헤어졌다.',
       '“What do we talk about besides flowers?” Neither of us could say. That day we broke up.']
    ]
  };
  function note(s,key,lang,take=0) {
    if(key==='newDate')return dateNote(s,key,lang);
    const v=place(s);
    if(!isNew(v))return '';
    if(key==='solo')return say(s,ownDoor[found(s,25)==='music'?'music':v][take],lang);
    if((key==='wed'||key==='share')&&found(s,25)==='music')return say(s,
      ['첫 데이트를 한 지 꼭 반년 만이었다.','Six months to the day since our first date.'],lang);
    if((key==='wed'||key==='share')&&found(s,25)==='gone')return say(s,
      ['다시 만나고 반년이 지났다.','Six months since we’d found each other again.'],lang);
    if(key==='table'&&found(s,31)==='wed')return say(s,v==='screening'
      ?['영화도 수요일에 보기로 했다.','We’d go to the movies on Wednesdays too.']
      :['물 주는 날도 나눠 맡았다.','We took turns watering the daisies.'],lang);
    return '';
  }

  const yearsLater={
    screening:{
      rain:[['저녁 아홉 시','The nine o’clock show'],
        ['수요일 저녁을 먹고 {P}와 그 극장에 갔다. 요즘은 누가 먼저랄 것도 없이 휴지부터 꺼내 놓는다.',
         'After Wednesday supper we went back to the old cinema. These days we both have our tissues ready.']],
      oldWed:[['표 두 장 더','Two more tickets'],
        ['{P}와 처음 한집에 산 날을 기념해 조조 영화를 봤다. 표를 모을 과자 통도 새로 하나 샀다.',
         'We celebrated the day we moved in together with a matinée. And a new tin for the tickets.']],
      turn:[['신랑 신부 자리','Two seats for newlyweds'],
        ['우리 결혼식에서 틀었던 곡이 흘러나왔다. 팝콘 통 아래서 {P}의 발이 또 내 발을 밟았다.',
         'Our wedding song came on. Beneath the popcorn bucket, {P} stepped on my toes again.']],
      vinyl:[['엔딩 곡','End credits'],
        ['{D}가 제 노래를 담은 음반을 건넸다. “이 노래 끝날 때도 둘이 휴지 찾는 거 아냐?”',
         '{D} brought over her new record. “You two won’t be asking for tissues by the end, will you?”']],
      alone:[['횡단보도 건너편','Across the street'],
        ['건널목 너머 {P}를 닮은 사람이 보였다. 그 사람이 지나간 자리에 영화 포스터가 한 장 붙어 있었다.',
         'Someone across the road looked like {P}. When he moved on, I saw a movie poster where he’d been standing.']]
    },
    flowerstand:{
      rain:[['수요일의 분갈이','A Wednesday repotting'],
        ['오늘은 수요일. {P}와 저녁을 먹기 전에 분갈이를 했다. 물은 내가 한 번만 줬다.',
         'Wednesday. Before supper we repotted our daisies. I watered them. Just once.']],
      oldWed:[['이사 온 날','Moving day'],
        ['처음 한집에 살던 날을 기념해 해마다 꽃을 나눠 준다. 올해는 아랫집 아이가 빈 화분을 들고 왔다.',
         'Every moving-day anniversary we give away daisies. This year the boy downstairs brought his own pot.']],
      turn:[['춤추는 꽃','A dancing daisy'],
        ['라디오에서 결혼식 노래가 나왔다. 귀에 꽂은 꽃이 떨어질까 봐 {P}와 고개만 까딱까딱하며 춤을 췄다.',
         'Our wedding song came on. We danced with tiny nods so the daisy wouldn’t fall from behind my ear.']],
      vinyl:[['그때 그 두 손','Those two hands'],
        ['{D}가 제 노래를 음반에 담아 왔다. 마지막 화분에 그랬듯 {P}와 내 손이 음반 위에 포개졌다.',
         '{D} brought over her record. Our hands met on the sleeve, just as they had on the last pot of daisies.']],
      alone:[['꽃시장에서 오는 길','Coming from the market'],
        ['꽃시장에서 돌아오다 {P}를 닮은 사람을 봤다. 우산을 조금 들어 보니 그 사람도 우산을 들었다.',
         'Coming home from the flower market I saw someone who looked like {P}. I lifted my umbrella a little. So did he.']]
    }
  };
  // The four friends keep the record from the retained market scene.
  // Store only its index. The print must work without a live game after reload.
  const photoFriends=[
    [['십 초','Ten seconds'],
     ['그때 그 장터, 그 사진기다. {L}가 셔터를 누르자 넷이 다닥다닥 붙었다. “십 초가 원래 이렇게 짧았나?”',
      'Same market, same camera. {L} set the timer and we squeezed together. “Were ten seconds always this short?”']],
    [['기울어진 거리','The crooked street'],
     ['{L}가 처음 찍은 은행나무 길을 다시 찍었다. 나무는 키가 컸고 사진은 여전히 오른쪽으로 기울었다.',
      '{L} took another picture of that row of ginkgo trees. The trees had grown. The street still leaned to the right.']],
    [['이번에도 넷이서','A quarter each'],
     ['넷이서 하나 산 사진기에 드디어 삼각대가 생겼다. {L}가 잔돈을 세었다. “이번에도 딱 사분의 일이야.”',
      'At last, a tripod for the camera we bought together. {L} counted the coins. “A quarter each, just like last time.”']],
    [['한 달에 한 장','Once a month'],
     ['{L}가 사진첩을 펼쳤다. “우린 참 많이도 찍었네.” 은행나무 한 그루가 사진첩 한 권을 다 채웠다.',
      '{L} opened the album. “How many did we take?” A single ginkgo tree had filled a whole book.']],
    [['빈자리가 없는 날','Room for four'],
     ['{L}가 물었다. “다 들어와?” 어릴 적 아빠 목소리 같아서 웃음이 났다. 오늘도 사진 속엔 넷이 다 있다.',
      '“Are we all in?” asked {L}, sounding so much like Dad that I laughed. All four of us made it into the picture.']]
  ];
  const fridays=[
    [['그 전축','The same turntable'],
     ['장터에서 함께 사 온 전축이 아직도 돈다. 금요일마다 {L}가 바늘을 올리고 넷이서 마룻바닥을 울린다.',
      'Our old turntable still works. Every Friday {L} drops the needle and all four of us set the floorboards shaking.']],
    [['세 장씩','Three at a time'],
     ['{L}가 내 팔에 음반 세 장을 얹었다. “이번에도 세 장이야?” “골라 봐. 오늘은 네 차례야.” 뒤에선 벌써 둘이 춤을 춘다.',
      '{L} loaded me up with records. “Three again?” “Your pick, all three.” Behind us the other two were already dancing.']],
    [['네 사람 몫','Four copies'],
     ['넉 장이나 있는 음반인데 넷이 또 같은 걸 집었다. {L}가 웃었다. “이왕 이렇게 된 거, 다섯 장 채울까?”',
      'We already owned four copies. All four of us reached for the very same record again. “Make it five?” asked {L}.']],
    [['파란 표지','The blue sleeve'],
     ['금요일마다 음반을 한 장씩 골라 온 지 십수 년. 오늘은 첫날 들었던 음반이다. {L}도 나도 파란 표지의 새만 보고 첫 소절을 불렀다.',
      'After years of taking turns, we were back at our first record. One look at the bird on that blue sleeve and {L} and I were singing.']],
    [['영화가 끝나면','After the movie'],
     ['금요일엔 넷이 영화를 보고 음반 가게에 간다. {L}가 방금 들은 곡을 찾아냈다. 유리창에 춤추는 네 사람이 비쳤다.',
      'On Fridays the four of us go from the cinema to the record shop. {L} found the song from tonight’s film. Four dancers in the window.']]
  ];
  const seaside={
    beach:[
      [['먼바다','Out to sea'],
       ['{F}가 또 수저 봉투로 배를 접었다. 이번엔 바다에 띄웠다. “이번엔 어디까지 갈까?” 파도가 한 걸음 만에 돌려주었다.',
        'We launched another of {F}’s chopstick wrapper boats. This time at sea. “How far do you think it’ll go?” One wave brought it right back.']],
      [['셋이서 한 줄','One roll for three'],
       ['{F}와 바닷가에서 김밥을 먹었다. 단무지 한 조각이 허공으로 솟더니 갈매기 입으로 쏙 들어갔다.',
        '{F} and I unwrapped our lunch on the beach. A strip of pickled radish flew out of my rice roll and straight into a gull’s beak.']],
      [['귀에 꽂은 꽃','The missing daisy'],
       ['{F}와 바닷가에 섰다. “너 꽃 어디 갔어?” 뒤돌아보니 바람이 내 귀에서 꽃을 쏙 빼 가고 있었다.',
        '“Where’s your daisy?” asked {F}. I turned just in time to see the sea breeze pluck it from behind my ear.']]
    ],
    eraser:[
      [['반듯한 금','An even fold'],
       ['바닷물에 젖은 종이배를 {F}와 살살 폈다. “너 지우개 자를 땐 반듯하게 잘도 나누더니.” 한쪽이 한참 컸다.',
        '{F} and I unfolded our soggy boat. “You could split an eraser so neatly.” One side was twice as big as the other.']],
      [['딱 반씩','Two equal halves'],
       ['{F}와 바다에 왔다. 내가 차표 두 장을 포개자 그 애가 웃었다. “지우개 자를 때도 그렇게 딱 맞춰 보더니.”',
        'I lined up our two tickets at the seaside. “You did that with the two halves of the eraser too,” said {F}.']],
      [['한 장씩','One each'],
       ['바닷가에서 {F}가 귀에 꽃을 꽂아 주고 차표를 한 장 내밀었다. “이건 반으로 자르지 마라.” 지우개 얘길 아직도 한다.',
        'At the beach {F} tucked a daisy behind my ear and gave me my ticket. “Don’t cut this one in half.” Still going on about that eraser.']]
    ],
    fence:[
      [['담 너머 주문','A dinner order'],
       ['토요일마다 같이 밥을 짓는 {F}가 뒷집으로 왔다. 종이컵에 대고 “부침개 한 장이요!” 했더니 정말 한 장 넘어왔다.',
        '{F}, my Saturday cooking partner, moved in next door. I called into our new paper cup phone. “One pancake!” And one came over the wall.']],
      [['토요일 준비','Ready for Saturday'],
       ['{F}가 우리 뒷집으로 이사 왔다. 첫날부터 담 너머로 단무지 한 병이 넘어왔다. “토요일에 애들 김밥 싸 줄까?”',
        'The day {F} moved in next door, she passed a jar of pickled radish over the wall. “Shall we make rice rolls for the kids on Saturday?”']],
      [['꽃 핀 담장','Daisies on the wall'],
       ['토요일마다 같이 밥을 짓던 {F}가 뒷집에 산다. 담장에 핀 꽃이 흔들렸다. “빈손으로 오지 마. 간장 좀.”',
        'My Saturday cooking partner {F} lives next door now. The daisies on the wall shook. “I’ve got the pancakes. Bring some soy sauce!”']]
    ],
    cups:[
      [['전화 왔어','A call for me'],
       ['{F}가 뒷집으로 이사 왔다. 종이컵 전화를 다시 이었다. “야, 잘 들려?” 대답 대신 부침개 지글거리는 소리가 났다.',
        '{F} moved in next door. We strung up our old paper cups. “Can you hear me?” A pancake sizzled in my ear.']],
      [['한 병만','Just one jar'],
       ['{F}가 뒷집으로 왔다. 종이컵으로 몰래 얘기하던 그 담 너머로 단무지 한 병을 내민다. “이제 귓속말은 못 하겠지?”',
        '{F} moved in next door. Where we used to whisper into paper cups, she now passes me jars of pickles. “No secrets over this wall!”']],
      [['꽃 너머로','Across the flowers'],
       ['{F}가 뒷집으로 이사 왔다. 어릴 땐 종이컵 전화로 “놀자”고 했는데 이젠 부침개 한 장이면 된다.',
        '{F} moved in next door. We used to whisper “Come over” through our paper cups. Now she just holds up a pancake.']]
    ]
  };
  function mark(s,r) {
    if(walk(s)&&r.bond==='records'){
      const photo=globalThis.Bonds.keptTake(s,44);
      if(walk(s).photoClub)return {...r,bond:'photowalk',reprise:photo===0&&s.origin.growth.opening==='timer'?4:photo};
      return {...r,reprise:photo===0&&place(s)==='screening'?4:photo};
    }
    if(walk(s)&&seaside[r.bond])return {...r,reprise:r.cast[0]};
    if(market(s)&&(r.bond==='windows'||r.bond==='late')){
      const date=globalThis.Bonds.laterLove(s).face;
      return {...r,venue:place(s),date};
    }
    return isNew(place(s))&&(yearsLater[place(s)][r.bond]||r.bond==='invite')?{...r,venue:place(s)}:r;
  }
  function print(r,original) {
    if(r.reprise!=null){
      const i=r.reprise;
      if(r.bond==='photowalk'&&photoFriends[i])return ['photowalk',4+i,...photoFriends[i]];
      if(r.bond==='records'&&fridays[i])return ['friday',4+i,...fridays[i]];
      const pair=seaside[r.bond]?.[i];
      if(pair)return [r.age<65?'midfriends':'tide',3*i+({beach:0,eraser:1,fence:2,cups:2})[r.bond],...pair];
    }
    if(r.date&&dates[r.venue]){
      const {row,later}=dates[r.venue],col=[2,4,5].indexOf(r.date);
      if(col>=0)return ['dates',row*3+col,...later[col]];
    }
    if(!isNew(r.venue))return original;
    const [sheet,n]=original;
    if(r.bond==='invite')return [sheet,n,['비 오는 날의 약속','A rainy pickup'],
      ['쌍둥이를 마중 나갔다가 {P}와 마주쳤다. 우산 색까지 똑같아 아이들이 멀리서도 우리를 알아봤다.',
       'Picking up the twins, I ran into {P}. The kids spotted our matching umbrellas from a block away.']];
    const memory=yearsLater[r.venue][r.bond];
    if(!memory)return original;
    const pair=['turn','rain','oldWed'].includes(r.bond);
    return [pair?r.venue:sheet,pair?8:n,...memory];
  }
  function opening(s,lang) {
    const v=place(s);
    if(!isNew(v))return '';
    return say(s,v==='screening'
      ?['개업 선물로 {P}가 영화 포스터를 보내 줬다. 벽에 붙였다 떼기를 세 번 하는 동안 손님은 한 명도 안 왔다.',
        '{P} sent a movie poster for opening day. I hung it three times before anyone came in.']
      :['{P}가 개업 선물로 보낸 꽃을 문 앞에 놨다. 지나가는 사람마다 꽃 이름만 물어봤다.',
        'I put the flowers {P} sent for opening day by the door. Everyone stopped to ask their name.'],lang);
  }
  globalThis.Meetings={pending,ask,pick,decided,photoAge,face,title,before,photo,entry,lead,script,note,mark,print,opening};
})();
