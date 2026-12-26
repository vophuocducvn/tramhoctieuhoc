// 11 Đề Kiểm Tra Định Kì Cuối Học Kì I - Môn Tiếng Việt Lớp 5 (2026 - 2027)
// Nguồn: ĐỀ_THI_TIẾNG_VIỆT_LỚP_5.pdf (10 đề) + ĐỀ_ÔN_CUỐI_KÌ_I_TỔNG_CÁC_MÔN.docx (Đề Ngày hạnh phúc)

export const TV5_EXAMS = [
  {
    id: 'tv5_2112',
    title: 'Tiếng Việt 5 — Ngày hạnh phúc (Cập nhật 21-12)',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 35,
    isNew2112: true,
    description: 'Đề chuẩn 2 phần: A. Trắc nghiệm & Đọc hiểu (8 câu: MCQ, điền từ liên kết, nối cột) + B. Tự luận (3 câu).',
    passageTitle: 'Ngày hạnh phúc (Theo Mai Hiền)',
    passage: `Hôm nay, trường tôi tổ chức ngày hội “Mẹ và con”. Trong ngày này, các con sẽ cùng mẹ tham gia nhiều hoạt động ý nghĩa ở trường. Tôi đứng ngắm sân trường nhộn nhịp như một lễ hội với các gian hàng, các trò chơi và sân khấu biểu diễn nghệ thuật. Một nỗi buồn len nhẹ vào trái tim tôi.

Mẹ mất từ khi anh em tôi còn nhỏ. Bố vừa làm cha vừa làm mẹ, nuôi chúng tôi khôn lớn. Mỗi sáng, bố thức dậy trước cả nhà để chuẩn bị sách vở, quần áo rồi đưa chúng tôi đến trường. Công việc rất vất vả, vậy mà bố vẫn luôn cố gắng dành thời gian để nghe tôi kể chuyện ở trường. Dù không có mẹ, anh em tôi vẫn hạnh phúc đủ đầy trong tình yêu thương của bố. Đang suy nghĩ, tôi bỗng thấy phía xa, một bóng dáng cao lớn quen thuộc. Bố tôi mặc một bộ đầm nữ màu xanh lá và đội chiếc mũ rộng vành. “Con yêu! Mẹ của con đã ở đây!” – Bố cười lớn, tiến về phía tôi. Ôi! Tôi không thể tin vào mắt mình! Sau vài phút sửng sốt, tôi chạy lại, ôm chầm lấy bố: “Bố đẹp quá, bố ơi!”. Dường như một vài ánh mắt ngạc nhiên, nhưng mọi người nhanh chóng hiểu chuyện. Với khiếu nói chuyện hài hước, bố khiến tất cả mọi người đều vây quanh. Nhiều bạn bày tỏ sự ngưỡng mộ trước ý tưởng độc đáo của bố. Chúng tôi cười đùa và chạy nhảy khắp nơi, cảm nhận tình yêu thương tràn ngập. Các bạn mời bố con tôi tham gia thi trò chơi nhóm đôi mẹ – con. Một bác chụp ảnh cho bố con tôi và nói: “Đây là tình yêu thật sự!”.

Ngày hội kết thúc, bố và tôi bước ra khỏi cổng trường trong những ánh mắt ngưỡng mộ. Bố – người hùng đã không chỉ chiếm được trái tim của tôi, mà còn của mọi người xung quanh. Tôi tự hào về bố. Đó là một ngày hạnh phúc mà tôi sẽ không bao giờ quên.`,
    questions: [
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 1 • Đọc hiểu',
        question: 'Ngày hội “Mẹ và con” được tổ chức ở:',
        options: ['Nhà văn hóa khu phố.', 'Trường học của nhân vật “tôi”.', 'Công viên gần nhà.', 'Sân nhà nhân vật “tôi”.'],
        answer: 'Trường học của nhân vật “tôi”.',
        explanation: 'Câu đầu bài đọc: "Hôm nay, trường tôi tổ chức ngày hội Mẹ và con."'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 2 • Đọc hiểu',
        question: 'Trong ngày hội, bố của nhân vật “tôi” đã mặc trang phục là:',
        options: ['Bộ quần áo thể thao màu xanh.', 'Bộ áo dài màu đỏ.', 'Bộ đầm nữ màu xanh lá, chiếc mũ rộng vành.', 'Bộ quần áo biểu diễn màu vàng.'],
        answer: 'Bộ đầm nữ màu xanh lá, chiếc mũ rộng vành.',
        explanation: 'Bố mặc bộ đầm nữ màu xanh lá và đội chiếc mũ rộng vành.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 3 • Đọc hiểu',
        question: 'Những hoạt động được tổ chức trong ngày hội “Mẹ và con” là:',
        options: ['Thi nấu ăn, trồng cây và đọc sách.', 'Thi kể chuyện, vẽ tranh và đá bóng.', 'Tham quan bảo tàng và xem phim.', 'Các gian hàng, trò chơi và biểu diễn nghệ thuật.'],
        answer: 'Các gian hàng, trò chơi và biểu diễn nghệ thuật.',
        explanation: 'Sân trường nhộn nhịp với các gian hàng, trò chơi và sân khấu biểu diễn nghệ thuật.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 4 • Ý nghĩa',
        question: 'Chi tiết “Dù không có mẹ, anh em tôi vẫn hạnh phúc đủ đầy trong tình yêu thương của bố” cho thấy:',
        options: ['Bố luôn cố gắng bù đắp sự thiếu vắng mẹ bằng tình yêu thương, chăm sóc dành cho con.', 'Bố không muốn các con nhắc đến mẹ.', 'Anh em nhân vật “tôi” không cần sự quan tâm của người khác.', 'Bố chỉ quan tâm đến việc học của các con.'],
        answer: 'Bố luôn cố gắng bù đắp sự thiếu vắng mẹ bằng tình yêu thương, chăm sóc dành cho con.',
        explanation: 'Tình yêu thương của bố đã bù đắp sự thiếu vắng mẹ.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 5 • Từ đồng nghĩa',
        question: 'Từ có thể thay thế cho từ “chăm sóc” trong câu “Bố luôn chăm sóc anh em tôi chu đáo.” mà không làm thay đổi nghĩa của câu là:',
        options: ['Bỏ mặc.', 'Quan tâm.', 'Trách móc.', 'Xa cách.'],
        answer: 'Quan tâm.',
        explanation: 'Quan tâm đồng nghĩa với chăm sóc trong ngữ cảnh này.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'mcq', form: 'Câu 6 • Nghĩa gốc & chuyển',
        question: 'Từ “chân” được dùng với nghĩa gốc trong câu:',
        options: ['Hoàng hôn buông xuống, những tia nắng cuối ngày tắt hẳn nơi chân trời.', 'Những đám mây trắng bồng bềnh trôi ngang chân núi.', 'Sau cơn mưa, đàn gà con lon ton chạy theo chân gà mẹ đi kiếm mồi.', 'Chiếc bàn gỗ trong phòng khách bị gãy mất một chân.'],
        answer: 'Sau cơn mưa, đàn gà con lon ton chạy theo chân gà mẹ đi kiếm mồi.',
        explanation: 'Chân gà mẹ chỉ bộ phận cơ thể (nghĩa gốc). Chân trời, chân núi, chân bàn là nghĩa chuyển.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'inline-fill', form: 'Câu 7 • Liên kết câu',
        question: 'Chọn các từ ngữ thích hợp trong bảng để điền trực tiếp vào chỗ trống (1)–(4):',
        wordBank: ['ông', 'em', 'đó', 'và'],
        lines: [
          { text: 'Bố em là người rất chăm chỉ. Hằng ngày, (1) {{1}} đi làm từ sáng sớm. Buổi tối, bố thường kể chuyện (2) {{2}} trò chuyện cùng em. Những câu chuyện (3) {{3}} giúp em hiểu thêm nhiều điều hay. Em rất yêu quý bố và luôn biết ơn những điều bố dành cho (4) {{4}}.' }
        ],
        blanks: {
          '1': { answer: 'ông', placeholder: '(1)' },
          '2': { answer: 'và', placeholder: '(2)' },
          '3': { answer: 'đó', placeholder: '(3)' },
          '4': { answer: 'em', placeholder: '(4)' }
        },
        explanation: '(1) ông • (2) và • (3) đó • (4) em.'
      },
      {
        part: 'A. TRẮC NGHIỆM & ĐỌC HIỂU (7,0 điểm)',
        type: 'match', form: 'Câu 8 • Nối kiến thức Tiếng Việt',
        question: 'Nối tên gọi ở cột A với câu tương ứng ở cột B:',
        left: [
          { id: '1', text: 'Đại từ xưng hô' },
          { id: '2', text: 'Kết từ' },
          { id: '3', text: 'Điệp từ' },
          { id: '4', text: 'Dấu gạch ngang' }
        ],
        right: [
          { id: 'a', text: 'Bố và tôi bước ra khỏi cổng trường.' },
          { id: 'b', text: 'Em yêu quê hương, yêu dòng sông, yêu cánh đồng lúa chín vàng.' },
          { id: 'c', text: 'Chúng tôi cười đùa và chạy nhảy khắp nơi.' },
          { id: 'd', text: 'Bố – người hùng không chỉ chiếm được trái tim của tôi, mà còn của mọi người xung quanh.' }
        ],
        answerMap: { '1': 'c', '2': 'a', '3': 'b', '4': 'd' },
        explanation: '1–c (Chúng tôi), 2–a (và), 3–b (lặp từ yêu), 4–d (dấu gạch ngang chú thích).'
      },
      {
        part: 'B. TỰ LUẬN (3,0 điểm)',
        type: 'essay', form: 'Câu 9 • Nội dung chính',
        question: 'Em hãy nêu nội dung chính của bài đọc “Ngày hạnh phúc”.',
        sampleAnswer: 'Bài đọc ca ngợi tình yêu thương bao la, sự hi sinh và tấm lòng ấm áp của người bố dành cho con; dù thiếu vắng mẹ nhưng hai anh em vẫn có một ngày hội thật hạnh phúc và tự hào về bố.'
      },
      {
        part: 'B. TỰ LUẬN (3,0 điểm)',
        type: 'essay', form: 'Câu 10 • Cảm nhận',
        question: 'Chi tiết nào trong bài đọc khiến em xúc động nhất? Vì sao?',
        sampleAnswer: 'Gợi ý: Chi tiết bố mặc bộ đầm nữ màu xanh lá, đội mũ rộng vành xuất hiện ở ngày hội “Mẹ và con” và nói “Mẹ của con đã ở đây!” vì cho thấy bố rất yêu thương, thấu hiểu và sẵn sàng làm mọi điều để con không thấy tủi thân.'
      },
      {
        part: 'B. TỰ LUẬN (3,0 điểm)',
        type: 'essay', form: 'Câu 11 • Đặt câu',
        question: 'Đặt một câu có sử dụng dấu gạch ngang (để đánh dấu bộ phận chú thích, giải thích) nói về tình yêu thương của bố mẹ dành cho con.',
        sampleAnswer: 'Gợi ý: Mẹ – người luôn âm thầm thức khuya dậy sớm – luôn dành cho em những điều tốt đẹp nhất.'
      }
    ]
  },
  {
    id: 'tv5_de1',
    title: 'Đề Số 1 — Cánh đồng mùa gặt',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Cánh đồng mùa gặt", đại từ xưng hô, từ đồng nghĩa, nghĩa gốc/nghĩa chuyển và cặp kết từ.',
    passageTitle: 'Cánh đồng mùa gặt',
    passage: `Tháng Mười, cánh đồng làng tôi chín vàng như một tấm thảm khổng lồ trải dài tới tận chân đê. Gió thổi qua, những bông lúa trĩu hạt nghiêng mình, xô vào nhau xào xạc như đang thì thầm kể chuyện mùa màng. Mùi lúa chín thơm ngai ngái quyện trong nắng sớm, theo gió bay vào từng ngõ xóm.

Từ tờ mờ sáng, các bác nông dân đã ra đồng. Tiếng máy gặt rì rầm, tiếng nói cười rộn rã khắp nơi. Bố tôi vừa đánh xe trâu chở lúa về sân vừa huýt sáo một điệu dân ca quen thuộc. Mẹ tôi đội nón lá, tay thoăn thoắt ôm những bó lúa vàng óng. Lũ trẻ chúng tôi chạy theo sau, nhặt từng bông lúa rơi để mang về cho đàn gà.

Buổi trưa, cả nhà ngồi nghỉ dưới gốc đa đầu làng. Bát nước chè xanh mát lạnh, nắm cơm nắm muối vừng sao mà ngon đến lạ. Nhìn những gương mặt rám nắng mà rạng rỡ nụ cười, tôi hiểu rằng hạt gạo làm ra thấm đẫm biết bao mồ hôi, công sức. Tôi tự nhủ sẽ không bao giờ để rơi vãi một hạt cơm nào nữa.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Cánh đồng làng được so sánh với hình ảnh nào?', options: ['Một tấm thảm khổng lồ', 'Một bức tranh nhiều màu', 'Một biển nước mênh mông', 'Một dải lụa xanh'], answer: 'Một tấm thảm khổng lồ', explanation: 'Câu đầu bài đọc viết: "cánh đồng làng tôi chín vàng như một tấm thảm khổng lồ".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Âm thanh nào KHÔNG được nhắc đến trong bài?', options: ['Tiếng chim hót', 'Tiếng lúa xào xạc', 'Tiếng nói cười rộn rã', 'Tiếng máy gặt rì rầm'], answer: 'Tiếng chim hót', explanation: 'Bài chỉ nhắc tiếng lúa xào xạc, tiếng máy gặt rì rầm và tiếng nói cười rộn rã.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Bố của bạn nhỏ làm gì trong ngày mùa?', options: ['Đánh xe trâu chở lúa về sân', 'Ôm những bó lúa vàng', 'Lái máy gặt', 'Nhặt bông lúa rơi'], answer: 'Đánh xe trâu chở lúa về sân', explanation: 'Trong bài: "Bố tôi vừa đánh xe trâu chở lúa về sân vừa huýt sáo...".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Lũ trẻ nhặt những bông lúa rơi để làm gì?', options: ['Mang về cho đàn gà', 'Trang trí nhà cửa', 'Mang đi bán', 'Làm đồ chơi'], answer: 'Mang về cho đàn gà', explanation: 'Trong bài: "nhặt từng bông lúa rơi để mang về cho đàn gà".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Biện pháp tu từ', question: 'Câu “những bông lúa trĩu hạt nghiêng mình, xô vào nhau xào xạc như đang thì thầm kể chuyện” sử dụng biện pháp nghệ thuật nào?', options: ['Nhân hoá', 'Liệt kê', 'Đảo ngữ', 'Điệp từ'], answer: 'Nhân hoá', explanation: 'Bông lúa được nhân hóa với hành động "nghiêng mình", "thì thầm kể chuyện".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Ý nghĩa bài đọc', question: 'Bạn nhỏ rút ra điều gì sau ngày mùa?', options: ['Hạt gạo thấm đẫm mồ hôi, công sức nên phải quý trọng', 'Không nên ra đồng khi trời nắng', 'Làm ruộng rất vui và nhẹ nhàng', 'Cơm nắm muối vừng là món ăn ngon nhất'], answer: 'Hạt gạo thấm đẫm mồ hôi, công sức nên phải quý trọng', explanation: 'Bạn nhỏ tự nhủ sẽ không bao giờ để rơi vãi một hạt cơm nào nữa.' },
      { type: 'mcq', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10 • Nghĩa gốc & chuyển', question: 'Từ “chân” trong câu nào được dùng với nghĩa gốc?', options: ['Em bé bị ngã, xước cả chân.', 'Cánh đồng trải dài tới tận chân đê.', 'Chiếc bàn bị gãy một chân.'], answer: 'Em bé bị ngã, xước cả chân.', explanation: '"Xước cả chân" chỉ bộ phận cơ thể người (nghĩa gốc). Chân đê, chân bàn là nghĩa chuyển.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 7 • Cảm nhận', question: 'Em có suy nghĩ gì về công việc của những người nông dân trong bài đọc? Em sẽ làm gì để thể hiện sự biết ơn họ?', sampleAnswer: 'Người nông dân làm việc vất vả, chăm chỉ, "một nắng hai sương" để làm ra hạt gạo. Em rất biết ơn, kính trọng họ và sẽ ăn hết phần cơm, không để rơi vãi, giúp đỡ bố mẹ việc nhà.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8 & 9 • Xưng hô & Đồng nghĩa', question: '1) Tìm các từ dùng để xưng hô trong đoạn: "Để tớ giúp cậu một tay nhé! – Cảm ơn bạn. Chúng mình cùng khiêng cho nhanh."\n2) Tìm 2 từ đồng nghĩa với từ "rạng rỡ".', sampleAnswer: '1) Các từ xưng hô: tớ, cậu, bạn, chúng mình.\n2) Từ đồng nghĩa với "rạng rỡ": tươi tắn, tươi rói, rạng ngời, hớn hở.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 11 • Đặt câu', question: 'Đặt một câu có sử dụng cặp kết từ “vì… nên…” nói về công việc của người nông dân.', sampleAnswer: 'Gợi ý: Vì các bác nông dân chăm chỉ cấy cày nên năm nay lúa được mùa.' }
    ]
  },
  {
    id: 'tv5_de2',
    title: 'Đề Số 2 — Người bạn mới',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Người bạn mới", dấu gạch ngang, tra từ điển, từ loại (danh từ, động từ, tính từ).',
    passageTitle: 'Người bạn mới',
    passage: `Năm học mới, lớp tôi có thêm một bạn chuyển từ miền núi về. Bạn tên là Pó, nước da bánh mật, đôi mắt to tròn và hơi rụt rè. Giờ ra chơi, Pó thường ngồi một mình ở góc sân, lặng lẽ nhìn các bạn đá cầu.

Một hôm, cô giáo giao cho cả lớp làm sản phẩm trang trí cho ngày hội của trường. Nhóm tôi loay hoay mãi vẫn chưa nghĩ ra ý tưởng. Pó rụt rè đề nghị: “Hay là mình đan một tấm thảm nhỏ bằng sợi màu? Ở quê mình, ai cũng biết đan.” Thế rồi đôi tay nhỏ nhắn của bạn thoăn thoắt luồn từng sợi len đỏ, vàng, xanh. Chẳng mấy chốc, những hoa văn hình con chim, ngôi nhà sàn hiện lên rực rỡ. Cả nhóm trầm trồ thán phục.

Tấm thảm của nhóm tôi được treo ở vị trí trang trọng nhất trong ngày hội. Từ hôm ấy, Pó không còn ngồi một mình nữa. Bạn dạy chúng tôi đan, còn chúng tôi rủ bạn chơi đá cầu, nhảy dây. Tôi nhận ra rằng mỗi người bạn đều có một điều đặc biệt, chỉ cần ta mở lòng là sẽ khám phá được.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Bạn Pó chuyển đến lớp từ đâu?', options: ['Từ miền núi', 'Từ vùng biển', 'Từ thành phố', 'Từ nước ngoài'], answer: 'Từ miền núi', explanation: 'Câu mở đầu: "lớp tôi có thêm một bạn chuyển từ miền núi về".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Lúc mới đến lớp, giờ ra chơi Pó thường làm gì?', options: ['Ngồi một mình ở góc sân nhìn các bạn đá cầu', 'Đan thảm bằng len', 'Ở trong lớp đọc sách', 'Đá cầu cùng các bạn'], answer: 'Ngồi một mình ở góc sân nhìn các bạn đá cầu', explanation: 'Đoạn 1 nêu rõ Pó ngồi một mình ở góc sân, lặng lẽ nhìn các bạn đá cầu.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Pó đã đề nghị nhóm làm sản phẩm gì?', options: ['Đan một tấm thảm nhỏ bằng sợi màu', 'Làm một chiếc đèn lồng', 'Cắt hoa giấy', 'Vẽ một bức tranh'], answer: 'Đan một tấm thảm nhỏ bằng sợi màu', explanation: 'Pó đề nghị: "Hay là mình đan một tấm thảm nhỏ bằng sợi màu?".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Những hoa văn nào xuất hiện trên tấm thảm?', options: ['Hình con chim, ngôi nhà sàn', 'Hình ngôi sao, mặt trăng', 'Hình bông hoa, ông mặt trời', 'Hình con cá, con thuyền'], answer: 'Hình con chim, ngôi nhà sàn', explanation: 'Đoạn 2: "những hoa văn hình con chim, ngôi nhà sàn hiện lên rực rỡ".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Từ ngữ', question: 'Từ ngữ nào cho thấy Pó đan rất khéo và nhanh?', options: ['Thoăn thoắt', 'Loay hoay', 'Lặng lẽ', 'Rụt rè'], answer: 'Thoăn thoắt', explanation: '"Thoăn thoắt" miêu tả động tác nhanh nhẹn, khéo léo.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Thông điệp', question: 'Câu chuyện muốn nói với em điều gì?', options: ['Mỗi người bạn đều có điều đặc biệt, hãy mở lòng để kết bạn', 'Ngày hội ở trường rất vui', 'Học sinh miền núi đan thảm giỏi hơn', 'Không nên chơi đá cầu trong giờ ra chơi'], answer: 'Mỗi người bạn đều có điều đặc biệt, hãy mở lòng để kết bạn', explanation: 'Câu kết bài: "mỗi người bạn đều có một điều đặc biệt, chỉ cần ta mở lòng là sẽ khám phá được".' },
      { type: 'mcq', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 9 • Tra từ điển', question: 'Thứ tự các bước tra nghĩa từ "hoa văn" trong từ điển là:', options: ['Chọn từ điển -> Tìm chữ H -> Tìm mục từ "hoa văn" -> Đọc nghĩa và ví dụ', 'Tìm chữ H -> Chọn từ điển -> Đọc nghĩa -> Tìm mục từ', 'Đọc nghĩa -> Chọn từ điển -> Tìm chữ H -> Tìm mục từ'], answer: 'Chọn từ điển -> Tìm chữ H -> Tìm mục từ "hoa văn" -> Đọc nghĩa và ví dụ', explanation: 'Quy trình chuẩn 4 bước: Chọn từ điển tiếng Việt -> Tìm phần chữ H -> Tìm mục từ "hoa văn" -> Đọc nghĩa và ví dụ.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8 & 10 • Dấu gạch ngang & Từ loại', question: '1) Nêu tác dụng dấu gạch ngang trong câu: Pó rụt rè đề nghị:\n– Hay là mình đan một tấm thảm nhỏ bằng sợi màu?\n2) Xếp các từ vào nhóm Danh từ, Động từ, Tính từ: rụt rè, đan, tấm thảm, thán phục, ngôi nhà, rực rỡ.', sampleAnswer: '1) Dấu gạch ngang đánh dấu chỗ bắt đầu lời nói của nhân vật (Pó) trong đối thoại.\n2) Danh từ: tấm thảm, ngôi nhà. Động từ: đan, thán phục. Tính từ: rụt rè, rực rỡ.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 11 • Đặt câu', question: 'Đặt một câu có sử dụng cặp kết từ “tuy… nhưng…” nói về một người bạn của em.', sampleAnswer: 'Gợi ý: Tuy Lan nhỏ tuổi nhất lớp nhưng bạn học rất giỏi.' }
    ]
  },
  {
    id: 'tv5_de3',
    title: 'Đề Số 3 — Chiếc áo len của bà',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Chiếc áo len của bà", đại từ, điền kết từ (và, nhưng, của, bằng) và từ nhiều nghĩa "ấm".',
    passageTitle: 'Chiếc áo len của bà',
    passage: `Mùa đông năm ấy, bà ngoại lên thăm nhà tôi. Trong chiếc túi vải đã bạc màu, bà mang theo mấy cuộn len và đôi que đan bằng tre. Tối nào cũng vậy, sau bữa cơm, bà lại ngồi bên chiếc đèn bàn, đôi tay gầy guộc chậm rãi đưa từng mũi len.

Tôi tò mò hỏi bà đan gì, bà chỉ cười hiền: “Bí mật!”. Có hôm tôi đi học về muộn, thấy bà vẫn ngồi đan, đôi mắt nheo lại sau cặp kính lão. Mẹ bảo bà mắt kém rồi, đan chậm lắm. Tôi thấy thương bà vô cùng.

Sáng sinh nhật tôi, bà đưa cho tôi một chiếc áo len màu xanh da trời, ngực áo có thêu hình một chú chim nhỏ đang tung cánh. Bà bảo: “Bà mong cháu như con chim này, chăm ngoan và bay thật xa.” Tôi mặc áo vào, thấy ấm áp lạ thường, cái ấm không chỉ từ những sợi len mà còn từ tình yêu thương bà gửi gắm trong đó.

Bây giờ chiếc áo đã chật, nhưng tôi vẫn cất giữ cẩn thận trong tủ. Mỗi lần nhìn thấy nó, tôi lại nhớ tới dáng bà cặm cụi bên ánh đèn mùa đông năm nào.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Bà ngoại mang theo những gì khi lên thăm nhà bạn nhỏ?', options: ['Mấy cuộn len và đôi que đan bằng tre', 'Quà bánh và hoa quả', 'Sách truyện cho cháu', 'Một chiếc áo len đã đan xong'], answer: 'Mấy cuộn len và đôi que đan bằng tre', explanation: 'Đoạn 1: "bà mang theo mấy cuộn len và đôi que đan bằng tre".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Bà thường đan len vào lúc nào?', options: ['Buổi tối, sau bữa cơm', 'Buổi sáng sớm', 'Khi cháu đi học', 'Buổi trưa'], answer: 'Buổi tối, sau bữa cơm', explanation: 'Đoạn 1: "Tối nào cũng vậy, sau bữa cơm, bà lại ngồi bên chiếc đèn bàn...".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Vì sao bạn nhỏ thấy thương bà vô cùng?', options: ['Vì bà mắt kém mà vẫn cặm cụi đan cho cháu', 'Vì bà phải đi xa', 'Vì bà bị ốm', 'Vì bà không có áo ấm'], answer: 'Vì bà mắt kém mà vẫn cặm cụi đan cho cháu', explanation: 'Mẹ bảo bà mắt kém rồi, đan chậm lắm mà bà vẫn ngồi đan.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Trên ngực chiếc áo len có thêu hình gì?', options: ['Một chú chim nhỏ đang tung cánh', 'Tên của bạn nhỏ', 'Một bông hoa', 'Một ngôi sao'], answer: 'Một chú chim nhỏ đang tung cánh', explanation: 'Đoạn 3: "ngực áo có thêu hình một chú chim nhỏ đang tung cánh".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Đọc hiểu', question: 'Theo bạn nhỏ, chiếc áo ấm áp lạ thường vì sao?', options: ['Vì chứa đựng tình yêu thương của bà', 'Vì áo có màu xanh', 'Vì áo rất dày', 'Vì trời không lạnh'], answer: 'Vì chứa đựng tình yêu thương của bà', explanation: 'Cái ấm không chỉ từ sợi len mà còn từ tình yêu thương bà gửi gắm.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Đọc hiểu', question: 'Vì sao chiếc áo đã chật mà bạn nhỏ vẫn cất giữ cẩn thận?', options: ['Vì đó là kỉ niệm gắn với tình yêu thương của bà', 'Vì áo còn mới', 'Vì mẹ không cho vứt đi', 'Vì áo rất đắt tiền'], answer: 'Vì đó là kỉ niệm gắn với tình yêu thương của bà', explanation: 'Mỗi lần nhìn thấy nó, bạn nhỏ lại nhớ tới dáng bà cặm cụi bên ánh đèn.' },
      { type: 'fill', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10a • Kết từ', question: 'Điền kết từ thích hợp (và, nhưng, của, bằng): Đôi que đan .......... tre.', answer: 'bằng', explanation: 'Đôi que đan bằng tre.' },
      { type: 'fill', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10b • Kết từ', question: 'Điền kết từ thích hợp (và, nhưng, của, bằng): Chiếc áo đã chật .......... em vẫn giữ.', answer: 'nhưng', explanation: 'Chiếc áo đã chật nhưng em vẫn giữ.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8, 9, 11 • Ngữ pháp & Từ vựng', question: '1) Tìm đại từ trong đoạn: "Bà mong cháu như con chim này, chăm ngoan và bay thật xa. Tôi mặc áo vào. Nó ấm áp lạ thường."\n2) Từ "ấm" trong "áo len ấm áp" (a) và "giọng nói ấm áp" (b), từ nào mang nghĩa gốc, từ nào mang nghĩa chuyển?', sampleAnswer: '1) Đại từ: Tôi, Nó (bà, cháu là danh từ dùng để xưng hô).\n2) a) "ấm" chỉ nhiệt độ nóng vừa phải, dễ chịu -> nghĩa gốc.\nb) "ấm" chỉ giọng nói êm, truyền cảm -> nghĩa chuyển.' }
    ]
  },
  {
    id: 'tv5_de4',
    title: 'Đề Số 4 — Dòng sông quê',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Dòng sông quê", điệp từ "Sông quê", nghĩa gốc/chuyển của từ "chạy" và thay từ bằng đại từ.',
    passageTitle: 'Dòng sông quê',
    passage: `Quê tôi có một dòng sông nhỏ uốn quanh làng như một dải lụa mềm. Buổi sớm, mặt sông phủ một lớp sương mỏng, lững lờ trôi. Khi ông mặt trời vừa nhô lên sau rặng tre, dòng sông bỗng bừng tỉnh, lấp lánh muôn vàn vảy bạc.

Dòng sông là bạn của cả làng. Các bà, các mẹ ra bến giặt giũ, vo gạo. Những chiếc thuyền nan chở đầy rau xanh, cá tôm ngược xuôi họp chợ. Mùa hè, lũ trẻ chúng tôi tắm sông, té nước vào nhau cười vang cả một khúc sông. Chiều chiều, đàn trâu thong thả xuống sông uống nước, in bóng xuống mặt nước trong veo.

Thế nhưng, mấy năm gần đây, có lúc dòng sông trở nên đục ngầu vì rác thải. Những túi ni lông vướng vào bụi cỏ ven bờ. Đàn cá ít dần. Thấy vậy, đoàn thanh niên trong làng đã phát động phong trào “Giữ dòng sông xanh”. Mỗi sáng Chủ nhật, cả làng cùng nhau vớt rác, trồng cây ven bờ. Dòng sông dần trong lại, hiền hoà như xưa.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Dòng sông quê được so sánh với hình ảnh nào?', options: ['Một dải lụa mềm', 'Một tấm gương', 'Một con đường', 'Một con rắn khổng lồ'], answer: 'Một dải lụa mềm', explanation: 'Câu 1: "uốn quanh làng như một dải lụa mềm".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Khi mặt trời lên, dòng sông được miêu tả như thế nào?', options: ['Bừng tỉnh, lấp lánh muôn vàn vảy bạc', 'Im lìm, tối thẫm', 'Phủ một lớp sương mỏng', 'Đục ngầu vì rác thải'], answer: 'Bừng tỉnh, lấp lánh muôn vàn vảy bạc', explanation: 'Đoạn 1: "dòng sông bỗng bừng tỉnh, lấp lánh muôn vàn vảy bạc".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Hoạt động nào của người dân KHÔNG được nhắc đến bên dòng sông?', options: ['Đánh bắt cá bằng lưới điện', 'Giặt giũ, vo gạo', 'Chở rau, cá tôm đi chợ', 'Trẻ em tắm sông'], answer: 'Đánh bắt cá bằng lưới điện', explanation: 'Không có chi tiết đánh bắt cá bằng lưới điện trong bài.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Vì sao có lúc dòng sông trở nên đục ngầu?', options: ['Vì rác thải', 'Vì thuyền qua lại nhiều', 'Vì đàn trâu xuống tắm', 'Vì mưa lũ'], answer: 'Vì rác thải', explanation: 'Đoạn 3: "có lúc dòng sông trở nên đục ngầu vì rác thải".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Đọc hiểu', question: 'Phong trào “Giữ dòng sông xanh” gồm những việc làm nào?', options: ['Vớt rác, trồng cây ven bờ', 'Xây đập ngăn sông', 'Cấm thuyền đi lại', 'Thả nhiều cá xuống sông'], answer: 'Vớt rác, trồng cây ven bờ', explanation: 'Cả làng cùng nhau vớt rác, trồng cây ven bờ.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Thông điệp', question: 'Bài đọc muốn nhắn nhủ điều gì?', options: ['Hãy chung tay bảo vệ dòng sông, giữ gìn môi trường', 'Dòng sông chỉ đẹp vào buổi sáng', 'Nên dùng nhiều túi ni lông', 'Không nên tắm sông vào mùa hè'], answer: 'Hãy chung tay bảo vệ dòng sông, giữ gìn môi trường', explanation: 'Thông điệp bảo vệ nguồn nước và môi trường sống.' },
      { type: 'mcq', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 9 • Nghĩa gốc & chuyển', question: 'Từ “chạy” trong câu nào mang nghĩa gốc?', options: ['Lũ trẻ chạy ào xuống bến sông.', 'Con đường chạy dọc theo bờ sông.', 'Chiếc thuyền máy chạy rất nhanh.'], answer: 'Lũ trẻ chạy ào xuống bến sông.', explanation: '"Lũ trẻ chạy" là hoạt động di chuyển bằng chân của người/động vật (nghĩa gốc).' },
      { type: 'fill', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10 • Đại từ thay thế', question: 'Thay từ "dòng sông" ở câu sau bằng một đại từ thích hợp: "Dòng sông là bạn của cả làng. Người dân rất yêu quý .........."', answer: 'nó', explanation: 'Người dân rất yêu quý nó.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 7, 8, 11 • Điệp từ & Đặt câu', question: '1) Tìm điệp từ trong khổ thơ: "Sông quê xanh mát dòng trôi / Sông quê in bóng mây trời lửng lơ / Sông quê ôm ấp tuổi thơ / Sông quê mãi mãi đợi chờ em về" và nêu tác dụng.\n2) Đặt câu có cặp kết từ "nếu… thì…" nói về bảo vệ môi trường.', sampleAnswer: '1) Điệp ngữ: "Sông quê" (lặp lại 4 lần) nhấn mạnh hình ảnh dòng sông, thể hiện tình yêu, nỗi nhớ quê hương tha thiết.\n2) Gợi ý: Nếu mọi người không vứt rác xuống sông thì dòng sông sẽ luôn trong xanh.' }
    ]
  },
  {
    id: 'tv5_de5',
    title: 'Đề Số 5 — Cây bàng sân trường',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Cây bàng sân trường", nhân hóa, tính từ chỉ màu sắc, dấu gạch ngang chú thích.',
    passageTitle: 'Cây bàng sân trường',
    passage: `Giữa sân trường em có một cây bàng già. Thân cây to đến mức hai bạn nhỏ dang tay ôm không xuể. Những cành bàng xoè rộng thành từng tầng như những chiếc ô khổng lồ che mát cả một góc sân.

Mỗi mùa, cây bàng lại khoác lên mình một chiếc áo mới. Mùa xuân, cây bật ra những chồi non xanh mơn mởn như ngọn lửa xanh. Mùa hè, tán lá dày xanh thẫm, đón gió mát lành để chúng em nô đùa bên dưới. Mùa thu, quả bàng chín vàng, thơm dìu dịu. Sang đông, lá bàng chuyển sang màu đỏ tía rồi lần lượt rụng xuống, để lại những cành khẳng khiu chờ mùa xuân.

Cây bàng đã chứng kiến biết bao thế hệ học sinh lớn lên. Bác bảo vệ kể rằng cây do những thầy cô đầu tiên của trường trồng từ mấy chục năm trước. Ngày chia tay mái trường, các anh chị lớp Năm thường đứng dưới gốc bàng chụp ảnh lưu niệm. Với chúng em, cây bàng như một người bạn lớn, lặng lẽ che chở và dõi theo từng bước trưởng thành.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Thân cây bàng to như thế nào?', options: ['Hai bạn nhỏ dang tay ôm không xuể', 'To bằng cột điện', 'Cao hơn nóc trường', 'Một bạn ôm vừa đủ'], answer: 'Hai bạn nhỏ dang tay ôm không xuể', explanation: 'Câu 2 đoạn 1: "Thân cây to đến mức hai bạn nhỏ dang tay ôm không xuể".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Cành bàng xoè rộng được so sánh với hình ảnh nào?', options: ['Những chiếc ô khổng lồ', 'Những tấm thảm', 'Những ngọn lửa xanh', 'Những cánh tay'], answer: 'Những chiếc ô khổng lồ', explanation: 'Đoạn 1: "xoè rộng thành từng tầng như những chiếc ô khổng lồ".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Vào mùa nào lá bàng chuyển sang màu đỏ tía rồi rụng xuống?', options: ['Mùa đông', 'Mùa xuân', 'Mùa hè', 'Mùa thu'], answer: 'Mùa đông', explanation: 'Đoạn 2: "Sang đông, lá bàng chuyển sang màu đỏ tía rồi lần lượt rụng xuống".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Ai đã trồng cây bàng?', options: ['Những thầy cô đầu tiên của trường', 'Bác bảo vệ', 'Học sinh khoá đầu tiên', 'Các anh chị lớp Năm'], answer: 'Những thầy cô đầu tiên của trường', explanation: 'Bác bảo vệ kể cây do những thầy cô đầu tiên của trường trồng.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Biện pháp tu từ', question: 'Câu “Mỗi mùa, cây bàng lại khoác lên mình một chiếc áo mới” sử dụng biện pháp nghệ thuật nào?', options: ['Nhân hoá', 'Điệp ngữ', 'So sánh', 'Liệt kê'], answer: 'Nhân hoá', explanation: 'Cây bàng biết "khoác lên mình chiếc áo mới" như con người.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Đọc hiểu', question: 'Với các bạn học sinh, cây bàng giống như:', options: ['Một người bạn lớn, lặng lẽ che chở', 'Một người lạ', 'Một vị khách', 'Một món đồ chơi'], answer: 'Một người bạn lớn, lặng lẽ che chở', explanation: 'Câu cuối bài đọc.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8, 9, 11 • Tính từ, Đồng nghĩa, Dấu gạch ngang', question: '1) Tìm các tính từ chỉ màu sắc trong đoạn văn thứ hai.\n2) Tìm 2 từ đồng nghĩa với "khẳng khiu".\n3) Nêu tác dụng dấu gạch ngang trong câu: "Cây bàng – người bạn lớn của học trò – đã đứng đó mấy chục năm."', sampleAnswer: '1) Tính từ chỉ màu sắc: xanh mơn mởn, xanh thẫm, vàng, đỏ tía.\n2) Từ đồng nghĩa với "khẳng khiu": gầy guộc, trơ trụi, mảnh khảnh.\n3) Dấu gạch ngang đánh dấu bộ phận chú thích, giải thích ("người bạn lớn của học trò") cho "cây bàng".' }
    ]
  },
  {
    id: 'tv5_de6',
    title: 'Đề Số 6 — Bữa cơm chiều',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Bữa cơm chiều", từ xưng hô, nối từ đồng nghĩa, kết từ và cặp kết từ "không những... mà còn...".',
    passageTitle: 'Bữa cơm chiều',
    passage: `Nhà tôi có một thói quen mà ai cũng giữ: bữa cơm chiều luôn đông đủ mọi người. Dù bận rộn đến đâu, bố mẹ cũng cố gắng về nhà trước bảy giờ tối. Tôi và em gái thì có nhiệm vụ dọn mâm, lấy bát đũa.

Mâm cơm nhà tôi giản dị lắm: một đĩa rau muống luộc xanh mướt, bát canh cua mồng tơi, đĩa cá kho thơm lừng. Ông nội ngồi ở đầu mâm, mọi người mời ông bà trước rồi mới cầm đũa. Bên mâm cơm, cả nhà kể cho nhau nghe chuyện trong ngày. Bố kể về công trình mới, mẹ kể chuyện ở chợ, em gái khoe được cô khen viết chữ đẹp. Tiếng cười cứ thế vang lên khắp gian bếp nhỏ.

Có lần, tôi mải xem ti vi nên không ra ăn cơm cùng mọi người. Ông gọi tôi lại, ân cần bảo: “Bữa cơm gia đình không chỉ để ăn no, cháu ạ. Đó là lúc mọi người được ở bên nhau.” Từ hôm đó, tôi hiểu rằng mỗi bữa cơm chiều chính là sợi dây gắn kết yêu thương của cả nhà.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Thói quen mà cả nhà bạn nhỏ luôn giữ là gì?', options: ['Bữa cơm chiều luôn đông đủ mọi người', 'Đi chơi vào cuối tuần', 'Ăn cơm ngoài hàng', 'Xem ti vi sau bữa tối'], answer: 'Bữa cơm chiều luôn đông đủ mọi người', explanation: 'Câu đầu bài đọc.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Nhiệm vụ của bạn nhỏ và em gái trước bữa cơm là gì?', options: ['Dọn mâm, lấy bát đũa', 'Rửa bát', 'Đi chợ', 'Nấu cơm'], answer: 'Dọn mâm, lấy bát đũa', explanation: 'Đoạn 1: "Tôi và em gái thì có nhiệm vụ dọn mâm, lấy bát đũa".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Món ăn nào KHÔNG có trong mâm cơm nhà bạn nhỏ?', options: ['Gà rán', 'Rau muống luộc', 'Cá kho', 'Canh cua mồng tơi'], answer: 'Gà rán', explanation: 'Mâm cơm có rau muống luộc, canh cua mồng tơi, cá kho.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Trước khi cầm đũa, mọi người làm gì?', options: ['Mời ông bà', 'Đọc sách', 'Bật ti vi', 'Chụp ảnh mâm cơm'], answer: 'Mời ông bà', explanation: 'Đoạn 2: "mọi người mời ông bà trước rồi mới cầm đũa".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Đọc hiểu', question: 'Ông nội muốn nhắn nhủ điều gì với cháu?', options: ['Bữa cơm gia đình là lúc mọi người được ở bên nhau', 'Không được xem ti vi', 'Phải ăn nhiều rau', 'Phải ăn thật no'], answer: 'Bữa cơm gia đình là lúc mọi người được ở bên nhau', explanation: 'Lời ông nội: "Bữa cơm gia đình không chỉ để ăn no, cháu ạ. Đó là lúc mọi người được ở bên nhau."' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Giải nghĩa từ', question: 'Từ “gắn kết” trong câu cuối có nghĩa là:', options: ['Làm cho các thành viên gần gũi, yêu thương nhau', 'Ngồi sát cạnh nhau', 'Dán chặt các đồ vật lại', 'Buộc dây vào nhau'], answer: 'Làm cho các thành viên gần gũi, yêu thương nhau', explanation: 'Sợi dây gắn kết yêu thương nghĩa là làm mọi người gần gũi, yêu thương nhau.' },
      {
        type: 'match', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 9 • Nối từ đồng nghĩa',
        question: 'Nối mỗi từ ở cột A với từ đồng nghĩa ở cột B:',
        left: [
          { id: '1', text: 'giản dị' },
          { id: '2', text: 'ân cần' },
          { id: '3', text: 'thơm lừng' },
          { id: '4', text: 'rộn ràng' }
        ],
        right: [
          { id: 'a', text: 'chu đáo' },
          { id: 'b', text: 'đơn sơ' },
          { id: 'c', text: 'nhộn nhịp' },
          { id: 'd', text: 'thơm phức' }
        ],
        answerMap: { '1': 'b', '2': 'a', '3': 'd', '4': 'c' },
        explanation: 'giản dị – đơn sơ; ân cần – chu đáo; thơm lừng – thơm phức; rộn ràng – nhộn nhịp.'
      },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10 & 11 • Kết từ & Đặt câu', question: '1) Điền kết từ thích hợp: "Bữa cơm .......... giản dị .......... luôn đầy ắp tiếng cười. Em thích bữa cơm chiều .......... cả nhà được ở bên nhau."\n2) Đặt câu với cặp kết từ "không những… mà còn…" nói về người thân.', sampleAnswer: '1) tuy – nhưng – vì.\n2) Gợi ý: Mẹ em không những nấu ăn ngon mà còn may vá rất khéo.' }
    ]
  },
  {
    id: 'tv5_de7',
    title: 'Đề Số 7 — Ước mơ của Minh',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Ước mơ của Minh", biển đảo Hoàng Sa – Trường Sa, dấu gạch ngang nối liên danh, điệp từ.',
    passageTitle: 'Ước mơ của Minh',
    passage: `Minh sinh ra ở một làng chài ven biển. Ngay từ nhỏ, cậu đã quen với tiếng sóng vỗ rì rào và những con tàu ra khơi lúc bình minh. Bố Minh là ngư dân. Mỗi chuyến biển kéo dài nhiều ngày, mẹ con Minh lại ngóng trông từng chiều.

Một lần, cơn bão lớn ập đến khi tàu của bố đang ở ngoài khơi. Cả làng thấp thỏm lo âu. May mắn thay, nhờ có đài dự báo thời tiết và các chú bộ đội biên phòng ứng cứu kịp thời, tàu của bố đã vào bờ an toàn. Đêm ấy, Minh nằm nghe bố kể chuyện về những cột mốc chủ quyền, về các chú hải quân ngày đêm canh giữ biển trời Tổ quốc.

Từ đó, Minh nuôi ước mơ trở thành một chiến sĩ hải quân. Cậu chăm chỉ học tập, đặc biệt yêu thích môn Lịch sử và Địa lí. Mỗi sáng, Minh dậy sớm chạy bộ dọc bờ biển để rèn luyện sức khoẻ. Trong góc học tập của cậu có treo tấm bản đồ Việt Nam với hai quần đảo Hoàng Sa và Trường Sa được khoanh tròn đỏ. Minh tự nhủ: “Mình sẽ cố gắng để một ngày được góp sức bảo vệ biển đảo quê hương.”`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Minh sinh ra ở đâu?', options: ['Một làng chài ven biển', 'Một thành phố lớn', 'Một làng quê đồng bằng', 'Một bản làng vùng núi'], answer: 'Một làng chài ven biển', explanation: 'Câu 1: "Minh sinh ra ở một làng chài ven biển".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Bố của Minh làm nghề gì?', options: ['Ngư dân', 'Bác sĩ', 'Bộ đội hải quân', 'Thầy giáo'], answer: 'Ngư dân', explanation: 'Đoạn 1: "Bố Minh là ngư dân".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Nhờ đâu tàu của bố Minh vào bờ an toàn trong cơn bão?', options: ['Nhờ dự báo thời tiết và bộ đội biên phòng ứng cứu kịp thời', 'Nhờ tàu của bố rất to', 'Nhờ cơn bão tự tan', 'Nhờ bố bơi giỏi'], answer: 'Nhờ dự báo thời tiết và bộ đội biên phòng ứng cứu kịp thời', explanation: 'Đoạn 2 nêu rõ nhờ đài dự báo thời tiết và các chú bộ đội biên phòng.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Ước mơ của Minh là gì?', options: ['Trở thành chiến sĩ hải quân', 'Trở thành nhà khoa học', 'Trở thành ngư dân như bố', 'Trở thành thầy giáo'], answer: 'Trở thành chiến sĩ hải quân', explanation: 'Đoạn 3: "Minh nuôi ước mơ trở thành một chiến sĩ hải quân".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Đọc hiểu', question: 'Minh đã làm gì để thực hiện ước mơ của mình?', options: ['Chăm chỉ học tập và rèn luyện sức khoẻ', 'Theo bố ra khơi đánh cá', 'Chỉ chơi ở bãi biển', 'Đi tham quan các hòn đảo'], answer: 'Chăm chỉ học tập và rèn luyện sức khoẻ', explanation: 'Cậu chăm chỉ học tập và chạy bộ dọc bờ biển rèn luyện sức khỏe.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Chủ quyền biển đảo', question: 'Hai quần đảo được Minh khoanh tròn đỏ trên bản đồ là:', options: ['Hoàng Sa và Trường Sa', 'Cát Bà và Côn Đảo', 'Cô Tô và Bạch Long Vĩ', 'Phú Quốc và Lý Sơn'], answer: 'Hoàng Sa và Trường Sa', explanation: 'Hai quần đảo Hoàng Sa và Trường Sa của Việt Nam.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8, 9, 10, 11 • Ngữ pháp', question: '1) Nêu tác dụng dấu gạch ngang trong câu: "Chuyến tàu Hải Phòng – Cát Bà chạy mất khoảng một giờ."\n2) Xếp vào Danh từ, Động từ, Tính từ: ngư dân, ngóng trông, bình minh, thấp thỏm, canh giữ, chăm chỉ.\n3) Đặt câu với cặp kết từ "tuy… nhưng…" nói về người lính biển đảo.', sampleAnswer: '1) Dấu gạch ngang nối các từ ngữ chỉ điểm đầu và điểm cuối của một tuyến đường.\n2) Danh từ: ngư dân, bình minh. Động từ: ngóng trông, canh giữ. Tính từ: thấp thỏm, chăm chỉ.\n3) Gợi ý: Tuy sóng to gió lớn nhưng các chú hải quân vẫn kiên cường bám biển.' }
    ]
  },
  {
    id: 'tv5_de8',
    title: 'Đề Số 8 — Phiên chợ Tết',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Phiên chợ Tết", liệt kê & điệp từ, nghĩa gốc/chuyển của từ "mắt", tra từ điển.',
    passageTitle: 'Phiên chợ Tết',
    passage: `Hai mươi tám Tết, mẹ dẫn tôi đi chợ phiên cuối năm. Chợ quê đông vui hơn mọi ngày. Ngay từ đầu chợ, sắc đỏ của câu đối, bao lì xì, sắc vàng của những cành mai, chậu cúc đã rực rỡ cả một khoảng trời.

Hàng lá dong xanh mướt được bó thành từng bó gọn gàng, chờ người mua về gói bánh chưng. Hàng hoa quả bày la liệt những nải chuối xanh, quả bưởi vàng óng, chùm quất đỏ au. Ông đồ ngồi bên chiếc chiếu hoa, nắn nót viết chữ “Phúc”, chữ “An” tặng mọi người. Tiếng mời chào, tiếng mặc cả, tiếng cười nói lẫn vào nhau rộn ràng.

Mẹ mua cho tôi một bộ quần áo mới và chọn cho bà một gói mứt gừng mà bà thích nhất. Trên đường về, mẹ ôm cành đào chúm chím nụ, tôi xách túi lá dong, lòng háo hức chờ đến đêm giao thừa. Phiên chợ Tết không chỉ là nơi mua bán mà còn mang hương vị của mùa xuân, của sự sum vầy, đoàn tụ.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Bạn nhỏ cùng mẹ đi chợ phiên vào ngày nào?', options: ['Hai mươi tám Tết', 'Ngày mùng một Tết', 'Ngày ông Công ông Táo', 'Ngày rằm tháng Giêng'], answer: 'Hai mươi tám Tết', explanation: 'Câu 1: "Hai mươi tám Tết, mẹ dẫn tôi đi chợ phiên cuối năm".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Lá dong được bày bán để làm gì?', options: ['Để gói bánh chưng', 'Để làm quạt', 'Để làm thức ăn cho gia súc', 'Để trang trí nhà cửa'], answer: 'Để gói bánh chưng', explanation: 'Đoạn 2: "chờ người mua về gói bánh chưng".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Ông đồ ngồi ở chợ để làm gì?', options: ['Viết chữ “Phúc”, chữ “An” tặng mọi người', 'Bán câu đối', 'Bán hoa đào', 'Mời chào khách mua lá dong'], answer: 'Viết chữ “Phúc”, chữ “An” tặng mọi người', explanation: 'Đoạn 2: "Ông đồ ngồi bên chiếc chiếu hoa, nắn nót viết chữ Phúc, chữ An tặng mọi người".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Mẹ đã mua gì cho bà?', options: ['Một gói mứt gừng', 'Một chùm quất', 'Một cành đào', 'Một bộ quần áo mới'], answer: 'Một gói mứt gừng', explanation: 'Đoạn 3: "chọn cho bà một gói mứt gừng mà bà thích nhất".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Biện pháp tu từ', question: 'Câu “Tiếng mời chào, tiếng mặc cả, tiếng cười nói lẫn vào nhau rộn ràng” sử dụng biện pháp nào?', options: ['Liệt kê kết hợp điệp từ', 'So sánh', 'Nhân hoá', 'Đảo ngữ'], answer: 'Liệt kê kết hợp điệp từ', explanation: 'Liệt kê các âm thanh kết hợp điệp từ "tiếng".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Ý nghĩa bài đọc', question: 'Theo tác giả, phiên chợ Tết mang ý nghĩa gì?', options: ['Mang hương vị mùa xuân, sự sum vầy, đoàn tụ', 'Là nơi bán nhiều hoa nhất', 'Chỉ là nơi mua bán', 'Là nơi vui chơi của trẻ em'], answer: 'Mang hương vị mùa xuân, sự sum vầy, đoàn tụ', explanation: 'Câu cuối bài đọc.' },
      { type: 'mcq', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10 • Nghĩa gốc & chuyển', question: 'Từ “mắt” trong câu nào mang nghĩa gốc?', options: ['Đôi mắt em bé tròn xoe.', 'Quả na đã mở mắt.', 'Cây tre có nhiều mắt.'], answer: 'Đôi mắt em bé tròn xoe.', explanation: '"Đôi mắt em bé" chỉ bộ phận cơ thể (nghĩa gốc). Mắt na, mắt tre là nghĩa chuyển.' },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8 & 9 • Điệp từ & Đồng nghĩa', question: '1) Nêu tác dụng điệp từ "tiếng" trong câu "Tiếng mời chào, tiếng mặc cả, tiếng cười nói lẫn vào nhau rộn ràng."\n2) Tìm 2 từ đồng nghĩa với "háo hức" và đặt câu.', sampleAnswer: '1) Điệp từ "tiếng" nhấn mạnh âm thanh náo nhiệt, rộn ràng của phiên chợ Tết.\n2) Từ đồng nghĩa: náo nức, hồi hộp, nôn nao. Câu: Em náo nức chờ đến ngày khai giảng.' }
    ]
  },
  {
    id: 'tv5_de9',
    title: 'Đề Số 9 — Lá thư gửi thầy',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Lá thư gửi thầy", biện pháp so sánh, đại từ xưng hô, nối từ đồng nghĩa và cặp kết từ "nhờ... mà...".',
    passageTitle: 'Lá thư gửi thầy',
    passage: `Thầy kính mến!

Đã ba năm kể từ ngày em rời mái trường tiểu học, nhưng em vẫn nhớ như in những ngày được thầy dạy dỗ. Em còn nhớ hồi lớp Bốn, em là cậu học trò nghịch ngợm nhất lớp, chữ viết thì xấu như gà bới. Nhiều bạn chê cười, em buồn đến mức chẳng muốn đến trường.

Chính thầy đã kiên nhẫn ở lại sau mỗi buổi học để kèm em luyện chữ. Thầy cầm tay em, uốn từng nét chữ, giọng nói ấm áp: “Chữ có đẹp hay không là do mình có kiên trì hay không, em ạ.” Có hôm trời mưa tầm tã, thầy vẫn đạp xe đến nhà mang cho em cuốn vở luyện chữ mới. Nhờ thầy, cuối năm học ấy, em đạt giải Ba cuộc thi Viết chữ đẹp của trường.

Bây giờ em đã là học sinh lớp Tám. Mỗi lần nắn nót viết bài, em lại nhớ tới đôi bàn tay ấm áp và lời dặn của thầy. Nhân ngày Nhà giáo Việt Nam 20 – 11, em kính chúc thầy luôn mạnh khoẻ, hạnh phúc. Em hứa sẽ luôn cố gắng để không phụ lòng thầy.
Học trò cũ của thầy`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Người viết thư là ai?', options: ['Một học trò cũ của thầy', 'Một bạn học sinh lớp Bốn', 'Một thầy giáo', 'Phụ huynh học sinh'], answer: 'Một học trò cũ của thầy', explanation: 'Bạn nhỏ hiện đã học lớp Tám, viết thư cho thầy tiểu học cũ.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Hồi lớp Bốn, người viết thư gặp khó khăn gì?', options: ['Chữ viết xấu, bị các bạn chê cười', 'Học kém môn Toán', 'Hay bị ốm', 'Nhà ở xa trường'], answer: 'Chữ viết xấu, bị các bạn chê cười', explanation: 'Đoạn 1: "chữ viết thì xấu như gà bới. Nhiều bạn chê cười...".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Thầy giáo đã làm gì để giúp học trò?', options: ['Kiên nhẫn ở lại kèm học trò luyện chữ', 'Chuyển học trò sang lớp khác', 'Phạt học trò chép bài', 'Mời phụ huynh lên gặp'], answer: 'Kiên nhẫn ở lại kèm học trò luyện chữ', explanation: 'Đoạn 2: "Chính thầy đã kiên nhẫn ở lại sau mỗi buổi học để kèm em luyện chữ".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Chi tiết “trời mưa tầm tã, thầy vẫn đạp xe đến nhà” cho thấy thầy là người thế nào?', options: ['Tận tuỵ, hết lòng vì học trò', 'Thích đi xe đạp', 'Nghiêm khắc', 'Vui tính'], answer: 'Tận tuỵ, hết lòng vì học trò', explanation: 'Thể hiện sự quan tâm, tận tụy hết lòng vì học sinh.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Đọc hiểu', question: 'Lời khuyên của thầy là gì?', options: ['Muốn chữ đẹp phải kiên trì', 'Chữ đẹp là do bẩm sinh', 'Muốn chữ đẹp phải có bút tốt', 'Không cần luyện chữ'], answer: 'Muốn chữ đẹp phải kiên trì', explanation: 'Thầy bảo: "Chữ có đẹp hay không là do mình có kiên trì hay không, em ạ."' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Đọc hiểu', question: 'Lá thư được viết nhân dịp nào?', options: ['Ngày Nhà giáo Việt Nam 20 – 11', 'Tết Nguyên đán', 'Ngày khai giảng', 'Ngày sinh nhật của thầy'], answer: 'Ngày Nhà giáo Việt Nam 20 – 11', explanation: 'Đoạn cuối: "Nhân ngày Nhà giáo Việt Nam 20 – 11...".' },
      {
        type: 'match', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10 • Nối từ đồng nghĩa',
        question: 'Nối từ ở cột A với từ đồng nghĩa ở cột B:',
        left: [
          { id: '1', text: 'kiên nhẫn' },
          { id: '2', text: 'dạy dỗ' },
          { id: '3', text: 'ấm áp' },
          { id: '4', text: 'kính mến' }
        ],
        right: [
          { id: 'a', text: 'dạy bảo' },
          { id: 'b', text: 'nhẫn nại' },
          { id: 'c', text: 'trìu mến' },
          { id: 'd', text: 'kính yêu' }
        ],
        answerMap: { '1': 'b', '2': 'a', '3': 'c', '4': 'd' },
        explanation: 'kiên nhẫn – nhẫn nại; dạy dỗ – dạy bảo; ấm áp – trìu mến; kính mến – kính yêu.'
      },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8 & 11 • Biện pháp so sánh & Đặt câu', question: '1) Câu "chữ viết thì xấu như gà bới" sử dụng biện pháp nghệ thuật nào? Tác dụng là gì?\n2) Đặt câu sử dụng cặp kết từ "nhờ… mà…" nói về thầy cô giáo.', sampleAnswer: '1) Biện pháp so sánh (chữ xấu – như gà bới) giúp làm nổi bật chữ viết rất xấu, nguệch ngoạc, câu văn sinh động, gợi hình.\n2) Gợi ý: Nhờ cô giáo tận tình chỉ bảo mà em đã tiến bộ trong học tập.' }
    ]
  },
  {
    id: 'tv5_de10',
    title: 'Đề Số 10 — Chuyến tham quan làng gốm',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Chuyến tham quan làng gốm", dấu gạch ngang liệt kê, nghĩa gốc/chuyển từ "đất", điền kết từ.',
    passageTitle: 'Chuyến tham quan làng gốm',
    passage: `Cuối tuần, lớp em được nhà trường tổ chức đi tham quan một làng gốm cổ bên bờ sông Hồng. Vừa bước vào cổng làng, chúng em đã thấy những lò gốm cao lớn, những con đường lát gạch đỏ và vô vàn sản phẩm gốm bày san sát hai bên.

Bác nghệ nhân dẫn chúng em vào xưởng. Bác kể: “Để có một chiếc bình gốm đẹp, người thợ phải trải qua nhiều công đoạn: chọn đất, nhào đất, tạo dáng, phơi khô, vẽ hoa văn rồi đem nung trong lò suốt mấy ngày đêm.” Đôi bàn tay bác đặt lên khối đất xoay tròn trên bàn xoay. Chỉ một lát sau, khối đất vô tri đã biến thành một chiếc bình thon thả, duyên dáng. Cả lớp trầm trồ thích thú.

Chúng em được tự tay nặn những sản phẩm nho nhỏ. Bạn Mai nặn chiếc cốc, bạn Tùng nặn chú lợn đất, còn em nặn một chiếc đĩa có hình bông sen. Tuy sản phẩm còn vụng về nhưng ai cũng thấy tự hào. Ra về, em thầm cảm phục những người thợ gốm đã giữ gìn nghề truyền thống của cha ông qua bao thế hệ.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Lớp bạn nhỏ đi tham quan ở đâu?', options: ['Một làng gốm cổ bên bờ sông Hồng', 'Một làng dệt lụa', 'Một bảo tàng lịch sử', 'Một làng tranh dân gian'], answer: 'Một làng gốm cổ bên bờ sông Hồng', explanation: 'Câu 1: "tham quan một làng gốm cổ bên bờ sông Hồng".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Hình ảnh nào chúng em thấy khi bước vào cổng làng?', options: ['Lò gốm cao lớn, đường lát gạch đỏ, sản phẩm gốm bày san sát', 'Những ruộng lúa chín vàng', 'Những bức tranh treo kín tường', 'Những khung cửi dệt vải'], answer: 'Lò gốm cao lớn, đường lát gạch đỏ, sản phẩm gốm bày san sát', explanation: 'Đoạn 1 miêu tả chi tiết cảnh vật ngay khi bước vào cổng làng.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Công đoạn nào được nhắc đến ĐẦU TIÊN khi làm một chiếc bình gốm?', options: ['Chọn đất', 'Nung trong lò', 'Vẽ hoa văn', 'Phơi khô'], answer: 'Chọn đất', explanation: 'Thứ tự: chọn đất -> nhào đất -> tạo dáng -> phơi khô -> vẽ hoa văn -> nung.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Bạn nhỏ (người kể) đã nặn sản phẩm gì?', options: ['Một chiếc đĩa có hình bông sen', 'Một chiếc bình hoa', 'Một chiếc cốc', 'Một chú lợn đất'], answer: 'Một chiếc đĩa có hình bông sen', explanation: 'Đoạn 3: "còn em nặn một chiếc đĩa có hình bông sen".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Giải nghĩa từ', question: 'Từ “vô tri” trong câu “khối đất vô tri đã biến thành một chiếc bình” có nghĩa là:', options: ['Không có cảm giác, không có sự sống', 'Rất đẹp', 'Có màu đỏ', 'Rất cứng'], answer: 'Không có cảm giác, không có sự sống', explanation: 'Vô tri nghĩa là không có cảm giác, nhận thức hay sự sống.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Đọc hiểu', question: 'Sau chuyến tham quan, bạn nhỏ có cảm xúc gì?', options: ['Cảm phục những người thợ giữ gìn nghề truyền thống', 'Buồn vì sản phẩm chưa đẹp', 'Lo lắng vì làm vỡ gốm', 'Mệt mỏi vì đi xa'], answer: 'Cảm phục những người thợ giữ gìn nghề truyền thống', explanation: 'Câu cuối: "em thầm cảm phục những người thợ gốm đã giữ gìn nghề truyền thống...".' },
      { type: 'mcq', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 9 • Nghĩa gốc & chuyển', question: 'Từ “đất” trong câu nào được dùng với nghĩa gốc?', options: ['Bác nghệ nhân nhào đất để làm gốm.', 'Đất nước ta có nhiều làng nghề truyền thống.', 'Quê em là đất học.'], answer: 'Bác nghệ nhân nhào đất để làm gốm.', explanation: '"Nhào đất" chỉ đất sét tự nhiên (nghĩa gốc). Đất nước, đất học là nghĩa chuyển.' },
      { type: 'fill', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10a • Kết từ', question: 'Điền kết từ thích hợp (nhưng, của, và, bằng): Chiếc bình làm .......... đất sét.', answer: 'bằng', explanation: 'Chiếc bình làm bằng đất sét.' },
      { type: 'fill', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 10c • Kết từ', question: 'Điền kết từ thích hợp (nhưng, của, và, bằng): Sản phẩm còn vụng về .......... ai cũng tự hào.', answer: 'nhưng', explanation: 'Sản phẩm còn vụng về nhưng ai cũng tự hào.' }
    ]
  },
  {
    id: 'tv5_de11',
    title: 'Đề Số 11 — Ngày hạnh phúc (Đề tổng hợp)',
    subject: 'Tiếng Việt',
    grade: 5,
    minutes: 25,
    description: 'Đọc hiểu bài "Ngày hạnh phúc", liên kết câu, nối biện pháp tu từ & dấu câu, đặt câu với dấu gạch ngang.',
    passageTitle: 'Ngày hạnh phúc (Theo Mai Hiền)',
    passage: `Hôm nay, trường tôi tổ chức ngày hội “Mẹ và con”. Trong ngày này, các con sẽ cùng mẹ tham gia nhiều hoạt động ý nghĩa ở trường. Tôi đứng ngắm sân trường nhộn nhịp như một lễ hội với các gian hàng, các trò chơi và sân khấu biểu diễn nghệ thuật. Một nỗi buồn len nhẹ vào trái tim tôi.

Mẹ mất từ khi anh em tôi còn nhỏ. Bố vừa làm cha vừa làm mẹ, nuôi chúng tôi khôn lớn. Mỗi sáng, bố thức dậy trước cả nhà để chuẩn bị sách vở, quần áo rồi đưa chúng tôi đến trường. Công việc rất vất vả, vậy mà bố vẫn luôn cố gắng dành thời gian để nghe tôi kể chuyện ở trường. Dù không có mẹ, anh em tôi vẫn hạnh phúc đủ đầy trong tình yêu thương của bố.

Đang suy nghĩ, tôi bỗng thấy phía xa, một bóng dáng cao lớn quen thuộc. Bố tôi mặc một bộ đầm nữ màu xanh lá và đội chiếc mũ rộng vành. “Con yêu! Mẹ của con đã ở đây!” – Bố cười lớn, tiến về phía tôi. Ôi! Tôi không thể tin vào mắt mình! Sau vài phút sửng sốt, tôi chạy lại, ôm chầm lấy bố: “Bố đẹp quá, bố ơi!”. Với khiếu nói chuyện hài hước, bố khiến tất cả mọi người đều vây quanh. Các bạn mời bố con tôi tham gia thi trò chơi nhóm đôi mẹ – con. Một bác chụp ảnh cho bố con tôi và nói: “Đây là tình yêu thật sự!”.

Ngày hội kết thúc, bố và tôi bước ra khỏi cổng trường trong những ánh mắt ngưỡng mộ. Bố – người hùng đã không chỉ chiếm được trái tim của tôi, mà còn của mọi người xung quanh. Tôi tự hào về bố. Đó là một ngày hạnh phúc mà tôi sẽ không bao giờ quên.`,
    questions: [
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 1 • Đọc hiểu', question: 'Ngày hội “Mẹ và con” được tổ chức ở:', options: ['Trường học của nhân vật “tôi”.', 'Nhà văn hóa khu phố.', 'Công viên gần nhà.', 'Sân nhà nhân vật “tôi”.'], answer: 'Trường học của nhân vật “tôi”.', explanation: 'Câu 1: "trường tôi tổ chức ngày hội Mẹ và con".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 2 • Đọc hiểu', question: 'Trong ngày hội, bố của nhân vật “tôi” đã mặc trang phục là:', options: ['Bộ đầm nữ màu xanh lá, chiếc mũ rộng vành.', 'Bộ quần áo thể thao màu xanh.', 'Bộ áo dài màu đỏ.', 'Bộ quần áo biểu diễn màu vàng.'], answer: 'Bộ đầm nữ màu xanh lá, chiếc mũ rộng vành.', explanation: 'Đoạn 3 miêu tả bố mặc bộ đầm nữ màu xanh lá và đội chiếc mũ rộng vành.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 3 • Đọc hiểu', question: 'Những hoạt động được tổ chức trong ngày hội “Mẹ và con” là:', options: ['Các gian hàng, trò chơi và biểu diễn nghệ thuật.', 'Thi nấu ăn, trồng cây và đọc sách.', 'Thi kể chuyện, vẽ tranh và đá bóng.', 'Tham quan bảo tàng và xem phim.'], answer: 'Các gian hàng, trò chơi và biểu diễn nghệ thuật.', explanation: 'Đoạn 1: "với các gian hàng, các trò chơi và sân khấu biểu diễn nghệ thuật".' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 4 • Đọc hiểu', question: 'Chi tiết “Dù không có mẹ, anh em tôi vẫn hạnh phúc đủ đầy trong tình yêu thương của bố” cho thấy:', options: ['Bố luôn cố gắng bù đắp sự thiếu vắng mẹ bằng tình yêu thương, chăm sóc dành cho con.', 'Bố không muốn các con nhắc đến mẹ.', 'Anh em nhân vật “tôi” không cần sự quan tâm của người khác.', 'Bố chỉ quan tâm đến việc học của các con.'], answer: 'Bố luôn cố gắng bù đắp sự thiếu vắng mẹ bằng tình yêu thương, chăm sóc dành cho con.', explanation: 'Tình yêu thương của bố giúp anh em luôn cảm thấy đủ đầy hạnh phúc.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 5 • Từ đồng nghĩa', question: 'Từ có thể thay thế cho từ “chăm sóc” trong câu “Bố luôn chăm sóc anh em tôi chu đáo.” là:', options: ['Quan tâm.', 'Bỏ mặc.', 'Trách móc.', 'Xa cách.'], answer: 'Quan tâm.', explanation: '"Quan tâm" đồng nghĩa với "chăm sóc" trong ngữ cảnh này.' },
      { type: 'mcq', part: 'PHẦN I. ĐỌC THẦM & TRẢ LỜI CÂU HỎI', form: 'Câu 6 • Nghĩa gốc', question: 'Từ “chân” được dùng với nghĩa gốc trong câu:', options: ['Sau cơn mưa, đàn gà con lon ton chạy theo chân gà mẹ đi kiếm mồi.', 'Hoàng hôn buông xuống, những tia nắng cuối ngày tắt hẳn nơi chân trời.', 'Những đám mây trắng bồng bềnh trôi ngang chân núi.', 'Chiếc bàn gỗ trong phòng khách bị gãy mất một chân.'], answer: 'Sau cơn mưa, đàn gà con lon ton chạy theo chân gà mẹ đi kiếm mồi.', explanation: 'Chân gà mẹ là bộ phận cơ thể (nghĩa gốc).' },
      {
        type: 'match', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 8 • Nối kiến thức Tiếng Việt',
        question: 'Nối tên gọi ở cột A với câu tương ứng ở cột B:',
        left: [
          { id: '1', text: 'Đại từ xưng hô' },
          { id: '2', text: 'Kết từ' },
          { id: '3', text: 'Điệp từ' },
          { id: '4', text: 'Dấu gạch ngang' }
        ],
        right: [
          { id: 'a', text: 'Bố và tôi bước ra khỏi cổng trường.' },
          { id: 'b', text: 'Em yêu quê hương, yêu dòng sông, yêu cánh đồng lúa chín vàng.' },
          { id: 'c', text: 'Chúng tôi cười đùa và chạy nhảy khắp nơi.' },
          { id: 'd', text: 'Bố – người hùng không chỉ chiếm được trái tim của tôi, mà còn của mọi người xung quanh.' }
        ],
        answerMap: { '1': 'c', '2': 'a', '3': 'b', '4': 'd' },
        explanation: '1-c (Chúng tôi); 2-a (và); 3-b (lặp từ yêu); 4-d (dấu gạch ngang chú thích "người hùng").'
      },
      { type: 'essay', part: 'PHẦN II. LUYỆN TỪ VÀ CÂU & TỰ LUẬN', form: 'Câu 9, 10, 11 • Tự luận', question: '1) Nêu nội dung chính của bài đọc "Ngày hạnh phúc".\n2) Đặt một câu có sử dụng dấu gạch ngang (chú thích, giải thích) nói về tình yêu thương của bố mẹ dành cho con.', sampleAnswer: '1) Bài đọc ca ngợi tình yêu thương bao la, sự hi sinh và tấm lòng của người bố dành cho con, sẵn sàng làm mọi điều để con không cảm thấy thiệt thòi.\n2) Gợi ý: Mẹ em – người luôn âm thầm chăm lo từng bữa ăn giấc ngủ – là điểm tựa vững chắc nhất của cả gia đình.' }
    ]
  }
];
