(() => {
'use strict';
const ko = {
  groups: [
   [
    [5,"유치원 연극","인사하려고 고개를 숙이자 왕관이 목까지 쑥 내려왔다.","왕 이름이 생각나지 않아서 내 이름을 댔다. 맨 뒷줄에서 아빠가 대답했다.","집에 가는 길에도 왕관을 쓰고 걸었다. 대문을 지날 때만 고개를 숙였다.","행복"],
    [7,"학예회","대사가 생각 안 나서 절을 했다. 그래도 안 나서 한 번 더.","대사를 다 외워서 다행이다. 대본을 거꾸로 들고 있었다!","객석에서 엄마 목소리가 먼저 들렸다. “엄마, 그거 내 대사잖아!”","행복"],
    [10,"여름 정전","콘 끝에서 아이스크림이 뚝뚝 떨어졌다. “왜 내 것만 녹아?”","숟가락 네 개를 챙겼다. “가운데부터 퍼 먹으면 반칙이야.”","아이스크림을 먹다 말고 다 같이 하늘을 봤다. 별똥별이 옥상 위로 길게 지나갔다.","관계"],
    [12,"운동회","뒤에서 누가 내 신발을 주워 가라고 소리쳤다. 그냥 한 짝만 신고 끝까지 뛰었다.","앞에 셋, 뒤에 셋. 결승선에서 기다리던 짝꿍이 날 보더니 “딱 가운데네!”","내가 제일 먼저 결승선을 넘었다. 허리에 감긴 빨간 띠가 한참을 펄럭였다.","행복"]
   ],
   [
    [14,"동전 지갑","수레 밑에 빨간 게 보였다. 지갑인 줄 알았는데 빈 붕어빵 봉투였다.","지갑을 주워 들고 뛰어갔지만 아주머니는 보이지 않았다. 모퉁이 파출소에 맡겼다.","저만치 가던 아주머니를 불러 세웠다. 지갑을 받아 든 아주머니가 붕어빵을 한 봉지나 사 주셨다.","재산"],
    [16,"창고 밴드","시작하자마자 북채가 손에서 날아갔다. 애들이 일제히 창고 문 쪽을 봤다.","처음으로 한 곡을 끝까지 맞췄다. 연주를 멈추고도 천장에 매달린 전등은 한참 더 흔들렸다.","옆집 창문이 열려서 치다 말았는데, “한 번 더 해 봐!”","관계"],
    [19,"입시","불합격 통지서를 뒤집었다. 바닷가에 작은 집을 한 채 그리고 우리 집에서 거기까지 길을 이었다.","합격증을 냉장고에 붙였다. 그날 밤 나는 물을 일곱 잔이나 마셨다.","‘장학금’ 석 자에 엄마가 울음을 터뜨리셨다. 그다음 줄은 내가 읽었다.","행복"],
    [21,"야간 버스","기사님이 깨워 주셨다. 창밖엔 불 꺼진 버스들이 줄지어 서 있었다.","막차에 겨우 올라탔다. 자리에 앉고도 두 정거장을 더 가서야 숨이 돌아왔다.","“학생, 이거 어제 두고 갔지?” 운전석 옆에 내 장갑 한 짝이 가지런히 놓여 있었다.","관계"]
   ],
   [
    [24,"첫 월급날","월급을 받자마자 밀린 카메라 수리비부터 냈다. 셔터를 눌러 봤다. 참 비싼 소리다.","적금은 내일부터 빠져나간다. 오늘 저녁은 내가 살까?","보너스 봉투도 받았다. 국수 시키다 말고 “아, 곱빼기로요.”","재산"],
    [27,"골목 책방","첫 손님은 화장실만 쓰고 가셨다.","첫 손님이 선물로 줄 책이라며 포장을 부탁하셨다. 리본을 세 번이나 고쳐 맸다.","첫날 손님 두 분과 창가에 앉아 책 얘기를 했다. 다음 달엔 셋이 같은 책을 읽기로 했다.","재산"],
    [32,"사진관","손님이 없어 첫겨울을 못 넘겼다. 사진관을 정리하고 내 이름이 적힌 간판만 들고 왔다.","두 달 전에 오셨던 할머니가 문을 여셨다. “지난번처럼만 찍어 줘요.” 첫 단골이다.","주말 예약이 꽉 찼다. “아기는 몇 시쯤 낮잠을 자요?”","재산"],
    [35,"인사 발표","승진 명단을 끝에서부터 다시 읽었다. 내 책상에만 낡은 명패가 그대로였다.","직급은 그대로고 월급은 조금 올랐다. 엄마한테는 뒤쪽 얘기부터 했다.","후배가 “팀장님” 하고 불러서 뒤를 돌아봤다. 내 뒤엔 아무도 없었다.","재산"]
   ],
   [
    [39,"이삿날","다리를 다 떼어 내도 소파가 현관을 통과하지 못했다. 결국 골목에 두고 들어왔다.","상자마다 방 이름을 써 놨다. 부엌만 여섯 상자다.","“이사 오셨죠? 짜장면부터 드세요.”","관계"],
    [42,"합창단","한 마디 일찍 노래를 시작했다. 강당 가득 내 목소리만 울렸다.","몇 번째 줄인지 헷갈릴 때마다 옆 사람 입 모양을 봤다. 마지막 음은 딱 맞았다.","독창을 맡았다. 집에 오는 길에 가로등 하나 지날 때마다 그 대목을 불러 봤다.","행복"],
    [46,"주말 장터","물건을 다 펼치자마자 소나기가 왔다. 한 푼도 못 벌고 돗자리만 빨아 왔다.","동전을 다 세고 나니 딱 국수 한 그릇 값이었다.","다 팔았다. 올 때 덜컹대던 수레가 이렇게 조용하다니.","재산"],
    [49,"동네 길고양이","잠깐 일어난 사이에 내 방석을 차지했다. “나 어디 앉아?”","내 옆에 와서 털을 고른다. 어제보다 한 뼘쯤 가까이 앉았다.","무릎 위에서 처음 골골 소리가 났다. 발끝이 저려 올 때쯤 녀석이 잠들었다.","관계"]
   ],
   [
    [51,"첫 비행","탑승구에 도착하니 비행기가 막 뜨고 있었다. 유리창에 이마를 대고 비행기가 점이 될 때까지 지켜봤다.","바다를 열두 장이나 찍었다. 열두 장 모두 수평선이 왼쪽으로 기울었다.","오로라를 한 번만 더 보고 들어가 자려고 했다. 그러다 날이 샜다.","행복"],
    [54,"저녁 수영","탈의실에서 미끄러졌다. 발목보다 먼저 주위를 살폈다.","물 위에 가만히 누웠다. 천장 불빛이 깜빡일 때마다 나도 눈을 한 번씩 감았다.","손끝에 차가운 타일이 닿았다. 중간에 발을 한 번도 안 딛고 건너온 건 처음이다.","행복"],
    [57,"벽 너머 이웃","문에 쪽지가 붙었다. “밤엔 의자 좀 들어서 옮겨 주세요.”","현관 앞에서 처음 마주쳤다. 둘 다 인사도 하기 전에 쓰레기봉투부터 등 뒤로 감췄다.","옆집에서 떡을 주셨다. 빈 통에 오이무침을 담아 돌려드렸더니 이번엔 전이 담겨 왔다.","관계"],
    [61,"경매장의 의자","의자보다 수수료가 더 비쌌다. 돌아오는 길에 몇 번이나 영수증을 펴 봤다.","앉아 보니 오래전부터 내가 쓰던 의자처럼 등받이가 딱 맞았다.","의자 밑에 빛바랜 지폐가 한 장 붙어 있었다. 숨을 죽이고 모서리부터 살살 뗐다.","재산"]
   ],
   [
    [64,"동네 극장","마지막 장면에서 필름이 씹혔다. “그래서 둘이 만나요?”","불이 켜지고도 한참 박수를 쳤다. 마지막 두어 번은 나 혼자 쳤다.","옆자리 분이 감독이란다. 아까 졸던 거 보셨으려나.","행복"],
    [66,"지붕 수리","고친 자리 바로 옆에서 물이 똑똑 떨어졌다. 대야를 한 뼘 옮겼다.","아침에 나가 보니 골목이 온통 젖어 있었다. 밤새 비가 왔다고?","수리비가 좀 남아 옥상에 평상을 놨다. 차는 이제 여기서 마셔야지.","재산"],
    [68,"첫 개인전","관객은 한 명. 엄마는 세 바퀴를 돌았다.","의자를 빌리러 옆 가게에 두 번 다녀왔다.","길 건너 빵집까지 줄이 늘어섰다. 다들 빵 사러 온 줄 알았지.","행복"],
    [72,"야학 졸업식","학생들은 다 왔는데 졸업장이 없다. 선생인 내가 집에 두고 왔다.","책상 밑에서 몽당연필이 굴러 나왔다. 개학 날 한 자루씩 나눠 드린 연필이었다.","“노란 손바닥!” “네!” 첫날 이름 대신 그려 둔 그림으로 마지막 출석을 불렀다.","관계"]
   ]
  ],
  threads: [
    ["사진관 앞에서",13,45,80,"단짝","사진 왼쪽에 손가락 하나가 떡하니 찍혔다. “이거 네 거야, 내 거야?”","사진 양 끝에 우리 얼굴이 반씩 나왔다. 가운데 사진관 입구만 멀쩡하다.","둘이 머리를 맞대고 웃었다. 체육 시간에 살짝 깨진 앞니까지 또렷이 찍혔다.","여든 되면 여기서 또 찍자.","동창회",["“왼쪽에 저거, 내 손이야?”","“둘이 합치면 한 명이네.”","“앞니가 하나 없었네.”"],["이번엔 일부러 그 자리에 손가락을 댔다.","이번에는 빈틈없이 붙어 섰다.","“이번에도 앞니가 하나 없네.”"],"사진관 앞의 빈칸"],
    ["빵 굽는 새벽",18,38,76,"여동생","한 입 베어 문 동생이 말없이 물을 떠 왔다. 설탕 대신 소금을 넣었다.","식빵을 반으로 쪼개자 동생이 얼른 큰 쪽을 집었다.","해가 뜨기도 전에 마지막 빵까지 팔렸다. 그건 우리 아침이었는데.","언니, 일흔여섯 되는 날 우리 또 새벽에 빵 굽자.","바닷가 빵집",["동생이 소금통에 자물쇠를 달았다.","동생이 빵칼을 가지런히 놓았다.","그때 그 손님이 줄 맨 앞에 섰다."],["소금빵 두 개. 이번엔 주문받고 구웠다.","동생이 큰 쪽을 내 앞으로 밀었다.","오늘은 우리 몫부터 떼어 뒀다."],"불을 켜지 않은 오븐"],
    ["새벽 두 시의 방송",22,50,82,"라디오 동료","둘이 삼십 분을 떠들었다. 마이크를 끈 채로.","“이상입니다.” 뉴스 끝에 슬쩍 우리 이름도 넣었다.","며칠 뒤 방송국으로 첫 엽서가 왔다. “두 분 덕에 야근할 만해요.”","여든둘에 이 테이프 다시 틀어요. 둘이서.","분실물 보관소",["무음 테이프를 듣다 둘이 동시에 웃었다.","테이프 겉면에 이름 두 개가 남았다.","상자 맨 밑에 그 엽서가 있었다."],["첫 방송 길이만큼 말없이 앉아 있었다.","서로 이름을 부르며 방송을 마쳤다.","그날의 청취자가 다시 엽서를 보냈다."],"비어 있는 방송 시간"],
    ["미래의 나에게",9,37,78,"미래의 나","‘나는 커서 사징가가 될 거야.’ 밑에 카메라도 그렸다.","파란 창문이 있는 집을 그렸다. 내 방은 이층.","하고 싶은 일을 뒷장까지 썼다. 맨 마지막은 ‘안경 안 쓰기.’","일흔여덟 살 생일에 뜯기. 그전엔 절대 안 됨.","이삿짐 속 봉투",["봉투에도 똑같은 오자가 있었다.","봉투 밖에 창문을 하나 더 그렸다.","봉투 모서리에 작은 글씨가 비쳤다."],["틀린 글자에 동그라미를 쳤다.","문을 열고 그림이랑 똑같은 각도로 서 봤다.","목록 맨 아래에 하나 더 썼다."],"봉한 채로 남은 편지"]
  ],
  adds: [
    [7,0,47,"두 번의 인사"],
    [16,2,53,"창문 너머 앙코르"],
    [19,0,55,"종이 지도"],
    [27,2,59,"돌아온 독서 모임"],
    [39,0,63,"골목의 소파"],
    [49,2,67,"고양이 사진첩"]
  ],
  tails: [
    ["절하기 전에 무슨 대사가 있었더라. 또 까먹어서 애들이 웃었다.","다 같이 절을 해 봤다. “선생님, 두 번째는 언제 해요?”","내가 허리를 숙이기도 전에 아이들이 벌써 두 번 절했다."],
    ["그분께 눈인사하다 박자를 놓쳤다. 손뼉 소리에 겨우 맞췄다.","창고에서 연습한 곡을 끝까지 쳤다. 그분이 맨 먼저 일어나 박수를 보내셨다.","그분이 후렴을 따라 부르기 시작했다. 두 번째는 나도 북을 치면서 목청껏 불렀다."],
    ["첫 모퉁이부터 길을 잃었다. 열아홉에 그린 지도엔 분명 곧은 길이었는데.","지도에 없는 다리를 건넜다. 난간에 종이를 대고 다리를 그려 넣었다.","통지서 뒤에 그린 집이 정말 있었다. 창가에 핀 꽃까지 그대로다."],
    ["책을 다 옮기고 수건을 들고 돌아왔다. 빗물 받는 양동이가 셋이다. 우리 모임도 처음엔 셋이었지.","모임 때 돌려 읽던 책에 처음으로 대출 도장을 찍었다.","책 빌리러 온 줄이 골목을 돌았다. 처음엔 우리 셋이 다였는데."],
    ["밤새 비가 왔다. 멋모르고 소파에 앉았다가 바지를 갈아입었다.","소파에 쿠션 두 개를 놨다. 하나는 허리에 받치시라고.","오늘 골목 회의는 우리 소파에서 열렸다. 찻잔은 각자 들고 왔다."],
    ["내 무릎이 맞긴 한데, 어쩜 한 장도 내 얼굴이 없지?","이웃들과 한 장씩 골라 나눠 가졌다. 나는 저 발이 나온 걸로.","내 무릎만 좋아하는 줄 알았다. 사진마다 무릎이 다르다."]
  ],
  souvenirs: {
  "24": [
    [
      "영수증을 상자에 넣었다. 일흔넷에도 이 카메라로 사진을 찍을 수 있을까.",
      "수리비는 바래서 안 보인다. 영수증을 창가에 놓고 셔터를 눌렀다. 아직도 그 소리다."
    ],
    [
      "첫 보너스 봉투는 일흔넷까지 간직하기.",
      "봉투에서 국숫집 영수증이 나왔다. 점심은 국수로 정했다. 이번에도 곱빼기로."
    ]
  ],
  "27": [
    [
      "여벌이 있길래 손님이 돌려주신 열쇠는 상자에 넣었다. ‘일흔넷에 열어 볼 것.’",
      "열쇠에는 아직도 ‘화장실’ 꼬리표가 달려 있었다."
    ],
    [
      "모임 수첩 첫 장에 약속을 적었다. 내 일흔네 번째 생일에 셋이 다시 펼쳐 보기.",
      "셋이 머리를 맞대고 수첩을 폈다. 아직 못 읽은 책이 딱 한 권 남았다. “누가 먼저 읽을래?”"
    ]
  ],
  "32": [
    [
      "포장지 위에 날짜를 적었다. ‘일흔네 살 생일에 뜯어 볼 것.’",
      "낡은 간판에 내 이름이 또렷했다. 소매로 닦아 보니 내일이라도 다시 걸 수 있겠다."
    ],
    [
      "첫 장부 표지에 썼다. ‘일흔넷에 다시 펼쳐 볼 것.’",
      "한 해를 다 넘겨 보니 딱 하루가 비어 있었다. 내 생일이었다."
    ]
  ],
  "35": [
    [
      "낡은 명패를 상자에 넣었다. 일흔넷이 되면 직함이 무슨 소용일까.",
      "낡은 명패를 마당 나무에 걸었다. 그늘이 제일 좋은 자리가 내 자리가 됐다."
    ],
    [
      "‘팀장’ 두 글자가 찍힌 첫 명함이다. 한 장만 남겨 뒀다가 일흔넷에 다시 봐야지.",
      "뒤집어 보니 후배들이 그린 내 얼굴이 있었다."
    ]
  ]
},
  exhibit: [
    "관객은 한 명. 엄마는 세 바퀴를 돌았다.",
    "비를 피해 들어오신 두 분이 방명록에 이름을 적어 주셨다. 빗물에 잉크가 조금 번졌다.",
    "동네 사진 동호회와 렌즈 얘기만 삼십 분.",
    "의자를 빌리러 옆 가게에 두 번 다녀왔다.",
    "길 건너 빵집까지 줄이 늘어섰다. 다들 빵 사러 온 줄 알았지.",
    "다른 전시장에서도 내 사진을 걸고 싶단다. 헤어지기 전에 날짜부터 잡았다."
  ]
};
const en = {
  groups: [
   [
    [5,"My first play","One bow and my crown was a necklace.","I called out my own name, and the far wall of the hall called it back.","I was king all the way home. I only bowed to get through the gate.","행복"],
    [7,"School show","I forgot my lines, so I bowed. Still couldn’t remember, so I bowed again.","I got every line right. Then I saw I’d held the page upside down!","“Mom, that’s my line!”","행복"],
    [10,"Summer blackout","“Why is mine the only one melting?”","I got four spoons. “No digging out the middle. That’s cheating.”","In the blackout the roof filled with stars. When one fell, all four of us went quiet.","관계"],
    [12,"Sports day","“Get your shoe!” someone yelled. I finished in the other one.","Three ahead, three behind. My friend met me at the line. “Right in the middle!”","The tape brushed my belly and ran a few more steps with me.","행복"]
   ],
   [
    [14,"Coin purse","A flash of red under the cart. I thought I’d found the purse. Just an empty pastry bag.","I found the red purse, but the lady was gone. I left it at the police station on the corner.","I caught up with the lady and gave her back the purse. She bought me a whole bag of fish-shaped cakes.","재산"],
    [16,"Garage band","My stick flew off on beat one. Everyone but me saw where it went.","We made it to the last beat. The light overhead kept time a little longer.","We stopped when the window next door opened. “Play it again!”","관계"],
    [19,"College results","On the back of my rejection letter, I drew a seaside cottage and a road to it from home.","I put my acceptance letter on the fridge. I drank seven glasses of water that night.","I got to the part about the scholarship. Mom was already crying.","행복"],
    [21,"Night bus","The driver woke me. At the last stop a row of buses lay asleep.","I just made it. I sat in the back so no one could hear me pant.","The driver held out my lost glove. “Still got the other one?”","관계"]
   ],
   [
    [24,"First paycheck","A month’s pay to fix my camera. Click. An expensive little sound.","Savings come out tomorrow. Maybe I’ll treat everyone to dinner tonight.","A bonus envelope too. Halfway through ordering noodles, I made it a large.","재산"],
    [27,"Little bookshop","My first customer just needed the bathroom.","My first sale was a gift. Each time the bow tilted to one side I untied it.","I sat down with my first two customers by the window. We picked a book to read together next month.","재산"],
    [32,"Photo studio","Business was so slow I had to close before winter. I took my sign home.","“Same as last time.” My first regular.","Every weekend booked solid. “What time does the baby usually nap?”","재산"],
    [35,"Promotion day","I read the promotion list again, from the bottom up. Mine was the only old nameplate left.","No promotion, but a small raise. I told Mom the second part first.","“Hey, boss!” I turned to see who was behind me.","재산"]
   ],
   [
    [39,"Moving day","The sofa got stuck in the doorway. Even with the legs off.","I marked each box with its room. Six for the kitchen alone.","“You just moved in? We brought noodles.”","관계"],
    [42,"Choir","I came in a bar early. My voice made it to the back of the hall all by itself.","I got through it by watching the lips next to me.","I got the solo. I sang my part to every streetlamp on the way home.","행복"],
    [46,"Weekend market","I kept folding the mat to wring it out. Still dripping.","Just enough for lunch.","Sold the lot. The cart that rattled all morning went home quiet.","재산"],
    [49,"The alley cat","I stood up for a second and lost my cushion. “Where do I sit?”","The strip of sunlight between us was a handspan narrower today.","Asleep on my lap for the first time. My leg can stay numb a bit longer.","관계"]
   ],
   [
    [51,"First trip","Forehead against the glass, I watched my plane shrink to a dot.","A new stretch of coast. The horizon tilts in every photo I took.","I’d go to bed after one more ripple of northern lights. It’s morning.","행복"],
    [54,"Evening swim","I slipped in the locker room. I checked who saw before I checked my ankle.","I floated on my back counting the ceiling lights. One flickers.","Cool tiles under my fingertips. My first length of the pool, all on my own.","행복"],
    [57,"Next door","A note on my door. “Could you lift your chairs at night, please?”","Our first hello. We both hid our trash bags.","I sent the dish back with cucumber salad. It came back full of pancakes.","관계"],
    [61,"At auction","The fees cost more than the chair.","I got the chair. It’s the kind you sink into and stay in.","Old banknotes under the seat. I peeled them off one corner at a time.","재산"]
   ],
   [
    [64,"Local cinema","The projector ate the last scene. “So do they meet or what?”","The lights came up one by one. The last two claps were mine.","Turns out I was sitting next to the director. Did he see me nod off?","행복"],
    [66,"Roof repairs","The leak moved a few inches to the left. I moved the basin.","“It rained all night? Really?”","The money left over paid for a rooftop platform. My new spot for tea.","재산"],
    [68,"First solo show","One visitor. Mom went around three times.","Two trips next door for more chairs.","The line reached the bakery across the street. I thought it was for bread.","행복"],
    [72,"Night school","I emptied my bag. I’m the teacher and I forgot the diplomas.","We swept up together. Pencil stubs rolled out from under the desks.","“Yellow handprint?” “Here!” For our last roll call we used the pictures we’d drawn instead of names on day one.","관계"]
   ]
  ],
  threads: [
    ["By the studio",13,45,80,"Best friend","A finger in the corner. “Yours or mine?”","Half of me, half of you. Great shot of the studio entrance, though.","Heads together, we grinned. You can even see the chip in my front tooth from gym.","Same spot when we’re eighty?","Class reunion",["“Is that my hand on the left?”","“Hey, we make one whole person!”","“You were missing a front tooth!”"],["This time the finger was on purpose.","We squeezed in cheek to cheek.","“Still a tooth short!”"],"An empty spot by the studio"],
    ["Before sunrise",18,38,76,"Little sister","My sister took one bite and went for water. I’d used salt.","I split the loaf. My sister grabbed the bigger half.","We even sold the loaf we’d saved for breakfast.","On your 76th birthday, let’s bake at dawn again.","Seaside bakery",["My sister put a lock on the salt.","My sister lined up the bread knife.","Our first customer was first in line."],["Two salt rolls. By request this time.","My sister slid me the bigger half.","We saved our share first this time."],"An oven left cold"],
    ["The 2 a.m. show",22,50,82,"Co-host","We talked for half an hour. The mic was off.","We slipped both our names in at the end of the news.","Our first postcard. One line. “You keep me company on the night shift.”","When we’re 82, let’s play this tape together.","Lost and found",["We both cracked up at the silent tape.","Both names were still on the tape.","There was our postcard at the bottom."],["Another show’s worth of silence.","We signed off with each other’s names.","That listener sent another postcard."],"An empty time slot"],
    ["Dear future me",9,37,78,"Future me","“I’ll be a fotographer.” I drew a camera underneath.","I drew a house with a blue window. My room’s upstairs.","My wish list ran onto the back. Last of all, “Never wear glasses.”","Open on my 78th birthday. Not a day sooner.","Moving boxes",["Same typo on the envelope.","I drew another window on the envelope.","Tiny letters showed through the paper."],["I circled the typo.","The house looked just like my drawing.","I added one more wish."],"A letter still sealed"]
  ],
  adds: [
    [7,0,47,"Two bows"],
    [16,2,53,"Encore"],
    [19,0,55,"Paper map"],
    [27,2,59,"Book club"],
    [39,0,63,"Alley sofa"],
    [49,2,67,"Cat album"]
  ],
  tails: [
    ["What was my line before that bow? I forgot again. The kids cracked up.","We all took a bow. “When do we do the second one?”","The kids got both bows in before I’d even bent over."],
    ["I missed a beat saying hello. Her clapping got me back in time.","We finished the old garage number. Our neighbor was first on her feet.","Our old neighbor joined in on the chorus. The crowd and I did too."],
    ["Lost at the first turn. At nineteen I’d drawn this as a straight line.","I crossed a bridge missing from my map and drew it in against the railing.","The house I’d sketched on that letter was real, right down to the flowers."],
    ["We moved the books. I came back with a towel and counted three buckets under the leaks. One for each of us.","I stamped the first due date in a book we used to pass around.","The line to borrow books curled around the block. We started with three."],
    ["It rained all night. I sat down and had to change my pants.","I put out two cushions. One’s for anyone with a bad back.","We held the neighborhood meeting on my sofa. Everyone brought a cup."],
    ["That’s definitely my lap. How come my face is missing from every shot?","We each picked a print to keep. I took the one with the little paws.","I thought mine was the favorite. A different lap in every photo."]
  ],
  souvenirs: {
  "24": [
    [
      "I saved the receipt. Would the camera still work when I turned 74?",
      "The price had faded. I laid the receipt by the window and took a picture. The same old click."
    ],
    [
      "I sealed my bonus envelope in a box marked “Open at 74.”",
      "Out slid a receipt from the noodle shop. That settled lunch. A large bowl again, of course."
    ]
  ],
  "27": [
    [
      "I kept the spare and boxed the key my visitor returned. “Open at 74.”",
      "The tag still said “Bathroom.”"
    ],
    [
      "We made a date on the first page. On my 74th birthday, the three of us would open this notebook again.",
      "The three of us bent over the open notebook. One book left to read. “Who wants to start?”"
    ]
  ],
  "32": [
    [
      "I put my first sign in a box marked “Open at 74.”",
      "I unwrapped my old studio sign. My name was still bright under the dust."
    ],
    [
      "I put my ledger in a box marked “Open at 74.”",
      "The only blank day was my birthday."
    ]
  ],
  "35": [
    [
      "I put my nameplate in a box marked “Open at 74.”",
      "I hung it on a tree. A reserved seat, just for me."
    ],
    [
      "I put my card in a box marked “Open at 74.”",
      "My team had sketched my face on the back."
    ]
  ]
},
  exhibit: [
    "One visitor. Mom went around three times.",
    "Two came in out of the rain and signed the book. The ink ran a bit.",
    "The camera club stopped by. Half an hour on lenses.",
    "Two trips next door for more chairs.",
    "The line reached the bakery across the street. I thought it was for bread.",
    "An invitation to show my work again."
  ]
};
const openings = {
  4: [['대문 앞에 작은 강이 생겼다. 장화가 푹 잠기는 곳에 배를 띄웠다.','It rained all night. A river ran past our gate. I set a paper boat afloat.'],
      ['장화를 신고 웅덩이 한가운데로 들어갔다. 손에 꼭 쥐고 있던 배를 띄웠다.','A sea two red boots wide, just big enough to launch a paper boat.']],
  5: [["왕관이 자꾸 눈을 가렸다. 두 손으로 받쳐 들고 무대로 나갔다.","I held the crown up with both hands so I could see my way onstage."],["무대에 불이 켜졌다. 왕관을 살짝 들고 엄마를 찾았다.","I can’t see where Mom’s sitting from here."]],
  7: [["커튼 틈으로 엄마를 찾는데 뒤에서 자꾸 내 등을 민다.","The kid behind me keeps nudging me."],["무대에선 엄마한테 손 흔들면 안 된대.","They said no waving to Mom on stage."]],
  9: [["일흔여덟 살이라도 나한테 쓰는 편지니까 존댓말은 안 써도 되겠지?","Do I have to be polite in a letter to myself?"],["나도 할머니처럼 일흔여덟이 되면 돋보기를 쓸까?","Will I know my own handwriting at 78?"]],
  10: [["선풍기가 멎고 불이 꺼졌다. 벽 너머에서도 “어?” 소리가 났다.","The fan stopped. I heard someone next door go “Huh?” too."],["온 동네에 불이 나갔다. 깜깜한 부엌에서 제일 먼저 생각난 건 아이스크림이었다.","Power’s out. How many times can we open the freezer?"]],
  12: [["손바닥에 적은 내 번호가 땀에 번졌다. 출발선에서 자꾸만 발바닥이 간지러웠다.","I wrote the number of my race on my palm."],["“야, 나 뛰는 거 잘 봐. 몇 등인지 좀 세 줘.”","“Hey, watch my race. Tell me what place I come in.”"]],
  13: [["“네가 찍어. 넌 팔 길잖아.”","“You take it. Your arms are longer.”"],["“잠깐, 지금 눌렀어?”","“Wait. Did you press it already?”"]],
  14: [["붕어빵 아저씨가 아까 손님이 빨간 지갑을 잃어버렸다며 노점을 뒤지고 계셨다.","The man at the pastry stall was hunting for a red coin purse. A customer had lost it."],["“아까 그 손님 지갑이 빨간색이었죠?” 붕어빵 수레 아래를 들여다봤다.","“Her purse was red, right?” I took a look under the pastry cart."]],
  16: [["창고 문을 닫아도 옆집에선 가사까지 다 들린대.","Even with the door shut, the neighbor can make out the lyrics."],["“하나 둘 셋 넷 하고 들어와. 넷에 치지 말고.”","“Come in after I count to four. Not on four.”"]],
  18: [["동생이 새벽 네 시에 내 방문을 열었다. “언니, 반죽 봐.”","My sister woke me at four. “Come look at the dough.”"],["“언니, 나도 하나만 만들어 보면 안 돼?”","“Can I make just one? Please?”"]],
  19: [["엄마가 봉투를 불빛에 비춰 봤다. 나도 모르게 같이 고개를 들었다.","I caught Mom holding the envelope up to the light."],["봉투 귀퉁이를 뜯자 어깨 위에 엄마 턱이 살며시 얹혔다.","Mom rested her chin on my shoulder as I opened the envelope."]],
  21: [["막차가 모퉁이를 돌았다. 어제 저 버스에서 장갑 한 짝을 잃어버렸는데.","The last bus rounded the corner. Wasn’t that the bus I’d lost my glove on yesterday?"],["맨손은 주머니에 찔러 넣고 장갑 낀 손만 높이 흔들었다.","I hid my bare hand in my pocket and waved high with the gloved one."]],
  22: [["빨간불이 켜졌다. 옆에서 손가락을 하나씩 접는다. 셋, 둘…","We count down on our fingers. Three, two…"],["“떨리면 날 봐. 나는 대본만 볼게.”","“Look at me if you get nervous. I’ll stare at the script.”"]],
  24: [["월급이 들어왔다는 문자를 두 번 읽었다. 누구한테 먼저 자랑할까.","I read the deposit alert twice. My first paycheck. Who should I tell first?"],["통장에 월급 찍힌 줄을 손톱으로 짚고 또 봤다.","I kept running my fingernail under that first paycheck in my bankbook."]],
  27: [["유리문에 작은 종을 달았다. 세 번이나 열고 닫아 봤다. 아직은 내가 유일한 손님이다.","I hung a bell on the bookshop door and tried it three times. Still my only customer."],["가게 앞을 지나는 발소리마다 읽던 줄을 놓친다.","Every footstep outside the shop makes me lose my place in the book."]],
  32: [["내 이름이 적힌 사진관 간판을 길 건너서도 읽어 봤다.","I crossed the street to see if I could read my name on the studio sign."],["혹시 예약 전화일까 봐 점심도 전화기 옆에서 먹었다.","I ate lunch by the phone in case someone called to book a sitting."]],
  35: [["인사 발표가 뜰 시간이다. 아침부터 떠들썩하던 사무실에 마우스 딸깍이는 소리만 난다.","On promotion day everyone’s glued to their screen."],["후배가 오늘 점심은 누가 사느냐고 슬쩍 떠본다.","Someone on my team wants to know who’s buying lunch today."]],
  37: [["젖은 옷가지 틈에서 편지 봉투 하나가 나왔다. 삐뚤빼뚤한 내 글씨였다.","At the bottom of a moving box, my name in a crooked scrawl."]],
  38: [["바닷가에 빵집을 낸 동생한테 전화가 왔다. “언니, 앞치마 가져와.”","My sister called from her bakery by the sea. “Bring your apron.”"]],
  39: [["빈 거실에 상자를 하나 내려놨다. 배에서 꼬르륵 소리가 나는데 메아리까지 들렸다.","I was hungry before I’d even unpacked a box."],["현관문을 활짝 열고 문 밑에 운동화를 끼워 놨다.","I propped the front door wide open with a sneaker."]],
  42: [["악보에 숨 쉴 자리를 연필로 표시해 뒀다.","I penciled in where to breathe."],["지휘자가 손을 들자 옆에서 숨 들이마시는 소리가 났다.","The conductor raised a hand. I heard someone beside me breathe in."]],
  45: [["냉면집 앞에 다 왔을 때 단짝이 졸업사진을 보내 왔다. “이거 기억나?”","Outside the noodle shop I got a text. Our graduation photo. “Remember this?”"]],
  46: [["어제까진 버릴까 말까 하던 물건들에 오늘은 가격표를 달았다.","Last weekend I nearly threw this stuff out. Today it’s all priced."],["거스름돈으로 쓸 동전을 주머니 가득 챙겼다.","I filled my pockets with coins to make change."]],
  47: [["“선생님, 그때처럼 절 두 번 하는 거 보여 주세요.”","“Show us how you did those two bows!”"],["“선생님은 그때 무슨 대사를 까먹으셨어요?”","“What was the line you forgot, teacher?”"]],
  49: [["눈을 천천히 감았다 떠 본다. 저 녀석이 먼저 가르쳐 준 인사다.","I’ve been trying the slow blink on that cat."],["볕 좋은 담벼락에 오늘도 노란 꼬리 하나가 늘어졌다.","There’s that ginger cat in the alley again."]],
  50: [["“여기 방송국 분실물 보관소인데요.”","“Hello, this is lost and found at the radio station.”"]],
  51: [["여권도 탑승권도 챙겼다. 아까부터 똑같은 면세점 앞을 세 번째 지나고 있다.","I studied my passport photo, then covered it up with my boarding pass."],["공항은 처음이다. 모니터에서 내가 탈 비행기 편명을 찾아 손가락으로 짚었다.","My first time at the airport. I’m sure I’ve forgotten something."]],
  53: [["관객석에 그 옛날 창문 너머로 앙코르를 외치던 분이 계셨다.","There in the crowd was the neighbor who’d yelled for an encore."],["창고 옆집에 살던 분이 맨 앞에서 박자를 맞춰 주신다.","Our old neighbor from the garage days is clapping along in front."]],
  54: [["어제저녁 널어 둔 수영복에 아직 물 냄새가 났다.","My swimsuit’s always a little damp when I head to evening class."],["오늘은 숨을 참지 말고 천천히 내쉬랬다.","Tonight I’m supposed to breathe out slowly instead of holding it."]],
  55: [["불합격 통지서를 뒤집어 보니 내가 그려 둔 바닷길 끝에 집이 한 채 있었다.","On the back of my rejection letter was the map I’d drawn at nineteen."],["지도 구석에 바다를 등진 집 한 채가 있다. 저기까지만 가 보자.","Today I’m walking the route I drew when I was nineteen."]],
  57: [["벽 너머에서 또 기침 소리가 난다. 집에 모과차가 좀 남았던가.","I heard coughing through the wall again. Did I have any quince tea left?"],["벽이 어찌나 얇은지 옆집 알람에 내가 다 깬다.","The walls are so thin their alarm wakes me up."]],
  59: [["책방 창가에서 같이 읽은 책들로 작은 도서관을 열었다.","We opened a tiny library with the books we’d read by the shop window."],["창가 독서 모임에서 모은 책을 이제 동네에 빌려주기로 했다.","Our little book club decided to lend out its collection."]],
  61: [["저 의자를 어디에 놓을지는 벌써 정해 뒀다.","I already know where that chair would go."],["저 의자는 얼마면 살 수 있을까. 종이에 적어 온 금액을 다시 봤다.","I wrote down my top bid for that chair before I came."]],
  63: [["이웃들이 하도 자주 앉아서 양쪽 팔걸이까지 반들반들해졌다.","All those elbows have worn the armrests smooth."],["장 보러 다녀오면 으레 이 소파에 앉아 숨을 돌린다.","On my way back from the market I always stop here to catch my breath."]],
  64: [["동네 극장에선 아직 필름 돌아가는 소리가 난다.","You can still hear the film running at our local cinema."],["영화가 끝나도 맨 마지막 자막까지 보고 가기로 했다.","I planned to stay right through the credits today."]],
  66: [["비가 오려나. 지붕을 고치고도 자꾸 천장을 보게 된다.","Rain coming? Even with the roof fixed I keep looking up."],["작년 여름엔 비만 오면 대야를 세 개씩 꺼냈다.","Last summer every shower meant getting out three basins."]],
  67: [["그 노란 고양이 사진이 더 있냐고 물었더니 이웃들이 저마다 옛날 사진을 한 움큼씩 꺼내 왔다.","We pooled our photos of the cat that used to sleep on my lap."],["그 노란 녀석을 찍어 둔 사람이 나 말고도 이렇게 많았다니.","I had no idea so many neighbors had photos of that ginger cat."]],
  68: [["방명록 첫 장을 펼쳐 놓았다. 첫 줄을 누가 써 줄까.","Before the show I picked out two good pens for the guest book."],["사진마다 제목을 붙이느라 어젯밤 늦게까지 깨어 있었다.","I was up late last night giving each photo a title."]],
  72: [["마지막으로 출석을 불렀다. 대답하는 얼굴을 하나하나 다 보느라 오늘은 좀 오래 걸렸다.","For our last night class I took my time calling the roll."],["“선생님, 설마 졸업식 날에도 숙제 내시게요?”","“You wouldn’t give us homework on graduation night, would you?”"]],
  76: [["새벽 네 시. 동생은 벌써 오븐을 데워 놨다.","Four in the morning. My sister’s already warmed the oven."]],
  78: [["봉투의 날짜를 한 번 더 확인했다. 오늘이다.","I check the date on the envelope again. Today."]],
  80: [["“내가 이번엔 먼저 왔다!”","“Bet you thought I’d be late again.”"]],
  82: [["생방송 중에 첫 방송 테이프를 틀기로 했다.","We’re live again. Time to play our very first tape."]]
};

// Rows remember the first print that was kept. Columns use today's roll.
const middle = [
  [
    [['“네 손가락 맞네.” 그 얘기를 전화로 한참 하다가 둘이 다른 냉면집에 앉아 있다는 걸 알았다.','“That’s your finger.” We settled it by phone, in different restaurants.'],['냉면이 나올 때까지 서로 자기 손이 아니라고 우겼다.','Neither of us owned up to the finger until the noodles arrived.'],['밤새 떠들고 첫차를 탔다. 내리기 직전까지도 둘 다 “봐, 이건 네 손가락이잖아.”','We argued till dawn about whose finger it was. Still undecided.']],
    [['같은 이름의 냉면집이 두 군데였다. 졸업사진처럼 또 양 끝에 한 명씩.','Different noodle shops. One of us in each. Two halves again.'],['“둘이 합치면 한 명이네.” 냉면 한 그릇을 나눠 먹었다.','“That makes one whole person.” We split a bowl of noodles.'],['“합치면 한 명이네.” 그 얘기로 시작해서 해가 뜰 때까지 수다를 떨었다.','“Together we make a whole person.” We talked till sunrise.']],
    [['각자 다른 가게로 갔다. 전화기 너머로 “너 그때 앞니 깨졌었지?”','Wrong restaurant. Then, over the phone, “Where’s your front tooth?”'],['냉면을 먹다 말고 그 애가 웃었다. “앞니, 감쪽같이 고쳤네.”','Over noodles I got a grin. “Can’t even tell which tooth it was.”'],['내 앞니 얘기부터 옛날 짝꿍들 얘기까지 하다 보니 첫차가 다닐 시간이었다.','By dawn we’d gone from my chipped tooth to every classmate we could remember.']]
  ],
  [
    [['소금통부터 멀찍이 치워 뒀다. 이번엔 틀에 버터를 안 발라서 빵이 안 떨어진다.','We hid the salt. This time I forgot to butter the pan and the loaf wouldn’t come out.'],['“언니, 그거 소금이야.” 동생이 내 손에서 통을 빼앗았다. 둘이 웃느라 빵이 식었다.','“That’s salt!” She took the jar from my hands. We laughed until the bread went cold.'],['가게 앞에 손님이 줄을 섰다. 동생은 아직도 소금만큼은 내게 안 맡긴다.','A line for the mountain loaf. My sister still has the key to the salt.']],
    [['빵을 반으로 가르려고 칼까지 꺼내 놨는데 통째로 틀에 눌어붙었다.','Our knife was ready to divide the loaf in two. The whole thing stuck to the pan.'],['동생이 빵칼로 정확히 반을 갈랐다. 둘이 자를 대 봤다.','She cut it exactly in half. We checked with a ruler.'],['“언니, 큰 쪽 골라.” 동네에서 제일 유명한 산 모양 빵이다.','“You pick the bigger half.” Her mountain loaf is famous here now.']],
    [['첫 손님이 오셨는데 빵이 틀에서 안 빠졌다. 셋이 돌아가며 바닥을 두드렸다.','Even our first customer took a turn tapping the bottom of the tin to free the loaf.'],['할머니 빵집 첫 손님이던 분이 창가에 앉아 빵이 식기를 기다렸다.','Our first customer still waits by the window while the bread cools.'],['할머니 빵집에 맨 먼저 오던 손님이 오늘도 줄 맨 앞에 서 계셨다.','At the head of the line for the mountain loaf, our very first customer.']]
  ],
  [
    [['테이프를 찾아 틀어 봤더니 재생 버튼이 쑥 들어가 버렸다. “어차피 아무 소리도 없잖아요.”','The play button sank in. “It’s a blank tape anyway.”'],['잃어버린 테이프를 틀었다. 아무 소리도 안 나는데 둘이 한참을 웃었다.','We carried thirty minutes of silence home, laughing all the way.'],['분실물 상자에 복사본까지 있었다. 둘이 나눠 가진 건 똑같이 텅 빈 테이프였다.','There was a copy in the box. Now we had two blank tapes.']],
    [['우리 이름을 확인하고 재생 버튼을 눌렀다. 버튼이 들어간 채로 나오지 않았다.','I checked the names and pressed Play. The button wouldn’t pop back up.'],['상자째 안고 집에 왔다. 테이프에 우리 이름이 나란히 적혀 있었다.','I took the box home. There on the tape were our two names, side by side.'],['방송국에서 돌려준 상자에 테이프가 두 개나 있었다. 둘 다 우리 이름이 적혀 있었다.','The station returned two tapes. Both had our names on them.']],
    [['재생 버튼이 고장 나 녹음은 못 들었다. 대신 상자에 든 그날의 엽서를 소리 내 읽었다.','Our postcard at the bottom of the box. The play button jammed.'],['테이프를 꺼내니 그 밑에 엽서가 붙어 있었다. 야근할 때 우리 방송을 듣는다던 그분이었다.','Back home I found the night worker’s postcard stuck to the box.'],['방송국에서 찾은 테이프는 두 개였다. 그 사이에 첫 방송 때 받은 엽서도 끼어 있었다.','Between the two tapes in the box we found our first postcard.']]
  ],
  [
    [['봉투에 쓴 ‘사징가’에서 하필 틀린 글자만 비에 번졌다.','A drop of water smudged the first “f” in “fotographer.”'],['수건으로 감싸다 보니 봉투에도 ‘사징가’라고 써 놨다.','I wrapped it in a towel. “Fotographer” on the envelope too.'],['‘사징가 앞’이라고 쓴 봉투에 꽤 귀해진 우표가 붙어 있었다.','The stamp above “Dear Fotographer” is a collector’s item now.']],
    [['봉투에 그린 집 창문이 젖어 파란 물이 흘렀다.','The little blue window on the envelope ran in the rain.'],['봉투를 수건으로 눌러 말렸다. 겉에 그려 둔 파란 창문만 조금 번졌다.','I pressed the envelope dry with a towel. The blue window on the outside had run a little.'],['봉투에 그린 파란 창문 옆에 우표가 붙어 있었다. 지금은 구하기 어렵단다.','By the window drawn on the envelope was a rare stamp.']],
    [['젖은 모서리로 작은 글씨가 비쳤다. 얼른 뒤집어 놨다.','The damp corner turned transparent. I quickly turned it over.'],['젖은 봉투에 글씨가 비쳤다. 읽을까 봐 얼른 수건으로 덮었다.','I wrapped it in a towel before I could read through the paper.'],['우표를 모으는 이웃이 봉투를 볕에 비췄다. 편지까지 읽힐까 봐 얼른 받아 왔다.','I went to ask about the rare stamp. Almost held the letter up to the light.']]
  ]
];
const finale = [
  [
    [['일부러 손가락을 걸쳤는데 셔터가 안 눌렸다. 휴대폰으로 우리 둘의 그림자를 찍었다.','A finger in place, but the shutter stuck. We took a picture of our shadows.'],['휴대폰을 건넸다. “왼쪽 위에 손가락, 잊지 마.”','I handed over my phone. “Don’t forget the finger. Top left.”'],['“거기, 조금만 더 왼쪽.” 이번엔 일부러 손가락을 넣었다.','“There. A little to the left.” This time the finger was on purpose.']],
    [['카메라가 고장 났다. 휴대폰으로 찍은 그림자는 한 장에 둘 다 들어왔다.','The camera broke. Our two shadows finally fit in one shot on my phone.'],['화면에서 귀가 잘릴까 봐 볼을 딱 붙였다.','We pressed our cheeks together so the phone would get both our ears.'],['“더 붙어 봐.” 이번엔 둘 다 나왔다. 귀까지.','“Closer.” This time we both fit. Even our ears.']],
    [['카메라가 먹통이라 휴대폰으로 그림자를 찍었다. “이러면 이 빠진 게 안 보이잖아.”','The camera died. “You can’t see my missing tooth in a shadow!”'],['휴대폰 화면을 확대했다. “이번엔 네 앞니가 없네?”','I pinched the screen to zoom in. “Your turn to lose a tooth?”'],['“너도 앞니가 없네?” 웃음을 못 참아 옛날이랑 똑같이 찍혔다.','“You lost one too?” We burst out laughing, just like the first time.']]
  ],
  [
    [['소금은 딱 맞게 넣었다. 대신 첫 판을 새까맣게 태웠다.','We got the salt right. Burned the first tray, though.'],['소금빵 두 개에 버터 한 조각씩. 소금은 내가 쟀다.','Two salt rolls, a pat of butter each. I measured the salt.'],['소금빵 두 개. 이번엔 주문받고 구웠다. 동생과 손뼉을 마주쳤다.','Two salt rolls. On purpose this time. We high-fived by the oven.']],
    [['탄 쪽은 동생이 먹겠다고 했다. 새로 구워 큰 쪽을 줬다.','She offered to eat the burnt half. I baked another and gave her the bigger piece.'],['동생이 큰 쪽에 버터를 발라 내 앞으로 밀어 줬다.','She slid me the bigger half. That’s where the butter went, too.'],['큰 쪽이 내 앞에 왔다. “언니, 이번엔 내가 양보했다!”','She pushed the bigger half my way. “See? I let you have it this time!”']],
    [['우리 몫을 먼저 빼놨다. 첫 판을 다 태우고 두 번째 판에서.','We saved two for ourselves. From the second tray. The first one burned.'],['가게 문을 열기 전에 둘이 먼저 앉아 따뜻한 빵에 버터를 발랐다.','Before we opened, we sat down to hot bread and butter. Just us.'],['손뼉을 마주치고 첫 빵은 둘이 먹었다. 바깥에서 누가 문을 두드렸다.','High five. First two rolls for us. Someone knocked outside.']]
  ],
  [
    [['스피커에선 치익 소리만 났다. 우리가 웃는 사이에 끝인사할 시간도 지나갔다.','Just a hiss from the speakers. We laughed right through our sign-off.'],['아무 소리도 안 나는 테이프를 끝까지 들었다. 둘이서.','We played the whole silent tape. Together.'],['아무 소리도 없는 첫 방송을 틀자마자 전화가 왔다. “거기 누구 없어요?”','I hit Play on our silent tape and the phone lit up. “Anyone there?”']],
    [['서로의 이름을 부르는 순간, 송출이 끊겼다. 우리 둘만 들었다.','We said each other’s names as the signal cut. Only we heard them.'],['녹음이 끝날 무렵, 테이프 속 우리와 나란히 서로의 이름을 불렀다.','Near the end of the tape we said each other’s names along with our younger selves.'],['이름을 부르자 전화벨이 울렸다. “두 분 다 아직 계시네요!”','The phone rang at the sound of our names. “You’re both still there!”']],
    [['그분이 또 엽서를 보냈다. 고맙다는 인사는 전파를 타지 못했다.','Another postcard from the night shift. Our thank-you never made it to air.'],['정각에 그날의 청취자가 보낸 두 번째 엽서를 읽었다. “이젠 밤에 일 안 해도 돼요.”','On the hour, a new postcard. “I don’t work nights anymore.”'],['두 번째 엽서를 읽자 전화가 왔다. “제 글씨, 여전하죠?”','The phone rang as we read their new postcard. “Same old handwriting, eh?”']]
  ],
  [
    [['‘나는 커서 사징가가 될 거야.’ 돋보기로 보니 틀린 글자만 유난히 크다.','“I’ll be a fotographer.” Under the lens the F was enormous.'],['‘나는 커서 사징가가 될 거야.’ 고쳐 주려다 그만뒀다.','“I’ll be a fotographer.” I almost fixed the spelling.'],['‘나는 커서 사징가가 될 거야.’ 답장을 쓰다가 제일 오래된 사진첩을 꺼냈다.','“I’ll be a fotographer.” Halfway through my reply I reached for my oldest album.']],
    [['‘파란 창문이 있는 집에서 살래.’ 돋보기를 대니 이층에 내가 있다.','“I want a house with a blue window.” Under the lens I found myself upstairs.'],['‘파란 창문이 있는 집에서 살래.’ 마당에 나가 보니 대문 색은 맞혔다.','“I want a house with a blue window.” I went outside to check. I got the gate color right.'],['‘파란 창문이 있는 집에서 살래.’ 답장에 우리 집을 그렸다. 이층은 없어도 창은 파랗다.','“I want a house with a blue window.” I drew my home in reply. One floor. Blue windows.']],
    [['목록 맨 아래 돋보기로 겨우 읽은 한 줄. ‘안경 안 쓰기.’','The last item needed a magnifier. “Never wear glasses.”'],['‘밤새 만화 읽기.’ 오늘 밤엔 몇 권까지 읽을 수 있으려나.','“Read comics all night.” How many volumes could I get through tonight?'],['‘밤새 만화 읽기.’ 답장 한쪽에 네 칸짜리 만화를 그렸다.','“Read comics all night.” I drew a four-panel comic in my reply.']]
  ]
];
// First and last kept rolls select the two memories on the final page.
// A retake may change the wording, so keep only details shared by its band.
const afterwords=[
  [
    [
      ['졸업사진엔 손가락 하나, 여든에 찍은 그림자엔 꼭 잡은 두 손.','One stray finger at thirteen. Two shadows holding hands at eighty.'],
      ['네가 보내 준 사진을 확대했다. 구석의 손가락에 잔주름이 늘었다.','I zoomed in on the photo you sent. A few more wrinkles on that finger in the corner.'],
      ['사진 구석에 손가락을 얹어 봤다. 이젠 누구 건지 둘 다 안다.','I laid a finger on the corner of the print. This time we both know whose it is.']
    ],[
      ['졸업사진 옆에 긴 그림자 둘을 붙였다. 발끝까지 다 나왔다.','Beside our two half faces I pasted two long shadows. Even our toes made it in.'],
      ['화면에 볼을 맞댄 우리가 떴다. 이번엔 사진관 입구가 반만 나왔다.','There we were on my phone, cheek to cheek. This time it was the doorway that got cut in half.'],
      ['두 사진을 겹쳐 봤다. 예순일곱 해 전이나 지금이나 나는 네 쪽으로 조금 기울어 있다.','I held the prints up to the light. Sixty-seven years apart, I’m still leaning your way.']
    ],[
      ['앞니 하나 안 보이는 그림자 둘. 어깨만 봐도 웃는 줄 알겠다.','Two shadows without a tooth in sight. I can tell we’re laughing by our shoulders.'],
      ['네가 보낸 사진을 키웠다. 그때는 내 앞니가 깨졌고, 지금은 네 앞니가 하나 없다.','I enlarged the photo you sent. My chipped tooth then, your gap now.'],
      ['사진 속 우리는 둘 다 입을 한껏 벌리고 웃고 있다. 이번엔 아무도 이를 가리지 않았다.','In the new picture we’re grinning wide. Neither of us tried to hide a missing tooth.']
    ]
  ],[
    [
      ['새까만 빵 옆에 동생 글씨로 쪽지가 붙었다. ‘간은 딱 맞았음.’','My sister left a note beside the blackened rolls. “Just the right amount of salt.”'],
      ['버터 녹는 냄새가 났다. 동생은 이제 내가 소금통을 들어도 말리지 않는다.','I could smell the butter melting. My sister lets me near the salt jar now.'],
      ['밀가루 묻은 손바닥에 동생이 소금통을 쥐여 줬다. 다음 판도 내 차지다.','My sister put the salt jar in my floury hand. The next batch was mine too.']
    ],[
      ['탄 데를 긁어 내고도 동생 몫이 더 컸다. 그걸 보고 둘이 또 웃었다.','Even with the burnt bits scraped off, hers was bigger. We laughed all over again.'],
      ['큰 쪽에 바른 버터가 다 녹았다. 나는 동생이 보지 않을 때 접시를 바꿔 놨다.','The butter melted into my bigger half. I switched our plates while she wasn’t looking.'],
      ['동생이 내 손바닥에 남긴 밀가루를 털고 큰 쪽을 다시 반으로 갈랐다.','I dusted her flour off my palm and broke the bigger piece in two.']
    ],[
      ['첫 판을 태운 날에도 아침상엔 우리 몫이 두 개 있었다.','Even the morning we burned a whole tray, we saved two rolls for ourselves.'],
      ['문밖에 줄이 늘어났다. 이번엔 우리 둘 다 버터가 녹을 때까지 앉아 있었다.','The line grew outside. This time we both stayed at the table until the butter melted.'],
      ['밀가루 묻은 손으로 동생이 문에 종이를 붙였다. ‘아침 먹고 열어요.’','With floury hands my sister put a sign on the door. “Open after breakfast.”']
    ]
  ],[
    [
      ['마이크가 꺼지자 또 우리 둘만 웃었다. 첫 방송 때처럼.','The mics cut out. Only we heard each other laugh, just like our first show.'],
      ['정각에 테이프를 꺼내 옆면에 적었다. ‘무음 30분. 지우지 말 것.’','I labeled the tape “30 minutes of silence. Do not erase.”'],
      ['아무 소리도 안 나는 테이프를 듣다 수화기를 들었다. 건너편에서 숨소리가 났다.','I took the call as our silent tape ran. I could hear someone breathing.']
    ],[
      ['방송이 끝나고 서로의 이름을 한 번 더 불렀다. 이번엔 대본을 덮고.','Off the air, we said each other’s names once more. This time with our scripts closed.'],
      ['정각에 두 목소리가 겹쳤다. 스물둘의 내가 지금의 나와 같은 이름을 불렀다.','Two voices said the same name at once. Mine at twenty-two and mine today.'],
      ['수화기 너머에서 누가 우리 이름을 차례로 불렀다. 첫 방송 때 우리가 읽던 순서로.','The caller said our names in the order we’d read them on our first show.']
    ],[
      ['못다 한 끝인사를 엽서에 썼다. 이번엔 우리가 먼저 부칠 차례다.','I wrote our missed sign-off on a postcard. Our turn to send one.'],
      ['야근이 끝났다는 엽서를 첫 엽서 옆에 꽂았다. 두 장 사이에 예순 해가 흘렀다.','I filed the card about the last night shift beside the first one. Sixty years between them.'],
      ['전화를 끊고 첫 엽서를 다시 읽었다. 이제는 그분 목소리로 들린다.','After the call I read that first postcard again. This time I could hear the voice.']
    ]
  ],[
    [
      ['돋보기를 옆으로 옮겼다. 내가 처음 찍은 엄마 사진에 속눈썹까지 보였다.','I moved the magnifier over my first photo of Mom. I could see every eyelash.'],
      ['엄마를 처음 찍은 사진에 편지를 감싸 접었다. 웃는 얼굴에 금이 안 가게.','I folded the letter around the first photo I took of Mom, keeping the crease clear of her smile.'],
      ['첫 모델은 엄마였다. 답장에 그 사진을 붙이고 서명했다. ‘사징가 씀.’','Mom was my very first model. I tucked that photo into my reply and signed it “The Fotographer.”']
    ],[
      ['돋보기 안에서 파란 창문이 커졌다. 아홉 살 내가 이쪽을 보고 있다.','The blue window grew under the lens. There I was at nine, looking back at me.'],
      ['창문을 따라 종이를 접었다. 손바닥 안에 이층집이 쏙 들어왔다.','I folded along the windows. The whole two-story house fit in my palm.'],
      ['편지와 답장을 나란히 놓으니 두 집의 파란 창문이 서로 마주 봤다.','I laid my reply beside the letter. The blue windows of our two houses faced each other.']
    ],[
      ['‘안경 안 쓰기’ 밑에 일흔여덟 살의 내가 한 줄 보탰다. ‘글씨는 크게 쓰기.’','Under “Never wear glasses,” I added a wish of my own at 78. “Write in bigger letters.”'],
      ['아직 못 해 본 일이 남았다. 다음에 펼칠 땐 그 줄부터 읽어야지.','One wish left to try. Next time I unfold the letter I’ll start with that line.'],
      ['‘답장 받기.’ 아홉 살 때 쓴 그 줄에 동그라미를 쳤다.','I circled one more wish on the list I wrote at nine. “Get a letter back.”']
    ]
  ]
];
const missed=[
  ['단짝과 찍은 졸업사진 뒤에 그 사진관으로 가는 버스 번호가 적혀 있다.','On the back of our graduation picture, the bus number to the studio.'],
  ['동생이 적어 준 조리법대로 구우면 빵이 꼭 한 사람 몫만큼 남는다.','My sister’s recipe always makes enough for two.'],
  ['첫 방송 테이프를 맨 앞으로 감아 두었다. 나란히 앉아 재생 버튼을 누르기로 했는데.','The tape is rewound. All it takes now is the play button.'],
  ['봉투를 햇빛에 비추자 맨 끝에 꾹꾹 눌러쓴 내 이름이 비쳤다.','Hold the envelope to the light and you can just make out my name.']
];
const earlyNotes=[
  ['졸업사진 뒤에 네가 적어 둔 약속이 있다. 그 옆에 사진 한 장 들어갈 자리를 비워 뒀다.','Your handwriting. Our promise. A space for the picture we never took.'],
  ['동생과 썼던 앞치마 두 벌이 부엌에 나란히 걸려 있다. 하나는 아직도 내게 조금 짧다.','Our aprons hang side by side. One still a little short for me.'],
  ['테이프 통에 첫 방송 날짜와 다시 만나기로 한 날짜를 나란히 적어 두었다.','Two dates on the case. Our first show and the one we never made.'],
  ['봉투 한구석에 아홉 살 내가 조그맣게 써 뒀다. ‘답장 꼭.’','In tiny letters at the bottom I added “Please write back.”']
];
function closing(s,lang) {
  const first=s.history.find(r=>r.kind==='start');
  const last=s.history.find(r=>r.kind==='end');
  const line=s.early?earlyNotes[s.id]:s.miss||!last?missed[s.id]:afterwords[s.id][band(first)][band(last)];
  return line[ix(lang)];
}
// A second look at an earlier print from the same roll history.
const retakes = {
  4:[['뾰족하던 뱃머리가 물을 먹고 푹 꺾였다. 배가 가라앉는다.','My paper boat sank nose first. I could still see the tip.'],
     ['배가 뒤집힐까 봐 물살을 따라 살금살금 걸었다.','I tiptoed along. I didn’t want to make waves.'],
     ['옆집 애랑 배를 나란히 놓고 발을 굴렀다. 어느 배가 먼저 갈까.','Two boats lined up. One big splash was the starting gun.']],
  5:[["왕관이 턱 밑까지 내려왔다. 앞을 보니 신하들이 배를 잡고 웃고 있었다.","From inside the crown I could see my whole court laughing."],["내 이름을 외치니까 맨 뒷줄에서 아빠가 대답했다.","I shouted my name. Dad called back from the last row."],["집에 가는 버스에서 왕관이 자꾸 천장에 닿았다.","My crown kept brushing the ceiling on the bus home."]],
  7:[["두 번째 절할 때 대사가 딱 생각났다. 막이 내려갔다.","My line came to me on the second bow. Down came the curtain."],["대본에 그려진 집이 거꾸로 서 있었다. 이런, 벌써 내 차례다.","The little house on my script was upside down. Oh no, my line!"],["엄마가 내 대사를 따라 하길래 마이크를 객석 쪽으로 내밀었다. 그랬더니 조용해졌다.","I held the mic out to Mom. That did the trick."]],
  9:[["‘나는 커서 사징가가 될 거야.’ 밑줄을 두 번 그었다.","“I’ll be a fotographer.” I underlined it twice."],["파란색으로 창문을 칠했다. 이층에 그린 애가 나다.","I colored the window blue. That’s me upstairs."],["종이를 뒤집었다. ‘밤새 만화 읽기’ 말고도 여덟 개나 더 써야 한다.","I turned the page. Eight wishes still to go after “Read comics all night.”"]],
  10:[["한쪽을 핥으면 반대쪽이 녹았다. 콘을 자꾸 돌리다 손등까지 핥았다.","I licked one side and the other melted. I kept turning the cone till I was licking my hand."],["넷이서 한 통을 먹었다. 숟가락이 자꾸 부딪혔다.","One tub, four spoons. Clink, clink, clink."],["“너도 봤지?” 별똥별이 지나간 자리를 넷이서 한꺼번에 가리켰다.","“Did you see it?” Four fingers pointed from the roof."]],
  12:[["선생님이 내 운동화를 들고 기다리셨다. 결승선에 나보다 먼저 왔다.","My shoe got to the finish line before I did."],["땅에 줄을 세 개씩 그어 놓고 그사이에 나를 그렸다. 짝꿍이 보더니 “넌 왜 이렇게 길어?”","I drew three marks on either side and put myself in the middle. “You’re not that tall!”"],["끊은 테이프 한 뼘만 잘라 달라고 했다.","I asked for a piece of the finish tape to keep."]],
  13:[["구석에 찍힌 손가락에 한 명씩 손을 대 봤다. “왜 둘 다 맞지?”","We each held a finger to the print. “How come they both fit?”"],["네 볼 하나, 내 볼 하나. 뒤에 걸린 사진은 두 장 다 나왔다.","One cheek each. Both pictures hanging behind us made it in whole."],["깨진 앞니가 보일까 봐 입을 꾹 다물었는데 네가 기어코 날 웃겼다.","I tried to hide the gap in my teeth. You made me laugh."]],
  14:[["지갑인 줄 알았던 빨간 종이봉투. 코를 대 보니 달큰한 팥 냄새가 났다.","The red purse turned out to be an empty paper bag. It still smelled of sweet red beans."],["빨간 지갑을 파출소에 맡겼다. 손이 곱아서 이름을 쓰는 데만 한참 걸렸다.","I handed the purse to the police. My fingers were too cold to sign the slip."],["빨간 지갑을 받아 든 아주머니가 내 품에 붕어빵을 한가득 안겨 주셨다.","The lady took back her red purse and gave me a bag of pastries so big I needed both arms."]],
  16:[["북채가 날아가고 딱 네 박자 뒤에 뭔가 깨졌다.","Four beats after the stick went flying, something broke."],["마지막 박까지 딱 맞았다. 녹음 켰냐고 물어볼 걸.","Our first whole song together. Did anyone press record?"],["옆집 창문에서 손이 쑥 나왔다. 검지가 까딱까딱. 한 곡 더 해 달란다.","A hand out the window, one finger raised. One more song."]],
  18:[["동생이 물을 두 컵째 들이켰다. 빵을 한 입 먹고 소금통을 열어 보니 반이 비었다.","By her second glass of water I could taste the salt too."],["반으로 갈랐는데 동생 쪽만 유난히 두툼하다.","I could swear I cut it in half. Hers looks thicker."],["빵 부스러기만 남았다. 동생이랑 그걸 또 나눠 먹었다.","Only crumbs left to share with my sister. So we did."]],
  19:[["“나도 가도 돼?” 불합격 통지서 뒷면에 내가 그린 바닷집에 엄마가 창문을 하나 더 그렸다.","“Can I come too?” Mom drew a second window on the seaside cottage I’d sketched on the back of my rejection letter."],["냉장고 문을 닫을 때마다 ‘합격’이 살짝 펄럭인다.","Each time the fridge swings shut, my acceptance letter flutters."],["엄마가 장학금 액수에 밑줄을 긋다가 종이를 뚫었다.","Mom underlined the scholarship amount right through the paper."]],
  21:[["종점이다. 기사님이 내가 내릴 때까지 불을 켜 두셨다.","Last stop. The driver left the light on till I got off."],["막차 문이 닫혔다. 내 가방 끈까지 무사히 탔다.","The last bus doors shut. Even my bag strap made it in."],["포기했던 장갑 한 짝이 기사님 손에 들려 있었다. “어제부터 주인 기다렸다.”","One glove on my hand. Its mate in the driver’s."]],
  22:[["꺼진 마이크 앞에서 둘이 그렇게 말을 잘할 수가 없었다.","We were brilliant. Pity the mic was off."],["뉴스 마지막 십 초에 우리 이름을 욱여넣었다.","Both our names squeezed into the last ten seconds of news."],["야근할 때 우리 방송을 듣는다는 엽서가 왔다. 둘 다 갖고 싶어 한 장 복사했다.","We both wanted the night worker’s postcard, so we made a copy."]],
  24:[["첫 월급을 다 먹은 카메라로 수리 영수증부터 찍었다.","I spent the whole check fixing my camera. First shot, the bill."],["자동이체 날짜 밑에 연필로 ‘이날까지 참기’라고 썼다.","I marked the transfer date in pencil. “Hold out till here.”"],["보너스 받은 기념으로 국수에 달걀도 하나 더.","With my bonus I ordered extra noodles. And an egg."]],
  27:[["화장실 열쇠를 돌려주시며 책방 예쁘다는 말은 해 주셨다.","Returning the bathroom key, my first visitor did say the shop was nice."],["리본이 자꾸 풀리자 첫 손님이 손가락으로 매듭을 꾹 눌러 주셨다.","My first buyer held the ribbon down while I knotted it."],["손님 두 분과 창가에 앉아 독서 모임을 만들었다. 내 의자는 옆집에서 빌려 왔다.","Two customers and I started a book club by the window. I borrowed a chair from next door."]],
  32:[["사진관을 접고 간판을 떼니 벽에 네모난 자국만 하얗게 남았다.","I closed the studio and took down the sign. A pale rectangle stayed on the wall."],["할머니가 지난번 앉았던 의자를 찾아 앉으셨다. 우리 사진관에도 단골이 생겼다.","The lady from last time went straight to her chair. My first regular."],["주말 예약표에 아기들 낮잠 시간까지 적어 뒀다.","My weekend book is full. I penciled in the babies’ naps too."]],
  35:[["옆자리 후배도 승진했다. 새 명패를 받아다 주고 내 건 소매로 쓱 닦았다.","My junior got promoted too. I delivered her new nameplate and wiped my old one with my sleeve."],["승진 대신 월급이 조금 올랐다. 점심에 만두를 시켰다. 오늘은 내 몫 한 접시를 다 먹었다.","A small raise instead of a promotion. At lunch I ordered a plate of dumplings all to myself."],["“팀장님, 불렀는데 왜 대답이 없으세요?” 아, 나구나.","“Boss? I’m talking to you.” Oh. That’s me."]],
  37:[["물에 젖은 봉투를 들고 한참 입으로 불었다.","I stood blowing on the wet envelope till I was out of breath."],["이삿짐은 그대로 두고 봉투부터 마른 수건에 쌌다.","The boxes could wait. First, a dry towel for the letter."],["옆집 아저씨가 우표만 떼어 팔 생각 없냔다. 모서리 하나 안 들떠서 다행이다.","The neighbor offered to buy the stamp. Good thing it’s stuck fast."]],
  38:[["동생이 틀을 붙들고 내가 빵을 당겼다. 내 손엔 껍질만 남았다.","She pulled on the loaf. I held the oven still."],["빵이 다 식도록 동생이랑 얘기했다. 버터가 안 녹는다.","We talked until the loaf went cold. The butter wouldn’t melt."],["산 모양 빵은 몇 시에 나오냐고 벌써 세 분이 물었다.","Three people already asking when the mountain loaf comes out."]],
  39:[["현관에 걸린 소파를 도로 골목으로 뺐다. 이웃 한 분이 털썩 앉으셨다.","We pulled the sofa back into the alley. A neighbor promptly sat down."],["‘부엌’이라고 쓴 여섯 상자 중에 젓가락 든 게 몇 번이더라.","Six boxes marked “Kitchen.” Which one had the chopsticks?"],["짜장면 그릇부터 받아 들었다. 옆집 분 성함은 나중에 알았다.","I knew how the noodles tasted before I knew my neighbor’s name."]],
  42:[["나 혼자 첫 소절을 부르자 지휘자가 눈을 질끈 감았다.","When I came in alone, the conductor’s eyes squeezed shut."],["옆 사람 입을 따라 하다 하품까지 옮았다.","Following my neighbor’s mouth, I caught their yawn."],["내 독창 부분에 엄마가 동그라미를 열 개나 쳐 놓았다.","Mom drew ten circles around my solo."]],
  45:[["냉면집 간판을 찍어 보냈다. 답장으로 다른 간판이 왔다.","I sent you the noodle shop sign. Another sign came back."],["졸업사진을 둘이 들여다보는 사이 냉면이 다 불었다.","We passed the photo back and forth till the noodles went soft."],["새 사진도 찍자고 해 놓고 옛날 얘기만 하다 날을 새웠다.","Our only new picture was the sunrise. We forgot to get in it."]],
  46:[["돗자리 모서리를 들자 내 신발 쪽으로 물이 다 쏟아졌다.","I lifted one corner of the mat. All the water ran into my shoe."],["오늘 번 돈으로 국수 한 그릇을 시켰다. 잔돈은 없었다.","The lunch bill came to exactly what I’d made. No change."],["어찌나 가벼운지 뒤를 돌아봤다. 수레가 따라오긴 하나 싶어서.","I had to glance back to check the empty cart was still there."]],
  47:[["아이들이 내 대사를 먼저 외워 버렸다. 난 또 절을 했다.","The kids remembered my line before I did. I bowed again."],["절을 한 번 하고 멈췄더니 뒷줄에서 “한 번 더요!”","I stopped after one bow. “Another!” from the back row."],["허리를 펴니 애들이 두 번째 절을 하고 있다.","As I straightened up, the kids were already on bow number two."]],
  49:[["방석 반만 내 달랬더니 꼬리만 살짝 비켜 준다.","I asked for half the cushion. The cat moved its tail."],["고양이랑 나 사이에 딱 손 하나 들어간다.","One hand would fit between us now."],["다리를 꼬고 앉는 게 아니었다. 이 녀석은 언제 깨지?","I shouldn’t have crossed my legs. How long do cats nap?"]],
  50:[["‘재생’을 꾹 눌렀더니 손톱만 아프다. 버튼은 그대로다.","My thumbnail hurts. The play button is still stuck."],["상자를 안고 집에 와서 테이프부터 꺼냈다.","I carried the box home and took the tape out first."],["복사본까지 두 개. 이제 각자 집에서 들어도 된다.","Two copies now. One for each of us to take home."]],
  51:[["놓친 비행기 꼬리가 구름에 가릴 때까지 봤다.","I watched the tail of my missed flight disappear into a cloud."],["바다 사진을 보여 줬더니 다들 고개를 조금씩 기울인다.","A friend tilted her head to look at my crooked sea."],["오로라가 사라지고 나서야 주머니에서 숙소 열쇠를 꺼냈다.","Only when the lights faded did I reach for my room key."]],
  53:[["앞줄에서 그분이 손을 흔드셨다. 반가워서 박자를 놓쳤다.","One look at that familiar face up front and I missed a beat."],["마지막 박에 맞춰 맨 앞줄에서 한 분이 일어섰다.","Right on the last beat, one person in the front row stood up."],["후렴에선 다들 목청이 어찌나 큰지 북소리가 안 들렸다.","The crowd sang the chorus so loudly I lost the drums."]],
  54:[["미끄러진 김에 앉아서 수영 가방을 쌌다.","Since I was down there anyway, I packed my bag sitting down."],["깜빡이는 등 아래서 물에 뜨는 요령을 알았다.","Under that flickering light I got the hang of floating."],["반대편 벽을 양손으로 짚었다. 이제 돌아갈 일만 남았다.","Both hands on the far wall. Now for the way back."]],
  55:[["첫 모퉁이를 세 번째 지나며 지도를 반대로 돌렸다.","Third time past the same corner. I turned the map around."],["새로 난 다리를 그려 넣고 그 옆에 오늘 날짜를 적었다.","I drew in the new bridge and wrote today’s date beside it."],["지도에 그린 집 앞에 서서 창가의 꽃까지 마저 그려 넣었다.","Outside the house I’d drawn at nineteen, I sketched the flowers again."]],
  57:[["짝 잃은 양말 네 짝을 찾아 의자 다리에 하나씩 씌웠다.","I found four old socks for the chair legs that night."],["인사를 나누고 나서야 둘 다 쓰레기봉투를 등 뒤로 감추고 있다는 걸 알았다.","First introductions, each of us with a hand behind our back."],["옆집 반찬통에 내 이름을 써도 되겠는데. 벌써 세 번째다.","Three trips back and forth. I could put my name on that dish now."]],
  59:[["수건을 들고 뛰어왔더니 책은 벌써 다 옮기고 셋 다 머리에서 물이 뚝뚝.","I ran back with a towel. The books were safe. All three of us were dripping."],["대출 도장을 너무 세게 찍어서 다음 장에도 날짜가 남았다.","I stamped the date so hard it went through to the next page."],["대출증이 모자라서 수첩까지 뜯어 썼다.","We ran out of library cards and started tearing pages from a notebook."]],
  61:[["영수증에 적힌 수수료를 손가락으로 가리고 다시 봤다.","I reread the bill with my thumb over the fee."],["처음 앉아 본 자리에서 그대로 저녁을 맞았다.","I sat down to try it. By the time I got up it was dark."],["의자를 뒤집지 않았으면 지폐가 붙어 있는 줄도 몰랐겠다.","Good thing I turned the chair over. I’d have missed the money."]],
  63:[["소파에서 일어나는데 뒤에 앉으려는 분이 있다. “거기 젖었어요!”","Someone was about to sit down where I’d been. “It’s wet!”"],["등 뒤에 쿠션을 받쳐 보시더니 집에서 하나 더 가져오셨다.","They tried my cushions and brought out another from home."],["골목 회의가 끝났는데도 다들 찻잔만 돌리며 앉아 있다.","The meeting ended. Nobody moved except to pass the tea."]],
  64:[["끊어진 필름을 잇는 동안 객석에서 결말이 셋이나 나왔다.","While they fixed the film, the audience invented three endings."],["손바닥이 얼얼할 때쯤 극장 불이 켜졌다.","When the lights came up, my palms stung from clapping."],["옆자리 감독님이 물으셨다. “중간이 좀 길죠?”","The director beside me whispered, “A bit long in the middle?”"]],
  66:[["대야를 옮겼더니 이번엔 바닥에 그려 둔 동그라미가 두 개다.","I moved the basin. Two rings on the floor now."],["간밤에 비 왔다고 해서 올라가 봤다. 대야에 먼지만 있다.","Rain last night? All I found in the basin was dust."],["옥상 평상에 앉으니 옆집 지붕도 보인다. 차를 두 잔 탔다.","I could see next door from my new roof deck. I made tea for two."]],
  67:[["이웃들은 내 얼굴보다 무릎을 먼저 알아봤다.","They recognized my knees before they recognized my face."],["발바닥이 보이는 한 장은 내가 먼저 찜했다.","I called dibs on the one with the paw pads."],["고양이 사진 밑에 각자 이름을 적었다. 무릎 주인 이름.","We labeled the cat pictures with the owners of the laps."]],
  68:[["엄마 혼자 오셨다. 세 바퀴째는 나도 같이 돌았다.","Only Mom came. On her third lap I walked with her."],["방명록을 말렸다. 나란히 쓴 두 이름이 살짝 겹쳤다.","I dried the guest book. The two names ran into each other."],["동호회 분들이 떠나고도 한참 렌즈 얘기가 귀에 맴돌았다.","Long after the club left I could still hear them talking lenses."],["옆 가게에서 의자를 받아 오는데 한 분이 또 들어오셨다.","I came back with more chairs just as another visitor arrived."],["빵집 손님인 줄 알았던 분들이 전부 이쪽으로 들어오신다.","Everyone I thought was waiting for bread came in here."],["다음 전시 날짜를 적어 주셨다. 또 제목을 지어야겠네.","A date for my next show. Time to think up more titles."]],
  72:[["가방을 다 뒤져도 졸업장이 없다. 넣어 뒀던 파일째 집에 있다.","My bag held everything but the diplomas. The whole folder was at home."],["교실을 다 쓸고 몽당연필만 한 줌씩 나눠 가졌다.","We swept the classroom and shared out the pencil stubs."],["노란 손바닥, 파란 물결, 무지개. 첫날 공책에 그렸던 그림을 다들 졸업식에 들고 오셨다.","A yellow handprint, blue waves, a rainbow. Everyone had brought the picture from the cover of their first notebook."]],
  76:[["첫 판은 타 버렸다. 동생이랑 싱크대 앞에서 탄 데만 긁었다.","We stood over the sink scraping the burnt bits off the first batch."],["동생이 발라 준 버터가 녹기도 전에 한 입 베어 물었다.","I bit in before the butter my sister spread had time to melt."],["빵이 막 나왔을 때 밀가루 묻은 손끼리 마주쳤다.","The bread came out and our floury palms met in midair."]],
  80:[["셔터가 꼼짝도 안 했다. 그래서 휴대폰으로 발밑에 붙어 있는 우리 둘 그림자를 찍었다.","The shutter stuck. Our shadows touched at our feet."],["휴대폰 화면이 자꾸 꺼져서 네가 손끝으로 톡톡 두드렸다.","You kept tapping the phone screen to stop it going dark."],["그때 찍은 사진을 꺼내자 너랑 나랑 또 똑같이 웃었다.","Out came the old print. We fell into the very same grins."]],
  82:[["불이 꺼진 뒤에야 둘이 마이크에 대고 작별 인사를 했다.","We said goodbye into the mics after the light went out."],["정각을 알리는 소리가 나자 둘이 동시에 시계를 봤다.","At the top of the hour we both glanced at the clock."],["벨이 울리자 수화기 하나에 손이 두 개 올라갔다.","The phone rang. Two hands reached for one receiver."]]
};
// Two more glimpses of the same outcome, in case the die keeps landing there.
// Each pair shares concrete details with the picture and any later callback.
const laterLooks = {
  4:[
    ['건져 보니 내 손바닥에 물만 한가득이었다.','I scooped up a handful of nothing but water.',
     '집에 와서 배를 펴 말렸다. 내일 뒷면으로 한 번 더 접어야지.','I laid it out to dry. Tomorrow I’d fold it the other way.'],
    ['돌부리에 걸릴 때마다 새끼손가락으로 살짝 밀어 주었다.','Every time it ran aground I gave it a nudge with my little finger.',
     '첫 모퉁이까지 배가 앞섰다. 거기서부터는 내가 이겼다.','It beat me to the first corner. I won from there.'],
    ['저 애는 노란 종이로 접었다. 비 오는데 저기만 해가 났다.','Her boat was yellow. One patch of sunshine in the rain.',
     '옆집 애랑 배를 바꿔서 한 번 더 띄웠다. 노란 배는 정말 빨랐다.','We traded boats and launched them again. The yellow one was fast!']
  ],
  5:[
    ['왕관이 걸려서 인사한 채로 선생님을 불렀다.','I had to call my teacher with my head still bowed. The crown was stuck.',
     '엄마가 목에 걸린 왕관을 빼 주며 물었다. “왕님, 괜찮으세요?”','Mom eased the crown off my neck. “All right, Your Majesty?”'],
    ['왕 이름 대신 내 이름을 외쳤다. 객석에서 아빠가 우리 딸도 왕이냐고 물었다.','I insisted the king and I had the same name.',
     '내 이름을 부르자 아빠가 “네!” 하셨다. 연극이 끝나고도 아빠는 한참 왕의 아빠였다.','After the play my teacher crossed out the king’s name and wrote mine.'],
    ['버스에서도 왕관을 안 벗었다. 기사님이 인사를 하셨다.','I kept my crown on for the bus ride. The driver bowed.',
     '집에 와서 세수할 때만 엄마한테 왕을 시켰다.','At home Mom got to be king just long enough for me to wash my face.']
  ],
  7:[
    ['대사 한 줄에 인사만 두 번. 박수는 두 번째가 더 컸다.','One line, two bows. The second bow got more applause.',
     '대사가 생각 안 나서 인사만 두 번 했다. “선생님, 내일도 이렇게 하면 안 돼요?”','“Can I do the two bows again tomorrow, please?”'],
    ['엄마가 자꾸 손가락을 빙빙 돌렸다. 나는 한 번 더 하라는 줄 알았다.','Mom kept twirling her finger. I thought she wanted an encore.',
     '다 외워서 내려왔더니 선생님이 내 손에 들린 대본을 똑바로 돌려 주셨다.','I knew every word. Backstage my teacher turned the script the right way up for me.'],
    ['엄마가 내 대사를 먼저 해 버렸다. 난 엄마 목소리로 따라 했다.','Mom said my line first. I did my best impression of her.',
     '내 대사를 한 줄도 안 빼놓고 따라 하던 엄마. “다음엔 엄마가 무대에 설래?”','After the show I asked Mom, “Want to go onstage next time?”']
  ],
  9:[
    ['‘사징가’ 옆에 카메라도 그려 넣었다. 읽기 쉬우라고.','I drew a camera next to “fotographer” to help with the reading.',
     '‘사징가가 되면 엄마부터 찍어 줄 거야.’ 그 옆에 웃는 엄마 얼굴을 그렸다.','“When I’m a fotographer I’ll take Mom’s picture first.” I drew her smiling.'],
    ['내 방 창문에 파란색을 칠했다. 밖에서 봐도 알게.','I colored my bedroom window blue so I’d spot it from outside.',
     '집 그림을 접었더니 이층의 파란 창문이 반으로 갈라졌다.','The fold in my drawing went right through the blue window upstairs.'],
    ['뒷장 맨 위에 ‘밤새 만화 읽기’를 적었다.','At the top of the back page I put “Read comics all night.”',
     '편지지를 옆으로 돌려야 마지막 소원이 들어갔다. ‘안경 안 쓰기.’','I turned the page sideways to squeeze in “Never wear glasses.”']
  ],
  10:[
    ['콘 끝을 조금만 깨물었는데 아이스크림이 주르륵 흘렀다.','One tiny bite off the tip of the cone and the ice cream poured out.',
     '엄마가 컵을 가져오셨다. 내 것만 마시는 아이스크림이다.','Mom brought out a cup. Mine was the only ice cream you could drink.'],
    ['한 통을 넷이 나눠 먹기로 했다. “잠깐, 너 숟가락이 왜 그렇게 커?”','“Hang on. Why is your spoon so big?”',
     '다 먹고 나니 아이스크림 통 바닥에 네 갈래 길이 났다.','Four little spoon trails met at the bottom of the tub.'],
    ['별똥별이 사라지고도 한참 눈을 감고 있었다. 소원이 길었다.','I kept my eyes shut long after the star was gone. It was a long wish.',
     '불이 들어왔는데도 옥상에 나란히 누워 별똥별이 하나 더 떨어지길 기다렸다.','The lights came back on. We stayed on the roof waiting for one more star.']
  ],
  12:[
    ['뒤에서 내 이름을 부르길래 응원인 줄 알았다. “신발!”','I thought they were cheering me on. “Your shoe!”',
     '양말 한 짝을 벗어 털었다. 운동장이 한 줌이나 쏟아졌다.','I shook out my sock. Half the running track fell out.'],
    ['짝꿍이 손가락 네 개를 펴 보였다. “연습할 때보다 한 등 올랐어!”','My friend held up four fingers. “One place better than practice!”',
     '“너는 사진도 4등 자리에 서.” 일곱이 어깨동무를 하니까 딱 맞았다.','“Fourth in the race, fourth in the photo!” All seven of us linked arms. I fit right in.'],
    ['결승 테이프를 끊자마자 우리 반 쪽부터 봤다. 다 일어나 있었다.','I broke the tape and looked over at my class. Everyone was on their feet.',
     '일등 하고 받아 온 빨간 테이프를 책가방에 묶었다. 내일부터는 걸어도 펄럭이겠다.','I tied the red finish tape to my schoolbag. Tomorrow it’ll fly behind me even if I walk.']
  ],
  13:[
    ['손가락이 하늘을 다 가렸다. “오늘 비 왔다고 하자.”','A finger covered the sky. “Let’s say it rained.”',
     '네가 사진 귀퉁이를 접었다 폈다. 손가락이 생겼다 없어졌다.','You folded and unfolded the corner. Finger gone. Finger back.'],
    ['누구 얼굴이 더 많이 나왔나 자로 재 봤다. 내가 딱 2밀리미터 이겼다.','Whose half of a face was bigger? We got a ruler. I won by two millimeters.',
     '“반씩 나눠 가질까?” 사진을 접으니 네 볼에 내 볼이 닿았다.','“Half each?” I folded the photo. Our cheeks touched.'],
    ['앞니가 깨진 게 보이는데도 넌 이 사진이 제일 좋댔다.','You liked this photo best, gap in my smile and all.',
     '“앞니 고치면 한 장 더 찍자.” 넌 벌써 사진을 지갑에 넣었다.','“Another once I fix my tooth?” You’d already pocketed the print.']
  ],
  14:[
    ['빨간 지갑인 줄 알고 주운 종이봉투를 펼쳤다. 안에 든 건 팥 한 알.','What I took for the purse was a red paper bag. I opened it. One red bean.',
     '“이거요?” 지갑인 줄 알고 빨간 봉투를 들어 보였다. 아저씨가 쓰레기통을 가리켰다.','“Is this it?” I held up what I’d taken for the purse. A red paper bag. The vendor pointed to the bin.'],
    ['지갑을 맡기자 순경 아저씨가 몇 시에 주웠느냐고 물으셨다. 붕어빵이 다 익었을 때라고 할 뻔했다.','The officer asked when I’d found the purse. I nearly said, “Just as the cakes were done.”',
     '파출소를 나서며 장갑부터 꼈다. 주인이 얼른 지갑을 찾으러 왔으면 좋겠다.','Outside the station I put my gloves back on. Hope the owner comes soon.'],
    ['지갑을 찾아 드리고 붕어빵을 받았다. 손도 녹이고 볼도 녹였다.','She got her purse back. I got hot fish-shaped cakes to warm my hands, then my cheeks.',
     '지갑을 돌려드리자 아주머니가 붕어빵을 사 주셨다. 세 번째 건 슈크림이다!','She bought me pastries for finding her purse. Two red bean ones and then, a surprise. Custard!']
  ],
  16:[
    ['손에 남은 북채 하나로 어떻게든 끝까지 쳤다.','I got to the end with the one stick left in my hand.',
     '창고 문 뒤에서 북채를 찾았다. 한쪽 끝에 페인트가 묻었다.','Found the stick behind the garage door. One tip had paint on it.'],
    ['한 곡을 다 치고 나서야 친구가 길게 숨을 내쉬었다. 나도 따라 숨을 내쉬었다.','I heard you breathe out just as the last note faded.',
     '“우리 처음부터 끝까지 한 거 맞지?” 아무도 자리에서 안 일어났다.','“Did we just play the whole thing?” Nobody moved.'],
    ['창문 너머 그분이 손뼉을 치자 우린 처음부터 다시 쳤다.','Our neighbor clapped from the window. We went right back to the start.',
     '옆집 창문이 열렸다. “한 곡만 더! 내일도 이 시간에 해?”','“Same time tomorrow?” Our neighbor wanted to know the show times.']
  ],
  18:[
    ['저렇게 짠 빵은 처음 먹었다. 설탕통은 그대로고 소금통만 반쯤 비어 있었다.','I checked the sugar jar. Still full to the brim.',
     '“언니, 소금이랑 설탕이랑 바뀐 거 아냐?” 동생이 물을 한 잔 더 마셨다.','“Could we put this in soup?” My sister reached for more water.'],
    ['동생은 큰 쪽을 잡고서도 반으로 자르자고 했다. 내 빵을.','She held the bigger half and proposed another split. Of mine.',
     '“언니, 다음엔 내가 자를게.” 큰 쪽을 입에 문 채로 하는 말이다.','“I’ll cut next time,” she said through a mouthful of the bigger piece.'],
    ['동생이 매진 팻말을 걸고 돌아왔다. “우리 아침은?”','She hung up the sold-out sign. “So what’s for breakfast?”',
     '빵을 다 판 돈으로 동생이랑 길 건너에서 김밥을 사 먹었다.','We spent some of the takings on breakfast from the gimbap stall.']
  ],
  19:[
    ['불합격 통지서를 뒤집어 그린 지도 옆에 버스 노선표를 펼쳤다. 바닷집 근처까지 하루 한 대가 간다.','I checked my map on the back of the rejection letter against the bus routes. One bus a day to that seaside cottage.',
     '불합격 통지서 뒤에 그린 바닷집까지 차비가 얼마나 들까. 책상에 저금통을 털었다.','Could I afford the bus to the seaside cottage I drew on my rejection letter? I emptied my piggy bank.'],
    ['합격증을 붙이느라 냉장고 자석을 네 개나 썼다.','It took four magnets to put my acceptance letter on the fridge.',
     '냉장고에 붙인 합격증 앞에서 아빠가 비켜 주질 않으신다. 나도 한 번 더 보고 싶은데.','Dad won’t budge from the fridge. I want another look too.'],
    ['엄마가 장학금 얘기를 이모한테 했다. 그다음은 옆집이었다.','Mom told my aunt about the scholarship. Then the neighbors.',
     '“엄마, 나 장학금 받는대.” 다음 줄은 내가 울어서 읽지 못했다.','“Tuition’s covered.” This time I was the one who couldn’t finish reading.']
  ],
  21:[
    ['종점에서 내려 보니 버스 앞에 ‘차고지’라고 떠 있었다.','I stepped off at the last stop. The sign already read “Depot.”',
     '잠에서 깨 보니 종점이었다. 집까지 걸어가려면 얼마나 걸리냐고 여쭸더니 기사님이 한숨부터 쉬셨다.','I woke up at the last stop and asked how far it was to walk home. The driver sighed.'],
    ['버스에 타서 한 정거장을 가고 나서야 숨이 돌아왔다.','It took me a full stop to catch my breath.',
     '내 뒤로 문이 닫혔다. 한 발만 늦었어도 걸어갈 뻔했다.','The doors shut right behind me. One step slower and I’d be walking.'],
    ['“학생, 어제 이거 두고 갔지?” 기사님이 운전석 옆에서 내 장갑을 꺼내 주셨다.','“You left this here yesterday.” The driver reached down beside the seat for my glove.',
     '기사님한테 장갑을 돌려받았다. 내릴 때는 두 손을 다 흔들어 보였다.','At my stop I waved both gloved hands at the driver.']
  ],
  22:[
    ['마이크가 꺼져 있었다. 삼십 분 동안 내 얘기를 들은 사람은 옆에 앉은 한 사람뿐이었다.','I had exactly one listener. The one sitting next to me.',
     '“우리 오늘 한 얘기 다 기억나요?” 꺼진 마이크 앞에서 빈 테이프를 돌려 봤다.','“Remember what we said?” All the recorder caught was a faint hiss.'],
    ['끝인사에 둘이 이름을 또박또박 말했다. 엄마가 듣고 계실까 봐 내 이름은 두 번.','I read my name a little louder at the end, in case Mom was listening.',
     '대본 맨 밑에 쓴 우리 이름 두 개에 나란히 줄을 그었다.','I underlined both our names at the bottom of the script.'],
    ['야근 중에 듣는다는 분이 엽서를 보내셨다. 우리는 방송실 창문에 붙여 두고 날마다 읽었다.','We taped that first postcard to the glass, writing facing us.',
     '새벽 두 시에 누가 듣나 했더니 야근하는 분이 엽서를 보내 주셨다.','I’d wondered who was listening at two in the morning. Someone working late.']
  ],
  24:[
    ['월급이 들어왔다가 수리비로 다 나갔다. 다시 셔터가 눌리는 카메라 한 대가 남았다.','My pay came and went. At least the camera worked again.',
     '카메라를 고쳤으니 출근길은 걸어야 한다. 찍을 건 많다.','After that repair bill I’ll be walking to work. Plenty to photograph.'],
    ['월급이 들어오는 날과 적금이 빠져나가는 날 사이가 딱 하루다.','Exactly one day between payday and the automatic transfer.',
     '달력에 월급날은 동그라미, 이체일은 세모를 그렸다. 하루 차이다.','A circle for payday, a triangle for the transfer. One day apart.'],
    ['보너스가 들어왔다. 사장님이 국수에 고명을 더 얹어 주셨다.','I told the cook about my bonus. She added extra toppings.',
     '곱빼기를 다 먹고도 봉투에 돈이 남았다. 엄마 것도 포장했다.','Even after a double portion I had bonus money left. One to go for Mom.']
  ],
  27:[
    ['첫 손님이 물으신 건 딱 하나였다. “화장실이 어디죠?”','My first customer had just one question. “Where’s the restroom?”',
     '첫날 장부에 적을 게 없었다. 빌려 드린 화장실 열쇠만 달랑 돌아왔다.','The ledger was blank. All I got back that day was the restroom key.'],
    ['첫 책에 리본을 묶었다 풀었다. 금방 뜯을 텐데 신경이 쓰였다.','I kept retying that bow. Someone would undo it in seconds.',
     '“선물 받으실 분이 좋아하실 거예요.” 처음으로 책을 팔았다.','“They’re going to love it.” There went my first book.'],
    ['창가에 앉은 손님 두 분이 날 불렀다. “우리 셋이 한 달에 한 권씩 같이 읽을까요?”','The two readers at the window invited me to join them. A book a month, just us three.',
     '첫 손님 두 분과 내가 고른 책이 같았다. 다 읽고 다음 달에 여기서 만나기로 했다.','My first two customers and I picked out the same book and agreed to meet next month.']
  ],
  32:[
    ['간판 나사를 풀다 보니 사진관을 열 때 쓴 연필 자국이 나왔다.','Under the sign I found the pencil marks I’d made on opening day.',
     '문을 닫고 간판을 등에 졌다. 내 이름이 이렇게 무거웠나.','I locked up and carried the sign home on my back. My name weighed a ton.'],
    ['문을 열자마자 “늘 찍던 자리요.” 우리 가게에도 단골이 생겼다.','“My usual spot, please.” I have a regular now.',
     '단골손님이 의자를 직접 옮기셨다. “지난번엔 이쯤이었어.”','My regular moved the chair herself. “About here last time.”'],
    ['토요일 마지막 칸에 썼다. ‘낮잠 깨면 전화 주시기로.’','In the last Saturday slot I wrote, “Call when baby wakes up.”',
     '주말 예약이 꽉 차서 아기들 웃길 장난감을 하나 더 샀다.','The whole weekend booked. I bought another toy to coax out smiles.']
  ],
  35:[
    ['인사 발표가 끝났다. 내 이름 옆에 또 작년이랑 같은 직함이 적혔다.','They posted the list. Next to my name, the same title as last year.',
     '승진 명단에 내 이름이 없었다. 옆자리 후배가 말없이 커피를 두 잔 들고 왔다.','My name wasn’t on the promotion list. A junior colleague brought two coffees without a word.'],
    ['명패는 그대로인데 월급이 올랐다. 이 돈으로 옥상에 뭘 좀 심어 볼까.','Same title, a little more pay. I started adding up what I’d need for a rooftop garden.',
     '두 달치 명세서를 불빛에 비춰 봤다. 직급은 그대로고 월급만 딱 모종 두 포기 값만큼 올랐다.','I held both pay slips up to the light. No promotion. A raise just big enough for two tomato plants.'],
    ['처음으로 팀장 자리에 앉아 봤다. 다들 나만 쳐다본다.','I sat at the team lead’s desk. Everyone looked at me.',
     '“팀장님이 사세요.” 승진하고 처음 받은 부탁이다.','“Lunch is on you, boss.” My first request as team lead.']
  ],
  37:[
    ['젖은 봉투 밑에서 내 이름이 거꾸로 묻어났다.','The wet envelope left my name in reverse on the table.',
     '수십 년 묵은 봉투에 물이 들었다. 빨래집게 두 개로 널었다.','Water soaked the old envelope. I hung it up with two clothespins.'],
    ['수건을 펼쳐 보니 봉투 귀퉁이만 조금 눅눅했다.','I opened the towel. Only one corner was still damp.',
     '마른 수건 한가운데 봉투를 두고 손바닥으로 살살 눌렀다.','I pressed the envelope gently into a dry towel.'],
    ['짐을 나르던 이웃이 우표 값을 귀띔해 줬다. 봉투를 두 손으로 고쳐 쥐었다.','When I heard what the stamp was worth, I held the envelope with both hands.',
     '옆집 애가 우표를 한참 들여다봤다. “이거 한 장이면 자전거 사요.”','The kid next door studied my stamp. “That could buy me a bike.”']
  ],
  38:[
    ['틀을 거꾸로 들고 흔들었다. 빵보다 동생 팔이 먼저 내려왔다.','By the time we got the bread unstuck we were covered in flour.',
     '“언니, 저 끝 좀 잘라 봐.” 틀에 달라붙은 빵을 한쪽씩 떼어 먹었다.','“Cut that end off.” My first time slicing bread inside an oven.'],
    ['동생이랑 마주 앉으니 빵 하나 먹는 데도 한 시간이 걸린다.','Across from my sister, it took an hour to finish one piece of bread.',
     '빵이 식었다. 동생이 따뜻한 차를 더 따라 줬다.','The bread went cold. My sister poured more hot tea.'],
    ['바닷가에 와서 다들 산 모양 빵부터 찾는다.','Everyone comes to the seaside asking for the bread shaped like a mountain.',
     '동생이 빵을 포장할 동안 나는 대기표를 나눠 줬다.','My sister wrapped loaves while I handed out numbers.']
  ],
  39:[
    ['세워도 눕혀도 소파가 안 들어갔다. 결국 골목 담벼락에 바짝 붙여 놨다.','We tipped the sofa every which way. Half of it fit.',
     '문에 낀 소파를 겨우 빼냈다. 골목에 내놓고 거기 앉아 점심을 먹었다.','The sofa was wedged in the door. Lunch on the alley half, then.'],
    ['‘부엌’이 적힌 상자 여섯 개. 전부 열어도 가위가 없다.','Six boxes marked “Kitchen.” No scissors in any of them.',
     '부엌 상자 여섯 개를 다 풀었더니 똑같은 국자가 셋이다.','I finished unpacking the kitchen. Three identical ladles.'],
    ['이웃이 건넨 짜장면을 상자 위에 올려놓고 먹었다.','I ate the noodles from next door on top of a packing box.',
     '그릇을 돌려드리러 갔다가 옆집 식구 이름을 다 외워 왔다.','I went to return the bowls and learned the names of the whole family.']
  ],
  42:[
    ['지휘자가 내 쪽만 보고 입 모양으로 “아직” 하셨다. 이미 늦었다.','The conductor mouthed “Not yet” in my direction. Too late.',
     '연습을 마치고 다들 내 첫 음을 정확히 기억했다. 나 혼자 들어간 그 음.','Everyone remembered my first note. Hard to miss a solo that early.'],
    ['옆에서 작은 소리로 가사를 알려 주셨다. 입 모양만 봐도 들렸다.','My neighbor whispered the words. By then I could lip-read them.',
     '옆 사람이랑 같이 숨 쉬고 같이 입 벌리니 끝까지 불렀다.','I matched my neighbor breath for breath. We made it to the end.'],
    ['내 차례에 옆 사람들이 한꺼번에 소리를 줄였다. 거기서부터 독창이다.','The voices around me faded on cue. Time for my solo.',
     '집에서 독창 연습을 하다 멈췄다. 옆방에서 박수 소리가 났다.','I tried the solo once more at home. Someone clapped in the next room.']
  ],
  45:[
    ['네가 보낸 사진엔 신발장이 있었다. 여긴 입구부터 다르다.','Same noodle shop, so why does yours have floor cushions?',
     '“우리 집 앞이라니까!” 둘이 동시에 말했다.','“The one by my place!” We both said it at once.'],
    ['네 지갑 속 사진 한 장 때문에 냉면에 얼음이 다 녹았다.','By the time we put the photo away the ice in our noodles had melted.',
     '냉면 그릇을 치우고 나서야 사진을 다시 꺼낼 수 있었다.','We waited for the bowls to be cleared before taking out the photo again.'],
    ['옛날 사진 얘기를 하다 보니 창밖에 첫 버스가 지나갔다.','We were still talking about the old photo when the first bus went by.',
     '“벌써 아침이야?” 그 말투까지 학교 다닐 때랑 똑같다.','“Morning already?” You sounded exactly like you did at school.']
  ],
  46:[
    ['비에 젖은 돗자리가 오늘 내 짐 중에 제일 무겁다.','The wet mat was the heaviest thing I brought home.',
     '장터에서 첫 손님보다 소나기가 먼저 왔다.','A downpour beat my first customer to market.'],
    ['국숫값을 치르고 나니 주머니에 동전이 하나도 없다.','After lunch there wasn’t a coin left in my pocket.',
     '아침 내내 번 돈이 칼국수 한 그릇으로 바뀌었다.','A whole morning of trading bought one bowl of noodles.'],
    ['마지막 물건까지 팔고 수레에 앉아 잠깐 쉬었다.','I sold the last thing and sat in the empty cart for a rest.',
     '마지막 물건까지 팔자 손님이 빈 수레를 가리켰다. “이것도 팔아요?”','“Is the cart for sale?” I was counting on that for the trip home.']
  ],
  47:[
    ['아이들이 내 대사를 알려 줬다. 나는 대답 대신 절부터 했다.','The kids fed me the line. Out came another bow.',
     '오늘도 대사는 안 떠오르고 인사받던 얼굴들만 또렷하다.','I still can’t recall the line. I remember every face in the audience.'],
    ['두 번째 인사를 기다리며 아이들이 허리를 반쯤 숙이고 서 있다.','The kids stood halfway bent, waiting for the second bow.',
     '“하나, 둘!” 박자를 붙여 주니 두 번 다 나란히 숙였다.','“One, two!” The whole class bowed in time. Twice.'],
    ['내가 고개를 들기도 전에 아이들이 인사를 한 번 더 했다.','Before I could straighten up the kids took another bow.',
     '“우리 선생님은 원래 두 번 하셔.” 앞줄 아이가 신입생한테 알려 줬다.','“Our teacher always bows twice,” a kid explained to the newcomer.']
  ],
  49:[
    ['나는 맨바닥에, 고양이는 내 방석에. 그러고 한참 있었다.','Me on the ground, the cat on my cushion. Neither of us moved.',
     '방석을 살짝 당겼더니 발톱이 네 개나 나왔다. 그냥 써라.','I tugged the cushion. Four claws appeared. All yours.'],
    ['어제 앉았던 자리를 손으로 짚었다. 한 뼘쯤 다가왔네.','I put my hand where the cat sat yesterday. One palm closer.',
     '오늘은 꼬리 끝으로 내 운동화를 두 번 건드렸다.','Today the tip of that tail brushed my shoe twice.'],
    ['골골대는 소리가 무릎에서 났다. 나도 하품이 났다.','The purring in my lap made me yawn.',
     '첫 무릎잠이 이렇게 길 줄 알았으면 물이라도 가져올걸.','Had I known how long this first lap nap would last, I’d have brought water.']
  ],
  50:[
    ['재생 버튼을 젓가락으로 살살 건드려 봤다. 꿈쩍도 안 한다.','I nudged the play button with a chopstick. It wouldn’t budge.',
     '전파사 아저씨가 버튼을 보더니 안경을 한 번 닦으셨다.','The repairman took one look at the button and cleaned his glasses.'],
    ['보관소 상자 밑에서 먼지를 털고 보니 우리 테이프였다.','I blew the dust off the bottom of the box. Our tape.',
     '돌려받은 상자를 안고 버스에서 빈자리가 나도 서서 왔다.','I held the box all the way home on the bus, even when a seat opened up.'],
    ['보관소에 찾아간 사람은 둘, 받아 온 테이프도 둘.','Two of us went to lost and found. Two tapes came home.',
     '“하나는 내가 가져도 되죠?” 벌써 하나씩 들고 있었다.','“Mind if I keep one?” We were already holding one apiece.']
  ],
  51:[
    ['탑승구 직원이 커다란 유리창 너머를 가리켰다. 내 비행기였다.','The gate agent pointed out the window. There went my flight.',
     '비행기를 놓치고 공항 사진만 서른 장 찍었다.','Missed my flight. Took thirty photos of the airport.'],
    ['바다가 왼쪽으로 쏠린 사진을 숙소 벽에 조금 비스듬히 붙였다.','I hung the sloping seascape at an angle in my room.',
     '사진을 살짝 돌려 봤다. 바다는 평평해졌는데 내가 기운다.','I turned the photo a little. The sea was level. Now I was tilting.'],
    ['오로라가 나올 때마다 장갑을 벗고 셔터를 눌렀다. 해가 뜰 때까지.','Gloves off for every flare of the northern lights. Right up to sunrise.',
     '같이 보던 사람들이 다 들어간 뒤에도 하늘이 계속 초록빛이었다.','The sky was still green long after everyone else had gone inside.']
  ],
  53:[
    ['창문 너머로 앙코르를 외치던 분이 눈에 띄자 하마터면 북채를 놓칠 뻔했다.','At the sight of my old neighbor the sticks slipped in my hands.',
     '박자 놓친 걸 알아채고 그분이 손뼉으로 넷을 세어 주셨다.','My neighbor heard me slip and clapped me back in. Four beats.'],
    ['곡이 끝나자마자 앞줄에 앉은 그분하고 눈이 마주쳤다.','At the last note I met my neighbor’s eyes in the front row.',
     '옛날처럼 창문을 열 필요도 없었다. 맨 앞까지 다 들렸단다.','No window to open this time. Every note reached the front row.'],
    ['그분이 첫 소절을 따라 불렀다. 두 번째부턴 객석 전체가 불렀다.','My neighbor sang the first line. The audience took the second.',
     '후렴에서 연주를 멈춰 봤다. 노래는 한 소절도 안 비었다.','We stopped playing in the chorus. The crowd didn’t miss a word.']
  ],
  54:[
    ['탈의실에서 넘어진 소리가 샤워실까지 들렸단다.','Apparently they heard me fall all the way from the showers.',
     '아픈 데 없냐고 물어보시는데 창피해서 수건부터 썼다.','“Are you hurt?” I hid my face in a towel.'],
    ['천장 등 하나가 켜졌다 꺼졌다. 그동안 나도 물에 떠 있었다.','One light blinked on and off. All that time I stayed afloat.',
     '귀까지 물에 잠기니 깜빡이는 불빛만 보였다.','With my ears underwater all I noticed was that flickering light.'],
    ['반대편에서 선생님이 내 손을 잡았다. 처음으로 끝까지 왔다.','My instructor took my hand at the far wall. My first full length.',
     '벽을 짚은 채로 방금 건너온 길이를 한참 바라봤다.','I held on to the wall and looked back at how far I’d come.']
  ],
  55:[
    ['첫 갈림길에 서서 열아홉 살의 나한테 길을 묻고 싶었다.','At the first fork I wished I could ask my nineteen-year-old self for directions.',
     '길을 물으러 들어간 가게에서 또 물어봤다. “저 아까 왔었죠?”','I went in to ask the way. “I’ve been in here before, haven’t I?”'],
    ['지도에 다리 하나 그려 넣으니 양쪽 길이 이어졌다.','One bridge in pencil and the two roads on my map finally met.',
     '다리를 건너자 그때 그린 길이 다시 나타났다.','Across the new bridge I picked up the road I’d drawn so long ago.'],
    ['그때 그린 집에 누가 살고 있다. 창문에 꽃도 내놓으셨다.','Someone lives in the house I drew. There are even flowers at the window.',
     '창가에 물 주던 분한테 내 지도를 펼쳐 보였다. “우리 집이네?”','I showed my map to the woman watering the flowers. “That’s my house!”']
  ],
  57:[
    ['쪽지를 떼고 의자를 들어 옮겨 봤다. 생각보다 묵직하다.','I took down the note and tried lifting the chair. Heavier than I thought.',
     '밤 열 시. 의자 끄는 소리가 날까 봐 그냥 서서 귤을 먹었다.','Ten at night. I ate my tangerine standing up to spare them the noise.'],
    ['“먼저 버리세요.” 현관 앞에서 서로 길을 비켜 줬다.','“You go first.” We kept stepping aside for each other.',
     '쓰레기봉투를 감춘 손이 저릴 때쯤 옆집 분이 먼저 웃으셨다.','My hidden bag was cutting into my hand when my neighbor started laughing.'],
    ['빈 통을 돌려드린 게 언젠지 모르겠다. 오늘은 파전이다.','I can’t recall the last time that tub went back empty. Scallion pancakes today.',
     '“이제 통은 댁에서 쓰세요.” 그러고는 반찬을 한가득 또 주셨다.','“Just keep the tub.” My neighbor filled it one more time.']
  ],
  59:[
    ['첫 모임 때 읽은 책을 수건으로 감쌌다. 그 두꺼운 책이 쏙 들어갔다.','I wrapped our first book in a towel. All those pages, and it fit just right.',
     '양동이를 다 갖다 놨더니 거짓말처럼 비가 그쳤다. 이왕 꺼낸 수건으로 책꽂이를 닦았다.','Just as I set down the last bucket, the rain stopped. I used my towel to dust the shelves.'],
    ['처음 찍은 대출 도장이 거꾸로다. 책을 돌려서 다시 찍었다.','My first library stamp came out upside down. I turned the book and tried again.',
     '“며칠까지 빌려도 돼요?” 내가 찍은 첫 반납 도장을 손가락으로 짚어 드렸다.','“When is it due?” I pointed to the first date I’d stamped.'],
    ['대출 줄 맨 뒤에 창가 모임 식구들이 서 있었다.','At the end of the checkout line stood my old reading group.',
     '오늘 새로 만든 대출증만 서른 장. 처음엔 세 장이면 됐는데.','Thirty new library cards today. We used to need just three.']
  ],
  61:[
    ['의자를 들고 나오는데 영수증이 더 무겁게 느껴졌다.','As I carried out the chair, the receipt felt even heavier.',
     '낙찰가 아래 수수료를 보고 다시 한번 앉았다.','I read the fee below my bid and sat right back down.'],
    ['앉은 채로 손잡이를 쓸어 보다가 집에 갈 시간을 놓쳤다.','I ran my hands along the armrests and lost track of time.',
     '돈을 치르고도 못 일어났다. 의자가 생각보다 푹신했다.','I’d already paid but couldn’t get up. It was that comfortable.'],
    ['낡은 지폐를 펴 놓고 의자 밑을 한 번 더 들여다봤다.','I smoothed the old banknote flat and peeked under the seat again.',
     '지폐를 떼어 내고 나니 그 자리만 새것처럼 하얗다.','Under the banknote was a patch of fabric as clean as new.']
  ],
  63:[
    ['바지를 갈아입고 내려와 소파에 종이를 붙였다. ‘아직 젖었음.’','I changed my trousers and stuck a sign on the sofa. “Still wet.”',
     '오늘 골목에서 같은 모양으로 바지 젖은 사람을 둘 더 봤다.','Two more people in the alley had the same wet patch on their trousers.'],
    ['쿠션 하나를 옆에 끼우니 소파에서 일어나기 아까웠다.','Once I wedged in that cushion I didn’t feel like getting up.',
     '소파에 둔 쿠션을 찾으러 나왔다가 나도 옆에 앉았다.','I went out to fetch my cushion and ended up sitting down too.'],
    ['소파에 세 명, 팔걸이에 두 명. 골목 회의를 시작했다.','Three on the sofa, two on the arms. The neighborhood meeting began.',
     '회의록 맨 위에 장소를 썼다. ‘우리 집 앞 소파.’','At the top of the minutes I put “On the sofa outside my house.”']
  ],
  64:[
    ['화면이 꺼지자 뒷자리에서 “둘이 만났겠지, 뭐.”','The screen went dark. “I suppose they got together,” said someone behind me.',
     '마지막 장면을 못 본 사람들끼리 극장 앞에서 한참을 서 있었다.','None of us saw the ending. We lingered outside the theater talking it over.'],
    ['엔딩 음악이 끝나도록 옆자리랑 나랑 둘이 박수를 쳤다.','My neighbor and I kept clapping until the music stopped.',
     '손뼉 치느라 다 켜진 불도 못 봤다. 벌써 다음 회차다.','I was still clapping when they switched on the lights for the next show.'],
    ['“제가 만든 영화예요.” 진작 말씀하시지. 하품은 참을 수 있었는데.','“I made this film.” Had I known, I’d have stifled that yawn.',
     '옆자리 감독님이 가장 좋았던 장면을 물어 오셨다. 잠이 확 깼다.','The director beside me asked about my favorite scene. Wide awake now.']
  ],
  66:[
    ['방금 메운 곳은 말랐다. 바로 옆에서 물이 똑똑 샌다.','Dry where I patched it. Drip, drip, right next door.',
     '대야를 옮겨 놓고 누웠다. 이번엔 발치에서 물소리가 났다.','I moved the basin and lay down. Another drip by my feet.'],
    ['다음 날 아침 골목은 젖었는데 천장엔 얼룩 하나 없다.','The alley was wet in the morning. Not a mark on the ceiling.',
     '밤새 쏟아진 비를 아침 뉴스로 알았다. 대야를 치웠다.','The news told me it had poured overnight. I put the basin away.'],
    ['옥상 평상에 앉아 차를 마셨다. 남은 수리비로 제일 잘 산 물건이다.','Tea on my new rooftop bench. Money well spent.',
     '비가 그치자 수건 한 장 들고 새 평상을 닦으러 올라갔다.','When the rain let up I took a towel up to dry my new bench.']
  ],
  67:[
    ['사진마다 고양이는 선명한데 내 얼굴이 한 장도 없다.','The cat was in perfect focus. My face was in none of the pictures.',
     '고양이 뒤로 나온 바지 무늬를 보고서야 내 사진을 골랐다.','I found my picture by the pattern of the trousers behind the cat.'],
    ['다들 한 장씩 골랐다. 내가 고른 건 분홍색 발바닥.','One photo each. I went for those pink paw pads.',
     '한 장만 고르라니 옆집 분이 웃으셨다. 그 애가 직접 골라 줬으면 좋겠다면서.','I said to pick just one. My neighbor asked the cat.'],
    ['내 무릎에서만 잔다더니 옆집에서도 그렇게 알고 계셨다.','I thought mine was the only lap. So did my neighbor.',
     '사진을 늘어놓고 세어 봤다. 이 골목에서만 무릎이 여섯이다.','We lined up the prints and counted six different laps on this street alone.']
  ],
  68:[
    ['한 바퀴 돌고 엄마가 또 입구로 가셨다. “한 번 더 봐도 되지?”','After one lap Mom went back to the entrance. “Can I go around again?”',
     '방명록에 이름은 하나. 엄마가 동그라미는 세 개 그려 두셨다.','One name in the book. Mom had drawn three little circles beside it.'],
    ['우산이 두 개 놓인 동안 방명록에 두 줄이 늘었다.','Two umbrellas by the door. Two new lines in the guest book.',
     '비가 그쳤는데도 두 분은 입구 사진 앞에 서 계셨다.','The rain stopped. My two visitors were still studying the first photo.'],
    ['어느 렌즈로 찍었느냐는 질문만 벌써 세 번째다.','The camera club asked about my lens for the third time.',
     '동호회 분들이 렌즈를 바꿔 끼워 가며 내 사진을 찍어 주셨다.','The club members took turns trying different lenses on me.'],
    ['빌려 온 의자에 앉으려는데 손님 한 분이 더 오셨다.','Just as I went to sit on a borrowed chair another guest arrived.',
     '옆 가게 사장님이 이번엔 먼저 의자를 들고 오셨다.','This time the shopkeeper brought a chair before I could ask.'],
    ['빵집 앞에서 줄을 정리하다 내 전시장까지 따라왔다.','I followed the line from the bakery all the way to my own door.',
     '빵 사러 나갔다가 내 전시를 보려는 줄 맨 끝에 섰다.','I went out for bread and ended up at the back of my own queue.'],
    ['다음 전시 날짜를 손바닥에 적어 왔다. 초대장이 있는데도.','I wrote the next show date on my hand even with the invitation in my pocket.',
     '새 전시 초대장을 열 번은 펼쳐 봤다. 내 이름이 맞다.','I unfolded the next invitation ten times. That really is my name.']
  ],
  72:[
    ['졸업장은 집에 두고 포장용 리본만 챙겨 왔다.','I’d brought the ribbons and left the diplomas at home.',
     '학생들이 웃었다. “선생님도 준비물 안 가져오실 때가 있네요.”','The class laughed. “Even teachers leave things at home!”'],
    ['책상 밑에서 주운 몽당연필이 양손에 한가득이다.','Two handfuls of pencil stubs from under the desks.',
     '교실을 다 쓸고 제일 짧은 연필 하나를 주머니에 넣었다.','After we swept the classroom I pocketed the shortest pencil.'],
    ['학사모에 얼굴이 가려져도 누군지 안다. 저 노란 손바닥을 그려 온 분은 오늘도 맨 뒷줄이다.','I knew who was under that cap. Yellow Handprint still sat in the back row.',
     '“선생님, 이거 기억나세요?” 노란 손바닥을 내밀며 웃으셨다. 글을 배우기 전, 그분의 서명이었다.','“Remember this?” He held up a yellow handprint. It was his signature before he learned to write.']
  ],
  76:[
    ['탄 냄새가 나자마자 동생이 오븐 앞에서 고개를 저었다.','At the first whiff of smoke my sister shook her head.',
     '새벽부터 굽길 잘했다. 탄 빵을 버리고 다시 할 시간이 있었다.','Good thing we started so early. Time to replace the burnt batch.'],
    ['동생이 버터를 발라 주는데 손등에 주름이 참 많았다.','I noticed the lines on my sister’s hands as she buttered the bread.',
     '오븐 옆에 나란히 앉아 버터가 녹는 걸 보며 빵을 먹었다.','We ate side by side by the oven, watching the butter melt.'],
    ['내민 손바닥에 동생 손이 닿았다. 밀가루가 한 번에 날렸다.','Our palms met in a cloud of flour.',
     '손뼉 치고 나서 앞치마를 보니 동생 손자국이 하나 찍혀 있다.','After the high five I found my sister’s handprint on my apron.']
  ],
  80:[
    ['고장 난 카메라를 내려놓고 휴대폰으로 우리 그림자를 찍었다.','We put down the broken camera and took a phone photo of our shadows.',
     '네가 길바닥에 선을 그었다. “여기 서야 그림자가 안 잘려.”','You drew a line on the ground. “Stand here so our shadows fit.”'],
    ['네가 휴대폰을 조금만 더 높이 들라기에 아예 까치발을 들었다.','You wanted the phone a little higher. I went up on tiptoes.',
     '휴대폰 화면을 같이 보느라 이번엔 이마를 부딪쳤다.','We bumped foreheads trying to see the picture on the phone.'],
    ['셔터가 눌리는 순간 네가 웃었다. 나도 참을 수가 없었다.','You laughed just as the shutter clicked. I couldn’t help joining in.',
     '옛날 사진과 오늘 사진을 나란히 놓고 네가 먼저 웃기 시작했다.','We put the old photo beside the new one. You started laughing first.']
  ],
  82:[
    ['방송이 끝난 줄 모르고 한참 마이크에 대고 얘기했다.','We talked into the mic long after we’d gone off air.',
     '마지막 인사는 우리끼리 들었다. 빨간 불이 한발 먼저 꺼졌다.','Only we heard the sign-off. The red light went out a moment too soon.'],
    ['정각에 맞춰 테이프를 멈췄다. 손이 아직도 그 버튼을 기억한다.','I stopped the tape on the hour. My hand still knew where the button was.',
     '시계가 한 바퀴 도는 동안 둘 다 헤드폰을 안 벗었다.','Neither of us took off the headphones as the minute hand went around.'],
    ['전화벨이 울리자마자 서로 받으라고 손을 내저었다.','The phone rang. We each waved at the other to answer it.',
     '수화기를 가운데 두고 고개를 바짝 기울였다. “네, 듣고 있어요.”','We leaned in over the receiver. “Yes, we’re listening.”']
  ]
};
// Normal replays always draw a different promise. Each gets a different
// pair of first impressions at the bus stop, without drawing another die.
const nightBus=[
  [
    ['“다 왔어요.” 눈을 비비고 보니 우리 집에서 열두 정거장이나 더 왔다.','“End of the line.” I rubbed my eyes. Twelve stops past home.'],
    ['“여기서 주무시면 내일 첫차 타요.” 종점에서 기사님이 웃으셨다.','“You’ll be on the morning run at this rate.” The driver grinned. Last stop.'],
    ['기사님이 어깨를 톡톡 두드리셨다. 종점까지 오는 동안 뺨에 창틀 자국이 났다.','A tap on my shoulder. I’d slept to the end of the line with my cheek against the window frame.'],
    ['눈을 뜨니 기사님이 내 가방까지 들어 주고 계셨다. “종점이에요.”','I opened my eyes. The driver was holding my bag for me. “Last stop.”']
  ],[
    ['“천천히 와요.” 기사님이 문을 잡아 주셨는데도 뒷자리까지 뛰어갔다.','“Take your time.” The driver held the doors for me. I ran all the way to the back anyway.'],
    ['막차에 올라타자마자 신발 끈부터 묶었다. 언제부터 풀려 있었지?','I caught the last bus and bent to tie my shoe. How long had it been loose?'],
    ['막차를 잡았다. 손잡이를 쥔 팔까지 두근거린다.','I caught the last bus. I could feel my pulse in the hand gripping the rail.'],
    ['막차에 올라 “감사” 하고 숨을 한 번 쉬었다. “합니다.”','I made the last bus. “Thank,” I said, gasping for air. “You.”']
  ],[
    ['기사님이 내 맨손을 보더니 장갑 한 짝을 꺼내셨다. “이 손 맞죠?”','The driver saw my bare hand and held out a glove. “Right hand?”'],
    ['운전석 옆에 내 장갑이 집게로 걸려 있었다. “어제부터 기다렸어.”','My glove hung from a clip by the driver’s seat. “Been waiting for you since yesterday.”'],
    ['기사님이 돌려주신 장갑을 꼈다. 히터 옆에 두셨는지 이쪽 손만 따뜻하다.','I put on the glove the driver handed back. It must have been by the heater.'],
    ['“장갑 찾으러 왔지?” 기사님이 내 손에 꼭 맞는 한 짝을 꺼내셨다.','“Here for your glove?” The driver handed it over. A perfect fit.']
  ]
];
// Each reading keeps the child’s words in view. Rows follow the three
// childhood letters, then the magnifier, unfolded page and reply pictures.
const reread=[
  [
    [
      ['‘사징가가 되면 엄마부터 찍어 줄 거야.’ 돋보기 속 엄마가 웃고 있다.','“When I’m a fotographer I’ll take Mom’s picture first.” Mom smiles under the lens.'],
      ['돋보기로 ‘사징가’ 옆에 그린 카메라를 봤다. 셔터가 내 얼굴만 하다.','I held the lens over the camera beside “fotographer.” The shutter button was as big as my face.'],
      ['‘나는 커서 사징가가 될 거야.’ 돋보기를 치워도 그 줄은 읽힌다.','“I’ll be a fotographer.” I can read that line even without the lens.']
    ],[
      ['‘사징가가 되면 엄마부터 찍어 줄 거야.’ 엄마 얼굴은 접히지 않게 살짝 비켜 접었다.','“When I’m a fotographer I’ll take Mom’s picture first.” I folded the page clear of her face.'],
      ['‘나는 커서 사징가가 될 거야.’ 줄을 두 번이나 그어 놨다.','“I’ll be a fotographer.” Two lines under that one.'],
      ['‘나는 커서 사징가가 될 거야.’ 연필로 그린 카메라를 눌러 봤다. 찰칵.','“I’ll be a fotographer.” I pressed the shutter on my pencil sketch. Click.']
    ],[
      ['‘나는 커서 사징가가 될 거야.’ 답장 첫 줄에 썼다. ‘그럼 나도 한 장 찍어 줘.’','“I’ll be a fotographer.” I wrote back, “Will you take my picture too?”'],
      ['‘사징가가 되면 엄마부터 찍어 줄 거야.’ 답장에 엄마가 웃는 사진을 넣었다.','“When I’m a fotographer I’ll take Mom’s picture first.” I tucked a photo of Mom smiling into my reply.'],
      ['‘나는 커서 사징가가 될 거야.’ 답장에 카메라를 그렸다. 내 게 더 못생겼네.','“I’ll be a fotographer.” I drew a camera in my reply too. Mine came out worse.']
    ]
  ],[
    [
      ['‘파란 창문은 내 방이야.’ 돋보기 속에서 작은 손이 흔들린다.','“The blue window is mine.” Under the lens a tiny hand waves.'],
      ['‘파란 창문이 있는 집에서 살래.’ 돋보기를 옮겨 보니 현관에 내 신발도 있다.','“I want a house with a blue window.” I slid the lens down. Even my shoes were by the door.'],
      ['‘파란 창문은 내 방이야.’ 돋보기로 보니 유리까지 온통 파랗다.','“The blue window is mine.” A closer look. I’d colored the glass blue too.']
    ],[
      ['‘파란 창문은 내 방이야.’ 접힌 자리를 펴 보니 이층에서 내가 손을 흔든다.','“The blue window is mine.” I smoothed out a crease and there I was, waving from upstairs.'],
      ['‘파란 창문이 있는 집에서 살래.’ 손끝에 파란색이 조금 묻었다.','“I want a house with a blue window.” A little blue came off on my finger.'],
      ['‘파란 창문은 내 방이야.’ 이층까지 손가락으로 계단을 짚어 올라갔다.','“The blue window is mine.” My fingers walked up the stairs to my room.']
    ],[
      ['‘파란 창문은 내 방이야.’ 답장에 그린 파란 창가엔 화분을 놨다.','“The blue window is mine.” I drew a pot of flowers in my own blue window.'],
      ['‘파란 창문이 있는 집에서 살래.’ 답장을 쓰다 파란 연필을 깎았다.','“I want a house with a blue window.” Halfway through my reply I sharpened a blue pencil.'],
      ['‘파란 창문은 내 방이야.’ 답장 속 파란 창문에 손 흔드는 나를 그렸다.','“The blue window is mine.” In my reply I drew myself waving back from a blue window.']
    ]
  ],[
    [
      ['‘안경 안 쓰기.’ 코끝에 걸친 안경을 밀어 올리고 돋보기를 댔다.','“Never wear glasses.” I pushed mine up my nose and reached for the magnifier.'],
      ['돋보기로 한 글자씩 읽었다. ‘안경 안 쓰기.’','One word at a time through the lens. “Never wear glasses.”'],
      ['‘안경 안 쓰기.’ 돋보기를 들고 한참 웃었다.','“Never wear glasses.” I sat there laughing, magnifier in hand.']
    ],[
      ['‘밤새 만화 읽기.’ 아직 못 해 봤다. 책장에 뭐가 있더라.','“Read comics all night.” Still on the list. What have I got on the shelf?'],
      ['‘안경 안 쓰기.’ 그건 벌써 틀렸다. ‘밤새 만화 읽기’는 해 볼 만하다.','“Never wear glasses.” Too late. “Read comics all night.” That I could try.'],
      ['‘밤새 만화 읽기.’ 그 줄이 보이게 접어 책갈피로 끼웠다.','“Read comics all night.” I folded the page into a bookmark with that line showing.']
    ],[
      ['‘밤새 만화 읽기.’ 답장에 썼다. ‘딱 한 권만 더 읽고 잘게.’','“Read comics all night.” I wrote back, “Just one more before bed.”'],
      ['‘안경 안 쓰기.’ 답장에는 안경 쓴 내 얼굴을 그렸다.','“Never wear glasses.” I drew myself in my glasses in the reply.'],
      ['‘밤새 만화 읽기.’ 답장에 내가 제일 좋아하는 만화 제목을 적었다.','“Read comics all night.” I wrote the name of my favorite comic in the reply.']
    ]
  ]
];
const evenFace={
  rain:[
    ['장화 앞에서 배가 기울었다. 손바닥으로 건져 올리니 종이 한 장이다.','My boat tipped over by my boot. I fished out a flat sheet of paper.'],
    ['배가 모퉁이를 돌았다. 나도 따라 돌다가 장화 한 짝이 벗겨졌다.','My boat rounded the corner. I lost a boot trying to keep up.'],
    ['옆집 애가 노란 배를 밀어 줬다. 내 배랑 뱃머리가 딱 맞닿았다.','The girl next door gave her yellow boat a push. Our boats met nose to nose.']
  ],
  snow:[
    ['눈사람이 옆으로 푹 쓰러졌다. 일으켜 주려다 나도 옆에 누웠다.','My snowman fell over. I tried to help him up and landed beside him.'],
    ['눈사람을 손바닥에 올려놓고 살살 걸었다. 흔들리면 코가 떨어진다.','I took tiny steps with a snowman in my palm. One jolt and off goes his nose.'],
    ['옆집 애랑 눈사람을 만들었다. 목도리를 매 주느라 둘이서 한 바퀴 돌았다.','The girl next door and I walked all the way around our snowman to tie his scarf.']
  ],
  5:[
    ['절을 했더니 왕관이 눈을 가렸다. 신하 한 명이 왕관을 들어 줬다.','I bowed and my crown slid over my eyes. A courtier had to lift it for me.'],
    ['왕 이름 대신 내 이름을 말했더니 아빠가 “응?” 하셨다.','I gave my name instead of the king’s. “Yes?” said Dad.'],
    ['집에 와서도 왕관을 안 벗었다. 머리 감을 때만 잠깐 벗었다.','I kept my crown on at home. I only took it off to wash my hair.']
  ],
  7:[
    ['대사를 잊고 절만 두 번 했다. 두 번째는 좀 길게 했다.','I forgot my line and bowed twice. I made the second one last.'],
    ['내 대사가 끝나자 친구가 대본을 돌려 줬다. 어쩐지 글자가 안 보이더라.','My friend turned my script right side up after my last line. No wonder I couldn’t read it.'],
    ['엄마랑 내가 동시에 대사를 했다. 다음 줄은 엄마가 빨랐다.','Mom and I said my line together. She beat me to the next one.']
  ],
  9:[
    ['카메라 옆에 엄마를 그렸다. ‘사징가가 되면 엄마부터 찍어 줄 거야.’','“When I’m a fotographer I’ll take Mom’s picture first.” I drew her beside the camera.'],
    ['이층에서 손 흔드는 나를 그렸다. ‘파란 창문은 내 방이야.’','“The blue window is mine.” I drew myself waving from upstairs.'],
    ['‘밤새 만화 읽기.’ 뒷장까지 하고 싶은 일을 적느라 손가락이 다 아프다.','“Read comics all night.” My fingers hurt. My list filled both sides.']
  ],
  10:[
    ['콘에 구멍이 났다. 손가락으로 막아도 줄줄 샌다.','My cone sprang a leak. Even with my finger over the hole it kept dripping.'],
    ['넷이서 한 숟갈씩 떴다. 내 차례가 왜 이렇게 늦게 오지?','We took turns, one spoonful each. How long can three people take?'],
    ['“별똥별이다!” 손에 들고 있던 아이스크림이 팔꿈치까지 흘렀다.','“A shooting star!” By the time I looked down, ice cream had run to my elbow.']
  ],
  12:[
    ['운동화 한 짝이 벗겨졌다. 결승선을 지나서야 양말에 묻은 흙을 털었다.','I ran out of one shoe. I brushed the dirt off my sock at the finish line.'],
    ['네 번째로 들어왔다. 내 뒤로도 세 명이 더 들어왔다.','I came fourth. Another three came in behind me.'],
    ['맨 먼저 들어와서 뒤를 돌아봤다. 빨간 테이프가 아직 허리에 감겨 있다.','I came in first. When I turned to look back the finish tape was still around my waist.']
  ],
  13:[
    ['사진 왼쪽에 손가락이 찍혔다. 둘 다 자기 손가락은 더 가늘단다.','A finger on the left of the photo. We both swear ours are thinner.'],
    ['줄무늬 차양 아래로 너도 반쪽, 나도 반쪽. 사진관 문만 온전히 나왔다.','Half my face, half yours. The whole studio door between us.'],
    ['“앞니 깨진 것도 나왔어.” “알아. 나 이걸로 두 장 뽑을래.”','“You can see my chipped tooth.” “I know. Two copies of this one, please.”']
  ],
  14:[
    ['빨간 귀퉁이를 잡아당겼다. 지갑이면 좋았을 텐데. 빈 종이봉투였다.','I tugged at the red corner, hoping it was the purse. Out came an empty paper bag.'],
    ['파출소에 지갑을 맡기고 나왔다. 아주머니가 찾으러 오실까 봐 한참 서 있었다.','I left the purse with the police and waited outside in case its owner came by.'],
    ['지갑을 돌려드렸더니 아주머니가 붕어빵을 사 주셨다. 봉투가 따끈했다.','The lady bought me fish-shaped cakes for finding her purse. The bag warmed my hands.']
  ],
  16:[
    ['첫 박에 북채를 놓쳤다. 다들 날아가는 쪽으로 고개를 돌렸다.','I lost a drumstick on the first beat. Every head turned to follow it.'],
    ['한 곡을 처음부터 끝까지 쳤다. 마지막에 다 같이 멈춘 것도 처음이다.','Our first whole song. The first time we all stopped together, too.'],
    ['“한 번 더!” 옆집 창문으로 얼굴을 내민 분께 북채를 흔들어 보였다.','“One more!” I waved my sticks at the face in the window next door.']
  ],
  19:[
    ['불합격이었다. 통지서 뒤에 바닷집까지 가는 길을 그렸다. 바다가 오래 보이게 일부러 길을 빙 돌렸다.','I drew a map on the back of my rejection letter. I took the long way round to my cottage, all along the sea.'],
    ['냉장고에 합격증을 붙였다. 물 한 모금 마실 때마다 한 번씩 읽었다.','I stuck my acceptance letter on the fridge. A sip of water, another read.'],
    ['엄마가 울면서도 ‘장학금’ 석 자를 손으로 짚고 또 읽으셨다.','Mom kept a finger on the word “scholarship” and read it again through her tears.']
  ],
  18:[
    ['빵을 씹다가 동생이 물었다. “언니, 이거 소금이지?”','My sister stopped chewing. “That’s salt, isn’t it?”'],
    ['동생이 빵을 반으로 가르더니 큰 쪽을 얼른 자기 접시에 놨다.','My sister split the loaf and whisked the bigger half onto her plate.'],
    ['마지막 빵을 팔고 동생과 빈 쟁반을 봤다. “우리 아침은?”','We sold the last loaf. My sister looked at the empty tray. “What about breakfast?”']
  ],
  22:[
    ['삼십 분 방송을 마치고 마이크를 끄려는데 이미 꺼져 있었다.','After half an hour on air I reached to switch off the mic. It was already off.'],
    ['뉴스 끝에 두 사람 이름을 대고 나서야 숨을 내쉬었다.','I got both our names in at the end of the news. Then I could breathe.'],
    ['첫 엽서가 왔다. “오늘도 야근이에요. 두 분도 안 주무시죠?”','Our first postcard. “Another night shift. Are you two still up?”']
  ],
  24:[
    ['첫 월급이 카메라 수리비로 다 나갔다. 빈 지갑을 한 장 찍어 봤다.','My first paycheck went on camera repairs. I took a picture of my empty wallet.'],
    ['적금 들고 남은 돈을 세어 봤다. 저녁은 내가 사도 되겠다.','I counted what was left after savings. Dinner’s on me.'],
    ['보너스 봉투를 만지작거리다 국수를 곱빼기로 시켰다.','I felt the bonus envelope in my pocket and ordered double noodles.']
  ],
  27:[
    ['첫 손님이 화장실 열쇠를 돌려주고 그냥 나가셨다.','My first visitor handed back the bathroom key and walked out empty-handed.'],
    ['처음 판 책은 선물이란다. 리본 끝이 똑같아질 때까지 다시 묶었다.','My first sale was a gift. I kept tying the bow until both ends matched.'],
    ['창가에서 손님 두 분과 독서 모임을 꾸렸다. 다음 달에 읽을 책도 골랐다.','Two customers and I started a book club by the window. We even picked next month’s book.']
  ],
  32:[
    ['첫겨울에 사진관 문을 닫았다. 내 이름이 적힌 간판은 차마 못 버렸다.','I closed the studio that first winter. I couldn’t part with the sign bearing my name.'],
    ['“저번에 찍어 준 분 어디 갔어요?” 할머니, 저예요. 첫 단골이 생겼다.','“Where’s the one who took my picture last time?” That was me. My first regular.'],
    ['이번 주말도 빈칸이 없다. 아기들 낮잠 시간을 피해 예약을 다 잡았다.','A full weekend. Every sitting neatly squeezed between the babies’ naps.']
  ],
  35:[
    ['명패를 새로 받은 동료들 틈에서 내 낡은 명패를 소매로 닦았다.','Everyone around me got new nameplates. I polished my old one with my sleeve.'],
    ['명세서를 다시 봤다. 직급은 그대로다. 월급이 조금 오른 줄은 동료가 먼저 알아챘다.','I checked my pay slip. Same job title. My coworker spotted the tiny raise before I did.'],
    ['“팀장님!” 두 번 불러서야 나를 부르는 줄 알았다.','“Boss!” It took a second call to realize they meant me.']
  ],
  39:[
    ['소파가 현관보다 한 뼘 넓었다. 골목에 내려놓고 나부터 앉았다.','The sofa was a hand wider than the door. We left it in the alley. I sat down first.'],
    ['상자 여섯 개에 ‘부엌’이라고 써 놨는데 숟가락 하나를 못 찾겠다.','Six boxes marked “Kitchen” and I can’t find a spoon.'],
    ['옆집에서 짜장면을 들고 오셨다. 상자 하나를 눕혀 상을 차렸다.','The neighbors brought noodles. I turned a box on its side for a table.']
  ],
  42:[
    ['한 마디 먼저 들어갔다. 내 목소리가 이렇게 큰 줄 몰랐다.','I came in a bar early. I had no idea I was that loud.'],
    ['옆 사람 입을 보고 따라 불렀다. 마지막 음은 둘이 같이 끝냈다.','I watched the mouth beside me. We finished the last note together.'],
    ['독창을 맡고부터 집에 가는 내내 그 한 소절만 불렀다.','They gave me a solo. I sang that one line all the way home.']
  ],
  46:[
    ['첫 손님보다 소나기가 먼저 왔다. 돗자리에서 물만 한 바가지 짰다.','Rain beat my first customer to the market. I wrung a bucketful out of my mat.'],
    ['동전을 세어 국수를 시켰다. 한 그릇 먹고 나니 번 돈이 딱 떨어졌다.','I paid for noodles in coins. One bowl took the day’s earnings.'],
    ['수레가 텅 비었다. 다 팔고 나니 한 손으로도 거뜬히 끌린다.','Sold out. I could pull the empty cart with one hand.']
  ],
  49:[
    ['방석을 빼앗겼다. 고양이가 반쯤 감은 눈으로 서 있는 나를 본다.','The cat stole my cushion. It watched me stand there through half-closed eyes.'],
    ['어제보다 한 뼘 가까이 왔다. 나도 모르게 숨을 참았다.','The cat came a handspan closer today. I caught myself holding my breath.'],
    ['내 무릎에서 골골거리다 잠들었다. 저린 다리를 펴도 깨지 않는다.','The cat purred itself to sleep on my lap. I stretched my numb legs. Still asleep.']
  ],
  51:[
    ['유리창 너머로 내 비행기가 뜬다. 손에는 아직 탑승권이 있다.','My plane took off on the other side of the glass. I still had my boarding pass in hand.'],
    ['바다를 열두 번 찍었는데 수평선이 전부 왼쪽으로 쏠렸다.','Twelve pictures of the sea. The water runs downhill to the left in every one.'],
    ['오로라가 옅어지나 했더니 벌써 해가 뜬다.','I thought the northern lights were fading. It was sunrise.']
  ],
  54:[
    ['탈의실에서 발이 미끄러졌다. 바닥에 앉은 채로 괜히 가방을 뒤졌다.','I slipped in the changing room and pretended to look for something in my bag down there.'],
    ['등을 대고 물에 떴다. 천장 불빛이 한 번씩 깜빡인다.','I floated on my back and watched the ceiling light blink.'],
    ['건너편 벽에 손이 닿았다. 발바닥은 한 번도 바닥에 안 닿았다.','My fingers touched the far wall. My feet never touched the bottom.']
  ],
  57:[
    ['‘의자 끄는 소리에 잠이 깨요.’ 쪽지를 읽고 의자 네 다리에 양말을 신겼다.','“Your chair wakes me up.” I read the note and put socks on all four legs.'],
    ['옆집 분과 인사를 나눴다. 둘 다 쓰레기봉투를 등 뒤로 숨긴 채였다.','I met my neighbor. We both said hello with our trash bags hidden behind our backs.'],
    ['옆집에 떡 담아 주신 통을 돌려드렸다. 저녁엔 전이 담겨 돌아왔다.','I gave back the tub my neighbor’s rice cakes came in. By dinner it was back with pancakes.']
  ],
  61:[
    ['영수증을 다시 읽었다. 수수료만으로 의자를 하나 더 사고도 남겠다.','I checked the receipt. The fee alone would have bought me another chair.'],
    ['처음 앉아 본 의자인데 등받이가 내 허리에 꼭 맞는다.','My first time in this chair and the back fits me like it was made for me.'],
    ['의자를 들다 손끝에 종이가 닿았다. 밑바닥에 오래된 지폐가 붙어 있었다.','I felt paper under the chair as I lifted it. An old banknote was stuck there.']
  ],
  64:[
    ['둘이 막 만날 참에 필름이 끊겼다. 객석에서 한숨이 터졌다.','Just as the two were about to meet, the film snapped. The whole room groaned.'],
    ['박수를 멈추니 극장이 조용해졌다. 나만 치고 있었구나.','I stopped clapping. Silence. So that last bit was just me.'],
    ['엔딩 자막에 옆자리 분 이름이 떴다. 감독님이셨다.','My seatmate’s name came up in the credits. The director.']
  ],
  66:[
    ['기껏 지붕을 고쳤더니 대야 바로 옆으로 빗물이 샌다.','I patched the roof. Now it drips just beside the basin.'],
    ['아침에 보니 골목은 물바다인데 방바닥은 보송보송하다.','By morning the alley was awash. My floor was bone dry.'],
    ['수리비가 남아서 옥상에 평상을 들였다. 찻잔 두 개를 들고 올라갔다.','The repair money stretched to a rooftop bench. I carried two cups of tea upstairs.']
  ],
  72:[
    ['가방을 뒤집어도 졸업장이 없다. 아침에 집에 두고 온 게 이제야 생각났다.','I emptied my bag. No diplomas. Now I remembered leaving them at home.'],
    ['교실 바닥에 몽당연필이 굴러다닌다. 첫날엔 다 길이가 같았는데.','Pencil stubs rolled across the floor. On the first day they were all the same length.'],
    ['맨 뒷줄에서 노란 손바닥 그림이 번쩍 올라왔다. “선생님, 저 왔어요!”','A yellow handprint shot up in the back row. “I’m here, Teacher!”']
  ]
};
const evenLetters=[
  [
    ['돋보기로 읽었다. ‘나는 커서 사징가가 될 거야.’ 틀린 데가 눈에 쏙 들어온다.','I read it under the lens. “I’ll be a fotographer.” Hard to miss that F.'],
    ['‘나는 커서 사징가가 될 거야.’ 그 줄은 접힌 데가 닳아서 빛이 비친다.','“I’ll be a fotographer.” Light shines through the worn fold beneath it.'],
    ['‘나는 커서 사징가가 될 거야.’ 답장에 썼다. ‘카메라는 잘 간직해.’','“I’ll be a fotographer.” I wrote back, “Hold on to that camera.”']
  ],[
    ['돋보기 속 이층에 작은 얼굴이 있다. ‘파란 창문은 내 방이야.’','A tiny face upstairs under the lens. “The blue window is mine.”'],
    ['‘파란 창문은 내 방이야.’ 편지를 세워 놓으니 이층집이 내 눈높이에 딱 맞는다.','“The blue window is mine.” I stood the letter up. The upstairs room was at eye level.'],
    ['‘파란 창문은 내 방이야.’ 답장에 우리 집을 그리고 창문부터 파랗게 칠했다.','“The blue window is mine.” I drew our house in reply and colored the window blue first.']
  ],[
    ['돋보기를 대니 빼곡한 목록 맨 끝이 보인다. ‘안경 안 쓰기.’','The lens brought the last wish into focus. “Never wear glasses.”'],
    ['‘밤새 만화 읽기.’ 일단 오늘 밤 읽을 만화책부터 꺼내 놨다.','“Read comics all night.” I set out a stack for tonight.'],
    ['‘밤새 만화 읽기.’ 답장 끝에 물었다. ‘같이 읽을래?’','“Read comics all night.” I ended my reply with “Want to read together?”']
  ]
];
// A short found in the cinema's storeroom runs before the feature.
// The choir trip shares its photos with the other flights. Each caption
// keeps the concert and the bit of the trip that turns up again later.
const farewell=[
  [
    ['비행기를 놓쳤다. 고별 공연이 시작될 무렵 집에서 독창 때 산 음반을 틀었다.',
     'I missed my flight. At curtain time for the farewell concert, I put on the record I’d bought for my solo.'],
    ['비행기는 이미 떴다. 고별 공연을 놓쳤다고 하니 엄마가 물었다. “그럼 네 독창 한 번 더 들을까?”',
     'My plane was gone. I told Mom I’d miss the farewell concert. “Can I hear your solo again, then?”'],
    ['비행기를 놓쳐 고별 공연은 생중계로 봤다. 내 독창곡이 나오자 공항 의자에서 벌떡 일어났다.',
     'I missed my flight and streamed the farewell concert. When she started my solo, I jumped up from my seat at the gate.'],
    ['다음 비행기는 내일 아침이란다. 고별 공연 표를 반으로 접었다. 접힌 자리에 내 좌석 번호가 걸렸다.',
     'The next flight was tomorrow. I folded my ticket to the farewell concert right through the seat number.'],
    ['놓친 비행기를 공항에서 서른 장이나 찍었다. 고별 공연을 보러 간 친구가 딱 한 장을 보내 왔다. 내 빈자리였다.',
     'Thirty photos of my plane leaving without me. My friend sent one from the farewell concert. My empty seat.']
  ],[
    ['고별 공연 첫 곡이 내 독창곡이었다. 다음 날 바다를 열두 장 찍었는데 수평선이 죄다 왼쪽으로 기울었다.',
     'She opened her farewell concert with my solo. Twelve photos of the sea the next day, and every horizon slants left.'],
    ['고별 공연에서 내 독창곡을 따라 부르다 목이 다 쉬었다. 이튿날 찍은 바다 사진 열두 장은 죄다 한쪽으로 기울었다.',
     'I sang myself hoarse joining in on my solo at the farewell concert. Next day I took twelve crooked photos of the sea.'],
    ['고별 공연에서 내 독창곡은 끝내 못 들었다. 이튿날 바닷가에서 혼자 불렀다. 사진 속 바다가 다 기울었다.',
     'She never sang my solo at the farewell concert. I sang it to the sea the next day. Every photo tilts.'],
    ['고별 공연 앙코르 때 옆 사람과 어깨동무를 했다. 이튿날 둘이 바다 사진을 보며 또 같은 쪽으로 기울었다.',
     'We swayed together at the farewell concert. Next day we leaned the same way again to look at my crooked sea.'],
    ['고별 공연이 끝나고 받은 사인을 바다 사진 옆에 붙였다. 가수 이름도 수평선도 나란히 왼쪽으로 기울었다.',
     'I put her autograph from the farewell concert beside my photo of the sea. Her name and the horizon both slope to the left.']
  ],[
    ['고별 공연 마지막 곡은 내 독창곡이었다. 밖에 나와 보니 오로라가 떴다. 해가 뜰 때까지 그 노래를 불렀다.',
     'She closed her farewell concert with my solo. I sang it under the northern lights till dawn.'],
    ['고별 공연에서 내 독창곡이 나오자 가수가 마이크를 객석으로 돌렸다. 오로라를 찍는 내내 그 후렴이 귓가에 맴돌았다.',
     'She turned the mic to us for my solo at her farewell concert. I could still hear us singing as I photographed the northern lights.'],
    ['고별 공연이 끝나고도 한참 박수를 쳤다. 오로라를 찍으려고 장갑을 벗었는데 아직도 손바닥이 얼얼했다.',
     'We clapped for ages at the farewell concert. My palms still stung when I took off my gloves to photograph the northern lights.'],
    ['고별 공연에서 가수가 울다 웃었다. “밖에 오로라 떴대요. 얼른들 나가 봐요.” 덕분에 밤을 새웠다.',
     'Through tears at her farewell concert she laughed. “The northern lights are out. Go look!” I stayed up all night.'],
    ['고별 공연에서 내 독창곡을 두 번이나 들었다. 오로라 아래서 옆자리 분과 한 번 더 불렀다.',
     'She sang my solo twice at her farewell concert. Under the northern lights my seatmate and I sang it once more.']
  ]
];

// The first print remembers the summer at eleven. Retakes follow other
// details of the same footage, with the same friend or the same shop.
const summerReel=[
  [
    ['기차가 다리를 건너는데 쥐 죽은 듯 조용했다. 도서관에서 몰래 책장을 넘길 때도 이보단 시끄러웠다.',
     'The train crossed the bridge in silence. I made more noise turning pages in the library.'],
    ['기차가 다리를 건넜다. 어릴 적 라디오에선 기적 소리만 들렸는데 오늘은 그 소리만 쏙 빠졌다.',
     'A train crossed the bridge. As a kid I heard only the whistle on the radio. Today that was the one thing missing.'],
    ['소리 없이 달리는 기차에 맞춰 손톱으로 팔걸이를 두드렸다. 어릴 적 봉숭아 물을 들이던 새끼손톱으로.',
     'I tapped out the rhythm of the silent train on the armrest with the little fingernail I used to stain pink.'],
    ['기차가 다리를 건넜다. 저 둑에서 짝꿍이 네잎클로버를 찾는 동안 기차가 지날 때마다 귀를 막았는데.',
     'A train crossed the bridge in silence. I used to cover my ears there while my friend hunted for four-leaf clovers.'],
    ['기차가 소리 없이 다리를 건넜다. 어릴 적 내가 그리던 고양이는 저 기차가 요란하게 지나가도 잘만 잤지.',
     'A train crossed the bridge in silence. Even at its loudest it never woke the cat I used to draw.'],
    ['기차가 저 다리를 지날 때마다 우리가 만든 고양이 집 지붕이 달달 떨렸는데 영화는 참 조용했다.',
     'Every train on that bridge used to rattle the roof of our cardboard cat house. On film, not a sound.']
  ],[
    ['{F}와 내가 방송국 앞을 달리고 있었다. “라디오 들으러 저렇게 뛰었나?” 그때 화면에 버스가 들어왔다.',
     'There we were, {F} and me, sprinting past the radio station. “Rushing home for our show?” Then a bus came into view.'],
    ['버스를 쫓아 뛰던 애 둘이 봉숭아 화단을 훌쩍 넘었다. {F}와 내가 동시에 웃음을 터뜨렸다. 우리였다.',
     'Two girls leapt over a flower bed to catch a bus. {F} and I burst out laughing. That was us.'],
    ['버스를 쫓아 뛰는 나와 {F} 뒤로 줄무늬 꼬리가 삐죽 나왔다. “쟤도 우리랑 뛰었네!”',
     'A striped tail appeared behind {F} and me as we chased the bus. “Look who was running with us!”']
  ],[
    ['“문방구요. 엽서 한 장 사면 우표도 붙여 주셨어요.” 누가 내 입 앞에 마이크를 내밀었다.',
     '“The stationery shop. Buy a postcard and they’d put the stamp on for you.” Someone held a mic up to my mouth.'],
    ['“저기 봉숭아 옆이 문방구예요.” 마이크에 대고 말하자 뒷줄에서 물었다. “그게 흰 꽃이었나, 분홍 꽃이었나?”',
     '“The shop was beside those flowers,” I said into the mic. From the back row, “Were they white or pink?”'],
    ['“저 문방구엔 고양이가 살았어요.” 마이크를 내려놓기도 전에 누가 물었다. “줄무늬요? 까만 애요?”',
     '“A cat lived in that stationery shop.” Before I could put the mic down someone asked, “The tabby or the black one?”']
  ]
];
const newsreel=[
  [
    ['기차가 다리를 건넜다. 소리가 없어도 언제 기적이 울릴지 내 귀는 알고 있었다.',
     'A train crossed the bridge in silence. My ears still knew when the whistle should blow.'],
    ['증기만 뭉게뭉게 피었다. 나도 모르게 입으로 기적 소리를 냈다. 뒷줄에서 누가 웃었다.',
     'Puffs of steam, no sound. I whistled for the train. Someone in the back row laughed.'],
    ['기차가 소리도 없이 지나간다. 어릴 땐 저 다리만 건넜다 하면 창문이 덜덜 떨렸는데.',
     'The train went by without a sound. When I was little, that bridge rattled every window in the house.'],
    ['“소리 좀 키워 주세요.” 옆에서 속삭였다. “그땐 소리까지는 못 담았대요.”',
     '“Could you turn it up?” A whisper beside me. “They didn’t record the sound back then.”']
  ],[
    ['버스를 쫓아 뛰는 애 둘이 나왔다. 어둠 속에서 {F}와 나만 웃었다. 우리였다.',
     'Two girls ran after a bus. Only {F} and I laughed in the dark. That was us.'],
    ['“어머, 저거 너잖아.” {F}가 팔꿈치로 나를 찔렀다. 그럼 나보다 앞서 뛰는 저 꽁지머리는 누군데.',
     '“Look, that’s you!” {F} nudged me. Then whose ponytail was that bobbing ahead of me?'],
    ['화면 속 단발머리가 버스를 세웠다. {F}가 웃음을 터뜨렸다. “그래, 저날은 탔네.”',
     'A girl with a bob flagged down the bus. {F} burst out laughing. “So we did catch it that day!”'],
    ['{F}와 내가 버스를 잡으려고 냅다 달렸다. 흑백 화면인데도 그날 신었던 양말 색이 생각났다.',
     'There we were, {F} and me, chasing the bus. Even in black and white I remembered the color of my socks.']
  ],[
    ['“저기 원래 뭐가 있었죠?” 문방구라고 혼잣말을 했을 뿐인데 마이크가 내 손에 왔다.',
     '“What used to be there?” I’d barely whispered “stationery shop” before someone handed me the microphone.'],
    ['“저기서 제일 잘 팔리던 게 딱지였어요.” 마이크를 돌려주려는데 뒤에서 외쳤다. “구슬이지!”',
     '“We used to buy paper tiles there.” I was giving the mic back when someone shouted, “Marbles!”'],
    ['문방구를 가리키다 내 손 그림자가 간판을 가렸다. 오른쪽으로 한 발 옮겨 서서 다시 설명했다.',
     'I pointed out the stationery shop. My shadow covered the sign. I took a step to the right and tried again.'],
    ['마이크를 쥐고 옛 골목을 짚어 갔다. 문방구 앞까지 오니 여기저기서 외상 얘기가 나왔다.',
     'With the mic I took them down our old street. At the stationery shop everyone remembered an unpaid bill.']
  ]
];
// Market scenes have four complete views. Start each new life on a
// different detail and keep the words and the matching picture in step.
function marketView(s,repeat) {
  if(s.road?.job===9&&s.road.first===46)return repeat;
  return (repeat+['radio','garden','tabby'].indexOf(s.origin?.growth?.summer)+1)%4;
}
function reading(s,r,k,text,initial) {
  const group=n=>r.age===68?n-1:(n-1)>>1;
  const current=group(r.face);
  const previous=(r.rolls||[]).slice(0,-1).filter(n=>group(n)===current);
  const winter=r.age===4&&s.origin?.growth?.winter;
  let look=previous.length;
  if(r.age===51){
    const source=globalThis.Paths?.source(s,51);
    if(source?.age===42&&source.band===2){
      const print=look?look+1:(r.face-1)%2;
      return farewell[current][print][k];
    }
  }
  if(r.age===46&&s.origin?.walk)look=marketView(s,look);
  if(r.age===64&&s.origin?.growth?.newsreel){
    const memory=globalThis.Paths?.filmMemory(s);
    const line=!look&&summerReel[current][current===0?memory:Math.floor(memory/2)];
    return globalThis.Bonds.say(s,line||newsreel[current][look],k?'en':'ko');
  }
  if(r.age===21) {
    const first=previous[0]??r.face;
    look=(look+2*(s.id??0)+(first%2===0?1:0))%8;
  } else if(!look&&r.face%2===0) {
    if(r.age===78)return evenLetters[initial][current][k];
    const lines=r.age===4?evenFace[winter?'snow':'rain']:evenFace[r.age];
    if(lines)return lines[current][k];
  }
  if(winter)return snow[current][look][k];
  if(!look)return text;
  if(r.age===78)return reread[initial][current][look-1][k];
  if(r.age===21&&look>=4)return nightBus[current][look-4][k];
  if(look===1)return retakes[r.age][current][k];
  return laterLooks[r.age][current][(look-2)*2+k];
}

const goals=[
  ['단짝과 다시 사진 찍기','One more photo together'],['동생과 새벽에 빵 굽기','Bake with my sister'],
  ['첫 방송 같이 듣기','Replay our first show'],['아홉 살에 쓴 편지 열기','Open the letter']
];
// These are small continuations, only for things the player actually kept.
const echoes=[
  [12,7,0,'뛰다가 넘어지면 일어나서 절을 두 번 해야지.','If I trip, I’ll get up and bow twice.'],
  [14,10,0,'안 녹는 간식을 사러 왔다가 지갑을 찾아 달라는 쪽지를 봤다. 저기 빨간 게 보인다.','I came for a snack that wouldn’t melt. A note said someone lost a red purse. Was that it?'],
  [16,7,0,'오늘은 대사 대신 박자만 외우면 된다.','No lines this time. Just keep the beat.'],
  [19,13,1,'원서 사진에 얼굴이 다 나왔나 걱정하던 게 엊그제 같은데, 벌써 발표 날이다.','I made sure my whole face fit in the application photo.'],
  [21,16,2,'그때 창고에서 연주한 노래를 흥얼거리다가 막차가 오는 걸 보고 냅다 뛰었다.','Waiting for the last bus, I hummed our encore.'],
  [24,13,0,'월급이 들어오면 졸업사진 찍을 때 쓴 카메라부터 고쳐야지.','Payday. That camera I had at thirteen is acting up again.'],
  [27,19,0,'첫 진열대에 지도책을 한 권 폈다. 내 그림과 바다 모양이 조금 달랐다.','My first display is an atlas, open to the coast.'],
  [32,13,1,'카메라 옆에 써 붙였다. “두 분 다 나오게.”','I left myself a note by the camera. “Both faces in frame.”'],
  [32,13,0,'열세 살 때 찍은 사진을 카메라 옆에 붙였다. 손가락으로 렌즈를 가리지 말자고.','Sign up. Now to keep fingers off the lens.'],
  [39,27,2,'창가에 둘 책만 세 상자나 된다.','Three boxes just for the books by the window.'],
  [42,16,0,'합창단에 들어갔다. 여기선 북채 떨어뜨릴 일은 없다.','I joined the choir. No drumsticks to drop here.'],
  [42,7,2,'엄마가 그러셨다. “오늘은 같이 안 부를게.”','Mom promised, “I won’t sing along this time.”'],
  [46,39,1,'이삿날 ‘부엌’이라고 적은 여섯 상자 중 둘을 수레에 실었다.','Two of my six boxes marked “Kitchen” came to market.'],
  [51,19,0,'여권 사이에 열아홉 살 때 그린 지도를 끼웠다.','I tucked the map I drew at nineteen into my passport.'],
  [57,42,0,'집에서 합창 연습을 할 때마다 벽 너머에서 박자를 맞춰 주는 소리가 난다.','Did they hear me come in a bar early next door?'],
  [61,39,0,'줄자를 꺼냈다. 다행이다. 이번엔 현관보다 한 뼘이나 좁다.','Will the chair fit through the door? I brought a tape measure.'],
  [64,21,0,'막차 시간부터 확인하고 맨 뒷줄에 앉았다.','I checked the last bus before settling into the back row.'],
  [66,63,0,'또 비 소식이다. 골목에 있는 소파부터 덮었다.','Rain again. First I covered the sofa in the alley.'],
  [68,32,0,'전시회 제목은 옛 사진관 간판에 쓰인 글씨를 본떠 썼다.','I lettered the exhibition title in the same script as my old studio sign.'],
  [68,67,2,'고양이 사진만 따로 한 벽을 썼다.','The cat got a whole wall to itself.'],
  [68,51,2,'오로라를 보며 밤새 찍은 사진 중 딱 한 장을 골랐다.','A whole night of northern lights, narrowed down to one print.'],
  [72,47,1,'아이들이 그랬는데. “선생님, 두 번째 절은 언제 해요?”','My old students used to ask, “When do we bow again?”']
];
const snow=[
  [
    ['머리를 얹자마자 눈사람이 모로 누웠다. 코로 꽂은 당근만 저만치 굴러갔다.','My snowman toppled the moment I put its head on. The carrot kept rolling.'],
    ['“일어나.” 장갑으로 어깨를 톡톡 두드려도 모른 척이다.','“Wake up.” I tapped its shoulder with my mitten. It pretended not to hear.'],
    ['당근을 다시 주워 들었다. 정작 코를 붙일 얼굴이 사라졌다.','I picked up the carrot again. Now I had a nose but no face.'],
    ['눈사람이 넘어진 자리에 내 장갑 자국이 두 개 남았다.','All that was left of my snowman was a pair of mitten marks.']
  ],[
    ['두 손에 쏙 들어가는 눈사람 하나. 눈을 맞추려니 코끝이 시렸다.','My snowman fit in my mittens. I leaned close until we were nose to nose.'],
    ['두 팔을 활짝 벌리고 시작했는데 완성하고 보니 주먹만 했다.','I started with my arms spread wide and ended with a snowman the size of my fist.'],
    ['깨 두 알을 찍어 주었다. 녀석이 나를 빤히 바라봤다.','Two sesame seeds for eyes. It stared right back at me.'],
    ['장갑 위에 조금씩 눈이 쌓였다. 내 눈사람이 키가 크는 중이었다.','Snow settled on my mittens. My snowman was growing taller.']
  ],[
    ['내가 굴린 눈덩이 위에 옆집 애가 제 것을 얹었다. 목도리도 하나 둘러 주었다.','The girl next door set her snowball on mine. We found a scarf for our new friend.'],
    ['내가 눈을 붙이면 옆집 애가 코를 붙였다. 웃는 입은 둘이 같이 그렸다.','I gave it eyes. She gave it a nose. We drew the smile together.'],
    ['둘이 한참을 물러서서 봤다. 웃는 입이 옆집 애를 꼭 닮았다.','We stepped back and looked. Our snowman had her smile.'],
    ['우리는 해가 들지 않는 담 밑에 눈사람을 세웠다. 내일도 셋이 놀려고.','We chose a shady spot by the wall. We wanted all three of us to play again tomorrow.']
  ]
];
const rain={
  ko:[4,'종이배','배가 장화 앞코에 부딪혔다. 미처 손을 뻗기도 전에 가라앉았다.',
    '물길을 따라 배가 쏜살같이 달아났다. 장화에 물이 차도록 쫓아갔다.',
    '노란 배 한 척이 내 배 옆에 멈췄다. 웅덩이 건너편에 옆집 애가 쪼그리고 앉아 있었다.','행복'],
  en:[4,'Paper boat','My first voyage ended at the toe of my boot. The paper drank its fill.',
    'I splashed after the boat, afraid it would vanish round the corner.',
    'A yellow boat drifted up beside mine. The girl next door was crouched by the water too.','Joy']
};
const languages={ko,en};
const scenes=new Map();
for(const [code,data] of Object.entries(languages)) {
  const names=new Map();
  const base=new Map([rain[code],...data.groups.flat()].map(r=>[r[0],r]));
  for(const [age,row] of base) names.set(age,row[1]);
  for(const row of data.adds) names.set(row[2],row[3]);
  for(const row of data.threads) {
    names.set(row[1],row[0]);
    names.set(row[2],row[9]);
    names.set(row[3],row[4]);
  }
  scenes.set(code,{names,base});
}
const ix=lang=>lang==='en'?1:0;
function title(age,lang,s) {
  if(globalThis.Bonds?.isEvent(age,s))return globalThis.Bonds.title(s,age,lang);
  if(age===4&&s?.origin?.growth?.winter)return lang==='en'?'First snow':'첫눈';
  if(age===82&&s?.id===2&&s.origin?.walk){
    const host=globalThis.Bonds.host(s,lang);
    return lang==='en'?'On air with '+host:host+'와 다시 생방송';
  }
  return scenes.get(lang==='en'?'en':'ko').names.get(age)||'';
}
const goal=(id,lang)=>goals[id][ix(lang)];
const band=r=>r.band??Math.floor((r.face-1)/2);
function box(s,lang) {
  if(!s.bonus||s.last<74||s.extraLost) return '';
  const [age,index]=s.bonus;
  if(age===27&&index){
    const library=s.history?.find(r=>r.age===59&&r.kind==='follow');
    if(library){
      const lines=[
        ['셋이 창가에 모여 수첩을 폈다. 빗소리가 나자 셋 다 천장부터 올려다봤다.',
         'The three of us opened the notebook by the window. At the first patter of rain, we all looked up at the ceiling.'],
        ['셋이 수첩을 펼쳤다. 마지막 장에 누가 대출 도장을 찍어 놨다. 반납일이 오늘이다.',
         'We opened the notebook together, all three of us. Someone had stamped a due date on the last page. Today.'],
        ['도서관 문 앞에 둘이 벌써 와 있었다. “오늘은 우리가 맨 앞이야.” 셋이 계단에 앉아 수첩을 폈다.',
         'My friends were at the library door. “We’re first today!” We sat on the steps and opened our notebook.']
      ];
      return lines[band(library)][lang==='en'?1:0];
    }
  }
  return languages[lang].souvenirs[age][index][1];
}
function prior(s,age,kind) {
  if(kind==='bond')return;
  if(kind==='mid'||kind==='end')return s.history.find(r=>r.kind==='start');
  if(kind==='follow') {
    const row=ko.adds.find(a=>a[2]===age);
    return s.history.find(r=>r.age===row[0]);
  }
  const clue=echoes.find(a=>a[0]===age&&s.history.some(r=>r.kind!=='bond'&&r.age===a[1]&&band(r)===a[2]));
  return clue?s.history.find(r=>r.age===clue[1]):undefined;
}
function lead(s,lang) {
  if(s.kind==='bond')return globalThis.Bonds.lead(s,lang);
  if(s.age===4&&s.origin?.growth?.winter)return (s.seed>>>11)&1
    ?['눈을 꼭꼭 뭉쳐 마당에 굴렸다. 이만하면 눈사람 몸통으로 충분할까.','I packed the snow on my mittens into a ball and began to roll it.'][ix(lang)]
    :['발자국 하나 없는 마당에 앉아 눈사람부터 만들었다.','It snowed all night. I wanted a snowman in the untouched yard.'][ix(lang)];
  if(s.age===64&&s.origin?.growth?.newsreel){
    const invited=globalThis.Bonds?.visit(s,s.age,lang);
    const show=['본편에 앞서 우리 동네를 찍은 흑백 영화를 틀어 줬다.','Before the feature they showed a black-and-white film of our neighborhood.'][ix(lang)];
    return (invited?invited+' ':'')+show;
  }
  const cue=echoes.find(a=>a[0]===s.age&&s.history.some(r=>r.kind!=='bond'&&r.age===a[1]&&band(r)===a[2]));
  if(cue) return cue[3+ix(lang)];
  const personal=globalThis.Bonds?.visit(s,s.age,lang);
  if(personal)return personal;
  const lines=openings[s.age];
  if(!lines) return '';
  return lines[((s.seed^Math.imul(s.age,0x9e3779b1))>>>7)%lines.length][ix(lang)];
}
function describe(s,r,lang) {
  if(r.kind==='bond')return globalThis.Bonds.describe(s,r,lang);
  const data=languages[lang], k=ix(lang);
  const {age,kind,face}=r, i=s.id, t=data.threads[i];
  const b=band(r);
  let initial;
  let text='';
  const notes=[];
  if(kind==='start') {
    text=t[5+b];
    notes.push('“'+t[8]+'”');
  } else if(kind==='mid'||kind==='end') {
    initial=band(s.history.find(p=>p.kind==='start'));
    text=(kind==='end'?finale:middle)[i][initial][b][k];
  } else if(kind==='follow') {
    text=data.tails[data.adds.findIndex(a=>a[2]===age)][b];
  } else if(age===68) {
    text=data.exhibit[face-1];
    const low=at=>s.history.some(h=>h.kind!=='bond'&&h.age===at&&band(h)===0);
    if(low(7))notes.push(k?'Mom remembered my first play. “Just one bow today.”':'방명록에 엄마 글씨가 보였다. “절은 한 번만 해. 일곱 살 때처럼 두 번 말고.”');
    if(low(24))notes.push(k?'The first print was from the camera I spent my first paycheck fixing.':'입구에 건 사진은 첫 월급으로 고친 카메라로 찍었다.');
  } else {
    text=scenes.get(lang).base.get(age)[b+2];
    if(data.souvenirs[age] && (!b||face===6)) notes.push(data.souvenirs[age][face===6?1:0][0]);
  }
  return {title:title(age,lang,s),text:reading(s,r,k,text,initial),note:notes.join(' ')};
}
globalThis.Story={ko,en,title,goal,box,describe,lead,prior,closing,marketView};
})();

