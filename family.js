(() => {
  'use strict';

  const status=s=>globalThis.Bonds.found(s,33);
  const young=s=>globalThis.Bonds.when(s,41)-globalThis.Bonds.when(s,33)<10;
  const niece=s=>!!s.origin?.growth?.teen&&status(s)==='niece';
  const kite=s=>niece(s)&&(s.origin.walk?.kites==='yarn'?s.origin.item===1:s.origin.walk?.kites===true);
  const puppet=s=>niece(s)&&!kite(s);
  const split=(s,key)=>!!s.origin?.growth?.teen&&(key==='apart'||key==='divorce')&&
    globalThis.Bonds.birthFamily(status(s));

  // A separation changes both parents' albums. The child's age is taken
  // from the two kept scenes, even if this photo is opened decades later.
  const weekends={
    baby:[
      ['“아빠 집에 갈 때 이 책도 가져갈래.” {D}가 빨간 가방에 잠자리 동화책을 넣었다.',
       '“I want this at Dad’s too.” {D} packed her bedtime book in the red backpack.'],
      ['{D}가 두 집 열쇠를 한 고리에 끼웠다. “이래야 안 잃어버리지.”',
       '{D} put both house keys on the same ring. “There. Now I won’t lose them.”'],
      ['{D}가 아빠 집에 가는 금요일이면 현관에 빨간 가방이 나와 있다.',
       'On Fridays when {D} goes to Dad’s, the red backpack waits by the door.']
    ],
    adopt:[
      ['“곰돌이 집은 어딘데?” {D}가 묻기에 두 집 다 곰돌이 집이라고 했다.',
       '“Where will Bear live?” asked {D}. I told her he had two homes too.'],
      ['아빠 집에 갈 짐을 싸면서 {D}는 어릴 때 안고 온 곰 인형부터 챙겼다.',
       'Packing for Dad’s, {D} reached first for the bear she brought home as a little girl.'],
      ['{D}와 함께 두 집을 오가는 곰 인형은 늘 가방 밖으로 고개를 내밀고 있다.',
       'The bear travels between homes with {D}, his head always poking out of her bag.']
    ],
    twins:[
      ['“우린 같이 가는 거지?” 쌍둥이는 내 대답을 듣고서야 잡은 손을 놓았다.',
       '“We get to stay together?” Only when I said yes did the twins let go of each other’s hands.'],
      ['쌍둥이가 아빠 집까지 가는 지름길을 찾았다. “엄마도 알려 줄까?”',
       'The twins found a shortcut to Dad’s place. “Want us to show you too, Mom?”'],
      ['아빠 집에 가는 날이면 빨간 가방과 파란 가방이 현관에 나란히 놓였다.',
       'On the days the twins went to Dad’s, a red bag and a blue one stood by the door.']
    ]
  };
  const still=(s,take)=>take%2===1?2:young(s)?0:1;
  function note(s,key,take,lang){
    if(!split(s,key))return '';
    return globalThis.Bonds.say(s,weekends[status(s)][still(s,take)],lang);
  }
  // The original print is number zero. Later views of the same outcome
  // use the same variation index as the words, including on a saved album.
  const roomPhotos={
    baby:['nest',0],adopt:['nest',1],twins:['nest',2],
    sky:['windowseat',0],niece:['windowseat',1]
  };
  function picture(s,key,take){
    if(take&&roomPhotos[key])return [...roomPhotos[key],take-1];
    if(split(s,key))return ['twohomes',{baby:0,adopt:1,twins:2}[status(s)],still(s,take)];
    if(kite(s))return {door:['kites',take%2?2:0,1],listen:['kites',take%2?2:0,2],stage:['kites',1,0]}[key];
    if(puppet(s))return {door:['puppet',0,1],listen:['puppet',0,2],stage:['puppet',1,0]}[key];
  }

  // The niece kept the rabbit her aunt used to make her laugh. The same
  // die still decides who sees the show and how they remember it.
  const play={
    door:[
      ['먼저 내려간 막','The curtain came down'],
      ['첫 대사를 듣고 웃었다. “이모, 여기는 슬픈 데야.” 토끼가 막 뒤로 사라졌다.',
       'I laughed at the first line. “Auntie, that’s the sad part.” The rabbit vanished behind the curtain.'],
      ['신이 나서 사촌 언니에게 전화부터 했다. “내가 엄마한테 보여 주려고 그랬는데.” {D}가 토끼를 벗어 놓았다.',
       'I called my cousin to tell her. “But it was supposed to be a surprise for Mom.” {D} took off the puppet.'],
      ['“토끼는 그런 목소리가 아니었는데.” 말을 뱉고서야 {D}가 얼마나 연습했을까 싶었다.',
       '“That’s not how the rabbit used to sound.” Only then did I think of all the work {D} had put in.'],
      ['자꾸 대사를 고쳐 주다 보니 어느새 나 혼자 떠들고 있었다. 토끼만 식탁에 남았다.',
       'I kept correcting the lines until I was doing all the talking. Only the rabbit was left at the table.']
    ],
    listen:[
      ['소파 뒤 무대','Behind the sofa'],
      ['“딱 한 사람만 볼 수 있어.” {D}가 소파 뒤에 숨었다. 토끼가 고개를 내밀고 내 표를 받았다.',
       '“Just one ticket tonight.” {D} hid behind the sofa. The rabbit popped up to take my ticket.'],
      ['소파 뒤에서 토끼가 내 목소리로 잔소리를 했다. 양말 좀 뒤집어 벗지 말라고. 내가 저랬나?',
       'Behind the sofa the rabbit sounded just like me. “Stop leaving your socks inside out!” Do I really say that?'],
      ['토끼 귀가 두 번 까딱하면 비가 오는 거란다. 무릎을 손바닥으로 톡톡 쳐서 빗소리를 냈다.',
       'Two twitches of the rabbit’s ears meant rain. I tapped my knees to make the sound.'],
      ['“끝이야?” “응.” “그럼 난 언제 박수 쳐?” 토끼가 다시 올라와 허리를 깊이 숙였다.',
       '“Is that it?” “Yes.” “When do I clap, then?” Back up came the rabbit to take a very deep bow.']
    ],
    stage:[
      ['생일날의 손님','A birthday guest'],
      ['사촌 언니 생일에 {D}가 의자 두 개 사이에 막을 쳤다. 토끼가 “엄마” 하고 부르자 언니가 “응” 했다.',
       'For my cousin’s birthday {D} hung a curtain between two chairs. “Mom?” said the rabbit. My cousin answered, “Yes?”'],
      ['케이크에 불을 붙이자 {D}가 토끼 목소리로 생일 축하 노래를 불렀다. 사촌 언니가 촛불을 끄다 말고 웃었다.',
       'I lit the candle. {D} sang a birthday song in the rabbit’s voice. My cousin couldn’t stop laughing long enough to blow it out.'],
      ['엄마 생일에 올릴 연극이었단다. {D}가 토끼를 맡고 나는 막 뒤에서 냄비 뚜껑으로 천둥을 쳤다.',
       'A play for her mom’s birthday. {D} played the rabbit. Behind the curtain I made thunder with a pot lid.'],
      ['사촌 언니 생일이었다. “엄마 소원은 뭐야?” 토끼가 물었다. “내년에 또 해 줘.”',
       'On my cousin’s birthday the rabbit asked, “What’s your wish, Mom?” “Do this again next year.”']
    ]
  };
  const returns={door:'mend',listen:'libraryPlay',stage:'candle'};
  const flight={
    door:[
      ['반으로 갈라진 제비','A swallow in two'],
      ['제비가 나뭇가지에 걸렸다. 살살 당겼는데도 종이가 쭉 찢어졌다. {D}는 남은 실을 한참 감았다.',
       'Our swallow caught in a branch. One little tug tore the paper. {D} sat winding the last of the string for a long time.'],
      ['가시덤불에서 연을 건졌다. “이모가 이쪽 날개 가져.” {D}와 제비를 반씩 나눠 가졌다.',
       'We fished the kite out of the brambles. “You take this wing, Auntie.” We each carried home half a swallow.'],
      ['{D}와 동시에 줄을 당겼다. 찌익. 종이 찢어지는 소리가 이렇게 클 줄은 몰랐다.',
       '{D} and I pulled at the same time. Rip! I had no idea a sheet of paper could make that much noise.'],
      ['연을 겨우 꺼내 보니 제비가 두 동강이 났다. {D}가 반쪽을 받아 들고 웃었다. “얘도 집엔 가야지.”',
       'We got the kite free in two pieces. {D} held up her half and smiled. “We should still take her home.”']
    ],
    listen:[
      ['무릎 높이','Knee high'],
      ['{D}가 뛰면 제비가 무릎까지 떴다. 멈추면 풀밭에 앉았다. 내가 뛰어도 딱 거기까지였다.',
       'When {D} ran, the swallow rose to her knees. When she stopped, it sat on the grass. My knees were as high as I got it, too.'],
      ['“오늘은 여기까지.” {D}가 풀밭에 누웠다. 옆에 누우니 구름도 우리처럼 꼼짝을 안 했다.',
       '“That’s it for today.” {D} lay down beside the kite. I joined her. Even the clouds were lying still.'],
      ['끝까지 달렸는데 연은 내 무릎 옆에 붙어 왔다. {D}가 숨을 몰아쉬었다. “얘는 걷는 게 좋대.”',
       'We ran the whole field with the kite at my knees. “She prefers walking,” panted {D}.'],
      ['해 질 때까지 바람 한 점 없었다. {D}와 나란히 누워 연 꼬리에 앉은 잠자리를 봤다.',
       'Not a breath of wind all afternoon. {D} and I lay on the grass and watched a dragonfly settle on the tail.']
    ],
    stage:[
      ['제비가 뜬 날','First flight'],
      ['제비가 강을 건너갈 기세로 솟구쳤다. “이모, 더 풀어도 돼?” {D}는 벌써 줄을 다 풀었다.',
       'The swallow shot up as if to cross the river. “Can I let out more line, Auntie?” {D} was already at the last turn.'],
      ['{D}가 고개를 한껏 젖혔다. “점이 됐어!” 파란 하늘 한가운데서 노란 꼬리 두 개가 나풀거렸다.',
       '“Just a dot!” {D} tipped her head all the way back. Two tiny yellow tails flickered in the blue.'],
      ['{D} 손에서 얼레가 빙빙 돌았다. 제비가 다리보다 더 높이 올라간 줄도 모르고 그 손만 보고 있었다.',
       'The spool spun in her hands. I was so busy watching {D} that I missed the swallow rising above the bridge.'],
      ['“이모, 잡아 봐.” {D}가 얼레를 건넸다. 하늘 저 멀리 있는 게 손끝에서 파닥거렸다.',
       '“Feel this, Auntie.” {D} passed me the spool. So far away, and I could feel it flutter in my fingertips.']
    ]
  };
  const windReturns={door:'patch',listen:'runUp',stage:'smallKite'};
  const windEnd={door:'sunset',listen:'spool',stage:'bookmark'};
  const shows={
    patch:['kites',4,['분홍 반창고','A pink patch'],
      ['{D}가 가져온 두 날개를 맞댔다. 분홍 종이를 길게 잘라 붙이니 제비가 커다란 반창고를 붙인 꼴이 됐다.',
       '{D} brought the two wings. We joined them with a strip of pink paper. It looked as if our swallow was wearing a great big bandage.']],
    runUp:['kites',5,['뛰어 봐, 이모','Run, Auntie!'],
      ['{D}가 연을 놓자마자 내가 달렸다. “이모, 이제 그만 뛰어도 돼!” 뒤를 보니 벌써 제비가 떴다.',
       'I ran the moment {D} let go. “You can stop now, Auntie!” Behind me the swallow was already in the air.']],
    smallKite:['kites',6,['손바닥만 한 연','A swallow in the hand'],
      ['강둑에서 날리던 제비를 {D}가 손바닥만 하게 줄였다. 꼬리 두 가닥을 달고 입김으로 날렸다.',
       '{D} made a tiny copy of our swallow. It fit on her palm. We tied two tails on and sent it flying with one puff.']],
    sunset:['windday',6,['분홍빛 저녁','All that pink'],
      ['찢어진 자리에 붙인 분홍 종이가 노을에 섞였다. “이모, 이제 티 하나도 안 난다.” {D}와 나는 해 질 때까지 줄을 안 감았다.',
       'The pink patch melted into the sunset. “You can’t tell now, Auntie.” {D} and I waited until dark to wind our kite in.']],
    spool:['windday',7,['얼레 한 바퀴','One more turn'],
      ['{D}에게 얼레를 건넸다. “이젠 누가 뛰어?” 우리 둘 다 가만히 서 있는데 줄이 한 바퀴 더 풀렸다.',
       'I passed the spool to {D}. “Whose turn to run?” We both stood still. Another turn of string slipped away.']],
    bookmark:['windday',8,['노란 꼬리 둘','A pair of yellow tails'],
      ['사진첩 밖으로 노란 꼬리가 비죽 나왔다. {D}가 만든 꼬마 연이다. 그 애 사진부터 펴 보려고 내가 끼워 뒀다.',
       'Two yellow tails hung out of my album. I’d tucked the little kite {D} made between the pages so I could find her picture first.']],
    twoBooks:['saucers',8,['각자의 이름','An album each'],
      ['쌍둥이에게 사진첩을 한 권씩 나눠 줬다. {D}가 먼저 입을 열었다. “엄마, 같이 찍은 건 우리 둘 다 줘.”',
       'I gave each twin an album. “Mom,” said {D}, “make two prints if we’re both in it.”']],
    mend:['puppet',4,['토끼의 한쪽 귀','A loose ear'],
      ['뜯어진 토끼 귀를 같이 꿰맸다. “그때 이모가 미안했어.” {D}가 귀를 한 번 당겨 봤다. “이제 잘 들린대.”',
       'We sewed the ear back on. “I owe you an apology for that day.” {D} tugged the ear. “She can hear you now.”']],
    libraryPlay:['puppet',5,['도서관 공연','At the library'],
      ['{D}가 도서관에서 인형극을 했다. 관객이 많아져서 나는 무대 뒤로 자리를 옮겼다. 오늘은 막을 올리는 일도 맡았다.',
       '{D} put on a puppet show at the library. So many children came I moved backstage. This time I got to raise the curtain.']],
    candle:['puppet',6,['또 한 번의 생일','Another birthday'],
      ['사촌 언니 생일이면 {D}와 나는 아직도 거실에 막을 친다. 토끼부터 케이크 옆에 앉혀 놓고.',
       'On my cousin’s birthday {D} and I still hang the curtain in the living room. Our rabbit gets a seat by the cake.']],
    stitch:['puppet',7,['남은 천 한 조각','A scrap of cloth'],
      ['“이모, 얘도 이제 짝이 필요하지 않을까?” {D}와 남은 천을 뒤져 노란 줄무늬 토끼를 한 마리 더 만들었다.',
       '“Doesn’t she need a friend by now, Auntie?” We dug through the scraps and made a second rabbit in yellow stripes.']],
    duet:['puppet',8,['두 마리','Two rabbits'],
      ['{D}가 내 손에 줄무늬 토끼를 끼워 줬다. “이모, 틀려도 돼.” 오늘은 우리가 나란히 막 뒤로 들어갔다.',
       '{D} slipped a striped rabbit onto my hand. “It’s all right if you miss a line.” We ducked behind the curtain together.']]
  };
  // A decision between two photos. Each entry pairs a present-day image
  // with a later one. The next appointment still comes from the calendar.
  // When four introductions are present, echo only the school scene
  // that was kept. A discarded photo is never part of this conversation.
  const outings={
    patch:[
      ['제비의 두 날개','Two wings'],
      ['오랜만에 {D}와 연을 펼쳤다. 찢어진 제비가 그날 그대로다. “이모, 이거 어떻게 할까?”',
       '{D} and I spread out the torn kite. The swallow was just as we’d left it. “What do we do with her, Auntie?”'],
      ['색종이로 기운다','Patch it'],['틈으로 들여다본다','Peek through the tear'],
      ['peek','한쪽 눈','One eye'],
      ['찢어진 틈 너머로 {D}의 눈이 보였다. “이모, 눈 감아 봐.” 쪽. 제비 날개 사이로 뽀뽀를 받았다.',
       'One eye peeped through the tear. “Close your eyes, Auntie.” A kiss from {D}, right between the wings.'],
      ['kiteFrame','연 속의 이모','Auntie in a frame'],
      ['“이번엔 이모 차례야.” {D}가 카메라를 들었다. 종이가 다 떨어진 연을 얼굴에 대자 근사한 액자가 됐다.',
       '“Your turn to peek.” {D} lifted her camera. I held the bare kite up to my face. What a lovely frame.']
    ],
    runUp:[
      ['같은 강둑','Back at the river'],
      ['{D}가 연을 들고 강둑에 나왔다. “그때 우리 무릎보다 높이 날려 봤던가?” 저쪽에서 갈대가 조금 흔들린다.',
       '{D} brought our kite to the river. “Did we ever get it past our knees?” A few reeds began to stir.'],
      ['얼레를 쥐고 달린다','Take a running start'],['귤을 까며 기다린다','Peel a tangerine and wait'],
      ['tangerine','딱 하나만 더','One last tangerine'],
      ['귤을 하나만 더 먹고 일어나자고 했다. {D}가 빈 봉지를 탈탈 털었다. 이쯤 되니 바람이 안 부는 게 좋았다.',
       'One last tangerine, we kept saying, until {D} shook out the empty bag. By then I was glad there was no wind.'],
      ['ginkgo','바람이 분다','Here comes the wind'],
      ['{D}와 귤을 먹던 자리에 앉았다. 은행잎이 우수수 쏟아졌다. “꼭 연을 안 가져온 날만 이래.”',
       'We sat where we’d eaten all those tangerines. Ginkgo leaves rained down on us. “Only on days we leave the kite at home,” said {D}.']
    ],
    smallKite:[
      ['남은 색종이','Leftover paper'],
      ['{D}와 연을 만들던 날 얘기를 하다 색종이를 꺼냈다. 한 장밖에 없다. “이모, 이걸로 뭐 만들까?”',
       '{D} and I got talking about the day our kite flew. One sheet of paper left in the drawer. “What can we make with that, Auntie?”'],
      ['작은 연을 만든다','A tiny kite'],['바람개비를 접는다','A paper pinwheel'],
      ['pinwheel','후, 한 번','One puff'],
      ['색종이 귀퉁이를 모아 바람개비를 만들었다. {D}가 입김을 한 번 불었다. “강까지 안 가도 되네.”',
       'We folded the corners in and made a pinwheel. {D} gave it a puff. “Saved us a walk to the river.”'],
      ['basket','먼저 가는 바람','Already spinning'],
      ['{D}가 자전거에 바람개비를 달았다. 페달을 밟기도 전에 핑글핑글. 둘이 쪼그려 앉아 한참을 봤다.',
       '{D} put a pinwheel on her bicycle. Spinning before she’d even touched a pedal! We bent down to watch.']
    ],
    sorry:[
      ['미뤄 둔 말','An overdue apology'],
      [
        ['오래된 코트 주머니에서 빨간 기타 피크가 나왔다. 그날 {D}의 노래를 끝까지 들어 볼걸.',
         'A red guitar pick in an old coat pocket. I wish I’d let {D} finish her song.'],
        ['“그냥 좋다고 한마디만.” {D}의 노래를 들을 때마다 그날 해 주지 못한 말이 생각난다.',
         '“All I wanted was for you to say you liked it.” Every time I hear her song, I think of those words.'],
        ['{D}가 새 노래를 보내 왔다. ‘엄마만 들어.’ 그날 내가 지운 녹음 파일이 생각났다.',
         '{D} sent me a new song. “For your ears only, Mom.” I thought of that recording I’d had to delete.'],
        ['옛날 휴대폰을 켜 봤다. {D} 몰래 첫 노래를 찍었다가 지운 날, 미안하다는 말은 못 했다.',
         'I switched on my old phone. I’d deleted the video I took of {D} without asking. I’d never said sorry.']
      ],
      ['붕어빵을 사러 간다','Go out for pastries'],['문 밑에 쪽지를 넣는다','Slip her a note'],
      ['underdoor','문틈으로','Under the door'],
      ['문 밑으로 사과 편지를 밀어 넣었다. 안에서 기타 소리가 났다. 나도 모르게 따라 불렀다.','I slipped my apology under the door. A guitar answered. Before I knew it I was singing along.'],
      ['letterbox','방문에 달린 우체통','A mailbox on the door'],
      ['{D}가 방문에 우체통을 달았다. 오늘 온 편지는 딱 한 줄이다. ‘그날 문밖에서 같이 부른 거 다 들었어.’','{D} put a mailbox on the door. One line today. “I could hear you singing along in the hall that day.”']
    ],
    demo:[
      ['두 마디','Two bars'],
      ['{D}가 보내온 새 노래가 중간에서 뚝 끊겼다. ‘엄마, 여기 두 마디를 못 채우겠어.’','The new song {D} sent me cut off halfway. “I’m stuck, Mom. Two bars missing here.”'],
      ['한 번 더 듣는다','Listen again'],['같이 써 본다','Write them together'],
      ['hum','빈 두 마디','The missing bars'],
      ['기타 들고 저녁 먹으러 오랬다. 내가 흥얼거리자 {D}가 따라 쳤다. “방금 틀린 데가 좋아.”','“Bring your guitar to dinner.” I hummed and {D} played along. “I like the bit you got wrong.”'],
      ['secondMic','빈 마이크','An extra microphone'],
      ['마이크 하나가 객석을 향해 있었다. 내 두 마디가 오자 {D}가 눈짓했다. 또 틀렸다.','A second mic pointed into the audience. {D} nodded when my two bars came. I got them wrong again.']
    ],
    encore:[
      ['공연 시작 십 분 전','Ten minutes to go'],
      [
        ['{D}가 무대 뒤로 나를 불렀다. “엄마, 오늘은 첫 소절 듣고 박수 쳐 줘.”',
         '{D} called me backstage. “Wait till I’ve sung a line before you clap this time, Mom.”'],
        ['“맨 앞에 와 줄 거지?” {D}가 무대 뒤에서 물었다. 학교 축제 날이랑 목소리가 똑같았다.',
         '“Front row, okay?” {D} sounded exactly as she had at the school festival.'],
        ['분장실에서 {D}의 노래를 흥얼거렸다. “엄마, 이제 딱 한 군데만 틀려.”',
         'I hummed her song in the dressing room. “You only get one bit wrong now, Mom.”'],
        ['무대 뒤에서 {D}가 윙크했다. 두 손으로 하트를 만들어 보였더니 이번엔 따라 한다.',
         'Backstage {D} winked at me. I made a heart with my hands. This time she made one back.']
      ],
      ['맨 앞에 앉는다','Sit in front'],['머리를 묶어 준다','Do her hair'],
      ['pin','별 하나','A little star'],
      ['머리를 묶고 별 모양 핀을 꽂아 줬다. {D}가 거울을 보며 웃었다. “엄마, 이거 아직도 갖고 다녀?”','I tied her hair back and clipped on a gold star. {D} grinned at me in the mirror. “You still carry that around, Mom?”'],
      ['myStar','내 머리에도','My turn'],
      ['내 흰머리를 넘겨 주던 {D}가 귀 위에 뭘 꽂았다. 거울 속에서 별이 반짝였다.','{D} tucked my white hair behind my ear. A little click. In the mirror a star caught the light.']
    ],
    splitNames:[
      ['이름 두 개','Two names'],
      [
        ['사진첩에 이름을 쓸 칸은 하나였다. “쌍둥이라고 꼭 붙어 다녀야 돼?” 둘이 동시에 하던 말이 생각났다.',
         'One space for a name on the album. I could hear them again, in unison. “Do twins have to do everything together?”'],
        ['사진첩에 쌍둥이 이름을 쓰다가 식탁을 한번 쓸었다. 아직도 그날 지우개 가루가 남았을까 봐.',
         'I started writing the twins’ names on the album and brushed the table clean. As if the eraser crumbs were still there.'],
        ['사진첩에 쌍둥이 이름을 나란히 적으려다 멈췄다. 그때 숟가락 두 개가 식탁에 부딪히던 소리.',
         'I nearly wrote both names on the album. Then I heard it again. Two spoons hitting the table at once.'],
        ['쌍둥이 사진첩에 이름을 쓰다 멈췄다. “두 사람 이름을 한 칸에 쓰는 게 싫어.” 축제 신청서를 펴던 날이었다.',
         'I stopped with my pen over the album. “I hate seeing two names in one box.” The day we unfolded that festival form.']
      ],
      ['한 권씩 나눠 준다','Give them one each'],['앞뒤로 나눠 쓴다','Start at both ends'],
      ['bookends','표지가 두 개인 책','Two front covers'],
      ['{D}는 앞에서, {S}는 뒤에서 사진을 붙였다. 한가운데 딱 한 장 들어갈 자리가 남았다.','{D} started at the front, {S} at the back. They pasted in their pictures until there was room for just one in the middle.'],
      ['middlepage','가운데 한 자리','The middle page'],
      ['사진첩 한가운데 들어갈 사진을 찍었다. 이번엔 이름 셋을 한 칸에 썼다. 내 이름은 애들이 써 줬다.','We took the photo for the middle of the album. This time three names fit in one space. The twins wrote mine for me.']
    ],
    train:[
      ['두 도시','Two cities'],
      ['{D}의 첫 순회공연과 {S}의 첫 독주회가 하루 차이다. 기차 시간표를 펼쳤다.','{D} was going on tour. The next day {S} had a solo show. I unfolded a train timetable.'],
      ['역으로 배웅 간다','See her off'],['두 공연 다 간다','Go to both shows'],
      ['twoTickets','기차표 두 장','Two train tickets'],
      ['기차표 두 장을 끊었다. {D}가 있는 바닷가로, {S}가 기다리는 산골로. 잠은 기차에서 자야지.','One train to see {D} by the sea, one up the mountain to hear {S}. I could sleep on the way.'],
      ['platform','이번엔 내가 마중','On the same train'],
      ['내 생일에 {D}와 {S}가 같은 기차에서 내렸다. “둘이 날짜 좀 맞춰 보랬더니 이제야!”','On my birthday {D} and {S} got off the same train. “All those years I begged you to get your dates to match!”']
    ],
    tour:[
      ['앙코르','Encore'],
      [
        ['무대에 둘만 오르겠다던 쌍둥이다. 오늘은 {S}가 빈 의자 하나를 내 쪽으로 밀어 놨다.',
         'The twins used to insist on playing as a duo. Tonight {S} nudged an empty chair my way.'],
        ['쌍둥이 공연에서 아는 곡이 나왔다. 마라카스를 딱 네 번 흔들고 가만히 있어야 하는 곡.',
         'The twins struck up a tune I knew. Four shakes of the maracas, then hold very still.'],
        ['쌍둥이 밴드를 소개하는데 우리 집 주소가 들렸다. 끝내 번지수는 뺐구나. {D}가 나를 불렀다.',
         'The band was introduced by our old address, minus the house number. {D} called me over.'],
        ['그때 현관 밖에서 들리던 박수 소리가 오늘은 객석을 다 채웠다. {S}가 나를 보고 손짓한다.',
         'The applause that used to come from outside our door filled the hall. {S} beckoned to me.']
      ],
      ['자리에서 박수를 친다','Clap from my seat'],['무대로 올라간다','Join them onstage'],
      ['maracas','세 번째 멤버','The third member'],
      ['{D}가 기타를 치고 {S}가 북을 쳤다. 내가 마라카스를 놓칠 때마다 객석에서 웃음이 터졌다.','{D} played guitar and {S} played drums. The crowd laughed every time I lost my grip on the maracas.'],
      ['parkBand','동네 밴드','The park band'],
      ['쌍둥이 무대에 한 번 올라갔다가 동네 친구들과 밴드를 꾸렸다. 마라카스만 셋이다.','One evening onstage with the twins and I started a band with my neighbors. Three of us. All on maracas.']
    ],
    lens:[
      ['또 비가 온다','Rain again'],
      ['저녁부터 빗방울이 떨어졌다. 창가에 젖은 망원경 하나, 식탁에는 방금 비운 깡통 하나.','Rain against the glass. A wet telescope on the sill, an empty tin on the kitchen table.'],
      ['망원경을 손본다','Fix the telescope'],['깡통에 별을 뚫는다','Make a star lamp'],
      ['starTin','깡통 속 밤하늘','Stars in a tin'],
      ['깡통에 구멍을 뚫고 손전등을 넣었다. 천장에 북두칠성이 떴다. 일곱 개를 뚫는다는 게 여덟 개다.','I punched holes in the tin and put a light inside. The Big Dipper on my ceiling. I counted eight stars. Oops.'],
      ['starLesson','여덟 번째 별','The eighth star'],
      ['동네 아이들한테 깡통 별자리를 보여 줬다. “하나가 더 있는데요?” “그 별은 내가 찾았거든.”','I showed the children my tin planetarium. “There’s an extra star!” “Yes. I discovered that one myself.”']
    ],
    camp:[
      ['넷이서','The four of us'],
      ['올해도 별똥별이 쏟아진단다. 넷이 모처럼 시간을 맞췄다. 밤을 보낼 자리만 고르면 된다.','A meteor shower. For once all four of us were free that night. All we needed was a spot.'],
      ['산에서 하룻밤 잔다','Camp on the hill'],['옥상에 이불을 편다','Blankets on the roof'],
      ['blankets','옥상의 이불 네 채','Four quilts'],
      ['네 집에서 이불을 한 채씩 가져왔다. 별똥별이 지나간 자리를 손가락으로 이불 위에 그렸다.','We spread four quilts side by side on the roof and traced the paths of shooting stars across them with our fingers.'],
      ['quilt','한 이불','Under one sky'],
      ['넷이서 이불 한 채를 누볐다. 옥상에서 본 하늘을 수놓는데 한쪽 귀퉁이에만 별똥별이 유난히 많았다.','We stitched the night we’d spent on the roof into one big quilt. One corner had a suspicious number of shooting stars.']
    ],
    dome:[
      ['천문대에서 온 전화','A call from the observatory'],
      ['“저 기억하세요? 옥상에서 까치발로 달을 보던 애요. 오늘 밤 시간 되세요?”','“Remember me? I used to stand on tiptoe on your roof to see the moon. Are you free tonight?”'],
      ['천문대에 간다','Visit the observatory'],['옥상으로 초대한다','Invite her to the roof'],
      ['loan','새 망원경','A new telescope'],
      ['“우리 옥상 달부터 볼래?” 그날 밤 그 애는 내 것보다 좋은 망원경을 둘러메고 왔다.','“The moon is quite nice from our roof too.” She came over with a telescope much finer than mine.'],
      ['pavement','계단 없는 천문대','No stairs'],
      ['이번엔 둘이 망원경을 들고 골목으로 나갔다. 계단이 힘들어 못 오셨다던 분이 벌써 세 번째 줄을 서신다.','We carried the telescope down to the street. A neighbor who couldn’t manage the stairs got in line a third time.']
    ],
    mend:[
      ['처진 토끼 귀','A drooping ear'],
      [
        ['토끼 귀가 한쪽만 달랑거렸다. 슬픈 장면에서 내가 웃어 버린 날 이후로 처음 보는 토끼였다.',
         'One ear hung by a thread. I hadn’t seen that rabbit since I laughed at the sad part.'],
        ['{D}가 들고 온 토끼는 귀가 너덜너덜했다. 그날 내가 언니한테 전화만 안 했어도 깜짝 선물이 됐을 텐데.',
         '{D} brought the rabbit, one ear coming loose. One phone call from me had spoiled the surprise for her mom.'],
        ['“이모, 얘 목소리 기억나?” {D}가 토끼 귀를 쫑긋 세웠다. 한쪽이 도로 툭 떨어졌다.',
         '“Remember her voice, Auntie?” {D} held up the rabbit’s ears. One flopped straight back down.'],
        ['식탁에 토끼가 앉아 있다. 내가 대사를 죄다 고쳐 주려던 날처럼. 한쪽 귀의 실밥이 풀렸다.',
         'There was the rabbit on the table, just as I’d left her after correcting all the lines. One ear was coming unstitched.']
      ],
      ['귀를 꿰매 준다','Mend the ear'],['토끼한테 사과한다','Tell the rabbit I’m sorry'],
      ['whisper','멀쩡한 쪽 귀에','The good ear'],
      ['토끼 귀에 대고 미안하다고 했다. {D}가 토끼 목소리로 대답했다. “이모, 나도 들었어.”','I whispered an apology into the good ear. In the rabbit’s voice {D} said, “I heard you too, Auntie.”'],
      ['myEar','이번엔 내 귀에','My ear this time'],
      ['두 귀가 다 말짱해진 토끼가 내 귀에 입을 댔다. “이모, 나 주인공 맡았어.” {D} 목소리였다.','Both ears mended, the rabbit leaned in to whisper. “I got the lead, Auntie.” This time it was the voice of {D}.']
    ],
    libraryPlay:[
      ['도서관 무대','At the library'],
      ['{D}가 도서관에서 인형극을 연다. “이모, 오늘은 관객 말고 다른 거 해 볼래?”','{D} had a puppet show at the library. “Want to do more than watch today, Auntie?”'],
      ['막을 올린다','Raise the curtain'],['천둥을 맡는다','Make the thunder'],
      ['lids','냄비 뚜껑 두 개','Two pot lids'],
      ['냄비 뚜껑으로 천둥을 쳤다. 토끼가 깜짝 놀라 막 뒤로 숨었다. {D}가 속삭였다. “이모, 아직 맑은 날이야.”','I made thunder with two pot lids. The rabbit dived for cover. “It’s still sunny, Auntie,” whispered {D}.'],
      ['stormBand','천둥 합주단','The thunder club'],
      ['아이들에게 천둥 치는 법을 가르쳤다. 아이들이 뚜껑을 들고 토끼가 우산을 펴기만 기다렸다.','I taught the children how to make thunder. All those pot lids waited for the rabbit to open her umbrella.']
    ],
    candle:[
      ['생일 전날','The night before'],
      ['내일은 사촌 언니 생일이다. {D}가 그때 그 토끼를 데리고 왔다. “엄마한테 올해는 뭘 해 줄까?”','My cousin’s birthday tomorrow. {D} brought the old rabbit along. “What shall we do for Mom this year?”'],
      ['거실에 막을 친다','Put on a play'],['토끼 케이크를 굽는다','Bake a bunny cake'],
      ['cake','딸기 두 쪽','Strawberry ears'],
      ['딸기를 반 갈라 케이크에 토끼 귀를 달았다. “엄마, 촛불부터 불어.” 언니는 벌써 귀를 한쪽 먹었다.','We gave the cake two strawberry ears. “Candles first, Mom!” My cousin had already eaten one ear.'],
      ['cookies','올해는 한 마리씩','A rabbit each'],
      ['해마다 토끼 케이크는 귀부터 없어졌다. 올해는 {D}와 토끼 과자를 구웠다. 오븐을 열자 언니가 하나만 달라고 손을 내밀었다.','The ears on our rabbit cake always went first. This year {D} and I made rabbit biscuits. My cousin held out her hand the instant we opened the oven.']
    ]
  };
  const answers=new Map();
  // Keep sheet positions stable when the scripts above are reordered.
  const frames=['sorry','demo','encore','splitNames','train','tour','lens','camp','dome','mend','libraryPlay','candle'];
  for(const [i,key] of frames.entries()){
    const [,,,,[now,...title],line,[later,...subject],ending]=outings[key];
    shows[now]=[i<9?'otherdays':'smallstage',i%9,title,line];
    shows[later]=[i<9?'laterdays':'smallstage',i<9?i:i-6,subject,ending];
    answers.set(now,later);
  }
  for(const [i,key] of ['patch','runUp','smallKite'].entries()){
    const [,,,,[now,...title],line,[later,...subject],ending]=outings[key];
    shows[now]=['windday',i,title,line];
    shows[later]=['windday',i+3,subject,ending];
    answers.set(now,later);
  }
  function ask(s,photo,lang) {
    const walk=s.origin?.walk;
    if(!walk||walk.visit!=null||!photo?.bond||!Object.hasOwn(outings,photo.bond))return null;
    const [head,text,one,two,[branch]]=outings[photo.bond];
    const t=pair=>globalThis.Bonds.say(s,pair,lang);
    const first=photo.bond==='splitNames'?{...photo,bond:'twoBooks'}:photo;
    const options=[first,{...photo,bond:branch}].map((r,i)=>({
      label:t(i?two:one),src:globalThis.Bonds.print(r,lang).src
    }));
    const intro=Array.isArray(text[0])?text[globalThis.Bonds.keptTake(s,48)??0]:text;
    return {title:t(head),text:t(intro),options};
  }
  function pick(s,lifted,i) {
    if(i!==0&&i!==1)return false;
    const photo=globalThis.Passages.next(s,lifted);
    if(!ask(s,photo,'ko'))return false;
    s.origin.walk.visit=i;
    return true;
  }
  function outing(s,key) {
    if(key==='splitNames'&&s.origin?.walk?.visit===0)return 'twoBooks';
    return s.origin?.walk?.visit===1&&Object.hasOwn(outings,key)?outings[key][4][0]:key;
  }
  function later(s) {
    // A reply belongs to a print the player actually kept.
    const age=globalThis.Bonds.when(s,60);
    const photo=s.origin?.growth?.years?.find(y=>y.age===age);
    return answers.get(photo?.bond);
  }
  globalThis.FamilyScenes={split,puppet,kite,note,picture,play,flight,returns,windReturns,windEnd,shows,ask,pick,outing,later};
})();
