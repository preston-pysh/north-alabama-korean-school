/* =================================================================
   ★ SPOTLIGHT ARTICLES — the school's blog ★

   Every Spotlight story lives here, in this one list. Each story is
   one { ... } block. The newest story (by date) is shown largest on
   the homepage automatically.

   AFTER you edit this file you MUST rebuild the shareable article
   pages. In Cowork, just say:  "rebuild the Spotlight pages."
   (Or run:  node tools/build-spotlight.mjs)

   That step is what makes a shared link look beautiful on Facebook,
   Instagram, and texts — so don't skip it.

   HOW TO WRITE ONE  (full walkthrough in SPOTLIGHT-GUIDE.md):
   • slug      — the web address piece. lowercase-with-hyphens, no
                 spaces. NEVER change it once a story is shared.
   • date      — "YYYY-MM-DD". Controls the order stories appear in.
   • category  — a short label, e.g. Volunteer Spotlight.
   • title     — the headline. Keep it under ~12 words.
   • dek       — one or two sentences. This is the text that shows
                 in the social-media preview, so make it inviting.
   • image     — the photo. A great photo is what gets clicks.
                 Put the file in assets/spotlight/ and name it here.
                 Best size: 1200 x 630 pixels. Leave "" for none.
   • imageAlt  — a short description of the photo (for accessibility).
   • author    — who wrote it.
   • body      — the article itself, as a list of paragraphs. Each
                 paragraph is one { en, ko } pair. Aim for ~500 words.

   RULES: keep text in "quotes", keep the commas, keep the brackets.
   ================================================================= */

