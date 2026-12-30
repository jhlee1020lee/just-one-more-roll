(() => {
  'use strict';

  // The die deck keeps its own order. Only fill years with no scheduled event.
  function pending(s) {
    const o=s?.origin;
    if(!o?.growth || o.page!=='play' || !['ready','career'].includes(s.stage))return null;
    const next=Math.max(o.growth.through,s.history.at(-1)?.age||3)+1;
    const stop=s.stage==='career'?21:s.age;
    return next<stop && next<=20?next:null;
  }
  const decisions={
    8:[['지우개를 반으로 자른다','Split my eraser'],['같이 쓰고 집에 초대한다','Share it and invite her over']],
    11:[['다음 권을 빌린다','Find the next book'],['방송국에 엽서를 쓴다','Mail a postcard']],
    15:[['도서관에 간다','To the library'],['강둑을 달린다','To the river']],
    17:[['자습실에 간다','Study for exams'],['빵집 일을 배운다','Learn to bake']]
  };
  const otherDecisions={
    rain:[['지우개를 나눠 보슬비를 낸다','Split my eraser for drizzle'],['집에서 종이컵 전화로 비를 보낸다','Send rain by cup phone']],
    timer:[['지우개를 나눠 다시 그린다','Split my eraser and redraw'],['집에 불러 웃음소리를 그린다','Draw her laugh at my house']],
    relay:[['마지막 주자로 뛴다','Run the last leg'],['시간을 잰다','Time the race']],
    play:[['왕을 맡는다','Play the king'],['무대를 그린다','Paint the scenery']],
    garden:[['둘이 물들인다','Stain our nails'],['책에 눌러 둔다','Press it in a book']],
    tabby:[['그림을 그린다','Draw the cat'],['집을 지어 준다','Build a cat house']],
    camera:[['엄마를 찍는다','Take Mom’s picture'],['엄마에게 맡긴다','Hand it to Mom']],
    paper:[['급식실에 취재 간다','Interview the cook'],['네 컷 만화를 그린다','Draw a comic strip']]
  };
  function labels(age,lang,s){
    const g=s?.origin?.growth;
    const story=age===8&&s?.origin?.walk?g?.opening:age===11?g?.summer:age===15?g?.teen:age===17?g?.club:null;
    return (otherDecisions[story]||decisions[age]||[]).map(pair=>pair[lang==='en'?1:0]);
  }
  function remember(s,index=0) {
    const at=pending(s);
    if(at===null || ![0,1].includes(index) || (index && !decisions[at]))return false;
    const g=s.origin.growth;
    if(decisions[at])g.picks[at]=index;
    g.through=at;
    if(at===17&&s.stage==='career'&&s.origin.walk)globalThis.Paths.consider(s);
    return true;
  }
  // Return the same image after a reload or language change, without drawing any dice.
  const classmates=[
    [
      ['필통 하나, 종이배 한 척','A boat at my desk','{F}는 지우개 대신 종이배를 꺼냈다. “바꿀래?” 내 지우개도 하나뿐인데.','{F} offered me a paper boat. “Trade?” I only had one eraser.'],
      ['큰 쪽','The bigger half','작년에 내 지우개를 반으로 잘라 줬더니 올해는 {F}가 제 걸 잘라 줬다. “작년 이자.” 내 쪽이 훨씬 컸다.','Last year I split my eraser. This year {F} split hers. “With interest.” My piece was enormous.'],
      ['담 너머로','Across the wall','종이배를 반쯤 접고 종이컵 전화로 {F}를 불렀다. “이제 어디 접어?” “왼쪽, 아니 네 왼쪽!”','Halfway through folding a boat, I called {F} on our paper cup phone. “Which side next?” “Left. No, your left!”']
    ],[
      ['노란 도시락','The yellow lunchbox','{F}가 필통을 거꾸로 흔들었다. “지우개 어딨지?” 도시락까지 열어 보려기에 내 걸 내밀었다.','{F} shook out her pencil case. “Where’s my eraser?” Before she could check her lunchbox I offered mine.'],
      ['줄 맞추기','Side by side','작년에 내가 나눠 준 지우개는 다 닳았다. 이번엔 {F}가 제 걸 잘랐다. 둘이 나란히 놓고 한참을 쟀다.','We wore out the eraser I split last year. Now {F} cut hers. We spent ages checking whose half was bigger.'],
      ['비밀 메뉴','A secret menu','{F}가 놀러 온 날 종이컵 전화를 만들었다. 내일 도시락 반찬을 맞혀 보란다. “또 단무지?” 한참을 웃었다.','{F} came over and we made a paper cup phone. “Guess what’s in my lunch tomorrow.” “Pickles again?” We couldn’t stop laughing.']
    ],[
      ['꽃 달린 필통','A daisy on the zip','{F}의 머리에도 필통에도 하얀 꽃이 달렸다. “예쁘다.” “바꿀래? 나 지우개 없거든.”','A daisy in {F}’s hair and one on her pencil case. “Pretty!” “Trade you one for an eraser?”'],
      ['꽃잎 두 장','Two petals','작년엔 내가, 올해는 {F}가 지우개를 반으로 잘랐다. 잘린 면을 맞대고서 연필로 꽃 한 송이를 그렸다.','Last year I split my eraser. This year {F} split hers. We pressed the halves together and drew a daisy across the join.'],
      ['비밀 전화','A private line','{F}가 놀러 온 날, 종이컵으로 비밀 하나를 들었다. “이 꽃 있지, 열 개나 있어. 오늘은 셋째야.”','When {F} came over she told me a secret through our paper cup phone. “This daisy? I have ten. Today’s number three.”']
    ]
  ];
  // The album can jump straight from this choice to the letter at nine.
  // Keep the outcome on the first print, even when there is no second print.
  const firstDesk={
    morning:{
      album:[
        ['내 지우개를 반으로 잘라 {F}와 하나씩 가졌다. 누가 먼저랄 것도 없이 두 조각을 다시 맞춰 봤다.',
         'I cut my eraser in half, one piece each. The first thing {F} and I did was fit them back together.'],
        ['지우개를 같이 쓰던 {F}를 우리 집에 초대했다. 둘이 종이컵 전화를 만들고 동시에 물었다. “들려?”',
         'We shared my eraser. I invited {F} over and we made a paper cup phone. We both said “Can you hear me?” at once.']
      ],
      lunch:[
        ['줄 맞추기','Side by side','작년에 나눈 지우개는 내 쪽만 다 닳았다. 이번엔 {F}가 제 걸 잘랐다. 둘이 나란히 놓고 한참을 쟀다.',
         'I wore out my half of last year’s eraser. Now {F} cut hers. We spent ages checking whose half was bigger.'],
        ['비밀 메뉴','A secret menu','종이컵 전화 너머로 {F}가 내일 도시락 반찬을 맞혀 보란다. “또 단무지?” 한참을 웃었다.',
         '“Guess what’s in my lunch tomorrow.” I heard {F} trying not to giggle through our paper cup phone. “Pickles again?”']
      ]
    },
    rain:{
      lesson:[
        ['음악 시간에 {F}가 종이배 옆을 연필로 두드렸다. “소나기야. 지우개로 치면 무슨 비가 올까?”',
         'In music class {F} drummed a pencil beside her paper boat. “A downpour! What kind of rain would an eraser make?”'],
        ['음악 시간에 {F}가 노란 도시락을 연필로 두드렸다. “우박이다! 지우개로 치면?”',
         'In music class {F} tapped her yellow lunchbox with a pencil. “Hail! Now try an eraser.”'],
        ['음악 시간에 {F}가 필통에 달린 흰 꽃을 연필로 톡톡 쳤다. “빗소리 같아? 지우개로도 해 볼까?”',
         'In music class {F} tapped the daisy on her pencil case. “Sound like rain? Shall we try an eraser?”']
      ],
      album:[
        ['내 지우개를 반으로 잘라 {F}와 한 조각씩 가졌다. 둘이 살살 두드리니 맨 앞줄에서만 들리는 보슬비가 왔다.',
         'I cut my eraser in half, one piece each. {F} and I tapped out a drizzle only the front row could hear.'],
        ['{F}를 우리 집에 초대해 함께 종이컵 전화를 만들었다. 내가 컵을 톡톡 치자 저쪽에서 소나기가 쏟아졌다.',
         'I invited {F} over and we made a paper cup phone. I tapped a few raindrops on my cup. She sent back a downpour.']
      ],
      next:[
        ['일기 예보','The forecast','{F}가 지우개 반쪽으로 책상을 두드렸다. 나도 내 반쪽을 꺼냈다. “오늘은 둘 다 비네.”',
         '{F} tapped her half of the eraser on the desk. I got mine out too. “Rain on both sides today.”'],
        ['천둥','Thunder','종이컵 전화를 귀에 대니 우르릉! {F}가 속삭였다. “방금 건 내 배에서 났어.”',
         'Thunder rumbled through our paper cup phone. “That one,” whispered {F}, “was my stomach.”']
      ]
    },
    timer:{
      lesson:[
        ['미술 시간에 {F}가 날 그리다 혀를 쏙 내밀었다. 얼른 그려 넣었다. “야, 그건 빼!”',
         'In art class {F} stuck her tongue out while drawing me. I sketched it in. “Hey, rub that out!”'],
        ['미술 시간에 {F}의 앞니를 그렸다. 그 애가 노란 도시락을 열었다. “나 이거 닮지 않았어?” 단무지였다.',
         'I drew the front teeth on my portrait of {F}. “See the resemblance?” She opened her lunchbox. Two slices of yellow pickle.'],
        ['미술 시간에 {F}의 흰 꽃을 너무 크게 그렸다. 그 애가 내 팔을 툭 치는 바람에 코도 쭉 늘어났다.',
         'In art class I drew the daisy in {F}’s hair far too big. She nudged my elbow. Now she had a very long nose too.']
      ],
      album:[
        ['내 지우개를 반으로 잘라 {F}와 한쪽씩 가졌다. 얼굴을 고쳐 그릴 때마다 더 웃겨서 끝내 둘 다 눈이 한 줄이 됐다.',
         'I cut my eraser in half, one piece each. Every fix made us laugh harder. By the end {F} and I both had little lines for eyes.'],
        ['{F}를 우리 집에 초대해 같이 종이컵 전화를 만들었다. 한쪽 귀로 웃음소리를 들으며 공책에 꼬불꼬불 그렸다.',
         'I invited {F} over and we made a paper cup phone. With one cup to my ear I drew her laugh in loops across the page.']
      ],
      next:[
        ['작년 얼굴','Last year’s faces','{F}와 작년 그림을 들고 마주 섰다. “또 고칠까?” 둘 다 반쪽 지우개를 꺼냈다가 다시 넣었다.',
         '{F} and I held up last year’s portraits. “Fix them again?” We took out our halves of the eraser and put them right back.'],
        ['누구 웃음일까','Whose laugh?','{F}가 종이컵 전화로 내 웃음소리를 흉내 냈다. “난 그렇게 안 웃어!” 그랬다가 꼭 그렇게 웃었다.',
         '{F} did an impression of my laugh over our paper cup phone. “I don’t laugh like that!” Then I did.']
      ]
    }
  };
  const graduation=[
    [
      ['꽃다발 포장지','The wrapping paper',
       '졸업식이 끝났다. {F}와 꽃다발을 풀어 여태 접어 본 것 중에 제일 큰 배를 접었다.',
       'After graduation {F} and I unwrapped our flowers. We made the biggest paper boat we’d ever folded.'],
      ['새 짝꿍에게','For the next two',
       '졸업식이 끝나고 {F}와 교실에 남았다. 우리 자리에 앉을 애들한테 배를 한 척씩만 접어 주려고 했는데.',
       'After graduation {F} and I stayed behind. We only meant to leave one paper boat each for the kids getting our desks.']
    ],[
      ['졸업 꽃다발','Flowers in the air',
       '졸업식 날 {F}와 꽃다발을 번쩍 들었다. “자유다!” 그러고는 둘 다 집에 가자는 말을 안 했다.',
       '“We’re free!” {F} and I held our flowers high on graduation day. Neither of us made a move to go home.'],
      ['마지막 도시락','Our last school lunch',
       '졸업식 날에도 {F}는 노란 도시락을 싸 왔다. 교실이 텅 비어서 단무지 씹는 소리가 유난히 크게 났다.',
       'Even on graduation day {F} brought her yellow lunchbox. Our pickles crunched so loudly in that empty classroom.']
    ],[
      ['한 송이씩','One apiece',
       '졸업식 날 {F}가 흰 꽃을 한 송이 뽑아 내 귀에 꽂아 줬다. “다음에 길에서 보면 이걸로 알아볼게.”',
       'At graduation {F} tucked a daisy behind my ear. “Now I’ll know you if I pass you on the street.”'],
      ['창가에 두고 온 꽃','By the window',
       '졸업식이 끝나고 {F}와 마지막으로 교실에 들렀다. 다음 짝꿍들이 보라고 우리 책상에 흰 꽃 한 송이를 놓고 왔다.',
       'One last look at our classroom after graduation. {F} and I left a daisy on our desk for the next two kids.']
    ]
  ];
  function picture(s,age,lang) {
    const l=lang==='en'?1:0, pick=s.origin.growth.picks;
    const {summer,teen,club,opening}=s.origin.growth;
    const result=n=>s.history.find(r=>r.kind!=='bond'&&r.age===n)?.band;
    const rain=result(4), winter=!!s.origin.growth.winter;
    const mix=Math.imul(s.seed ^ Math.imul(age,0x9e3779b1),0x85ebca6b);
    const other=Math.imul(mix^(mix>>>13),0xc2b2ae35)>>>31;
    const shot=(sheet,i,title,text,en,english)=>({
      kind:'child',age,src:[sheet,Math.floor(i/3),i%3],
      title:l?en:title,text:l?english:text
    });
    if(s.origin.walk&&(age===8||age===9)){
      const who=globalThis.Bonds.cast(s)[0],col=age===8?0:1+Number(!!pick[8]);
      const desk=firstDesk[opening],row=opening==='rain'?0:1;
      const next=desk?.next||(who===1&&desk?.lunch);
      const [ko,en,line,english]=(age===9&&next?.[pick[8]])||classmates[who][col];
      const t=pair=>globalThis.Bonds.say(s,pair,lang);
      const met=age===8&&rain===2;
      const start=met?(winter?t(['눈사람을 같이 만들던 애가 내 짝이 됐다. ','My snowman friend sat beside me. '])
        :t(['종이배를 띄우던 애가 내 짝이 됐다. ','My paper boat friend sat beside me. '])):'';
      const src=age===8&&desk?.lesson?['firstdesk',row,who]
        :age===9&&opening==='timer'&&pick[8]===0?['firstdesk',2,who]:['pencilcase',who,col];
      const caption=age===8&&(desk?.album[pick[8]]||desk?.lesson?.[who]);
      return {kind:'child',age,src,
        title:age===8?t(['첫 짝꿍 {F}','My deskmate {F}']):l?en:ko,text:start+t(caption||[line,english])};
    }
    switch(age) {
      case 5:
        if(winter&&rain===2)return shot('snow',6,'창가에 내린 눈',
          '옆집 애랑 같은 반이 됐다. 색종이를 오려 붙였더니 우리 반 창문에만 눈이 왔다.',
          'Snow at the window','The girl next door and I were in the same class. Our paper snowflakes made it winter at just one window.');
        if(winter)return shot('snow',5,'종이 눈꽃',rain===0
          ?'작년엔 눈사람이 자꾸 넘어졌다. 종이로 오려서 유리창에 붙였더니 끄떡도 안 한다.'
          :'손바닥 위에서 녹아 버린 눈사람이 생각났다. 올해는 안 녹는 눈을 오렸다.',
          'Paper snow',rain===0?'My snowman fell apart last winter. Today I cut snowflakes that held together.':'Spring took my little snowman away. This year I cut snow that wouldn’t melt.');
        if(rain===2)return shot('rain',4,'노란 배 세 척',
          '옆집 애랑 같은 유치원에 들어갔다. 비가 안 와서 오늘은 유리창에 배를 띄웠다.',
          'Yellow boats','The girl next door was in my class. It wouldn’t rain, so we sailed our boats across the window.');
        return rain===0
          ?shot('rain',3,'종이배 공장','작년에 접은 배는 금방 가라앉았다. 이번엔 비가 오기도 전에 열 척이나 접어 뒀다.',
              'A boatyard','My boat sank last year. This time I’d have a fresh one for every one I lost to the rain.')
          :shot('rain',3,'골목 끝까지','유치원 애들에게 내 배 얘기를 했다. 한 척씩 접어 달라고 내 책상 앞에 줄을 섰다.',
              'Proof','I told the kids at school how far my boat had sailed. Now they all wanted to see it for themselves.');
      case 6:
        if(winter&&rain===2)return shot('snow',8,'까치발 둘',
          '올해는 눈사람이 우리보다 컸다. 둘이 까치발을 들고서야 겨우 모자를 씌웠다.',
          'On tiptoe','This year our snowman was taller than either of us. We both stood on tiptoe to get his hat on.');
        if(winter)return shot('snow',7,'빨간 장갑',
          '눈사람 만들 때 끼던 장갑을 꺼냈다. 손끝까지 쑥 밀어 넣으니 손목이 훤히 드러났다.',
          'Mittens','The mittens I made my first snowman in no longer covered my wrists.');
        if(rain===2)return shot('rain',7,'누가 더 클까',
          '옆집 애랑 등을 맞대고 키를 쟀다. 둘 다 비슷비슷한데 해바라기만 한 뼘이나 더 컸다.',
          'Back to back','We used to meet on rainy days. Now we met every day. Only the sunflower had grown any taller.');
        if(rain===1)return shot('rain',6,'빨간 장화',
          '비가 와서 빨간 장화를 꺼냈다. 발끝에 힘을 줘도 뒤꿈치가 장화 안으로 들어가질 않았다.',
          'Red boots','The rains came. The feet that once chased a paper boat only fit halfway into my boots.');
        return shot('rain',5,'키 재는 날',
          '문설주에 등을 붙이고 섰다. 작년에 엄마가 그어 준 금이 이제 내 눈썹 높이다.',
          'Pencil marks','Mom made a new mark on the doorframe. Last year’s me came up to my eyebrows.');
      case 7:
        if(opening==='rain')return shot('frontdoor',3,'물웅덩이 속 집',
          '물웅덩이에 우리 집이 거꾸로 서 있었다. 지붕부터 밟으려는데 빗방울이 먼저 뛰어들었다.',
          'An upside-down house','Our roof was at the bottom of a puddle. I was about to step on it when a raindrop beat me to it.');
        if(opening==='timer')return shot('frontdoor',6,'빠진 자리',
          '입을 꼭 다물고 찍으려고 했다. 아빠가 “그 이빨 어디 갔나?” 하는 바람에 그만 웃어 버렸다.',
          'One tooth short','I was keeping my mouth shut for the picture. Then Dad said, “Where did that tooth go?”');
        return other
          ?shot('rain',8,'바람이 새는 자리','아랫니가 쏙 빠졌다. 혀로 그 자리를 짚을 때마다 자꾸 웃음이 났다.',
            'A gap','I thought my teeth would grow taller too. Now I whistled through the gap in front.')
          :shot('school',0,'까치에게','흔들리던 아랫니가 손바닥에 떨어졌다. 지붕 위에서 까치 한 마리가 기다리고 있었다.',
            'For the magpie','My wobbly tooth came loose in my hand. A magpie was waiting for it on the roof.');
      case 8: {
        const met=rain===2;
        if(s.road?.people){
          const passage=met
            ?(winter?['눈사람을 같이 만든 옆집 {F}가 내 짝이 됐다. 연필은 두 자루, 지우개는 하나였다.','{F}, the girl who helped build my snowman, sat beside me. Two pencils, one eraser.']
                   :['옆집 {F}와 짝이 됐다. 종이배는 둘이서 열 척도 접는데 지우개는 하나뿐이다.','{F} from next door was my deskmate. We could fold ten boats together but had just one eraser.'])
            :['짝꿍 {F}가 빈 필통을 뒤지다 내 지우개를 힐끔 봤다. 집에 가면 하나 더 있는데.','My deskmate {F} searched her empty pencil case, then glanced at my eraser.'];
          return shot('school',1+other,'첫 짝꿍',globalThis.Bonds.say(s,passage,'ko'),
            'My deskmate',globalThis.Bonds.say(s,passage,'en'));
        }
        const school=met?(winter?'입학식 날, 옆자리에 눈사람을 같이 만든 애가 앉았다.':'입학식 날, 옆자리를 보니 나랑 종이배를 띄우던 애였다.'):'짝꿍이 빈 필통을 뒤지다 내 지우개를 힐끔 봤다. 집에 가면 하나 더 있는데.';
        const english=met?(winter?'I sat beside the girl who’d helped me build my snowman.':'On my first day of school I sat beside the girl with the yellow boat.'):'My new deskmate searched her pencil case, then stole a glance at my eraser.';
        return shot('school',1+other,'첫 짝꿍',school+(met?' 연필은 두 자루, 지우개는 하나였다.':''),
          'My deskmate',english+(met?' Two pencils between us, but only one eraser.':''));
      }
      case 9:
        return pick[8]
          ?shot('school',4,'담 하나 사이','짝꿍이 우리 집에 놀러 오면 종이컵 두 개를 실로 이었다. 담 너머에서 웃는 소리에 귀가 간지러웠다.',
            'A private line','We tied two paper cups together at my house. Her giggles tickled my ear from across the wall.')
          :shot('school',3,'딱 반씩','작년에 반씩 나눈 지우개는 내 것부터 닳았다. 이번엔 짝꿍이 제 것을 반으로 갈랐다.',
            'Half each','My half of the eraser wore out first. This year she split hers with me.');
      case 10:
        if(summer==='garden')return shot('holidays',0,'톡, 톡','짝꿍이 봉숭아 열매를 살짝 건드렸다. 까만 씨앗이 사방으로 튀었다. 한 알은 내 주머니에 쏙 들어왔다.',
          'Pop!','My friend touched a seedpod on the garden balsam. Little black seeds flew everywhere. One landed in my pocket.');
        if(summer==='tabby')return shot('holidays',4,'비가 갠 뒤','아무리 봐도 강아지 발자국은 아니었다. 짝꿍과 나는 물웅덩이에 코를 박을 듯이 들여다봤다.',
          'After the rain','Those couldn’t be puppy tracks. My friend and I bent down until our noses almost touched the puddle.');
        if(summer==='radio'&&pick[8]&&other)return shot('holidays',8,'한 뼘짜리 무지개','마당에 물을 뿌리다 무지개를 만들었다. 보고 싶다던 짝꿍이 제대로 보기도 전에 흠뻑 젖었다.',
          'A little rainbow','I made a rainbow with the garden hose. By the time my friend found it, she was soaked.');
        return other
          ?shot('school',5,'우리 골목','짝꿍이랑 분필로 골목에 사방치기 판을 그렸다. 한 칸만 더 그리면 우리 집 대문이다.',
            'Hopscotch','We drew hopscotch squares down the alley, almost to my front door.')
          :shot('school',6,'여름 방학','여름엔 짝꿍이랑 아이스크림 하나를 반으로 갈라 먹었다. 이상하게도 늘 내 쪽이 작았다.',
            'Summer break','School was out. Every time we split an ice pop, I got the smaller half.');
      case 11:
        if(summer==='garden')return shot('holidays',1,'조그만 화분',result(10)==null
          ?'작년 여름 주머니에 들어온 씨앗을 심었다. 오늘 아침에 보니 분홍 꽃이 딱 한 송이 피었다.'
          :'짝꿍이 준 봉숭아 씨를 심었다. 아침마다 들여다보길 한 달, 오늘 드디어 꽃이 피었다.',
          'On my windowsill',result(10)==null?'I planted the seed I found in my pocket last summer. Today it gave me one pink flower.':'I planted the balsam seeds my friend gave me. After a month of peeking every morning, a flower!');
        if(summer==='tabby')return shot('holidays',5,'상자 속 손님',result(10)==null
          ?'그 발자국을 따라다닌 지 일 년. 짝꿍이 내 옷자락을 잡아당겼다. “쟤가 범인인가 봐.”'
          :'짝꿍이 대문 앞에서 나를 불렀다. “네가 코 고는 줄 알았는데 얘였어.” 상자 안에서 노란 고양이가 자고 있었다.',
          'In the box',result(10)==null?'A year on the trail of those paw prints. My friend tugged at my sleeve. “Found our suspect.”':'“I thought that was you snoring,” my friend said. A ginger cat lay curled up in a box by our gate.');
        if(result(10)!=null)return shot('school',7,'건전지 두 알',
          '정전 때 꺼낸 라디오는 아직 머리맡에 있다. 어젯밤에 소설 첫 권을 다 읽어 주고는 다음 주엔 다른 책을 읽는단다.',
          'Two batteries','I kept the radio by my bed after the blackout. Last night they finished reading the story.');
        return other
          ?shot('school',7,'밤 열 시','밤 열 시면 라디오에서 소설을 읽어 줬다. 주인공이 문을 여는 순간 첫 권이 끝나 버렸다.',
            'Ten at night','At ten they read a novel on the radio. The first volume ended just as the door creaked open.')
          :shot('school',8,'다음 이야기','라디오에서 읽어 주던 소설을 빌렸다. 마침 제일 궁금한 데서 첫 권이 끝났다.',
            'The last page','I borrowed the book they read on the radio. Volume one ended just when I had to know what happened.');
      case 12:
        if(summer==='garden')return pick[11]
          ?shot('holidays',3,'두 장 사이','짝꿍에게 빌려준 책이 돌아왔다. 내가 눌러 둔 봉숭아 옆에 네잎클로버가 한 장 더 있었다.',
            'Between the pages','My friend returned my book. A four-leaf clover lay beside the pink flower I’d pressed inside.')
          :shot('holidays',2,'새끼손가락','올해도 둘이서 새끼손톱에 봉숭아 물을 들였다. “이번엔 첫눈 올 때까지 누가 더 오래 가나 보자.”',
            'Pinky promise','We stained our little fingernails with petals again. “Let’s see whose lasts until the first snow.”');
        if(summer==='tabby')return pick[11]
          ?shot('holidays',7,'지붕 위','종이 상자로 집을 몇 채나 지어 줬다. 녀석이 지붕에만 올라가길래 이번엔 지붕에 구름을 그렸다.',
            'The penthouse','Every cardboard house we built, the cat slept on top. This time we painted clouds on the roof.')
          :shot('holidays',6,'고양이 백 장','고양이를 백 장쯤 그렸다. 짝꿍이 한 장씩 넘기더니 물었다. “얘 눈은 무슨 색이야?” 그러게, 한 번도 뜬 적이 없네.',
            'Cat portraits','My friend looked through a hundred drawings. “What color are its eyes?” Not once had I painted it awake.');
        return pick[11]
          ?shot('road',1,'엽서 한 장','다음 권도 읽어 달라고 방송국에 엽서를 부쳤다. 우체통에 넣고 나서야 내 이름을 안 쓴 게 생각났다.',
            'A postcard','I wrote in to ask for the next book. I mailed it and then remembered. I hadn’t signed it!')
          :shot('road',0,'맨 위 칸','도서관에 드디어 다음 권이 들어왔다. 집까지 못 참고 서가 앞에 앉아 다 읽었다.',
            'The top shelf','The sequel took a year to arrive. This time my fingertips could just reach it.');
      case 13:
        if(s.origin.walk){
          const who=globalThis.Bonds.cast(s)[0], col=1-other;
          const [ko,en,line,english]=graduation[who][col];
          return {kind:'child',age,src:['lastbell',who,col],title:l?en:ko,
            text:globalThis.Bonds.say(s,[line,english],lang)};
        }
        return other
          ?shot('road',2,'졸업 꽃다발','짝꿍이랑 꽃다발을 바꿔 들었다. 졸업식이 끝나고도 둘 다 집에 가자는 말을 안 했다.',
            'Graduation','I held my friend’s hand right through graduation. The paper round our flowers kept rustling.')
          :shot('road',3,'마지막 청소','졸업식이 끝나고 짝꿍이랑 교실에 다시 갔다. 책상에 새긴 우리 이름이 나란히 남아 있었다.',
            'The last bell','Tomorrow this desk would belong to someone else. I traced the name my friend had carved into it.');
      case 14:
        if(opening==='rain')return shot('frontdoor',4,'작은 창문',
          '학교 가는 버스에 김이 서렸다. 손가락으로 내 얼굴만 한 창을 하나 더 냈다.',
          'A smaller window','The bus windows steamed up. With one finger I made myself a window just big enough for my face.');
        if(opening==='timer')return shot('frontdoor',7,'현관 앞에서',
          '중학교 입학 기념으로 한 장. 아빠는 사진기 불이 깜빡이면 아직도 뛰어온다.',
          'On the doorstep','First day of middle school. The red light started blinking. Dad still had to run for it.');
        return other
          ?shot('road',4,'첫 교복','엄마는 금방 큰다며 교복을 한 치수 크게 사셨다. 소매를 두 번 접으니 손이 나왔다.',
            'New uniform','My uniform had three years of growing room. Two folds of the sleeves and there I was.')
          :shot('road',5,'새 통학길','중학교는 버스를 타야 했다. 첫 달엔 내릴 곳을 놓칠까 봐 줄곧 창밖만 봤다.',
            'A new route','Now I took the bus to school alone. For a month I stared out the window, learning every stop.');
      case 15:
        if(teen==='camera')return shot('yearbook',0,'마지막 한 장','장롱에서 엄마 사진기를 찾았다. 필름이 딱 한 장 남았다. 엄마가 국을 떠 주며 말했다. “제일 좋은 거 찍어.”',
          'One frame left','I found Mom’s camera under the quilts. One frame left. As she ladled out the soup, Mom said, “Save it for something you love.”');
        if(teen==='paper')return shot('yearbook',3,'신문 한 귀퉁이','학교 신문을 접어 보니 선생님이 내게 맡긴 칸이 딱 맨 앞에 왔다. 처음엔 작아 보이던 빈칸이 꽤 크다.',
          'A blank square','Folded in half, the school paper opened right on the space I had to fill. Suddenly it looked enormous.');
        return other
          ?shot('road',6,'빨간 자전거','늘 학교 쪽으로만 꺾던 갈림길에 자전거를 세웠다. 오늘은 토요일이니까 좀 멀리 가 볼까.',
            'Two roads','My old route to school forked here. It was Saturday and the bicycle was mine.')
          :shot('road',7,'처음 가는 길','자전거를 배운 지 한 달. 오늘은 혼자서 동네 밖까지 가 보기로 했다.',
            'Off the map','I learned to ride after school. On the map I circled the farthest I’d ever gone alone.');
      case 16:
        if(teen==='camera')return pick[15]
          ?shot('yearbook',2,'눈 감은 사진','엄마가 찍은 내 사진을 이제야 찾아왔다. “엄마, 나 눈 감았잖아.” “너 웃을 때마다 그래.”',
            'Eyes closed','We finally got Mom’s film developed. “But my eyes are shut!” “They always are when you laugh.”')
          :shot('yearbook',1,'한 숟갈','작년에 저녁을 먹다 찍은 사진을 이제야 찾았다. “엄마, 왜 이렇게 웃어?” “네가 국 한 숟갈만 더 달라잖아.”',
            'Seconds','I finally got last year’s film developed. There was Mom at dinner. “Why were you laughing?” “You asked for one more spoonful of soup.”');
        if(teen==='paper')return pick[15]
          ?shot('yearbook',5,'네 번째 칸','학교 신문에 만화를 그린 지 일 년. 오늘 처음으로 게시판 옆에 숨어 봤다. 애들이 세 번째 칸부터 웃었다.',
            'The fourth panel','A year of drawing comics for school. Today I hid by the noticeboard and listened. They laughed at panel three.')
          :shot('yearbook',4,'한 그릇 더','급식실에 두 번째로 취재를 갔다. “지난번에 좋아하는 반찬 물어봤지? 이번엔 내가 물어볼 차례야.”',
            'My second interview','I went back to interview the cook. “Last time you asked about my favorite school lunch. Now tell me yours.”');
        return pick[15]
          ?shot('town',0,'해 질 무렵','학교가 끝나면 강 쪽으로 핸들을 꺾었다. 해가 물에 다 잠겨야 집으로 돌아갔다.',
            'Long way home','I took the river road after school now. I waited for the sun to slip under before pedaling home.')
          :shot('road',8,'도서관 계단','여름 내내 자전거를 타고 도서관에 다녔다. 문 닫을 시간이 되면 바깥 계단에 앉아 마저 읽었다.',
            'Library steps','The library I found had room for my bike. All summer I read on the steps long after closing.');
      case 17:
        if(club==='relay'&&result(12)===0)return shot('festival',0,'운동화 끈',
          '계주 마지막 주자와 시간을 잴 사람이 필요하단다. 일단 운동화 끈부터 두 번 묶었다. 이번엔 두 짝 다 신고 와야지.',
          'Double knots','One runner short, and no timekeeper. I tied my shoes twice, just in case. I planned to finish with both this time.');
        if(club==='relay')return shot('festival',0,'창틀에 놓인 것들',
          '우리 반 계주 명단에 빈칸이 둘이다. 창틀에 빨간 바통 하나와 초시계 하나가 놓여 있다.',
          'Two places left','Our class still needed a runner and a timekeeper. A red baton and a stopwatch lay on the sill.');
        if(club==='play'&&result(5)===0)return shot('festival',3,'왕관의 크기',
          '왕을 맡을까, 무대에 달을 그릴까. 머리에 맞춰 보니 이번엔 왕관이 목까지 내려올 일은 없겠다.',
          'Will it fit?','Play the king or paint the moon? I tried on the crown. At least this one wouldn’t slip round my neck.');
        if(club==='play')return shot('festival',3,'연극부에 들른 날',
          '연극부에서 왕을 구한대서 왔는데, 무대에 뜰 달도 아직이란다. “넌 뭐 할래?”',
          'After rehearsal','I came to try out for the king. Turns out they still need someone to paint the moon. “What’ll it be?”');
        return other
          ?shot('town',1,'하굣길 빵집','하굣길에 동생이 빵집 유리문을 톡톡 두드렸다. ‘토요일 제빵 교실, 한 자리 남음.’ “언니가 빵 구우면 우유는 내가 살게.”',
            'Before closing','My little sister tapped the bakery window. One spot left in Saturday’s class. “You bake, I’ll bring the milk.”')
          :shot('town',2,'토요일 계획','토요일 자습이랑 제빵 수업이 겹친다. 아침에 동생이 한 말이 자꾸 생각난다. “언니가 빵 구우면 우유는 내가 살게.”',
            'Saturdays','Study hall and baking class were both on Saturday. I kept thinking of what my little sister said at breakfast. “You bake, I’ll bring the milk.”');
      case 18:
        if(club==='relay')return pick[17]
          ?shot('festival',2,'비공식 기록','꼴찌로 들어온 애가 결승선을 지나서도 한참 달렸다. 나도 웃다가 시계를 못 눌렀다.',
            'Unofficial time','The last runner kept going long past the finish. I was laughing so hard I forgot to stop the watch.')
          :shot('festival',1,'마지막 주자','바통을 받자마자 우리 반 애들이 내 이름을 불렀다. 어디서 연습을 했는지, 다들 한목소리였다.',
            'The anchor','My whole class shouted my name as I took the baton. They must have practiced. Every voice came in at once.');
        if(club==='play')return pick[17]
          ?shot('festival',5,'달이 뜨는 쪽','붓에 노란 물감을 듬뿍 묻혔다. 맨 뒷줄에 앉을 엄마도 잘 보이게, 작년보다 훨씬 큰 달을 그렸다.',
            'Moonrise','I loaded my brush with yellow and painted a much bigger moon this year. Mom would be sitting in the very back.')
          :shot('festival',4,'첫 대사','“달을 좀 더 가까이 가져오너라!” 무대 뒤에서 누가 고개를 쏙 내밀었다. “어디까지?”',
            'My first line','“Bring me the moon!” A head poked out from the wings. “How close?”');
        return pick[17]
          ?shot('town',4,'첫 판','토요일마다 빵집에 다니며 배운 솜씨다. 빵이 부풀자 동생도 두 볼을 부풀렸다.',
            'First batch','I’d been taking Saturday classes at the bakery. Each time the rolls puffed up, my sister puffed out her cheeks.')
          :shot('town',3,'불이 켜진 방','자습실에서 돌아올 때마다 맞은편 아파트에 불 켜진 창이 하나 남아 있었다. 저 집도 시험이 코앞인가 보다.',
            'Across the way','Exams were near. In the flats opposite, one window stayed lit as late as mine.');
      case 19:
        if(opening==='rain')return shot('frontdoor',5,'졸업식 날',
          '비가 쏟아졌다. 졸업장만 품에 숨기고 교문을 뛰어나왔다. 내일부터는 지각이란 게 없다.',
          'Out the gate','I ran out of the school gate in the rain, my diploma tucked against my coat. No such thing as late tomorrow.');
        if(opening==='timer')return shot('frontdoor',8,'올해는 내가',
          '졸업식 날 아빠한테 꽃다발을 맡기고 사진기를 빌렸다. “뛰어오지 마. 오늘은 아빠 혼자 찍어 줄게.”',
          'My turn','I handed Dad my graduation flowers and borrowed the camera. “Stay there. This one’s just you.”');
        return other
          ?shot('town',5,'졸업식 오후','졸업장을 들고 학교 뒷산에 올랐다. 내일 아침엔 어디로 가야 할지 영 짐작이 안 갔다.',
            'After graduation','One last climb in my uniform. Where down there would I be going tomorrow morning?')
          :shot('town',6,'빈 사물함','마지막 교과서를 빼내자 입학하던 날 사진이 나왔다. 그땐 소매가 참 길었다.',
            'My locker','Behind my last textbook was a picture from the first day of school. Those sleeves were so long.');
      case 20: {
        const band=result(19);
        if(band===0)return shot('town',8,'여행 경비',
          '지도에 그려 둔 바다에 가려고 국숫집에서 일했다. 하루 품삯이면 버스로 어디까지 갈 수 있을까.',
          'Bus fare','To reach the sea on the back of my rejection letter, I started working the closing shift at a noodle shop.');
        if(band!=null)return shot('town',7,'첫 자취방',
          '전문대 앞에 방을 얻었다. 첫 밥상은 이삿짐 상자, 첫 밥그릇은 엄마가 챙겨 준 양은 냄비였다.',
          'My first room','I rented a room near my two-year college. I ate my first supper from Mom’s pot, with a packing box for a table.');
        if(club==='relay'&&pick[17])return shot('town',8,'삼 분',
          '국숫집에서 일하게 됐다. 면을 건질 때마다 목에 건 초시계를 누른다. “그거 참 요긴하네.”',
          'Three minutes','I got a job in a noodle shop. Every batch got timed with my old stopwatch. “Knew that would come in handy.”');
        if(club==='play'&&pick[17])return shot('town',8,'벽에 뜬 달',
          '국숫집 벽에 달을 하나 그려 드렸다. 다 그리자 사장님이 앞치마를 내주셨다. “저녁에도 일할래?”',
          'A moon on the wall','I painted a moon on the wall of a noodle shop. The owner handed me an apron. “Want the evening shift?”');
        return pick[17]
          ?shot('town',8,'가게 열쇠','토요일마다 빵을 구웠다고 하니 국숫집 아주머니가 바로 앞치마를 내주셨다. 석 달 만에 가게 열쇠도 받았다.',
            'The spare key','My first job after school was closing up a noodle shop. There was one more key in my pocket now.')
          :shot('town',7,'내 이름으로','내 이름으로 첫 계약서에 도장을 찍었다. 이삿짐을 풀기도 전에 저녁 햇살이 방 한가득 들었다.',
            'My own name','I rented a room in my own name. Before I’d unpacked, the late sun had claimed the whole floor.');
      }
      default:throw new RangeError('No childhood photo at '+age);
    }
  }
  function list(s,lang) {
    const out=[],through=s.origin?.growth?.through||3;
    for(let a=5;a<=Math.min(20,through);a++){
      if(!s.history.some(r=>r.age===a))out.push(picture(s,a,lang));
    }
    return out;
  }
  // The reverse of this print links back to the player’s choice at fifteen.
  const keepsakes={
    camera:[
      ['국 한 숟갈','엄마 사진을 한 장 더 뽑아 부엌에 붙였다. 국을 끓일 때마다 저 웃음이 나올 때까지 간을 본다.',
       'Another spoonful','I hung a copy of my photo of Mom in the kitchen. Whenever I make soup I keep tasting it until I get that smile.'],
      ['접힌 귀퉁이','엄마가 찍어 준 내 사진을 지갑에서 꺼냈다. 눈을 감고 웃으니 거울 속 얼굴이 그때랑 꼭 같다.',
       'Worn corners','I took Mom’s picture of me out of my wallet. When I laugh with my eyes closed I still look just like that girl.']
    ],
    paper:[
      ['오늘의 반찬','학교에서 점심을 먹었다. 예전에 내가 쓴 인터뷰를 급식실에 아직도 붙여 두셨다. “은퇴하면 뭘 하실 거예요?” “남이 해 준 밥 먹어야지.”',
       'School lunch','Back at school my old interview was still in the cafeteria. “Any plans for retirement?” “Eat somebody else’s cooking!”'],
      ['세 번째 칸','모교 급식실에 옛날 학교 신문이 놓여 있었다. 점심을 먹다 내 만화를 봤다. 웃긴 데가 하필 입에 밥이 가득할 때 나왔다.',
       'Panel three','I found my old comic at a school lunch for alumni. Just my luck. I got to the funny part with a mouthful of rice.']
    ],
    bike:[
      ['반납일','도서관에 가는 길에 자전거 바구니에서 책이 한 권 떨어졌다. 열다섯 살 때도 그 돌부리에 걸렸는데.',
       'Due today','A book bounced out of my basket on the way to the library. I’d hit the very same bump at fifteen.'],
      ['강둑','반납할 책을 싣고 나섰다가 강바람에 그만 핸들을 꺾었다. 열다섯 살 때처럼 해가 다 지도록 강가에 앉아 있었다.',
       'By the river','I meant to return those books, but I felt the river breeze and turned. Just like at fifteen I stayed till the sun went down.']
    ]
  };
  function keepsake(r,lang){
    const row=keepsakes[r.school][r.choice], n=lang==='en'?2:0;
    return {src:['yearbook',2,{camera:0,paper:1,bike:2}[r.school]],title:row[n],text:row[n+1]};
  }
  const oldThings={
    relay:[
      ['마지막 코너','동창들이랑 운동장을 한 바퀴 돌았다. 마지막 코너에서 누가 내 손에 바통을 쥐여 줬다. 이번엔 다 같이 걸었다.',
       'The last bend','We walked a lap of our old school track. At the last bend someone put the baton in my hand. We crossed the line together.'],
      ['1초','체육복을 개다가 주머니에서 초시계를 찾았다. 누르자 초침이 한 칸 가고 멈췄다. 참 오래 걸린 1초였다.',
       'One second','I found the stopwatch in my old tracksuit and pressed the button. The hand moved one tick and stopped. That second took years.']
    ],
    play:[
      ['왕관','모교 연극부에 갔다. 왕관을 써 봐도 되겠느냐고 물었더니 어린 왕이 대답했다. “허락하노라.”',
       'The crown','I asked the school drama club if I could try on the crown. The young king looked me over. “Permission granted.”'],
      ['무대 뒤','학교 무대 뒤에 내가 그린 달이 아직 있었다. 노란 물감을 덧칠한 자국이 몇 겹이나 됐다.',
       'Backstage','My moon was still backstage at school. So many new coats of yellow over the first one I painted.']
    ],
    bakery:[
      ['불 켜진 창','밤늦게 공부하던 공책 귀퉁이에 엄마가 그린 빵 하나와 짧은 메모가 남아 있다. ‘찬장에 네 거.’',
       'Study break','There in the margin of my old exam notes, a little bun in Mom’s hand. “Yours is in the cupboard.”'],
      ['첫 판','열일곱 살 때 쓰던 제빵 공책 맨 끝에 동생 글씨가 있다. ‘우유는 내가 살게.’ 오늘도 동생이 우유를 사 왔다.',
       'The recipe','“I’ll bring the milk.” My little sister had written it in my baking notebook when I was seventeen. Today she did, just like old times.']
    ]
  };
  function reunion(r,lang){
    const row=oldThings[r.club][r.choice], n=lang==='en'?2:0;
    return {src:['festival',2,{relay:0,play:1,bakery:2}[r.club]],title:row[n],text:row[n+1]};
  }
  globalThis.Growing={pending,remember,picture,list,labels,keepsake,reunion};
})();
