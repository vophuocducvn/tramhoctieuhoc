// Bộ 10 Đề Kiểm Tra Định Kì Cuối Học Kì I — Môn Tiếng Anh Lớp 5 (Năm học 2026–2027)
// Nguồn: 10_ĐỀ_TIẾNG_ANH_LỚP_5.pdf

export const EN5_EXAMS = [
  // ================= ĐỀ SỐ 1 =================
  {
    id: 'en5_de1',
    title: 'Tiếng Anh 5 — Đề số 1',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I (Hoàng Hà Chi): Nối câu giao tiếp, Đọc hiểu Hoa & Akiko (True/False), Xếp chữ cái & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Can you tell me about yourself?' },
          { id: '2', text: "What's your address?" },
          { id: '3', text: 'What nationality is she?' },
          { id: '4', text: 'What would you like to be in the future?' }
        ],
        right: [
          { id: 'a', text: "It's 38 Hoa Binh Street." },
          { id: 'b', text: "She's Japanese." },
          { id: 'c', text: "I'd like to be a teacher." },
          { id: 'd', text: "I'm Mai. I'm in class 5A." }
        ],
        answerMap: { '1': 'd', '2': 'a', '3': 'b', '4': 'c' },
        explanation: '1–d (giới thiệu bản thân), 2–a (địa chỉ), 3–b (quốc tịch), 4–c (nghề nghiệp tương lai).'
      },
      {
        type: 'tf',
        form: 'Question 6 • True or False',
        question: 'Đọc đoạn văn và chọn Đúng (Đ = True) hoặc Sai (S = False):\n"My name is Hoa. I\'m in class 5C. I live in a flat in a tall tower in the city. My address is 23 Le Loi Street. I have a foreign friend. Her name is Akiko. She\'s Japanese. She\'s clever and friendly. In our free time, we like surfing the Internet together."',
        items: [
          { label: '1. Hoa lives in the countryside.', answer: 'S' },
          { label: '2. Her address is 23 Le Loi Street.', answer: 'Đ' },
          { label: '3. Akiko is Malaysian.', answer: 'S' },
          { label: '4. They like surfing the Internet.', answer: 'Đ' }
        ],
        explanation: '1. False (in the city); 2. True; 3. False (Japanese); 4. True.'
      },
      { type: 'fill', form: 'Question 7.1 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: a e e h c r t', answer: 'teacher', placeholder: 'Nhập từ tiếng Anh...', explanation: 'aeehcrt -> teacher (giáo viên).' },
      { type: 'fill', form: 'Question 7.2 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: o e h s u', answer: 'house', placeholder: 'Nhập từ tiếng Anh...', explanation: 'oehsu -> house (ngôi nhà).' },
      { type: 'fill', form: 'Question 7.3 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: p m c t e i s a', answer: 'campsite', placeholder: 'Nhập từ tiếng Anh...', explanation: 'pmcteisa -> campsite (khu cắm trại).' },
      { type: 'fill', form: 'Question 7.4 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: l v o i i n', answer: 'violin', placeholder: 'Nhập từ tiếng Anh...', explanation: 'lvoiin -> violin (đàn vi-ô-lông).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu hoàn chỉnh: yourself / me / Can / you / about / tell / ?', answer: ['Can you tell me about yourself?', 'Can you tell me about yourself'], placeholder: 'Viết lại câu hoàn chỉnh...', explanation: 'Can you tell me about yourself?' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu hoàn chỉnh: countryside / live / I / the / in / .', answer: ['I live in the countryside.', 'I live in the countryside'], placeholder: 'Viết lại câu hoàn chỉnh...', explanation: 'I live in the countryside.' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu hoàn chỉnh: she / nationality / is / What / ?', answer: ['What nationality is she?', 'What nationality is she'], placeholder: 'Viết lại câu hoàn chỉnh...', explanation: 'What nationality is she?' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu hoàn chỉnh: like / a / to / I\'d / teacher / be / .', answer: ["I'd like to be a teacher.", "I'd like to be a teacher"], placeholder: 'Viết lại câu hoàn chỉnh...', explanation: "I'd like to be a teacher." }
    ]
  },

  // ================= ĐỀ SỐ 2 =================
  {
    id: 'en5_de2',
    title: 'Tiếng Anh 5 — Đề số 2',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Điền đoạn văn (flat, building, address, Street), Viết từ theo gợi ý & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Where do you live?' },
          { id: '2', text: "What's he like?" },
          { id: '3', text: 'What do you like doing in your free time?' },
          { id: '4', text: "Where's the computer room?" }
        ],
        right: [
          { id: 'a', text: "It's on the second floor." },
          { id: 'b', text: 'I like surfing the Internet.' },
          { id: 'c', text: "He's clever and friendly." },
          { id: 'd', text: 'I live in the countryside.' }
        ],
        answerMap: { '1': 'd', '2': 'c', '3': 'b', '4': 'a' },
        explanation: '1–d, 2–c, 3–b, 4–a.'
      },
      { type: 'fill', form: 'Question 6.1 • Read and complete', question: 'Chọn từ trong ngoặc (Street, flat, address, building) điền vào chỗ trống (1):\n"I live in a (1) _______ on the eighth floor of a tall (2) _______. My (3) _______ is 93 Nguyen Trai (4) _______."', answer: 'flat', placeholder: 'Nhập từ (1)...', explanation: '(1) flat (căn hộ).' },
      { type: 'fill', form: 'Question 6.2 • Read and complete', question: 'Chọn từ trong ngoặc (Street, flat, address, building) điền vào chỗ trống (2):\n"I live in a flat on the eighth floor of a tall (2) _______. My (3) _______ is 93 Nguyen Trai (4) _______."', answer: 'building', placeholder: 'Nhập từ (2)...', explanation: '(2) building (tòa nhà).' },
      { type: 'fill', form: 'Question 6.3 • Read and complete', question: 'Chọn từ trong ngoặc (Street, flat, address, building) điền vào chỗ trống (3):\n"I live in a flat on the eighth floor of a tall building. My (3) _______ is 93 Nguyen Trai (4) _______."', answer: 'address', placeholder: 'Nhập từ (3)...', explanation: '(3) address (địa chỉ).' },
      { type: 'fill', form: 'Question 6.4 • Read and complete', question: 'Chọn từ trong ngoặc (Street, flat, address, building) điền vào chỗ trống (4):\n"My address is 93 Nguyen Trai (4) _______."', answer: 'Street', placeholder: 'Nhập từ (4)...', explanation: '(4) Street (đường/phố).' },
      { type: 'fill', form: 'Question 7.1 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: I\'d like to be a _________. (🚒 lính cứu hỏa)', answer: 'firefighter', placeholder: 'Nhập 1 từ...', explanation: 'firefighter (lính cứu hỏa).' },
      { type: 'fill', form: 'Question 7.2 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: I live in the _________. (🏡 vùng nông thôn)', answer: 'countryside', placeholder: 'Nhập 1 từ...', explanation: 'countryside (nông thôn).' },
      { type: 'fill', form: 'Question 7.3 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: Akiko is _________. (🇯🇵 người Nhật Bản)', answer: 'Japanese', placeholder: 'Nhập 1 từ...', explanation: 'Japanese (người Nhật Bản).' },
      { type: 'fill', form: 'Question 7.4 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: We played games at the _________. (🎡 hội chợ vui chơi)', answer: 'funfair', placeholder: 'Nhập 1 từ...', explanation: 'funfair (hội chợ).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: address / What\'s / your / ?', answer: ["What's your address?", "What's your address"], placeholder: 'Viết lại câu...', explanation: "What's your address?" },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: and / He\'s / clever / friendly / .', answer: ["He's clever and friendly.", "He's clever and friendly"], placeholder: 'Viết lại câu...', explanation: "He's clever and friendly." },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: Internet / I / the / like / surfing / .', answer: ['I like surfing the Internet.', 'I like surfing the Internet'], placeholder: 'Viết lại câu...', explanation: 'I like surfing the Internet.' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: is / the / floor / The / ground / library / on / .', answer: ['The library is on the ground floor.', 'The library is on the ground floor'], placeholder: 'Viết lại câu...', explanation: 'The library is on the ground floor.' }
    ]
  },

  // ================= ĐỀ SỐ 3 =================
  {
    id: 'en5_de3',
    title: 'Tiếng Anh 5 — Đề số 3',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Đọc hiểu Nam ở nông thôn (True/False), Điền chữ còn thiếu & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: "What's your favourite food?" },
          { id: '2', text: 'Do you live in this flat?' },
          { id: '3', text: 'Why would you like to be a firefighter?' },
          { id: '4', text: 'Where were you last weekend?' }
        ],
        right: [
          { id: 'a', text: 'I was at the campsite.' },
          { id: 'b', text: "Because I'd like to help people." },
          { id: 'c', text: "It's a sandwich." },
          { id: 'd', text: "No, I don't." }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'b', '4': 'a' },
        explanation: '1–c, 2–d, 3–b, 4–a.'
      },
      {
        type: 'tf',
        form: 'Question 6 • True or False',
        question: 'Đọc đoạn văn và chọn Đúng (Đ = True) hoặc Sai (S = False):\n"Hi, I\'m Nam. I live with my family in the countryside. In my free time, I like watering the flowers in our garden. At the weekend, I usually go for a walk with my dad. I\'d like to be a gardener in the future because I love plants and flowers."',
        items: [
          { label: '1. Nam lives in the city.', answer: 'S' },
          { label: '2. He likes watering the flowers.', answer: 'Đ' },
          { label: '3. He usually goes for a walk with his mum.', answer: 'S' },
          { label: '4. He\'d like to be a gardener.', answer: 'Đ' }
        ],
        explanation: '1. False (countryside); 2. True; 3. False (with his dad); 4. True.'
      },
      { type: 'fill', form: 'Question 7.1 • Complete the word', question: 'Hoàn thành từ tiếng Anh: d _ c _ o _', answer: 'doctor', placeholder: 'Nhập từ đầy đủ...', explanation: 'doctor (bác sĩ).' },
      { type: 'fill', form: 'Question 7.2 • Complete the word', question: 'Hoàn thành từ tiếng Anh: f _ a _', answer: 'flat', placeholder: 'Nhập từ đầy đủ...', explanation: 'flat (căn hộ).' },
      { type: 'fill', form: 'Question 7.3 • Complete the word', question: 'Hoàn thành từ tiếng Anh: m _ s _ u _', answer: 'museum', placeholder: 'Nhập từ đầy đủ...', explanation: 'museum (bảo tàng).' },
      { type: 'fill', form: 'Question 7.4 • Complete the word', question: 'Hoàn thành từ tiếng Anh: g _ i _ a _', answer: 'guitar', placeholder: 'Nhập từ đầy đủ...', explanation: 'guitar (đàn ghi-ta).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: in / you / tower / Do / live / this / ?', answer: ['Do you live in this tower?', 'Do you live in this tower'], placeholder: 'Viết lại câu...', explanation: 'Do you live in this tower?' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: like / to / in / future / be / you / the / What / would / ?', answer: ['What would you like to be in the future?', 'What would you like to be in the future'], placeholder: 'Viết lại câu...', explanation: 'What would you like to be in the future?' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: weekend / a / at / for / go / the / always / I / walk / .', answer: ['I always go for a walk at the weekend.', 'I always go for a walk at the weekend'], placeholder: 'Viết lại câu...', explanation: 'I always go for a walk at the weekend.' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: there / We / by / bus / went / .', answer: ['We went there by bus.', 'We went there by bus'], placeholder: 'Viết lại câu...', explanation: 'We went there by bus.' }
    ]
  },

  // ================= ĐỀ SỐ 4 =================
  {
    id: 'en5_de4',
    title: 'Tiếng Anh 5 — Đề số 4',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Điền đoạn văn (nationality, Australian, helpful, like), Xếp chữ & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'What class are you in?' },
          { id: '2', text: 'What do you do at the weekend?' },
          { id: '3', text: 'What school activity does she like?' },
          { id: '4', text: 'Where are the crayons?' }
        ],
        right: [
          { id: 'a', text: "They're beside the book." },
          { id: 'b', text: 'She likes reading books.' },
          { id: 'c', text: "I'm in class 5B." },
          { id: 'd', text: 'I always go for a walk.' }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'b', '4': 'a' },
        explanation: '1–c, 2–d, 3–b, 4–a.'
      },
      { type: 'fill', form: 'Question 6.1 • Read and complete', question: 'Chọn từ trong ngoặc (like, nationality, helpful, Australian) điền vào chỗ trống (1):\n"My pen friend is from Australia. His (1) _______ is (2) _______. He\'s friendly and (3) _______. He always helps his friends. What\'s your pen friend (4) _______?"', answer: 'nationality', placeholder: 'Nhập từ (1)...', explanation: '(1) nationality (quốc tịch).' },
      { type: 'fill', form: 'Question 6.2 • Read and complete', question: 'Chọn từ trong ngoặc (like, nationality, helpful, Australian) điền vào chỗ trống (2):\n"My pen friend is from Australia. His nationality is (2) _______."', answer: 'Australian', placeholder: 'Nhập từ (2)...', explanation: '(2) Australian (người Úc).' },
      { type: 'fill', form: 'Question 6.3 • Read and complete', question: 'Chọn từ trong ngoặc (like, nationality, helpful, Australian) điền vào chỗ trống (3):\n"He\'s friendly and (3) _______. He always helps his friends."', answer: 'helpful', placeholder: 'Nhập từ (3)...', explanation: '(3) helpful (hay giúp đỡ).' },
      { type: 'fill', form: 'Question 6.4 • Read and complete', question: 'Chọn từ trong ngoặc (like, nationality, helpful, Australian) điền vào chỗ trống (4):\n"What\'s your pen friend (4) _______?"', answer: 'like', placeholder: 'Nhập từ (4)...', explanation: '(4) like (tính cách như thế nào).' },
      { type: 'fill', form: 'Question 7.1 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: o t i p l', answer: 'pilot', placeholder: 'Nhập từ tiếng Anh...', explanation: 'otipl -> pilot (phi công).' },
      { type: 'fill', form: 'Question 7.2 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: o r w t e', answer: 'tower', placeholder: 'Nhập từ tiếng Anh...', explanation: 'orwte -> tower (tòa tháp).' },
      { type: 'fill', form: 'Question 7.3 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: a e h r e t t', answer: 'theatre', placeholder: 'Nhập từ tiếng Anh...', explanation: 'aehrett -> theatre (nhà hát).' },
      { type: 'fill', form: 'Question 7.4 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: i y b r r a l', answer: 'library', placeholder: 'Nhập từ tiếng Anh...', explanation: 'iybrral -> library (thư viện).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: What\'s / colour / your / favourite / ?', answer: ["What's your favourite colour?", "What's your favourite colour"], placeholder: 'Viết lại câu...', explanation: "What's your favourite colour?" },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: is / She / Malaysia / from / .', answer: ['She is from Malaysia.', 'She is from Malaysia'], placeholder: 'Viết lại câu...', explanation: 'She is from Malaysia.' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: you / doctor / like / would / to / Why / a / be / ?', answer: ['Why would you like to be a doctor?', 'Why would you like to be a doctor'], placeholder: 'Viết lại câu...', explanation: 'Why would you like to be a doctor?' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: board / is / The / clock / the / above / .', answer: ['The clock is above the board.', 'The clock is above the board'], placeholder: 'Viết lại câu...', explanation: 'The clock is above the board.' }
    ]
  },

  // ================= ĐỀ SỐ 5 =================
  {
    id: 'en5_de5',
    title: 'Tiếng Anh 5 — Đề số 5',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Đọc hiểu ngôi trường 4 tầng (True/False), Điền từ & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: "What's your favourite animal?" },
          { id: '2', text: 'Is she Malaysian?' },
          { id: '3', text: 'How do I get to the library?' },
          { id: '4', text: 'What did you do at the funfair?' }
        ],
        right: [
          { id: 'a', text: 'We played games.' },
          { id: 'b', text: "It's the dolphin." },
          { id: 'c', text: 'Yes, she is.' },
          { id: 'd', text: "Go upstairs. It's on the third floor." }
        ],
        answerMap: { '1': 'b', '2': 'c', '3': 'd', '4': 'a' },
        explanation: '1–b, 2–c, 3–d, 4–a.'
      },
      {
        type: 'tf',
        form: 'Question 6 • True or False',
        question: 'Đọc đoạn văn và chọn Đúng (Đ = True) hoặc Sai (S = False):\n"My school is big. It has four floors. The library is on the ground floor. The computer room is on the second floor. The music room is on the third floor. My favourite school activity is doing projects. I often do projects with my friends in the library."',
        items: [
          { label: '1. The school has five floors.', answer: 'S' },
          { label: '2. The library is on the ground floor.', answer: 'Đ' },
          { label: '3. The music room is on the second floor.', answer: 'S' },
          { label: '4. The writer often does projects in the library.', answer: 'Đ' }
        ],
        explanation: '1. False (four floors); 2. True; 3. False (third floor); 4. True.'
      },
      { type: 'fill', form: 'Question 7.1 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: He\'d like to be a _________. (🌱 người làm vườn)', answer: 'gardener', placeholder: 'Nhập 1 từ...', explanation: 'gardener (người làm vườn).' },
      { type: 'fill', form: 'Question 7.2 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: I like surfing the _________. (🌐 mạng Internet)', answer: 'Internet', placeholder: 'Nhập 1 từ...', explanation: 'Internet (mạng Internet).' },
      { type: 'fill', form: 'Question 7.3 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: We saw a lot of fish at the _________. (🐠 thủy cung)', answer: 'aquarium', placeholder: 'Nhập 1 từ...', explanation: 'aquarium (thủy cung).' },
      { type: 'fill', form: 'Question 7.4 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: Tom is from London. He\'s _________. (🇬🇧 người Anh)', answer: 'British', placeholder: 'Nhập 1 từ...', explanation: 'British (người Anh).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: class / I\'m / 5A / in / .', answer: ["I'm in class 5A.", "I'm in class 5A"], placeholder: 'Viết lại câu...', explanation: "I'm in class 5A." },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: he / What\'s / like / ?', answer: ["What's he like?", "What's he like"], placeholder: 'Viết lại câu...', explanation: "What's he like?" },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: in / What / time / do / doing / you / your / free / like / ?', answer: ['What do you like doing in your free time?', 'What do you like doing in your free time'], placeholder: 'Viết lại câu...', explanation: 'What do you like doing in your free time?' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: last / weekend / were / you / Where / ?', answer: ['Where were you last weekend?', 'Where were you last weekend'], placeholder: 'Viết lại câu...', explanation: 'Where were you last weekend?' }
    ]
  },

  // ================= ĐỀ SỐ 6 =================
  {
    id: 'en5_de6',
    title: 'Tiếng Anh 5 — Đề số 6',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Điền đoạn văn (future, writer, because, stories), Điền chữ & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'What nationality is he?' },
          { id: '2', text: "What's she like?" },
          { id: '3', text: 'What would you like to be?' },
          { id: '4', text: 'Did you go to the zoo yesterday?' }
        ],
        right: [
          { id: 'a', text: "I'd like to be a reporter." },
          { id: 'b', text: 'Yes, I did.' },
          { id: 'c', text: "She's active and helpful." },
          { id: 'd', text: "He's Australian." }
        ],
        answerMap: { '1': 'd', '2': 'c', '3': 'a', '4': 'b' },
        explanation: '1–d, 2–c, 3–a, 4–b.'
      },
      { type: 'fill', form: 'Question 6.1 • Read and complete', question: 'Chọn từ trong ngoặc (because, stories, writer, future) điền vào chỗ trống (1):\n"What would you like to be in the (1) _______? I\'d like to be a (2) _______ (3) _______ I\'d like to write (4) _______ for children."', answer: 'future', placeholder: 'Nhập từ (1)...', explanation: '(1) future (tương lai).' },
      { type: 'fill', form: 'Question 6.2 • Read and complete', question: 'Chọn từ trong ngoặc (because, stories, writer, future) điền vào chỗ trống (2):\n"I\'d like to be a (2) _______ (3) _______ I\'d like to write (4) _______ for children."', answer: 'writer', placeholder: 'Nhập từ (2)...', explanation: '(2) writer (nhà văn).' },
      { type: 'fill', form: 'Question 6.3 • Read and complete', question: 'Chọn từ trong ngoặc (because, stories, writer, future) điền vào chỗ trống (3):\n"I\'d like to be a writer (3) _______ I\'d like to write (4) _______ for children."', answer: 'because', placeholder: 'Nhập từ (3)...', explanation: '(3) because (bởi vì).' },
      { type: 'fill', form: 'Question 6.4 • Read and complete', question: 'Chọn từ trong ngoặc (because, stories, writer, future) điền vào chỗ trống (4):\n"I\'d like to write (4) _______ for children."', answer: 'stories', placeholder: 'Nhập từ (4)...', explanation: '(4) stories (những câu chuyện).' },
      { type: 'fill', form: 'Question 7.1 • Complete the word', question: 'Hoàn thành từ tiếng Anh: w _ i _ e _', answer: 'writer', placeholder: 'Nhập từ đầy đủ...', explanation: 'writer (nhà văn).' },
      { type: 'fill', form: 'Question 7.2 • Complete the word', question: 'Hoàn thành từ tiếng Anh: c _ t _', answer: 'city', placeholder: 'Nhập từ đầy đủ...', explanation: 'city (thành phố).' },
      { type: 'fill', form: 'Question 7.3 • Complete the word', question: 'Hoàn thành từ tiếng Anh: z _ o', answer: 'zoo', placeholder: 'Nhập từ đầy đủ...', explanation: 'zoo (sở thú).' },
      { type: 'fill', form: 'Question 7.4 • Complete the word', question: 'Hoàn thành từ tiếng Anh: c _ e _ s', answer: 'chess', placeholder: 'Nhập từ đầy đủ...', explanation: 'chess (cờ vua).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: Street / address / Loi / Le / 38 / My / is / .', answer: ['My address is 38 Le Loi Street.', 'My address is 38 Le Loi Street'], placeholder: 'Viết lại câu...', explanation: 'My address is 38 Le Loi Street.' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: Akiko / Japanese / is / .', answer: ['Akiko is Japanese.', 'Akiko is Japanese'], placeholder: 'Viết lại câu...', explanation: 'Akiko is Japanese.' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: firefighter / to / like / be / a / I\'d / .', answer: ["I'd like to be a firefighter.", "I'd like to be a firefighter"], placeholder: 'Viết lại câu...', explanation: "I'd like to be a firefighter." },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: computer / Where\'s / the / room / ?', answer: ["Where's the computer room?", "Where's the computer room"], placeholder: 'Viết lại câu...', explanation: "Where's the computer room?" }
    ]
  },

  // ================= ĐỀ SỐ 7 =================
  {
    id: 'en5_de7',
    title: 'Tiếng Anh 5 — Đề số 7',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Đọc hiểu chuyến đi Suối Tiên (True/False), Xếp chữ cái & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Do you live in this tower?' },
          { id: '2', text: 'How often do you water the flowers?' },
          { id: '3', text: 'Why do you like role-playing?' },
          { id: '4', text: 'Where did you go last summer?' }
        ],
        right: [
          { id: 'a', text: 'I always water them.' },
          { id: 'b', text: 'Yes, I do. I live on the tenth floor.' },
          { id: 'c', text: 'We went to Ha Long Bay.' },
          { id: 'd', text: "Because I think it's fun." }
        ],
        answerMap: { '1': 'b', '2': 'a', '3': 'd', '4': 'c' },
        explanation: '1–b, 2–a, 3–d, 4–c.'
      },
      {
        type: 'tf',
        form: 'Question 6 • True or False',
        question: 'Đọc đoạn văn và chọn Đúng (Đ = True) hoặc Sai (S = False):\n"Last Sunday, my class went to Suoi Tien Theme Park. We went there by bus. In the morning, we visited the aquarium and saw a lot of fish. In the afternoon, we played games at the funfair. It was a great trip. I\'d like to go there again."',
        items: [
          { label: '1. They went there by car.', answer: 'S' },
          { label: '2. They saw a lot of fish at the aquarium.', answer: 'Đ' },
          { label: '3. They played games in the morning.', answer: 'S' },
          { label: '4. It was a great trip.', answer: 'Đ' }
        ],
        explanation: '1. False (by bus); 2. True; 3. False (in the afternoon); 4. True.'
      },
      { type: 'fill', form: 'Question 7.1 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: a f m r r e', answer: 'farmer', placeholder: 'Nhập từ tiếng Anh...', explanation: 'afmrre -> farmer (nông dân).' },
      { type: 'fill', form: 'Question 7.2 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: c b h e a', answer: 'beach', placeholder: 'Nhập từ tiếng Anh...', explanation: 'cbhea -> beach (bãi biển).' },
      { type: 'fill', form: 'Question 7.3 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: w r l s o f e', answer: 'flowers', placeholder: 'Nhập từ tiếng Anh...', explanation: 'wrlsofe -> flowers (những bông hoa).' },
      { type: 'fill', form: 'Question 7.4 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: a e i c m n', answer: 'cinema', placeholder: 'Nhập từ tiếng Anh...', explanation: 'aeicmn -> cinema (rạp chiếu phim).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: live / Where / do / you / ?', answer: ['Where do you live?', 'Where do you live'], placeholder: 'Viết lại câu...', explanation: 'Where do you live?' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: books / reading / likes / She / .', answer: ['She likes reading books.', 'She likes reading books'], placeholder: 'Viết lại câu...', explanation: 'She likes reading books.' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: My / under / chair / bag / the / is / .', answer: ['My bag is under the chair.', 'My bag is under the chair'], placeholder: 'Viết lại câu...', explanation: 'My bag is under the chair.' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: zoo / the / to / Did / you / go / ?', answer: ['Did you go to the zoo?', 'Did you go to the zoo'], placeholder: 'Viết lại câu...', explanation: 'Did you go to the zoo?' }
    ]
  },

  // ================= ĐỀ SỐ 8 =================
  {
    id: 'en5_de8',
    title: 'Tiếng Anh 5 — Đề số 8',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Điền đoạn văn (library, reading, room, stairs), Viết từ & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: "What's your address?" },
          { id: '2', text: 'What would you like to be in the future?' },
          { id: '3', text: "Where's the clock?" },
          { id: '4', text: 'What did they do there?' }
        ],
        right: [
          { id: 'a', text: "It's above the board." },
          { id: 'b', text: 'They visited the museum.' },
          { id: 'c', text: "It's 116 Tran Phu Street." },
          { id: 'd', text: "I'd like to be a writer." }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'a', '4': 'b' },
        explanation: '1–c, 2–d, 3–a, 4–b.'
      },
      { type: 'fill', form: 'Question 6.1 • Read and complete', question: 'Chọn từ trong ngoặc (room, library, stairs, reading) điền vào chỗ trống (1):\n"Our art room is on the second floor. The (1) _______ is on the ground floor. I like (2) _______ books there. To go to the computer (3) _______, go up the (4) _______ to the third floor."', answer: 'library', placeholder: 'Nhập từ (1)...', explanation: '(1) library (thư viện).' },
      { type: 'fill', form: 'Question 6.2 • Read and complete', question: 'Chọn từ trong ngoặc (room, library, stairs, reading) điền vào chỗ trống (2):\n"The library is on the ground floor. I like (2) _______ books there."', answer: 'reading', placeholder: 'Nhập từ (2)...', explanation: '(2) reading (đọc sách).' },
      { type: 'fill', form: 'Question 6.3 • Read and complete', question: 'Chọn từ trong ngoặc (room, library, stairs, reading) điền vào chỗ trống (3):\n"To go to the computer (3) _______, go up the (4) _______ to the third floor."', answer: 'room', placeholder: 'Nhập từ (3)...', explanation: '(3) room (phòng máy tính).' },
      { type: 'fill', form: 'Question 6.4 • Read and complete', question: 'Chọn từ trong ngoặc (room, library, stairs, reading) điền vào chỗ trống (4):\n"To go to the computer room, go up the (4) _______ to the third floor."', answer: 'stairs', placeholder: 'Nhập từ (4)...', explanation: '(4) stairs (cầu thang).' },
      { type: 'fill', form: 'Question 7.1 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: My mother is a _________. She works for a TV station. (🎙️ phóng viên)', answer: 'reporter', placeholder: 'Nhập 1 từ...', explanation: 'reporter (phóng viên).' },
      { type: 'fill', form: 'Question 7.2 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: I often go for a _________ in the park. (🚶 đi dạo)', answer: 'walk', placeholder: 'Nhập 1 từ...', explanation: 'go for a walk (đi dạo).' },
      { type: 'fill', form: 'Question 7.3 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: We were at the _________ last summer. (⛺ khu cắm trại)', answer: 'campsite', placeholder: 'Nhập 1 từ...', explanation: 'campsite (khu cắm trại).' },
      { type: 'fill', form: 'Question 7.4 • Write ONE word', question: 'Điền 1 từ tiếng Anh phù hợp: Ploy is from Thailand. She\'s _________. (🇹🇭 người Thái Lan)', answer: 'Thai', placeholder: 'Nhập 1 từ...', explanation: 'Thai (người Thái Lan).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: are / you / nationality / What / ?', answer: ['What nationality are you?', 'What nationality are you'], placeholder: 'Viết lại câu...', explanation: 'What nationality are you?' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: sometimes / flowers / water / I / the / .', answer: ['I sometimes water the flowers.', 'I sometimes water the flowers'], placeholder: 'Viết lại câu...', explanation: 'I sometimes water the flowers.' },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: floor / on / room / the / art / is / Which / ?', answer: ['Which floor is the art room on?', 'Which floor is the art room on'], placeholder: 'Viết lại câu...', explanation: 'Which floor is the art room on?' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: the / We / at / funfair / played / games / .', answer: ['We played games at the funfair.', 'We played games at the funfair'], placeholder: 'Viết lại câu...', explanation: 'We played games at the funfair.' }
    ]
  },

  // ================= ĐỀ SỐ 9 =================
  {
    id: 'en5_de9',
    title: 'Tiếng Anh 5 — Đề số 9',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Đọc hiểu về bạn Ben (True/False), Điền chữ cái & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: 'What nationality are you?' },
          { id: '2', text: 'What do you like doing in your free time?' },
          { id: '3', text: 'Which floor is the music room on?' },
          { id: '4', text: 'Were you at the aquarium yesterday?' }
        ],
        right: [
          { id: 'a', text: "No, I wasn't. I was at the theatre." },
          { id: 'b', text: "It's on the ground floor." },
          { id: 'c', text: "I'm Vietnamese." },
          { id: 'd', text: 'I like playing the violin.' }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'b', '4': 'a' },
        explanation: '1–c, 2–d, 3–b, 4–a.'
      },
      {
        type: 'tf',
        form: 'Question 6 • True or False',
        question: 'Đọc đoạn văn và chọn Đúng (Đ = True) hoặc Sai (S = False):\n"This is my friend Ben. He\'s British. He lives in London. Ben is active. He likes playing football and riding a bike. He\'d like to be a firefighter because he wants to help people. Last summer, he was at a campsite with his family. They sang songs around the campfire."',
        items: [
          { label: '1. Ben is American.', answer: 'S' },
          { label: '2. He likes riding a bike.', answer: 'Đ' },
          { label: '3. He\'d like to be a reporter.', answer: 'S' },
          { label: '4. He was at a campsite last summer.', answer: 'Đ' }
        ],
        explanation: '1. False (British); 2. True; 3. False (firefighter); 4. True.'
      },
      { type: 'fill', form: 'Question 7.1 • Complete the word', question: 'Hoàn thành từ tiếng Anh: s _ n _ e _', answer: 'singer', placeholder: 'Nhập từ đầy đủ...', explanation: 'singer (ca sĩ).' },
      { type: 'fill', form: 'Question 7.2 • Complete the word', question: 'Hoàn thành từ tiếng Anh: h _ u _ e', answer: 'house', placeholder: 'Nhập từ đầy đủ...', explanation: 'house (ngôi nhà).' },
      { type: 'fill', form: 'Question 7.3 • Complete the word', question: 'Hoàn thành từ tiếng Anh: p _ r _', answer: 'park', placeholder: 'Nhập từ đầy đủ...', explanation: 'park (công viên).' },
      { type: 'fill', form: 'Question 7.4 • Complete the word', question: 'Hoàn thành từ tiếng Anh: r _ a _ i _ g', answer: 'reading', placeholder: 'Nhập từ đầy đủ...', explanation: 'reading (đọc).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: is / favourite / food / My / pizza / .', answer: ['My favourite food is pizza.', 'My favourite food is pizza'], placeholder: 'Viết lại câu...', explanation: 'My favourite food is pizza.' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: helpful / He\'s / active / and / .', answer: ["He's active and helpful.", "He's active and helpful", "He's helpful and active.", "He's helpful and active"], placeholder: 'Viết lại câu...', explanation: "He's active and helpful." },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: want / I / people / to / help / Because / .', answer: ['Because I want to help people.', 'Because I want to help people'], placeholder: 'Viết lại câu...', explanation: 'Because I want to help people.' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: you / there / did / do / What / ?', answer: ['What did you do there?', 'What did you do there'], placeholder: 'Viết lại câu...', explanation: 'What did you do there?' }
    ]
  },

  // ================= ĐỀ SỐ 10 =================
  {
    id: 'en5_de10',
    title: 'Tiếng Anh 5 — Đề số 10',
    subject: 'Tiếng Anh',
    grade: 5,
    minutes: 20,
    description: 'Đề kiểm tra cuối kì I: Nối câu, Điền đoạn văn Hồ Hoàn Kiếm (by, visited, took, was), Xếp chữ & Sắp xếp câu.',
    questions: [
      {
        type: 'match',
        form: 'Question 5 • Read and match',
        question: 'Nối câu hỏi ở cột A với câu trả lời phù hợp ở cột B:',
        left: [
          { id: '1', text: "What's your favourite sport?" },
          { id: '2', text: "What's he like?" },
          { id: '3', text: 'What does your friend like doing?' },
          { id: '4', text: 'How did you get there?' }
        ],
        right: [
          { id: 'a', text: 'He likes solving maths problems.' },
          { id: 'b', text: "It's table tennis." },
          { id: 'c', text: 'We went there by bus.' },
          { id: 'd', text: "He's friendly." }
        ],
        answerMap: { '1': 'b', '2': 'd', '3': 'a', '4': 'c' },
        explanation: '1–b, 2–d, 3–a, 4–c.'
      },
      { type: 'fill', form: 'Question 6.1 • Read and complete', question: 'Chọn từ trong ngoặc (was, visited, by, took) điền vào chỗ trống (1):\n"Last month, my class went to Hoan Kiem Lake. We went there (1) _______ bus. We (2) _______ Ngoc Son Temple and (3) _______ a lot of photos. It (4) _______ a fun day."', answer: 'by', placeholder: 'Nhập từ (1)...', explanation: '(1) by (đi bằng xe buýt).' },
      { type: 'fill', form: 'Question 6.2 • Read and complete', question: 'Chọn từ trong ngoặc (was, visited, by, took) điền vào chỗ trống (2):\n"We (2) _______ Ngoc Son Temple and (3) _______ a lot of photos."', answer: 'visited', placeholder: 'Nhập từ (2)...', explanation: '(2) visited (đã thăm).' },
      { type: 'fill', form: 'Question 6.3 • Read and complete', question: 'Chọn từ trong ngoặc (was, visited, by, took) điền vào chỗ trống (3):\n"We visited Ngoc Son Temple and (3) _______ a lot of photos."', answer: 'took', placeholder: 'Nhập từ (3)...', explanation: '(3) took (took photos: chụp ảnh).' },
      { type: 'fill', form: 'Question 6.4 • Read and complete', question: 'Chọn từ trong ngoặc (was, visited, by, took) điền vào chỗ trống (4):\n"It (4) _______ a fun day."', answer: 'was', placeholder: 'Nhập từ (4)...', explanation: '(4) was (đó là một ngày vui).' },
      { type: 'fill', form: 'Question 7.1 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: o c o k', answer: 'cook', placeholder: 'Nhập từ tiếng Anh...', explanation: 'ocok -> cook (nấu ăn / đầu bếp).' },
      { type: 'fill', form: 'Question 7.2 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: m m u e s u', answer: 'museum', placeholder: 'Nhập từ tiếng Anh...', explanation: 'mmuesu -> museum (bảo tàng).' },
      { type: 'fill', form: 'Question 7.3 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: e c i r d o n u s t y', answer: 'countryside', placeholder: 'Nhập từ tiếng Anh...', explanation: 'ecirdonusty -> countryside (nông thôn).' },
      { type: 'fill', form: 'Question 7.4 • Reorder letters', question: 'Sắp xếp các chữ cái thành từ đúng: u g a r i t', answer: 'guitar', placeholder: 'Nhập từ tiếng Anh...', explanation: 'ugarit -> guitar (đàn ghi-ta).' },
      { type: 'fill', form: 'Question 8.1 • Reorder words', question: 'Sắp xếp thành câu: flat / in / a / you / live / Do / ?', answer: ['Do you live in a flat?', 'Do you live in a flat'], placeholder: 'Viết lại câu...', explanation: 'Do you live in a flat?' },
      { type: 'fill', form: 'Question 8.2 • Reorder words', question: 'Sắp xếp thành câu: a / I\'d / be / gardener / like / to / .', answer: ["I'd like to be a gardener.", "I'd like to be a gardener"], placeholder: 'Viết lại câu...', explanation: "I'd like to be a gardener." },
      { type: 'fill', form: 'Question 8.3 • Reorder words', question: 'Sắp xếp thành câu: upstairs / Go / and / turn / left / .', answer: ['Go upstairs and turn left.', 'Go upstairs and turn left'], placeholder: 'Viết lại câu...', explanation: 'Go upstairs and turn left.' },
      { type: 'fill', form: 'Question 8.4 • Reorder words', question: 'Sắp xếp thành câu: museum / the / visited / They / .', answer: ['They visited the museum.', 'They visited the museum'], placeholder: 'Viết lại câu...', explanation: 'They visited the museum.' }
    ]
  }
];