window.SPOTLIGHT_POSTS = [
  /* ---------------------------------------------------------------
     BOARD & TEACHERS OPEN SESSION — 이사회·교사회 공개 질의응답 (Dec 5, 2026)
     Open Q&A both directions: operations, finances, challenges,
     successes. Chairman Howard Jung (정호진 이사장) stayed on afterwards
     to start the teachers on the Dec 12 closing lesson — a closing
     note here; the 종강식 and 재래시장 get their own article.
     "## " at the start of a body item = section heading.
     --------------------------------------------------------------- */
  {
    slug:     "board-teachers-open-session-2026",
    date:     "2026-12-05",
    category: { en: "School News", ko: "학교 소식" },

    title: {
      en: "The Board and the teachers sit down together and ask each other everything",
      ko: "북알라바마한국학교 이사회와 교사회, 한자리에 모여 서로에게 묻다"
    },

    dek: {
      en: "Operations, finances, the challenges the school is carrying and what has gone well — a morning in which the Board of Trustees and the Teachers' Council put their questions to each other with no set agenda, and each described the school as it looks from where they sit.",
      ko: "학교 운영과 재정, 학교가 안고 있는 과제와 그동안 거둔 성과까지… 이사회와 교사회가 정해진 순서 없이 서로에게 묻고 답하며, 각자의 자리에서 보이는 학교를 나눈 하루"
    },

    image:    "assets/spotlight/board-teachers-2026-qa.jpg",
    imageAlt: {
      en: "Two trustees of the North Alabama Korean School at a round table during the open session, one speaking with a hand raised mid-explanation.",
      ko: "공개 질의응답 중 둥근 탁자에 앉은 북알라바마한국학교 이사 두 사람. 한 사람이 손을 들어 보이며 설명하고 있다."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On Saturday, December 5, the Board of Trustees and the Teachers' Council of the North Alabama Korean School met for an open question-and-answer session. Teachers put their questions directly to the trustees, the trustees set out where they see the school heading, and the teachers' account of what it takes to run the school week to week went back to the Board in their own words.",
        ko: "지난 12월 5일 토요일, 북알라바마한국학교 이사회와 교사회가 한자리에 모여 공개 질의응답 시간을 가졌습니다. 교사들이 궁금한 점을 이사진에게 직접 물었고, 이사진은 학교가 나아가려는 방향을 설명했으며, 매주 학교를 꾸려 가는 교사들의 이야기도 그들의 말 그대로 이사회에 전해졌습니다." },

      { en: "The Board is the school's governing body: it approves the annual budget, oversees the school's finances, and keeps the school in good standing. The Teachers' Council runs the academic program in the classroom every Saturday. Both carry the school from where they stand, but the chance to see the other's view of it first-hand does not come often. This session was arranged to close that distance.",
        ko: "이사회는 학교의 최고 의결 기구로서 연간 예산을 승인하고 학교 재정을 감독하며 학교가 바르게 운영되도록 책임집니다. 교사회는 매주 토요일 교실에서 교육과정을 운영합니다. 두 축이 각자의 자리에서 학교를 지탱하고 있지만, 서로가 보는 풍경을 직접 확인할 기회는 많지 않습니다. 이번 자리는 그 사이의 거리를 좁히기 위해 마련되었습니다." },

      { en: "## What each side sees from where it sits",
        ko: "## 각자의 자리에서 보이는 것" },

      { en: "The session was left open rather than run to a set agenda. The questions ranged across the school's operations and its finances, the challenges it is carrying, and what has gone well. Teachers asked about the reasoning behind decisions they had only seen the result of, and trustees explained what had been weighed before each one.",
        ko: "질의응답은 정해진 순서를 두지 않고 열린 형식으로 진행되었습니다. 학교 운영과 재정, 학교가 안고 있는 과제와 그동안 거둔 성과까지 폭넓은 주제가 오갔습니다. 교사들은 결과만 보아 온 결정들의 배경을 물었고, 이사진은 그 결정에 앞서 어떤 점들을 함께 저울질했는지 설명했습니다." },

      { en: "The conversation ran the other way as well. Teachers described what they meet in the classroom week after week — preparing lessons, receiving the students, the difficulties that come with it and the rewards they have found inside it. A school the trustees had largely read in numbers and plans came back to them as classroom hours, and for the teachers the larger picture their own year sits inside came into clearer view.",
        ko: "이야기는 반대 방향으로도 이어졌습니다. 교사들은 매주 교실에서 마주하는 일들 — 수업을 준비하고 학생들을 맞이하는 과정, 그 안에서 겪는 어려움과 확인한 보람 — 을 전했습니다. 숫자와 계획으로 주로 접하던 학교가 이사진에게는 교실의 시간으로 다시 다가왔고, 교사들에게는 자신들의 한 해가 놓인 큰 그림이 한층 또렷해졌습니다." },

      { en: "## Looking in the same direction",
        ko: "## 같은 방향을 보고 있는가" },

      { en: "The value of a session like this is not in the conclusions it reaches. It is in putting the school as the Board sees it and the school as the classroom sees it on the same table, and checking that the two are pointed the same way. That is what the questions and answers of the morning were for.",
        ko: "이런 자리의 가치는 결론을 내리는 데 있지 않습니다. 재정과 운영을 책임지는 쪽이 보는 학교와 교실을 책임지는 쪽이 보는 학교를 같은 탁자 위에 함께 올려놓고, 두 쪽이 같은 방향을 향하고 있는지 확인하는 데 있습니다. 이날 오간 질문과 답은 바로 그 확인을 위한 것이었습니다." },

      { en: "A school is carried by more than one group of people, and they do not always stand close enough to see the same thing. Hearing it from each other directly, rather than second-hand, is what keeps that from happening.",
        ko: "학교는 한 무리의 사람들만으로 굴러가지 않으며, 그들이 늘 같은 것을 볼 만큼 가까이 서 있는 것도 아닙니다. 건너 들은 이야기가 아니라 서로에게 직접 듣는 일이, 그 거리가 벌어지지 않게 하는 방법입니다." },

      { en: "Once the questions were done, Chairman of the Board Howard Jung stayed on to start the teachers on the lesson that closes the term. The 2026 fall-term closing ceremony falls on Saturday, December 12, and the school's traditional market opens the same day.",
        ko: "질의응답을 마친 뒤에는 정호진 이사장이 남아 교사들과 함께 학기를 마무리하는 수업 준비에 들어갔습니다. 2026년 가을학기 종강식은 12월 12일 토요일에 열리며, 재래시장도 같은 날 문을 엽니다." },

      { en: "The North Alabama Korean School will go on making room for the classroom and the Board to hear each other directly.",
        ko: "앞으로도 북알라바마한국학교는 교실과 이사회가 서로의 이야기를 직접 듣는 자리를 이어 가겠습니다." }
    ],

    /* In-article photos. "after" = the body item each photo follows (headings count). */
    gallery: [
      {
        src:   "assets/spotlight/board-teachers-2026.jpg",
        after: 5,
        alt: {
          en: "Trustees and teachers of the North Alabama Korean School seated around round tables for the open session.",
          ko: "공개 질의응답을 위해 둥근 탁자에 둘러앉은 북알라바마한국학교 이사진과 교사들."
        },
        caption: {
          en: "Questions in both directions, with no set agenda.",
          ko: "정해진 순서 없이, 양쪽으로 오간 질문들."
        }
      },
      {
        src:   "assets/spotlight/board-teachers-2026-planning.jpg",
        after: 9,
        alt: {
          en: "Trustees and teachers at round tables facing a screen announcing the end-of-term closing ceremony on December 12.",
          ko: "12월 12일 종강식을 안내하는 화면을 마주하고 둥근 탁자에 앉은 이사진과 교사들."
        },
        caption: {
          en: "The term closes on December 12.",
          ko: "학기는 12월 12일에 마무리됩니다."
        }
      }
    ]
  },

  /* ---------------------------------------------------------------
     TTEOKBOKKI DAY — 떡볶이 특별 수업 (November 7, 2026)
     Led by Vice-Principal Lee Owen (이지숙 교감); all the teachers took
     part. Royal (soy sauce, beef, mushrooms) vs modern (gochujang,
     fish cakes), then cooked and tasted on site. All classes invited.
     "## " at the start of a body item = section heading.
     --------------------------------------------------------------- */
  {
    slug:     "tteokbokki-day-2026",
    date:     "2026-11-07",
    category: { en: "Event Recap", ko: "행사 이야기" },

    title: {
      en: "North Alabama Korean School traces the history of tteokbokki — then makes a pan of it",
      ko: "북알라바마한국학교, 떡볶이의 역사를 배우고 직접 만들어 맛보다"
    },

    dek: {
      en: "From the royal court's soy-sauce tteokbokki with beef and mushrooms to the gochujang and fish cakes everyone eats today — a lesson in where the dish came from, and a pan of it shared by every class.",
      ko: "간장에 소고기와 버섯을 넣던 궁중 떡볶이에서 고추장과 어묵의 오늘날 떡볶이까지… 떡볶이의 유래를 배운 뒤 모든 반이 함께 만들어 맛본 하루"
    },

    image:    "assets/spotlight/tteokbokki-2026.jpg",
    imageAlt: {
      en: "Children of the North Alabama Korean School seated in rows of chairs, watching the tteokbokki lesson.",
      ko: "의자에 줄지어 앉아 떡볶이 수업을 지켜보고 있는 북알라바마한국학교 학생들."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On Saturday, November 7, the North Alabama Korean School devoted a special class to one of the best-loved foods in Korea: tteokbokki. Led by Vice-Principal Lee Owen, students learned where the dish came from and how it came by its flavour — and then ate a bowl of it, cooked on the spot.",
        ko: "지난 11월 7일 토요일, 북알라바마한국학교가 한국에서 가장 사랑받는 음식 가운데 하나인 떡볶이를 주제로 특별 수업을 열었습니다. 이지숙 교감이 이끈 이날 수업에서 학생들은 떡볶이의 유래와 그 맛이 만들어진 과정을 배운 뒤, 바로 그 자리에서 만든 떡볶이를 맛보았습니다." },

      { en: "Tteokbokki is the dish students are most likely to meet in a Korean snack shop or at a street stall, but the story of how it arrived at the taste they know is far less familiar. The class was arranged to look at how Korean food culture has changed, through one dish everybody already recognises.",
        ko: "떡볶이는 한국의 분식집과 길거리 포장마차에서 가장 흔히 만날 수 있는 음식이지만, 지금의 맛이 자리 잡기까지의 과정은 잘 알려져 있지 않습니다. 이번 수업은 누구나 아는 음식 하나를 통해 한국의 음식 문화가 어떻게 변해 왔는지를 살펴보는 자리로 마련되었습니다." },

      { en: "## From the court's soy sauce to the street's gochujang",
        ko: "## 궁중의 간장에서 길거리의 고추장으로" },

      { en: "The lesson set two pictures side by side. On one side was royal tteokbokki — a dish made with soy sauce, beef and mushrooms, and served to the elite. On the other was the tteokbokki of today, with the heat of gochujang and the inexpensive fish cakes anyone can buy. Students compared the two and saw how far a single name had travelled: the ingredients, the colour, and who got to eat it.",
        ko: "수업은 두 장의 그림을 나란히 놓는 것으로 시작되었습니다. 한쪽은 궁중 떡볶이로, 간장에 소고기와 버섯을 넣어 만들어 귀한 사람들의 상에 오르던 음식이었습니다. 다른 한쪽은 오늘날의 떡볶이로, 고추장의 매운맛과 누구나 살 수 있는 값싼 어묵이 들어갑니다. 학생들은 같은 이름을 가진 두 음식의 재료와 색, 그리고 먹는 사람까지 어떻게 달라졌는지를 비교하며 살펴보았습니다." },

      { en: "The red, gochujang-based version spread from Seoul's street stalls in the middle of the twentieth century and settled into the form eaten today. A dish once set on a royal table had become something anyone could buy for pocket change — a change held, as it turns out, in a single bowl.",
        ko: "고추장을 쓴 붉은 떡볶이는 20세기 중반 서울의 길거리에서 퍼져 나가며 지금의 모습을 갖추었습니다. 궁중의 상에 오르던 음식이 누구나 사 먹을 수 있는 간식이 되기까지의 변화가 떡볶이 한 그릇에 담겨 있는 셈입니다." },

      { en: "## Made on the spot, tasted on the spot",
        ko: "## 그 자리에서 만들고, 그 자리에서 맛보다" },

      { en: "Once the lesson ended, the cooking began in the next room. Teachers worked an electric pan, adding rice cakes, fish cakes and spring onions and stirring the gochujang sauce through, while slow cookers along the table kept what had been prepared earlier hot. The smell carried back into the room where the students were sitting.",
        ko: "수업이 끝난 뒤에는 바로 옆 공간에서 조리가 이어졌습니다. 교사들이 전기 팬에 떡과 어묵, 대파를 넣고 고추장 양념을 풀어 떡볶이를 끓였고, 탁자 위의 보온 조리기에는 미리 준비해 둔 음식을 따뜻하게 두었습니다. 끓는 팬에서 올라온 냄새가 학생들이 앉아 있는 자리까지 번졌습니다." },

      { en: "The finished tteokbokki was portioned out and carried to the students. Younger students meeting the heat of gochujang for the first time took a bite at a time and compared notes, and a food they had met in words and pictures became one they had actually tasted.",
        ko: "완성된 떡볶이는 한 그릇씩 나뉘어 학생들에게 전달되었습니다. 고추장의 매운맛을 처음 접하는 저학년 학생들은 한 입씩 맛을 보며 서로 반응을 나누었고, 글과 그림으로만 만나던 음식이 직접 맛본 음식이 되었습니다." },

      { en: "## Open to every class",
        ko: "## 모든 반에게 열린 자리" },

      { en: "The day was not limited to one grade. Every class was invited, and all of the teachers took part in running it. Students and families filled the room together, sharing the same dish and confirming by taste what they had just learned in the lesson.",
        ko: "이날 행사는 특정 학년에 한정하지 않고 모든 반이 참여할 수 있도록 열렸으며, 교사 전원이 진행에 함께했습니다. 학생과 가족들이 한 공간을 가득 채워 같은 음식을 나누었고, 수업에서 배운 내용을 그 자리에서 맛으로 확인했습니다." },

      { en: "Food is often the easiest way for a country's history to reach someone. We hope that learning the change held in a bowl of tteokbokki — and tasting it the same morning — brings the students that much closer to Korean culture.",
        ko: "음식은 한 나라의 역사가 가장 쉽게 전해지는 통로입니다. 떡볶이 한 그릇에 담긴 변화를 배우고 같은 날 직접 맛본 이날의 경험이 학생들에게 한국 문화를 한층 가깝게 느끼게 하는 계기가 되기를 기대합니다." },

      { en: "The North Alabama Korean School will go on creating occasions where students learn Korean language and Korean culture not only inside the classroom, but by seeing, making and tasting it for themselves.",
        ko: "앞으로도 북알라바마한국학교는 학생들이 한국어와 한국 문화를 교실 안에서뿐만 아니라 직접 보고, 만들고, 맛보며 배울 수 있는 자리를 꾸준히 만들어 가겠습니다." }
    ],

    /* In-article photos. "after" = the body item each photo follows (headings count). */
    gallery: [
      {
        src:   "assets/spotlight/tteokbokki-2026-lesson.jpg",
        after: 4,
        alt: {
          en: "A teacher at a lectern beside a projected slide comparing royal tteokbokki with soy sauce, beef and mushrooms to modern tteokbokki with gochujang and fish cakes.",
          ko: "간장과 소고기, 버섯을 쓴 궁중 떡볶이와 고추장과 어묵을 쓴 오늘날의 떡볶이를 비교한 화면 옆에서 수업을 진행하고 있는 교사."
        },
        caption: {
          en: "Two tteokbokki, side by side: the court's and the street's.",
          ko: "나란히 놓인 두 떡볶이 — 궁중의 것과 길거리의 것."
        }
      },
      {
        src:   "assets/spotlight/tteokbokki-2026-cooking.jpg",
        after: 7,
        alt: {
          en: "Two teachers in aprons and gloves cooking tteokbokki in an electric pan, with rice cakes, fish cakes and spring onions in red sauce and a tub of gochujang on the table.",
          ko: "앞치마와 장갑을 끼고 전기 팬에 떡볶이를 조리하고 있는 두 교사. 탁자에는 붉은 양념의 떡과 어묵, 대파와 고추장 통이 놓여 있다."
        },
        caption: {
          en: "Rice cakes, fish cakes, spring onions, gochujang.",
          ko: "떡과 어묵, 대파 그리고 고추장."
        }
      },
      {
        src:   "assets/spotlight/tteokbokki-2026-table.jpg",
        after: 8,
        alt: {
          en: "Teachers working along a folding table lined with slow cookers, containers and stacks of cups, preparing to serve.",
          ko: "보온 조리기와 용기, 쌓아 둔 컵이 늘어선 접이식 탁자 앞에서 음식을 나눌 준비를 하고 있는 교사들."
        },
        caption: {
          en: "The serving table, ready for every class.",
          ko: "모든 반을 맞을 준비를 마친 배식대."
        }
      },
      {
        src:   "assets/spotlight/tteokbokki-2026-classes.jpg",
        after: 10,
        alt: {
          en: "Students and parents filling rows of chairs, with the serving table set up at the back of the room.",
          ko: "의자를 가득 채운 학생과 학부모들, 그리고 공간 뒤쪽에 마련된 배식대."
        },
        caption: {
          en: "Every class in one room.",
          ko: "한 공간에 모인 모든 반."
        }
      }
    ]
  },

  /* ---------------------------------------------------------------
     FALL FIELD DAY 2026 — 가을 운동회 (October 24, 2026)
     Brahan Spring Park, Pavilion #1. Blue Team 2000, White Team 1950.
     Run by the Parents' Association; teachers ran the stations with
     student helpers. Photos by Gabriel Lockwood.
     "## " at the start of a body item = section heading.
     --------------------------------------------------------------- */
  {
    slug:     "fall-field-day-2026",
    date:     "2026-10-24",
    category: { en: "Event Recap", ko: "행사 이야기" },

    title: {
      en: "North Alabama Korean School holds its 2026 fall field day at Brahan Spring Park",
      ko: "북알라바마한국학교, 브레이핸 스프링 공원에서 2026년 가을 운동회 열다"
    },

    dek: {
      en: "Classes split in half and mixed into a Blue Team and a White Team — and after the relays, the three-legged race and a tug of war, Blue took the day 2,000 to 1,950.",
      ko: "반을 반씩 나누어 청팀과 백팀으로… 이어달리기와 2인 3각, 줄다리기까지 겨룬 끝에 청팀이 2000대 1950, 50점 차로 우승했습니다."
    },

    image:    "assets/spotlight/field-day-2026.jpg",
    imageAlt: {
      en: "Students, teachers and parents of the North Alabama Korean School gathered under Pavilion #1 at Brahan Spring Park for a group photo, many making finger hearts.",
      ko: "브레이핸 스프링 공원 1번 파빌리온 앞에 모여 손가락 하트를 만들며 단체 사진을 찍고 있는 북알라바마한국학교 학생과 교사, 학부모."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On Saturday, October 24, the North Alabama Korean School held its 2026 fall field day at Brahan Spring Park in Huntsville. The day began at 10 in the morning, as students, teachers and parents gathered on the grass in front of Pavilion #1.",
        ko: "지난 10월 24일 토요일, 북알라바마한국학교가 헌츠빌 브레이핸 스프링 공원에서 2026년 가을 운동회를 열었습니다. 오전 10시, 1번 파빌리온 앞 잔디밭에 학생과 교사, 학부모가 모이면서 하루가 시작되었습니다." },

      { en: "The fall field day is the annual occasion when Saturday lessons pause and the whole school gathers in one place. Students run together across grades and classes, and spend the day on the same side as classmates they rarely meet in the classroom.",
        ko: "가을 운동회는 토요일마다 이어지던 교실 수업을 잠시 멈추고 학교 전체가 한곳에 모이는 연례 행사입니다. 학생들은 학년과 반을 넘어 함께 뛰고, 평소 교실에서는 만나기 어려운 친구들과 같은 편이 되어 하루를 보냅니다." },

      { en: "## A Blue Team and a White Team, with the classes mixed",
        ko: "## 청팀과 백팀, 반을 섞어 한 팀으로" },

      { en: "Students were divided into a Blue Team and a White Team. Rather than setting class against class, every class was split in half and mixed, so that students of different grades met and competed on the same team. Siblings were kept together, and the score from every event was recorded on a single board set up at the edge of the field.",
        ko: "이날 학생들은 청팀과 백팀으로 나뉘었습니다. 반별로 팀을 가르는 대신 각 반을 반씩 나누어 섞었기 때문에, 서로 다른 학년의 학생들이 한 팀 안에서 만나 함께 경기를 치렀습니다. 형제자매는 같은 팀으로 묶였고, 모든 경기의 점수는 운동장 한쪽에 세워 둔 점수판 하나에 기록되었습니다." },

      { en: "## From passing the ball overhead to the tug of war",
        ko: "## 공 전달하기부터 줄다리기까지" },

      { en: "The morning opened with a welcome and a stretch everyone did together. Students warmed up by passing a ball overhead down the line, and the two teams met for the first time in the relay race.",
        ko: "개회와 다 함께하는 체조로 하루를 연 뒤 본격적인 경기가 시작되었습니다. 학생들은 머리 위로 공 전달하기로 몸을 풀었고, 이어달리기에서 두 팀이 처음으로 맞붙었습니다." },

      { en: "Students then moved through the events in turn. In the three-legged race, two students held on to each other and matched their steps toward the finish line; in the balloon-popping relay, each runner set off, popped a balloon and ran back. A student quick on their own had, running as a pair, to fit their stride to someone else's.",
        ko: "이어서 학생들은 준비된 경기를 차례로 돌며 참여했습니다. 2인 3각에서는 두 학생이 서로를 붙잡고 발을 맞추어 결승선을 향했고, 풍선 터뜨리기 릴레이에서는 달려 나가 풍선을 터뜨리고 돌아오는 구간이 이어졌습니다. 혼자서는 빠른 학생도 둘이 함께 달릴 때에는 상대의 걸음에 자신의 걸음을 맞추어야 했습니다." },

      { en: "The loudest cheering of the day came at the tug of war. After the students had taken their turns, parents picked up the rope as well, and with older students and parents pulling together the shouting from both ends of the line did not let up.",
        ko: "이날 가장 큰 환호가 터져 나온 경기는 줄다리기였습니다. 학생들의 차례가 끝난 뒤에는 학부모들도 줄을 잡았고, 고학년 학생과 학부모가 함께 줄을 당기는 동안 줄 양쪽 끝에서 응원 소리가 끊이지 않았습니다." },

      { en: "## A day the Parents' Association and the teachers built together",
        ko: "## 학부모협회와 교사가 함께 만든 하루" },

      { en: "This year's field day was organised and run by the Parents' Association. Every teacher was there, running the events alongside student helpers, while volunteers in safety vests worked the edge of the field, calling the order of play and looking after the students.",
        ko: "이번 운동회는 학부모협회가 운영을 맡아 준비했습니다. 교사들은 전원 참석해 학생 도우미와 함께 각 경기를 진행했고, 안전 조끼를 입은 자원봉사자들이 경기장 둘레에서 순서를 안내하고 학생들을 챙겼습니다." },

      { en: "## Fifty points between them",
        ko: "## 50점 차로 갈린 승부" },

      { en: "Around noon the final score stood on the board at 2,000 for the Blue Team and 1,950 for the White Team — fifty points between them, and the win to Blue. Medals and a trophy were presented at the awards ceremony, and the day closed with the whole school gathered in front of the pavilion for a group photograph.",
        ko: "정오 무렵 점수판에 적힌 최종 점수는 청팀 2000점, 백팀 1950점이었습니다. 50점 차로 청팀이 우승했습니다. 시상식에서는 학생들에게 메달과 트로피가 전달되었고, 학생과 교사, 학부모가 파빌리온 앞에 모여 단체 사진을 찍는 것으로 하루를 마무리했습니다." },

      { en: "The field day is the longest stretch of the year that the whole school spends together outside the classroom. Students who are not in the same class, and so rarely have occasion to talk, spent this morning tied to one team and running on the same side. We hope the enjoyment they shared on the field carries on naturally into the Saturdays ahead.",
        ko: "운동회는 한 해 가운데 학교 전체가 교실 밖에서 가장 오래 함께 보내는 시간입니다. 같은 반이 아니어서 평소 이야기를 나눌 일이 드물던 학생들이 이날은 한 팀으로 묶여 같은 편에서 뛰었습니다. 이날 운동장에서 나눈 즐거움이 앞으로의 토요일 교실에도 자연스럽게 이어지기를 기대합니다." },

      { en: "The North Alabama Korean School will go on creating occasions where students learn Korean language and Korean culture not only inside the classroom, but running and laughing together.",
        ko: "앞으로도 북알라바마한국학교는 학생들이 한국어와 한국 문화를 교실 안에서뿐만 아니라 함께 뛰고 웃으며 배울 수 있는 자리를 꾸준히 만들어 가겠습니다." },

      { en: "Photographs by Gabriel Lockwood.",
        ko: "사진 · Gabriel Lockwood" }
    ],

    /* In-article photos. "after" = the body item each photo follows (headings count). */
    gallery: [
      {
        src:   "assets/spotlight/field-day-2026-tug-students.jpg",
        after: 8,
        alt: {
          en: "Older students and fathers leaning back in a line, straining on the tug-of-war rope.",
          ko: "줄다리기 줄을 잡고 몸을 뒤로 젖힌 채 힘껏 당기고 있는 고학년 학생들과 아버지들."
        },
        caption: {
          en: "The tug of war — older students and parents on the same rope.",
          ko: "줄다리기 — 고학년 학생과 학부모가 같은 줄을 잡았다."
        }
      },
      {
        src:   "assets/spotlight/field-day-2026-tug-parents.jpg",
        after: 8,
        alt: {
          en: "Two mothers in gloves pulling hard on the tug-of-war rope and laughing, with volunteers watching behind them.",
          ko: "장갑을 끼고 줄다리기 줄을 힘껏 당기며 웃고 있는 두 어머니와 그 뒤에서 지켜보는 자원봉사자들."
        },
        caption: {
          en: "Parents took their turn once the students had finished.",
          ko: "학생들의 차례가 끝난 뒤 줄을 잡은 학부모들."
        }
      },
      {
        src:   "assets/spotlight/field-day-2026-volunteers.jpg",
        after: 10,
        alt: {
          en: "Three volunteers in high-visibility safety vests watching an event from the edge of the field, one filming on a phone.",
          ko: "경기장 가장자리에서 안전 조끼를 입고 경기를 지켜보는 세 명의 자원봉사자. 한 명은 휴대전화로 촬영하고 있다."
        },
        caption: {
          en: "Volunteers in safety vests worked the edge of the field all morning.",
          ko: "오전 내내 경기장 둘레를 지킨 안전 조끼 차림의 자원봉사자들."
        }
      },
      {
        src:   "assets/spotlight/field-day-2026-awards.jpg",
        after: 12,
        alt: {
          en: "Children in school T-shirts wearing medals, one holding a trophy, standing in front of the scoreboard whiteboard.",
          ko: "점수판으로 쓰인 화이트보드 앞에서 메달을 걸고 트로피를 든 채 서 있는 학교 티셔츠 차림의 학생들."
        },
        caption: {
          en: "Medals, a trophy, and the scoreboard behind: 2,000 to 1,950.",
          ko: "메달과 트로피, 그리고 그 뒤의 점수판 — 2000대 1950."
        }
      }
    ]
  },


  /* ---------------------------------------------------------------
     CHUSEOK 2026 — '추석 귀성길' (September 26, 2026)
     Five rest stops, Seoul to Busan, one stamp each.
     1관 서울 비석치기 (고현이) · 2관 천안 제기차기 (이지나)
     3관 대전 투호·사방치기 (최현주, 조아람) · 4관 대구 공기놀이·팥빙수 (이지숙, 유선하)
     5관 부산 강강술래 (조승연, 이선옥)
     "## " at the start of a body item = section heading.
     --------------------------------------------------------------- */
  {
    slug:     "chuseok-celebration-2026",
    date:     "2026-09-26",
    category: { en: "Event Recap", ko: "행사 이야기" },

    title: {
      en: "North Alabama Korean School travels from Seoul to Busan on the Chuseok road home",
      ko: "북알라바마한국학교, ‘추석 귀성길’ 따라 서울에서 부산까지 명절 문화를 체험하다"
    },

    dek: {
      en: "From biseokchigi to jegichagi, tuho and sabangchigi, gonggi and ganggangsullae — a Chuseok journey completed one stamp at a time across five rest stops.",
      ko: "비석치기부터 제기차기, 투호와 사방치기, 공기놀이, 강강술래까지… 다섯 개의 휴게소에서 도장을 모으며 완성한 특별한 추석 여행"
    },

    image:    "assets/spotlight/chuseok-2026.jpg",
    imageAlt: {
      en: "Students of the North Alabama Korean School in hanbok, holding hands in a circle for ganggangsullae at the Busan rest stop.",
      ko: "부산 휴게소에서 한복을 입고 손을 맞잡아 둥글게 원을 만들어 강강술래를 하고 있는 북알라바마한국학교 학생들."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On September 26, the North Alabama Korean School held a Chuseok celebration for the whole school. Built around the theme of the 'Chuseok road home,' the event had students set out from Seoul and travel in turn through Cheonan, Daejeon and Daegu to Busan, visiting five 'Chuseok rest stops' along the way.",
        ko: "지난 9월 26일, 북알라바마한국학교에서는 전교생이 함께하는 추석 행사가 열렸습니다. 이번 행사는 ‘추석 귀성길’을 주제로, 학생들이 서울에서 출발해 천안과 대전, 대구를 거쳐 부산까지 이어지는 다섯 개의 ‘추석 휴게소’를 차례로 방문하는 방식으로 진행되었습니다." },

      { en: "Each student carried a 'homecoming ticket' from one rest stop to the next. Every rest stop had prepared an activity drawn from Korean culture, history, tradition or food, and each time a student finished one, a stamp was added to the ticket. Collecting all five stamps completed the journey from Seoul to Busan.",
        ko: "학생들은 각자 ‘귀성길 차표’를 들고 휴게소를 하나씩 찾아갔습니다. 휴게소마다 한국의 문화와 역사, 전통과 음식을 주제로 한 활동이 준비되어 있었고, 활동을 마칠 때마다 차표에 도장을 하나씩 받았습니다. 다섯 개의 도장을 모두 모으면 서울에서 부산까지 이어지는 특별한 추석 여행이 완성되었습니다." },

      { en: "The event was arranged so that students could step away from the ordinary classroom lesson for a day and take in the culture of a Korean holiday naturally, by seeing, making and experiencing it for themselves. The students set out on the road home dressed in hanbok.",
        ko: "이번 행사는 평소의 교실 수업에서 잠시 벗어나 학생들이 직접 보고, 만들고, 체험하면서 한국의 명절 문화를 자연스럽게 배울 수 있도록 마련되었습니다. 이날 학생들은 한복을 곱게 차려입고 귀성길에 올랐습니다." },

      { en: "## First rest stop, Seoul — biseokchigi",
        ko: "## 첫 번째 휴게소, 서울 — 비석치기" },

      { en: "Seoul, the starting point of the journey, was led by Ko Hyun-i. Students set a small stone upright and threw their own stone to knock it down — biseokchigi, a game that asks you to judge both your strength and the distance, and one Koreans have long gathered in the yard to play at holiday time.",
        ko: "귀성길의 출발점인 서울 휴게소는 고현이 교사가 맡았습니다. 학생들은 작은 돌을 세워 놓고 자신의 돌을 던져 맞혀 쓰러뜨리는 비석치기에 도전했습니다. 손의 힘과 거리를 함께 가늠해야 하는 놀이로, 명절이면 마당에 모여 즐기던 한국의 전통 놀이입니다." },

      { en: "## Second rest stop, Cheonan — jegichagi",
        ko: "## 두 번째 휴게소, 천안 — 제기차기" },

      { en: "At the Cheonan rest stop, Lee Ji-na led jegichagi, the Korean shuttlecock game. Students took on the mission of kicking the jegi three times, and younger students, for whom kicking is difficult, took part by tossing the jegi up with a hand and catching it instead. It was a thoughtful arrangement that let every student, whatever their grade, carry the game through to the end at their own level.",
        ko: "천안 휴게소에서는 이지나 교사의 지도로 제기차기가 진행되었습니다. 학생들은 제기를 세 번 차는 미션에 도전했고, 발로 차기가 어려운 저학년 학생들은 제기를 손으로 위로 던졌다가 받는 방식으로 참여했습니다. 학년과 상관없이 모든 학생이 자기 수준에서 놀이를 끝까지 해낼 수 있도록 한 배려였습니다." },

      { en: "## Third rest stop, Daejeon — tuho and sabangchigi",
        ko: "## 세 번째 휴게소, 대전 — 투호와 사방치기" },

      { en: "The Daejeon rest stop, led by Choi Hyun-ju and Cho A-ram, prepared two games. In tuho, students threw sticks from a set distance to land them inside a cylinder; in sabangchigi, they hopped on one foot across squares marked on the floor, moving a stone as they went. In both, waiting one's turn and cheering for the others was part of the game, and students fell into playing together naturally.",
        ko: "대전 휴게소는 최현주 교사와 조아람 교사가 맡아 두 가지 놀이를 준비했습니다. 투호에서는 일정한 거리에서 막대를 던져 통 안에 넣는 미션에 도전했고, 사방치기에서는 바닥에 그려진 칸을 한 발로 뛰어 건너며 돌을 옮겼습니다. 두 놀이 모두 차례를 기다리고 서로 응원하는 과정이 놀이의 일부여서, 학생들이 자연스럽게 어울릴 수 있는 활동이었습니다." },

      { en: "## Fourth rest stop, Daegu — gonggi and patbingsu",
        ko: "## 네 번째 휴게소, 대구 — 공기놀이와 팥빙수" },

      { en: "The Daegu rest stop was led by Vice-Principal Lee Owen and Yu Seon-ha. Students took on gonggi, the Korean jacks game, working up a step at a time from catching one stone to catching two. True to its name, 'the cool rest stop' also served every student a bowl of freshly shaved patbingsu, with red bean, rice cake, pineapple and strawberry set out so each could choose the toppings they wanted.",
        ko: "대구 휴게소는 이지숙 교감과 유선하 교사가 맡았습니다. 학생들은 공기 한 개 잡기에서 두 개 잡기로 단계를 올려 가며 공기놀이에 도전했습니다. 「시원한 휴게소」라는 이름에 맞게 이곳에서는 직접 갈아 만든 팥빙수도 한 그릇씩 제공되었으며, 팥과 떡, 파인애플과 딸기 가운데 원하는 재료를 골라 올려 먹을 수 있도록 준비되었습니다." },

      { en: "## Fifth rest stop, Busan — ganggangsullae",
        ko: "## 다섯 번째 휴게소, 부산 — 강강술래" },

      { en: "At Busan, the end of the road, Cho Seung-yeon and Lee Sun-ok led ganggangsullae. Students joined hands in a circle and moved slowly to the song, calling out \"ganggangsullae, ganggangsullae.\" Ganggangsullae is a song and a dance performed hand in hand under the full moon of Chuseok, and it was inscribed on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity in 2009.",
        ko: "귀성길의 종착지인 부산 휴게소에서는 조승연 교사와 이선옥 교사의 지도로 강강술래가 펼쳐졌습니다. 학생들은 손을 맞잡고 둥글게 원을 만들어 “강강술래, 강강술래” 노랫소리에 맞춰 천천히 돌았습니다. 강강술래는 추석 보름달 아래에서 여럿이 손을 잡고 함께 부르고 추던 노래이자 춤으로, 2009년 유네스코 인류무형문화유산에 등재되었습니다." },

      { en: "## Prepared together, shared together",
        ko: "## 함께 준비하고, 함께 나눈 하루" },

      { en: "Students who had gathered all five stamps completed the road home from Seoul to Busan and held up their tickets to show it. A holiday they had met in the classroom through words and pictures became, for one day, something they travelled through themselves.",
        ko: "다섯 개의 도장을 모두 모은 학생들은 서울에서 부산까지 이어진 귀성길을 완성하고 차표를 손에 들어 보였습니다. 교실에서 글과 그림으로 배우던 명절이 이날은 학생들이 직접 걸어서 지나온 하루가 되었습니다." },

      { en: "The school extends its deep thanks to the Parents' Association, whose help made this an occasion as full and as grateful as the meaning Chuseok itself carries. Particular thanks go to Jonny and Justine of the adult Korean class, who lent the shaved-ice machine and spent three hours making bingsu for every student in the school.",
        ko: "이번 행사가 추석이 주는 의미처럼 풍성하고 감사가 넘치는 자리가 될 수 있도록 도와주신 학부모협회에 깊이 감사드립니다. 특히 팥빙수 기계를 대여해 주고 세 시간 동안 전교생을 위해 직접 빙수를 만들어 준 성인 한국어반의 Jonny 학생과 Justine 학생에게 감사의 마음을 전합니다." },

      { en: "Teachers, parents and adult-class students prepared the day together, and it gave the students a Korean holiday they will remember for a long time.",
        ko: "교사와 학부모, 그리고 성인반 학생들이 함께 준비한 이날 행사는 학생들에게 오래 기억에 남을 한국의 명절을 선물했습니다." },

      { en: "We hope the enjoyment the students felt that day, and the generous spirit of the holiday, carry on naturally into the lessons and the classrooms ahead.",
        ko: "이날 학생들이 느낀 즐거움과 명절의 넉넉한 마음이 앞으로의 수업과 교실에도 자연스럽게 이어지기를 기대합니다." },

      { en: "The North Alabama Korean School will go on creating occasions where students can learn Korean language and Korean culture not only inside the classroom, but by seeing, making and enjoying it for themselves.",
        ko: "앞으로도 북알라바마한국학교는 학생들이 한국어와 한국 문화를 교실 안에서뿐만 아니라 직접 보고, 만들고, 즐기며 배울 수 있는 자리를 꾸준히 만들어 가겠습니다." }
    ],

    /* In-article photos. "after" = the body item each photo follows (headings count). */
    gallery: [
      {
        src:   "assets/spotlight/chuseok-2026-jegi.jpg",
        after: 7,
        alt: {
          en: "A student in hanbok kicking a jegi into the air at the Cheonan rest stop.",
          ko: "천안 휴게소에서 한복을 입고 제기를 차고 있는 학생."
        },
        caption: {
          en: "Cheonan rest stop — three kicks of the jegi.",
          ko: "천안 휴게소 — 제기 세 번 차기에 도전하는 학생."
        }
      },
      {
        src:   "assets/spotlight/chuseok-2026-tuho.jpg",
        after: 9,
        alt: {
          en: "A teacher in hanbok handing throwing sticks to a student at the Daejeon rest stop, with the sabangchigi squares marked on the floor.",
          ko: "바닥에 사방치기 칸이 그려진 대전 휴게소에서 한복을 입은 교사가 학생에게 투호 막대를 건네고 있다."
        },
        caption: {
          en: "Daejeon rest stop — tuho sticks, and the sabangchigi squares behind.",
          ko: "대전 휴게소 — 투호 막대와 그 뒤로 이어지는 사방치기 칸."
        }
      },
      {
        src:   "assets/spotlight/chuseok-2026-gonggi.jpg",
        after: 11,
        alt: {
          en: "Students in hanbok kneeling around a striped mat playing gonggi at the Daegu rest stop.",
          ko: "대구 휴게소에서 색동 돗자리에 둘러앉아 공기놀이를 하고 있는 한복 차림의 학생들."
        },
        caption: {
          en: "Daegu rest stop — one stone, then two.",
          ko: "대구 휴게소 — 공기 한 개에서 두 개로."
        }
      },
      {
        src:   "assets/spotlight/chuseok-2026-bingsu.jpg",
        after: 11,
        alt: {
          en: "Two volunteers working shaved-ice machines beside bins of red bean, rice cake, pineapple and strawberry toppings.",
          ko: "팥과 떡, 파인애플과 딸기 재료가 놓인 탁자 앞에서 빙수 기계를 돌리고 있는 두 명의 봉사자."
        },
        caption: {
          en: "Three hours of shaved ice for the whole school.",
          ko: "세 시간 동안 전교생을 위해 이어진 팥빙수 만들기."
        }
      },
      {
        src:   "assets/spotlight/chuseok-2026-tickets.jpg",
        after: 15,
        alt: {
          en: "Students in hanbok holding up their completed homecoming tickets.",
          ko: "완성한 귀성길 차표를 들어 보이고 있는 한복 차림의 학생들."
        },
        caption: {
          en: "Five stamps, Seoul to Busan.",
          ko: "도장 다섯 개, 서울에서 부산까지."
        }
      },
      {
        src:   "assets/spotlight/chuseok-2026-volunteers.jpg",
        after: 16,
        alt: {
          en: "Volunteers and adult-class students in North Alabama Korean School shirts making finger hearts.",
          ko: "북알라바마 한국학교 티셔츠를 입고 손가락 하트를 만들어 보이는 봉사자와 성인반 학생들."
        },
        caption: {
          en: "The volunteers and adult-class students who ran the day's stations.",
          ko: "이날 휴게소를 함께 운영한 봉사자와 성인반 학생들."
        }
      }
    ]
  },

  /* ---------------------------------------------------------------
     FALL 2026 TEACHER DEMONSTRATION DAY (시연회) — September 12, 2026
     Korean body is 문동미 학교장's reviewed text, published verbatim.
     English mirrors it. "## " at the start of a body item = section heading.
     --------------------------------------------------------------- */
  {
    slug:     "teacher-demonstration-day-fall-2026",
    date:     "2026-09-12",
    category: { en: "School News", ko: "학교 소식" },

    title: {
      en: "North Alabama Korean School shares its learning at a teacher demonstration day",
      ko: "북알라바마한국학교, 교사 시연회 통해 배움과 수업의 경험을 나누다"
    },

    dek: {
      en: "From using AI to NKT, hands-on lessons and adult Korean education — a meaningful time of carrying what was learned through to the classroom.",
      ko: "AI 활용부터 NKT, 체험형 수업, 성인 한국어교육까지… 배운 것을 교실로 이어가는 뜻깊은 시간"
    },

    image:    "assets/spotlight/teacher-demo-day-fall-2026.jpg",
    imageAlt: {
      en: "Vice-Principal Lee Owen of the North Alabama Korean School presenting \"Korean Lessons Extended with AI and Multimedia\" at the fall teacher demonstration day.",
      ko: "가을학기 교사 시연회에서 「AI와 멀티미디어로 확장하는 한국어 수업」을 발표하고 있는 북알라바마한국학교 이지숙 교감."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On September 12, after Saturday classes of the fall term had finished, the teachers of the North Alabama Korean School gathered together at the school for a teacher demonstration day.",
        ko: "지난 9월 12일, 북알라바마한국학교에서는 가을학기 토요일 수업을 마친 뒤 교사들이 한자리에 모여 교사 시연회를 열었습니다." },

      { en: "Five teachers in all took the floor as presenters: teachers who attended the 44th National Association for Korean Schools (NAKS) conference and the Southeastern Chapter teachers' workshop this past summer, together with teachers currently teaching students in our classrooms.",
        ko: "이번 시연회에는 지난여름 제44회 재미한국학교협의회(NAKS) 학술대회와 동남부지역협의회 교사연수회에 참가한 교사들을 비롯해 현재 학교 현장에서 학생들을 가르치고 있는 교사 등 총 다섯 명이 발표자로 나섰습니다." },

      { en: "The event was arranged so that the new teaching methods and educational materials learned at the conference and the teachers' workshop could be shared with the whole faculty, and so that the teachers could think together about how to put them to use in an actual classroom. Rather than stopping at relaying the content of the training, each teacher added their own teaching experience and ideas, making it a practical teacher-training occasion for sharing concrete methods and materials that can be applied in the classroom straight away.",
        ko: "이번 행사는 학술대회와 교사연수회를 통해 배운 새로운 교수법과 교육 자료를 학교 전체 교사들과 공유하고, 이를 실제 교실에서 어떻게 활용할 수 있을지 함께 고민하기 위해 마련되었습니다. 단순히 연수 내용을 전달하는 데 그치지 않고, 각 교사가 자신의 수업 경험과 아이디어를 더해 곧바로 교실에 적용할 수 있는 구체적인 방법과 자료를 나누는 실질적인 교사 연수의 장이 되었습니다." },

      { en: "## Korean lessons that use AI as a 'bridge to experience'",
        ko: "## AI를 ‘경험의 가교’로 활용하는 한국어 수업" },

      { en: "The first presentation was given by Vice-Principal Lee Owen on the theme \"Korean Lessons Extended with AI and Multimedia: Beyond the Classroom, Into Experience.\" It reworked, for the educational setting of the North Alabama Korean School, the lecture given by Assistant Professor Han Hye-min of the Department of Korean Language Education as a Foreign Language at the KFL Graduate School of Hankuk University of Foreign Studies at the 44th NAKS conference.",
        ko: "첫 발표는 이지숙 교감이 「AI와 멀티미디어로 확장하는 한국어 수업: 교실을 넘어 경험으로」를 주제로 진행했습니다. 이번 발표는 제44회 NAKS 학술대회에서 한국외국어대학교 KFL대학원 외국어로서의 한국어교육학과 한혜민 조교수의 강의를 바탕으로 북알라바마한국학교의 교육 환경에 맞게 재구성한 내용입니다." },

      { en: "Vice-Principal Lee opened her presentation with the practical conditions a weekend Korean school faces: a class that meets only once a week; wide differences in students' levels within a single classroom; the limited opportunity to use Korean among students who speak mainly English at home; and the difficulty of teaching language, culture and history together within a limited span of time.",
        ko: "이 교감은 주말 한국학교가 마주하고 있는 현실적인 교육 여건에서 발표를 시작했습니다. 일주일에 한 번 뿐인 수업, 한 교실 안에서도 큰 학생들의 수준 차이, 가정에서 주로 영어를 사용하는 학생들의 부족한 한국어 사용 기회, 그리고 제한된 시간 안에 언어와 문화, 역사를 함께 가르쳐야 하는 어려움입니다." },

      { en: "Within those conditions she explained the role of AI as a 'bridge,' and introduced ways of connecting a Korean lesson that happens once a week to everyday life outside the classroom. Working from real examples, she covered everything from the process of designing a sixteen-week lesson plan to making online word games herself and sharing them through the parents' group chat, so that students can practise repeatedly at home with a parent or a sibling.",
        ko: "이러한 환경에서 AI의 역할을 ‘가교’로 설명하며, 일주일에 한 번 이루어지는 한국어 수업을 교실 밖의 일상으로 연결하는 방법을 소개했습니다. 16주 학습계획안을 설계하는 과정부터 학생들이 가정에서도 부모님이나 형제자매와 반복해서 연습할 수 있도록 온라인 단어 게임을 직접 제작하고 학부모 단체 대화방을 통해 공유하는 방법까지 실제 사례를 중심으로 설명했습니다." },

      { en: "She gave the presentation added meaning by shaping it so that the teachers who joined the school this term could take practical help from it in planning and running the flow of a whole term's lessons.",
        ko: "특히 이번 학기에 새롭게 합류한 교사들이 한 학기 전체의 수업 흐름을 계획하고 운영하는 데 실질적인 도움을 받을 수 있도록 발표를 구성해 의미를 더했습니다." },

      { en: "## NKT lessons that look past the test to the student's growth",
        ko: "## 시험 준비를 넘어 학생의 성장을 돕는 NKT 수업" },

      { en: "In the second presentation, Cho Seung-yeon introduced the running and the teaching direction of the NKT class, newly opened this term.",
        ko: "두 번째 발표는 조승연 교사가 이번 학기에 새롭게 개설된 NKT반의 수업 운영과 지도 방향을 소개했습니다." },

      { en: "The NKT is an examination that assesses the ability to use Korean in real life, centred on the four areas of listening, speaking, reading and writing. Rather than focusing only on the score or the result itself, Cho explained, she leads the class so that each student's Korean ability can grow in a balanced way through the process of preparing.",
        ko: "NKT는 듣기·말하기·읽기·쓰기 네 영역을 중심으로 실생활에서의 한국어 사용 능력을 평가하는 시험입니다. 조 교사는 시험 점수나 결과 자체에만 초점을 맞추기보다, 준비 과정을 통해 학생 한 명 한 명의 한국어 능력이 균형 있게 성장할 수 있도록 수업을 이끌어 가고 있다고 설명했습니다." },

      { en: "She also shared concrete materials and teaching methods with her fellow teachers, setting out what can be prepared and taught now in the beginner and intermediate classes to help students as they go on to prepare for the NKT. Through this, the teachers also explored a direction in which not only the NKT class but Korean-language education across the whole school can connect naturally.",
        ko: "또한 현재 초급반과 중급반에서 어떤 부분을 미리 준비하고 지도하면 학생들이 앞으로 NKT를 준비하는 데 도움이 될 수 있는지 구체적인 자료와 지도 방법을 동료 교사들과 공유했습니다. 이를 통해 NKT반뿐만 아니라 학교 전체의 한국어교육이 자연스럽게 연결될 수 있는 방향도 함께 모색했습니다." },

      { en: "## Hands-on lessons, learned with the body and remembered through the senses",
        ko: "## 몸으로 배우고 오감으로 기억하는 체험형 수업" },

      { en: "The third presentation was given by Lee Sun-ok, who shared her experience of the hands-on lessons she has run in her own classroom.",
        ko: "세 번째 발표는 이선옥 교사가 맡아 실제 교실에서 진행해 온 체험 중심 수업의 경험을 나누었습니다." },

      { en: "Lee drew attention to the tiredness students attending a weekend school feel from their weekday school life and their many activities, and to their growing academic load. Rather than adding one more piece of 'study' for such students, she explained, what matters is letting them experience Korean and Korean culture more enjoyably through hands-on activity centred on the five senses — seeing, hearing, touching and moving for themselves.",
        ko: "이 교사는 주말학교에 다니는 학생들이 평일 학교생활과 각종 활동으로 인해 느끼는 피로감과 늘어나는 학업 부담에 주목했습니다. 이러한 학생들에게 또 하나의 ‘공부’를 더하기보다는 직접 보고, 듣고, 만지고, 움직이며 배우는 오감 중심의 체험 활동을 통해 한국어와 한국문화를 보다 즐겁게 경험하도록 하는 것이 중요하다고 설명했습니다." },

      { en: "Introducing a range of cases she has experienced directly in the classroom, she shared with her fellow teachers how hands-on activity can be an effective way of raising students' participation and interest and of making what they learn at Korean school stay with them.",
        ko: "교실에서 직접 경험한 다양한 사례를 소개하며, 체험형 활동이 학생들의 참여와 흥미를 높이고 한국학교에서의 배움을 오래 기억하게 하는 효과적인 방법이 될 수 있음을 동료 교사들과 나누었습니다." },

      { en: "## A workshop on building class materials with AI",
        ko: "## AI로 직접 수업 자료를 만들어 보는 실습" },

      { en: "In the fourth presentation, Ko Hyun-i led the teachers through a hands-on workshop on making class materials with AI, based on what she learned at the 44th NAKS conference, held under the theme 'Korean Schools Growing Together in the Age of AI.'",
        ko: "네 번째 발표에서는 고현이 교사가 ‘AI 시대, 함께 성장하는 한국학교’를 주제로 열린 제44회 NAKS 학술대회에서 배운 내용을 바탕으로, AI를 활용해 수업 자료를 직접 제작하는 방법을 교사들과 함께 실습했습니다." },

      { en: "The content of her presentation was reworked for the actual teaching setting of the North Alabama Korean School, on the basis of the lecture given by Professor Im Cheol-il of Seoul National University, the keynote speaker at this conference.",
        ko: "발표 내용은 이번 학술대회 기조강연자인 서울대학교 임철일 교수의 강의 내용을 토대로 북알라바마한국학교의 실제 수업 환경에 맞게 재구성했습니다." },

      { en: "The teachers experienced for themselves the process of developing lesson ideas and making materials with AI, and looked at the possibilities of a new educational tool. At the same time, it was emphasized that in the course of teaching Korean history, Korean culture and Hangeul, AI can produce incorrect spelling or inaccurate information and images.",
        ko: "교사들은 AI를 활용해 수업 아이디어를 발전시키고 자료를 만드는 과정을 직접 경험하며 새로운 교육 도구의 가능성을 살펴보았습니다. 동시에 한국의 역사와 문화, 한글을 가르치는 과정에서 AI가 잘못된 맞춤법이나 부정확한 정보와 이미지를 만들어 낼 가능성이 있다는 점도 함께 강조했습니다." },

      { en: "However convenient and useful a tool AI may be, therefore, the final check and judgement must be made by the teacher, and class materials should be used on the basis of the teacher's responsible review — a point the teachers reflected on together.",
        ko: "따라서 AI가 아무리 편리하고 유용한 도구라 하더라도 최종적인 확인과 판단은 반드시 교사가 해야 하며, 교사의 책임 있는 검토를 바탕으로 수업 자료를 활용해야 한다는 점을 함께 되새겼습니다." },

      { en: "## Adult Korean education: where it stands and where it is going",
        ko: "## 성인 한국어교육의 현실과 방향" },

      { en: "The final presentation was given by Principal Demi Pysh, who introduced the actual process of preparing the adult Korean class.",
        ko: "마지막 발표는 문동미 학교장이 맡아 성인 한국어반의 실제 수업 준비 과정을 소개했습니다." },

      { en: "Principal Pysh set out the practical challenges the adult class faces — the varied learning purposes and levels of Korean among adult learners, and the limited time available for study — and showed, through her actual preparation process, how she selects and puts together class materials suited to them. She also shared with the teachers the difficulties adult Korean education currently carries, along with the direction the school should be considering and developing going forward.",
        ko: "문 학교장은 성인 학습자들이 가진 다양한 학습 목적과 한국어 수준, 제한된 학습 시간 등 성인반이 마주하고 있는 현실적인 과제를 짚고, 이에 맞는 수업 자료를 어떻게 선정하고 구성하는지 실제 준비 과정을 통해 보여 주었습니다. 또한 현재 성인 한국어교육이 안고 있는 어려움과 함께 앞으로 학교가 고민하고 발전시켜 나가야 할 방향을 교사들과 공유했습니다." },

      { en: "Closing the demonstration day, Principal Demi Pysh emphasized once again the meaning of 'Korean Schools Growing Together in the Age of AI,' the theme of the 44th NAKS conference, in which some 560 teachers from across the country took part.",
        ko: "문동미 학교장은 이번 교사 시연회를 마무리하며, 전미에서 약 560명의 교사들이 참여한 제44회 NAKS 학술대회의 주제인 ‘AI 시대, 함께 성장하는 한국학교’의 의미를 다시 한번 강조했습니다." },

      { en: "\"AI does not take the place of the teacher; it is an aid to Korean-language education that can make a lesson for our students richer. What matters is that the teacher holds the initiative and uses it responsibly in the classroom. When a new tool and a teacher's experience come together, we expect to be able to raise both the quantity and the quality of Korean-language education at the same time.\"",
        ko: "“AI는 교사를 대신하는 것이 아니라 학생들을 위한 수업을 더욱 풍성하게 만들어 줄 수 있는 한국어교육의 조력자입니다. 중요한 것은 교사가 주도권을 가지고 이를 교실 현장에 책임 있게 활용하는 것입니다. 새로운 도구와 교사의 경험이 함께할 때 한국어교육의 양과 질을 동시에 높여 갈 수 있을 것으로 기대합니다.”" },

      { en: "## Learn, share, and back to the classroom",
        ko: "## 배우고, 나누고, 다시 교실로" },

      { en: "The teaching methods and educational materials introduced that day did not end as the presenters' own experience. All of the presentation materials were shared with the whole faculty, so that they can be used and developed further in this fall term's lessons right away.",
        ko: "이날 소개된 교수법과 교육 자료는 발표자 개인의 경험으로 끝나지 않았습니다. 모든 발표 자료를 학교 전체 교사들과 공유해 이번 가을학기 수업에서 바로 활용하고 발전시켜 나갈 수 있도록 했습니다." },

      { en: "Coming after a full Saturday of teaching, the demonstration day was more than a time for learning new teaching methods. It was a precious time for teachers walking the same path to look into one another's classrooms and share their own experiences, questions and ideas.",
        ko: "토요일 수업을 모두 마친 뒤 이어진 교사 시연회는 새로운 교수법을 배우는 시간을 넘어, 같은 길을 걷는 교사들이 서로의 교실을 들여다보고 각자의 경험과 고민, 아이디어를 함께 나누는 소중한 시간이었습니다." },

      { en: "The fall term is already under way. We hope the new teaching methods and materials shared at this demonstration day will settle naturally into each classroom this term, becoming the ground in which students learn Korean and Korean culture with greater joy and grow with confidence.",
        ko: "가을학기는 이미 시작되었습니다. 이번 시연회에서 나눈 새로운 교수법과 자료들이 올 한 학기 각 교실에 자연스럽게 스며들어 학생들이 한국어와 한국문화를 더욱 즐겁게 배우고, 자신감을 가지고 성장하는 밑거름이 되기를 기대합니다." },

      { en: "The North Alabama Korean School will go on building a school where teachers learn first, share with one another, and carry that learning back into the students' classrooms.",
        ko: "앞으로도 북알라바마한국학교는 교사가 먼저 배우고, 함께 나누며, 그 배움이 다시 학생들의 교실로 이어지는 학교를 만들어 가겠습니다." }
    ],

    /* In-article photos. "after" = the body item each photo follows. */
    gallery: [
      {
        src:   "assets/spotlight/teacher-demo-day-fall-2026-teachers.jpg",
        after: 3,
        alt: {
          en: "Teachers of the North Alabama Korean School seated at tables, watching a presentation at the fall teacher demonstration day.",
          ko: "가을학기 교사 시연회에서 발표를 지켜보고 있는 북알라바마한국학교 교사들."
        },
        caption: {
          en: "The demonstration day, held straight after a full Saturday of classes.",
          ko: "토요일 수업을 모두 마친 뒤 이어진 교사 시연회."
        }
      }
    ]
  },

  /* ---------------------------------------------------------------
     KOREAN LAB — FREE VOCABULARY TOOL (August 18, 2026)
     --------------------------------------------------------------- */
  {
    slug:     "korean-lab",
    date:     "2026-08-18",
    category: { en: "Announcement", ko: "새 소식" },

    title: {
      en: "Korean Lab — A Free Vocabulary Tool Our School Built, Taught in Pictures and Voices",
      ko: "한국어 실험실 — 그림과 목소리로 배우는 우리 학교의 무료 단어 학습 도구"
    },

    dek: {
      en: "Korean Lab, where Korean words are learned through pictures and native-speaker voices, is now open on our school's website. It starts with 295 words. Save it to a phone and your child can study anywhere, on their own.",
      ko: "그림과 원어민의 목소리로 한국어 단어를 익히는 「한국어 실험실」이 우리 학교 홈페이지에서 문을 열었습니다. 지금은 295개 단어로 시작합니다. 휴대폰에 저장해 두면 아이가 언제 어디서나 스스로 공부할 수 있습니다."
    },

    image:    "assets/spotlight/korean-lab.jpg",
    imageAlt: {
      en: "A mother, a child, and a grandmother sitting together with Korean picture cards on a low table.",
      ko: "낮은 상 위에 놓인 한국어 그림 카드를 두고 어머니와 아이, 할머니가 함께 앉아 있는 모습."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    gallery: [
      {
        src:   "assets/spotlight/korean-lab-install.jpg",
        after: 7,
        alt: {
          en: "Two phone screens: on the left the Share menu with Add to Home Screen highlighted, on the right the Korean Lab icon sitting on the home screen.",
          ko: "휴대폰 화면 두 장. 왼쪽은 공유 메뉴에서 「홈 화면에 추가」가 선택된 모습, 오른쪽은 홈 화면에 한국어 실험실 아이콘이 생긴 모습."
        },
        caption: {
          en: "1. In Safari or Chrome, tap the Share button and choose Add to Home Screen.  2. The icon appears on the home screen, and opens like any app.",
          ko: "① 사파리나 크롬에서 공유 버튼을 누른 뒤 「홈 화면에 추가」를 선택합니다.  ② 홈 화면에 아이콘이 생기고, 다른 앱처럼 열립니다."
        }
      }
    ],

    body: [
      { en: "North Alabama Korean School is releasing Korean Lab, a free online vocabulary tool, on the school website for our students and their families. It begins with 295 picture cards and will grow to 1,500. No separate app needs to be downloaded and there is no cost; it can be used directly on a phone, tablet, or computer.",
        ko: "북알라바마한국학교가 학생과 학부모님을 위해 무료 온라인 단어 학습 도구 ‘한국어 실험실’을 학교 홈페이지에 공개합니다. 현재는 295장의 그림 카드로 시작해 앞으로 1,500장까지 늘려 갈 계획입니다. 별도의 앱을 내려받거나 비용을 낼 필요 없이 휴대폰, 태블릿, 컴퓨터에서 바로 사용할 수 있습니다." },

      { en: "Korean Lab does not begin with grammar explanations or translation drills. The screen shows one picture and one word, and a native speaker says it aloud. Four native speakers share the recording of every word, so that a different voice answers each time the picture is tapped, and students learn the sound itself rather than one person's version of it. Words that name an action move in a short video, showing the meaning directly.",
        ko: "한국어 실험실은 문법 설명이나 번역 연습으로 시작하지 않습니다. 화면에는 그림 한 장과 단어 하나만 나오고, 원어민이 그 단어를 발음해 줍니다. 그림을 누를 때마다 서로 다른 목소리가 나오도록 네 명의 원어민이 모든 단어를 나누어 녹음했기 때문에, 학생들은 한 사람의 발음이 아니라 소리 자체를 익히게 됩니다. 동작을 나타내는 단어는 짧은 영상으로 움직여 그 뜻을 그대로 보여 줍니다." },

      { en: "This online tool organizes the 1,500 words Koreans use often in real conversation by how frequently they are used. Learning only the 295 words open today lets a student encounter about 37% of the words used in everyday conversation. That is, it is built so that the words heard and used often in daily life come first, ahead of difficult or rarely used ones.",
        ko: "이 온라인 학습 도구는 한국 사람들이 실제 대화에서 자주 사용하는 단어 1,500개를 사용 빈도순으로 정리했습니다. 현재 공개된 295개의 단어만 익혀도 일상 대화에서 사용하는 단어의 약 37%를 접할 수 있습니다. 즉, 어렵거나 잘 쓰지 않는 단어보다 일상생활에서 자주 듣고 사용하는 단어부터 먼저 배울 수 있도록 구성되어 있습니다." },

      { en: "Its most distinctive feature is that different cards are presented according to each student's level. For each word the program records whether the answer was correct, how long it took to answer, and which words are often confused, and uses this to follow the student's understanding. Words that are often missed are shown again, and words that are well learned drop out of the study list naturally. When a word already learned is not remembered well, new-word study pauses so that what has been learned can be reviewed thoroughly first. In this way review does not pile up so far that studying becomes a burden.",
        ko: "가장 큰 특징은 학생의 학습 수준에 따라 서로 다른 카드가 제시된다는 점입니다. 프로그램은 단어별 정답 여부와 답하는 데 걸린 시간, 자주 혼동하는 단어 등을 기록해 학생의 이해도를 관리합니다. 자주 틀리는 단어는 반복해서 보여 주고, 충분히 익힌 단어는 자연스럽게 학습 목록에서 빠지도록 구성되어 있습니다. 또, 이미 배운 단어를 잘 기억하지 못할 때는 새로운 단어 학습을 잠시 멈추고, 배운 단어를 먼저 충분히 복습할 수 있도록 했습니다. 이를 통해 복습이 너무 많이 쌓여 학습에 부담을 느끼지 않도록 하였습니다." },

      { en: "There are rewards as well, so that students enjoy staying with it. For every hundred words learned they receive one of fifteen medals, beginning at 씨앗 and passing through 새싹 and 꽃 to 무궁화 — the same order as our own class names. As the words add up, a dusty cassette player on the screen is cleaned and a K-pop-style song opens, one at a time, and a student who earns a first medal may place their name on the Hall of Names.",
        ko: "학생들이 즐겁게 이어 갈 수 있도록 보상도 마련했습니다. 익힌 단어가 100개씩 늘어날 때마다 씨앗에서 시작해 새싹과 꽃을 지나 무궁화에 이르는 열다섯 개의 메달을 받습니다. 우리 학교 학급 이름과 같은 순서입니다. 단어가 쌓이면 화면 속 낡은 카세트가 깨끗해지면서 케이팝풍 노래가 한 곡씩 열리고, 첫 메달을 받은 학생은 「명예의 전당」에 이름을 올릴 수 있습니다." },

      { en: "Korean Lab is not an existing learning program brought in and reused. It is a custom learning tool developed specifically to help the students of North Alabama Korean School learn Korean.",
        ko: "무료 온라인 학습 도구 ‘한국어 실험실’은 기존의 학습 프로그램을 가져와 사용하는 것이 아니라, 북알라바마한국학교 학생들의 한국어 학습을 돕기 위해 직접 개발한 맞춤형 학습 도구입니다." },

      { en: "Getting started is simple. Open [northalabamakoreanschool.org/learn-korean](https://northalabamakoreanschool.org/learn-korean/) on a phone and the first card appears immediately. In Safari on iPhone or Chrome on Android, tap the Share button and choose \"Add to Home Screen,\" and an icon appears just like an app so it opens in one tap from then on. To save learning history and medals, please sign in with a Google account; without signing in, the record stays only on that one device.",
        ko: "사용법은 간단합니다. 휴대폰에서 [northalabamakoreanschool.org/learn-korean](https://northalabamakoreanschool.org/learn-korean/) 으로 들어가면 바로 첫 카드가 나옵니다. 아이폰은 사파리에서, 안드로이드는 크롬에서 공유 버튼을 누른 뒤 「홈 화면에 추가」를 선택하면 앱처럼 아이콘이 생겨 다음부터는 한 번에 열 수 있습니다. 학습 기록과 메달을 저장하려면 구글 계정으로 로그인해 주시기 바랍니다. 로그인하지 않으면 기록이 그 기기에만 남아 있습니다." },

      { en: "Korean Lab does not replace the classroom. What we hope for is that a child meets the words learned with a teacher again at home, and then builds sentences from those words back in class. We will keep adding cards and refining the tool with our teachers' guidance.",
        ko: "한국어 실험실은 교실 수업을 대신하지 않습니다. 선생님과 함께 배운 단어를 집에서 다시 만나고, 교실에서는 그 단어로 문장을 만들어 보는 것이 저희가 바라는 모습입니다. 앞으로도 카드를 꾸준히 늘려 가고 선생님들의 의견을 반영해 다듬어 나갈 예정입니다." },

      { en: "We hope our children meet Korean naturally, through pictures and sound, rather than memorizing it as a burden. Sit down with your child tonight and turn the first card together. Korean Lab is open now at [northalabamakoreanschool.org/learn-korean](https://northalabamakoreanschool.org/learn-korean/).",
        ko: "학생들이 한국어를 어렵게 외우는 것이 아니라 그림과 소리로 자연스럽게 만나기를 바랍니다. 오늘 저녁 아이와 함께 첫 카드를 넘겨 보시기 바랍니다. 한국어 실험실은 [northalabamakoreanschool.org/learn-korean](https://northalabamakoreanschool.org/learn-korean/) 에서 지금 바로 열립니다." }
    ]
  },


  /* ---------------------------------------------------------------
     TEACHERS' PREP DAY — FALL 2026 (August 8, 2026)
     --------------------------------------------------------------- */
  {
    slug:     "teachers-prep-day-fall-2026",
    date:     "2026-08-08",
    category: { en: "School News", ko: "학교 소식" },

    title: {
      en: "Our Teachers Prepare for the Fall Semester",
      ko: "가을학기를 준비하는 우리 선생님들"
    },

    dek: {
      en: "On August 8, Principal Demi Pysh and our teachers gathered to organize the new semester's classes and prepare the fall curriculum.",
      ko: "8월 8일, 문동미 학교장과 우리 학교 선생님들이 한자리에 모여 가을학기 학급 편성과 교육과정을 준비했습니다."
    },

    image:    "assets/spotlight/teachers-prep-fall-2026.jpg",
    imageAlt: {
      en: "Teachers of the North Alabama Korean School sharing lunch together after the fall-semester teachers' preparation meeting.",
      ko: "가을학기 교사 준비모임을 마치고 함께 점심 식사를 나누는 북알라바마 한국학교 선생님들."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On August 8, Principal Demi Pysh (문동미) and our school's teachers gathered for a teachers' preparation meeting for the fall semester. The meeting covered the organization of classes for the new term, the preparation of the curriculum, and the sharing of what our teachers learned at this summer's conferences.",
        ko: "8월 8일, 문동미 학교장과 우리 학교 선생님들이 한자리에 모여 가을학기를 준비하는 교사 준비모임을 가졌습니다. 이번 모임에서는 새 학기 학급 편성과 교육과정 준비, 그리고 여름 연수에서 얻은 배움의 나눔이 이루어졌습니다." },

      { en: "First, the classes for the new semester were organized. Looking together at each student's Korean level and growth, the teachers arranged the classes with great care so that every student can learn in the class that fits them best.",
        ko: "먼저 새 학기 학급 편성이 이루어졌습니다. 선생님들은 학생 한 명 한 명의 한국어 수준과 성장 과정을 함께 살피며, 모든 학생이 자신에게 가장 알맞은 반에서 배울 수 있도록 세심하게 학급을 구성했습니다." },

      { en: "A discussion of the fall curriculum followed. The teachers reviewed the textbooks and lesson content for each class, preparing a semester of lessons in which students can learn with joy and grow steadily.",
        ko: "이어서 가을학기 교육과정에 대한 논의가 진행되었습니다. 선생님들은 학급별 교재와 수업 내용을 함께 검토하며, 학생들이 한 학기 동안 즐겁게 배우고 꾸준히 성장할 수 있는 수업을 준비했습니다." },

      { en: "The teachers who attended the 35th Southeast Regional Teachers' Workshop in Atlanta and the 44th National Association for Korean Schools conference in New Jersey this summer shared the new teaching methods and educational materials they gained there with their fellow teachers. It was a meaningful time in which the learning from those conferences did not end as one person's experience, but carried into every classroom of our school.",
        ko: "이번 여름 애틀랜타에서 열린 제35회 동남부 교사연수회와 뉴저지에서 열린 제44회 재미한국학교협의회 학술대회에 다녀오신 선생님들은 그곳에서 배운 새로운 교수법과 교육 자료를 동료 선생님들과 함께 나누었습니다. 연수에서 얻은 배움이 한 사람의 경험으로 끝나지 않고 우리 학교의 모든 교실로 이어지는 뜻깊은 시간이었습니다." },

      { en: "When the meeting ended, the teachers shared lunch together, a warm time of encouraging one another ahead of the new semester.",
        ko: "회의를 마친 뒤에는 함께 점심 식사를 나누며 새 학기를 앞둔 서로를 격려하는 따뜻한 시간도 가졌습니다." },

      { en: "More than a session for settling the new term's plans, this preparation meeting was a precious time in which our teachers, holding each student in their hearts, designed the semester together.",
        ko: "이번 준비모임은 새 학기 일정을 정리하는 자리를 넘어, 선생님들이 학생 한 명 한 명을 마음에 두고 한 학기를 함께 설계하는 소중한 시간이었습니다." },

      { en: "The start of the fall semester is now just ahead. Having completed their preparations, our teachers are waiting for their students and parents with eager hearts.",
        ko: "가을학기 개학이 이제 눈앞으로 다가왔습니다. 정성껏 준비를 마치신 선생님들께서 설레는 마음으로 학생들과 학부모님들을 기다리고 계십니다." },

      { en: "This fall as well, the North Alabama Korean School will welcome our students into carefully prepared classrooms, and build a precious season of learning together and growing together.",
        ko: "올가을에도 북알라바마한국학교는 정성껏 준비된 교실에서 학생들을 맞이하며, 함께 배우고 함께 성장하는 소중한 시간을 만들어 가겠습니다." }
    ]
  },


  /* ---------------------------------------------------------------
     35th SOUTHEAST REGIONAL TEACHERS' WORKSHOP — RECAP
     (Sugarloaf Korean Church, Atlanta · August 1, 2026)
     --------------------------------------------------------------- */
  {
    slug:     "naks-atlanta-regional-2026",
    date:     "2026-08-03",
    category: { en: "School News", ko: "학교 소식" },

    title: {
      en: "Five Years Educating Our Students — NAKS Teachers Receive Awards in Atlanta",
      ko: "우리 학생들을 가르친 5년 — 애틀랜타에서 표창을 받은 우리 선생님들"
    },

    dek: {
      en: "Cho Seung-yeon and Jang Yu-hee were honored for five years of teaching at the Southeast regional teachers' workshop.",
      ko: "조승연 선생님과 장유희 선생님이 동남부 교사 연수회에서 5년 근속 표창을 받았습니다."
    },

    image:    "assets/spotlight/naks-atlanta-2026.jpg",
    imageAlt: {
      en: "Cho Seung-yeon of the North Alabama Korean School receives a five-year long-service commendation on stage at the 35th Southeast Regional Korean School Teachers' Workshop in Atlanta.",
      ko: "애틀랜타에서 열린 제35회 동남부 교사 연수회에서 5년 근속교사 표창을 받는 북알라바마 한국학교 조승연 선생님."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On August 1, our school's Vice-Principal Lee Owen (이지숙), together with teachers Cho Seung-yeon (조승연) and Lee Sun-ok (이선옥), attended the 35th Southeast Regional Teachers' Workshop, hosted by the NAKS Southeastern Chapter. Before the lectures began, the opening ceremony brought a welcome awards presentation. Cho Seung-yeon was among fourteen teachers from across the Southeast region honored with a five-year long-service commendation. Deputy Consul General Kim Dae-hwan of the Korean Consulate General in Atlanta presented the certificates in person, expressing his gratitude for the teachers' dedication and hard work. Jang Yu-hee (장유희), who worked alongside them for our students for many years, recently moved to Maryland and could not attend, but there was a warm moment as her fellow teachers shared in her joy and accepted her commendation on her behalf.",
        ko: "8월 1일, 우리 학교 이지숙 교감선생님과 조승연 선생님, 이선옥 선생님이 재미한국학교 동남부지역협의회가 주관한 제35회 동남부 교사연수회에 참석했습니다. 강의가 시작되기 전 열린 개회식에서는 반가운 시상식이 있었습니다. 조승연 선생님을 비롯한 동남부지역 14명의 교사가 5년 근속교사 표창을 수상하는 영예를 안았습니다. 김대환 주애틀랜타총영사관 부총영사가 직접 표창장을 수여하며 선생님들의 헌신과 노고에 감사의 마음을 전했습니다. 함께 오랜 시간 학생들을 위해 애써 오신 장유희 선생님은 최근 메릴랜드로 이주하여 이날 행사에는 참석하지 못했지만, 동료 교사들이 그 기쁨을 함께 나누며 표창을 대신 받아오는 따뜻한 순간도 있었습니다." },

      { en: "The keynote lecture was given by Professor Ahn So-hyun of Kennesaw State University, on the theme \"Global Citizenship Education for the Next Generation: Solidarity and Reflection in Asian American History.\" Professor Ahn emphasized that \"knowing yourself and understanding your own roots is where respect for others begins,\" explaining that the history of Korean Americans should not be viewed in fragments but understood within the larger historical context of Asian America. Her message — that only when we rightly understand our own identity can we grow into true global citizens who respect other cultures and other people — resonated deeply with the teachers who attended.",
        ko: "이번 연수회의 주제강의는 케네소주립대학교 안소현 교수가 맡아 「차세대 학생들을 위한 세계시민교육: 아시안 아메리칸 역사 속 연대와 성찰」이라는 주제로 진행했습니다. 안 교수는 \"나를 알고 나의 뿌리를 이해하는 것이 타인을 존중하는 일의 시작\"이라고 강조하며, 미주 한인의 역사를 단편적으로 바라보는 것이 아니라 '아시안 아메리칸'이라는 더 큰 역사적 맥락 속에서 이해해야 한다고 설명했습니다. 자신의 정체성을 바르게 이해할 때 비로소 다른 문화와 사람을 존중하는 진정한 세계시민으로 성장할 수 있다는 메시지는 참석한 교사들에게 깊은 울림을 전했습니다." },

      { en: "In the breakout sessions that followed the keynote, teachers learned a range of teaching methods suited to their own classes and shared ideas they could apply directly in their lessons.",
        ko: "주제강의에 이어 진행된 분반강의에서는 교사들이 각자의 담당 학급에 맞는 다양한 교수법을 배우며 실제 수업에 적용할 수 있는 아이디어를 나누었습니다." },

      { en: "In the first block, Park Jin-hee of Bethel Korean School presented \"Picture Books, the Secret Weapon of the Hangeul Class: Building Varied Hangeul Lessons with Picture Books,\" introducing creative approaches to Korean-language teaching built around picture books. Kim Hee-jin of Atlanta Korean School followed with \"Seasonal Song Play Using Korean Traditional and Folk Children's Songs,\" sharing enjoyable ways to run a class around our traditional music.",
        ko: "1교시에는 벧엘한국학교 박진희 선생님의 「그림책, 한글 수업의 비밀무기: 그림책으로 만드는 다양한 한글 수업 활동」 강의가 진행되어 그림책을 활용한 창의적인 한글 교육 방법을 소개했습니다. 이어 애틀랜타한국학교 김희진 교사는 「국악동요와 전래동요를 활용한 계절에 맞는 노래놀이」를 주제로 우리 전통 노래를 활용한 즐거운 수업 운영 방법을 나누었습니다." },

      { en: "After lunch, the second block took an in-depth look at teaching methods tailored to students' levels. For the introductory, foundation, and bridge classes, Vice-Principal Jeong Hye-ju of Sugarloaf Korean School presented \"First Steps in Hangeul.\" For the beginner class, Lee Kyung-sook of St. Andrew Kim Korean School introduced a range of methods through \"Lively Hangeul Grammar That Brings Speech to Life,\" helping students take up grammar naturally while building their ability to speak.",
        ko: "점심 식사 후 이어진 2교시에서는 학생들의 수준에 맞춘 레벨별 수업지도법이 심도 있게 다루어졌습니다. 입문·기초·브리지반에서는 슈가로프한국학교 정혜주 교감선생님의 「한글 첫걸음 지도법」 강의가 진행되었으며, 초급반에서는 성김대건한국학교 이경숙 교사가 「말이 살아나는 신나는 한글 문법」을 통해 학생들이 자연스럽게 문법을 익히고 말하기 능력을 키울 수 있는 다양한 교수법을 소개했습니다." },

      { en: "For the intermediate and advanced classes, Choi Moon-jung of Atlanta Korean School presented \"Korean Beyond Speaking, Korean for Thinking and Expressing: Developing Language Ability and Cultural Identity in Korean American Youth.\" She set out a direction for developing Korean not merely as a tool for communication but as a language for expressing one's own thoughts and identity, and it became a meaningful time of sharing perspectives with the teachers present on the questions of language and cultural identity that so many Korean American young people are working through today.",
        ko: "중고급반에서는 애틀랜타한국학교 최문정 교사가 「말하는 한국어를 넘어 생각하고 표현하는 한국어: 코리언 아메리칸 청소년의 언어능력과 문화 정체성 개발」을 주제로 강의를 진행했습니다. 한국어를 단순한 의사소통의 도구가 아니라 자신의 생각과 정체성을 표현하는 언어로 발전시키기 위한 교육 방향을 제시하며, 오늘날 많은 코리언 아메리칸 청소년들이 고민하는 언어와 문화 정체성에 대해 참석한 교사들과 함께 깊이 있는 의견을 나누는 의미 있는 시간이 되었습니다." },

      { en: "More than a day of learning new teaching methods, the workshop was a precious time for teachers walking the same path to share their experiences, encourage one another, and gather strength to return to the classroom.",
        ko: "하루 동안 이어진 연수는 새로운 교수법을 배우는 시간을 넘어, 같은 길을 걷는 교사들이 서로의 경험을 나누고 격려하며 다시 교육 현장으로 나아갈 힘을 얻는 소중한 시간이었습니다." },

      { en: "Our long-awaited fall term begins soon. Our teachers have come home from the Atlanta workshop carrying new learning and new challenges, and they are waiting for their students and parents with eager hearts. We hope the teaching approaches and the warm fellowship gathered at this workshop will settle naturally into our classrooms this term, becoming the ground in which our students learn with greater joy and grow with greater confidence.",
        ko: "이제 곧 기다리던 가을학기가 시작됩니다. 애틀랜타 교사연수를 통해 새로운 배움과 도전을 가득 안고 돌아오신 선생님들께서 설레는 마음으로 학생들과 학부모님들을 기다리고 계십니다. 이번 연수에서 얻은 다양한 교육 방법과 따뜻한 나눔이 올 한 학기 교실 곳곳에 자연스럽게 스며들어, 우리 학생들이 더욱 즐겁게 배우고 자신 있게 성장하는 밑거름이 되기를 기대합니다." },

      { en: "This fall as well, at the North Alabama Korean School, we will build a precious season of learning together and growing together.",
        ko: "올가을에도 북알라바마한국학교에서 함께 배우고, 함께 성장하는 소중한 시간을 만들어 가겠습니다." }
    ],

    gallery: [
      {
        src:   "assets/spotlight/naks-atlanta-2026-group.jpg",
        after: 1,
        alt: {
          en: "The five-year long-service teacher commendation recipients on stage with Deputy Consul General Kim Dae-hwan at the 35th Southeast Regional Teachers' Workshop.",
          ko: "제35회 동남부 교사 연수회에서 김대환 부총영사와 함께 무대에 선 5년 근속교사 표창 수상자들."
        },
        caption: {
          en: "The five-year long-service recipients with Deputy Consul General Kim Dae-hwan.",
          ko: "김대환 부총영사와 함께한 5년 근속교사 표창 수상자들."
        }
      }
    ]
  },


  /* ---------------------------------------------------------------
     44th NAKS NATIONAL CONFERENCE — RECAP (Teaneck, NJ · July 2026)
     Photos: hero = Lee Ji-na's 10-year long-service award.
     In-article photos use the `gallery` field (see build-spotlight.mjs).
     --------------------------------------------------------------- */
  {
    slug:     "naks-conference-2026",
    date:     "2026-08-01",
    category: { en: "School News", ko: "학교 소식" },

    title: {
      en: "Four of our teachers went to New Jersey. Here's what they brought home.",
      ko: "우리 선생님 네 분이 뉴저지에 다녀왔습니다"
    },

    dek: {
      en: "Our principal, our vice-principal, and two of our teachers spent three days with 580 Korean school educators from across the country.",
      ko: "우리 학교장과 교감, 그리고 두 분의 선생님이 전국에서 모인 580여 명의 한국학교 교육자들과 사흘을 보냈습니다."
    },

    image:    "assets/spotlight/naks-conference-2026.jpg",
    imageAlt: {
      en: "Lee Ji-na of the North Alabama Korean School receives a ten-year long-service teaching award on stage at the 44th National Association for Korean Schools conference.",
      ko: "제44회 재미한국학교협의회 학술대회 무대에서 10년 장기근속 교사 표창을 받는 북알라바마 한국학교 이지나 선생님."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "Four of our teachers traveled to New Jersey this summer for the 44th National Association for Korean Schools (NAKS) conference and general assembly. Together with some 580 Korean school educators gathered from across the country, they spent three days learning, sharing, and thinking together about the future of Korean school education.",
        ko: "우리 학교의 네 분 선생님이 이번 여름 뉴저지에서 열린 제44회 재미한국학교협의회(NAKS) 학술대회 및 정기총회에 다녀왔습니다. 전국 각지에서 모인 580여 명의 한국학교 교육자들과 함께 사흘 동안 배우고, 나누고, 앞으로의 한국학교 교육을 함께 고민하는 뜻깊은 시간이었습니다." },

      { en: "The conference brought very happy news for our school as well. Lee Ji-na (이지나) received a ten-year long-service teaching commendation, in recognition of her years of dedication to Korean school education. Principal Demi Pysh (문동미) received both a certificate of appreciation from the Consul General of the Republic of Korea in New York and a commendation from the Dokdo Foundation. The Dokdo Foundation has long encouraged and honored the Korean schools and educators who work steadily to teach Korean history and territory accurately, and this award was a meaningful recognition, once again, of the value of the history and culture education our school has carried forward.",
        ko: "이번 학술대회에서는 우리 학교에도 매우 기쁜 소식이 있었습니다. 이지나 선생님께서 10년 장기근속 교사 표창을 받으며 그동안 한국학교 교육을 위해 헌신해 오신 노고를 인정받았습니다. 또한 문동미 학교장은 주뉴욕대한민국총영사 감사장과 독도재단 표창장을 수상했습니다. 독도재단은 한국의 역사와 영토를 올바르게 가르치기 위해 꾸준히 노력해 온 한국학교와 교육자들을 격려하고 표창해 온 기관으로, 이번 수상은 우리 학교가 이어온 역사·문화 교육의 가치를 다시 한번 인정받은 뜻깊은 성과였습니다." },

      { en: "The keynote was given by Professor Im Cheol-il of Seoul National University. Professor Im, who has studied AI and the future of education for many years, emphasized that \"AI can take its place within a Korean school the way good teaching material does. It is not something that replaces the teacher, but a companion that helps the teacher concentrate more fully on the child in front of her.\" He also said, \"Students must learn to understand AI, to use it, and further, to think together with it. And in that process they must also develop the creativity, the ability to collaborate, and the sound judgment that no machine can supply.\"",
        ko: "이번 학술대회의 기조강연은 서울대학교 임철일 교수가 맡았습니다. 오랫동안 AI와 미래교육을 연구해 온 임 교수는 \"AI는 좋은 교재가 그러하듯 한국학교 안에 자리할 수 있다. 교사를 대신하는 존재가 아니라, 교사가 눈앞의 아이에게 더 집중할 수 있도록 돕는 동반자\"라고 강조했습니다. 또한 \"학생들은 AI를 이해하고, 활용하며, 나아가 AI와 함께 사고하는 법을 배워야 한다. 그리고 그 과정에서 기계가 대신할 수 없는 창의성, 협업 능력, 그리고 올바른 판단력을 함께 길러야 한다\"고 전했습니다." },

      { en: "At the opening ceremony, NAKS President Kwon Ye-soon said, \"Identity education is our purpose, and AI is a new tool for achieving that purpose.\" That single remark was the message that best captured the direction of this year's conference. No one believes that AI could teach Korean better than a teacher who remembers not only the children's names but their family stories and how they have grown. Rather, it was a gathering that confirmed a shared hope — that for the mission of a Korean school that has not changed in forty-four years, the teaching of Korean language, history, culture, and identity, we can now draw on richer materials, more varied information, and the help of new technology to give our children a better education.",
        ko: "개회식에서 권예순 재미한국학교협의회 총회장은 \"정체성 교육은 우리의 목적이며, AI는 그 목적을 이루기 위한 새로운 도구입니다.\"라고 말했습니다. 이 한마디는 이번 학술대회의 방향을 가장 잘 보여주는 메시지였습니다. 누구도 AI가 아이들의 이름은 물론, 가족 이야기와 성장 과정을 함께 기억하는 선생님보다 한국어를 더 잘 가르칠 수 있다고 생각하지 않습니다. 다만 44년 동안 변하지 않은 한국학교의 사명인 한국어와 역사, 문화, 그리고 정체성 교육을 위해 이제는 더 풍부한 자료와 다양한 정보, 새로운 기술의 도움을 받아 아이들에게 더 좋은 교육을 제공할 수 있다는 희망을 함께 확인하는 자리였습니다." },

      { en: "Most valuable of all is the learning that came home to our school. Our teachers returned with a great many ideas they can apply directly in their lessons: effective teaching methods that help vocabulary stay in the memory, a range of reading materials developed with the language environment of children growing up outside Korea in mind, and digital tools and ways of using AI that will make Saturday classes richer and more engaging.",
        ko: "무엇보다 값진 것은 우리 학교로 돌아온 배움입니다. 우리 선생님들은 어휘를 오래 기억하게 하는 효과적인 교수법, 한국 밖에서 자라는 아이들의 언어 환경을 고려해 개발된 다양한 읽기 자료, 그리고 토요일 수업을 더욱 풍성하고 흥미롭게 만들어 줄 디지털 도구와 AI 활용 방법 등 실제 수업에 바로 적용할 수 있는 많은 아이디어를 가지고 돌아왔습니다." },

      { en: "This learning will not end as one person's experience. At the fall-term teachers' meeting, we plan to share the new teaching methods and educational materials gained at this conference with all of our teachers, and to adapt them to fit our own school's classrooms.",
        ko: "이러한 배움은 개인의 경험으로 끝나지 않습니다. 가을학기 교사회의를 통해 이번 학술대회에서 얻은 새로운 교수법과 교육 자료를 모든 선생님들과 함께 나누고, 우리 학교의 교육 현장에 맞게 적용해 나갈 예정입니다." },

      { en: "What changes are the tools of education; what does not change is our teachers' heart for the children. Our school will go on learning and making active use of new educational environments, while continuing to be the warm Korean school that protects the Korean language, Korean culture, and our children's identity.",
        ko: "변하는 것은 교육의 도구이지만, 변하지 않는 것은 아이들을 향한 선생님들의 마음입니다. 앞으로도 우리 학교는 새로운 교육환경을 적극적으로 배우고 활용하면서도, 한국어와 한국 문화, 그리고 우리 아이들의 정체성을 지켜주는 따뜻한 한국학교의 모습을 이어가겠습니다." }
    ],

    /* In-article photos. "after" = the body paragraph each photo follows. */
    gallery: [
      {
        src:   "assets/spotlight/naks-conference-2026-teachers.jpg",
        after: 2,
        alt: {
          en: "Teachers from the North Alabama Korean School listening to a session at the 44th National Association for Korean Schools conference.",
          ko: "제44회 재미한국학교협의회 학술대회에서 강의를 듣고 있는 북알라바마 한국학교 선생님들."
        },
        caption: {
          en: "Our teachers in a session in Teaneck, New Jersey.",
          ko: "뉴저지주 티넥, 강의를 듣고 있는 우리 선생님들."
        }
      },
      {
        src:   "assets/spotlight/naks-conference-2026-consul.jpg",
        after: 4,
        alt: {
          en: "Recipients on stage holding certificates of appreciation from the Consul General of the Republic of Korea in New York.",
          ko: "주뉴욕 대한민국 총영사 감사장을 받고 무대에 선 수상자들."
        },
        caption: {
          en: "Principal Demi Pysh among the recipients of a certificate of appreciation from the Consul General of the Republic of Korea in New York.",
          ko: "주뉴욕 대한민국 총영사 감사장을 받은 수상자들 가운데 선 문동미 학교장."
        }
      },
      {
        src:   "assets/spotlight/naks-conference-2026-dokdo.jpg",
        after: 4,
        alt: {
          en: "Recipients on stage holding Dokdo Foundation commendations at the 44th National Association for Korean Schools conference.",
          ko: "제44회 재미한국학교협의회 학술대회에서 독도재단 표창장을 받은 수상자들."
        },
        caption: {
          en: "The Dokdo Foundation commendation recipients, Principal Demi Pysh among them.",
          ko: "독도재단 표창장 수상자들, 그 가운데 문동미 학교장."
        }
      }
    ]
  },


  /* ---------------------------------------------------------------
     FALL CHILDREN'S CHOIR — RECRUITMENT (2026 Fall)
     Paste this whole { ... } block at the TOP of the list in
     spotlight-posts.js (right after "window.SPOTLIGHT_POSTS = [").
     Keep the comma after the closing } so the next post still works.
     NOTE: the email link and the end-of-article poster need the small
     build-spotlight.mjs enhancement (mdLinks + endImage). Rebuild after.
     --------------------------------------------------------------- */
  {
    slug:     "childrens-choir-fall-2026",
    date:     "2026-07-16",
    category: { en: "Announcement", ko: "새 소식" },

    title: {
      en: "Join our children's choir this fall",
      ko: "이번 가을, 어린이 합창단에 초대합니다"
    },

    dek: {
      en: "Our children's choir is recruiting for the fall semester. Children in elementary grades 1–5 learn Korean through song, sing alongside new friends, and prepare for a special performance — every Saturday morning, right before class.",
      ko: "이번 가을학기, 우리 어린이 합창단이 새 단원을 모집합니다. 초등학교 1~5학년 어린이들이 노래로 한국어를 배우고, 새 친구들과 함께 노래하며, 특별한 발표회를 준비합니다 — 매주 토요일 아침, 수업이 시작되기 바로 전에."
    },

    image:    "assets/spotlight/childrens-choir-fall-2026.jpg",
    imageAlt: {
      en: "Children of the North Alabama Korean School choir singing together, with playful hand-drawn snow and Christmas doodles over the photo.",
      ko: "북알라바마 한국학교 어린이 합창단이 함께 노래하는 사진 위에 손으로 그린 눈과 크리스마스 낙서가 더해진 모습."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "On a Saturday morning, just before Korean school begins, a bright sound drifts out of one of the classrooms — a room full of children, singing. This fall, our children's choir is opening its doors to new singers.",
        ko: "토요일 아침, 한글학교 수업이 시작되기 바로 전, 한 교실에서 맑은 노랫소리가 흘러나옵니다 — 아이들이 가득 모여 함께 부르는 노래입니다. 올 가을, 우리 어린이 합창단이 새로운 단원을 모집합니다." },
      { en: "The choir is a joyful way to learn Korean language and culture through music. This semester the children will learn two songs — the cheerful carol \"Jingle Bells\" (징글벨), and \"Sanyuhwa\" (산유화, \"Mountain Wildflowers\"), a beloved Korean art song set to a poem by the poet Kim Sowol. One carries the fun of winter; the other, the quiet beauty of Korean verse.",
        ko: "합창단은 노래를 통해 한국어와 한국 문화를 즐겁게 배우는 시간입니다. 이번 학기에는 두 곡을 배웁니다 — 신나는 캐럴 「징글벨」과, 시인 김소월의 시에 곡을 붙인 사랑받는 한국 가곡 「산유화」입니다. 한 곡은 겨울의 즐거움을, 다른 한 곡은 한국 시의 잔잔한 아름다움을 담고 있습니다." },
      { en: "Along the way, the children develop beautiful voices and harmony, discover the simple joy of singing beside their friends, and prepare together for a special end-of-term performance.",
        ko: "그 과정에서 아이들은 아름다운 발성과 화음을 익히고, 친구들과 나란히 노래하는 기쁨을 발견하며, 학기말 특별 발표회를 함께 준비합니다." },
      { en: "No experience is needed — just a willingness to sing. Our director meets every child where they are, and the group grows together, one Saturday at a time.",
        ko: "특별한 경험은 필요하지 않습니다 — 노래하고 싶은 마음이면 충분합니다. 지도 선생님이 아이 한 명 한 명의 눈높이에 맞춰 지도하고, 아이들은 토요일마다 조금씩 함께 자라 갑니다." },
      { en: "The choir is open to elementary school children in grades 1 through 5. Rehearsals are every Saturday from 9:15 to 9:55 a.m., right before Korean school starts, in the Korean school classroom.",
        ko: "모집 대상은 초등학교 1학년부터 5학년까지입니다. 연습은 매주 토요일 오전 9시 15분부터 9시 55분까지, 한글학교 수업이 시작되기 바로 전에 한글학교 교실에서 진행됩니다." },
      { en: "Music helps children learn Korean joyfully and naturally.",
        ko: "음악은 한국어를 즐겁고 자연스럽게 배울 수 있도록 도와줄 것입니다." },
      { en: "Want to join us? [Email Lois Lee](mailto:loislee622@gmail.com?subject=Joining%20the%20NAKS%20Children%27s%20Choir&body=Hello%20Lois%2C%0A%0AI%27d%20like%20to%20sign%20my%20child%20up%20for%20the%20North%20Alabama%20Korean%20School%20children%27s%20choir%20this%20fall.%0A%0AChild%27s%20name%3A%0AGrade%20%281-5%29%3A%0A%0AThank%20you%21) and she'll help you sign up. Any child who loves to sing is welcome — come sing with us this fall, and let's make beautiful memories together.",
        ko: "함께하고 싶으신가요? [이로이스(Lois Lee) 선생님께 이메일 보내기](mailto:loislee622@gmail.com?subject=%EC%96%B4%EB%A6%B0%EC%9D%B4%20%ED%95%A9%EC%B0%BD%EB%8B%A8%20%EC%8B%A0%EC%B2%AD&body=%EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94%2C%20Lois%20%EC%84%A0%EC%83%9D%EB%8B%98.%0A%0A%EC%9D%B4%EB%B2%88%20%EA%B0%80%EC%9D%84%20%EB%B6%81%EC%95%8C%EB%9D%BC%EB%B0%94%EB%A7%88%20%ED%95%9C%EA%B5%AD%ED%95%99%EA%B5%90%20%EC%96%B4%EB%A6%B0%EC%9D%B4%20%ED%95%A9%EC%B0%BD%EB%8B%A8%EC%97%90%20%EC%A0%80%ED%9D%AC%20%EC%95%84%EC%9D%B4%EB%A5%BC%20%EB%93%B1%EB%A1%9D%ED%95%98%EA%B3%A0%20%EC%8B%B6%EC%8A%B5%EB%8B%88%EB%8B%A4.%0A%0A%EC%95%84%EC%9D%B4%20%EC%9D%B4%EB%A6%84%3A%0A%ED%95%99%EB%85%84%20%28%EC%B4%88%EB%93%B1%201~5%29%3A%0A%0A%EA%B0%90%EC%82%AC%ED%95%A9%EB%8B%88%EB%8B%A4.)로 간편하게 신청하실 수 있습니다. 노래를 좋아하는 어린이라면 누구나 환영합니다 — 이번 가을, 함께 노래하며 아름다운 추억을 만들어 보아요." }
    ],

    endImage:    "assets/spotlight/choir-poster-fall-2026.jpg",
    endImageAlt: {
      en: "North Alabama Korean School children's choir recruitment poster.",
      ko: "북알라바마 한국학교 어린이 합창단 모집 포스터."
    },
    endImageCaption: {
      en: "Our choir recruitment flyer — please feel free to share it.",
      ko: "합창단 모집 포스터입니다 — 자유롭게 공유해 주세요."
    }
  },


  /* ---------------------------------------------------------------
     WEBSITE LAUNCH ANNOUNCEMENT — this post is written to be shared
     on social media. It keeps the school-photo.jpg image, sits at the
     top of the feed (newest date), and gives visitors a quick tour of
     everything the new site can do.
     --------------------------------------------------------------- */
  {
    slug:     "our-new-website-is-here",
    date:     "2026-07-11",
    category: { en: "Announcement", ko: "새 소식" },

    title: {
      en: "Our new website is here",
      ko: "북알라바마 한국학교 새 홈페이지가 열렸습니다"
    },

    dek: {
      en: "The North Alabama Korean School is now online. Enroll your child, see what a semester looks like, meet our teachers, read our stories, and find every way to be part of our community — all in one place, in English and Korean.",
      ko: "북알라바마 한국학교가 이제 온라인에서 여러분을 맞이합니다. 자녀 등록, 한 학기의 모습, 선생님 소개, 우리 이야기, 그리고 함께할 수 있는 모든 방법을 — 영어와 한국어로, 한곳에서 만나 보세요."
    },

    /* The photo. Put a 1200x630 image in assets/spotlight/ and name
       it here, for example "assets/spotlight/saturday-classroom.jpg".
       Until then this story shows a clean text card. */
    image:    "assets/school-photo.jpg",
    imageAlt: {
      en: "Students, teachers, and families of the North Alabama Korean School together.",
      ko: "북알라바마 한국학교의 학생, 선생님, 그리고 가족들이 함께 모인 모습."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    /* The article body — a list of paragraphs. */
    body: [
      { en: "We are thrilled to announce that the North Alabama Korean School has a brand-new home online. Since 1992, this school has taught Korean language and culture to families across Huntsville and Madison — and now, for the first time, everything you need to be part of it lives in one beautiful, easy place. Come take a look around.",
        ko: "북알라바마 한국학교의 새 홈페이지가 문을 열었다는 반가운 소식을 전합니다. 1992년부터 헌츠빌과 매디슨 지역 가정에 한국어와 한국 문화를 가르쳐 온 우리 학교의 모든 것을, 이제 처음으로 아름답고 편리한 한곳에서 만나 보실 수 있습니다. 천천히 둘러봐 주세요." },

      { en: "Ready to join us? Enrolling is simple. The new site walks you through it in just a few minutes and opens the registration form right there — and new families are welcome any term, so there is never a wrong time to start.",
        ko: "함께하고 싶으신가요? 등록은 간단합니다. 새 홈페이지가 단 몇 분 만에 등록 과정을 안내하고, 그 자리에서 등록서를 열어 드립니다 — 새로운 가정은 어느 학기든 환영하니, 시작하기에 늦은 때란 없습니다." },

      { en: "Curious what a year with us actually looks like? You can explore our programs from Pre-K through our most advanced classes, see what a semester at NAKS looks like week by week, and check the calendar for the dates that matter — Chuseok, Hangeul Day, our end-of-term performance, and the Seollal celebration.",
        ko: "우리와 함께하는 한 해가 실제로 어떤 모습인지 궁금하신가요? 유치부부터 최상급반까지의 프로그램을 살펴보고, NAKS의 한 학기가 주별로 어떻게 흘러가는지 확인하고, 추석과 한글날, 학기말 발표회, 설날 잔치 같은 중요한 일정을 학사일정에서 미리 만나 보실 수 있습니다." },

      { en: "You can also meet the people who make Saturdays special — our principal, our teachers, and the staff who lead every classroom — and read the story of where the school came from and why it still matters today.",
        ko: "토요일을 특별하게 만드는 사람들 — 교장 선생님, 담임 선생님들, 그리고 모든 교실을 이끄는 운영진 — 을 소개받고, 우리 학교가 어디에서 시작되었으며 오늘도 왜 소중한지 그 이야기를 함께 읽어 보실 수 있습니다." },

      { en: "And there is more to read here than a class list. Our Stories section is a small window into Korean culture right now — K-pop on every playlist, Korean film and TV winning the world over, Korean food on every table — alongside the everyday moments that make this community feel like family.",
        ko: "이곳에는 수업 안내만 있는 것이 아닙니다. 우리 이야기 코너는 지금 이 순간의 한국 문화를 들여다보는 작은 창입니다 — 모두의 플레이리스트에 오른 K-pop, 세계를 사로잡은 한국 영화와 드라마, 모든 식탁에 오른 한국 음식 — 그리고 이 공동체를 가족처럼 느끼게 하는 일상의 순간들까지 담았습니다." },

      { en: "Want to give back? The site shows every way to help — as a teacher, a volunteer, or a partner — including our student volunteer program, where high-schoolers earn tracked service hours, official certificates, and recommendation letters. Whatever brought you here, there is a place for you.",
        ko: "무언가 나누고 싶으신가요? 홈페이지에는 함께하는 모든 방법 — 선생님으로, 자원봉사자로, 후원 파트너로 — 이 소개되어 있습니다. 고등학생들이 체계적으로 기록되는 봉사시간과 공식 수료증, 추천서를 받는 학생 자원봉사 프로그램도 함께 안내합니다. 어떤 이유로 이곳에 오셨든, 여러분을 위한 자리가 있습니다." },

      { en: "The whole site is bilingual — tap the language toggle at the top to read everything in English or Korean. Explore it, share it with a friend or a grandparent, and if you have been thinking about joining us, consider this your invitation. The door is open — now it is open online, too.",
        ko: "홈페이지 전체가 이중 언어로 되어 있습니다 — 화면 위쪽의 언어 전환 버튼을 누르면 영어와 한국어로 모두 읽으실 수 있습니다. 마음껏 둘러보시고, 친구나 조부모님께도 공유해 주세요. 그리고 혹시 함께할까 고민하고 계셨다면, 이 글을 초대장으로 받아 주세요. 문은 열려 있습니다 — 이제 온라인에서도 활짝 열렸습니다." }
    ]
  },

  /* ---------------------------------------------------------------
     CULTURE TREND #1 — K-pop
     Linked from the "K-pop on every playlist" card in the Culture
     section on the homepage.
     --------------------------------------------------------------- */
  {
    slug:     "k-pop-on-every-playlist",
    date:     "2026-05-22",
    track:    "culture",
    category: { en: "Korean Culture Today", ko: "오늘의 한국 문화" },

    title: {
      en: "K-pop on every playlist",
      ko: "모두의 플레이리스트에 오른 K-pop"
    },

    dek: {
      en: "Stadiums full, charts topped, lightsticks in every shade — Korean pop has moved from import to icon. Here is what the K-pop moment looks like, and why singing along in Korean is more than a hobby.",
      ko: "가득 찬 스타디움, 정상에 오른 차트, 형형색색의 응원봉 — K-pop은 더 이상 외래 음악이 아니라 하나의 상징이 되었습니다. 지금 이 순간이 어떤 풍경인지, 그리고 한국어로 따라 부르는 일이 왜 단순한 취미 이상인지 이야기합니다."
    },

    image:    "assets/spotlight/k-pop-on-every-playlist.jpg",
    imageAlt: {
      en: "A glowing sea of K-pop fan lightsticks at a packed American stadium concert.",
      ko: "미국의 대형 스타디움 콘서트장을 가득 채운 K-pop 응원봉의 물결."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "There was a time, not so long ago, when explaining \"K-pop\" required a sentence or two. That time is over. In the summer of 2025, BLACKPINK's Deadline tour became the group's first all-stadium run across North America, with a worldwide gross projected near $440 million. Stray Kids' DominATE tour grossed $185.9 million and moved 1.3 million tickets. ENHYPEN, IVE, aespa, and the returning members of BTS now headline the same venues that once belonged exclusively to Taylor Swift and Beyoncé.",
        ko: "얼마 전까지만 해도 \"K-pop\"이 무엇인지 한두 마디로 설명해야 하던 시절이 있었습니다. 그 시절은 끝났습니다. 2025년 여름, BLACKPINK의 「Deadline」 투어는 그룹 최초의 북미 전 회차 스타디움 투어가 되었고, 전 세계 누적 매출은 약 4억 4천만 달러로 추정됩니다. Stray Kids의 「DominATE」 투어는 1억 8천590만 달러의 매출에 130만 장의 티켓을 팔았습니다. ENHYPEN, IVE, aespa, 그리고 군 복무를 마치고 돌아온 BTS 멤버들이 한때 테일러 스위프트와 비욘세의 전유물이던 무대를 채우고 있습니다." },

      { en: "What makes this moment different from earlier waves of imported music is the language. Fans aren't asking for English versions. They are learning the Korean lyrics, line by line, and proudly singing them back. A whole generation of American teenagers can pronounce 사랑해 with the right vowel, and recognizes the difference between 오빠 and 형 without having to look it up.",
        ko: "지금 이 흐름이 이전의 외국 음악 유행과 다른 점은 바로 언어입니다. 팬들은 영어 버전을 원하지 않습니다. 한국어 가사를 한 줄 한 줄 배워 자랑스럽게 따라 부릅니다. 미국 십 대 한 세대가 「사랑해」의 모음을 정확하게 발음하고, 「오빠」와 「형」의 차이를 따로 찾아보지 않아도 압니다." },

      { en: "For the students at our school, this changes everything. Korean is no longer the language only spoken at grandma's house. It is on the playlist in their friend's car. It is the chorus they shout at the concert with twenty thousand other people. Suddenly, the homework they bring home on Saturday morning has a payoff their friends genuinely envy.",
        ko: "우리 학교 학생들에게 이 변화는 모든 것을 바꿉니다. 한국어는 더 이상 할머니 댁에서만 쓰는 언어가 아닙니다. 친구 차 안 플레이리스트에서 흘러나오는 언어이고, 2만 명의 관객과 함께 외치는 후렴구의 언어입니다. 토요일 아침마다 집으로 가져오는 한국어 숙제가, 친구들이 진심으로 부러워하는 능력으로 돌아오기 시작합니다." },

      { en: "There is a particular look a student gets when they realize they understand a line their non-Korean friends had to Google. It is the look of belonging — of standing inside something the rest of the room is trying to catch up to. K-pop didn't create that feeling, but it is making it possible for more children than ever.",
        ko: "친구들이 검색해야 알 수 있는 한 줄을 자기는 그냥 알아듣는 순간, 학생들의 얼굴에는 특유의 표정이 떠오릅니다. 그것은 소속감의 표정 — 다른 사람들이 따라잡으려 애쓰는 그 안쪽에 자신이 이미 서 있다는 자긍심의 표정입니다. K-pop이 그 감정을 만들어 낸 것은 아니지만, 그 어느 때보다 많은 아이들이 그 감정을 누리게 해 주고 있습니다." },

      { en: "Our job, as a Korean school, is to give that head start its full depth. Knowing the lyrics is wonderful. Understanding the grammar that makes those lyrics work, hearing the cultural echoes inside a song, holding a real conversation with a Korean grandparent about why one verse moved them — that is the gift we add on top. K-pop is the doorway. The school is the house behind it.",
        ko: "우리 한국학교의 역할은 그 든든한 출발에 깊이를 더해 주는 일입니다. 가사를 아는 것만으로도 멋진 일입니다. 그 가사를 가능하게 하는 문법을 이해하고, 노래 안에 담긴 문화적 울림을 듣고, 한 구절에 왜 마음이 움직였는지를 한국인 조부모와 진짜 대화로 나눌 수 있는 것 — 그 위에 얹어 드릴 수 있는 선물이 바로 그것입니다. K-pop이 문이라면, 우리 학교는 그 문 너머의 집입니다." }
    ]
  },

  /* ---------------------------------------------------------------
     CULTURE TREND #2 — Korean film & TV
     --------------------------------------------------------------- */
  {
    slug:     "parasite-to-streaming-hits",
    date:     "2026-05-22",
    track:    "culture",
    category: { en: "Korean Culture Today", ko: "오늘의 한국 문화" },

    title: {
      en: "From Parasite to streaming hits",
      ko: "기생충에서 스트리밍 히트작까지"
    },

    dek: {
      en: "An Oscar for Best Picture. The first non-English series to win the Drama Emmys. Over a billion hours streamed. Korean film and television have become global event TV — and a fun, real reason to keep learning the language.",
      ko: "최우수 작품상 오스카, 비영어권 드라마 최초의 에미상 수상, 누적 10억 시간이 넘는 시청 시간. 한국 영화와 드라마는 전 세계가 함께 보는 콘텐츠가 되었고, 한국어를 계속 배울 즐겁고 분명한 이유가 되었습니다."
    },

    image:    "assets/spotlight/parasite-to-streaming-hits.jpg",
    imageAlt: {
      en: "A cozy American living room at night, a screen glowing with a Korean drama, popcorn on the coffee table.",
      ko: "저녁 시간, 따뜻한 미국 가정 거실의 화면 속에서 한국 드라마가 흘러나오는 모습."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "In 2020 a Korean film won Best Picture at the Academy Awards — the first non-English-language movie ever to do so. Bong Joon-ho's Parasite turned out not to be a one-time surprise. It was the announcement of a new era. Two years later Squid Game became the first non-English series ever nominated, and then to win, in the Drama categories at the Emmys, with 14 nominations and 6 wins. Lee Jung-jae became the first Asian actor to win Outstanding Lead Actor in a Drama Series.",
        ko: "2020년, 한국 영화 한 편이 아카데미 시상식에서 최우수 작품상을 받았습니다. 비영어권 영화로는 사상 최초였습니다. 봉준호 감독의 「기생충」은 일회성 깜짝 사건이 아니라 새로운 시대의 신호탄이었습니다. 2년 뒤 「오징어 게임」은 비영어권 드라마 최초로 에미상 드라마 부문에 후보로 오르고 수상까지 차지했습니다. 후보 14개, 수상 6개. 이정재는 드라마 부문 남우주연상을 받은 최초의 아시아 배우가 되었습니다." },

      { en: "Squid Game season one is the most-watched season of any series in any language in Netflix's history. Season two, released over the 2024 winter holidays, drew over 1.24 billion hours of viewing in a matter of weeks — the third most-watched season ever. Netflix's 2025 Korean slate alone includes twenty-nine new dramas and films. Korean content is no longer the niche corner of a streaming menu. It is the front page.",
        ko: "「오징어 게임」 시즌 1은 언어를 불문하고 넷플릭스 역사상 가장 많이 시청된 시즌입니다. 2024년 연말연시에 공개된 시즌 2는 단 몇 주 만에 12억 4천만 시간이 넘는 시청 시간을 기록하며 역대 세 번째로 많이 본 시즌이 되었습니다. 넷플릭스의 2025년 한국 라인업만도 신규 드라마와 영화 29편입니다. 한국 콘텐츠는 더 이상 스트리밍 메뉴의 한쪽 모퉁이가 아닙니다. 첫 화면입니다." },

      { en: "Something quiet has changed inside American homes because of this. Subtitles, once seen as work, are now ordinary. Parents and kids together follow a story in a language neither of them speaks fluently. Reading speed goes up. Ears adjust. The texture of Korean — the rhythm of its sentences, the warmth of its honorifics — becomes familiar even before vocabulary does.",
        ko: "그 덕분에 미국 가정 안에서도 조용한 변화가 일어났습니다. 한때 \"노동\"처럼 여겨지던 자막이 이제는 일상입니다. 부모와 아이가 함께, 둘 다 유창하지 않은 언어로 된 이야기를 따라갑니다. 읽는 속도가 빨라지고, 귀가 적응합니다. 어휘를 배우기도 전에 한국어의 결 — 문장의 리듬, 존댓말의 따뜻함 — 이 익숙해집니다." },

      { en: "For our students this is a remarkable advantage. They are watching the same drama their non-Korean friends are talking about at school on Monday — but they are catching things their friends miss. The joke in the dialect. The way a daughter speaks differently to her mother than to her older brother. The exact word a character chose, and what a softer alternative would have meant.",
        ko: "우리 학생들에게 이것은 놀라운 강점입니다. 월요일에 친구들이 학교에서 이야기하는 바로 그 드라마를 우리 아이들도 봤습니다 — 그런데 친구들은 놓치는 것들을 우리 아이들은 잡아냅니다. 사투리에 숨은 농담. 딸이 어머니에게 말할 때와 오빠에게 말할 때의 결의 차이. 인물이 굳이 고른 한 단어와, 더 부드러운 표현이었다면 어떻게 들렸을지." },

      { en: "Korean film and series are doing the work great art has always done — opening a door for people to step through. What we do at our school is help our students walk farther into that doorway, with the language and the cultural fluency to feel at home on the other side. Watch the show on Friday. Come to class on Saturday. The two are part of the same gift.",
        ko: "한국의 영화와 드라마는 위대한 예술이 늘 해 온 일을 하고 있습니다 — 사람들에게 들어설 문을 열어 주는 일입니다. 우리 학교가 하는 일은, 학생들이 그 문 안쪽으로 더 멀리 들어가 그 너머의 세계에서도 편안할 수 있도록, 언어와 문화의 깊이를 더해 주는 것입니다. 금요일에 드라마를 보고, 토요일에 수업에 오세요. 둘은 같은 선물의 두 면입니다." }
    ]
  },

  /* ---------------------------------------------------------------
     CULTURE TREND #3 — Korean food
     --------------------------------------------------------------- */
  {
    slug:     "korean-food-mainstream",
    date:     "2026-05-22",
    track:    "culture",
    category: { en: "Korean Culture Today", ko: "오늘의 한국 문화" },

    title: {
      en: "Korean food, mainstream",
      ko: "주류가 된 한국 음식"
    },

    dek: {
      en: "Korea's food exports hit a record $13.62 billion in 2025, and the United States led the world in importing them. Kimchi, tteokbokki, and Korean fried chicken are no longer foreign — they are American comfort food.",
      ko: "2025년 한국의 농식품 수출액은 사상 최고치인 136억 2천만 달러를 기록했고, 그중 미국은 세계 1위 수입국이었습니다. 김치와 떡볶이, 한국식 후라이드 치킨은 더 이상 \"외국 음식\"이 아니라, 미국인의 일상 음식이 되었습니다."
    },

    image:    "assets/spotlight/korean-food-mainstream.jpg",
    imageAlt: {
      en: "An overhead shot of a Korean dinner spread: kimchi, rice, banchan side dishes, and a sizzling Korean BBQ grill at the center.",
      ko: "위에서 바라본 한국 저녁상의 풍경 — 김치, 밥, 반찬, 그리고 중앙의 한국식 바비큐 불판."
    },

    author: { en: "North Alabama Korean School", ko: "북알라바마 한국학교" },

    body: [
      { en: "In 2025, Korea's exports of food and agricultural products reached a record $13.62 billion. The United States was the single largest importer of Korean agro-food, taking in $1.8 billion — up 13.2 percent in a single year. Ramyeon noodles alone crossed $1.5 billion globally, a 21.9 percent jump. According to a 2025 survey by the Korea Food Promotion Institute, two out of every three people worldwide have now tasted Korean food.",
        ko: "2025년 한국의 농식품 수출액은 사상 최고치인 136억 2천만 달러에 달했습니다. 그중 미국은 한국 농식품의 단일 최대 수입국으로, 한 해 동안 13.2퍼센트 늘어난 18억 달러어치를 들여왔습니다. 라면 수출만으로도 전 세계 15억 달러를 넘어섰고, 1년 사이 21.9퍼센트가 늘었습니다. 2025년 한식진흥원 조사에 따르면, 이제 전 세계 사람들 중 셋에 둘이 한국 음식을 맛본 적이 있다고 답했습니다." },

      { en: "Walk through a typical American grocery store and the change is visible. Kimchi has its own refrigerated section. Gochujang sits next to the ketchup. Frozen Korean dumplings, instant tteokbokki cups, and rice-cake snacks share shelf space with frozen pizza. Bonchon and other Korean fried chicken chains have opened across the country. Social media speaks fluent Korean food: cheesy tteokbokki, tornado potatoes, mayak gimbap, and the dalgona coffee that started during the pandemic but never quite left.",
        ko: "평범한 미국 식료품점만 둘러봐도 변화가 눈에 보입니다. 김치는 자기만의 냉장 코너가 있고, 고추장은 케첩 옆에 놓여 있습니다. 냉동 한국 만두, 컵 떡볶이, 떡 과자가 냉동 피자와 같은 진열대를 나눠 씁니다. 본촌을 비롯한 한국식 치킨 프랜차이즈가 미국 전역에 들어섰고, 소셜미디어는 한국 음식에 능숙합니다 — 치즈 떡볶이, 회오리 감자, 마약 김밥, 그리고 팬데믹 때 시작해 끝내 자리잡은 달고나 커피까지." },

      { en: "For our families, this everyday visibility matters more than headlines do. The lunchroom table is a quiet test for any child whose food doesn't match what everyone else opens. For a long time, Korean kids in the U.S. felt that test sharply. The lunchbox kimbap was something to explain, or to hide. That has changed. Today the kid with kimbap is the kid everyone else wants to trade with.",
        ko: "우리 가정에게는 이런 일상의 가시성이 신문 헤드라인보다 훨씬 더 큰 의미를 가집니다. 점심 식탁은 자기 도시락이 다른 친구들의 것과 다른 아이에게는 조용한 시험대입니다. 오랫동안 미국의 한국 아이들은 그 시험을 날카롭게 느꼈습니다. 도시락 김밥은 변명해야 하거나 숨겨야 할 음식이었습니다. 이제는 달라졌습니다. 오늘은 김밥을 싸 온 아이가, 다른 아이들이 바꿔 먹자고 줄 서는 아이입니다." },

      { en: "Food is not a side topic at our school — it is part of the curriculum. Every Chuseok and Seollal we cook together. Younger students learn the words for what they are eating before they learn the grammar that describes it. Parents discover, sometimes for the first time, just how much of the language lives inside a recipe — the particular verb for stirring, the difference between 매콤한 and 매운, the way a single side dish carries a region's history.",
        ko: "음식은 우리 학교에서 곁가지 주제가 아니라 교과과정의 일부입니다. 추석과 설날이면 다 함께 음식을 만듭니다. 어린 학생들은 그것을 묘사하는 문법보다 먼저, 자신이 먹고 있는 음식의 이름부터 배웁니다. 학부모들도 가끔은 처음으로, 한 가지 조리법 안에 얼마나 많은 언어가 살아 있는지를 깨닫습니다 — 「젓다」와 「휘젓다」의 차이, 「매콤한」과 「매운」의 결, 작은 반찬 하나가 한 지역의 역사를 어떻게 담고 있는지를." },

      { en: "Korean food going mainstream is not a peak. It is a foundation. The kids who grow up with it on every menu will see Korean as something the whole country happily eats with — and then, with our help, they will know exactly what they are eating, in the language it was named in.",
        ko: "한국 음식이 주류가 된 것은 정점이 아니라 토대입니다. 모든 메뉴판 위에서 한국 음식을 보며 자라는 아이들은, 한국을 \"온 나라가 함께 즐겨 먹는 무엇\"으로 받아들이게 됩니다 — 그리고 우리 학교의 도움으로, 자신이 무엇을 먹고 있는지를 그 음식의 이름이 지어진 그 언어로 정확히 알게 될 것입니다." }
    ]
  }

  /* To add another story: copy one whole { ... } block above,
     paste it here after a comma, and edit every field.
     Then rebuild:  node tools/build-spotlight.mjs  */

];
