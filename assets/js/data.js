/* ==========================================================================
   B1 Study Hub — nội dung ôn tập
   Nguồn: thư mục Drive "TÀI LIỆU CẦN DÙNG CHO B1" (Trung tâm Ngoại ngữ VHU)
   ========================================================================== */
window.B1 = window.B1 || {};

/* ------------------------------ Writing Part 1 --------------------------- */
B1.writing = [
  {
    id: 1, topic: "Câu điều kiện",
    prompt: "If you don't practise regularly, you won't improve your English.",
    start: "You won't",
    answers: [
      "You won't improve your English unless you practise regularly.",
      "You will not improve your English unless you practise regularly.",
      "You won't improve your English unless you practice regularly."
    ],
    hint: "unless + S + V (khẳng định)",
    explain: "If ... not = unless. Mệnh đề sau unless dùng dạng khẳng định, không thêm not.",
    pattern: "If + S + don't/doesn't + V, S + will + V  →  S + will + V + unless + S + V(s/es)"
  },
  {
    id: 2, topic: "Mệnh đề quan hệ",
    prompt: "The man who teaches English at her school is Mr. Tony.",
    start: "The man",
    answers: [
      "The man teaching English at her school is Mr. Tony.",
      "The man that teaches English at her school is Mr. Tony."
    ],
    hint: "who + V → V-ing hoặc who → that",
    explain: "Có thể rút gọn mệnh đề quan hệ chủ động: who teaches → teaching. Hoặc đổi who thành that (không đổi nghĩa).",
    pattern: "N + who + V + O  →  N + V-ing + O  /  N + that + V + O"
  },
  {
    id: 3, topic: "Bị động",
    prompt: "You can read this book both at home and in the library.",
    start: "This book",
    answers: [
      "This book can be read both at home and in the library.",
      "This book can be read either at home or in the library.",
      "This book can be read at home as well as in the library."
    ],
    hint: "can + be + V3/ed",
    explain: "Bị động với động từ khuyết thiếu: can + be + V3/ed. 'both ... and' có thể đổi thành 'either ... or' hoặc 'as well as'.",
    pattern: "S + can + V + O  →  O + can + be + V3/ed (+ by S)"
  },
  {
    id: 4, topic: "Mệnh đề quan hệ",
    prompt: "A lot of students join the after-school program.",
    start: "There are",
    answers: [
      "There are a lot of students who join the after-school program.",
      "There are a lot of students joining the after-school program.",
      "There are many students who join the after-school program.",
      "There are many students joining the after-school program."
    ],
    hint: "There are + N số nhiều + who/V-ing",
    explain: "Dùng 'There are + danh từ số nhiều' rồi thêm mệnh đề quan hệ who + V hoặc rút gọn bằng V-ing.",
    pattern: "A lot of + N(số nhiều) + V  →  There are + a lot of + N + who/V-ing + V"
  },
  {
    id: 5, topic: "Câu tường thuật",
    prompt: "\"I haven't got money to buy a new laptop.\", he said.",
    start: "He said that",
    answers: [
      "He said that he hadn't got money to buy a new laptop.",
      "He said that he didn't have money to buy a new laptop.",
      "He said that he did not have money to buy a new laptop."
    ],
    hint: "lùi thì: haven't got → hadn't got / didn't have",
    explain: "Câu tường thuật: lùi thì (hiện tại hoàn thành → quá khứ hoàn thành), đổi đại từ I → he. 'haven't got' = 'don't have'.",
    pattern: "S + said (that) + S + V(lùi thì) + O"
  },
  {
    id: 6, topic: "Danh động từ",
    prompt: "It is easier to concentrate in a quiet library than in a noisy café.",
    start: "Concentrating",
    answers: [
      "Concentrating in a quiet library is easier than in a noisy café.",
      "Concentrating in a quiet library is easier than concentrating in a noisy café."
    ],
    hint: "Concentrating + is easier than ...",
    explain: "Đưa động từ 'concentrate' lên làm chủ ngữ dưới dạng V-ing: Concentrating ... is easier than ...",
    pattern: "It is + adj + to V + A than B  →  V-ing + A + is + adj + than + B"
  },
  {
    id: 7, topic: "Mệnh đề quan hệ",
    prompt: "The rules that are given in the book are very important.",
    start: "The rules",
    answers: [
      "The rules given in the book are very important.",
      "The rules which are given in the book are very important.",
      "The rules in the book are very important."
    ],
    hint: "that are given → given / which are given",
    explain: "Rút gọn mệnh đề quan hệ bị động: that are given → given. Hoặc đổi that thành which.",
    pattern: "N + that + be + V3/ed  →  N + V3/ed  /  N + which + be + V3/ed"
  },
  {
    id: 8, topic: "Thì hiện tại hoàn thành",
    prompt: "The last time I visited my grandparents was in July.",
    start: "I haven't",
    answers: [
      "I haven't visited my grandparents since July.",
      "I have not visited my grandparents since July."
    ],
    hint: "have/has not + V3 + since + mốc thời gian",
    explain: "The last time + V2 ... was + mốc thời gian = S + have/has not + V3 + since + mốc thời gian.",
    pattern: "The last time + S + V2 + ... + was + time  →  S + have/has not + V3 + since + time"
  },
  {
    id: 9, topic: "used to",
    prompt: "When I first learned to drive, I often stalled the car.",
    start: "When I first learned to drive",
    answers: [
      "When I first learned to drive, I used to stall the car.",
      "When I first learned to drive I used to stall the car."
    ],
    hint: "used to + V (nguyên mẫu)",
    explain: "Diễn tả thói quen trong quá khứ: used to + V. 'often stalled' → 'used to stall'.",
    pattern: "S + often + V2 + O (trong quá khứ)  →  S + used to + V + O"
  },
  {
    id: 10, topic: "Thì quá khứ hoàn thành",
    prompt: "After reading the safety instructions, they decided to start the experiment.",
    start: "They",
    answers: [
      "They had read the safety instructions before they started the experiment.",
      "They had read the safety instructions before starting the experiment.",
      "They read the safety instructions and then started the experiment."
    ],
    hint: "had + V3 + before + V2",
    explain: "Hành động xảy ra trước dùng quá khứ hoàn thành: had read ... before they started ...",
    pattern: "After + V-ing + O, S + V2  →  S + had + V3 + O + before + S + V2"
  },
  {
    id: 11, topic: "Thì hiện tại hoàn thành",
    prompt: "It is two months since we last had a team meeting.",
    start: "We",
    answers: [
      "We haven't had a team meeting for two months.",
      "We have not had a team meeting for two months."
    ],
    hint: "have/has not + V3 + for + khoảng thời gian",
    explain: "It is + khoảng thời gian + since + V2 = S + have/has not + V3 + for + khoảng thời gian.",
    pattern: "It is + time + since + S + last + V2  →  S + have/has not + V3 + for + time"
  },
  {
    id: 12, topic: "Câu chẻ",
    prompt: "The girl who is wearing a blue T-shirt is Susan.",
    start: "It",
    answers: [
      "It is Susan who is wearing a blue T-shirt.",
      "It is Susan that is wearing a blue T-shirt."
    ],
    hint: "It is + người + who + V",
    explain: "Câu chẻ nhấn mạnh người: It is + người + who/that + V.",
    pattern: "S + who + V + be + O  →  It is + O + who + V"
  },
  {
    id: 13, topic: "Bị động",
    prompt: "The company hired two new accountants last month.",
    start: "Two new accountants",
    answers: [
      "Two new accountants were hired by the company last month.",
      "Two new accountants were hired last month."
    ],
    hint: "were + V3 + (by ...)",
    explain: "Bị động quá khứ đơn: was/were + V3/ed. Chủ ngữ mới là 'two new accountants' số nhiều nên dùng were.",
    pattern: "S + V2 + O  →  O + was/were + V3/ed (+ by S)"
  },
  {
    id: 14, topic: "too / enough",
    prompt: "She didn't save enough money to buy a new laptop.",
    start: "She",
    answers: [
      "She saved too little money to buy a new laptop.",
      "She saved too little money to buy a new laptop."
    ],
    hint: "not enough = too little",
    explain: "not + enough + N = too little + N. 'didn't save enough money' → 'saved too little money'.",
    pattern: "S + not + V + enough + N + to V  →  S + V + too little + N + to V"
  },
  {
    id: 15, topic: "Từ vựng",
    prompt: "The new singer performed well at her debut show.",
    start: "The new singer",
    answers: [
      "The new singer gave a good performance at her debut show.",
      "The new singer gave a great performance at her debut show."
    ],
    hint: "perform well = give a good performance",
    explain: "Chuyển động từ 'perform well' thành cụm danh từ: give a good performance.",
    pattern: "S + perform + adv  →  S + give + a/an + adj + performance"
  },
  {
    id: 16, topic: "Câu điều kiện",
    prompt: "John will go hiking this weekend if he doesn't catch a cold.",
    start: "John will go hiking this weekend",
    answers: [
      "John will go hiking this weekend unless he catches a cold."
    ],
    hint: "unless + S + V(s/es)",
    explain: "If ... not = unless. 'doesn't catch' → 'unless he catches'.",
    pattern: "S + will + V + if + S + don't/doesn't + V  →  S + will + V + unless + S + V(s/es)"
  },
  {
    id: 17, topic: "Câu tường thuật",
    prompt: "My mother said: \"We will visit your grandparents tomorrow.\"",
    start: "My mother said that",
    answers: [
      "My mother said that we would visit my grandparents the next day.",
      "My mother said that we would visit my grandparents the following day."
    ],
    hint: "will → would, tomorrow → the next day, your → my",
    explain: "Tường thuật: will → would; tomorrow → the next day/the following day; your → my; we giữ nguyên.",
    pattern: "S + said: \"We will + V + your + N + tomorrow\"  →  S + said that + we + would + V + my + N + the next day"
  },
  {
    id: 18, topic: "Từ vựng",
    prompt: "The village has very few buses at night.",
    start: "There aren't",
    answers: [
      "There aren't many buses at night in the village.",
      "There are not many buses at night in the village."
    ],
    hint: "few = not many",
    explain: "few = not many. Đổi chủ ngữ 'The village has' thành 'There aren't ... in the village'.",
    pattern: "S + has + few + N  →  There aren't many + N + (in/at + place)"
  },
  {
    id: 19, topic: "Động từ khuyết thiếu",
    prompt: "You must not use mobile phones in the exam room.",
    start: "You are not",
    answers: [
      "You are not allowed to use mobile phones in the exam room."
    ],
    hint: "must not = not allowed to",
    explain: "must not = không được phép = be not allowed to + V.",
    pattern: "S + must not + V  →  S + am/is/are not allowed to + V"
  },
  {
    id: 20, topic: "Thì hiện tại hoàn thành",
    prompt: "We began this project last month.",
    start: "We have",
    answers: [
      "We have worked on this project for a month.",
      "We have been working on this project for a month."
    ],
    hint: "have + V3 + for + khoảng thời gian",
    explain: "began + mốc thời gian quá khứ = have/has + V3 + for + khoảng thời gian. 'last month' → 'for a month'.",
    pattern: "S + began + O + last + time  →  S + have/has + V3 + O + for + time"
  },
  {
    id: 21, topic: "So sánh",
    prompt: "I have never seen such a beautiful building as this one.",
    start: "This is",
    answers: [
      "This is the most beautiful building I have ever seen.",
      "This is the most beautiful building I've ever seen."
    ],
    hint: "the most + adj + N + I have ever seen",
    explain: "have never seen such a + adj + N + as = This is the most + adj + N + I have ever seen.",
    pattern: "I have never seen such a + adj + N + as this  →  This is the most + adj + N + I have ever seen"
  },
  {
    id: 22, topic: "too / enough",
    prompt: "They couldn't drive quickly because there was so much traffic.",
    start: "There was",
    answers: [
      "There was too much traffic for them to drive quickly."
    ],
    hint: "too much + N + for O + to V",
    explain: "so much + N = too much + N. Cấu trúc: too much + N + for + O + to V.",
    pattern: "S + couldn't + V + because + there was + so much + N  →  There was + too much + N + for + O + to V"
  },
  {
    id: 23, topic: "Bị động",
    prompt: "People grow rice in many Asian countries.",
    start: "Rice",
    answers: [
      "Rice is grown in many Asian countries."
    ],
    hint: "is + V3/ed",
    explain: "Bị động hiện tại đơn: am/is/are + V3/ed. Chủ ngữ 'Rice' không đếm được nên dùng is.",
    pattern: "People + V + O  →  O + am/is/are + V3/ed"
  },
  {
    id: 24, topic: "Câu tường thuật",
    prompt: "\"Did you lock the door?\" she asked me.",
    start: "She asked me",
    answers: [
      "She asked me if I had locked the door.",
      "She asked me whether I had locked the door."
    ],
    hint: "asked + O + if/whether + S + had + V3",
    explain: "Câu hỏi Yes/No trong tường thuật: asked + O + if/whether + S + V(lùi thì). Did you lock → I had locked.",
    pattern: "S + asked + O: \"Did + S + V?\"  →  S + asked + O + if/whether + S + had + V3"
  },
  {
    id: 25, topic: "Động từ khuyết thiếu",
    prompt: "Her doctor said she should exercise more.",
    start: "Her doctor",
    answers: [
      "Her doctor advised her to exercise more.",
      "Her doctor wanted her to exercise more."
    ],
    hint: "should = advised O to V",
    explain: "Lời khuyên 'should + V' có thể chuyển thành 'advised + O + to V' hoặc 'wanted + O + to V'.",
    pattern: "S + said + S + should + V  →  S + advised + O + to V"
  },
  {
    id: 26, topic: "Động từ khuyết thiếu",
    prompt: "Why don't you book a guided trip?",
    start: "You",
    answers: [
      "You should book a guided trip.",
      "You'd better book a guided trip.",
      "You had better book a guided trip."
    ],
    hint: "Why don't you = You should / had better",
    explain: "Why don't you + V? là lời gợi ý = You should + V / You had better + V.",
    pattern: "Why don't you + V?  →  You should + V  /  You had better + V"
  },
  {
    id: 27, topic: "too / enough",
    prompt: "It's too dark to take good photos.",
    start: "It isn't",
    answers: [
      "It isn't light enough to take good photos.",
      "It is not light enough to take good photos."
    ],
    hint: "too dark = not light enough",
    explain: "too + adj + to V = not + adj trái nghĩa + enough + to V. dark ↔ light.",
    pattern: "It is too + adj + to V  →  It is not + adj(trái nghĩa) + enough + to V"
  },
  {
    id: 28, topic: "Câu điều kiện",
    prompt: "If you don't buy a ticket, you can't enter the museum.",
    start: "You can't enter the museum",
    answers: [
      "You can't enter the museum unless you buy a ticket.",
      "You cannot enter the museum unless you buy a ticket."
    ],
    hint: "unless + S + V (khẳng định)",
    explain: "If ... not = unless. 'don't buy' → 'unless you buy'.",
    pattern: "If + S + don't/doesn't + V, S + can't + V  →  S + can't + V + unless + S + V"
  },
  {
    id: 29, topic: "Câu điều kiện",
    prompt: "They arrived late because they took the wrong bus.",
    start: "If they hadn't",
    answers: [
      "If they hadn't taken the wrong bus, they wouldn't have arrived late.",
      "If they had not taken the wrong bus, they would not have arrived late."
    ],
    hint: "If + had not + V3, would not have + V3",
    explain: "Câu điều kiện loại 3 (không có thật trong quá khứ): If + S + had (not) + V3, S + would (not) + have + V3.",
    pattern: "S + V2 + because + S + V2  →  If + S + had not + V3, S + would not + have + V3"
  },
  {
    id: 30, topic: "Từ vựng",
    prompt: "There aren't many shops in this village.",
    start: "There are very",
    answers: [
      "There are very few shops in this village."
    ],
    hint: "not many = very few",
    explain: "not many = very few. 'many' dùng cho danh từ đếm được số nhiều.",
    pattern: "There aren't many + N  →  There are very few + N"
  }
];

