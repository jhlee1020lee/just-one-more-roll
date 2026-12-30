(() => {
  'use strict';
  // A passage belongs to the arriving scene. It never looks at a discarded roll.
  const dates={career:21,box:74};
  function previous(s,target,lifted=false) {
    const current=target==='last'?s.last:dates[target]||target;
    const before=s.history.filter(r=>r.age<current||((target==='last'||target==='career')&&r.age===current));
    const age=Math.max(before.at(-1)?.age||0,
      s.origin?.growth?Math.min(20,s.origin.growth.through):s.origin?3:0,
      s.job!=null && current>21?21:0,lifted && current>=74?74:0);
    return {age,diff:current-age};
  }
  function gap(diff,lang) {
    if(lang==='en')return diff===0?'That same year':diff===1?'One year later':diff+' years later';
    return diff===0?'그해':diff===1?'이듬해':diff+'년 뒤';
  }
  // Carry the last print into the childhood keepsake when the two scenes
  // are close together. Only committed pictures can appear here.
  const lastPrint={
    24:['월급 봉투를 넣어 두려고 사진첩을 꺼냈다.','I got out the album to save my first pay envelope.'],
    27:['책방 문을 열던 날의 사진을 꺼냈다.','I took out a picture of the day I opened the shop.'],
    32:['사진관 문에 내 얼굴이 비친 사진이 한 장 있다.','One photo caught my reflection in the studio door.'],
    35:['책상 서랍에서 사진 한 묶음을 집으로 가져왔다.','I brought home a stack of photos from my desk at work.'],
    37:['편지를 뜯지 않고 사진첩에 끼워 뒀다.','I slipped the letter, still sealed, into my album.'],
    38:['동생이랑 빵을 굽던 사진에 밀가루가 묻어 있었다.','A dusting of flour on a photo of my sister and me baking.'],
    39:['이삿짐을 풀다 말고 바닥에 앉아 사진첩을 봤다.','Halfway through unpacking I sat on the floor with my album.'],
    42:['합창단 사진 속에서 손가락으로 내 자리를 짚었다.','I put a finger on my place in the choir photo.'],
    45:['동창회 얘기가 나온 김에 졸업사진을 찾아봤다.','All that talk of a reunion sent me looking for my class picture.'],
    46:['장터에 내놓을 짐에서 사진첩부터 빼냈다.','I rescued the album from the box of things to sell.'],
    47:['두 번 절하던 꼬마를 사진 속에서 찾아냈다.','There in a school photo was the kid who bowed twice. Me.'],
    49:['고양이 사진을 한 장 더 붙였다. 벌써 세 쪽째다.','I pasted in another picture of the cat. Three pages already.'],
    50:['테이프 옆에 첫 방송 때 찍은 사진을 놓았다.','I laid a photo from our first broadcast beside the tape.'],
    51:['탑승권을 버리기 아까워 사진첩에 끼워 뒀다.','I saved my boarding pass in the album.'],
    53:['공연 사진을 보다 옛날에 노래하던 창고가 생각났다.','The concert photo brought back the shed where I used to sing.'],
    54:['수영장에서 찍은 사진을 말려 앨범에 끼웠다.','Once the photo from the pool was dry, I put it in my album.'],
    55:['종이 지도를 반듯하게 펴서 사진첩에 넣었다.','I smoothed the paper map and tucked it in my album.'],
    57:['새 이웃에게 보여 주려고 옛날 골목 사진을 찾았다.','I looked for old pictures of the street to show my new neighbor.'],
    59:['독서 모임 사진을 꺼냈다. 다들 무슨 책을 들고 있나 들여다봤다.','I took a closer look at the books we were holding in the book club photo.'],
    61:['경매장에서 가져온 의자에 앉아 사진첩을 폈다.','I settled into my auction chair with the photo album.'],
    63:['골목에 내놓은 소파에 앉아 옛 사진을 넘겼다.','I leafed through old prints on the sofa in the alley.'],
    64:['영화표를 버리기 싫어 사진첩에 끼웠다.','I couldn’t part with the movie ticket. Into the album it went.'],
    66:['지붕을 고치기 전 사진을 찾느라 앨범을 다 꺼냈다.','I dug out the albums to see the roof before the repairs.'],
    67:['고양이 사진을 찾다가 한 권을 다 넘겼다.','I went through a whole album looking for the cat.'],
    68:['전시를 마치고 내 사진들을 다시 한자리에 모았다.','After the show, I gathered my photos together again.'],
    72:['야학 졸업사진을 맨 뒷장에 붙였다.','I put the night school graduation photo on the last page.'],
    part:['{F}가 떠나던 날 찍은 사진을 찾았다.','I found a photo from the day {F} left.'],
    mail:['{F}의 편지를 학교 사진 옆에 끼워 뒀다.','I tucked a letter from {F} next to our school photos.'],
    pals:['{F}와 분식집에서 찍은 사진에 떡볶이 국물이 튀었다.','A splash of red sauce on a photo of {F} and me at the snack bar.'],
    gone:['빗속에서 찍은 사진을 보니 버스에 오르던 {P}가 생각났다.','A rainy snapshot reminded me of {P} getting on the bus.'],
    music:['{P}와 나눠 듣던 음반을 틀고 사진첩을 펼쳤다.','I put on a record {P} and I used to share and opened my album.'],
    love:['비 오는 날 찍은 사진에 {P}의 어깨가 살짝 걸렸다.','The edge of his shoulder just made it into that rainy-day photo.'],
    chill:['{F}와 나란히 앉아 웃고 있는 사진을 오래 봤다.','I lingered over a photo of {F} and me laughing side by side.'],
    meet:['{F}에게 보내 줄 사진을 고르다 밤이 깊었다.','I stayed up late picking out a photo to send to {F}.'],
    kitchen:['{F}와 앞치마를 두르고 찍은 사진을 학교 사진 옆에 붙였다.','There we were in our aprons, right next to our class picture.'],
    solo:['혼자 이사한 집에 맨 먼저 들여놓은 건 내 사진첩이었다.','The first thing I took into my own place was my photo album.'],
    share:['{P}와 한집에 살게 된 뒤로 서로의 어릴 적 사진을 자주 본다.','Since we moved in, {P} and I keep showing each other childhood photos.'],
    wed:['결혼사진을 붙이다가 {P}와 함께 맨 앞장까지 거슬러 올라갔다.','Putting away our wedding pictures, we went back to the first page.'],
    baby:['{D}가 나를 닮았다기에 어릴 적 사진을 찾아봤다.','They said {D} looked like me. I went looking for my baby photos.'],
    adopt:['{D}와 곰 인형을 양옆에 앉히고 어릴 적 사진을 보여 줬다.','With {D} on one side and her bear on the other, I opened my album.'],
    twins:['쌍둥이 사진을 붙이다가 나도 이만할 때는 어땠나 싶었다.','I put the twins in my album and went looking for my own baby face.'],
    niece:['조카 {D}가 몇 살쯤 되면 이 사진들을 같이 볼 수 있을까.','How old would my niece have to be to look through these pictures with me?'],
    sky:['흐려서 별이 안 보이는 밤엔 창가에 앉아 사진첩을 넘겼다.','On cloudy nights I sat by the window with my album.'],
    apart:['사진첩에 붙여 둔 두 사람의 사진은 그대로 뒀다.','The pictures of the two of us stayed where they were.'],
    divorce:['사진첩에서 결혼사진을 뺄까 하다가 그냥 뒀다.','I nearly took our wedding picture out of the album. I left it in.'],
    table:['수요일 저녁, {P}와 식탁 위에 사진첩을 펼쳤다.','One Wednesday evening, {P} and I spread the albums across the table.'],
    dance:['거실에서 춤추던 날의 노래를 틀고 사진첩을 봤다.','I put on the song we danced to and opened my album.'],
    register:['혼인 신고를 하고 돌아와 둘이 짐을 합치던 날의 사진을 꺼냈다.','Back from city hall, we dug out pictures of our first moving day.'],
    circle:['음반 한 장을 다 듣도록 네 사람의 사진을 골랐다.','A whole record played while I sorted pictures of the four of us.'],
    own:['혼자 듣기 좋은 음반을 한 장 골라 틀고 사진첩을 봤다.','A record I liked to play alone, a quiet hour with my photos.'],
    newDate:['{L}가 궁금해하던 내 어릴 적 사진을 골랐다.','I picked out the childhood pictures {L} had asked to see.'],
    lateWed:['{L}와 결혼사진을 나눠 보다가 어릴 적 사진까지 꺼냈다.','We started with wedding pictures and ended up looking at my baby photos.'],
    door:['그 애만 할 때 나는 어땠을까. 옛 사진을 뒤졌다.','What was I like at that age? I dug out my old photos.'],
    listen:['그 애가 들려준 노래를 흥얼거리며 앨범을 넘겼다.','I turned the pages, humming the tune I’d just heard.'],
    stage:['학교 축제 사진을 붙이다가 내가 처음 선 무대가 생각났다.','The festival photo made me wonder when I first had an audience.'],
    fight:['쌍둥이 사진을 한 장씩 골라 따로 붙여 줬다.','I picked a picture of each twin and gave them separate pages.'],
    soloists:['쌍둥이 공연 사진을 한 면씩 따로 붙였다.','Two performances. I gave each one a page in my album.'],
    band:['쌍둥이의 밴드 사진이 한 장 더 늘었다.','Another photo of the twins and their band for my album.'],
    unsent:['휴대폰을 내려놓고 {F}와 찍은 옛 사진을 꺼냈다.','I put my phone down and pulled out an old picture of {F} and me.'],
    ring:['{F}와 통화한 밤, 학교 사진을 한 장씩 꺼내 봤다.','After our call I went through the school pictures one by one.'],
    clay:['{C}가 찍어 준 사진 속 내 뺨에 흙이 묻어 있었다.','There was clay on my cheek in the picture {C} took.'],
    cloud:['별 대신 빗방울만 잔뜩 찍힌 사진도 한 장 남겨 뒀다.','I kept one picture full of raindrops where the stars should be.'],
    wish:['그날 밤하늘 사진 아래 네 사람 이름을 적었다.','I wrote all four names under a picture of the night sky.'],
    lunar:['아이들과 달을 보던 날의 사진을 꺼냈다.','I took out a picture of the night we showed the kids the moon.']
  };
  function finalMemory(s,item,lang) {
    const recent=s.history.at(-1);
    if(!recent||s.last-recent.age>2||recent.age<(s.origin?.growth?.years?.at(-1)?.age||0))return '';
    const line=lastPrint[recent.kind==='bond'?recent.bond:recent.age];
    if(!line||item==null)return '';
    const detail=[
      ['표지 안쪽에서 낡은 도화지가 툭 떨어졌다.','Something slipped out from inside the cover.'],
      ['사진첩 귀퉁이에 초록 털실 한 올이 걸려 있었다.','A strand of green yarn clung to the corner of the album.'],
      ['냄비를 두드리던 내 사진을 보고 부엌 서랍을 열었다.','A photo of me banging on a pot sent me to the kitchen drawer.']
    ][item];
    return detail?globalThis.Bonds.say(s,line,lang)+' '+detail[lang==='en'?1:0]:'';
  }
  function write(s,target,lang,from) {
    const t=(ko,en)=>lang==='en'?en:ko;
    const pick=s.origin?.growth?.picks||{};
    const young=!!s.origin?.growth;
    const {summer,teen,club}=s.origin?.growth||{};
    const band=year=>s.history.find(r=>r.kind!=='bond'&&r.age===year)?.band;
    const has=year=>band(year)!=null;
    const work=s.offers[s.job];
    if(globalThis.Bonds.isEvent(target,s))return globalThis.Bonds.entry(s,target,lang);
    const personal=globalThis.Bonds.thread(s,target,lang);
    if(personal)return personal;
    const first=band(4), item=s.origin?.item;
    const prev=s.origin?.growth?.years?.at(-1);
    const scene=prev?.age>from?(prev.image??-1):-1;
    switch(target) {
      case 4:
        if(s.origin?.growth?.winter)return [
          t('창밖을 보니 마당이 새 도화지처럼 하얬다.','The yard was as white as a new sheet of drawing paper.'),
          t('엄마가 장갑 두 짝을 털실로 이어 주셨다. 이제 한 짝만 잃어버릴 일은 없다.','Mom tied my mittens together with yarn. At least I couldn’t lose just one.'),
          t('냄비를 들고 마당에 나갔다. 밤새 내린 눈을 퍼 담으려고.','I took a pot outside to scoop up the snow.')
        ][item];
        return [
          t('엄마 얼굴을 그리고 남은 도화지로 배를 접었다.','I folded a boat from the paper left over from drawing Mom.'),
          t('부엌에 쳐 둔 실을 풀어서 뱃머리에 묶었다. 이번엔 배를 놓치지 않으려고.','I untied my toll gate. I could use the yarn to keep my boat from drifting away.'),
          t('비가 왔다. 냄비에 물을 받아 종이배를 띄우려다 대문을 열어 봤다.','I was filling a pot with rainwater for my paper boat when I peeked outside.')
        ][item]||t('아침 내내 종이배를 접었다.','I’d spent the morning folding boats.');
      case 5:
        if(first===2)return t('옆집 애랑 같은 유치원에 들어갔다. 오늘은 우리 반 첫 연극이다.','The girl next door and I started kindergarten together. Today was our first play.');
        if(s.origin?.growth?.winter)return t('봄에 유치원에 들어갔다. 첫 연극에 쓸 왕관을 내 손으로 만들었다.','I started kindergarten in the spring. I made a crown for our first play.');
        return t('유치원에서 연극을 한다. 배를 접고 남은 색종이로 왕관을 만들었다.','Our class put on a play. I made a crown from the paper left over from my boats.');
      case 7:
        if(band(5)===0)return t('왕관이 목에 걸렸던 날 이후 처음 서는 무대다.','My first time onstage since the crown slipped round my neck.');
        if(has(5))return t('유치원 마지막 공연이다. 이번에도 내 대사가 있다.','Our last kindergarten play. I had two whole lines this time.');
        return t('유치원에서 제일 큰 반이 됐다. 올해 학예회는 우리 반이 맨 처음이다.','We were the big kids in kindergarten now. Today we went on first.');
      case 9:
        if(!young)return t('학교에서 어른이 된 내게 편지를 쓰기로 했다.','In class we were writing letters to our future selves.');
        return pick[8]
          ?t('우리 집에 놀러 온 짝꿍한테 종이컵 전화로만 들려준 꿈이 있다. 그 얘기를 어른이 된 내게도 편지로 쓴다.','I was writing down the dreams I’d only told my friend through our paper cups.')
          :t('할머니 나이가 된 나한테 편지를 쓴다. 짝꿍과 나눈 지우개로 첫 줄만 세 번을 지웠다.','A letter to me at Grandma’s age. I’d used my half of the eraser three times on the first line.');
      case 10:
        if(s.origin?.walk)return globalThis.Bonds.say(s,has(9)
          ?['짝꿍 {F}와 건넛집 형제가 놀러 왔다. 편지를 숨겨 둔 다락은 더워서 넷 다 부엌으로 내려갔다.',
            'My deskmate {F} and the two brothers across the street came over. My attic hiding place was too hot. We all fled to the kitchen.']
          :['짝꿍 {F}가 건넛집 형제랑 놀러 왔다. 엄마는 우리 넷의 발소리만 듣고도 냉동실을 여셨다.',
            'My deskmate {F} brought the two brothers from across the street. Mom heard four pairs of feet and opened the freezer.'],lang);
        return has(9)
          ?t('한여름이라 편지를 숨겨 둔 다락이 푹푹 쪘다. 친구 셋과 아이스크림을 찾아 부엌으로 내려갔다.','My attic hiding place was sweltering. My three friends and I headed down for ice cream.')
          :t('여름 방학이면 동네 아이 넷이 우리 집에 모였다. 냉동실엔 늘 아이스크림이 있었다.','The four of us spent summer days at my house. There was always ice cream in the freezer.');
      case 12:
        if(!young)return t('운동회 날, 우리 반 대표로 달리기에 나갔다.','It was sports day and I was running for my class.');
        if(summer==='garden')return pick[11]
          ?t('운동회 날 아침, 짝꿍이 내 책에 네잎클로버를 끼워 놨다. “네 순서 되면 이거 만지고 뛰어.”','At the track my friend slipped a four-leaf clover into my book. “Touch it before you run.”')
          :t('달리기 출발선에 서자 짝꿍이 새끼손가락을 번쩍 들었다. 나도 빨갛게 물든 손톱을 내보였다.','At the starting line my friend raised her little finger. I held up my flower-stained nail too.');
        if(summer==='tabby')return pick[11]
          ?t('운동장 한쪽에 낯익은 종이 지붕이 보였다. 짝꿍이 우리 고양이 집을 응원석으로 옮겨 놨다.','I spotted a familiar cardboard roof by the track. My friend had given the cat a front-row seat.')
          :t('운동회 날 짝꿍이 응원 깃발을 들고 왔다. 내가 그려 준 고양이가 깃발 한가운데서도 자고 있었다.','My friend came to cheer me on at the track. Even on her homemade flag, the cat I’d drawn was asleep.');
        return pick[11]
          ?t('등굣길에 라디오에서 내가 쓴 엽서가 나왔다. 그 얘기를 채 끝내기도 전에 달리기 순서가 됐다.','They read my postcard on the radio. Before I could tell my friends I was called to the track.')
          :t('기다리던 책을 빌리자마자 운동장으로 불려 나갔다. 우리 반 달리기 순서란다.','I’d barely checked out the next book when my class was called to the track.');
      case 13:
        return young
          ?t('졸업식 날 단짝과 사진관 앞에 섰다. 창가에 우리처럼 팔짱을 낀 할머니 두 분의 사진이 걸려 있었다.','Graduation day. In the studio window my best friend and I saw a portrait of two best friends at eighty.')
          :t('초등학교 졸업식이 끝나고 단짝과 사진관 앞에 섰다.','After graduation my best friend and I stopped outside the photo studio.');
      case 14:
        return has(13)
          ?t('단짝과 다른 중학교에 배정됐다. 수요일마다 붕어빵집 앞에서 만나기로 했다.','We went to different schools. On Wednesdays we met for fish-shaped cakes.')
          :t('중학교에 들어가고부터 집에 가는 길에 붕어빵집을 그냥 지나친 적이 없다.','Ever since I started middle school I’d stopped by the pastry cart on my way home.');
      case 16:
        if(!young)return t('학교 친구들이 낡은 창고를 밴드 연습실로 꾸몄다.','Friends at school turned an old shed into a practice room.');
        if(teen==='camera')return pick[15]
          ?t('엄마가 찍은 내 사진을 본 친구가 밴드에 들어오란다. “드럼 칠 때도 그렇게 웃어 봐.”','A friend saw the photo Mom took. “Come try our drums,” she said. “See if you can smile like that while you play.”')
          :t('학교 밴드 사진을 찍으러 갔다. 한 장 찍고 나니 빈 드럼 의자에 나도 앉아 보고 싶었다.','I went to take pictures of the school band. After the first shot I wanted a turn on that empty drum stool.');
        if(teen==='paper')return pick[15]
          ?t('학교 신문에 자기들도 그려 달라고 밴드부 애들이 졸랐다. 그려 보려면 한번 쳐 봐야지.','The school band wanted to be in my next comic. To draw a drummer I’d better try being one.')
          :t('급식실 선생님 인터뷰 다음 호엔 밴드부를 맡았다. 연습실에 들어서자마자 손에 드럼 채가 들렸다.','After the school cook, my next interview was with the band. They handed me the drumsticks before I could ask a question.');
        return pick[15]
          ?t('강둑을 달릴 때마다 북소리가 나던 창고 앞에 자전거를 세웠다. 친구들이 손짓을 했다.','I stopped my bike at the shed by the river where I always heard drums. My friends waved me in.')
          :t('도서관 옆 창고에서 친구들이 밴드 연습을 한다. 오늘은 나도 한번 쳐 보란다.','My friends practiced in a shed by the library. Today they asked me to try the drums.');
      case 18:
        if(club==='relay')return pick[17]
          ?t('이번 방학엔 할머니 빵집에 초시계를 들고 왔다. 일흔여섯인 할머니가 빵 하나를 빚는 데 딱 아홉 초가 걸렸다.','I took my stopwatch to Grandma’s bakery. At seventy-six she could shape a roll in nine seconds flat.')
          :t('새벽부터 할머니 빵집까지 동생과 뛰었다. 일흔여섯인 할머니가 벌써 반죽을 한 판 끝내셨다.','My sister and I raced to Grandma’s bakery at dawn. At seventy-six she already had one batch ready.');
        if(club==='play')return pick[17]
          ?t('할머니 빵집 창에 노란 초승달을 그려 드렸다. 일흔여섯 살이신 할머니는 지금도 달이 지기 전에 가게를 여신다.','I painted a yellow crescent on Grandma’s bakery window. At seventy-six she still opens before the moon sets.')
          :t('방학이면 동생과 빵집 일을 거든다. 일흔여섯인 할머니가 내게 앞치마를 두르며 허리를 숙이셨다. “어서 오시옵소서, 전하.”','My sister and I helped at Grandma’s bakery in the holidays. Grandma, seventy-six, handed me an apron with a bow. “Your Majesty.”');
        return pick[17]
          ?t('방학이 되자 동생과 할머니네 빵집으로 달려갔다. 올해 일흔여섯이신 할머니께 내 솜씨를 보여 드릴 참이다.','Grandma still ran a bakery at 76. I wanted to show her what I’d learned.')
          :t('방학이라 자습실도 문을 닫았다. 동생과 할머니네 빵집에 왔다. 일흔여섯인 할머니는 아직도 새벽 네 시에 일어나신다.','We spent the holidays at Grandma’s bakery. At 76 she still had the oven on by four.');
      case 19:
        if(club==='relay')return pick[17]
          ?t('모의고사 때 쓰던 초시계를 서랍에 넣었다. 대학에서 온 봉투를 뜯는 데는 한참 걸렸다.','I put away the stopwatch I’d used on practice exams. I took my time opening the letter from the college.')
          :t('학교 운동장을 두 바퀴나 뛰고 왔다. 대학에서 온 봉투가 아까 놓아둔 자리에 그대로 있다.','I went out for two laps around the track. The letter from the college was right where I’d left it.');
        if(club==='play')return pick[17]
          ?t('대학에서 봉투가 왔다. 뜯기도 전에 모서리부터 노랗게 물들었다. 또 손에 물감이 남았나 보다.','A letter from the college. A yellow thumbprint appeared on one corner. Still a little paint on my hand.')
          :t('대학에서 온 봉투에 적힌 내 이름을 읽다가 목소리가 떨렸다. 무대 위에서도 이러진 않았는데.','I read my name aloud on the college envelope. Not once onstage had my voice shaken like that.');
        if(has(18)||pick[17])return t('여름부터는 빵 굽는 대신 입시 공부를 했다. 오늘 대학에서 봉투가 하나 왔다.','That summer I put baking aside to study. Today a letter came from the university.');
        return t('밤마다 공부하던 책상 위에 대학에서 온 봉투가 놓여 있었다.','On the desk where I’d studied late sat a letter from the university.');
      case 21:
        if(!young)return t('아르바이트를 마치고 집에 가려면 막차를 타야 했다.','After work, the last bus was my only ride home.');
        if(band(19)===0||(!has(19)&&pick[17]))return t('국숫집 문을 잠그고 정류장으로 향했다. 손끝에 멸치 냄새가 남아 있었다.','I closed the noodle shop and headed for the bus stop. My hands still smelled of anchovies.');
        if(band(19)>0)return t('졸업하면 무슨 일을 할 거냐고 엄마가 물으셨다. 전화로는 말이 잘 안 나와서 막차를 타러 나왔다.','Mom asked about my plans after graduation. I couldn’t find the words over the phone, so I ran for the last bus home.');
        return t('엄마가 끓인 국이 먹고 싶어 늦은 밤 집으로 가는 버스를 타러 나왔다.','I wanted Mom’s soup enough to take the last bus home.');
      case 'career':
        if(young&&band(9)===0){
          if(s.offers.includes(32))return t('사진관에서 막내를 구한단다. 아홉 살 때 편지에 쓴 ‘사징가’가 생각나서 웃었다.','The studio needs an apprentice. I smiled at the thought of the “fotographer” in my letter at nine.');
          if(teen==='camera'&&pick[15]===0)return t('사진관에선 올해 사람을 안 뽑는단다. 엄마는 그래도 일요일마다 자길 찍어 달라고 하셨다.','The studio isn’t hiring this year. Mom still wants me to take her picture every Sunday.');
          return t('구인란을 두 번 읽었다. 사진관은 없었다. 일요일엔 꼭 카메라를 들고 나가야지.','I read the job ads twice. Nothing at the studio. I’ll still take my camera out on Sundays.');
        }
        if(s.origin?.walk&&has(21)&&teen==='camera'){
          if(!pick[15])return t('막차에서 내린 뒤 지갑을 폈다. 교통카드 뒤에 열다섯 살 때 내가 찍은 엄마 사진이 있었다.',
            'After the last bus I looked in my wallet. Behind my bus pass, the picture I took of Mom at fifteen.');
          return t('이력서에 붙일 사진을 찾다가 엄마가 찍어 준 사진을 꺼냈다. 눈을 꼭 감고 참 잘도 웃는다.',
            'Looking for a photo for my résumé, I came across the one Mom took. Eyes shut. The biggest grin.');
        }
        if(s.origin?.walk&&summer==='radio'&&pick[11]&&has(12)&&!has(21))return t(
          '이름도 안 쓴 엽서가 방송에 나왔을 때 엄마는 대번에 내 글인 줄 아셨다. 내가 무슨 일을 하면 좋을지도 아실까?',
          'They read my unsigned postcard on sports day. Mom knew it was mine right away. I asked what work she could see me doing.');
        if(has(21))return band(21)===0
          ?t('종점에서 집까지 한 시간쯤 걸었다. 그동안 뭘 해서 먹고살지 생각했다.','I walked home from the last stop and spent the whole hour thinking about work.')
          :t('버스 창에 비친 내 얼굴을 보며 앞으로 무슨 일을 할지 생각했다.','By the time I got home I’d narrowed my plans down to two.');
        if(young&&(band(19)===0||(!has(19)&&pick[17])))return item===2
          ?t('국숫집에서 마지막으로 설거지를 했다. 냄비를 두드리니 어릴 때랑 똑같은 소리가 났다.','On my last shift I tapped the noodle pot. It sounded just like the pans I’d played at three.')
          :t('국숫집 사장님께 이번 달까지만 일하겠다고 말씀드렸다. “그래, 다음엔 손님으로 와.”','I gave notice at the noodle shop. “Next time, come in for a bowl,” the owner said.');
        if(young&&band(19)>0)return t('벌써 마지막 학기다. 취업 상담 카드에 하고 싶은 일을 두 가지만 적으란다.','My last term already. The careers office gave me a form with room for just two lines of work.');
        if(young&&item===1)return Childhood.career(s,lang);
        return t('월세를 내고 남은 돈을 세다가 공책에 해 보고 싶은 일을 두 가지 적었다.','After paying rent I counted my change and wrote down two things I wanted to do.');
      case 22:
        return ({
          24:t('취업 준비를 같이 하던 친구가 동네 라디오에 지원해 보잔다. 면접 연습 삼아 갔는데 심야 방송을 맡았다.','A friend and I tried out for local radio as interview practice. We got a late-night show.'),
          27:t('헌책방에서 만난 친구와 좋아하는 소설을 라디오에서 읽어 보기로 했다. 동네 방송국에 빈 시간이 하나 있었다.','A friend from the used bookshop and I got a slot on local radio to read our favorite novels.'),
          32:t('사진관에서 일하다 만난 친구와 손님들 얘기를 써 보냈다. 동네 라디오에서 직접 읽어 보지 않겠냐고 했다.','A friend from the studio and I sent in stories about our customers. The local station asked us to read them on air.'),
          35:t('입사 동기와 야근하다가 동네 라디오에서 진행자를 구한다는 얘길 들었다. 둘이 지원했더니 덜컥 뽑혔다.','A new coworker and I auditioned at the local station. We got the last slot of the night.')
        })[work];
      case 24:
        return s.road?t('몇 군데를 더 돌고 나서야 일자리를 구했다. 오늘로 출근한 지 꼭 한 달이다.','It took a few more interviews. Today marks my first month on the job.')
          :t('면접을 본 회사에서 합격 통지가 왔다. 첫 출근을 한 게 엊그제 같은데 벌써 한 달이 지났다.','After countless drafts of my résumé, I’d been on the job a whole month.');
      case 27:
        if(band(21)===0)return t('졸다가 내렸던 그 종점에 내 책방을 열었다. 막차를 놓치면 여기서 첫차까지 책을 읽어도 된다.','I opened my own bookshop at the stop where I once woke up. Miss the last bus and you can read here till the first one.');
        if(band(19)===0)return t('헌책방에서 일하며 모은 돈으로 가게를 얻었다. 벽엔 열아홉에 그린 바닷길을 붙였다.','My wages from a secondhand bookshop paid for a store. On the wall went the map I drew at nineteen.');
        if(teen==='paper')return pick[15]
          ?t('헌책방에서 일하며 모은 돈으로 내 가게를 냈다. 학교 신문에 그리던 만화를 첫 책갈피에 찍었다.','I saved up working at a used bookstore. For my own shop I printed my old school comic on the bookmarks.')
          :t('헌책방 월급을 모아 가게를 냈다. 맨 먼저 꽂은 책은 예전에 인터뷰했던 급식실 선생님의 요리책이다.','My wages at a secondhand shop paid for my own place. The first book on the shelf was by the school cook I interviewed.');
        if((!teen||teen==='bike')&&pick[15]===0)return t('자전거를 타고 다니던 도서관 맞은편에 가게를 얻었다. 여섯 해 동안 모은 돈을 다 썼다.','Six years of savings went into a store opposite the library I used to cycle to.');
        return has(22)?t('헌책방에서 일하며 모은 돈으로 가게를 얻고, 방송 출연료로 책장을 맞췄다.','My wages paid the rent. The radio money bought the shelves.')
          :t('남의 책방에서 일하며 꼬박꼬박 돈을 모았다. 오늘은 내 열쇠로 문을 연다.','Six years working in used bookshops. Today, for the first time, the key is mine.');
      case 32:
        if(teen==='camera')return pick[15]
          ?t('남의 사진관에서 일한 지 십 년. 내 가게 창가에 엄마가 찍어 준 사진을 걸었다. 눈을 꼭 감고 웃는 열다섯 살 나다.','After ten years working in studios I opened my own. In the window I put Mom’s photo of me at fifteen, eyes squeezed shut.')
          :t('엄마가 국을 뜨다 웃는 사진을 현상해 준 사진관에서 십 년을 배웠다. 올봄엔 내 이름으로 간판을 달았다.','I trained for ten years at the studio that developed my picture of Mom laughing over her soup. This spring I opened my own.');
        return has(13)?t('졸업식 날 짝꿍과 사진을 찍었던 그 사진관에서 일을 배웠다. 올봄엔 내 가게를 냈다.','I trained at the studio where we took our graduation photo. This spring I opened my own place.')
          :t('남의 사진관에서 십 년을 일했다. 올봄엔 볕이 잘 드는 이층에 내 가게를 냈다.','After a decade working in other people’s studios, I opened my own in a sunny upstairs room this spring.');
      case 35:
        return has(22)?t('함께 방송하던 입사 동기도 나도 올해 나란히 승진 심사에 올랐다.','My old co-host and I were both up for promotion this year.')
          :t('입사 첫날 내게 일을 가르쳐 주신 팀장님이 퇴직하셨다. 후임 후보에 내 이름이 올랐다.','The team leader who trained me retired. I was on the shortlist for the job.');
      case 37:
        return t('이삿날 비가 쏟아졌다. 상자 밑이 젖는 바람에 짐을 길바닥에 다 풀었다.','Rain soaked through a box on moving day. I unpacked it right there on the pavement.');
      case 38:
        return t('내가 열여덟이던 해, 둘이 처음 빵을 구웠다. 동생은 그 뒤로 방학마다 할머니네 빵집에서 살다시피 했다.','From the year I turned eighteen, my sister spent every holiday at Grandma’s bakery.');
      case 39:
        if(from===37&&has(37))return t('그때 이사한 집의 계약이 끝났다. 다락에서 이삿짐 상자를 꺼냈다.','The lease ran out. Down came the packing boxes from the attic.');
        if(from===38&&has(38))return t('동생 빵집 근처에 빈집이 났다. 창문을 여니 짠 냄새가 밀려들었다.','After visiting my sister I found a place where I could smell the sea.');
        if(work===27)return t('책방과 집을 오가는 길이 멀어 가게 뒤 골목에 방을 얻었다.','I was tired of the commute and found a place behind the bookshop.');
        if(work===32&&band(32)===0)return t('사진관을 접고도 버리지 못한 짐이 많았다. 창고가 딸린 집을 겨우 구했다.','I finally found a place big enough for everything left from the studio.');
        return t('출퇴근길에 눈여겨보던 골목에 빈집이 나왔다. 아침 해가 부엌까지 들었다.','A place came free on my route to work. Its windows faced east.');
      case 42:
        if(from===27&&has(27))return t('단골 한 분이 책방 문 닫는 시간에 맞춰 악보를 두 부 들고 왔다.','A regular showed up at closing time with two copies of the choir music.');
        if(from===24&&has(24)&&s.road)return t('일하다 보면 옆집에서 노랫소리가 들렸다. 어느 날은 나도 따라 부르다가 아예 합창단에 들어갔다.','I kept singing along to the choir rehearsing next door. One day I went over and joined them.');
        if(from===24&&has(24))return t('신입 사원 환영회에서 노래를 한 곡 불렀더니 회사 합창단에서 나를 데려갔다.','One song at a welcome dinner landed me in the office choir.');
        if(from===39)return t('이사 온 동네에선 수요일마다 주민회관에서 노랫소리가 났다. 나도 이름을 적었다.','In my new neighborhood I heard singing every Wednesday. I signed up.');
        if(has(16))return t('창고에서 같이 연습하던 친구가 동네 합창단에 자리가 났다고 연락해 왔다.','I’d gone years without playing. Then I heard the choir needed another voice.');
        return t('퇴근길에 합창단원 모집 공고를 봤다. 세 번쯤 그냥 지나쳤다가 전화해 봤다.','Wednesday choir practice found its way into my routine between work and home.');
      case 45:
        if(band(32)===0 && scene<0)return t('동창회 연락망에서 단짝 이름을 찾았다. 전화를 걸었더니 오랜만에 냉면이나 먹잔다.','I dug out my own pictures for the first time since closing the studio. My best friend saw our school photo and suggested noodles.');
        if(scene===8)return t('동창회 연락망에서 단짝 번호를 찾아 전화를 걸었다. 오랜만에 둘이 냉면을 먹기로 했다.','I found her number on the reunion list. We made plans for noodles before the big night.');
        return t('명절에나 연락하던 단짝에게서 전화가 왔다. 동창회 전에 둘이 냉면부터 먹잔다.','My best friend and I were down to holiday calls. This year we both signed up for the reunion.');
      case 46:
        if(scene===7)return t('게시판 한 귀퉁이에서 주말 장터에 자리가 하나 비었다는 쪽지를 봤다.','A note on the board said a stall had opened up at the market.');
        if(from===27&&has(27))return t('책방 한구석에 쌓이기만 하던 헌책을 수레에 싣고 나섰다.','I loaded the cart with old books that had piled up in the shop.');
        if(from===45)return t('단짝이 옛날 사진을 더 찾아 달랬다. 장롱을 뒤지니 장터에 내다 팔 물건도 한 수레나 나왔다.','Sorting reunion photos led to clearing my closet. I filled a cart.');
        if(from===42)return t('합창단에서 주말 장터에 자리를 얻었다. 우리 집에도 내다 팔 게 꽤 많았다.','The choir took a stall at the weekend market. I had plenty to sell.');
        if(has(39))return t('이사 오고 한 번도 안 풀어 본 상자들을 주말 장터로 옮겼다.','I took the boxes I hadn’t opened since moving day to the market.');
        return t('장롱을 정리하다 보니 멀쩡한 물건이 한 수레나 나왔다. 토요일 장터에 자리를 빌렸다.','Clearing the closet one shelf at a time earned me a stall at the weekend market.');
      case 47:
        if(has(27))return t('책방에 대본을 사러 온 아이들이 내게 연극을 가르쳐 달랬다. 일곱 살 때 대사를 잊고 절만 두 번 한 얘기부터 꺼냈다.','The kids who bought scripts at my bookshop asked me to coach them. First I told them how at seven I forgot my lines and bowed twice.');
        if(scene===7)return t('게시판을 보고 아이들 연극을 도우러 갔다. 일곱 살 때 대사를 잊고 절만 두 번 한 얘기를 해 줬다.','I answered a call to help with a play and told the young cast why I bowed twice at seven.');
        return t('동네 아이들 연극을 맡았다. 잔뜩 긴장한 아이들한테 일곱 살 때 대사를 잊고 절만 두 번 한 얘기를 해 줬다.','I volunteered to coach a children’s play. To calm their nerves, I told them how at seven I forgot my lines and bowed twice.');
      case 49:
        if(scene===7)return t('시장에서 생선을 사 오는 날이면 노란 고양이 한 마리가 졸졸 따라왔다.','On market days the smell of fish brought me a little companion.');
        if(from===46)return t('장터 수레를 끌고 올 때마다 노란 고양이가 우리 대문까지 따라왔다.','Each time I wheeled the cart home from market, a ginger cat followed me to the gate.');
        if(from===47)return t('아이들 연극이 끝난 밤, 고양이 한 마리가 집까지 따라왔다. 그 뒤로 저녁마다 만난다.','From the night of the children’s play, a cat followed me home.');
        return t('저녁마다 동네를 한 바퀴 돈다. 언제부턴가 노란 고양이 한 마리가 마중을 나왔다.','I made a circuit of the neighborhood each evening. I always had company on the way back.');
      case 50:
        return t('십 년 전, 방송국에 첫 방송 테이프를 빌려줬다가 잃어버렸다. 오늘 그 테이프 때문에 전화가 왔다.','The station borrowed our first tape and lost it. Ten years later, on moving day, the phone rang.');
      case 51:
        if(from===50 && has(50) && band(19)!==0)return t('테이프를 찾으러 간 날 옛 동료가 여행 사진을 보여 줬다. 집에 오자마자 비행기 표를 샀다.','My old co-host showed me some travel pictures. That evening I booked a flight.');
        if(band(19)===0)return t('스무 살에 차비를 모으려고 만든 통장을 깼다. 비행기 표를 사고도 돈이 남았다.','I used my old travel savings to buy a plane ticket.');
        if(from===49)return t('이웃이 고양이 밥을 챙겨 주겠다고 했다. 미뤄 두었던 비행기 표를 끊었다.','I asked a neighbor to feed the cat and booked my first trip abroad.');
        if(from===46) {
          if(band(46)===0)return t('비에 젖은 짐은 다음 장날 다 팔았다. 그날부터 모은 여행비로 첫 비행기 표를 샀다.','I dried everything and sold it the next weekend. Five years later my travel fund was ready.');
          if(band(46)===1)return t('장날마다 국수 한 그릇 값씩 모았다. 오 년 만에 처음으로 비행기 표를 샀다.','Every market day I put aside the price of a bowl of noodles. It finally paid for a flight.');
          return t('빈 수레를 끌고 오던 날부터 장터에서 번 돈을 모았다. 비행기 표를 사고도 조금 남았다.','Since that first empty cart I’d saved my market money. I had change left over after buying a ticket.');
        }
        return t('휴가 때마다 짐을 쌌다 풀기만 했다. 올해는 비행기 표부터 샀다.','This time I marked out my vacation first. I’d postponed this trip for years.');
      case 53:
        return t('열여섯 살 때 함께 밴드를 하던 친구들이 다시 모였다. 공연장은 그때 그 창고 바로 옆이다.','The band from when I was sixteen got back together for one night near our old shed.');
      case 54:
        if(from===49 && scene<0)return t('고양이 밥을 챙겨 주는 이웃이 수영장에 다닌단다. 나도 같은 반에 등록했다.','The neighbor who fed the cat took swimming lessons. I signed up for the same class.');
        if(from===51&&band(51)===1)return t('바다 사진을 들여다보다 수영을 배워 보기로 했다.','Looking at the pictures of the sea, I decided to learn to swim.');
        if(from===53)return t('공연 때 한 곡만 쳐도 숨이 찼다. 그 뒤로 매주 두 번씩 수영을 배운다.','One song left me breathless. A month later I took up swimming.');
        return t('집 근처에 수영장이 생겼다. 넉 달을 기웃거리다 마침내 저녁반에 등록했다.','A pool opened on my way home. I walked past it for four months before signing up.');
      case 55:
        if(band(51)===0)return t('비행기를 놓친 뒤로 여행은 한동안 접어 뒀다. 오늘은 열아홉에 그려 둔 길을 걸어 볼 참이다.','After missing that flight I put travel aside for a while. This time I’d go on foot.');
        return t('예전에 살던 집 앞에서 출발해 바다까지 걸어 보기로 했다. 지도는 오래전부터 준비해 뒀다.','I finally set out on foot, with a bottle of water and an old sheet of paper.');
      case 57:
        if(from===49&&scene<0)return t('고양이 밥그릇이 하나 늘었다. 새로 이사 온 옆집 문 앞에도 한 그릇이 놓여 있다.','Another bowl by the gate. The neighbor who just moved in must be feeding the cat too.');
        if(from===54)return t('수영을 마치고 집에 올 때면 옆집에서도 어김없이 현관문 열리는 소리가 났다.','When I got home from swimming, the light next door came on with mine.');
        if(from===55)return t('지도를 들고 길을 나선 뒤로 아침마다 산책을 한다. 며칠 전 옆집 대문에 새 문패가 달렸다.','While I was away, someone moved into the empty place next door.');
        return t('지난봄 옆집에 새 이웃이 들어왔다. 몇 달이 지나도록 얼굴 한 번 못 봤다.','Last spring a light came on next door after years of darkness.');
      case 59:
        return t('매달 한 권씩 돌려 읽은 책이 방 하나를 가득 채웠다.','The little group by the shop window grew. So did the books, until they filled a room.');
      case 61:
        if(from===57)return t('옆집에서 가구 경매장에 같이 가자고 했다. 마침 식탁 의자 하나가 자꾸 삐걱거렸다.','My neighbor invited me to a furniture auction. One of my kitchen chairs had started to wobble.');
        return from===59?t('도서관에 의자가 모자라 중고 가구 경매장에 나왔다.','Our library needed a good reading chair. I went to an auction.')
          :t('식탁 의자가 자꾸 기울었다. 이웃이 주말마다 열리는 중고 가구 경매장을 알려 줬다.','My kitchen chair had a wobble. Looking for a new one led me to a furniture auction.');
      case 63:
        return t('이삿날 골목에 내놓은 소파를 이웃들과 고쳐 가며 스물네 해나 썼다.','For twenty-four years my neighbors and I kept patching up the sofa I left in the alley on moving day.');
      case 64:
        if(from===61 && scene<0)return t('경매장에 옛 극장 의자가 나왔다. 그 의자들을 바꾸고 극장이 다시 문을 연단다.','Seats from the old cinema went up for auction. They were putting new ones in for the reopening.');
        if(from===63||from===57)return t('이웃들끼리 한 달에 한 번은 저녁 영화를 같이 보기로 했다.','The neighbors decided to see a film together once a month.');
        return t('몇 년째 문을 닫았던 동네 극장에 새 포스터가 붙었다.','The old cinema was showing its first film after years in the dark.');
      case 66:
        if(band(59)===0)return t('비가 올 때마다 도서관 책을 옮겨야 했다. 올봄에야 책방과 살림집 지붕을 한꺼번에 손봤다.','After years of moving books out of the rain, we fixed the roofs of the shop and the house this spring.');
        if(from===57 && band(57)===2)return t('빈 반찬통을 들고 온 이웃이 천장의 물 얼룩을 보고는 지붕을 고칠 사람을 소개해 줬다.','My neighbor noticed the leak while returning a dish and found me a roofer.');
        return t('해마다 천장의 물 얼룩이 커졌다. 올여름엔 큰맘 먹고 지붕을 고쳤다.','The palm-sized stain on the ceiling grew with each rainy season.');
      case 67:
        return t('이웃 한 분이 이사를 가면서 누렇게 바랜 사진 한 장을 내게 주셨다.','A neighbor moving away handed me a faded print.');
      case 68:
        if(from===66&&band(66)===2)return t('옥상 평상에서 내려다본 동네를 계절마다 찍었다. 이웃들이 사진을 걸 곳까지 구해 왔다.','I photographed the street from the roof each season. My neighbors found a place to hang the prints.');
        if(from===63)return t('골목 소파에 앉은 이웃들을 찍다 보니 작은 전시장 하나를 채울 만큼 사진이 모였다.','I’d taken enough portraits of the neighbors on our sofa to fill a gallery.');
        if(scene===13)return t('창가에 걸어 둔 바다 사진을 본 친구가 작은 전시장을 소개해 줬다.','A friend saw the prints in my window and put me in touch with a gallery.');
        if(scene===16 && prev.alternate)return t('지도에 없는 길에서 찍어 온 들꽃 사진으로 전시장 벽 하나를 채웠다.','The wildflowers I photographed off the map now filled a gallery wall.');
        if(scene===16)return t('해마다 같은 강가에서 찍은 사진으로 전시장 벽 하나를 채웠다.','Year after year at the same river. My pictures filled a gallery wall.');
        if(from===67)return t('이웃들과 고양이 사진을 고르던 날, 내가 찍은 동네 사진도 한번 걸어 보자는 얘기가 나왔다.','Sorting pictures with the neighbors became a solo show.');
        if(has(32))return t('사진관에서 손님을 기다리며 찍어 둔 골목 사진으로 첫 전시를 열었다.','After years behind a studio camera, I chose my own prints for a gallery.');
        return t('서랍 속 사진을 한 장씩 꺼내 보던 친구가 작은 전시장을 소개해 줬다.','A friend leafing through my photographs put me in touch with a little gallery.');
      case 72:
        if(scene===17)return t('매일 지나던 교실에 들어가 연필 깎는 일을 거들었다. 어느새 내 반도 생겼다.','I went in to help sharpen pencils. Before long, I had a class of my own.');
        if(scene===22)return t('아이들에게 책을 읽어 주던 부모님들과 야학을 열었다. 첫 수업을 맡은 게 엊그제 같은데 벌써 졸업식이다.','The parents from story hour and I started a night school. My first class graduates today.');
        if(from===64 && scene<0)return t('극장 게시판에서 야학 선생님을 구한다는 쪽지를 봤다. 그때 맡은 반이 오늘 졸업한다.','A notice at the cinema asked for night school teachers. My first class graduates today.');
        if(has(47))return t('아이들 연극을 돕다가 동네 야학에서 어른들에게 글을 가르치게 됐다.','Helping with plays led me to teach adults to read at night school.');
        if(from===68)return t('전시회에 오신 분이 야학에서 한글을 가르쳐 보지 않겠냐고 하셨다. 벌써 네 해가 지났다.','A teacher who came to my show asked if I’d help out at night school.');
        if(from===59)return t('도서관에서 만난 분들에게 저녁마다 한글을 가르쳤다. 오늘은 졸업장을 드리는 날이다.','I started teaching evening classes for readers I’d met at the library.');
        return t('저녁 시간이 넉넉해져 동네 야학에서 글을 가르쳤다. 오늘 첫 제자들이 졸업한다.','With evenings free I taught at night school. Today my first class graduates.');
      case 'box': {
        const [age,good]=s.bonus;
        if(age===24)return good
          ?t('첫 월급날 쓴 쪽지가 상자에 붙어 있다. ‘일흔넷에도 국수는 곱빼기로 먹을 것.’','My first payday note to myself. “Still order the large bowl of noodles at 74.”')
          :t('첫 월급으로 고친 카메라를 꺼냈다. 가방 바닥에 납작한 상자가 하나 남았다.','I took out the camera I’d fixed on my first payday. A flat box lay at the bottom of the bag.');
        if(age===27)return good
          ?t('책방 창가에 처음 모인 날부터 써 온 수첩이다. 표지에 셋이 돌아가며 이름을 썼다.','Here was the notebook from our first book club meeting. All three signatures were on the cover.')
          :t('책방을 열던 해에 챙겨 둔 상자다. 안에서 달그락 소리가 나자 무슨 물건인지 바로 알았다.','The box from my first day at the shop rattled. I was laughing before I got the lid off.');
        if(age===32)return good
          ?t('사진관을 연 첫해에 쓴 장부다. 손님 이름 옆에 아기들 낮잠 시간까지 적어 놨다.','My first year at the studio. Beside the names, I’d even written down the babies’ nap times.')
          :t('이삿짐을 쌀 때마다 맨 먼저 챙긴 길쭉한 꾸러미다. 종이를 감아 둔 끈이 손만 대도 바스러졌다.','This was always the hardest thing to pack on moving day. Today I untied the string.');
        return good
          ?t('팀장이 되던 해에 맞춘 명함이다. 그 많은 걸 다 돌리고 한 장 남았다.','On the day I made team leader I got a whole box of cards. I handed out all but one.')
          :t('책상을 정리하며 챙겨 둔 상자다. 뚜껑을 여니 내 이름이 맨 먼저 보였다.','I opened the box I’d filled while tidying my desk. The first thing I saw was my name.');
      }
      case 76:
        return has(38)?t('할머니가 새벽마다 빵을 굽던 나이가 됐다. 생일 전날 밤, 동생의 빵집에 도착했다.','I was Grandma’s age that summer. I got to my sister’s bakery the night before my birthday.')
          :t('어느새 나도 그때 할머니 나이다. 동생이 바닷가에 낸 빵집에서 생일 아침을 맞았다.','At Grandma’s age, I woke on my birthday in my sister’s bakery by the sea.');
      case 78:
        if(has(37))return t('이삿날 비에 젖었던 편지다. 봉투에 물 자국이 아직도 남아 있다.','The envelope still bore a tide mark from that rainy moving day.');
        return t('이삿짐을 쌀 때마다 따로 챙긴 봉투가 있다. 아홉 살 때 붙인 테이프는 누렇게 삭았다.','For sixty-nine years the letter I wrote at nine moved from house to house with me.');
      case 80:
        if(band(45)===0)return t('냉면집을 잘못 찾았던 일이 생각나 어젯밤엔 둘이 사진관 주소부터 맞춰 봤다.','After that mix-up over the noodle shops, we checked the studio address last night.');
        if(band(32)===0)return t('내 가게는 없어진 지 오래다. 단짝과 졸업사진을 찍었던 사진관은 아직 그 자리에 있었다.','My studio was long gone. I could still find the spot where we’d taken our graduation photo.');
        return young?t('사진관 창가에 걸려 있던 두 할머니가 생각났다. 오늘은 우리가 팔짱을 끼고 사진을 찍을 차례다.','I remembered the two old friends in the studio window. Today it was our turn to pose arm in arm.')
          :t('열세 살 때 졸업사진 뒤에 적어 둔 날이다. 카메라를 들고 그 사진관을 찾아갔다.','The date we’d written on our school photo had arrived. I took the camera back to that studio.');
      case 82:
        if(band(50)===0)return t('첫 방송을 한 지 꼭 육십 년. 둘이 다시 생방송에 나왔다. 이번엔 재생 버튼이 잘 눌린다.','Sixty years after our first show we were live again. This time the play button worked.');
        return has(50)?t('첫 방송을 한 지 꼭 육십 년. 둘이서 그때 찾은 테이프를 들고 다시 생방송에 나왔다.','Sixty years to the day. We went back on air with the tape we’d reclaimed from lost and found.')
          :t('첫 방송을 한 지 꼭 육십 년. 방송국에서 그날 녹음을 들려 달라며 우리 둘을 초대했다.','Sixty years after our first show, the station invited us back to play the tape on air.');
      case 'last': {
        const lastPage=Paths.returnHome(s,lang);
        if(lastPage)return lastPage;
        if(s.miss){
          const memory=finalMemory(s,item,lang);
          if(memory)return memory;
          return [
            t('오래된 사진을 정리하다가 반으로 접힌 도화지 한 장을 주웠다.','As I sorted the old photos, a folded sheet of drawing paper fell out.'),
            t('사진첩이 자꾸 벌어져서 서랍에 남아 있던 초록 털실로 묶었다.','The album was bulging. A piece of old green yarn held it shut.'),
            t('사진첩 속 세 살짜리가 냄비를 두드리고 있다. 혹시나 하고 부엌 서랍을 열었다.','There I was at three, banging on a pot. On a hunch I opened the kitchen drawer.')
          ][item]||t('오늘은 사진첩을 맨 앞부터 펼쳤다.','I turned to the first page of my album.');
        }
        const end=band(s.goal);
        if(s.id===2 && band(22)===0)return t('첫 방송 테이프를 틀었다. 아무 소리도 없는 삼십 분 동안 사진첩을 한 장씩 넘겼다.','I played our first tape. For thirty quiet minutes I turned the pages of my album.');
        if(s.id===0 && end===0)return t('휴대폰으로 찍은 그림자 사진을 인화했다. 졸업사진 옆에 붙이려고 사진첩을 펼쳤다.','I printed a picture of our shadows for the space next to our graduation photo.');
        return [
          t('단짝과 찍은 사진 두 장을 나란히 붙이고 사진첩을 처음부터 다시 봤다.','I put our two photos side by side, then turned back to the start of the album.'),
          t('동생이랑 빵을 굽던 사진을 찾다가 앨범 맨 앞장까지 거슬러 올라갔다.','Looking for a picture of us baking, I came across a photo from when I was three.'),
          t('첫 방송 테이프를 틀어 놓고 사진첩을 넘겼다. 오늘은 맨 앞장부터.','With our first tape playing, I opened the album to a photograph of me at three.'),
          t('아홉 살 때 쓴 편지를 사진첩에 끼우다 맨 앞장까지 넘겨 봤다.','I opened my album to put the letter away and found a picture of my younger self.')
        ][s.id];
      }
      default:return '';
    }
  }
  // Keep the long stretches of adulthood playable too. A quiet year has no die cost.
  const snapshots=[
    ['암실에서','사진관에서 일한 지도 어느덧 몇 해가 지났다. 아직도 인화지에 얼굴이 떠오를 때면 숨을 죽인다.',
      'In the darkroom','After years in the darkroom I still hold my breath when a face appears on the paper.'],
    ['옆자리','옆자리 신입에게 서류 쓰는 법을 알려 줬다. 나도 첫날엔 꼭 저 칸을 비워 두고 냈다.',
      'The next desk','Today I took the new hire through the same papers somebody had spread out for me on my first day.'],
    ['점심 한 시간','회사 옆에 작은 공원이 생겼다. 점심시간이면 도시락을 들고 저 나무 밑으로 간다.',
      'Lunch hour','They put a park next to my first office. At noon my lunch box and I have a tree to ourselves.'],
    ['책갈피','가을마다 책방 문으로 은행잎이 날아들었다. 단골들은 한 장씩 책에 끼워 갔다.',
      'Bookmarks','Every autumn ginkgo leaves blew in through the shop door. Regulars took them home inside their books.'],
    ['골목 사진사','손님 사진을 찍지 않는 날엔 동네를 찍었다. 같은 골목도 해마다 간판 한두 개가 바뀌었다.',
      'Street portraits','Between sittings I photographed the neighborhood. A shop sign or two changed every year.'],
    ['창가 자리','내가 이 자리에 왔을 때는 잎이 두 장이었다. 이젠 잎 하나가 내 손보다 크다.',
      'Window seat','The first leaf to unfurl in my care is bigger than my hand now.'],
    ['창문에 비친 얼굴','버스를 타자마자 졸던 시절이 있었다. 요즘은 차창에 하나씩 켜지는 저녁 불빛을 세며 간다.',
      'The window seat','I used to fall asleep as soon as I got on. Now I watch the lights come on, one by one.'],
    ['동네 게시판','일요일마다 시장에 갔다. 골목 어귀 게시판을 읽다 보면 장 볼 일을 자꾸 잊었다.',
      'At the market','I went to market on Sundays. The neighborhood notices by the gate often made me forget the groceries.'],
    ['잊고 있던 얼굴','서랍에서 단짝과 찍은 졸업사진을 찾았다. 전화번호는 잊었는데 그 애 생일은 아직 외우고 있었다.',
      'An old face','I found our picture in a drawer. I’d forgotten her phone number, but I still knew her birthday by heart.'],
    ['창가의 화분','이사 오던 날엔 화분 하나면 됐다. 이젠 창문을 열려면 화분 세 개를 먼저 내려놔야 한다.',
      'A full windowsill','When I moved in, I had one plant. Now I have to lift three pots off the sill just to open the window.'],
    ['수요일 저녁','합창 연습이 끝나면 늘 한 정거장을 걸었다. 집에 닿을 즈음엔 노래 하나가 다 끝났다.',
      'Wednesday nights','After choir I walked the last stop home. It was exactly one song long.'],
    ['수레바퀴','주말 장터를 드나들던 수레에 새 바퀴를 달았다. 덜컹거리는 소리가 사라지니 골목이 퍽 조용했다.',
      'A new wheel','I put a new wheel on my old market cart. Without the clatter, the street sounded surprisingly quiet.'],
    ['해가 드는 계단','저녁마다 같은 계단에 나와 앉았더니 노란 녀석이 내 자리를 조금 비워 주기 시작했다.',
      'A sunny step','After a few seasons of sharing the step, the ginger cat started saving me a spot.'],
    ['비스듬한 바다','창가에 걸어 둔 사진 속 바다가 연해졌다. 수평선은 여전히 왼쪽으로 기울어 있다.',
      'A crooked sea','I hung my travel pictures across the window. All those shots and not one straight horizon.'],
    ['수영을 마치고','수영장에서 사귄 친구와 마지막 한 바퀴를 마쳤다. 오늘은 내가 바나나 우유를 살 차례다.',
      'After swimming','On my last lap my friend would be waiting for me. My turn to buy the banana milk today.'],
    ['문턱의 저녁','이웃과 반찬을 나눈 지 몇 해가 흘렀다. 이젠 어느 집 그릇인지 뚜껑을 맞춰 봐야 안다.',
      'Two kitchens','After years of passing dishes across the hall, matching lids was our only way to tell whose bowl was whose.'],
    ['산책길','일요일이면 사진기를 들고 강가를 걸었다. 같은 자리에도 철마다 다른 꽃이 피었다.',
      'Close to home','When I couldn’t get away I took my camera down to the river. Something different bloomed at my feet each season.'],
    ['늦은 교실','저녁마다 돌아오는 길에 불 켜진 교실이 있었다. 내 또래의 학생들이 연필을 쥐고 글을 썼다.',
      'A classroom at dusk','On the way home I passed a lit classroom. People my age sat there, learning to write.'],
    ['사진 뒷면','사진들을 연도순으로 늘어놓다가 단짝과 찍은 한 장을 뒤집었다. 약속 날짜는 그 애 글씨였다.',
      'On the back','I put my pictures in order. The date on the back of our school photo was in my best friend’s hand.'],
    ['손이 기억하는 일','혼자서 빵을 구워도 반죽을 꼭 반으로 나눈다. 동생과 한 덩이씩 맡아 치대던 버릇이다.',
      'My half','I kneaded dough for the first time in years. My hands still knew the weight of my half.'],
    ['테이프 한 면','옛 동료와 통화할 때마다 첫 방송 얘기가 나온다. 전화를 끊고 보면 꼭 그 방송만큼 시간이 흘러 있다.',
      'Side A','When my co-host called, we always got to talking about our first show. A whole side of a tape would have run out by then.'],
    ['오래된 봉투','손때 묻은 봉투를 새 서랍에 옮겨 넣었다. 이제는 안경을 써야 겉에 적힌 날짜가 보인다.',
      'The envelope','I moved the yellowing letter to a new drawer. I need glasses now to read the date on the front.'],
    ['낮은 자리','앉았다 일어날 때마다 삐걱대는 의자에 담요를 덮었다. 여기서 동네 아이들에게 책을 읽어 줬다.',
      'A chair by the window','I draped an old blanket over my creaky chair. This was where I read to the children on our street.'],
    ['골목의 꽃','멀리 가는 대신 동네에서 사진을 찍었다. 몸을 조금만 숙여도 처음 보는 꽃이 있었다.',
      'At my feet','I started taking photographs closer to home. All I had to do was bend down to find a flower I’d never seen.'],
    ['다시 비가 온다','대문 앞에 또 작은 강이 흘렀다. 이번엔 누가 띄웠을까. 흰 배 한 척이 내 발치에 와 닿았다.',
      'Rain again','A river ran by the gate again. Who had launched this one? A white boat came to rest at my feet.'],
    ['한 상자씩','책을 한 상자씩 이웃에게 내주었다. 가끔 책이 그리우면 그 집에 놀러 갔다.',
      'A box at a time','I gave my books to neighbors, a box at a time. When I missed a book, I paid its new owner a visit.'],
    ['빈 여백','사진첩 여백에 이름을 적기 시작했다. 한 사람의 이름을 적으면 그 옆 사람까지 기억났다.',
      'In the margins','I began writing names in the margins of my album. One name always brought back the person beside it.']
  ];
  const alternatives={
    2:['월급의 행방','카메라 수리비로 첫 월급을 다 쓴 다음 날부터 도시락을 쌌다. 반찬 솜씨가 제법 늘었다.',
      'A saving habit','I started packing lunch when my first paycheck went on a camera repair. The habit stuck.'],
    4:['가벼운 가방','사진관을 정리하고 한동안 사진기를 들지 않았다. 어느 봄날, 골목 끝에 꽃이 폈다.',
      'Out again','After closing the studio I put the camera away. Then one spring the end of my street came into bloom.'],
    5:['옮겨 심는 날','직함은 몇 년째 그대로다. 그새 책상 위 화분은 세 번이나 더 큰 걸로 갈아 줬다.',
      'Repotting','My job title stayed put. The plant on my desk outgrew three pots.'],
    13:['다시 산 표','비행기를 놓친 뒤로 몇 해를 망설이다 다시 표를 샀다. 이번에는 바다를 찍어 왔다.',
      'Another ticket','Years after I missed that flight I bought another ticket. This time I brought home pictures of the sea.'],
    16:['지도 밖에서','지도에 없던 길을 하나씩 걸었다. 다녀온 곳마다 사진첩에 풀꽃이 한 송이씩 늘었다.',
      'Beyond the map','I walked the paths my map had missed. Every new trail added another wildflower to the album.']
  };
  function choosePhoto(s,base,to,part) {
    if(globalThis.Bonds.isEvent(base,s))return 16;
    if(part){
      if(base===24||base===27)return to===45?8:7;
      if(base===39)return 16;
      return 23;
    }
    if(base<24)return to===32?0:1;
    if(base===24)return 2;
    if(base===27)return 3;
    if(base===32)return 4;
    if(base===35)return 5;
    if(base===37||base===38)return 6;
    if(base===39)return 9;
    if(base===42)return 10;
    if(base===45||base===47||base===50)return s.origin.growth.years?.some(y=>y.image===7)?16:7;
    if(base===46)return 11;
    if(base===49)return 12;
    if(base===51&&s.history.find(r=>r.age===51)?.band!==2)return 13;
    if(base===54)return 14;
    if(base===57)return 15;
    if(base===61)return 22;
    if(base>=76)return s.origin.growth.winter?25+(s.seed>>>8)%2:24+(s.seed>>>8)%3;
    if(base>=64&&to!=='last')return [18,19,20,21][s.id];
    if(to===72)return 17;
    if(base>=59)return 23;
    return 16;
  }
  function next(s,lifted=false) {
    const g=s?.origin?.growth;
    if(!g || s.origin.page!=='play' || s.job==null || !['ready','done'].includes(s.stage))return null;
    const end=s.stage==='done'?s.last:s.age;
    const to=!lifted&&s.bonus&&s.last>=74&&end>=74?'box':s.stage==='done'?'last':s.age;
    const dest=to==='box'?74:end;
    const base=previous(s,to,lifted).age;
    const from=Math.max(base,g.years?.at(-1)?.age||0);
    const work=Paths.moment(s,from,dest);
    const event=globalThis.Bonds.moment(s,from,work?.age??dest)||work;
    const span=(event?.age??dest)-from;
    // A late first encounter can otherwise cut straight from starting
    // work to a different decade. Use an unoccupied year at the job.
    const workYear=s.offers[s.job];
    if(s.road?.people===2&&from>=23&&from<workYear&&span>6&&(workYear===32||workYear===35)){
      return {age:from+Math.round(span/2),from,image:workYear===32?0:1};
    }
    // Slip a teenage memory into a free gap without moving any die,
    // interrupting a short conversation, or using the hidden lifespan.
    if(s.stage==='ready'&&g.teen&&from>=34&&from<=57&&span>=4&&span<=10&&
      !g.years?.some(y=>y.school)){
      const age=from+2+((s.seed>>>13)%(span-3));
      return {age,from,cause:15,school:g.teen,choice:g.picks[15]||0};
    }
    if(s.stage==='ready'&&g.club&&from>=57&&from<=69&&span>=4&&span<=10&&
      !g.years?.some(y=>y.club)){
      const age=from+2+((s.seed>>>18)%(span-3));
      return {age,from,cause:17,club:g.club,choice:g.picks[17]||0};
    }
    if(span<=10)return event;
    const age=from+Math.round(span/Math.ceil(span/10));
    const job=s.road?.job;
    if(job<6&&g.years.at(-1)?.path===job&&g.years.at(-1).age===from)return {age,from,path:40+job,cause:from};
    const used=i=>g.years?.some(y=>y.image===i);
    let image=choosePhoto(s,base,to,from!==base && g.years.at(-1).path==null);
    if(s.road && !globalThis.Bonds.isEvent(base,s) && (base===24 || (base===27&&s.road.job===3) || (base===35&&s.road.job===9)))image=7;
    if(used(image))image=[7,16,23,26].find(i=>!used(i));
    const alternate=!!alternatives[image] && (base===55 ||
      (image!==16 && s.history.find(r=>r.age===base)?.band===0));
    return {age,from,image,alternate};
  }
  function snapshot(r,lang) {
    const {age,image:i,alternate}=r;
    if(r.club)return {kind:'memory',age,time:gap(age-r.from,lang),...globalThis.Growing.reunion(r,lang)};
    if(r.school)return {kind:'memory',age,time:gap(age-r.from,lang),...globalThis.Growing.keepsake(r,lang)};
    if(r.bond)return {kind:'memory',age,time:gap(age-r.from,lang),...globalThis.Bonds.print(r,lang)};
    if(r.path!=null)return {kind:'memory',age,time:gap(age-r.from,lang),...Paths.picture(r,lang)};
    const row=alternate?alternatives[i]:snapshots[i];
    const side=lang==='en'?2:0;
    return {kind:'memory',age,title:row[side],text:row[side+1],
      time:gap(age-r.from,lang),src:[['years','afternoons','autumn'][Math.floor(i/9)],Math.floor(i%9/3),i%3]};
  }
  function turn(s,lifted) {
    const photo=next(s,lifted);
    if(!photo)return false;
    (s.origin.growth.years??=[]).push(photo);
    return true;
  }
  function list(s,lang) {
    return (s.origin?.growth?.years||[]).map(r=>snapshot(r,lang));
  }
  function read(s,target,lang,lifted=false) {
    const start=previous(s,target,lifted);
    const from=Math.max(start.age,s.origin?.growth?.years?.at(-1)?.age||0);
    const diff=start.age+start.diff-from;
    const time=globalThis.Bonds.time(s,target,lang)||(diff===1&&target<=21?'':gap(diff,lang));
    return {text:Paths.arrival(s,target,lang)||write(s,target,lang,start.age),time,from,diff};
  }
  // Follow the event that actually brought the player here. A passing
  // recollection in the next line can point to a different, older print.
  function reference(s,lang){
    const g=s.origin?.growth;
    if(s.age===18&&g?.club&&g.through>=17)return 17;
    if(s.kind==='bond'){
      if(globalThis.Bonds.reunion(globalThis.Bonds.slot(s,s.age))&&s.origin?.walk?.reach)
        return globalThis.Meetings.photoAge(s);
      return globalThis.Bonds.source(s,s.age)?.age;
    }
    if(s.kind==='base'){
      const cause=Paths.source(s,s.age);
      if(cause)return cause.age;
      if(s.age===12&&g?.summer&&g.through>=11)return 11;
      if(s.age===16&&g?.teen&&g.through>=15)return 15;
      if(s.age===19&&g?.club&&g.through>=17)return 17;
      if(s.age===27&&s.history.some(r=>r.age===21&&r.band===0))return 21;
    }
    const prior=globalThis.Story.prior(s,s.age,s.kind);
    if(prior)return prior.age;
    if(globalThis.Childhood.recall(s,lang))return 3;
  }
  // Rebuild the arrival as it was at the time. Later years must not leak into a photo.
  function recall(s,r,lang,lifted=false) {
    if(!s.origin?.growth||r.src)return null;
    const g=s.origin.growth;
    const then={
      ...s,age:r.age,kind:r.kind,
      history:s.history.filter(p=>p.age<r.age),
      origin:{...s.origin,growth:{...g,through:Math.min(g.through,r.age-1),
        years:(g.years||[]).filter(y=>y.age<r.age)}}
    };
    return read(then,r.age,lang,lifted&&r.age>74);
  }
  globalThis.Passages={read,recall,reference,next,snapshot,list,turn};
})();
