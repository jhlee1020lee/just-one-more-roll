(() => {
  'use strict';

  // A row pairs a kept photograph with the work it leads to, a later visit,
  // and two possible next encounters. Odd and even faces take different turns.
  const careers=[24,27,32,35];
  const starts=[26,30,34,36];
  const jobs=[
    [
      ['수리를 배운다','Learn repairs'],
      ['셔터 소리','토요일마다 수리점에 나간 지 두 해. 오늘 처음으로 혼자 셔터를 고쳤다. 그때 수리비가 왜 그렇게 비쌌는지 알겠다.',
       'A tiny screw','I spent Saturdays in the repair shop to see why the bill was so high. Today I fixed a shutter on my own.'],
      ['견습생','수리점에 새로 온 견습생이 렌즈를 이리저리 돌려 보며 물었다. “이 조그만 게 왜 이렇게 비싸요?” 꼭 옛날의 나다.',
       'The apprentice','My first apprentice sounded just like me on her first day. “How can a thing this small cost so much?”'],
      [46,'수리점 선반에 낡은 카메라가 한 줄 가득 쌓였다. 그중 몇 대를 손봐서 주말 장터에 나갔다.',
       'Old cameras lined the shelves of my repair shop. I fixed a few up and took them to market.'],
      [39,'수리점 문을 닫고 나면 막차가 끊기기 일쑤였다. 아예 가게 옆집으로 이사했다.',
       'I missed the last bus so often after closing my repair shop that I moved in next door.']
    ],[
      ['민박을 연다','Open an inn'],
      ['바다가 보이는 방','첫 적금을 타서 바닷가에 방 두 칸짜리 민박을 냈다. 첫 손님이 오기도 전에 이불을 세 번이나 널었다.',
       'A sea view','I put my first savings into a seaside inn with two rooms. I aired the quilts three times before the first guest arrived.'],
      ['아침상','첫해 여름에 왔던 꼬마가 식구들을 데리고 왔다. “아줌마, 아직도 아침에 미역국 줘요?”',
       'Breakfast','A little boy from my first summer returned with his own family. “Do you still make seaweed soup in the mornings?”'],
      [49,'민박집 손님들이 아침에 먹고 남긴 생선을 마당에 두기 시작했다. 그릇은 늘 깨끗이 비었다.',
       'Guests started leaving their breakfast fish out in the yard. Every morning I found the dish licked clean.'],
      [39,'여름마다 방이 모자라 내가 살던 집까지 손님들에게 내줬다. 내 짐은 민박집 뒤 언덕으로 옮겼다.',
       'Come summer we ran out of beds. I let guests have my rooms and moved up the hill behind the inn.']
    ],[
      ['국수를 배운다','Learn to cook'],
      ['첫 손님이 오기 전','첫 보너스를 받던 날부터 단골이 된 집이다. 요새는 출근길에 들러 앞치마를 두르고 아침 장사를 거든다.',
       'Before the doors open','The shop where I spent my first bonus needed help. Now I cook noodles there before work.'],
      ['한 그릇 더','내가 새벽까지 야근하던 날에도 이 집은 불이 켜져 있었다. 이젠 내가 늦게 온 손님 그릇에 면을 한 줌 더 얹는다.',
       'An extra handful','This place was always open after my late shifts. Now I’m the one slipping extra noodles into the last customer’s bowl.'],
      [46,'국숫집을 물려받아 부엌을 고쳤다. 오래 쓴 냄비와 양은 쟁반을 수레에 싣고 장터에 갔다.',
       'I took over the noodle shop and redid the kitchen. I wheeled the old pots and trays to market.'],
      [42,'국숫집을 물려받고 일요일은 쉬기로 했다. 단골인 합창단 지휘자가 그날 연습에 나오란다.',
       'When I took over I closed the shop on Sundays. A regular who conducted the choir knew just how to fill them.']
    ],[
      ['책을 싣고 떠난다','Take books on tour'],
      ['달리는 책방','가게를 접고 중고차에 책장을 달았다. 첫 장날, 차 문을 열기도 전에 아이들이 발판에 올라섰다.',
       'Books on wheels','I gave up the lease and fitted shelves in a used van. On market day children climbed aboard before I even opened up.'],
      ['은행나무 정류장','매주 책차를 따라 뛰던 아이가 아기 손을 잡고 나왔다. 오늘도 은행나무 밑에서 제일 먼저 기다리고 있었다.',
       'The ginkgo stop','The girl who ran after my book van came holding her child’s hand. As always, first in line under the ginkgo.'],
      [39,'수요일마다 책차를 세우는 마을에 빈집이 나왔다. 마당 은행나무 밑에 책차가 쏙 들어갔다.',
       'A cottage came up for sale on my Wednesday book route. My van fit neatly under the ginkgo.'],
      [49,'책차가 골목에 들어서면 기다리던 아이들이 몰려왔다. 맨 앞에는 언제나 노란 고양이가 있었다.',
       'The children ran to meet my book van. A ginger cat always beat them to it.']
    ],[
      ['책을 만든다','Print a book'],
      ['첫 책','첫 손님이 이번엔 어머니가 쓰신 공책을 가져왔다. 옆집 인쇄소에서 함께 활자를 골라 딱 열 권을 찍었다.',
       'Ten copies','My first customer came back with her mother’s notebooks. We set the type next door and printed just ten copies.'],
      ['빨간 표지','동네 어른들 이야기를 책으로 엮은 지 서른 해가 넘었다. 오늘은 할머니 한 분이 표지에 찍힌 당신 이름을 한참 쓰다듬으셨다.',
       'The red cover','For over thirty years I’ve printed my neighbors’ stories. Today’s author ran her fingers over her name on the cover.'],
      [42,'동네 어른들 이야기를 책으로 엮다 합창단을 만났다. 취재를 하러 갔다가 악보까지 받아 왔다.',
       'I went to interview the choir for a book of local stories. I came home with sheet music of my own.'],
      [46,'책방 뒤에 작은 인쇄소를 차렸다. 동네 사람들 이야기로 만든 책과 묵은 잡지를 장터에 가져갔다.',
       'I set up a press behind the shop. I took our neighborhood stories and some old magazines to market.']
    ],[
      ['모임을 이어 간다','Keep meeting'],
      ['창가의 세 사람','책방 문을 닫고도 창가엔 불을 켜 뒀다. 셋이 돌아가며 읽다가 밖에서 기웃대는 사람도 불러들였다.',
       'Three by the window','After closing I left the lamp on by the window. We took turns reading and invited passersby to join us.'],
      ['대출 카드','우리 모임이 연 작은 도서관에 책 한 권이 돌아왔다. 대출 카드 맨 윗줄에 우리 셋 이름이 나란히 적혀 있었다.',
       'The lending card','A book came back to the library our club started. There at the top of the lending card were our three names.'],
      [49,'책방 창문을 열어 두고 책을 읽던 밤, 창턱으로 고양이 한 마리가 올라왔다. 이젠 모임이 없는 날도 온다.',
       'A cat came to the open window one night as we read aloud. Now it comes even when there’s no meeting.'],
      [42,'책을 읽다가 노래 가사가 나오자 셋이 같은 대목을 불렀다. 이튿날 나란히 동네 합창단에 들었다.',
       'A song came up in our book and we all sang the same verse. The next day we joined the local choir.']
    ],[
      ['영사 일을 배운다','Run a projector'],
      ['흰 이불 한 장','극장에서 영사 일을 배웠다. 운동장에서 처음 영화를 틀던 날, 한 아이가 흰 이불 한쪽을 잡아 줬다.',
       'A white sheet','As I emptied the studio, the projectionist next door offered me work. Tonight I hung a white sheet in the schoolyard.'],
      ['여름 극장','영사기를 싣고 다닌 지 스물여덟 해. 첫날 이불 자락을 잡아 주던 아이가 오늘은 두 아이를 데리고 왔다.',
       'Summer cinema','After twenty-eight years on the road, the boy who helped hang my first screen came back with two children of his own.'],
      [39,'마을마다 영화를 틀러 다니려니 짐이 늘었다. 영사기며 필름 통을 다 들여놓을 창고가 딸린 집을 얻었다.',
       'Touring with a projector meant hauling reels. I rented a house with a shed big enough for them all.'],
      [42,'마을을 돌며 영화를 틀었다. 무성 영화에 노래를 입혀 주던 합창단에서 내게도 악보를 한 부 줬다.',
       'Our traveling cinema had a choir for silent films. One night the singers handed me a score of my own.']
    ],[
      ['찾아가서 찍는다','Make house calls'],
      ['문 앞에서','첫 단골 할머니가 이층까지 올라오기 힘들다고 하셨다. 카메라를 메고 갔더니 벌써 대문 앞에 나와 계셨다.',
       'At the doorstep','My first regular phoned. The studio stairs were getting too steep. I folded my tripod and went to her.'],
      ['마당 사진관','마당에서 찍은 사진을 들고 가면 으레 한 집을 더 들렀다. “옆집 양반도 한 장만 찍어 줘요.”',
       'A courtyard studio','I brought the print to her courtyard. She took my hand and led me next door. “Now will you take one of him, too?”'],
      [49,'대문 앞에서 할머니들을 찍을 때마다 사진 한구석에 노란 꼬리가 걸렸다. 오늘은 녀석만 찍으러 왔다.',
       'A yellow tail kept slipping into my doorstep portraits. Today I came to photograph its owner.'],
      [46,'어르신들 댁을 오가려니 가방이 무거웠다. 제일 가벼운 사진기만 남기고 나머지는 장터에 내놨다.',
       'On my portrait rounds the bag got heavier each year. I took all but my lightest camera to market.']
    ],[
      ['가족사진을 찍는다','Photograph families'],
      ['빨간 토끼','카메라만 보면 울던 아기 앞에서 빨간 토끼를 쏙 내밀었다. 활짝 벌린 입에 아랫니가 딱 두 개였다.',
       'A red rabbit','One baby cried at the sight of my camera. When a red rabbit peeked over the lens she grinned. Two tiny bottom teeth.'],
      ['토끼를 찾는 손님','“아직 그 토끼 있어요?” 아랫니가 두 개 나 있던 아기가 제 아기를 안고 왔다. 이번엔 엄마가 토끼를 흔들었다.',
       '“Still got that rabbit?”','The little girl with the two bottom teeth came in carrying her own baby. This time she made the rabbit dance.'],
      [46,'사진관에 아이들 돌상이며 장난감이 넘쳐났다. 토끼만 빼고 수레에 실어 장터로 갔다.',
       'The studio was bursting with toys and birthday props. I took them all to market except the red rabbit.'],
      [39,'해마다 식구가 늘어 한 장에 다 안 들어가는 집도 생겼다. 마당에서 사진을 찍을 수 있는 집으로 옮겼다.',
       'Some families grew too big for my studio. I moved to a house with a yard wide enough for everyone.']
    ],[
      ['인형극을 해 본다','Try puppetry'],
      ['막 뒤의 여우','승진에서 밀린 날 보러 간 인형극에 푹 빠졌다. 막 뒤가 궁금해 몇 번 기웃거렸더니 여우 역을 맡아 보란다.',
       'The fox backstage','The day I missed out, a friend gave me puppet show tickets. I kept peeking behind the curtain. Now I play the fox.'],
      ['두 마리의 여우','회사를 그만두고 작은 인형극장을 열었다. 오늘은 내가 처음 가르친 아이가 여우를 손에 끼고 인사를 했다.',
       'Two foxes','I traded my desk for a puppet theater. Tonight the first child I taught wore the fox for the curtain call.'],
      [42,'여우가 노래하는 장면만 되면 목이 쉬었다. 발성부터 배우려고 동네 합창단에 들어갔다.',
       'The fox’s song left me hoarse. To learn to sing without losing my voice I joined the choir.'],
      [46,'동료들과 작은 인형극장을 열기로 했다. 무대에 쓸 천을 사려고 옛 소품을 장터에 내놨다.',
       'Our troupe needed fabric for the new stage. I took the old props to market to pay for it.']
    ],[
      ['텃밭을 가꾼다','Plant a garden'],
      ['옥상 텃밭','월급이 오른 만큼만 들여 산 토마토 모종 두 포기. 점심시간마다 옥상에 올라가 물을 줬더니 오늘 첫 열매가 달렸다.',
       'The roof garden','My raise bought two tomato seedlings. I spend my lunch breaks watering them on the office roof.'],
      ['모종 나눠 주는 날','퇴직하고도 봄이면 회사에서 전화가 온다. 올해 신입 사원들에게 나눠 줄 모종을 들고 옥상으로 올라갔다.',
       'Seedling day','Though I’ve retired, the office calls every spring. I took seedlings up to the roof for this year’s new hires.'],
      [49,'옥상 텃밭에 누가 자꾸 발자국을 남겼다. 계단에서 기다리고 있으니 노란 녀석이 슬쩍 고개를 내밀었다.',
       'Someone left prints in my roof garden. I waited by the stairs until a ginger head poked out.'],
      [39,'옥상에서 딴 토마토를 집에 가져와 씨를 받았다. 이사 갈 집을 보러 다니면서는 볕부터 살폈다.',
       'The tomatoes on our office roof ripened. I moved to a sunnier place to grow some of my own.']
    ],[
      ['후배를 가르친다','Train a new hire'],
      ['두 번째 의자','팀장이 되고 처음 맞은 신입이 내 자리 옆에 의자를 끌고 왔다. 손에 쥔 수첩이 나 때랑 똑같았다.',
       'The second chair','My first new hire pulled up a chair. She had the very same notebook I’d carried on my first day.'],
      ['저녁반','퇴직하고 동네에서 저녁마다 어른들께 컴퓨터를 가르친다. 수료식에 꽃을 들고 찾아온 사람은 그때 그 신입이었다.',
       'Evening class','After I retired I taught evening computer classes. The new hire who sat beside me came to graduation with flowers.'],
      [42,'내 옆에 의자를 끌고 오던 신입이 벌써 옆 부서 팀장이다. 둘이 퇴근길에 회사 합창단 연습실 문을 두드렸다.',
       'The trainee who pulled up a chair now led the next team. One night the two of us knocked on the company choir’s door.'],
      [49,'신입 사원 연수를 마치고 나오면 화단에서 고양이 한 마리가 기다렸다. 한 해가 지나도 녀석은 늘 그 자리에 있었다.',
       'A cat waited in the flower bed after each training session. Even after a year it still showed up for class.']
    ]
  ];


  const plans={
    24:['내 가게를 낼 돈을 모은다','Save up for my own shop'],
    27:['헌책방에 취직한다','Work in a used bookshop'],
    32:['사진관에서 일을 배운다','Learn studio photography'],
    35:['회사에서 승진을 노린다','Work toward a promotion']
  };
  // The twenty-third birthday shows how one of the two plans took root.
  // When both rolls suggest the same plan the other card is a fresh start.
  const roots={
    5:[
      ['왕관이 목에 걸렸던 연극 대본을 헌책방에서 찾았다. 일을 마치고 주저앉아 왕이 나오는 대목부터 읽었다.',
       'At work in the bookshop I found the play where my crown slipped. After closing I skipped to the part with the king.'],
      ['아빠가 대답했던 유치원 연극 사진을 가방에 넣었다. 사진관 사장님이 객석의 아빠를 단번에 찾아냈다.',
       'I took my school play photo to work. The studio owner spotted Dad in the audience in no time.'],
      ['사원증을 찍어 엄마한테 보냈다. 답장으로 유치원 왕관을 쓰고 집에 오던 날 사진이 왔다.',
       'I sent Mom a photo of my new work badge. She sent one back of the day I came home wearing a crown.']
    ],
    7:[
      ['대사를 잊고 두 번 절했던 연극 대본이 헌책방에 들어왔다. 펼쳐 보니 그날 할 말이 딱 한 줄이었다.',
       'The play where I bowed twice turned up at the bookshop. I looked for the line I’d forgotten. Just one line!'],
      ['면접을 보러 가며 서류를 한 번 더 읽었다. 일곱 살 때처럼 종이를 거꾸로 들지 않으려고.',
       'On the train to my interview I checked my notes. I wasn’t about to hold the page upside down like I did at seven.'],
      ['사진관 일을 시작하고 처음 따라간 곳은 유치원 학예회였다. 우리 엄마처럼 대사를 따라 하는 엄마가 또 있었다.',
       'My first job at the studio was a school play. From behind the lens I saw another mother mouthing the lines, just like Mom.']
    ],
    10:[
      ['면접 보러 가는 전철에서 셰이크 이름을 지었다. ‘여름 정전’. 열 살 때 녹은 아이스크림 맛을 낼 수만 있다면.',
       'On the train to my interview I named my milkshake. Summer Blackout. Now to get it to taste like that melted ice cream.'],
      ['입사 동기들과 아이스크림 한 통을 샀다. 어릴 때처럼 가운데부터 먹지 말라고 했다가 별명이 생겼다. “반장님.”',
       'We shared a tub of ice cream at work. I told everyone to keep out of the middle like we did as kids. Now they call me Captain.'],
      ['정전이 됐던 밤에 본 별똥별을 꼭 한번 찍고 싶었다. 사진관에서 월급을 타자마자 삼각대부터 샀다.',
       'I’d always wanted to photograph a shooting star like the one we saw during the blackout. I spent my pay from the studio on a tripod.']
    ],
    12:[
      ['사진관 사장님이 필름 끼우는 법을 알려 주셨다. 돌아오는 운동회엔 신발을 떨어뜨린 아이도 끝까지 찍어 줘야지.',
       'I learned to load a camera today. At the next school race I’ll make sure even the girl who loses a shoe gets her finish photo.'],
      ['헌책방에서 운동회 사진 한 장이 책갈피처럼 끼어 나왔다. 꼭 나처럼 한가운데로 들어오는 아이가 보였다.',
       'A race photo fell out of a secondhand book. Right in the middle there was a child finishing exactly where I did.'],
      ['입사 동기들이 운동회 계주에 나가 달란다. 초등학교 때 한 번 일등 했다는 얘길 괜히 꺼냈다.',
       'My new coworkers signed me up for the relay. I should never have mentioned winning that race in school.']
    ],
    14:[
      ['헌책방에 들어온 책에서 빨간 봉투가 나왔다. 중학생 때 지갑인 줄 알고 주웠던 붕어빵 봉투랑 똑같았다.',
       'I found a red paper bag in a used book. Exactly like the one I mistook for a purse in middle school.'],
      ['전철에서 잃어버린 사원증을 돌려받았다. 예전에 내가 파출소에 맡긴 지갑도 주인에게 돌아갔을까.',
       'Someone found my badge on my first day at work. Did the purse I left with the police find its way home too?'],
      ['면접을 보러 가는데 그때 지갑을 찾아 드린 아주머니를 만났다. 이번에도 붕어빵 한 봉지를 받아 들었다.',
       'On my way to the interview I met the woman whose purse I’d found. Again she pressed warm pastries into my hands.']
    ],
    16:[
      ['창고에서 연습하던 친구들이 사진관에 왔다. 내가 북채를 놓친 날 얘기를 꺼내자 다들 한꺼번에 웃었다.',
       'The old band came by the studio. I mentioned the flying drumstick and got the whole group smiling for the camera.'],
      ['면접 보러 가는 길에 우리 밴드가 처음으로 끝까지 연주해 낸 곡을 들었다. 무릎 위 서류 봉투에 박자를 쳤다.',
       'On the train to my interview I played the first song we ever finished. My fingers kept time on the envelope.'],
      ['회사에 들어와서도 주말이면 밴드 연습을 한다. 옆집 창문이 열리면 우린 한 곡 더 칠 준비를 한다.',
       'Even with my new office job I play on weekends. When the window next door opens we get ready for an encore.']
    ],
    19:[
      ['헌책방에서 낡은 지도책을 펼쳤다. 불합격 통지서 뒤에 그린 길을 손끝으로 한 번 더 짚어 봤다.',
       'At the bookshop I opened an old atlas and traced the route I’d drawn on the back of my rejection letter.'],
      ['회사 면접을 보러 간다. 이번에도 붙으면 냉장고에 붙여 둬야지. 그때처럼 밤새 물을 마시러 가겠지.',
       'On my way to the interview I decided to put the offer on the fridge if I got it, just like my college letter.'],
      ['엄마가 사원증 사진을 보내 달라셨다. 받아 보시더니 장학금 받던 날처럼 또 우셨다.',
       'Mom asked to see my work badge. When I sent her the picture she cried, just as she had over my scholarship.']
    ],
    21:[
      ['예전에 졸다가 내린 버스 종점에 헌책방이 있었다. 그 집에서 일한 지 벌써 두 해가 다 돼 간다.',
       'There was a used bookshop at the stop where the driver woke me. Now I’ve worked there nearly two years.'],
      ['걸어 다닐 회사를 구했더니 아침잠만 늘었다. 막차 잡으려고 뛰던 길을 이젠 출근할 때 뛴다.',
       'I found an office close enough to walk to. Now I sleep in so late I end up running the old bus route anyway.'],
      ['사진관에서 필름을 갈 줄 알게 됐다. 첫 사진은 잃어버린 장갑을 찾아 주신 기사님께 드렸다.',
       'Once I learned to load film, my first portrait was a gift for the driver who returned my glove.']
    ]
  };

  const firstSteps=[
    ['아침 전철','면접을 보러 가는 길이다. 창문에 비친 나를 보고 입만 벙긋거리며 자기소개를 해 봤다.',
     'On the train','On my way to the interview I practiced introducing myself, silently, to the woman in the window.'],
    ['헌책방에서','헌책방에서 일을 배운다. 책에 값을 쓰려고 펼칠 때마다 누군가 밑줄을 그어 놓은 데서 자꾸 손이 멎는다.',
     'The secondhand shop','I’m learning the trade in a used bookshop. Every time I open a book to price it, I stop at a line someone underlined.'],
    ['사진관 막내','사진관 사장님이 카메라에 필름 끼우는 법을 알려 주셨다. 마지막 한 장은 늘 내게 찍어 보라고 남겨 주신다.',
     'The studio apprentice','The studio owner showed me how to load a camera. He always saves the last frame for me.'],
    ['아침 전철','출근길에 앉을 자리가 났다. 무릎에 서류 봉투를 올려놓고 깜빡 졸았다. 회사 앞을 두 정거장이나 지나쳤다.',
     'On the train','I got a seat on the morning train. With the files on my lap, I slept right through my stop and two more.']
  ];

  // Each meeting carries a specific consequence into a different age.
  const nextYears={
    39:[
      [61,'경매장에서 마음에 쏙 드는 안락의자를 봤다. 소파도 못 들인 우리 집 현관으로 저게 들어갈까.',
       'Ever since I left the sofa outside I’ve wanted an armchair. Today I spotted one at auction.'],
      [57,'이삿날 여섯 상자나 되던 부엌살림이 이젠 찬장 하나에 다 들어간다. 오늘은 옆집에 이삿짐이 들어왔다.',
       'I crammed six boxes of dishes into the cupboard when I moved. Now I can hear dishes clinking through the wall.'],
      [54,'이삿날 짜장면을 사 준 이웃과 수영을 배운다. 물에서 나오면 둘 다 꼭 그 집 짜장면 생각이 난다.',
       'I swim with the neighbor who fed me on moving day. Afterwards we both want those same noodles.']
    ],
    42:[
      [54,'합창할 때 자꾸 먼저 숨이 찼다. 수영을 하면 좀 낫대서 저녁반에 들었다.',
       'In choir I always ran out of breath first. Someone suggested swimming, so I joined the evening class.'],
      [57,'합창단에서 새 악보를 받아 온 날이었다. 벽 너머에서 누가 첫 소절을 흥얼거렸다.',
       'The day I brought home a new score from choir someone next door was humming the opening bars.'],
      [51,'독창을 맡았을 때 귀가 닳도록 들은 가수가 해외에서 고별 공연을 한단다. 처음으로 비행기 표를 샀다.',
       'The singer I’d studied for my solo was giving a farewell concert abroad. I bought my first plane ticket.']
    ],
    46:[
      [57,'장터에서 소나기를 맞던 날 누가 짐 위에 우산을 놓고 갔다. 새로 이사 온 옆집 문 앞에 똑같은 우산이 있었다.',
       'Someone left an umbrella over my stall in the downpour. I spotted its twin outside my new neighbor’s door.'],
      [61,'장터에서 국숫값을 벌던 시절에 눈여겨본 의자다. 십오 년 만에 다시 경매에 나왔다.',
       'Fifteen years ago I could just afford the noodles next door. Today that green armchair was back at auction.'],
      [51,'빈 수레를 끌고 돌아온 날부터 장터에서 번 돈을 모았다. 처음으로 비행기 표를 사고도 돈이 좀 남았다.',
       'From the day I came home with an empty cart, I saved my market earnings. Enough for a flight and a little change.']
    ],
    49:[
      [61,'고양이가 방석을 차지한 뒤로 줄곧 계단에 앉았다. 경매장에 마침 등받이가 넓은 의자가 나왔다.',
       'I lost my cushion to the cat and took to sitting on the step. Today a broad-backed chair came up at auction.'],
      [54,'고양이 옆에 나란히 앉아 저녁을 보내던 이웃이 수영을 배우러 간다기에 나도 따라나섰다.',
       'My neighbor and I spent evenings sitting with the cat. When she went for swimming lessons I went too.'],
      [57,'요즘은 무릎을 내줘도 녀석이 금세 내려간다. 옆집 문 앞에 밥그릇이 하나 더 생겼다.',
       'These days the cat leaves my lap early. A second food bowl has appeared next door.']
    ],
    51:[
      [64,'극장 앞을 지나다 걸음을 멈췄다. 지갑에 넣어 둔 낡은 탑승권과 영화 포스터에 같은 도시 이름이 적혀 있었다.',
       'I stopped outside the cinema. The same city on the poster and the old boarding pass in my wallet.'],
      [68,'기울어진 바다 사진을 본 친구가 고개를 갸웃하더니 웃었다. 그 열두 장을 나란히 걸고 첫 전시를 연다.',
       'A friend tilted her head to match my crooked horizons and laughed. All twelve now hang in my first show.'],
      [72,'동네 야학에 오로라 사진을 보여 주러 갔다가 저녁반을 맡았다. 오늘은 우리 반 졸업식이다.',
       'I took my photos of the northern lights to a night school for a talk. I stayed to teach an evening class.']
    ],
    54:[
      [64,'이번 달엔 내가 영화표를 샀다. 수영장으로 나를 데리러 온 친구가 표 두 장을 내민 게 꼭 십 년 전이다.',
       'My turn to buy this month’s tickets. Ten years ago today, my friend came to get me at the pool with a pair of movie tickets.'],
      [66,'수영장에서 만난 친구가 우리 집 천장 얼룩을 보더니 지붕 고치는 분을 소개해 줬다.',
       'A friend from the pool spotted the stain on my ceiling and put me in touch with a roofer.'],
      [72,'수영장에서 내게 박수를 쳐 주던 분이 야학 선생님이었다. 그분과 한 반씩 맡아 가르친 학생들이 오늘 졸업한다.',
       'The woman who cheered my first lap taught at night school. We took a class each. Both graduate today.']
    ],
    57:[
      [66,'밤에 옆집에서 물 떨어지는 소리가 났다. 아침에 벽지를 짚어 보니 우리 집에도 비가 샜다.',
       'Through the wall I could hear dripping next door. It turned out both our roofs leaked.'],
      [64,'쓰레기 버리러 나갈 때마다 마주치던 이웃과 친해졌다. 요즘은 영화 보러 가는 날도 같이 정한다.',
       'My neighbor and I got to talking on trash nights. Now we make dates to see films.'],
      [72,'“오이무침 만드는 법을 적고 싶어요.” 빈 공책을 들고 우리 집에 왔던 이웃이 오늘 야학을 졸업한다.',
       '“I want to write down your cucumber recipe.” My neighbor came to me with a blank notebook. Today she graduates.']
    ],
    61:[
      [72,'경매장에서 영수증을 같이 따져 주신 분이 이 야학 선생님이다. 이듬해부터 나도 여기서 한글을 가르쳤다.',
       'At the auction, a teacher from this night school helped me check the fees. A year later, I joined her here to teach reading.'],
      [64,'내가 산 의자는 문을 닫은 극장에서 왔단다. 오늘 그 극장이 다시 문을 연다고 해서 찾아갔다.',
       'My chair came from a shuttered cinema. I went to find the place, just in time for its reopening.'],
      [68,'의자 밑에서 나온 지폐에 낯선 풍경이 그려져 있었다. 그곳을 찾아가 찍은 사진으로 첫 전시를 열었다.',
       'I tracked down the landscape on the old banknote under my chair. My photographs of it became my first show.']
    ]
  };


  const apprenticeships=[
    ['내 간판','회사에 사표를 내고 내 수리점을 차렸다. 간판에 그려진 카메라가 비뚤어 보여서 하루에 세 번이나 사다리를 탔다.',
     'My own sign','I left the office to open my own repair shop. The camera on the sign looked crooked. I climbed the ladder three times.'],
    ['바닷바람','여름 손님들이 떠났다. 이불을 털어 널고 나니 한쪽 귀퉁이에 모래 한 줌이 남았다.',
     'Sea breeze','The summer guests had gone. After I shook out the quilts, a handful of sand was left in one corner.'],
    ['반죽하는 법','토요일엔 국숫집 아주머니가 내 손등에 손을 포개고 반죽을 가르쳐 주신다. 밀 때보다 당길 때 힘을 빼란다.',
     'Kneading','On Saturdays the cook lays her hands over mine as we knead the dough. “Easy now, especially on the way back.”'],
    ['논두렁길','책차로 논두렁길을 달리면 책등이 자꾸 들썩였다. 면사무소 앞에서 속도를 줄일 때쯤 책들이 제자리에 꽂혔다.',
     'The country road','On the road between rice fields my books kept jumping. By the time I slowed for the village hall they’d settled again.'],
    ['받아쓰기','평생 배를 타신 분의 이야기를 받아 적었다. 바람 이름을 적는 데만 공책 한 쪽을 다 썼다.',
     'Names for the wind','I wrote down a fisherman’s stories. The local names for the wind alone filled a page.'],
    ['키 낮은 책장','창가에 책이 자꾸 쌓여 셋이 책장을 짰다. 제일 아래 칸은 아이들 키에 맞췄다.',
     'A low shelf','Books were piling up by the window. The three of us built shelves right down to a child’s height.']
  ];
  const matinee=[
    ['기적 소리','그 영화에 소리를 입혔다. 나는 호루라기로 기적 소리를 내고, 극장 영사 기사님은 콩이 든 통을 흔들었다.',
     'The whistle','We made a soundtrack for the silent film. I blew the train whistle. The projectionist shook a tin of dried peas.'],
    ['이번 버스도','영화에 나온 그 길을 옛 짝꿍과 걸었다. “요샌 버스 자주 오지?” 물으면서도 둘 다 뛰고 있었다.',
     'One more bus','My old deskmate and I walked the street from the film. “Buses come often now, right?” We were both running.'],
    ['옛 동네 지도','그날 마이크를 넘겨받은 아주머니랑 옛 동네 지도를 그린다. 오늘은 문방구 옆에 만화방이 생겼다.',
     'A map from memory','The woman who spoke after me at the cinema helped draw our old street. Today we added the comic shop next door.']
  ];
  // Two choices in each summer at eleven. Store the index with the quiet
  // photo because the album can display it without the rest of the life.
  function filmMemory(s){
    const g=s.origin?.growth, pick=g?.picks?.[11];
    const summer=['radio','garden','tabby'].indexOf(g?.summer);
    if(summer>=0&&(pick===0||pick===1))return 2*summer+pick;
  }
  function reelLine(memory,unit){
    if(!Number.isInteger(memory)||memory<0||memory>5)return;
    return soundtrack[unit][unit===0?memory:Math.floor(memory/2)];
  }
  const soundtrack=[
    [
      ['도서관 사서 선생님이 통을 굴려 기차 바퀴 소리를 냈다. 내가 기적을 울리자 또 그 버릇이 나오셨다. “쉿!”',
       'The librarian rolled a tin for the wheels. I blew the train whistle. Out of habit he went “Shh!”'],
      ['방송국에서 온 분이 통을 기울여 빗소리를 냈다. 기적을 맡은 나는 녹음이 끝나자마자 내 이름부터 적었다.',
       'A man from the radio station tipped a tin to make rain. I blew the whistle. This time I made sure they got my name.'],
      ['영사 기사님이 손톱으로 통을 두드리자 기차가 다리를 건넜다. 나는 다 건널 때까지 기적을 길게 불었다.',
       'The projectionist tapped the tin with his nails to take the train over the bridge. I held the whistle all the way across.'],
      ['영사 기사님이 통에 마른 잎을 넣고 흔들었다. 바람 소리에 맞춰 새소리를 내다가 기적을 울릴 때를 놓쳤다.',
       'The projectionist shook dry leaves in a tin for the wind. I was so busy whistling like a bird I missed my cue for the train.'],
      ['기적을 아무리 크게 울려도 화면 속 고양이는 잔다. 영사 기사님이 통에 사료를 붓자 귀가 딱 한 번 움직였다.',
       'The cat on film slept through my loudest train whistle. One ear twitched just as the projectionist poured kibble into a tin.'],
      ['영사 기사님이 쌀이 든 통을 흔들자 고양이 집 지붕에 비가 내렸다. 기차가 멀어질수록 나는 호루라기를 살살 불었다.',
       'The projectionist shook rice in a tin. Rain fell on the roof of the cat house. I let the train whistle fade into the distance.']
    ],[
      ['짝꿍과 방송국 앞을 지나다 버스를 보고 뛰었다. “이번엔 엽서로 사연 보내자. 우리 영화에 나왔다고!”',
       'We raced for the bus past the radio station. “Let’s send them a postcard. Tell them we were in a movie!”'],
      ['봉숭아가 핀 정류장까지 옛 짝꿍과 달렸다. “야, 버스 보내자. 나 씨 좀 받아 가게.”',
       'We ran to the bus stop past a row of pink flowers. “Let this one go. I want to take some seeds home.”'],
      ['옛 짝꿍과 버스를 쫓아 뛰다 둘이 동시에 멈췄다. 정류장 의자에 줄무늬 고양이 한 마리가 자고 있었다.',
       'My old deskmate and I stopped in our tracks halfway to the bus. A tabby was asleep on the bench.']
    ],[
      ['그날 극장에서 만난 분과 옛 동네 지도를 그렸다. 문방구에서 우체통까지 엽서 한 장이 가던 길을 빨갛게 칠했다.',
       'A woman from the screening and I drew our old street. In red, the route a postcard took from the shop to the mailbox.'],
      ['극장에서 만난 분이 지도에 봉숭아 화단을 그려 넣었다. “그 옆이 문방구였죠?” 그제야 골목 하나가 제자리를 찾았다.',
       'My friend from the cinema drew a flower bed on our map. “Wasn’t the shop right here?” Now I knew where the alley went.'],
      ['극장에서 만난 분과 지도를 그리다 문방구 앞에 고양이 한 마리를 그려 넣었다. “걔 동생은요?” 한 마리 더 그렸다.',
       'Drawing a map with a woman from the cinema, I added a cat outside the shop. “Where’s his little brother?” I drew one more.']
    ]
  ];
  const encore=[
    ['우리가 찍은 결말','필름이 끊겨 못 본 마지막 장면을 단골들끼리 찍었다. 두 주인공은 정류장에서 만나 같은 버스를 탔다.',
     'Our ending','We filmed our own ending to the broken reel. At a bus stop our two lovers met and caught the same bus.'],
    ['불이 켜진 뒤','박수를 오래 치다 보니 끝까지 남는 얼굴을 알게 됐다. 이젠 한 달에 한 번씩 우리가 볼 영화를 직접 고른다.',
     'Lights up','Clapping till the lights came on, I learned the faces of the last few people to leave. Now we host a film club.'],
    ['영화 속 한마디','옆자리에 앉았던 감독님이 단역을 맡아 달라고 했다. 대사는 한 줄이었다. “대파도 드려요?”',
     'My first line','The director who sat next to me offered me a part. Just one line. “Would you like some green onions too?”'],
    ['막내 일꾼','비가 샐 때마다 지붕 고치는 분을 따라다니며 하나씩 배웠다. 오늘은 옆집 기와를 갈러 왔다. 내가 막내다.',
     'The new hand','Whenever the rain got in I watched the roofer work. Today I joined the crew next door. I’m the youngest.'],
    ['비 오는 날의 손님','우리 집 지붕을 고친 뒤로는 장마가 와도 푹 잤다. 오늘은 옆집에 비가 샌대서 마른 이불을 한 채 더 폈다.',
     'Shelter','After the repairs I slept soundly through every storm. Tonight the roof next door leaked. I unfolded a spare quilt.'],
    ['옥상 찻집','평상에 찻잔을 두 개씩 올려놓기 시작했더니 손님이 늘었다. 이웃들이 우리 옥상에 찻집 이름을 지어 줬다.',
     'Rooftop tea','It started with two cups on the platform. Soon the neighbors had a name for our little rooftop teahouse.'],
    ['첫 손님','첫 전시를 세 바퀴나 돌아본 엄마한테 오늘은 사진 한 장만 보여 드렸다. 나를 낳기 전 엄마가 앞치마를 두르고 웃고 있다.',
     'My first visitor','Mom circled my first show three times. Today I showed her just one photo. There she was before I was born, smiling in an apron.'],
    ['액자 만드는 날','첫 전시 때 만난 사람들과 사진 교실을 열었다. 오늘은 각자 찍은 사진에 맞춰 나무 액자를 짰다.',
     'A frame of our own','Some visitors to my show helped me start a photography class. Today we learned to frame our own prints.'],
    ['간이역 전시실','첫 전시가 끝난 뒤로 사진을 싸 들고 작은 역들을 찾아다녔다. 열차가 설 때마다 전시장에 바람이 들었다.',
     'A station gallery','Since that first show I’ve hung my prints in little stations. With each arriving train came a breath of wind.'],
    ['찾아가는 졸업식','졸업장을 깜빡한 그해에 한 집씩 돌며 직접 전해 드렸다. 그 뒤로 졸업식 날이면 아예 자전거부터 꺼낸다.',
     'Graduation by bicycle','The year I forgot the diplomas I took them round door to door. Now on graduation day I get my bicycle out first.'],
    ['몽당연필 그림반','졸업식 때 주운 몽당연필로 사과를 그렸다. 옆에서 보던 분이 배를 하나 보탰다. 우리 그림반 첫날이었다.',
     'Pencil stubs','I drew an apple with a pencil stub from graduation. The woman beside me added a pear. That was our first art class.'],
    ['시집 한 권','야학 졸업생들이 시집을 냈다. 첫 시 아래에 노란 손바닥과 그분 이름이 나란히 찍혀 있었다.',
     'A book of poems','My students published a book of poems. Below the first poem, beside a yellow handprint, was the poet’s name.']
  ];
  const twoVisitors=['비가 그친 뒤','비를 피해 전시장에 들어오셨던 할머니가 다시 찾아오셨다. 손에 꼭 쥔 흑백 사진 한 장을 함께 액자에 넣었다.',
    'After the rain','One of the pair who came in out of the rain brought a little black-and-white print. Together we gave it a frame.'];
  const returns={64:69,66:71,68:73,72:75};

  const ages=[[14,16,19,21],[39,42,46,49],[51,54,57,61],[64,66,68,72]];
  const at=(s,year)=>s.history.find(r=>r.kind!=='bond'&&r.age===year);
  const work=s=>s.job==null?null:s.offers[s.job];
  const number=(s,r)=>careers.indexOf(work(s))*3+r.band;
  const route=(s,r)=>jobs[number(s,r)][3+(r.face%2===0?1:0)];
  const side=lang=>lang==='en'?1:0;


  // The last spread looks back at actual work and the first birthday object.
  // Only use a future the player has already seen in this album.
  const home=[
    [
      ['수리점을 물려받은 아이가 낡은 카메라 가방을 돌려줬다. 안주머니에 도화지가 한 장 들어 있었다.',
       'The apprentice who took over my shop brought back my old camera bag. A folded drawing was tucked inside.'],
      ['수리점 열쇠를 견습생에게 건넸다. 열쇠 끝에 묶어 둔 초록 털실이 야무지게도 버텼다.',
       'I handed the shop keys to my apprentice. The green yarn I’d tied to the ring had held fast.'],
      ['마지막으로 고친 카메라를 들고 부엌에 들어갔다. 냄비 위에 나무 숟가락을 걸쳐 놓고 한 장 찍었다.',
       'I took the last camera I fixed into the kitchen. One picture of a wooden spoon resting across a pot.']
    ],[
      ['민박집에 두고 간 아이들 그림을 한데 모았다. 맨 아래 깔린 한 장은 유난히 오래돼 보였다.',
       'I gathered the drawings children left at the inn. The one at the bottom looked much older than the others.'],
      ['민박집에 묵은 아이들이 부엌 앞에 초록 털실을 쳐 놓고 소꿉놀이를 했다. 나도 사탕을 하나 들고 줄을 섰다.',
       'Two little guests strung green yarn across the kitchen door. I lined up with a piece of candy.'],
      ['민박집 손님들이 다 떠난 아침, 내 몫으로 남긴 국을 데우다 서랍에서 낡은 나무 숟가락을 찾았다.',
       'After the guests left I reheated the last of the soup. In the drawer was a worn wooden spoon.']
    ],[
      ['국숫집 벽에 아이들이 그린 그림을 떼어 내다 오래된 도화지 한 장을 찾았다.',
       'Taking the children’s pictures down at the noodle shop, I found a folded drawing behind them.'],
      ['국숫집 주방에 손녀뻘 되는 아이가 초록 털실을 쳐 놨다. 국수 한 그릇이 통행료란다.',
       'A little girl strung green yarn across my kitchen at the noodle shop. Her toll was a bowl of noodles.'],
      ['마지막 국수를 건져 내고 솥을 비웠다. 숟가락 통 맨 끝에 손잡이가 짧은 게 하나 남았다.',
       'I lifted out the last noodles and emptied the pot. A short-handled spoon was left in the jar.']
    ],[
      ['책차 맨 앞칸에는 내 어릴 적 책들을 꽂아 뒀다. 낡은 그림책 한 권에서 종이가 툭 떨어졌다.',
       'My childhood books traveled on the van’s front shelf. A drawing slipped out of an old picture book.'],
      ['책차가 덜컹거릴 때마다 책이 쏟아져서 맨 앞에 초록 털실을 팽팽하게 매 놨다.',
       'I tied green yarn across the shelves to keep books from tumbling when the van hit a bump.'],
      ['책차를 세우고 집에 와서도 귀에 덜컹덜컹 소리가 남았다. 그 박자가 낯익어 냄비를 꺼내 봤다.',
       'I parked the book van and went inside. I got out a saucepan, still hearing the books rattle in my ears.']
    ],[
      ['남들 이야기를 쓰다 내 얘기도 한 권 묶어 봤다. 첫 장에는 이 종이를 펴서 붙일 생각이다.',
       'After so many neighbors’ stories I bound my own. I saved the first page for a folded drawing.'],
      ['내 이야기는 손으로 엮었다. 책등에 구멍을 뚫고 바늘에 초록 털실을 꿰었다.',
       'I bound my own story by hand. I pierced the spine and threaded a needle with green yarn.'],
      ['우리 동네 부엌 이야기를 한 권으로 묶었다. 책 표지에 쓸 나무 숟가락을 꺼냈다.',
       'I made a book about our neighborhood kitchens. I took out the wooden spoon I wanted on the cover.']
    ],[
      ['도서관 서가 한쪽에 우리 셋의 어린 시절을 전시했다. 내 차례가 되어 그림 한 장을 꺼냈다.',
       'The three of us made a library display about our childhoods. When my turn came I took out a drawing.'],
      ['도서관에서 아이들이 실뜨기를 하자고 졸랐다. 주머니에서 초록 털실 한 가닥을 꺼냈다.',
       'The library children wanted to play cat’s cradle. I fished a piece of green yarn out of my pocket.'],
      ['도서관에서 부엌 악기 이야기를 읽어 주다가 내일은 진짜 냄비를 가져오겠다고 약속했다.',
       'Halfway through a book about a kitchen band I promised the children I’d bring a real saucepan tomorrow.']
    ],[
      ['우리 집 영화 첫 장면에 쓸 그림을 찾았다. 접힌 자리를 손톱으로 가만히 폈다.',
       'I found a drawing for the opening frame of our home movie. With a fingernail I smoothed the crease.'],
      ['영사기를 정리하다 필름 통에 감긴 초록 털실을 풀었다. 한쪽 끝을 식탁 다리에 매어 봤다.',
       'Packing the projector away, I unwound green yarn from a film tin and tied one end to the table leg.'],
      ['아이들 영화에 빗소리를 넣어 달래서 부엌으로 갔다. 양은 냄비와 나무 숟가락을 꺼냈다.',
       'The children needed the sound of rain for a film. I fetched a saucepan and a wooden spoon.']
    ],[
      ['동네 어른들 사진을 정리하다 문득 엄마 얼굴이 보고 싶었다. 서랍 깊은 데서 접힌 종이를 찾았다.',
       'Sorting my neighbors’ portraits, I wanted to see Mom’s face. I knew where to find a folded drawing.'],
      ['대문마다 사진을 돌리고 돌아왔다. 카메라 가방에 묶어 둔 초록 털실 끝이 한 뼘이나 풀려 있었다.',
       'After my last round of deliveries I found the green yarn on my camera case had unraveled a handspan.'],
      ['사진을 갖다 드렸더니 어릴 적 쓰시던 숟가락도 찍어 달라고 하셨다. 집에 와서 내 것도 꺼냈다.',
       'A sitter asked me to photograph her childhood spoon. Back home I got mine out too.']
    ],[
      ['사진을 찍으며 아이들한테 받은 그림이 한 상자다. 맨 밑에서 누렇게 바랜 종이 한 장이 나왔다.',
       'A box full of drawings from the children I photographed. At the bottom, a face I drew long before.'],
      ['빨간 토끼 옆구리가 터졌다. 반짇고리를 뒤지니 초록 털실이 한 뼘 남아 있었다.',
       'A seam on the red rabbit split. At the bottom of my sewing basket was a little green yarn.'],
      ['빨간 토끼를 보고도 울음을 그치지 않는 아기가 왔다. 잠깐 기다리라 하고 부엌에 다녀왔다.',
       'One baby wouldn’t stop crying even for the red rabbit. I asked them to wait and went to the kitchen.']
    ],

    [
      ['여우 인형을 물려받은 아이가 내 어린 시절을 연극으로 만든단다. 무대 뒷그림으로 쓸 도화지 한 장을 건넸다.',
       'The new fox puppeteer was staging a play about my childhood. I handed her a drawing for the backdrop.'],
      ['무대 뒤 상자에서 인형 옷을 뜨고 남은 초록 털실이 나왔다. 식탁 다리에 매어 보니 길이가 꼭 맞았다.',
       'I found some green yarn left over from knitting puppet costumes. Just long enough to tie around the kitchen table leg.'],
      ['여우가 부엌으로 몰래 들어가는 장면이 있다. 그 대목에선 눈을 감고도 박자를 맞출 수 있었다.',
       'In one scene the fox crept into a kitchen. I could play that part’s rhythm with my eyes shut.']
    ],[
      ['잘 익은 토마토를 보니 어릴 때 그린 빨간 동그라미가 생각났다. 서랍에서 접힌 종이 한 장을 꺼냈다.',
       'A ripe tomato brought back a red circle I drew as a child. I took a folded sheet from the drawer.'],
      ['토마토 줄기를 지지대에 묶어 주었다. 초록 털실로 묶으니 줄기랑 구별이 안 갔다.',
       'I tied the tomato vines to their stakes. The green yarn all but vanished among the stems.'],
      ['옥상에서 딴 토마토를 한 솥 가득 끓였다. 바닥까지 긁어 담고 숟가락에 묻은 빨간 물을 닦았다.',
       'I cooked a whole pot of rooftop tomatoes. After scraping out the last spoonful I wiped the spoon clean.']
    ],[
      ['저녁반에서 옛날 그림을 컴퓨터에 옮기는 법을 가르쳤다. 첫 수업에 썼던 그림 한 장을 집에 가져왔다.',
       'In computer class I taught people to scan old drawings. I brought my first example home.'],
      ['수업을 마치고 컴퓨터 전선을 하나씩 묶었다. 가방에 굴러다니던 초록 털실이 그제야 쓸모가 생겼다.',
       'After class I coiled all the cables. At last I had a use for the green yarn in my bag.'],
      ['저녁반 학생들이 어릴 때 듣던 소리를 녹음해 오기로 했다. 내 차례가 돼서 부엌 서랍을 열었다.',
       'For our class project we each recorded a sound from childhood. When it was my turn, I opened the kitchen drawer.']
    ]
  ];
  function returnHome(s,lang) {
    const job=s.road?.job;
    if(job==null || !s.origin?.growth?.years?.some(r=>r.path===12+job))return '';
    return home[job][s.origin.item]?.[side(lang)]||'';
  }

  // Reschedule just this chapter. Keep its original size, any separate promises
  // and callbacks, and the dice stream. Never consult the hidden lifespan.
  function schedule(s,chapter,year,other) {
    const pool=ages[chapter];
    const slots=s.queue.filter(([a,kind])=>kind==='base'&&pool.includes(a));
    if(!slots.length)return;
    const extras=pool.filter(a=>a!==year&&a!==other);
    const saved=slots.find(([a])=>extras.includes(a));
    const spare=saved?.[0]??extras[(s.seed>>>chapter)%extras.length];
    slots[0][0]=year;
    if(slots.length>1)slots[1][0]=spare;
  }

  const schools={
    5:[27,32,35],7:[27,24,32],10:[24,35,32],12:[32,27,35],
    14:[27,35,24],16:[32,24,35],19:[27,24,35],21:[27,35,32]
  };
  function commit(s,r) {
    const p=s.road;
    if(!p||r.kind!=='base')return;
    const {age,band,face}=r;
    if(age===4) {
      const turn=(face-1+(s.seed>>>7))%4;
      p.teen=ages[0][turn];
      schedule(s,0,p.teen,ages[0][(turn+1)%4]);
    } else if(schools[age]) {
      const option=schools[age][band];
      if(age<14) {
        p.interest=option;
        p.school=age;
      } else if(age===p.teen) {
        const first=p.interest??s.offers[0];
        // A repeated interest opens another apprenticeship instead of two
        // identical buttons. Keep both options under the player's control.
        const rest=careers.filter(a=>a!==first);
        const second=first===option?rest[(face+s.seed)%rest.length]:option;
        s.offers=s.seed&1?[first,second]:[second,first];
      }
    } else if(age===work(s)) {
      p.job=number(s,r);
      p.first=route(s,r)[0];
      schedule(s,1,p.first,jobs[p.job][3+(face%2)][0]);
    } else if(age===p.first) {
      p.middle=nextYears[age][band][0];
      schedule(s,2,p.middle);
    } else if(age===p.middle) {
      p.late=nextYears[age][band][0];
      schedule(s,3,p.late);
    }
  }
  function plan(age,lang) {return plans[age][side(lang)];}
  function origin(s,age=work(s)) {
    const p=s.road;
    if(!p)return;
    if(age===p.interest)return at(s,p.school);
    const r=at(s,p.teen);
    if(r && schools[r.age]?.[r.band]===age)return r;
  }
  // Only use a personal interest to fill a place the two rolls left
  // open. The die-derived opportunities and the next random draw stay put.
  // A row contains the job, the thought on the offer and the first day.
  const studies={
    radio:[
      [27,'다음 권을 기다리는 손님한테 먼저 전화해 줘야지.','I’d call readers the day their next book came in.',
       '맨 위 칸에 그 소설 다음 권이 꽂혀 있었다. 책을 기다리던 손님에게 전화를 걸었다. 손님이 오기 전에 나도 몇 쪽 읽었다.',
       'The sequel was on the top shelf. I rang the customer who’d been waiting for it, then read a few pages before she arrived.'],
      [27,'읽고 싶은 책을 엽서로 받아 볼까?','What if readers sent in book requests on postcards?',
       '헌책방에 온 첫 엽서에 이름이 없다. 나도 방송국에 보낼 때 그랬는데. 찾아 달라는 책은 창가에 세워 뒀다.',
       'Our first postcard came unsigned. Just like mine to the radio station. I put the book they’d asked for in the window.']
    ],
    garden:[
      [35,'회사에 가면 봉숭아 물 든 손톱은 어쩌지?','Would I have to hide my pink nails at the office?',
       '주먹을 꼭 쥐고 인사를 갔다가 선배 손을 보고 슬며시 폈다. 새끼손톱에 물들인 봉숭아는 내 쪽이 조금 더 빨갰다.',
       'I hid my stained nails at work until I saw hers. We laid our hands side by side. My pinky was one shade redder.'],
      [27,'책 사이에서 네잎클로버를 또 만날지도 몰라.','I might find another four-leaf clover inside a book.',
       '오래된 시집에서 네잎클로버가 떨어졌다. 주워서 어느 쪽에 끼울까 고민하다가 가장 좋아하는 시를 골랐다.',
       'A clover slipped from a book of poems at the shop. I wondered where to put it back and chose my favorite poem.']
    ],
    tabby:[
      [32,'고양이가 눈을 뜨는 순간을 찍어 보고 싶다.','I’d get a shot of the cat with its eyes open.',
       '사진관에 고양이 손님이 왔다. 어릴 때 백 장을 그려도 못 알아낸 눈 색깔이 사진 한 장에 담겼다. 연두색.',
       'A cat came in for a portrait. A hundred drawings never caught the color of its eyes. One shot did. Pale green.'],
      [24,'월급 타면 튼튼한 고양이 집부터 지어야지.','My first pay could buy a sturdier cat house.',
       '면접을 마치고 회사 뒤편을 돌아봤다. 종이 상자 지붕에 고양이 한 마리가 길게 누워 있었다. 여기서 일하고 싶어졌다.',
       'After the interview I walked round the back. A cat was asleep on a cardboard roof. I hoped they’d hire me.']
    ],
    bike:[
      [27,'책방 앞엔 자전거 세울 자리를 넉넉히 둬야지.','I’d leave plenty of room for bikes at my bookshop.',
       '헌책방 계단에 앉아 책을 읽는 아이가 있다. 내 자전거를 조금 옮겨 그 애 자전거 세울 자리를 냈다.',
       'A child sat reading on the bookshop steps. I moved my bike over to make room for hers.'],
      [32,'해 질 녘 강둑에서 자전거 타는 사람들을 찍고 싶다.','I’d catch the river light behind the cyclists.',
       '사진관에서 삼각대를 빌려 강둑으로 갔다. 해 질 무렵이면 자전거 그림자가 강물까지 닿는 걸 찍고 싶었다.',
       'I borrowed a tripod from the studio. At sunset the shadows of bicycles on the bank reach right to the water.']
    ],
    camera:[
      [32,'마지막 한 장엔 또 엄마를 담아야지.','I’d save the last frame for Mom again.',
       '사진관에서 필름을 받았다. 마지막 한 장은 집에 가서 찍어야지. 엄마한테 국을 한 숟갈만 더 달라면 또 그렇게 웃으실까.',
       'A roll of film from the studio. I saved one shot for home. Would Mom laugh like that again if I asked for another spoonful of soup?'],
      [35,'엄마가 찍어 준 사진을 사원증에 넣을 수 있을까?','Could I use Mom’s photo of me on my work badge?',
       '사원증 사진을 찍다 눈을 감았다. “저 웃으면 원래 이래요.” 집에 와서 엄마가 찍어 준 사진 옆에 놓으니 똑같다.',
       'I blinked for my ID photo. “I do that when I smile.” I put it beside the picture Mom took. A perfect match.']
    ],
    paper:[
      [24,'첫 월급으로 급식실에 간식을 사 갈까?','I could take treats to the school cooks on payday.',
       '면접관이 학교 신문에 실린 급식실 이야기를 읽었단다. “그날 국이 뭐였죠?” 이런 질문은 준비 안 했는데.',
       'The interviewer had read my piece on the school cafeteria. “What was the soup that day?” I hadn’t practiced that one.'],
      [27,'내 네 컷 만화를 책으로 묶어 팔아 볼까?','Could I sell a book of my four-panel comics?',
       '학교 신문에서 오린 만화를 한 권으로 묶었다. 헌책방 사장님이 계산대 옆에 한 권 놓고 가란다. 벌써 세 번이나 자리를 옮겼다.',
       'I bound my school comics into a book. The owner let me leave it by the till. I’ve moved it three times already.']
    ],
    relay:[
      [35,'같이 뛸 사람들을 내가 뽑아 보고 싶다.','One day I’d choose my own relay team at work.',
       '사내 체육대회에 신입이 꼭 한 명은 나가야 한단다. 마지막 주자를 찾는다는 말에 나도 모르게 손이 올라갔다.',
       'The office relay needed a rookie. At the words “last runner” my hand went up all by itself.'],
      [24,'면접 연습에도 그 초시계를 써 볼까?','I could time my practice interviews with that watch.',
       '전철 창에 비친 나한테 자기소개를 했다. 계주 때 쓰던 초시계를 눌렀다. 1분까지 딱 1초가 모자랐다.',
       'I practiced my introduction in the train window and stopped my old relay watch. One second short of a minute.']
    ],
    play:[
      [27,'왕이 주인공인 희곡은 몇 권이나 될까?','How many plays have a king in the lead?',
       '책방에 처음 출근한 날 희곡부터 정리했다. 왕이 나오는 대목만 만나면 나도 모르게 목소리가 굵어졌다.',
       'I sorted plays on my first day at the shop. Every time I read a king’s part my voice dropped an octave.'],
      [32,'사진관 배경에 달을 한 번 더 그려 보자.','I could paint another moon for a studio backdrop.',
       '사진관 사장님이 흰 천과 물감을 주셨다. 학교 무대에 그린 달을 기억해 냈다. 이번엔 꼭 엄마 얼굴 높이에 띄워야지.',
       'The studio owner handed me cloth and paint. I remembered the moon I’d painted for the school play. This one would hang just above Mom.']
    ],
    bakery:[
      [35,'졸업하고도 저 길로 출근하면 좋겠다.','I’d like my walk to work to be my old walk to school.',
       '회사 창문에서 불 켜진 자습실이 보인다. 창을 하나씩 짚어 봤다. 왼쪽에서 네 번째, 거기 내 자리가 있었다.',
       'I could see my old school from the office. I counted the lit windows of study hall. Fourth from the left. My desk.'],
      [24,'첫 월급은 오븐 살 때 보태야지.','I’d put my first pay toward an oven.',
       '면접을 보러 가다 지하상가에서 작은 오븐을 봤다. 단팥빵 여섯 개는 들어가겠다. 월급날이 언제라고 했지?',
       'I saw an oven on the way to my interview. Room for six red bean buns. When did they say payday was?']
    ]
  };
  const field={11:'summer',15:'teen',17:'club'};
  // Keep the photograph, its short title and the earlier decision together.
  // The album stores the choice itself so a language switch also changes
  // these titles on old, kept photos.
  const studyPhotos={
    radio:    [[0,'맨 위 칸','The top shelf'],[1,'이름 없는 엽서','An unsigned postcard']],
    garden:   [[2,'손을 편 날','The color of our nails'],[3,'가장 좋아하는 시','My favorite poem']],
    tabby:    [[4,'연두색 눈','Pale green eyes'],[5,'지붕 위의 낮잠','A rooftop nap']],
    bike:     [[6,'자전거 두 대','Room for two'],[7,'길어진 그림자','Long shadows']],
    camera:   [[8,'남겨 둔 한 장','One shot left'],[9,'눈을 감고','Eyes closed']],
    paper:    [[10,'면접관의 질문','A question about soup'],[11,'계산대 옆','Beside the till']],
    relay:    [[12,'번쩍 든 손','Any volunteers?'],[13,'59초','59 seconds']],
    play:     [[14,'임금님 목소리','The king’s voice'],[15,'두 번째 달','Another moon']],
    bakery:   [[16,'왼쪽에서 네 번째','Fourth from the left'],[17,'단팥빵 여섯 개','Room for six']]
  };
  const firstPhotos={
    '5/2':[0,'엄마의 답장','Mom wrote back'], '10/1':[1,'반장님','Captain'],
    '12/2':[2,'또 계주라니','The office relay'], '16/2':[3,'주말의 앙코르','Weekend encore'],
    '19/2':[4,'첫 사원증','My first badge'], '21/1':[5,'뛰어서 출근','Running late'],
    '14/2':[6,'붕어빵 한 봉지','A paper bag'], '7/2':[7,'객석의 엄마','In the audience'],
    '16/0':[8,'오래된 밴드','The old band']
  };
  function interests(s){
    const g=s.origin?.growth;
    if(!s.origin?.walk||!g)return [];
    return [17,15,11].flatMap(cause=>{
      const study=g[field[cause]],pick=g.picks[cause];
      const line=studies[study]?.[pick];
      return line?[{cause,study,pick,job:line[0]}]:[];
    });
  }
  function alternative(s,choices,randomJob){
    const matches=interests(s).filter(row=>choices.includes(row.job));
    return matches.some(m=>m.job===randomJob)?randomJob:matches[0]?.job??randomJob;
  }
  // Some school dice fall at 14, before the camera and club choices.
  // Start with the same two dice each time, even on a restored game.
  function consider(s){
    const p=s.road;
    if(!p)return;
    const teen=at(s,p.teen);
    const first=p.interest,option=schools[teen?.age]?.[teen?.band];
    if(!option||!first)return;
    const other=s.offers[0]===first?1:0;
    const rest=careers.filter(a=>a!==first);
    let second=first===option?alternative(s,rest,rest[(teen.face+s.seed)%rest.length]):option;
    const prior=p.lastOffers;
    if(Array.isArray(prior)&&prior.includes(first)&&prior.includes(second)){
      const choices=rest.filter(age=>!prior.includes(age));
      if(choices.length)second=alternative(s,choices,choices[(teen.face+(s.seed>>>5))%choices.length]);
    }
    s.offers[other]=second;
  }
  function training(s,age){
    return interests(s).find(row=>row.job===age);
  }
  function validStudy(r){
    const line=studies[r.study]?.[r.pick];
    const map={summer:['radio','tabby','garden'],teen:['bike','paper','camera'],club:['bakery','relay','play']};
    return r.age===23&&Number.isInteger(r.path)&&r.path>=24&&r.path<28&&[11,15,17].includes(r.cause)&&map[field[r.cause]].includes(r.study)&&
      [0,1].includes(r.pick)&&careers[r.path-24]===line?.[0];
  }

  // Keep the die outcome for both the offer and the first day at work.
  const sparks={
    5:[
      ['목에 걸린 왕관 얘기랑 어울릴 동화책을 골라 볼까?', 'I’d find a fairy tale to go with my stuck crown.'],
      ['내 이름에 답하던 객석의 아빠를 찍고 싶다.', 'I wish I’d caught Dad calling back from the audience.'],
      ['왕관도 집까지 쓰고 왔는데 사원증은 오죽할까.', 'I’d wear my work badge all the way home like my crown.']
    ],
    7:[
      ['두 번 절한 그 연극 대본도 내 책장에 꽂아야지.', 'I’d stock the play where I bowed twice.'],
      ['대본을 거꾸로 들고도 해냈다. 면접쯤이야.', 'I got through my school play. I can handle an interview.'],
      ['내 대사를 따라 하던 엄마 얼굴도 찍고 싶다.', 'I’d turn the camera on Mom as she mouthed my lines.']
    ],
    10:[
      ['그날 녹은 아이스크림 맛이 나는 셰이크를 팔까?', 'I’d make a milkshake like that melted ice cream.'],
      ['동료들과도 아이스크림 한 통을 나눠 먹을까?', 'I’d share a tub with my coworkers like the four of us did.'],
      ['그날 옥상에서 본 별똥별을 내 손으로 찍고 싶다.', 'I’d love to catch that rooftop shooting star on film.']
    ],
    12:[
      ['나처럼 신발 한 짝 잃은 아이도 찍어 줘야지.', 'I’d photograph the kid who ran in one shoe, like me.'],
      ['나처럼 4등 한 아이가 주인공인 책도 들여야지.', 'I’d stock a book where the hero comes fourth like me.'],
      ['일등으로 달려온 기분, 승진하면 또 느낄까?', 'Would a promotion feel like breaking that finish tape?']
    ],
    14:[
      ['헌책을 펴면 그때 그 빨간 봉투가 나올지도.', 'That red bag might turn up in a secondhand book.'],
      ['나도 사원증을 잃으면 누가 주워 주겠지.', 'If I lost my work badge, would someone turn it in too?'],
      ['나도 손님한테 따끈한 붕어빵을 건네고 싶다.', 'I’d treat my customers to pastries like the ones I got.']
    ],
    16:[
      ['북채가 날아가던 순간을 딱 한 장에 담고 싶다.', 'I wish I’d caught that flying drumstick on film.'],
      ['드디어 한 곡을 끝냈다. 연습실부터 마련할까?', 'We finished a song! I could save up for a rehearsal room.'],
      ['옆집에서 앙코르도 받았는데 퇴근하고 또 모여야지.', 'After that encore, I want to keep playing after work.']
    ],
    19:[
      ['불합격 통지서에 그린 길을 지도책에서 찾아봐야지.', 'I’d find the road I drew on my rejection letter in an atlas.'],
      ['냉장고 합격증 옆에 첫 월급 명세서도 붙여야지.', 'My first payslip could join my college letter on the fridge.'],
      ['장학금에 우신 엄마, 내가 팀장 되면 또 우실까?', 'Mom cried over my scholarship. What if I make manager?']
    ],
    21:[
      ['졸다 내린 종점에 밤새 책 읽을 곳을 열고 싶다.', 'I’d open a late-night bookshop where I woke up on the bus.'],
      ['막차를 겨우 탔다. 걸어서 다닐 회사를 찾자.', 'I barely caught that bus. I’ll find an office close to home.'],
      ['장갑을 찾아 주신 기사님을 꼭 찍어 드려야지.', 'I’d take a portrait of the driver who found my glove.']
    ]
  };
  const wishes={
    24:['언젠가 내 가게 열쇠를 주머니에 넣고 퇴근하고 싶다.', 'I’d love to lock up my own shop and pocket the key.'],
    27:['손님이 오기 전에 새로 들어온 책부터 펼쳐 봐야지.', 'I’d get first pick of the books that just came in.'],
    32:['다 찍고 나서야 웃는 사람도 한 장 더 찍어 주고 싶다.', 'I’d save a shot for the smile just after I say we’re done.'],
    35:['막내로 들어가서 언젠간 내가 신입을 맞아 보고 싶다.', 'I’d start as the new kid and someday welcome the next one.']
  };
  function inspiration(s,age,lang) {
    if(!careers.includes(age)||!Array.isArray(s?.offers)||!s.offers.includes(age))return '';
    const r=s.road&&Array.isArray(s.history)&&origin(s,age);
    const i=side(lang);
    const line=r?.kind==='base'&&schools[r.age]?.[r.band]===age&&sparks[r.age]?.[r.band]?.[i];
    if(r?.age===12&&line&&s.origin?.growth?.summer==='radio'&&s.origin.growth.picks[11]){
      return [
        ['12살, 운동회 사진으로 방송국에 또 엽서를 쓸까?', 'Age 12. Send the station another card with my race photo?'],
        ['12살, 나처럼 4등 한 애들 사연도 엽서로 받아야지.', 'Age 12. I’d collect postcards from kids who came fourth.'],
        ['12살, 승진하면 라디오에 또 엽서를 보내야지.', 'Age 12. I’d write to the show again after my first promotion.']
      ][r.band][i];
    }
    if(!line){
      const a=training(s,age);
      if(!a)return wishes[age][i];
      const thought=studies[a.study][a.pick][1+i];
      return i?'Age '+a.cause+'. '+thought:a.cause+'살, '+thought;
    }
    return i?'Age '+r.age+'. '+line:r.age+'살, '+line;
  }
  // Keep the wish attached to the actual card the player picked. A throw
  // changes the job, but needn't erase the reason for choosing that card.
  // Rows give the first payday note and the photos where the idea returns.
  const ventures={
    10:{
      note:[
        ['셰이크 가게는 잠시 미뤄 두고, 토요일엔 수리점에서 일해 볼까?','The shake shop can wait. The repairman offered me Saturdays.'],
        ['바닷가에 민박을 내면 손님들한테 ‘여름 정전’을 팔 수 있겠다.','A house by the sea is for sale. I could serve Summer Blackouts to guests.'],
        ['셰이크 얘기를 꺼냈더니 국숫집 아주머니가 내일 아침에 한번 만들어 보란다.','The cook wants me to bring a batch of my milkshakes in the morning.']
      ],
      40:['내 가게 첫날','회사를 나와 내 수리점을 열었다. 카메라를 맡긴 손님한테 셰이크를 한 잔 드렸다. “이것도 파세요?”',
         'Opening day','I opened my repair shop. I brought my first customer a milkshake while he waited. “Do you sell these too?”'],
      1:['바다가 보이는 방','적금을 타서 바닷가에 민박을 냈다. 첫 손님인 꼬마는 셰이크를 다 마시고도 한참을 빨대로 유리잔 바닥을 긁었다.',
         'A sea view','My savings bought a two-room inn by the sea. Our first little guest scraped the bottom of his milkshake glass with his straw.'],
      13:['여름 정전','첫해 여름에 묵었던 꼬마가 제 아이 손을 잡고 왔다. “여기 아직도 여름 정전 팔아요? 두 잔 주세요.”',
         'Summer Blackout','The boy from my first summer walked in with a child of his own. “Do you still make Summer Blackouts? Two, please.”'],
      2:['첫 손님이 오기 전','아침마다 국숫집 일을 거든다. 벽에 붙은 메뉴판 맨 아래에 내 글씨로 한 줄 더 썼다. ‘여름 정전, 바닐라 셰이크.’',
         'Before the doors open','I help out at the noodle shop before work. I added one line to the menu in my own hand. “Summer Blackout, a vanilla shake.”']
    },
    14:{
      note:[
        ['수리점 아저씨한테 붕어빵을 사다 드렸더니 주말에 일하러 와 보란다.','I brought the repairman warm pastries. He offered me work on Saturdays.'],
        ['겨울 바닷가에 민박을 내고 손님들한테 갓 구운 붕어빵을 드려야지.','I could welcome winter guests to a seaside inn with warm pastries.'],
        ['계산대 옆에 붕어빵 틀이 있다. “아침에 오면 굽는 법 가르쳐 줄게.”','A pastry iron by the till. “Come in early and I’ll teach you.”']
      ],
      40:['내 가게 첫날','회사를 나와 내 수리점을 열었다. 첫 손님이 오셨을 때 붕어빵은 다 식어 있었다. 얼른 한 봉지를 더 사 왔다.',
         'Opening day','I quit my office job and opened a repair shop. By the time my first customer came the pastries were cold. I ran out for more.'],
      1:['바다가 보이는 방','적금을 타서 바닷가에 민박을 냈다. 이불 두 채와 붕어빵 틀부터 샀다. 첫 손님이 꼬리부터 베어 물었다.',
         'A sea view','My savings bought a seaside inn. I got two quilts and a pastry iron. My first guest bit into her fish-shaped cake tail first.'],
      2:['첫 손님이 오기 전','출근 전에 국숫집에서 면 삶는 법을 배운다. 손님이 오기 전에 붕어빵도 한 판 굽는다. 맨 먼저 온 분 몫이다.',
         'Before the doors open','I learn to cook noodles before work. I bake a batch of fish-shaped cakes too, for the first customers through the door.']
    },
    16:{
      note:[
        ['연습실 보증금이 또 멀어졌다. 토요일마다 수리점에서 일해 보자.','So much for the rehearsal room fund. The repair shop needs Saturday help.'],
        ['바닷가 빈집에 방이 셋이다. 두 방엔 손님을 받고 하나는 연습실로 쓸까?','Three rooms in a cottage by the sea. Two to rent out, one for the band?'],
        ['국숫집 지하에 연습실이 있다. 아침 장사를 거들면 빌려주신단다.','There’s a rehearsal room downstairs. I can use it if I help serve breakfast.']
      ],
      40:['내 간판','회사를 나와 수리점을 열었다. 밤이면 작업대를 벽으로 밀고 드럼을 꺼낸다. 우리 밴드 연습실도 생겼다.',
         'My own sign','I left the office and opened a repair shop. At night we push the bench aside and set up the drums. A rehearsal room at last.'],
      1:['바다가 보이는 방','적금을 타서 바닷가에 민박을 냈다. 손님 없는 날엔 안쪽 방에서 연습을 한다. 제일 먼저 끝까지 맞춘 그 곡부터.',
         'A sea view','I used my savings to open an inn by the sea. On quiet days we rehearse in the back room, starting with our first song.'],
      2:['첫 손님이 오기 전','아침엔 국숫집에서 면을 삶고 저녁엔 그 집 지하에서 북을 친다. 오늘은 아주머니가 곡을 하나 신청하셨다.',
         'Before the doors open','I cook noodles before work and play drums in the basement after closing. Today the cook put in a request.']
    },
    19:{
      note:[
        ['냉장고에 수리 영수증도 붙여 놨다. 토요일부터 여기서 일을 배운다.','I put the repair bill on the fridge too. I start there on Saturday.'],
        ['냉장고에 월급 명세서랑 바닷가에 나온 민박집 사진을 나란히 붙였다.','My first payslip went on the fridge beside a photo of an inn for sale.'],
        ['냉장고에 월급 명세서와 국숫집 구인 쪽지를 붙여 놨다. 아침 두 시간이라.','On the fridge, my payslip and a help wanted ad. Two hours at the noodle shop.']
      ]
    }
  };
  function venture(s){
    if(work(s)!==24)return;
    const school=origin(s);
    if(school&&schools[school.age]?.[school.band]===24)return school.age;
  }
  function workPhoto(s,photo){
    const idea=venture(s);
    if(ventures[idea]?.[photo.path])photo.idea=idea;
    return photo;
  }
  const invitations=[
    ['수리점 아저씨가 주말에 일을 배워 보란다.','The repairman offered to teach me on Saturdays.'],
    ['바닷가에 방 두 칸짜리 집이 나왔다. 민박을 해 볼까?','Two rooms by the sea, for sale. Could I run an inn?'],
    ['계산대에 아침 일손을 구하는 쪽지가 붙어 있었다.','A note by the till asked for help in the mornings.'],
    ['책이 안 팔리면 내가 책을 싣고 나가 볼까.','What if I brought the books to the readers?'],
    ['“혹시 책 한 권만 따로 만들어 주실 수 있어요?”','“Could you help me print a book of my own?”'],
    ['“다음 달에도 이 창가 자리, 비워 둘 거죠?”','“Will you save us this window seat next month?”'],
    ['옆집 극장 영사실에 일손이 모자란단다.','The cinema next door needed a projectionist.'],
    ['“다음엔 우리 집에서도 찍어 줄 수 있어요?”','“Next time, could you come to my house?”'],
    ['아기 아빠가 온 식구가 같이 찍어도 되겠냐고 물었다.','The baby’s father wanted the whole family in the picture.'],
    ['퇴근길에 동료가 인형극 표를 한 장 건넸다.','On the way out a colleague handed me a puppet show ticket.'],
    ['화원 앞에 섰다. 오른 월급이면 모종 두 포기는 사겠다.','My raise would buy two seedlings at the nursery.'],
    ['“팀장님, 이거 한 번만 더 알려 주실래요?”','“Could you walk me through that one more time?”']
  ];
  // These decisions used to be written on the Keep button. Their payoff
  // can be a decade away. Finish today's action on the photograph itself.
  const turns={
    39:[
      ['줄자에 현관 너비를 표시해 뒀다. 다음엔 꼭 재 보고 사야지.','I marked the width of the door on my tape measure. Next time.'],
      ['찬장에 컵부터 넣었다. 물 한 잔 마시고 싶어서.','Cups went in the cupboard first. I was thirsty.'],
      ['“그럼 다음엔 제가 살게요.”','“Next time, lunch is on me.”']
    ],
    42:[
      ['한 소절을 다 부르기도 전에 숨이 찼다.','I ran out of breath halfway through a verse.'],
      ['집에서도 밥을 짓다 말고 그 대목을 불렀다.','Back home, I sang that part while the rice cooked.'],
      ['그 노래를 처음 부른 가수의 음반을 샀다.','I bought a record of the singer who first sang my solo.']
    ],
    46:[
      ['짐 위에 모르는 우산이 하나 놓여 있었다.','Someone had left an umbrella on my things.'],
      ['국숫집 옆 경매장에서 초록 의자를 한참 구경했다.','I lingered over a green armchair at the auction next door.'],
      ['오늘 번 돈은 여행 경비로 따로 챙겨 뒀다.','I set the day’s takings aside for a trip.']
    ],
    49:[
      ['계단 한 칸이 내 자리가 됐다.','I took the next step down.'],
      ['지나가던 이웃도 옆에 쪼그리고 앉았다.','A neighbor stopped and crouched beside us.'],
      ['그날 저녁은 해가 다 질 때까지 꼼짝도 못 했다.','I sat there until the light was gone.']
    ],
    51:[
      ['못 쓴 탑승권을 지갑에 넣었다.','I slipped the unused boarding pass into my wallet.'],
      ['한 장도 안 버리고 열두 장 다 뽑았다.','I kept every one. Twelve prints, in a row.'],
      ['밤새 찍은 사진을 옆자리 분과 한 장씩 넘겨 봤다.','On the flight home I showed my seatmate the photos I’d taken that night.']
    ],
    54:[
      ['친구한테 전화를 걸었다. “나 좀 데리러 와 줄래?”','I called a friend. “Could you come get me?”'],
      ['옆 레인에서 늘 보던 분과 같이 집에 왔다.','I walked home with the woman from the next lane.'],
      ['옆에서 박수를 쳐 주신 분께 고개를 숙였다.','I bowed to the swimmer who’d applauded.']
    ],
    57:[
      ['그날 밤엔 옆집 소리도 귀에 들어왔다.','That night I began to hear the sounds next door, too.'],
      ['“다음 주에도 이 시간에 나오실 거죠?”','“Same time next week?”'],
      ['통 안에 쪽지가 한 장 들어 있었다. ‘오이무침은 어떻게 하셨어요?’','Inside the tub, a note. “Could I have your cucumber recipe?”']
    ],
    61:[
      ['경매장에서 옆자리에 앉았던 분과 영수증을 맞춰 봤다.','I compared receipts with the person I’d sat beside.'],
      ['“이 의자, 원래 어디 있던 건가요?”','“Where did this chair come from?”'],
      ['지폐 뒷면에 작은 포구가 그려져 있었다.','There was a fishing harbor on the back of the banknote.']
    ]
  };
  function action(s,r,lang) {
    if(r.kind==='bond')return globalThis.Bonds.action(s,r,lang);
    const p=s.road;
    if(!p)return '';
    if(r.age===work(s))return jobs[number(s,r)][0][side(lang)];
    return '';
  }
  const puppetMarket=[
    ['천은 다음에 사야겠다. 누가 여우한테 우산을 씌워 놓았다.','The fabric could wait. Someone had left an umbrella over the fox.'],
    ['천은 못 사고 옆 경매장에서 초록 의자만 한참 구경했다.','No fabric today. I lingered over a green armchair at the auction next door.'],
    ['무대에 쓸 천을 샀다. 남은 동전은 여우랑 떠날 여행에 보태야지.','I bought the fabric. The change went into a jar for a trip with the fox.']
  ];
  function invitation(s,r,lang) {
    const p=s.road;
    if(!p)return '';
    if(r.age===work(s)){
      const job=number(s,r);
      const note=ventures[venture(s)]?.note[job]||invitations[job];
      return note[side(lang)];
    }
    if(r.age!==p.first&&r.age!==p.middle)return '';
    const lines=r.age===46&&p.job===9?puppetMarket:turns[r.age];
    return lines[r.band??((r.face-1)>>1)][side(lang)];
  }
  function source(s,target) {
    const p=s.road;
    if(!p)return;
    if(target===p.first)return at(s,work(s));
    if(target===p.middle)return at(s,p.first);
    if(target===p.late)return at(s,p.middle);
  }
  function arrival(s,target,lang) {
    const r=source(s,target);
    if(!r)return '';
    if(r.age===46&&s.road.job===9&&r.band===2)return [
      '장터에서 번 동전을 모은 지 오 년 만에 저금통을 깼다. 비행기 표는 한 장. 여우는 가방에 쏙 들어갔다.',
      'Five years of saving, starting with the change from the fabric. One plane ticket. The fox fit in my bag.'
    ][side(lang)];
    const detail=r.age===work(s)?route(s,r):nextYears[r.age][r.band];
    return detail[1+side(lang)];
  }
  // Save only the camera position and the year, never the localized text.
  function moment(s,from,dest) {
    const p=s.road;
    const job=careers.indexOf(work(s));
    if(!p||job<0)return null;
    if(from<23&&dest>=23) {
      const r=origin(s);
      const a=!r&&training(s,work(s));
      return {age:23,from,path:24+job,...(r?{cause:r.age,outcome:r.band}:a?{study:a.study,pick:a.pick,cause:a.cause}:{})};
    }
    if(p.job==null)return null;
    const age=starts[job];
    if(from<age&&dest>=age)return workPhoto(s,{age,from,path:p.job,cause:work(s)});
    // The old album used the longest lull for these apprenticeships.
    // Family scenes occupy that interval now. Both slots are free for
    // their own career even when the reunion comes at 28.
    if(p.people&&p.job<6){
      const visit=p.job<3?29:36;
      if(from<visit&&dest>=visit)return workPhoto(s,{age:visit,from,path:40+p.job,cause:age});
    }
    if(from<62&&dest>=62)return workPhoto(s,{age:62,from,path:12+p.job,cause:age});
    // A bonus draw can put two different late scenes on the calendar.
    // Acknowledge both photos in the order of their reserved follow-ups.
    const current=typeof s.origin?.growth?.newsreel==='boolean';
    for(const age of current?ages[3]:[p.late]){
      const visit=returns[age];
      if(!(from<visit&&dest>=visit))continue;
      const later=at(s,age);
      if(!later)continue;
      const path=28+ages[3].indexOf(age)*3+later.band;
      if(age===64&&s.origin?.growth?.newsreel)return {age:visit,from,path,cause:64,newsreel:true,reel:filmMemory(s)};
      return {age:visit,from,path,cause:age,rain:age===68&&later.face===2};
    }
    return null;
  }
  function picture(r,lang) {
    const {path:index,rain}=r;
    const detail=ventures[r.idea]?.[index];
    if(index>=28){
      const unit=index-28;
      const short=r.newsreel&&unit<3;
      const row=detail||(short?matinee[unit]:rain?twoVisitors:unit<12?encore[unit]:apprenticeships[unit-12]);
      const col=side(lang)*2;
      const line=short&&reelLine(r.reel,unit);
      return {title:row[col],text:line?line[side(lang)]:row[col+1],
        src:short?['matinee',2,unit]:[unit<9?'hometowns':'evenings',Math.floor(unit%9/3),unit%3]};
    }
    const job=index%12;
    const later=index>=12, first=index>=24;
    const row=detail||(first?firstSteps[index-24]:jobs[job][later?2:1]);
    const sheet=first||job>=9?'callings':later?'returns':'forks';
    const cell=first?6+(job%3):job>=9?job-9+(later?3:0):job;
    const col=side(lang)*2;
    const study=first&&r.study&&validStudy(r);
    const text=study?studies[r.study][r.pick][3+side(lang)]
      :first&&r.cause?roots[r.cause]?.[r.outcome]?.[side(lang)]??row[col+1]:row[col+1];
    const print=first&&(study?studyPhotos[r.study][r.pick]:firstPhotos[r.cause+'/'+r.outcome]);
    if(print){
      const [n]=print;
      const name=study?(n<9?'leaflet':'firstwork'):'workday';
      return {title:print[1+side(lang)],text,src:[name,Math.floor(n%9/3),n%3]};
    }
    return {title:row[col],text,src:[sheet,Math.floor(cell/3),cell%3]};
  }
  // The next job roll can still move a chapter to any of these years.
  // Reserve training only for the chosen job, never for a declined offer.
  function reserved(s){
    const index=careers.indexOf(work(s));
    const dates=[23,62,...ages.slice(1).flat(),...Object.values(returns)];
    if(index>=0)dates.push(starts[index]);
    if(index===0)dates.push(29);
    if(index===1)dates.push(36);
    return dates;
  }
  globalThis.Paths={reserved,commit,consider,validStudy,plan,inspiration,action,invitation,returnHome,source,arrival,moment,picture,filmMemory};
})();