/* ------------------------------ Writing Part 2 --------------------------- */
B1.letters = [
  {
    id: 1, title: "Khu vực tôi sống", topic: "Nơi sống",
    task: "Viết email cho người bạn nước ngoài kể về khu vực bạn đang sống: nơi đó ở đâu, có gì thú vị và bạn thích làm gì ở đó.",
    points: ["Nơi bạn sống ở đâu", "Có những gì (công viên, cửa hàng, bãi biển...)", "Bạn thích làm gì ở đó", "Mời bạn đến chơi"],
    imageId: "18eDN9wFvpklSrs3n7iYX7SpcnmujOk-3",
    sample: `Dear Anna,

I hope you are doing well. I want to tell you about the area where I live. I live in a small town near the beach. It is very peaceful and there are many parks, shops, and supermarkets here. One of my favorite things to do is visit the local beach and enjoy the fresh air and beautiful views. There are also several cafes with great coffee where I like to hang out with friends.

In my free time, I like to go to the beach with my friends and family. We also enjoy playing volleyball and watching movies together. This helps me relax after studying hard. I also go for walks around the parks nearby, which helps clear my mind and enjoy the nature around me.

I am happy to tell you more when I hear from you!

I look forward to hearing from you soon!

Best wishes,
[Your name]`,
    phrases: ["I live in a small town near ...", "It is very peaceful and there are ...", "One of my favorite things to do is ...", "I look forward to hearing from you soon!"]
  },
  {
    id: 2, title: "Điểm du lịch nổi tiếng", topic: "Du lịch",
    task: "Viết email giới thiệu với bạn nước ngoài một điểm du lịch nổi tiếng ở Việt Nam: ở đâu, nổi tiếng vì gì, có thể làm gì và vì sao bạn nên đến.",
    points: ["Tên và vị trí điểm đến", "Nổi tiếng vì gì", "Hoạt động du khách có thể làm", "Lời mời / lời khuyên"],
    imageId: "1CZ3ejXKkOWblems8lGlr_3cK2beNzMal",
    sample: `Dear John,

I hope you're doing well. I want to tell you about a popular holiday destination in my country. It's called Ha Long Bay, and it's famous for its beautiful islands and clear blue water. You can go swimming, take boat tours, or just relax on the beach. It's a great place for young people because there are many fun things to do, like playing sports or visiting the islands.

If you enjoy nature, there are also many caves to visit, and you can enjoy amazing views from the top of the islands. The area is peaceful, and you can enjoy fresh seafood from local restaurants. People are very friendly, and the environment is perfect for a relaxing holiday.

I hope you get the chance to visit soon!

Best wishes,
[Your name]`,
    phrases: ["It's called ... and it's famous for ...", "You can ... or just ...", "It's a great place for ... because ...", "I hope you get the chance to visit soon!"]
  },
  {
    id: 3, title: "Món ăn yêu thích", topic: "Ẩm thực",
    task: "Viết email kể cho bạn nước ngoài về món ăn yêu thích của bạn: món gì, làm từ gì, ăn khi nào và vì sao bạn thích.",
    points: ["Tên món ăn", "Nguyên liệu chính", "Khi nào bạn thường ăn", "Vì sao bạn thích"],
    imageId: "1laSwSANvA68D_qmHbc4uxMCEjFneESZg",
    sample: `Dear Sarah,

I hope you're doing well! I want to tell you about my favorite meal. It's called Pho, a traditional dish from Vietnam. Pho is made with rice noodles, beef or chicken, fresh herbs, and a tasty broth. The broth is cooked slowly with different spices, like ginger and cinnamon, which makes it very special.

I eat Pho about two or three times a week. It's a popular meal here, and people usually eat it for breakfast or lunch. I like Pho because it's warm, healthy, and delicious. You can also add fresh herbs or chili to make it taste even better. I think you will enjoy Pho if you try it.

I hope you get the chance to try it someday!

Best wishes,
[Your name]`,
    phrases: ["It's called ..., a traditional dish from ...", "It is made with ...", "I eat it about ... times a week.", "I think you will enjoy it if you try it."]
  },
  {
    id: 4, title: "Ngôi nhà của tôi", topic: "Nơi sống",
    task: "Viết email tả ngôi nhà của bạn cho bạn nước ngoài: nhà có gì, phòng yêu thích, và hỏi về nhà của bạn ấy.",
    points: ["Loại nhà / số tầng", "Các phòng chính", "Phòng bạn thích nhất và vì sao", "Hỏi về nhà của bạn"],
    imageId: "1_aXWFYUtJxCTxyl9rJRJqoMvvyZBlRyf",
    sample: `Dear [Friend's name],

I hope you're doing well! I want to tell you about my house. It's a cozy house with a nice garden and a small swimming pool. The house has two floors. On the ground floor, there's a big living room, a kitchen, and a dining room. The living room is my favorite part. It's very bright and comfortable, and I often spend time there with my family. We also have a large window that lets in a lot of sunlight.

Upstairs, there are three bedrooms. My room is the biggest, and I love it! It has a large bed, a desk, and a small shelf for my books. The best part of my room is the view from the window. I can see the garden and the sky.

I really like my house because it feels peaceful and comfortable. What about your house? What do you like most about it?

I look forward to hearing about your home.

Best wishes,
[Your name]`,
    phrases: ["It's a cozy house with ...", "On the ground floor, there's ...", "The best part of my room is ...", "What about your house?"]
  },
  {
    id: 5, title: "Kỳ nghỉ hè của tôi", topic: "Du lịch",
    task: "Viết email kể về kỳ nghỉ hè của bạn: đi đâu, thời tiết thế nào, làm gì, kỷ niệm đáng nhớ nhất.",
    points: ["Đi đâu, với ai", "Thời tiết", "Hoạt động", "Kỷ niệm đáng nhớ"],
    imageId: "1K40KFzvEHcHp0w9OpgQAOQrZtoj8efG8",
    sample: `Dear [Friend's name],

I hope you're doing well! I'm happy to hear that you had a great time last summer. I also had a nice summer holiday.

Last summer, I went to the beach with my family. We had a lot of fun. The weather was warm and sunny, so we could do many outdoor activities like swimming, hiking, and sightseeing. One of the best parts of my holiday was playing games on the beach and having a picnic in the park. It was really fun!

I hope you can visit the beach one day. I'm sure you will like it!

I look forward to hearing about your summer holiday too!

Best wishes,
[Your name]`,
    phrases: ["Last summer, I went to ... with ...", "The weather was ... so we could ...", "One of the best parts of my holiday was ...", "I look forward to hearing about your summer holiday too!"]
  },
  {
    id: 6, title: "Cuối tuần của tôi", topic: "Đời sống",
    task: "Viết email kể cho bạn về những việc bạn thường làm vào cuối tuần và hỏi bạn ấy thích làm gì.",
    points: ["Thứ Bảy bạn làm gì", "Chủ nhật bạn làm gì", "Bạn thích nhất điều gì", "Hỏi về cuối tuần của bạn"],
    imageId: "1Q_4VcR-zw4qSkGHKX-P-f7-afXhdWZQJ",
    sample: `Dear [Friend's name],

I hope you're doing well! Thank you for your letter. You asked about my weekends, so here's a little bit about what I usually do.

On weekends, I like to relax and enjoy my free time. I often spend my Saturdays with my friends. Sometimes we go to a local café to chat, and other times we go to the park to play sports. On Sundays, I enjoy staying at home to rest and catch up on my studies or hobbies like reading and drawing.

When I hang out with my friends, I usually enjoy spending time in the park, as we can walk around and have fun together. We also like to visit the mall or go to the movies. I really enjoy these moments because they help me unwind after a busy week.

How about you? What do you like to do on the weekends? Where do you usually spend time with your friends?

Looking forward to hearing from you!

Best wishes,
[Your name]`,
    phrases: ["On weekends, I like to ...", "I often spend my Saturdays with ...", "I really enjoy these moments because ...", "How about you?"]
  },
  {
    id: 7, title: "Ẩm thực đất nước tôi", topic: "Ẩm thực",
    task: "Viết email kể về món ăn truyền thống ở đất nước bạn: kể tên 1-2 món, mô tả nguyên liệu, cách ăn và hỏi bạn ấy về món ăn yêu thích.",
    points: ["Món truyền thống", "Nguyên liệu / cách làm", "Món bạn thích nhất", "Hỏi về món ăn của bạn"],
    imageId: "1bVNmnSQv-nNEvtY6ghLqn5G5rnPr1AIH",
    sample: `Dear Tin,

I hope you are doing well! I want to tell you about the food in my country. One traditional dish is pho, which is a soup with noodles, beef, and herbs. People eat it for breakfast or lunch, and it is very delicious. Another dish is banh mi, a sandwich with meat, vegetables, and sauce. It is very popular in my country.

My favorite meal is com tam, which is rice with grilled pork and often served with pickled vegetables. I also eat fast food sometimes, like pizza or hamburgers, but I prefer homemade food because it is fresher and healthier.

What is your favorite food? Do you eat fast food often?

I look forward to hearing from you!

Best wishes,
[Your name]`,
    phrases: ["One traditional dish is ..., which is ...", "It is very popular in my country.", "My favorite meal is ..., which is ...", "What is your favorite food?"]
  },
  {
    id: 8, title: "Lời khuyên du lịch", topic: "Du lịch",
    task: "Bạn của bạn sẽ đến Việt Nam vào tháng 8. Viết email gợi ý nơi nên đến, thời tiết, chỗ ở và món ăn nên thử.",
    points: ["Nơi nên đến", "Thời tiết và quần áo", "Chỗ ở", "Món ăn nên thử"],
    imageId: "1C2bC_LAZUQXSMgItF-DBeHGImf-vnANR",
    sample: `Dear [Friend's name],

I'm so happy you want to visit my country! In August, I think you should go to Da Nang or Nha Trang. Both places are nice, and there are many cheap hotels near the beach. The weather will be hot, so remember to bring light clothes, sunscreen, and a hat to protect yourself from the sun.

You can find many guesthouses that are affordable but comfortable to stay in. The food is amazing too! You should definitely try the fresh seafood, as it's very tasty and a big part of our culture.

I hope you enjoy your trip! Let me know if you need more information. I'm looking forward to hearing from you soon.

Best wishes,
[Your name]`,
    phrases: ["I think you should go to ...", "Remember to bring ...", "You should definitely try ...", "Let me know if you need more information."]
  },
  {
    id: 9, title: "Lời khuyên giữ dáng", topic: "Sức khỏe",
    task: "Bạn của bạn sắp đi Tây Ban Nha và muốn giữ dáng. Viết email đưa ra lời khuyên về ăn uống, tập luyện và nghỉ ngơi.",
    points: ["Ăn uống lành mạnh", "Bài tập đơn giản", "Uống nước / ngủ đủ", "Lời chúc"],
    imageId: "1Sp-Valjeqo1A2i7LDyhHomkorHUlZYJZ",
    sample: `Dear [Friend's name],

I'm so happy to hear you're excited about your trip to Spain! It sounds like it will be a great adventure. For getting in shape for the beach, here are some tips:

To lose some weight, try eating more fruits, vegetables, and healthy foods like chicken or fish. Avoid eating too much junk food or sweets. Regular exercise is important, so try walking, jogging, or cycling.

You can also do simple workouts to make your muscles stronger, like squats or push-ups. Don't forget to drink lots of water and get enough sleep every night. If you can, take walks on the beach when you get to Spain — it's a fun way to stay active!

I hope this helps, and I'm sure you'll feel great for your trip!

Best wishes,
[Your name]`,
    phrases: ["Here are some tips:", "Try eating more ...", "Avoid eating too much ...", "Don't forget to ...", "I hope this helps!"]
  },
  {
    id: 10, title: "Chuẩn bị hành lý", topic: "Du lịch",
    task: "Bạn của bạn sẽ đến thăm bạn vào mùa hè. Viết email dặn bạn ấy nên mang theo quần áo và đồ dùng gì, và nói bạn sẽ làm gì cùng nhau.",
    points: ["Thời tiết mùa hè", "Quần áo nên mang", "Đồ dùng cần thiết", "Kế hoạch khi gặp nhau"],
    imageId: "1vlv-5rgEwN6hpyUlOPVsknN5LdPRAm3N",
    sample: `Dear [Friend's name],

I am so happy to hear that you are coming to visit me this summer. The weather is hot and sunny, so you should bring light clothes such as T-shirts, shorts, and sandals. Don't forget to bring sunglasses and a hat because we will go to the beach. You can bring a swimsuit and sunscreen. In the evenings, it may be a little cooler, so you can bring a jacket or jeans too.

If you want, you can bring some photos of your family or something special from your country to show me. I cannot wait to spend time with you and show you around my city.

I look forward to seeing you soon.

Best wishes,
[Your name]`,
    phrases: ["The weather is hot and sunny, so you should bring ...", "Don't forget to bring ...", "It may be a little cooler, so ...", "I cannot wait to ..."]
  }
];

