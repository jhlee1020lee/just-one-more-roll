(() => {
  'use strict';
  // These pictures have no dice attached. They never change the event deck.
  const names=[
    ['지우','Jiu'],['은서','Eunseo'],['나리','Nari'],['다은','Daeun'],
    ['소연','Soyeon'],['해솔','Haesol'],['하나','Hana'],['수민','Sumin'],
    ['유진','Yujin'],['보람','Boram'],['서진','Seojin'],['선우','Seonu']
  ];
  const items=[
    ['빨간 크레용','Red crayon'],['초록 털실','Green yarn'],['나무 숟가락','Wooden spoon']
  ];
  const born=[
    ['“얘 좀 봐. 이름 불러 주니까 눈을 꼭 감네.”','“Look at that. I said her name and she shut her eyes tight.”'],
    ['“한참을 울더니 안아 주니까 금방 잠드네.”','“All that crying, and now you’re asleep in my arms.”'],
    ['“좀 전에 웃었지? 여보, 카메라 좀 줘 봐.”','“Did you see that little smile? Quick, give me the camera.”']
  ];
  const hundred=[
    ['사진을 찍으려고 엄마가 내 손바닥에 검지를 댔다.','Mom put a finger in my palm for the photo.'],
    ['백설기를 앞에 두고 온 식구가 나를 웃기려고 애를 썼단다.','The rice cakes went cold while everyone tried to make me smile.']
  ];
  const nine=[
    ['엄마가 검지를 내밀고 조금씩 뒤로 물러나셨다. 그 손가락을 잡겠다고 방 끝까지 기어갔다.','Mom kept drawing her hand back. I crawled all the way across the room to catch it.'],
    ['이불을 내리면 엄마가 웃었다. 또 내리면 또 웃었다.','Each time I pulled down the blanket, there was Mom. A hundred times out of a hundred.']
  ];
  const two=[
    ['까치발로 냉장고에 빨간 줄을 그었다. 엄마는 그 줄만 빼놓고 문을 닦았다.','Up on tiptoe I drew a red line on the fridge. Mom wiped the door clean all around it.'],
    ['굴러가는 털실 뭉치를 따라가다가, 잡고 있던 엄마 손을 놓았다.','I let go of Mom’s hand to chase my ball of yarn across the room.'],
    ['혼자서 밥을 한 술 떴다. 입에도 한 술, 무릎에도 한 술.','I fed myself. One spoonful for my mouth, one for my lap.']
  ];
  const grabbed=[
    ['빨간 크레용을 번쩍 드니 박수가 쏟아졌다. 입에 넣자 뚝 그쳤다.','Everyone clapped. Then I tried to eat the crayon.'],
    ['공인 줄 알고 던졌다. 식탁 밑까지 초록 실이 풀렸다.','I threw it like a ball. The yarn rolled all the way under the table.'],
    ['나무 숟가락을 입에 물자 할머니가 웃으셨다. “얘 밥부터 먹여라.”','I put the wooden spoon in my mouth. Grandma laughed. “Somebody feed this child!”']
  ];
  const three=[
    ['“해님 그렸어?”\n“아니, 엄마 그렸어.”','“Is that big red circle the sun?”\n“No. It’s you, Mom.”'],
    ['식탁 다리에 털실을 감아 부엌 가는 길을 막았다.\n“엄마도 사탕 하나 내야 돼.”','I wound yarn around the table legs to block the kitchen.\n“One piece of candy, Mom. You too.”'],
    ['“한 곡만 더 쳐도 돼?”\n엄마가 냄비 밑에 수건을 한 장 더 깔았다.','“Can I play one more?”\nMom slid another towel under the pots.']
  ];
  // The opening belongs to this life. Old saves keep their original prints.
  const beginnings={
    rain:{
      sheet:'rainbell',
      birth:['“비가 그치면 어쩌지? 얘는 빗소리가 나야 자는데.”',
        '“What if the rain stops? It’s the only thing that puts her to sleep.”'],
      hundred:[
        ['창가에서','By the window','백일에도 비가 왔다. 엄마가 손가락으로 유리창을 톡톡 두드렸다.',
          'Rain again on my hundredth day. Mom tapped a finger on the window.'],
        ['작은 주먹','A tiny fist','내가 엄마 검지를 꽉 쥐자 유리창을 두드리는 소리가 그쳤다. 빗소리만 똑똑똑.',
          'I caught Mom’s finger and the tapping stopped. The rain carried on.'],
        ['한 번 더','Again','엄마가 창을 두드릴 때마다 내가 웃었다. 그날 엄마는 저녁 먹을 때까지 손가락이 얼얼했단다.',
          'I laughed each time Mom tapped the glass. By supper her finger was sore.']
      ],
      nine:[
        ['빗방울 경주','Racing drops','엄마랑 빗방울을 하나씩 골랐다. 내 빗방울이 먼저 창틀에 닿았다.',
          'Mom picked a raindrop. I picked another. Mine made it to the sill first.'],
        ['노란 수건','The yellow towel','수건을 뒤집어쓰고 기다렸다. 엄마가 온 집을 다 뒤지고서야 나를 찾는 척해 줬다.',
          'I hid under a towel. Mom looked all over the house before she thought to look there.']
      ],
      held:[
        ['크레용을 잡자마자 창문에 손을 뻗었다. 맨 앞에 달리는 빗방울에 동그라미를 쳐 주려고.',
          'I took the red crayon straight to the window. The fastest raindrop deserved a circle.'],
        ['내가 털실 끝을 잡았다. 실뭉치가 돌상에서 떨어지려 하자 온 식구가 손을 뻗었다.',
          'I caught the end of the green yarn. My whole family dived to catch the ball.'],
        ['숟가락으로 돌상을 톡톡 쳤다. 엄마가 유리창을 두드려 대답했다.',
          'I tapped the birthday table with my spoon. Mom tapped back on the window.']
      ],
      two:[
        ['빨간 줄','The red line','냉장고 문에 비친 나한테 빨간 줄을 하나 그어 줬다. 키가 딱 거기까지였다.',
          'I drew a red line across my reflection on the fridge. That was how tall I was.'],
        ['한 걸음 더','One more step','엄마한테 두 걸음. 털실이 굴러가 버려서 한 걸음 더.',
          'Two steps toward Mom. The yarn rolled away. One more step.'],
        ['토끼 밥','Feeding the rabbit','한 술 떠서 토끼부터 먹였다. 코에 밥알이 다닥다닥 붙었다.',
          'I gave my rabbit the first spoonful. It got three grains of rice up its nose.']
      ],
      three:[
        ['창밖엔 비','My red sun','“비 와서 해 그렸어?”\n“엄마야. 엄마 머리가 이렇게 뻗쳤잖아.”',
          '“Did you draw a sun because it’s raining?”\n“No, Mom, it’s you. Your hair sticks out like that.”'],
        ['통행료','The toll gate','부엌에 털실 한 줄을 쳤다. 사탕을 내고 지나간 엄마가 또 돌아왔다. “어머, 물 마시는 걸 잊었네.”',
          'I ran yarn across the kitchen. Mom paid a candy to get past. A minute later she was back. “Forgot my water!”'],
        ['빗소리 장단','Playing with the rain','냄비를 두 번 치고 기다렸다. 빗방울이 세 번 대답했다. 다시 내 차례.',
          'I tapped the pot twice. The rain answered with three taps. My turn again.']
      ],
      last:[
        ['도화지엔 빨간 해가 떴다. 뒷면에 엄마가 써 두셨다.\n‘세 살. 내 머리가 저렇게 뻗쳤던 날.’',
          'A red sun on a sheet of paper. On the back, in Mom’s hand, “Age three. My hair really did stick out that day.”'],
        ['털실 문을 지나며 엄마가 사탕을 열 번이나 냈다. 그날따라 잊고 온 게 참 많으셨다.',
          'Ten times Mom paid the toll at my yarn gate. So many things she kept forgetting that day.'],
        ['빗소리에 나무 숟가락을 집어 들었다. 냄비에 두 번.\n창문에 세 번. 다시 내 차례다.',
          'I picked up my wooden spoon. Two taps on the pot.\nThree on the window. I still knew when to come in.']
      ],
      after:[
        ['엄마의 글씨. ‘내 머리가 저렇게 뻗쳤던 날.’','Mom wrote, “My hair really did stick out that day.”'],
        ['엄마가 낸 통행료는 그날만 사탕 열 알이었다.','Mom paid ten candies in tolls that day alone.'],
        ['냄비에 두 번. 창문에 세 번. 다시 내 차례.','Two taps on the pot, three on the window. My turn again.']
      ]
    },
    timer:{
      sheet:'flash',
      birth:['“아이고, 아빠랑 입 벌리고 자는 것까지 똑같네.”',
        '“Look at the two of you. Even in your sleep you take after Dad.”'],
      hundred:[
        ['깜빡이는 불','The red light','사진기에서 빨간 불이 깜빡였다. 엄마가 손가락을 내밀었다. “아빠 어디서 오나 볼까?”',
          'A red light blinked on the camera. Mom held out a finger. “Here comes Dad.”'],
        ['뒤에 아빠','There he is','엄마 손가락을 잡고 기다렸다. 사진 한구석에 뛰어오는 아빠가 조그맣게 찍혔다.',
          'I held tight to Mom’s finger. Dad is a tiny blur in the corner, running to get into the picture.'],
        ['셋이서','All three of us','내가 웃자 아빠도 웃었다. 엄마는 우리가 입을 똑같이 벌린 게 웃겼단다.',
          'I laughed. Dad laughed. Mom laughed at our two identical open mouths.']
      ],
      nine:[
        ['아빠보다 먼저','Beat Dad','빨간 불이 깜빡이면 나도 기어갔다. 아빠가 내게 오기 전에 사진기까지.',
          'When the light blinked I was off. Could I crawl to the camera before Dad got to me?'],
        ['까꿍','Peekaboo','사진기 뒤로 아빠가 사라졌다. 이쪽으로 나올까, 저쪽으로 나올까.',
          'Dad disappeared behind the camera. Which side would he pop out of this time?']
      ],
      held:[
        ['크레용을 쥐고 아빠한테 내밀었다. 내 손에도 사진기처럼 빨간 불이 켜졌다.',
          'I held the red crayon up to Dad. Now I had a little red light of my own.'],
        ['털실 뭉치에 뺨을 댔다. 사진을 다 찍은 아빠도 한쪽을 빌려 달랬다.',
          'I rested my cheek on the ball of yarn. Dad put the camera down. “Room for me?”'],
        ['숟가락을 마이크처럼 내밀었다. 아빠가 목을 가다듬었다. “네, 아빠입니다.”',
          'I offered Dad the spoon like a microphone. He cleared his throat. “Yes, this is her father speaking.”']
      ],
      two:[
        ['냉장고 앞에서','By the fridge','까치발로 냉장고에 줄을 그었다. 아빠가 찍은 사진엔 들린 뒤꿈치까지 다 나왔다.',
          'I marked my height on the fridge. Dad’s photo caught me on tiptoe.'],
        ['첫걸음','First steps','아빠가 실뭉치를 굴려 준 덕에 첫걸음을 뗐다. 두 손을 다 쓰는 바람에 그날 사진은 엄마가 찍었다.',
          'Dad rolled me the yarn and I took my first steps. His hands were full, so Mom took the picture.'],
        ['한 술 더','Open wide','숟가락을 내밀었다. 저번엔 아빠가 대답했는데 이번엔 입을 크게 벌렸다.',
          'I held the spoon out to Dad. Last time he’d given a speech. This time he opened wide.']
      ],
      three:[
        ['누구게','Guess who','아빠는 해라고 했다가 사자라고 했다가 끝내 못 맞혔다. “아빠, 엄마 얼굴도 몰라?”',
          'Dad guessed the sun, then a lion. Finally he gave up. “You don’t recognize Mom?”'],
        ['아빠의 통행료','Dad’s fare','부엌 문에 초록 털실을 쳤다. 엄마는 지날 때마다 사탕 한 알씩. 아빠는 한꺼번에 냈다.',
          'I strung green yarn across the kitchen. Mom paid one candy per trip. Dad bought a whole week.'],
        ['둘이서 한 곡','Our duet','내가 냄비를 두드리자 아빠가 뚜껑을 집어 들었다. “난 언제 들어가?”',
          'I started drumming on the pot. Dad picked up the lid. “When do I come in?”']
      ],
      last:[
        ['“사자?” 하던 아빠 목소리가 들리는 것 같다.\n그림 뒤에 엄마가 답을 적어 뒀다. ‘세 살 때 그린 엄마.’',
          '“A lion?” I can almost hear Dad. On the back Mom wrote the answer. “She drew me when she was three.”'],
        ['사진 속 부엌에 초록 털실이 걸렸다. 엄마가 낸 사탕 열 알. 아빠가 한꺼번에 낸 건 몇 알이더라.',
          'Green yarn across the kitchen in the photo. Ten candies from Mom. How many did Dad pay up front?'],
        ['낡은 숟가락으로 냄비를 두드렸다. 어느 대목에서 아빠가 뚜껑을 칠지 아직도 기억이 났다.',
          'I beat out the tune on a pot with my old spoon. I still knew exactly where Dad would come in.']
      ],
      after:[
        ['아빠가 못 맞힌 정답을 엄마가 써 주셨다.','Mom wrote down the answer Dad couldn’t guess.'],
        ['엄마는 한 알씩, 아빠는 한꺼번에 냈던 사탕.','Mom paid a candy each time. Dad paid all at once.'],
        ['아빠가 뚜껑을 칠 차례까지 기억이 났다.','I still knew just when Dad would come in.']
      ]
    }
  };
  function firstSheet(s){
    return openingPage(s,'sheet')||'bud';
  }
  function openingPage(s,key){
    const opening=s.origin?.growth?.opening;
    const family=opening==='rain'||opening==='timer'?beginnings[opening]:null;
    return key?family?.[key]:family;
  }
  function earlyAlbum(o,theme,k) {
    const j=o.item,step=pages.indexOf(o.page),pick=o.growth.picks[0]||0;
    const cards=[];
    const add=(age,src,title,txt)=>cards.push({kind:'child',age,src,title,text:txt});
    const row=(age,src,words)=>add(age,src,words[k],words[k+2]);
    const book=theme.sheet;
    add(0,[book,0,0],k?'The day I was born':'태어난 날',theme.birth[k]);
    // The scene shown before choosing is different from either kept photo.
    if(step>=1)row(100/365,step===1?[book,0,1]:pick?[book,1,0]:[book,0,2],theme.hundred[step===1?0:pick+1]);
    if(step>=2)row(9/12,[book,1,pick+1],theme.nine[pick]);
    if(j>=0&&j<3){
      add(1,[book,2,j],k?'My first birthday':'돌잡이',theme.held[j][k]);
      if(step>=5)row(2,[book==='flash'?'frontdoor':'smallhands',0,j],theme.two[j]);
      if(step>=6)row(3,['smallhands',book==='flash'?2:1,j],theme.three[j]);
    }
    return cards;
  }
  const pages=['birth','hundred','nine','first','held','two','three','play','epilogue','farewell','end'];
  const job=[
    ['이력서에 붙일 사진을 고르다가 냉장고에 붙은 엄마 그림을 봤다.','Mom still has one of my drawings on the fridge.'],
    ['아르바이트비로 사탕 한 봉지를 사 갔다. 부엌 문 앞에서 엄마가 손을 내미셨다. “통행료.”','I bought Mom candy with my part-time pay. At the kitchen door she held out a hand. “Toll, please.”'],
    ['국숫집 일을 마치고 냄비를 닦다가 어릴 때처럼 한번 두드려 봤다.','My first paid gig with pots was washing them at a diner.']
  ];
  const last=[
    ['접힌 종이를 펴니 빨간 동그라미가 하나 그려져 있었다. 뒷면엔 엄마 글씨였다.\n‘세 살. 엄마 얼굴을 처음 그려 준 날.’','A sheet of paper folded in half. One red circle. Mom’s handwriting on the back.\n“Age three. The first time she drew me.”'],
    ['세 살 때는 털실 한 줄만 쳐 놓으면 부엌이 내 땅이었다.\n엄마는 그날 통행료를 열 번이나 내 줬다.','At three I could claim the whole kitchen with a single strand of green yarn.\nMom went through my toll gate ten times that day.'],
    ['닳아서 납작해진 나무 숟가락으로 냄비를 톡 쳐 봤다.\n세 살 때 우리 부엌에서 나던 소리다.','The handle’s worn smooth. I tapped a pot with the spoon.\nStill the same sound.']
  ];
  const lines=[
    {
      5:['내가 맡은 역은 왕이다. 왕관에 별을 그리느라 빨간 크레용을 하나 다 썼다.','I added stars to my crown. I’m on my second red crayon.'],
      9:['빨간 크레용으로 봉투에 내 이름을 썼다. 보내는 사람도 나, 받는 사람도 나.','In red crayon, I addressed the envelope to myself.'],
      14:['붕어빵집에 빨간 지갑을 찾는다는 쪽지가 붙었다. 수레 밑에 빨간 게 보인다.','There’s something by the pastry cart, red as my old crayon.'],
      19:['합격하면 달력에 동그라미를 치려고 빨간 크레용을 꺼내 뒀다.','I got my red crayon ready to circle the date if I got in.'],
      27:['책방 문에 붙일 영업시간을 빨간 크레용으로 썼다.','I wrote the shop hours in red crayon.'],
      42:['악보에 빨갛게 동그라미를 쳤다. 여기선 꼭 숨을 쉬어야 한다.','I circled the places to breathe in red.'],
      68:['전시장 한쪽에 아이들 쓰라고 크레용을 뒀다. 빨간 건 두 자루.','I left crayons out for the kids. Two reds, just in case.']
    },{
      7:['치맛단에서 풀린 실을 만지작거리며 대사를 한 번 더 외웠다.','I twisted a loose thread on my skirt and went over my lines again.'],
      12:['운동화 끈을 두 번 묶었다. 매듭이라면 자신 있다.','I double-knotted both shoes. Knots are my specialty.'],
      18:['“언니, 앞치마 좀 살살 묶어. 저번에 가위로 잘랐잖아.”','“Easy on the knot. Last time I had to cut my apron off.”'],
      21:['막차가 보였다. 장갑 한 짝을 어제 저 버스에 두고 내려서, 맨손은 목도리에 꼭 싸맸다.','The last bus. I’d left one glove on it yesterday, so I wrapped my bare hand in my scarf.'],
      39:['상자를 묶을 끈을 찾다 서랍에서 초록 털실을 꺼냈다.','I found green yarn in the drawer while tying up the boxes.'],
      49:['담장 위에 고양이가 앉았다. 초록 털실 끝이 바람에 살랑거린다.','The cat on the wall watches the loose end of my green yarn.'],
      66:['빨랫줄부터 다시 맸다. 이제 비가 와도 지붕은 멀쩡하겠지.','The roof was fixed, but I still reached for a basin when I heard rain.']
    },{
      7:['대사를 외우는데 자꾸 발로 박자를 맞추게 된다.','I rehearse my lines, tapping the rhythm with my foot.'],
      10:['불이 꺼졌다. “엄마, 아이스크림 녹기 전에 먹어도 돼?”','The lights went out. “Mom, can we have ice cream before it melts?”'],
      16:['냄비 뚜껑을 두드릴 때도 이만큼 신이 났었나.','After all those pots, here I am behind a real drum kit.'],
      18:['나무 숟가락은 내가 들고 동생이 반죽 그릇을 꽉 잡았다.','I took the wooden spoon. My sister held the mixing bowl steady.'],
      22:['긴장하면 손이 먼저 박자를 탄다. 생방송 시작 직전, 옆에서 내 손을 꼭 잡아 줬다.','I was tapping out a beat on my script. My co-host took my hand.'],
      42:['지휘자 손을 따라 나도 모르게 무릎에 박자를 쳤다.','My hands started keeping time on my knees.'],
      57:['아침마다 벽 너머로 숟가락 긁는 소리가 난다. 그 소리에 나도 누룽지가 먹고 싶어졌다.','Each morning I hear a spoon scrape a pot next door. It makes me hungry for crispy rice.']
    }
  ];
  const langIndex=l=>l==='en'?1:0;
  const clean=value=>String(value||'').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} '’-]/gu,'').trim().replace(/\s+/g,' ').slice(0,12);
  function start(seed,previous) {
    const past=previous?.origin?.growth?.winter;
    const winter=past==null?!!((seed>>>5)&1):!past;
    const avoid=previous?.origin?.walk?.venue||(
      previous?.history?.some(r=>r.kind==='bond'&&(r.slot??r.age)===25)?'vinyl':null);
    // Shuffle the school stories independently. A replay cannot
    // repeat either of the last two chapters from the current trio.
    const prior=previous?.origin?.growth;
    const shuffle=Math.imul(seed^(seed>>>16),0x7feb352d);
    function chapter(key,order,shift){
      const last=prior?.[key]||(prior?order[0]:null);
      const choices=order.filter(v=>v!==last&&v!==prior?.older?.[key]);
      return choices[(shuffle>>>shift)%choices.length];
    }
    const opening=chapter('opening',['morning','rain','timer'],9);
    const summer=chapter('summer',['radio','garden','tabby'],12);
    const teen=chapter('teen',['bike','camera','paper'],19);
    const club=chapter('club',['bakery','relay','play'],6);
    const older=prior&&!prior.older?{opening:prior.opening||'morning',summer:prior.summer||'radio',teen:prior.teen||'bike',club:prior.club||'bakery'}:null;
    // Keep the old projector story in existing albums. If the last life
    // reached the cinema, give the next visit a different program.
    const newsreel=previous?.history?.some(r=>r.age===64&&r.kind!=='bond')
      ?!prior?.newsreel:!!((shuffle>>>25)&1);
    const priorWalk=previous?.origin?.walk;
    const had=id=>previous?.history?.find(r=>r.kind==='bond'&&(r.slot??r.age)===id)?.bond;
    // On a first encounter the yarn leads to a kite, a school camera to
    // a photo club. On the next encounter let this cast do something else,
    // even if the intervening life had neither a niece nor a club.
    const kites=had(33)==='niece'?!globalThis.FamilyScenes.kite(previous):(priorWalk?.kites??'yarn');
    const nextClub=had(44)==='circle'?!priorWalk?.photoClub:priorWalk?.nextClub;
    const walk={avoid,kites,photoClub:nextClub??(teen==='camera')};
    if(nextClub!=null)walk.nextClub=nextClub;
    // Only remember promises the player actually saw through to a final picture.
    const finished=previous?.history?.some(r=>r.kind==='end');
    const seen=(previous?.origin?.walk?.seen||0)|(finished?1<<previous.id:0);
    if(seen)walk.seen=seen;
    if(previous?.origin&&globalThis.Bonds&&
        (prior?.through>=8||previous.history?.some(r=>r.kind==='bond'))){
      walk.lastCast=globalThis.Bonds.cast(previous);
      if(previous.origin.walk?.lastCast)walk.olderCast=[...previous.origin.walk.lastCast];
    }
    const suggested=(seed>>>0)%names.length;
    const repeatName=previous?.origin&&names[suggested].some(word=>
      ['ko','en'].some(code=>name(previous,code).toLowerCase()===word.toLowerCase()));
    const suggestion=repeatName?(suggested+1+(shuffle>>>17)%(names.length-1))%names.length:suggested;
    return {page:'birth',name:'',suggestion,item:-1,walk,growth:{through:3,picks:{},years:[],winter,summer,teen,club,opening,older,newsreel}};
  }
  function name(s,lang) {
    const index=s.origin?.suggestion;
    const entry=Number.isInteger(index)&&names[index]||names[(s.seed>>>0)%names.length];
    return clean(s.origin?.name)||entry[langIndex(lang)];
  }
  function callName(value) {
    const n=value.charCodeAt(value.length-1)-44032;
    return value+(n<0||n>11171?'':n%28?'아':'야');
  }
  function list(s,lang) {
    const o=s.origin;
    if(!o)return [];
    const k=langIndex(lang), j=o.item;
    const series=openingPage(s);
    if(series)return earlyAlbum(o,series,k);
    const data=[{age:0,src:['first',0,(s.seed>>>3)%2],title:k?'The day I was born':'태어난 날',text:born[(s.seed>>>4)%born.length][k]}];
    const step=pages.indexOf(o.page);
    const decided=step>=2&&o.growth?.picks?.[0]!=null;
    const first=o.walk?(decided?o.growth.picks[0]:0):(s.seed>>>7)&1;
    if(o.growth&&step>=1){
      const print=decided?[
        ['엄마가 손가락을 빼려 할 때마다 더 꼭 쥐었단다. 사진을 다 찍고도 한참을.','Every time Mom tried to slip her finger away I held on tighter. Long after the photo was taken.'],
        ['온 식구가 나를 웃기려고 애를 썼단다. 정작 웃음이 터진 건 엄마가 재채기를 했을 때였다.','Everyone tried to make me laugh. Then Mom sneezed. That did it.']
      ][first]:['엄마가 백일사진을 찍자며 내 코앞에 손가락을 내밀었다.','For my hundred-day photo Mom held out a finger just in front of my nose.'];
      data.push({age:100/365,src:['bud',0,first],title:first?(k?'My smile':o.walk?'엄마의 재채기':'백설기'):(k?'Little hands':'작은 손'),
        text:o.walk?print[k]:hundred[first][k]});
    }
    if(o.growth&&step>=2){
      const wave=o.growth.picks[0]||0;
      data.push({age:9/12,src:wave?['bud',1,0]:['bud',0,2],title:wave?(k?'Peekaboo':'까꿍'):(k?'Across the room':'방 끝까지'),text:nine[wave][k]});
    }
    if(j>=0 && j<3) {
      data.push({age:1,src:['first',1,j],title:k?'My first birthday':'돌잡이',text:grabbed[j][k]});
      if(o.growth&&step>=5)data.push({age:2,src:j===2?['bud',2,0]:['bud',1,j+1],
        title:(k?['How tall?','First steps','All by myself']:['까치발','첫걸음','혼자서 한 술'])[j],text:two[j][k]});
      if(o.page!=='held'&&o.page!=='two')data.push({age:3,src:['first',2,j],title:(k?['My first portrait','A toll road','A kitchen concert']:['엄마 얼굴','우리 집 통행료','부엌 음악회'])[j],text:three[j][k]});
    }
    return data.map(o=>({...o,kind:'child'}));
  }
  function recall(s,lang) {
    const item=s.origin?.item;
    if(s.kind==='bond'||item==null||item<0||Story.prior(s,s.age,s.kind))return '';
    const recent=s.history.at(-1);
    if(recent && recent.kind!=='bond' && s.age-recent.age<8 && lines[item]?.[recent.age])return '';
    return lines[item]?.[s.age]?.[langIndex(lang)]||'';
  }
  function prompt(s,lang) {
    const lead=recall(s,lang)||Story.lead(s,lang);
    if(!s.origin||s.kind!=='end')return lead;
    const n=name(s,lang),english=lang==='en';
    if(s.id===0)return english?`“Over here, ${n}! I beat you here for once.”`:`“${callName(n)}, 여기야! 오늘은 내가 먼저 왔다.”`;
    if(s.id===2)return english?`“On three, ${n}. Just like last time. One, two…”`:`“${n} 씨, 그때처럼 셋에 눌러요. 하나, 둘…”`;
    if(s.id===3)return english?`“To ${n}, age 78.” I can finally open it.`:`‘일흔여덟 살이 된 ${n}에게.’ 드디어 봉투를 뜯어도 된다.`;
    return lead;
  }
  const line=(s,lang,array)=>array[s.origin?.item]?.[langIndex(lang)]||'';
  globalThis.Childhood={start,name,clean,callName,items,list,recall,prompt,firstSheet,
    career:(s,l)=>line(s,l,job),closing:(s,l)=>line(s,l,openingPage(s,'last')||last),
    lastNote:(s,l)=>line(s,l,openingPage(s,'after')||[])};
})();