/* -------------------------------- Speaking ------------------------------- */
B1.speaking = [
  {
    id: 1, topic: "Accommodation", question: "What sort of accommodation would you most like to live in?",
    ideas: ["A modern apartment in the city centre", "Convenient: near supermarkets, schools, workplace", "Safe: security guards and cameras", "Beautiful view, gym, swimming pool"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about the accommodation I would like to live in.

First, I would most like to live in a modern apartment in the city center because it is very convenient. It is usually close to supermarkets, schools, and my workplace.

Second, I really like the security of an apartment. There are always security guards and cameras, so I feel very safe when I stay there.

Furthermore, living in a high-floor apartment gives me a beautiful view of the city. I can enjoy the fresh air and see the lights at night.

Finally, modern apartments often have extra services like a gym or a swimming pool, which helps me relax after a busy day.

In conclusion, an apartment is my dream home because of its comfort and safety. That is the end of my talk. Thank you for listening.`,
    followups: ["Is an apartment expensive in your city?", "What facilities are important for you?", "Do you prefer living alone or with your family?", "Would you like to live in another country?"],
    phrases: ["I would most like to live in ...", "It is very convenient because ...", "I really like ...", "In conclusion, ..."]
  },
  {
    id: 2, topic: "Friends", question: "Do you prefer to have a lot of friends or just a few close friends?",
    ideas: ["A few close friends understand me", "Less stressful, less time and money", "Quality is more important than quantity", "Share hobbies and support each other"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about my preference for friends.

First, I prefer to have just a few close friends because they really understand my personality. We can share everything and support each other in life.

Second, having a small group of friends is less stressful. I don't have to spend too much time and money going out with many people.

Furthermore, I think quality is more important than quantity. A true friend will always be there when I have problems or feel sad.

Finally, we can focus on our hobbies together, like studying, watching movies, or traveling, which makes our friendship stronger.

In short, I choose to have a few best friends to have a happy and simple life. That is the end of my talk. Thank you for listening.`,
    followups: ["How did you meet your best friend?", "What qualities do you look for in a friend?", "Do you think online friends are real friends?", "How do you keep in touch with your friends?"],
    phrases: ["I prefer to have ...", "They really understand ...", "Quality is more important than quantity.", "In short, ..."]
  },
  {
    id: 3, topic: "Weather", question: "What kind of weather do you like?",
    ideas: ["Cool and cloudy weather", "Comfortable for outdoor activities", "Autumn atmosphere: peaceful, creative", "Easy to choose clothes"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about the weather I like.

First, my favorite kind of weather is cool and cloudy. I feel very comfortable and relaxed when the temperature is not too high.

Second, this weather is perfect for outdoor activities. I can go for a walk, meet my friends, or go shopping without feeling tired or sweaty.

Furthermore, I love the autumn atmosphere. It is very peaceful and makes me feel more creative in my studies.

Finally, I find it very easy to choose clothes in cool weather. I can wear my favorite jackets or hoodies and feel very confident.

In conclusion, cool weather always makes me feel happy and energetic. That is the end of my talk. Thank you for listening.`,
    followups: ["What is the weather like in your city?", "How does weather affect your mood?", "Do you prefer hot or cold weather?", "What do you do on rainy days?"],
    phrases: ["My favorite kind of weather is ...", "I feel ... when ...", "It is perfect for ...", "In conclusion, ..."]
  },
  {
    id: 4, topic: "Celebrity", question: "Who is your favorite celebrity in your country?",
    ideas: ["Son Tung MTP — famous pop singer", "Talented music, catchy songs", "Hardworking, high-quality performances", "Style icon, confident personality"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about my favorite celebrity.

First, my favorite celebrity is Son Tung MTP, who is a very famous pop singer in Vietnam.

Second, I really like his talented music. His songs are very catchy and I listen to them every day.

Furthermore, he is a very hardworking person. He always tries his best to give the audience high-quality performances.

Finally, he is a style icon for many young people. I love the way he dresses and his confident personality.

In conclusion, Son Tung MTP is my favorite celebrity because of his talent and passion. That is the end of my talk. Thank you for listening.`,
    followups: ["Why is this person famous?", "Would you like to meet him/her? Why?", "Do celebrities have a good influence on young people?", "What makes a good celebrity?"],
    phrases: ["My favorite celebrity is ..., who is ...", "I really like ... because ...", "He/She is a ... person.", "In conclusion, ..."]
  },
  {
    id: 5, topic: "TV programmes", question: "What television programs are popular in your country?",
    ideas: ["Reality shows — Running Man Vietnam", "Game shows with celebrities and prizes", "Evening news at 7 PM", "Music programs and live performances"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about popular television programs in my country.

First, reality shows are very popular, such as "Running Man Vietnam". They are very funny and help people relax.

Second, many people love watching game shows. These programs often have famous celebrities and exciting prizes.

Furthermore, the evening news at 7 PM is a daily habit for many families. It helps us stay updated on what is happening.

Finally, music programs are also popular because Vietnamese people really love singing and watching live performances.

In conclusion, television programs in Vietnam are very diverse and entertaining. That is the end of my talk. Thank you for listening.`,
    followups: ["What kind of TV programs do you watch?", "Do you watch TV alone or with your family?", "Do young people watch TV as much as before?", "Do you prefer watching TV or videos online?"],
    phrases: ["... are very popular, such as ...", "They help people relax.", "It is a daily habit for many families.", "In conclusion, ..."]
  },
  {
    id: 6, topic: "Diet", question: "Do you think you have a balanced diet?",
    ideas: ["Fairly balanced: meat, fish, vegetables", "Fruits provide vitamins", "Drink water, avoid sugary drinks", "Limit fast food"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about my diet.

First, I think I have a fairly balanced diet. I try to eat a variety of foods like meat, fish, and vegetables every day.

Second, I eat a lot of fruits such as apples and oranges because they provide many vitamins for my body.

Furthermore, I drink plenty of water and avoid drinking too many sugary drinks like soda or milk tea.

Finally, I try to limit fast food because it is not good for my health, although I sometimes eat it on weekends.

In conclusion, a balanced diet is very important to stay healthy and full of energy. That is the end of my talk. Thank you for listening.`,
    followups: ["What is your favorite healthy food?", "Do you cook at home?", "Why do many young people eat fast food?", "How can people improve their diet?"],
    phrases: ["I try to eat a variety of ...", "It provides many vitamins.", "I avoid ...", "In conclusion, ..."]
  },
  {
    id: 7, topic: "Jobs", question: "What do you think makes a job interesting?",
    ideas: ["Doing what you love", "Good salary and motivation", "Friendly colleagues", "Chances to learn new things"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about what makes a job interesting.

First, I think an interesting job is a job that we love. When you like your work, you will feel happy every day.

Second, a good salary is important. It helps you pay for your life and motivates you to work harder.

Furthermore, friendly colleagues make a job better. Working with nice people makes the environment comfortable and fun.

Finally, a job is interesting when you can learn new things. It helps you develop your skills and become better.

In conclusion, I think passion, money, and good people are the things that make a job interesting. That is the end of my talk. Thank you for listening.`,
    followups: ["What job would you like to do in the future?", "Is salary the most important thing?", "Would you like to work from home?", "What is a difficult part of your job/study?"],
    phrases: ["I think ... is a job that ...", "It motivates me to ...", "Furthermore, ...", "In conclusion, ..."]
  },
  {
    id: 8, topic: "Learning", question: "What's something new you want to study or develop?",
    ideas: ["Learn Chinese — popular language", "Good for future career", "Travel to China and understand culture", "Become more confident"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about something new I want to study.

First, I really want to learn how to speak Chinese. It is a very popular language in the world now.

Second, learning a new language helps me find a good job in the future. Many companies need people who know Chinese.

Furthermore, I want to travel to China. If I know the language, I can talk to local people and understand their culture.

Finally, studying something new makes me feel more confident. It is a good way to improve myself every day.

In conclusion, learning Chinese is my goal because it is useful for my career and travel. That is the end of my talk. Thank you for listening.`,
    followups: ["Why do you want to learn this?", "Is it difficult to learn a new language?", "How do you plan to study it?", "What skill would you like to improve?"],
    phrases: ["I really want to learn ...", "It helps me ...", "If I ..., I can ...", "In conclusion, ..."]
  },
  {
    id: 9, topic: "Holidays", question: "Do you prefer to travel or stay at home during holiday periods? Why?",
    ideas: ["Travel to relax after studying", "Visit new places, take photos", "Enjoy local food", "Spend time with family and friends"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about my preference during holidays.

First, I prefer to travel during holidays. It is the best time for me to relax after a long time of studying.

Second, traveling allows me to visit new places. I love seeing beautiful landscapes and taking many photos.

Furthermore, I can enjoy delicious food in different cities. Each place has its own special dishes that I want to try.

Finally, traveling with my family or friends is very fun. We can talk, play games, and have great memories together.

In conclusion, I prefer traveling to staying at home because I love exploring new things with my loved ones. That is the end of my talk. Thank you for listening.`,
    followups: ["Where did you go for your last holiday?", "Do you prefer traveling alone or with others?", "What do you usually prepare before a trip?", "Is traveling expensive in Vietnam?"],
    phrases: ["I prefer to travel because ...", "It is the best time to ...", "I love ...", "In conclusion, ..."]
  },
  {
    id: 10, topic: "Sports", question: "Do you prefer team sports or individual sports?",
    ideas: ["Team sports, especially football", "Improve teamwork skills", "Make new friends", "Reduce stress"],
    sample: `Good morning/afternoon teacher. My name is [Name]. Today I will talk about my favorite type of sports.

First, I prefer team sports, especially football. It is very exciting to play with other people.

Second, team sports help me improve teamwork skills. We need to cooperate and help each other to win the game.

Furthermore, playing in a team is a great way to make new friends. We can share our passion and talk after the match.

Finally, it helps me reduce stress. Shouting and running with teammates makes me feel very energetic and happy.

In conclusion, I like team sports more than individual sports because of the fun and the connection with others. That is the end of my talk. Thank you for listening.`,
    followups: ["How often do you play sports?", "What sport is popular in your country?", "Do you prefer watching or playing sports?", "How can sports help students?"],
    phrases: ["I prefer team sports, especially ...", "It helps me improve ...", "It is a great way to ...", "In conclusion, ..."]
  }
];

/* -------------------------------- Vocabulary ----------------------------- */
B1.vocab = [
  { id: 1, word: "curriculum", pos: "n.", ipa: "/kəˈrɪkjələm/", vi: "chương trình học", topic: "Education", example: "The school has a new English curriculum." },
  { id: 2, word: "assignment", pos: "n.", ipa: "/əˈsaɪnmənt/", vi: "bài tập được giao", topic: "Education", example: "I have to finish my assignment before Friday." },
  { id: 3, word: "lecture", pos: "n.", ipa: "/ˈlektʃə(r)/", vi: "bài giảng", topic: "Education", example: "The lecture was about climate change." },
  { id: 4, word: "revise", pos: "v.", ipa: "/rɪˈvaɪz/", vi: "ôn tập", topic: "Education", example: "I revise vocabulary every evening." },
  { id: 5, word: "qualification", pos: "n.", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", vi: "bằng cấp, chứng chỉ", topic: "Education", example: "She has a qualification in teaching English." },
  { id: 6, word: "compulsory", pos: "adj.", ipa: "/kəmˈpʌlsəri/", vi: "bắt buộc", topic: "Education", example: "English is a compulsory subject at school." },
  { id: 7, word: "scholarship", pos: "n.", ipa: "/ˈskɒləʃɪp/", vi: "học bổng", topic: "Education", example: "He won a scholarship to study abroad." },
  { id: 8, word: "vocational", pos: "adj.", ipa: "/vəʊˈkeɪʃənl/", vi: "thuộc dạy nghề", topic: "Education", example: "Vocational training helps students find jobs." },

  { id: 9, word: "salary", pos: "n.", ipa: "/ˈsæləri/", vi: "mức lương", topic: "Work", example: "The job offers a good salary." },
  { id: 10, word: "colleague", pos: "n.", ipa: "/ˈkɒliːɡ/", vi: "đồng nghiệp", topic: "Work", example: "My colleagues are friendly and helpful." },
  { id: 11, word: "promotion", pos: "n.", ipa: "/prəˈməʊʃn/", vi: "sự thăng chức", topic: "Work", example: "She got a promotion after two years." },
  { id: 12, word: "deadline", pos: "n.", ipa: "/ˈdedlaɪn/", vi: "hạn chót", topic: "Work", example: "We must meet the deadline for the project." },
  { id: 13, word: "apply", pos: "v.", ipa: "/əˈplaɪ/", vi: "ứng tuyển", topic: "Work", example: "I want to apply for a part-time job." },
  { id: 14, word: "interview", pos: "n.", ipa: "/ˈɪntəvjuː/", vi: "buổi phỏng vấn", topic: "Work", example: "She was nervous before the job interview." },
  { id: 15, word: "experienced", pos: "adj.", ipa: "/ɪkˈspɪəriənst/", vi: "có kinh nghiệm", topic: "Work", example: "They need an experienced teacher." },
  { id: 16, word: "retire", pos: "v.", ipa: "/rɪˈtaɪə(r)/", vi: "nghỉ hưu", topic: "Work", example: "My father will retire next year." },

  { id: 17, word: "destination", pos: "n.", ipa: "/ˌdestɪˈneɪʃn/", vi: "điểm đến", topic: "Travel", example: "Da Nang is a popular tourist destination." },
  { id: 18, word: "accommodation", pos: "n.", ipa: "/əˌkɒməˈdeɪʃn/", vi: "chỗ ở", topic: "Travel", example: "We booked cheap accommodation near the beach." },
  { id: 19, word: "itinerary", pos: "n.", ipa: "/aɪˈtɪnərəri/", vi: "lịch trình", topic: "Travel", example: "Our itinerary includes three cities." },
  { id: 20, word: "departure", pos: "n.", ipa: "/dɪˈpɑːtʃə(r)/", vi: "sự khởi hành", topic: "Travel", example: "The departure time is 8 a.m." },
  { id: 21, word: "luggage", pos: "n.", ipa: "/ˈlʌɡɪdʒ/", vi: "hành lý", topic: "Travel", example: "You can bring one piece of luggage." },
  { id: 22, word: "souvenir", pos: "n.", ipa: "/ˌsuːvəˈnɪə(r)/", vi: "quà lưu niệm", topic: "Travel", example: "I bought a small souvenir for my sister." },
  { id: 23, word: "sightseeing", pos: "n.", ipa: "/ˈsaɪtsiːɪŋ/", vi: "việc tham quan", topic: "Travel", example: "We went sightseeing in the old town." },
  { id: 24, word: "abroad", pos: "adv.", ipa: "/əˈbrɔːd/", vi: "ở nước ngoài", topic: "Travel", example: "She wants to study abroad next year." },

  { id: 25, word: "nutritious", pos: "adj.", ipa: "/njuˈtrɪʃəs/", vi: "bổ dưỡng", topic: "Health", example: "Vegetables are nutritious and cheap." },
  { id: 26, word: "symptom", pos: "n.", ipa: "/ˈsɪmptəm/", vi: "triệu chứng", topic: "Health", example: "A headache is a common symptom of stress." },
  { id: 27, word: "prescription", pos: "n.", ipa: "/prɪˈskrɪpʃn/", vi: "đơn thuốc", topic: "Health", example: "The doctor gave me a prescription for medicine." },
  { id: 28, word: "recover", pos: "v.", ipa: "/rɪˈkʌvə(r)/", vi: "hồi phục", topic: "Health", example: "It took him a week to recover from the flu." },
  { id: 29, word: "fitness", pos: "n.", ipa: "/ˈfɪtnəs/", vi: "sự khỏe khoắn", topic: "Health", example: "Walking is good for your fitness." },
  { id: 30, word: "stress", pos: "n.", ipa: "/stres/", vi: "căng thẳng", topic: "Health", example: "Too much stress is bad for your health." },
  { id: 31, word: "allergy", pos: "n.", ipa: "/ˈælədʒi/", vi: "dị ứng", topic: "Health", example: "He has an allergy to seafood." },
  { id: 32, word: "energetic", pos: "adj.", ipa: "/ˌenəˈdʒetɪk/", vi: "tràn đầy năng lượng", topic: "Health", example: "I feel energetic after a good sleep." },

  { id: 33, word: "pollution", pos: "n.", ipa: "/pəˈluːʃn/", vi: "ô nhiễm", topic: "Environment", example: "Air pollution is a serious problem in big cities." },
  { id: 34, word: "recycle", pos: "v.", ipa: "/ˌriːˈsaɪkl/", vi: "tái chế", topic: "Environment", example: "We should recycle plastic bottles." },
  { id: 35, word: "renewable", pos: "adj.", ipa: "/rɪˈnjuːəbl/", vi: "tái tạo", topic: "Environment", example: "Solar energy is a renewable source." },
  { id: 36, word: "climate", pos: "n.", ipa: "/ˈklaɪmət/", vi: "khí hậu", topic: "Environment", example: "The climate here is hot and humid." },
  { id: 37, word: "endangered", pos: "adj.", ipa: "/ɪnˈdeɪndʒəd/", vi: "có nguy cơ tuyệt chủng", topic: "Environment", example: "Many endangered animals live in this forest." },
  { id: 38, word: "deforestation", pos: "n.", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", vi: "nạn phá rừng", topic: "Environment", example: "Deforestation destroys animal habitats." },
  { id: 39, word: "sustainable", pos: "adj.", ipa: "/səˈsteɪnəbl/", vi: "bền vững", topic: "Environment", example: "We need sustainable solutions for the future." },
  { id: 40, word: "conserve", pos: "v.", ipa: "/kənˈsɜːv/", vi: "bảo tồn, tiết kiệm", topic: "Environment", example: "We should conserve water and electricity." },

  { id: 41, word: "device", pos: "n.", ipa: "/dɪˈvaɪs/", vi: "thiết bị", topic: "Technology", example: "A smartphone is a useful device." },
  { id: 42, word: "application", pos: "n.", ipa: "/ˌæplɪˈkeɪʃn/", vi: "ứng dụng", topic: "Technology", example: "This application helps you learn English." },
  { id: 43, word: "browse", pos: "v.", ipa: "/braʊz/", vi: "lướt, duyệt", topic: "Technology", example: "I often browse the internet at night." },
  { id: 44, word: "download", pos: "v.", ipa: "/ˌdaʊnˈləʊd/", vi: "tải xuống", topic: "Technology", example: "You can download the file for free." },
  { id: 45, word: "password", pos: "n.", ipa: "/ˈpɑːswɜːd/", vi: "mật khẩu", topic: "Technology", example: "Don't share your password with anyone." },
  { id: 46, word: "social media", pos: "n.", ipa: "/ˌsəʊʃl ˈmiːdiə/", vi: "mạng xã hội", topic: "Technology", example: "Many teenagers spend hours on social media." },
  { id: 47, word: "digital", pos: "adj.", ipa: "/ˈdɪdʒɪtl/", vi: "kỹ thuật số", topic: "Technology", example: "We live in a digital age." },
  { id: 48, word: "convenient", pos: "adj.", ipa: "/kənˈviːniənt/", vi: "tiện lợi", topic: "Technology", example: "Online shopping is very convenient." },

  { id: 49, word: "reliable", pos: "adj.", ipa: "/rɪˈlaɪəbl/", vi: "đáng tin cậy", topic: "Relationships", example: "A good friend is someone you can rely on." },
  { id: 50, word: "sympathetic", pos: "adj.", ipa: "/ˌsɪmpəˈθetɪk/", vi: "thông cảm", topic: "Relationships", example: "She was very sympathetic when I lost my job." },
  { id: 51, word: "generous", pos: "adj.", ipa: "/ˈdʒenərəs/", vi: "hào phóng", topic: "Relationships", example: "He is generous with his time and money." },
  { id: 52, word: "argument", pos: "n.", ipa: "/ˈɑːɡjumənt/", vi: "cuộc tranh cãi", topic: "Relationships", example: "They had an argument about money." },
  { id: 53, word: "compliment", pos: "n.", ipa: "/ˈkɒmplɪmənt/", vi: "lời khen", topic: "Relationships", example: "She gave me a compliment on my dress." },
  { id: 54, word: "acquaintance", pos: "n.", ipa: "/əˈkweɪntəns/", vi: "người quen", topic: "Relationships", example: "He is an acquaintance from work." },
  { id: 55, word: "close-knit", pos: "adj.", ipa: "/ˌkləʊs ˈnɪt/", vi: "gắn bó", topic: "Relationships", example: "We are a close-knit family." },
  { id: 56, word: "supportive", pos: "adj.", ipa: "/səˈpɔːtɪv/", vi: "hay hỗ trợ", topic: "Relationships", example: "My parents are very supportive of my studies." },

  { id: 57, word: "routine", pos: "n.", ipa: "/ruːˈtiːn/", vi: "thói quen hằng ngày", topic: "Daily life", example: "Exercise is part of my daily routine." },
  { id: 58, word: "commute", pos: "v.", ipa: "/kəˈmjuːt/", vi: "đi lại (đi làm/học)", topic: "Daily life", example: "I commute to school by bus." },
  { id: 59, word: "chore", pos: "n.", ipa: "/tʃɔː(r)/", vi: "việc nhà", topic: "Daily life", example: "Washing dishes is my least favorite chore." },
  { id: 60, word: "leisure", pos: "n.", ipa: "/ˈleʒə(r)/", vi: "thời gian rảnh", topic: "Daily life", example: "What do you do in your leisure time?" },
  { id: 61, word: "habit", pos: "n.", ipa: "/ˈhæbɪt/", vi: "thói quen", topic: "Daily life", example: "Reading before bed is a good habit." },
  { id: 62, word: "schedule", pos: "n.", ipa: "/ˈʃedjuːl/", vi: "lịch trình", topic: "Daily life", example: "My schedule is very busy this week." },
  { id: 63, word: "exhausted", pos: "adj.", ipa: "/ɪɡˈzɔːstɪd/", vi: "kiệt sức", topic: "Daily life", example: "I felt exhausted after the exam." },
  { id: 64, word: "budget", pos: "n.", ipa: "/ˈbʌdʒɪt/", vi: "ngân sách", topic: "Daily life", example: "We need to plan our monthly budget." },

  { id: 65, word: "recipe", pos: "n.", ipa: "/ˈresəpi/", vi: "công thức nấu ăn", topic: "Food", example: "This is my grandmother's recipe for soup." },
  { id: 66, word: "ingredient", pos: "n.", ipa: "/ɪnˈɡriːdiənt/", vi: "nguyên liệu", topic: "Food", example: "Fresh herbs are an important ingredient." },
  { id: 67, word: "delicious", pos: "adj.", ipa: "/dɪˈlɪʃəs/", vi: "ngon", topic: "Food", example: "The pho was absolutely delicious." },
  { id: 68, word: "spicy", pos: "adj.", ipa: "/ˈspaɪsi/", vi: "cay", topic: "Food", example: "I love spicy food, but my sister doesn't." },
  { id: 69, word: "vegetarian", pos: "n.", ipa: "/ˌvedʒəˈteəriən/", vi: "người ăn chay", topic: "Food", example: "The restaurant has many vegetarian dishes." },
  { id: 70, word: "portion", pos: "n.", ipa: "/ˈpɔːʃn/", vi: "khẩu phần", topic: "Food", example: "The portions here are very large." },
  { id: 71, word: "takeaway", pos: "n.", ipa: "/ˈteɪkəweɪ/", vi: "đồ ăn mang về", topic: "Food", example: "We ordered a takeaway because we were tired." },
  { id: 72, word: "specialty", pos: "n.", ipa: "/ˈspeʃəlti/", vi: "đặc sản", topic: "Food", example: "Pho is a specialty of Hanoi." },

  { id: 73, word: "performance", pos: "n.", ipa: "/pəˈfɔːməns/", vi: "buổi biểu diễn", topic: "Entertainment", example: "The performance lasted two hours." },
  { id: 74, word: "audience", pos: "n.", ipa: "/ˈɔːdiəns/", vi: "khán giả", topic: "Entertainment", example: "The audience clapped loudly at the end." },
  { id: 75, word: "plot", pos: "n.", ipa: "/plɒt/", vi: "cốt truyện", topic: "Entertainment", example: "The film has an interesting plot." },
  { id: 76, word: "hilarious", pos: "adj.", ipa: "/hɪˈleəriəs/", vi: "vô cùng buồn cười", topic: "Entertainment", example: "The comedy show was hilarious." },
  { id: 77, word: "entertaining", pos: "adj.", ipa: "/ˌentəˈteɪnɪŋ/", vi: "giải trí", topic: "Entertainment", example: "It was an entertaining movie for the whole family." },
  { id: 78, word: "broadcast", pos: "v.", ipa: "/ˈbrɔːdkɑːst/", vi: "phát sóng", topic: "Entertainment", example: "The match will be broadcast live." },
  { id: 79, word: "celebrity", pos: "n.", ipa: "/səˈlebrəti/", vi: "người nổi tiếng", topic: "Entertainment", example: "Many celebrities attended the event." },
  { id: 80, word: "review", pos: "n.", ipa: "/rɪˈvjuː/", vi: "bài đánh giá", topic: "Entertainment", example: "I read a good review of the new film." },

  { id: 81, word: "facility", pos: "n.", ipa: "/fəˈsɪləti/", vi: "cơ sở vật chất", topic: "City life", example: "The area has excellent sports facilities." },
  { id: 82, word: "traffic jam", pos: "n.", ipa: "/ˈtræfɪk dʒæm/", vi: "tắc đường", topic: "City life", example: "I was late because of a traffic jam." },
  { id: 83, word: "pedestrian", pos: "n.", ipa: "/pəˈdestriən/", vi: "người đi bộ", topic: "City life", example: "This street is only for pedestrians." },
  { id: 84, word: "suburb", pos: "n.", ipa: "/ˈsʌbɜːb/", vi: "vùng ngoại ô", topic: "City life", example: "They live in a quiet suburb of the city." },
  { id: 85, word: "public transport", pos: "n.", ipa: "/ˌpʌblɪk ˈtrænspɔːt/", vi: "giao thông công cộng", topic: "City life", example: "Public transport is cheap and convenient." },
  { id: 86, word: "landmark", pos: "n.", ipa: "/ˈlændmɑːk/", vi: "địa danh nổi tiếng", topic: "City life", example: "The tower is a famous landmark." },
  { id: 87, word: "neighbourhood", pos: "n.", ipa: "/ˈneɪbəhʊd/", vi: "khu phố", topic: "City life", example: "Our neighbourhood is friendly and safe." },
  { id: 88, word: "crowded", pos: "adj.", ipa: "/ˈkraʊdɪd/", vi: "đông đúc", topic: "City life", example: "The market is always crowded on Sundays." },

  { id: 89, word: "landscape", pos: "n.", ipa: "/ˈlændskeɪp/", vi: "phong cảnh", topic: "Nature", example: "The landscape here is breathtaking." },
  { id: 90, word: "valley", pos: "n.", ipa: "/ˈvæli/", vi: "thung lũng", topic: "Nature", example: "The village is located in a green valley." },
  { id: 91, word: "waterfall", pos: "n.", ipa: "/ˈwɔːtəfɔːl/", vi: "thác nước", topic: "Nature", example: "We swam near the waterfall." },
  { id: 92, word: "breathtaking", pos: "adj.", ipa: "/ˈbreθteɪkɪŋ/", vi: "đẹp đến ngỡ ngàng", topic: "Nature", example: "The view from the top was breathtaking." },
  { id: 93, word: "wildlife", pos: "n.", ipa: "/ˈwaɪldlaɪf/", vi: "động vật hoang dã", topic: "Nature", example: "The park protects local wildlife." },
  { id: 94, word: "hike", pos: "v.", ipa: "/haɪk/", vi: "đi bộ đường dài", topic: "Nature", example: "We plan to hike in the mountains." },
  { id: 95, word: "scenery", pos: "n.", ipa: "/ˈsiːnəri/", vi: "cảnh vật", topic: "Nature", example: "The train journey has beautiful scenery." },
  { id: 96, word: "adventure", pos: "n.", ipa: "/ədˈventʃə(r)/", vi: "cuộc phiêu lưu", topic: "Nature", example: "Our trip to the cave was a real adventure." }
];

/* ------------------------------ Reading sets ----------------------------- */
B1.reading = [
  {
    id: 1,
    title: "Learning English online",
    level: "B1",
    passage: `More and more students in Vietnam are learning English online. In the past, most people went to a language centre and studied with a teacher and a group of classmates. Today, however, a laptop or a smartphone is enough to join a lesson from home.

Online learning has several advantages. First, it saves time and money because students do not have to travel. Second, learners can study at their own pace. They can watch a video again, pause it, or look up a new word immediately. Some apps also give instant feedback on pronunciation and grammar.

However, online learning is not perfect. Some students find it difficult to concentrate at home. They may check social media or talk to their family during the lesson. In addition, they do not get much chance to speak English with other learners. For this reason, many teachers now use group activities and online discussions to keep students active.

In my opinion, online learning is a useful tool, but it works best when students are disciplined and when they also practise speaking with other people. A mixture of online lessons and face-to-face classes may be the best choice.`,
    questions: [
      { q: "What is the main idea of the passage?", options: ["Online English learning has both benefits and challenges.", "Language centres are no longer useful.", "Students should not use smartphones.", "Online learning is always better than face-to-face learning."], answer: 0, explain: "Bài đọc nêu cả ưu điểm và hạn chế của việc học online." },
      { q: "According to the passage, what is ONE advantage of online learning?", options: ["It is always free.", "It saves time and money.", "It replaces teachers completely.", "It helps students make more friends."], answer: 1, explain: "Đoạn 2: 'it saves time and money because students do not have to travel'." },
      { q: "What problem may students have when studying at home?", options: ["They cannot find a laptop.", "They have too many classmates.", "They find it hard to concentrate.", "They must travel a long way."], answer: 2, explain: "Đoạn 3: 'Some students find it difficult to concentrate at home'." },
      { q: "Why do many teachers use group activities online?", options: ["To make lessons shorter", "To help students stay active", "To test new software", "To reduce the number of students"], answer: 1, explain: "Giáo viên dùng hoạt động nhóm để giữ học viên chủ động ('keep students active')." },
      { q: "What does the writer suggest at the end?", options: ["Students should stop learning online.", "Online lessons should be longer.", "A mix of online and face-to-face learning is best.", "Teachers should give less homework."], answer: 2, explain: "Câu cuối: 'A mixture of online lessons and face-to-face classes may be the best choice.'" }
    ]
  },
  {
    id: 2,
    title: "A weekend in Da Nang",
    level: "B1",
    passage: `Last month, my family spent a weekend in Da Nang. We travelled by train because my mother does not like flying. The journey took about fourteen hours, but we enjoyed watching the countryside through the window.

On the first day, we visited the beach early in the morning. The water was clean and the sand was soft. After breakfast, we went to the Marble Mountains. There were many steps, so my father decided to stay at the bottom and drink coffee. My sister and I climbed to the top and took a lot of photos.

In the evening, we walked along the Han River and tried local seafood. The food was fresh and not too expensive. The next day, we rented motorbikes and drove to Hoi An. The old town was beautiful, with colourful lanterns and narrow streets. We bought some souvenirs and ate cao lau, a special dish of the area.

The weekend was short, but we had a wonderful time. I would love to go back next summer and stay longer.`,
    questions: [
      { q: "How did the family travel to Da Nang?", options: ["By plane", "By train", "By bus", "By car"], answer: 1, explain: "Đoạn 1: 'We travelled by train'." },
      { q: "Why did the father stay at the bottom of the Marble Mountains?", options: ["He was tired of taking photos.", "He wanted to drink coffee with friends.", "There were many steps.", "He did not like the view."], answer: 2, explain: "Đoạn 2: 'There were many steps, so my father decided to stay at the bottom'." },
      { q: "What did the family do on the first evening?", options: ["They visited Hoi An.", "They climbed a mountain.", "They walked along the river and ate seafood.", "They went shopping for lanterns."], answer: 2, explain: "Đoạn 3: 'In the evening, we walked along the Han River and tried local seafood'." },
      { q: "What is cao lau?", options: ["A type of lantern", "A special dish of the area", "A kind of souvenir", "A boat tour"], answer: 1, explain: "Đoạn 3: 'cao lau, a special dish of the area'." },
      { q: "What does the writer want to do next summer?", options: ["Visit Hoi An again", "Travel by plane", "Stay longer in Da Nang", "Climb the mountain again"], answer: 2, explain: "Câu cuối: 'I would love to go back next summer and stay longer'." }
    ]
  }
];

/* ------------------------------ Grammar quiz ----------------------------- */
B1.grammar = [
  { id: 1, q: "If it ______ tomorrow, we will cancel the picnic.", options: ["rains", "will rain", "rained", "is raining"], answer: 0, explain: "Câu điều kiện loại 1: If + S + V(s/es), S + will + V.", topic: "Điều kiện" },
  { id: 2, q: "She has lived in Hanoi ______ 2019.", options: ["for", "since", "in", "at"], answer: 1, explain: "since + mốc thời gian; for + khoảng thời gian.", topic: "Thì" },
  { id: 3, q: "This is the most interesting book I ______ ever read.", options: ["have", "had", "has", "am"], answer: 0, explain: "I + have + ever + V3 trong thì hiện tại hoàn thành.", topic: "Thì" },
  { id: 4, q: "The letter ______ by my sister yesterday.", options: ["wrote", "was written", "is written", "writes"], answer: 1, explain: "Bị động quá khứ đơn: was/were + V3/ed.", topic: "Bị động" },
  { id: 5, q: "He asked me ______ I had finished my homework.", options: ["that", "if", "what", "which"], answer: 1, explain: "Câu hỏi Yes/No tường thuật dùng if/whether.", topic: "Tường thuật" },
  { id: 6, q: "My brother is good ______ playing football.", options: ["in", "on", "at", "for"], answer: 2, explain: "be good at + V-ing.", topic: "Giới từ" },
  { id: 7, q: "You ______ smoke here. It is a hospital.", options: ["mustn't", "needn't", "don't have to", "shouldn't have"], answer: 0, explain: "mustn't = không được phép.", topic: "Động từ khuyết thiếu" },
  { id: 8, q: "The girl ______ is sitting next to me is my cousin.", options: ["which", "who", "whom", "whose"], answer: 1, explain: "who thay cho người làm chủ ngữ.", topic: "Mệnh đề quan hệ" },
  { id: 9, q: "It is ______ cold to go swimming today.", options: ["enough", "too", "so", "such"], answer: 1, explain: "too + adj + to V: quá ... để làm gì.", topic: "too / enough" },
  { id: 10, q: "We arrived ______ the airport at 6 a.m.", options: ["at", "in", "on", "to"], answer: 0, explain: "arrive at + địa điểm nhỏ (airport, station...).", topic: "Giới từ" },
  { id: 11, q: "She suggested ______ to the cinema.", options: ["go", "going", "to go", "went"], answer: 1, explain: "suggest + V-ing.", topic: "Danh động từ" },
  { id: 12, q: "I wish I ______ more time to travel.", options: ["have", "had", "will have", "am having"], answer: 1, explain: "Câu ước không có thật ở hiện tại: wish + S + V2/ed.", topic: "Câu ước" },
  { id: 13, q: "The weather was ______ that we stayed at home.", options: ["so bad", "such bad", "too bad", "bad enough"], answer: 0, explain: "so + adj + that + mệnh đề.", topic: "So / such" },
  { id: 14, q: "He ______ in this company for five years before he moved to London.", options: ["worked", "has worked", "had worked", "works"], answer: 2, explain: "Hành động xảy ra trước một hành động quá khứ khác: had + V3.", topic: "Thì" },
  { id: 15, q: "Would you mind ______ the window?", options: ["open", "opening", "to open", "opened"], answer: 1, explain: "Would you mind + V-ing?", topic: "Danh động từ" },
  { id: 16, q: "The test was ______ difficult for most students.", options: ["too", "enough", "such", "so much"], answer: 0, explain: "too + adj + for O + to V.", topic: "too / enough" },
  { id: 17, q: "Neither my brother ______ my sister likes coffee.", options: ["or", "nor", "and", "but"], answer: 1, explain: "Neither ... nor ...", topic: "Liên từ" },
  { id: 18, q: "She speaks English ______ than her brother.", options: ["fluent", "more fluent", "more fluently", "most fluently"], answer: 2, explain: "So sánh hơn với trạng từ dài: more + adv + than.", topic: "So sánh" },
  { id: 19, q: "If I ______ you, I would apologize.", options: ["am", "was", "were", "will be"], answer: 2, explain: "Câu điều kiện loại 2: If I were you...", topic: "Điều kiện" },
  { id: 20, q: "The book ______ I borrowed from the library is very useful.", options: ["who", "where", "which", "whose"], answer: 2, explain: "which thay cho vật làm tân ngữ.", topic: "Mệnh đề quan hệ" },
  { id: 21, q: "By the time we got to the station, the train ______.", options: ["left", "has left", "had left", "leaves"], answer: 2, explain: "By the time + V2, S + had + V3.", topic: "Thì" },
  { id: 22, q: "He is used to ______ up early.", options: ["get", "getting", "got", "to get"], answer: 1, explain: "be used to + V-ing: quen với việc gì.", topic: "used to" },
  { id: 23, q: "There is ______ sugar in the bowl. We need more.", options: ["a few", "few", "a little", "little"], answer: 3, explain: "little + danh từ không đếm được = rất ít (nghĩa phủ định).", topic: "Lượng từ" },
  { id: 24, q: "The teacher told us ______ noise in class.", options: ["not make", "not to make", "don't make", "to not making"], answer: 1, explain: "tell + O + not to V.", topic: "Tường thuật" },
  { id: 25, q: "This is the restaurant ______ we had dinner last night.", options: ["which", "who", "where", "when"], answer: 2, explain: "where thay cho nơi chốn.", topic: "Mệnh đề quan hệ" },
  { id: 26, q: "She was ______ tired that she fell asleep immediately.", options: ["such", "so", "too", "enough"], answer: 1, explain: "so + adj + that + mệnh đề.", topic: "So / such" },
  { id: 27, q: "I look forward to ______ from you soon.", options: ["hear", "hearing", "heard", "be heard"], answer: 1, explain: "look forward to + V-ing.", topic: "Danh động từ" },
  { id: 28, q: "If she ______ harder, she would have passed the exam.", options: ["studied", "had studied", "studies", "would study"], answer: 1, explain: "Câu điều kiện loại 3: If + had + V3.", topic: "Điều kiện" },
  { id: 29, q: "The room ______ every morning.", options: ["cleans", "is cleaned", "cleaned", "is cleaning"], answer: 1, explain: "Bị động hiện tại đơn: am/is/are + V3/ed.", topic: "Bị động" },
  { id: 30, q: "My father ______ smoking two years ago.", options: ["gives up", "gave up", "give up", "has given up"], answer: 1, explain: "two years ago → quá khứ đơn: gave up.", topic: "Thì" }
];

/* ------------------------------- Materials ------------------------------- */
const DRIVE_FILE = (id) => `https://drive.google.com/file/d/${id}/view`;
const DRIVE_THUMB = (id, w) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w || 1200}`;

B1.materials = [
  { id: "structure", title: "Cấu trúc đề thi B1", type: "PDF", icon: "file", desc: "4 kỹ năng, thời gian, số câu, thang điểm và điều kiện đạt.", link: DRIVE_FILE("1sgBbAMh98fnnPpMPv32IHC8-s9Fxq6hd"), tag: "Đề thi" },
  { id: "criteria", title: "Tiêu chí chấm Writing & Speaking", type: "PDF", icon: "file", desc: "Band điểm chi tiết cho kỹ năng Viết và Nói.", link: DRIVE_FILE("1VnK2VTz2GBDvp49wC5XVmRQLGz23TCY6"), tag: "Đề thi" },
  { id: "rules", title: "Quy định lớp học TTNN", type: "PDF", icon: "file", desc: "Nội quy lớp học tại Trung tâm Ngoại ngữ VHU.", link: DRIVE_FILE("1vbgY5HJxs2CxjbLHXEJjkUFRrCXRX_OI"), tag: "Thông tin" },
  { id: "notice", title: "SV phải xem — Dặn dò quan trọng", type: "JPG", icon: "image", desc: "Ảnh dặn dò quan trọng trước kỳ thi.", link: DRIVE_FILE("1Lpid_iAB-L40CaKh2AbBD8OSI5nCi1vM"), tag: "Thông tin" },
  { id: "audio", title: "Audio B1 (10 tests)", type: "ZIP", icon: "download", desc: "File nghe của bộ Succeed in Cambridge English Preliminary.", link: DRIVE_FILE("185H7HDxyslSDlKocFlOO4F22a4uLWssJ"), tag: "Listening" },
  { id: "tapescript", title: "Tapescript Listening", type: "PDF", icon: "file", desc: "Lời thoại đầy đủ của 10 bài nghe.", link: DRIVE_FILE("1rziVS27qVWhUp1nlbPF-jC5t04i-9eah"), tag: "Listening" },
  { id: "answerkey", title: "Đáp án Reading & Listening (10 tests)", type: "PDF", icon: "file", desc: "Đáp án chi tiết của bộ đề Succeed in PET.", link: DRIVE_FILE("1S2dTmSCUHkO83Wf3SYa8GYGEWsrjxHtB"), tag: "Đáp án" },
  { id: "writing-exam", title: "Writing Part 1 — 30 câu đề", type: "PDF", icon: "file", desc: "30 câu viết lại câu theo cấu trúc đề B1.", link: DRIVE_FILE("1hTg5dd2R4_BVzmmH_BIt2Jz_x-9IBqON"), tag: "Writing" },
  { id: "writing-key", title: "Writing Part 1 — Đáp án", type: "PDF", icon: "file", desc: "Đáp án và nhiều cách viết được chấp nhận.", link: DRIVE_FILE("1xtUbJm04A_Fk8iGroaq93DqjIyukVI5y"), tag: "Writing" },
  { id: "writing-docx", title: "Writing Part 1 — Giải chi tiết", type: "DOCX", icon: "file", desc: "File Word giải thích ngữ pháp từng câu.", link: DRIVE_FILE("1rgDnSplgUgySgYhYLCyMdfL_XZ_chww1"), tag: "Writing" },
  { id: "writing-video", title: "Video chữa 30 câu viết", type: "MP4", icon: "play", desc: "Video hướng dẫn giải Writing Part 1.", link: DRIVE_FILE("1nALBDlkgPjg7pBCwP4VnF8wuW8NC_iUP"), tag: "Writing" },
  { id: "speaking-topics", title: "B1 Speaking Topics", type: "PDF", icon: "file", desc: "10 chủ đề nói thường gặp.", link: DRIVE_FILE("1On9E84vPIuy7hWktnJbQs8aBGB-W8GGz"), tag: "Speaking" },
  { id: "speaking-1-3", title: "Speaking Topic 1–3", type: "PDF", icon: "file", desc: "Bài nói mẫu chủ đề 1, 2, 3.", link: DRIVE_FILE("1pLGoXdzAk92UzmqOB90p6buMVHEvybhC"), tag: "Speaking" },
  { id: "speaking-4-6", title: "Speaking Topic 4–6", type: "PDF", icon: "file", desc: "Bài nói mẫu chủ đề 4, 5, 6.", link: DRIVE_FILE("1fzmUJ-EUbtQiG_msGaXxDvSs3sEHMF-x"), tag: "Speaking" },
  { id: "speaking-7-10", title: "Speaking Topic 7–10", type: "PDF", icon: "file", desc: "Bài nói mẫu chủ đề 7, 8, 9, 10.", link: DRIVE_FILE("1G7eKjmJclAFEeNawLggiRm7B6CzQ-ybt"), tag: "Speaking" },
  { id: "recordings", title: "Recording các buổi học", type: "FOLDER", icon: "folder", desc: "Video ghi lại các buổi học: Reading, Speaking, Writing.", link: "https://drive.google.com/drive/folders/1n9U4oknEtIV-BwOMFn-MT_-x9mLLm1tC", tag: "Video" },
  { id: "root", title: "Toàn bộ tài liệu trên Drive", type: "FOLDER", icon: "folder", desc: "Mở thư mục gốc “TÀI LIỆU CẦN DÙNG CHO B1”.", link: "https://drive.google.com/drive/folders/1B9KIxJYFUR-Iz-RFWOw-DG3qqwLuHVMt", tag: "Drive" }
];

B1.letterImage = (id) => DRIVE_THUMB(id, 1200);
B1.driveFile = DRIVE_FILE;
