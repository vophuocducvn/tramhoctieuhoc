// Bộ Đề Ôn Cuối Kì I Các Môn Lớp 5: Công Nghệ (3 đề), Khoa Học (3 đề), Lịch Sử & Địa Lí (3 đề)
// Nguồn: ĐỀ_ÔN_CUỐI_KÌ_I_TỔNG_CÁC_MÔN.docx

export const OTHER5_EXAMS = [
  // ================= CÔNG NGHỆ (3 ĐỀ) =================
  {
    id: 'cn5_de1',
    title: 'Công Nghệ 5 — Đề 1',
    subject: 'Công nghệ',
    grade: 5,
    minutes: 25,
    description: 'Nhà sáng chế, quy trình thiết kế, gọi điện thoại khẩn cấp (111, 113, 114, 115) và làm hộp đựng bút tái chế.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Một trong những phẩm chất cần có của nhà sáng chế là:', options: ['Có sự kiên trì, ham học hỏi.', 'Hay nản chí khi gặp khó khăn.', 'Làm việc vội vàng, hấp tấp.', 'Thiếu quan sát thực tế.'], answer: 'Có sự kiên trì, ham học hỏi.', explanation: 'Nhà sáng chế cần kiên trì, ham học hỏi, sáng tạo và quan sát thực tế.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Thời điểm A-lếch-xan-đơ Gra-ham Bell được cấp bằng sáng chế cho chiếc điện thoại của mình là:', options: ['Năm 1876.', 'Năm 1878.', 'Năm 1877.', 'Năm 1879.'], answer: 'Năm 1876.', explanation: 'Alexander Graham Bell được cấp bằng sáng chế điện thoại vào năm 1876.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Bước đầu tiên để tạo ra một sản phẩm công nghệ là:', options: ['Hình thành ý tưởng về sản phẩm.', 'Lựa chọn vật liệu, dụng cụ.', 'Làm sản phẩm mẫu.', 'Vẽ phác thảo sản phẩm.'], answer: 'Hình thành ý tưởng về sản phẩm.', explanation: 'Quy trình thiết kế bắt đầu từ bước hình thành ý tưởng về sản phẩm.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M2', question: 'Để làm chiếc đồng hồ đeo tay đồ chơi bằng giấy bìa vừa nhẹ, dễ cắt gấp lại vừa trang trí đẹp mắt, em nên chọn nhóm vật liệu, dụng cụ nào?', options: ['Giấy bìa, giấy màu, kéo, hồ dán và bút màu.', 'Đất nặn, que tre, dây thép và kìm cắt.', 'Vỏ lon kim loại, búa, đinh và sơn dầu.', 'Vải dạ, kim khâu, chỉ màu và cúc áo.'], answer: 'Giấy bìa, giấy màu, kéo, hồ dán và bút màu.', explanation: 'Giấy bìa, giấy màu, kéo, hồ dán và bút màu phù hợp để làm đồng hồ giấy.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M2', question: 'Sau khi làm xong sản phẩm mẫu đồng hồ đồ chơi, bạn Nam nhận thấy dây đeo hơi lỏng và mặt đồng hồ chưa cân đối. Nam đã dựa vào nhóm tiêu chí nào để nhận xét sản phẩm?', options: ['Đúng hình dạng, chắc chắn và thẩm mĩ.', 'Kích thước lớn, nhiều màu sắc và giá thành hợp lí.', 'Nhiều chi tiết phức tạp và vật liệu đắt tiền.', 'Màu sắc sặc sỡ và trọng lượng nặng.'], answer: 'Đúng hình dạng, chắc chắn và thẩm mĩ.', explanation: 'Dây lỏng liên quan đến độ chắc chắn; mặt chưa cân đối liên quan đến hình dạng và thẩm mĩ.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Sau khi làm sản phẩm mẫu, công việc tiếp theo trong quá trình thiết kế là:', options: ['Đánh giá và hoàn thiện sản phẩm.', 'Hình thành ý tưởng về sản phẩm.', 'Vẽ phác thảo sản phẩm.', 'Lựa chọn vật liệu, dụng cụ.'], answer: 'Đánh giá và hoàn thiện sản phẩm.', explanation: 'Sau khi làm sản phẩm mẫu sẽ tiến hành đánh giá và hoàn thiện sản phẩm.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Khi thực hiện cuộc gọi điện thoại, em cần lưu ý điều gì dưới đây?', options: ['Nói rõ ràng, lịch sự, tốc độ và âm lượng vừa phải.', 'Không cần chào hỏi và giới thiệu bản thân.', 'Điều chỉnh âm lượng ở mức to nhất.', 'Nói thật nhanh để tiết kiệm thời gian.'], answer: 'Nói rõ ràng, lịch sự, tốc độ và âm lượng vừa phải.', explanation: 'Giao tiếp qua điện thoại cần lịch sự, rõ ràng, âm lượng vừa phải.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Sản phẩm công nghệ nào dưới đây giúp bảo quản thực phẩm tươi ngon và kéo dài thời gian sử dụng trong gia đình?', options: ['Tủ lạnh.', 'Máy điều hòa nhiệt độ.', 'Đèn học để bàn.', 'Máy thu thanh.'], answer: 'Tủ lạnh.', explanation: 'Tủ lạnh dùng để bảo quản thực phẩm.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 9 • Số điện thoại khẩn cấp',
        question: 'Nối mỗi tình huống khẩn cấp ở cột A với số điện thoại liên hệ tương ứng ở cột B:',
        left: [
          { id: '1', text: 'Yêu cầu trợ giúp chữa cháy.' },
          { id: '2', text: 'Cấp cứu y tế.' },
          { id: '3', text: 'Khi có sự việc mất an ninh trật tự.' },
          { id: '4', text: 'Yêu cầu bảo vệ trẻ em (Đường dây nóng quốc gia).' }
        ],
        right: [
          { id: 'a', text: '111' },
          { id: 'b', text: '113' },
          { id: 'c', text: '114' },
          { id: 'd', text: '115' }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'b', '4': 'a' },
        explanation: '114: Cứu hỏa; 115: Cấp cứu y tế; 113: Công an/an ninh; 111: Bảo vệ trẻ em.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'fill', form: 'Câu 10 • Điền từ',
        question: 'Điền 2 cụm từ thích hợp (sản phẩm công nghệ, tiện ích, sản phẩm điện tử) cách nhau bởi dấu phẩy:\n“.......... có vai trò quan trọng trong nhiều lĩnh vực của đời sống. Chúng góp phần mang lại sự .........., đáp ứng các nhu cầu đa dạng của con người.”',
        answer: ['sản phẩm công nghệ, tiện ích', 'sản phẩm công nghệ,tiện ích'],
        placeholder: 'VD: sản phẩm công nghệ, tiện ích',
        explanation: 'Sản phẩm công nghệ mang lại sự tiện ích cho đời sống.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'essay', form: 'Câu 11 & 12 • Tự luận',
        question: '1) Để làm một chiếc hộp đựng bút từ vật liệu tái chế, em chọn vật liệu, dụng cụ nào và thực hiện thế nào để chắc chắn, đẹp mắt?\n2) Vì sao cần tiến hành thiết kế trước khi làm sản phẩm công nghệ?',
        sampleAnswer: '1) Vật liệu & dụng cụ: Lõi giấy vệ sinh/chai nhựa/hộp sữa sạch, bìa cứng làm đế, giấy màu, kéo, keo dán, thước kẻ, bút màu. Cách làm: Đo cắt thân hộp vừa tầm, dán chắc đáy hộp bằng bìa cứng, bọc giấy màu và trang trí họa tiết hài hòa.\n2) Cần thiết kế trước để hình dung rõ hình dạng, kích thước, chọn đúng vật liệu, tiết kiệm thời gian, chi phí và hạn chế sai sót khi chế tạo.'
      }
    ]
  },
  {
    id: 'cn5_de2',
    title: 'Công Nghệ 5 — Đề 2',
    subject: 'Công nghệ',
    grade: 5,
    minutes: 25,
    description: 'Nhà sáng chế Tô-mát Ê-đi-xơn, mặt trái công nghệ, số khẩn cấp và làm thước kẻ bìa cứng.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Người đã chế tạo thành công bóng đèn sợi đốt, mang lại ánh sáng nhân tạo cho nhân loại là:', options: ['Tô-mát Ê-đi-xơn.', 'Giêm Oát.', 'A-lếch-xan-đơ Gra-ham Beo.', 'Các Ben.'], answer: 'Tô-mát Ê-đi-xơn.', explanation: 'Thomas Edison sáng chế bóng đèn sợi đốt.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Phẩm chất giúp nhà sáng chế không nản lòng trước những lần thử nghiệm thất bại là:', options: ['Tính kiên trì.', 'Tính cẩn thận.', 'Sự hài hước.', 'Tính kỉ luật.'], answer: 'Tính kiên trì.', explanation: 'Tính kiên trì giúp vượt qua thất bại trong thử nghiệm.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Để tạo ra một sản phẩm công nghệ đáp ứng tốt nhu cầu của con người, công việc cần thực hiện trước khi làm ra sản phẩm đó là:', options: ['Thiết kế sản phẩm.', 'Bán sản phẩm ra thị trường.', 'Sử dụng thử sản phẩm.', 'Đóng gói sản phẩm.'], answer: 'Thiết kế sản phẩm.', explanation: 'Phải thiết kế sản phẩm trước khi chế tạo.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M2', question: 'Để làm chiếc đèn lồng trung thu đơn giản từ chai nhựa đã qua sử dụng sao cho dễ cắt tạo hình và gắn dính chắc chắn, em nên chọn nhóm vật liệu, dụng cụ nào?', options: ['Chai nhựa, kéo, băng dính hai mặt, dây treo và giấy màu.', 'Chai nhựa, đất nặn, hồ dán bột mì, que tre và phấn màu.', 'Chai nhựa, kim khâu, chỉ len, vải dạ và cúc áo.', 'Chai nhựa, cưa sắt, đinh thép, kìm cộng lực và sơn dầu.'], answer: 'Chai nhựa, kéo, băng dính hai mặt, dây treo và giấy màu.', explanation: 'Băng dính hai mặt và kéo rất phù hợp với chai nhựa và giấy màu.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M2', question: 'Sau khi làm xong chiếc chong chóng giấy, bạn Lan thử thổi nhẹ thấy cánh chong chóng quay đều, nếp gấp cân đối, chắc chắn và màu sắc hài hòa. Sản phẩm đạt tiêu chí nào?', options: ['Đúng hình dạng, các bộ phận gắn kết chắc chắn, quay được và trang trí đẹp mắt.', 'Kích thước thật lớn, làm bằng vật liệu đắt tiền.', 'Trọng lượng thật nặng, làm trong thời gian dài.', 'Có nhiều bộ phận tách rời, giá thành cao.'], answer: 'Đúng hình dạng, các bộ phận gắn kết chắc chắn, quay được và trang trí đẹp mắt.', explanation: 'Đạt các tiêu chí hình dạng, chắc chắn, hoạt động tốt (quay được) và thẩm mĩ.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Công việc giúp thể hiện cụ thể hình dạng, kích thước của sản phẩm dự kiến lên giấy trước khi làm sản phẩm mẫu là:', options: ['Vẽ phác thảo sản phẩm.', 'Đánh giá và hoàn thiện sản phẩm.', 'Sử dụng thử sản phẩm.', 'Lựa chọn dụng cụ thực hành.'], answer: 'Vẽ phác thảo sản phẩm.', explanation: 'Vẽ phác thảo giúp thể hiện hình dạng và kích thước trên giấy.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Điều cần lưu ý để thể hiện sự lễ phép khi gọi điện thoại cho người lớn tuổi (ông bà, thầy cô) là:', options: ['Chào hỏi lễ phép, xưng tên rõ ràng và nói năng lịch sự, từ tốn.', 'Nói thật to và nhanh để tiết kiệm thời gian.', 'Chỉ nói thẳng nội dung chính, không cần chào.', 'Bật loa ngoài tối đa và vừa ăn vừa nói.'], answer: 'Chào hỏi lễ phép, xưng tên rõ ràng và nói năng lịch sự, từ tốn.', explanation: 'Cần chào hỏi lễ phép, xưng tên rõ ràng khi gọi cho người lớn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Một trong những mặt trái (tác động không mong muốn) khi sử dụng sản phẩm công nghệ không hợp lí là:', options: ['Lệ thuộc vào sản phẩm công nghệ, giảm giao tiếp trực tiếp.', 'Đáp ứng nhu cầu ăn ở, đi lại, giải trí.', 'Giúp tăng năng suất lao động.', 'Giúp cải thiện môi trường sống.'], answer: 'Lệ thuộc vào sản phẩm công nghệ, giảm giao tiếp trực tiếp.', explanation: 'Lạm dụng công nghệ gây lệ thuộc và giảm giao tiếp trực tiếp.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 9 • Tình huống khẩn cấp',
        question: 'Nối tình huống ở cột A với số điện thoại khẩn cấp ở cột B:',
        left: [
          { id: '1', text: 'Có người bị tai nạn giao thông ngất xỉu.' },
          { id: '2', text: 'Thấy khói đen và lửa bốc lên từ một ngôi nhà.' },
          { id: '3', text: 'Phát hiện kẻ gian cạy cửa trộm xe máy.' },
          { id: '4', text: 'Biết thông tin bạn nhỏ bị bạo hành, xâm hại.' }
        ],
        right: [
          { id: 'a', text: '111' },
          { id: 'b', text: '113' },
          { id: 'c', text: '114' },
          { id: 'd', text: '115' }
        ],
        answerMap: { '1': 'd', '2': 'c', '3': 'b', '4': 'a' },
        explanation: '1-115 (Cấp cứu), 2-114 (Chữa cháy), 3-113 (Công an), 4-111 (Bảo vệ trẻ em).'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'fill', form: 'Câu 10 • Điền từ',
        question: 'Chọn 2 cụm từ (tác động không mong muốn, sản phẩm công nghệ, thói quen xấu) cách nhau bởi dấu phẩy:\n“Các .......... mang lại nhiều lợi ích thiết thực cho đời sống con người. Tuy nhiên, nếu sử dụng không hợp lí, chúng cũng có thể gây ra những .......... đối với sức khỏe và môi trường.”',
        answer: ['sản phẩm công nghệ, tác động không mong muốn', 'sản phẩm công nghệ,tác động không mong muốn'],
        placeholder: 'VD: sản phẩm công nghệ, tác động không mong muốn',
        explanation: 'Sản phẩm công nghệ mang lại lợi ích nhưng dùng không hợp lí sẽ gây tác động không mong muốn.'
      }
    ]
  },
  {
    id: 'cn5_de3',
    title: 'Công Nghệ 5 — Đề 3',
    subject: 'Công nghệ',
    grade: 5,
    minutes: 25,
    description: 'Quy trình tạo sản phẩm công nghệ, phác thảo mô hình nhà, đánh giá sản phẩm và lịch sự khi gọi điện.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Tô-mát Ê-đi-xơn là nhà sáng chế nổi tiếng đã chế tạo thành công sản phẩm nào?', options: ['Bóng đèn sợi đốt.', 'Máy bay.', 'Ô tô.', 'Động cơ hơi nước.'], answer: 'Bóng đèn sợi đốt.', explanation: 'Thomas Edison chế tạo thành công bóng đèn sợi đốt.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Những phẩm chất quan trọng giúp các nhà sáng chế tạo ra nhiều sản phẩm có ích là:', options: ['Quan sát, ham học hỏi, kiên trì và sáng tạo.', 'Làm việc vội vàng, chủ quan.', 'Chỉ làm theo khuôn mẫu có sẵn.', 'Dễ nản lòng khi gặp thất bại.'], answer: 'Quan sát, ham học hỏi, kiên trì và sáng tạo.', explanation: '4 phẩm chất cốt lõi: quan sát, ham học hỏi, kiên trì, sáng tạo.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Bước đầu tiên trong hoạt động tạo ra sản phẩm công nghệ là:', options: ['Thiết kế sản phẩm.', 'Bảo dưỡng, sửa chữa.', 'Vận hành, sử dụng.', 'Sản xuất sản phẩm.'], answer: 'Thiết kế sản phẩm.', explanation: 'Thiết kế là bước đầu tiên trước khi sản xuất, vận hành, bảo dưỡng.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M2', question: 'Ở bước vẽ phác thảo mô hình ngôi nhà đồ chơi trên giấy, em cần lựa chọn bộ dụng cụ nào?', options: ['Giấy vẽ A4, bút chì, tẩy và thước kẻ.', 'Kéo, dao rọc giấy, súng bắn keo và bìa cứng.', 'Băng dính hai mặt, vỏ hộp nhựa và dây kẽm.', 'Đinh thép, búa, cưa gỗ và sơn dầu.'], answer: 'Giấy vẽ A4, bút chì, tẩy và thước kẻ.', explanation: 'Vẽ phác thảo trên giấy cần giấy A4, bút chì, tẩy và thước kẻ.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M2', question: 'Khi đánh giá một sản phẩm thủ công kĩ thuật đã hoàn thành, em cần dựa vào các tiêu chí cơ bản nào?', options: ['Đúng hình dạng, các bộ phận gắn kết chắc chắn và đảm bảo tính thẩm mĩ.', 'Kích thước thật lớn, nhiều chi tiết phức tạp và đắt tiền.', 'Trọng lượng thật nặng, làm trong thời gian dài.', 'Có nhiều bộ phận tách rời, giá thành cao.'], answer: 'Đúng hình dạng, các bộ phận gắn kết chắc chắn và đảm bảo tính thẩm mĩ.', explanation: 'Tiêu chí đánh giá: đúng hình dạng, chắc chắn, thẩm mĩ.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Sau khi làm sản phẩm mẫu, công việc tiếp theo trong quy trình thiết kế sản phẩm là:', options: ['Đánh giá và hoàn thiện sản phẩm.', 'Bảo dưỡng, sửa chữa sản phẩm.', 'Hình thành ý tưởng về sản phẩm.', 'Quảng cáo sản phẩm công nghệ.'], answer: 'Đánh giá và hoàn thiện sản phẩm.', explanation: 'Sau làm sản phẩm mẫu là đánh giá và hoàn thiện sản phẩm.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Trước khi kết thúc cuộc gọi điện thoại, em nên thực hiện hành động nào?', options: ['Cảm ơn, chào tạm biệt lịch sự trước khi kết thúc cuộc gọi.', 'Tắt máy ngay khi đang nói chuyện.', 'Chờ người nghe tắt máy trước mà không chào.', 'Tiếp tục nói chuyện dù người nghe xin phép dừng.'], answer: 'Cảm ơn, chào tạm biệt lịch sự trước khi kết thúc cuộc gọi.', explanation: 'Luôn cảm ơn và chào tạm biệt lịch sự trước khi cúp máy.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Ý nào dưới đây KHÔNG phải là mặt trái khi sử dụng sản phẩm công nghệ?', options: ['Đáp ứng nhu cầu ăn ở, đi lại, giải trí của con người.', 'Hạn chế giao tiếp trực tiếp giữa người với người.', 'Nguy cơ mất an toàn thông tin cá nhân.', 'Ảnh hưởng không tốt đến sức khỏe nếu lạm dụng.'], answer: 'Đáp ứng nhu cầu ăn ở, đi lại, giải trí của con người.', explanation: 'Đáp ứng nhu cầu sinh hoạt là mặt tích cực (lợi ích), không phải mặt trái.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 9 • Số điện thoại khẩn cấp',
        question: 'Nối tình huống khẩn cấp ở cột A với số điện thoại liên hệ ở cột B:',
        left: [
          { id: '1', text: 'Phát hiện cháy nổ, hỏa hoạn.' },
          { id: '2', text: 'Có người bị tai nạn, ngất xỉu.' },
          { id: '3', text: 'Xảy ra trộm cắp, gây rối mất an ninh.' },
          { id: '4', text: 'Phát hiện trẻ em bị bạo hành, xâm hại.' }
        ],
        right: [
          { id: 'a', text: '111' },
          { id: 'b', text: '113' },
          { id: 'c', text: '114' },
          { id: 'd', text: '115' }
        ],
        answerMap: { '1': 'c', '2': 'd', '3': 'b', '4': 'a' },
        explanation: '1-114, 2-115, 3-113, 4-111.'
      }
    ]
  },

  // ================= KHOA HỌC (3 ĐỀ) =================
  {
    id: 'kh5_de1',
    title: 'Khoa Học 5 — Đề 1',
    subject: 'Khoa học',
    grade: 5,
    minutes: 25,
    description: 'Thành phần đất, xói mòn đất, năng lượng sạch, mạch điện đơn giản, sinh sản thực vật/động vật & an toàn điện.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Đất thường gồm những thành phần chính nào sau đây?', options: ['Chất khoáng, mùn, nước, không khí', 'Chất khoáng, mùn, nước', 'Nước, không khí, mùn', 'Mùn, nước, không khí'], answer: 'Chất khoáng, mùn, nước, không khí', explanation: '4 thành phần chính của đất: chất khoáng, mùn, nước và không khí.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Hiện tượng xói mòn đất xảy ra khi nào?', options: ['Gió và nước cuốn trôi lớp đất mặt', 'Đất nhiều mùn', 'Trồng nhiều cây', 'Tưới nhiều nước'], answer: 'Gió và nước cuốn trôi lớp đất mặt', explanation: 'Xói mòn đất xảy ra khi gió, nước mưa lũ cuốn trôi lớp đất màu trên bề mặt.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Nguồn năng lượng chủ yếu cung cấp ánh sáng và nhiệt, duy trì sự sống trên Trái đất là gì?', options: ['Mặt trời.', 'Mặt trăng.', 'Gió.', 'Cây xanh.'], answer: 'Mặt trời.', explanation: 'Mặt trời là nguồn năng lượng chủ yếu duy trì sự sống trên Trái Đất.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M1', question: 'Một mạch điện thắp sáng đơn giản thường gồm các bộ phận nào?', options: ['Nguồn điện, bóng đèn, dây nối', 'Pin, bóng đèn, dây dẫn điện', 'Pin, bóng đèn, công tắc, dây dẫn điện', 'Pin, công tắc, bóng đèn'], answer: 'Pin, bóng đèn, công tắc, dây dẫn điện', explanation: 'Mạch điện thắp sáng đơn giản thường có nguồn điện (pin), bóng đèn, công tắc và dây dẫn điện.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Thiết bị nào sau đây hoạt động nhờ sử dụng năng lượng của dòng nước chảy?', options: ['Tua-bin của nhà máy thủy điện', 'Quạt máy', 'Máy hút bụi', 'Tủ lạnh'], answer: 'Tua-bin của nhà máy thủy điện', explanation: 'Dòng nước chảy từ trên cao làm quay tua-bin nhà máy thủy điện.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Nguồn năng lượng nào sau đây KHÔNG phải là nguồn năng lượng sạch?', options: ['Năng lượng từ than đá, xăng, dầu, khí đốt.', 'Năng lượng mặt trời.', 'Năng lượng nước chảy.', 'Năng lượng gió.'], answer: 'Năng lượng từ than đá, xăng, dầu, khí đốt.', explanation: 'Đốt than đá, xăng, dầu gây khí thải ô nhiễm môi trường.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Cơ quan sinh sản của con cái tạo ra gì?', options: ['Trứng', 'Thức ăn', 'Phôi', 'Tinh trùng'], answer: 'Trứng', explanation: 'Cơ quan sinh sản của con cái tạo ra trứng.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Quá trình thụ phấn ở thực vật có hoa xảy ra khi nào?', options: ['Phấn hoa rơi vào đầu nhụy', 'Hạt nảy mầm', 'Hoa tàn', 'Hạt rơi xuống đất'], answer: 'Phấn hoa rơi vào đầu nhụy', explanation: 'Thụ phấn là hiện tượng đầu nhụy nhận được những hạt phấn.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 9 • An toàn, tiết kiệm điện',
        question: 'Chọn Đúng (Đ) hoặc Sai (S) khi sử dụng điện an toàn, tiết kiệm:',
        items: [
          { label: 'a. Phơi quần áo dưới đường dây điện.', answer: 'S' },
          { label: 'b. Tuyệt đối không chạm tay vào chỗ hở của đường dây điện.', answer: 'Đ' },
          { label: 'c. Chỉ sử dụng quạt điện và máy điều hoà khi cần thiết.', answer: 'Đ' },
          { label: 'd. Vui đùa hoặc đến gần đường dây dẫn điện.', answer: 'S' }
        ],
        explanation: 'a, d sai vì rất nguy hiểm có thể bị điện giật; b, c đúng.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 11 • Năng lượng chất đốt & Biogas',
        question: 'Nối nội dung ở cột A với nội dung phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Năng lượng chất đốt được sử dụng để' },
          { id: '2', text: 'Khí sinh học (biogas) được tạo ra từ' },
          { id: '3', text: 'Khi sử dụng năng lượng chất đốt, chúng ta cần' },
          { id: '4', text: 'Để tiết kiệm năng lượng chất đốt, chúng ta nên' }
        ],
        right: [
          { id: 'a', text: 'Tắt bếp khi không sử dụng, sử dụng chất đốt hợp lí.' },
          { id: 'b', text: 'Chất thải của người và động vật được phân hủy trong điều kiện thích hợp.' },
          { id: 'c', text: 'Nấu ăn, sưởi ấm, vận hành phương tiện giao thông và máy móc.' },
          { id: 'd', text: 'Thực hiện các biện pháp phòng chống cháy, nổ và ô nhiễm môi trường.' }
        ],
        answerMap: { '1': 'c', '2': 'b', '3': 'd', '4': 'a' },
        explanation: '1-c, 2-b, 3-d, 4-a.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'essay', form: 'Câu 12 & 13 • Tự luận',
        question: '1) Nêu 2 ví dụ về sự biến đổi hóa học của chất và giải thích.\n2) Vì sao cần chăm sóc tốt mèo mẹ khi mang thai, còn trứng gà thì cần giữ ấm liên tục khi ấp?',
        sampleAnswer: '1) Ví dụ: Đốt cháy tờ giấy thành tro; đinh sắt để lâu ngoài không khí ẩm bị gỉ sét. Đây là biến đổi hóa học vì chất ban đầu đã biến đổi thành chất mới có tính chất khác.\n2) Mèo đẻ con: phôi thai phát triển trong bụng mẹ và nhận chất dinh dưỡng từ mèo mẹ nên cần chăm sóc mèo mẹ khỏe mạnh. Gà đẻ trứng: phôi phát triển bên trong trứng cần nhiệt độ ấm ổn định để nở thành gà con.'
      }
    ]
  },
  {
    id: 'kh5_de2',
    title: 'Khoa Học 5 — Đề 2',
    subject: 'Khoa học',
    grade: 5,
    minutes: 25,
    description: 'Sự hình thành mùn, ô nhiễm đất, cầu chì & vật cách điện, năng lượng gió/nước/mặt trời.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Mùn được hình thành như thế nào?', options: ['Mùn được hình thành chủ yếu do xác động vật và thực vật phân hủy với sự tham gia của sinh vật trong đất.', 'Chủ yếu từ nước mưa.', 'Chủ yếu từ không khí.', 'Chủ yếu từ chất khoáng và nước.'], answer: 'Mùn được hình thành chủ yếu do xác động vật và thực vật phân hủy với sự tham gia của sinh vật trong đất.', explanation: 'Xác động, thực vật phân hủy nhờ vi sinh vật trong đất tạo thành mùn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Nguyên nhân gây ô nhiễm đất nào dưới đây do con người gây ra?', options: ['Không xử lí chất thải khi xả ra môi trường.', 'Hiện tượng xâm nhập mặn.', 'Hiện tượng núi lửa phun trào.', 'Hiện tượng nhiễm phèn.'], answer: 'Không xử lí chất thải khi xả ra môi trường.', explanation: 'Xả rác, nước thải chưa xử lí là nguyên nhân do con người gây ra.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M1', question: 'Để đề phòng dòng điện quá mạnh có thể gây cháy đường dây và cháy nhà, người ta lắp thêm vào đường dây bộ phận nào?', options: ['Một cầu chì.', 'Một cái quạt.', 'Một bóng đèn điện.', 'Một chuông điện.'], answer: 'Một cầu chì.', explanation: 'Cầu chì tự ngắt mạch khi dòng điện quá mạnh, bảo vệ an toàn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Vì sao vỏ bên ngoài của dây dẫn điện thường được làm bằng chất dẻo (nhựa) hoặc cao su?', options: ['Vì chất dẻo và cao su là vật cách điện, giúp đảm bảo an toàn cho người sử dụng.', 'Vì chúng dẫn điện rất tốt.', 'Vì chúng dễ nóng chảy.', 'Vì giúp bóng đèn sáng mạnh hơn.'], answer: 'Vì chất dẻo và cao su là vật cách điện, giúp đảm bảo an toàn cho người sử dụng.', explanation: 'Nhựa và cao su là vật cách điện, chống giật cho người dùng.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Nguyên nhân nào dưới đây dẫn đến hiện tượng xói mòn đất?', options: ['Phá rừng làm nương rẫy, để đất trống đồi trọc.', 'Trồng nhiều cây xanh phủ kín đồi trọc.', 'Làm ruộng bậc thang ở vùng đồi núi.', 'Bón phân hữu cơ hợp lí cho cây trồng.'], answer: 'Phá rừng làm nương rẫy, để đất trống đồi trọc.', explanation: 'Đất trống đồi trọc không có rễ cây giữ đất nên dễ bị mưa gió làm xói mòn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Hoa có chức năng gì đối với các loài thực vật có hoa?', options: ['Sinh sản.', 'Quang hợp.', 'Vận chuyển nhựa cây.', 'Hút nước và chất khoáng.'], answer: 'Sinh sản.', explanation: 'Hoa là cơ quan sinh sản của thực vật có hoa.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Khi hạt đậu bắt đầu nảy mầm, bộ phận cây non phát triển và hình thành những cơ quan nào?', options: ['Rễ, thân và lá.', 'Nhị, nhụy và cánh hoa.', 'Rễ, quả và hạt mới.', 'Chỉ có chồi mầm, không có rễ.'], answer: 'Rễ, thân và lá.', explanation: 'Hạt nảy mầm phát triển thành cây con gồm rễ, thân và lá.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 9 • Năng lượng tự nhiên',
        question: 'Xác định tính Đúng (Đ) hoặc Sai (S) của các nhận định sau:',
        items: [
          { label: 'a) Gió không thể làm quay cánh quạt của tua-bin.', answer: 'S' },
          { label: 'b) Tấm pin mặt trời chỉ hoạt động nhờ việc đốt than trực tiếp.', answer: 'S' },
          { label: 'c) Năng lượng gió có thể dùng để thả diều hoặc làm quay chong chóng.', answer: 'Đ' },
          { label: 'd) Nước chảy có thể làm quay bánh xe nước.', answer: 'Đ' }
        ],
        explanation: 'a, b sai; c, d đúng.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 11 • Ghép tình huống năng lượng',
        question: 'Ghép tình huống ở cột A với nhận xét phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Thuyền buồm chuyển động khi có gió' },
          { id: '2', text: 'Nhà máy thủy điện đang hoạt động' },
          { id: '3', text: 'Tủ sấy nông sản dùng ánh nắng' },
          { id: '4', text: 'Tua-bin gió tạo ra điện' }
        ],
        right: [
          { id: 'a', text: 'Nhiệt từ ánh sáng tự nhiên giúp làm khô thực phẩm.' },
          { id: 'b', text: 'Dòng nước chảy từ cao xuống làm quay thiết bị phát điện.' },
          { id: 'c', text: 'Không khí chuyển động làm quay cánh máy phát điện.' },
          { id: 'd', text: 'Không khí chuyển động đẩy một phương tiện đi trên mặt nước.' }
        ],
        answerMap: { '1': 'd', '2': 'b', '3': 'a', '4': 'c' },
        explanation: '1-d, 2-b, 3-a, 4-c.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'essay', form: 'Câu 12 & 13 • Tự luận',
        question: '1) Vườn rau bị khô cứng, bạc màu khiến cây còi cọc, dễ đổ ngã. Hãy giải thích nguyên nhân và nêu 2 việc cải tạo đất.\n2) Chỉ ra 2 nguy cơ khi đun bếp than tổ ong trong phòng kín và nêu 2 cách dùng chất đốt an toàn hơn.',
        sampleAnswer: '1) Nguyên nhân: Đất bị thoái hóa, thiếu mùn và chất dinh dưỡng, mất độ tơi xốp nên cây không hút đủ chất và rễ bám yếu. Biện pháp: Bón phân hữu cơ/phân chuồng ủ hoai mục; xới đất làm tơi xốp, luân canh cây trồng.\n2) Nguy cơ: Ngạt khí độc CO rất nguy hiểm tính mạng; nguy cơ cháy nổ, hỏa hoạn. Giải pháp: Đun nấu nơi thông thoáng, chuyển sang dùng bếp từ/bếp điện hoặc bếp gas có khóa van an toàn.'
      }
    ]
  },
  {
    id: 'kh5_de3',
    title: 'Khoa Học 5 — Đề 3',
    subject: 'Khoa học',
    grade: 5,
    minutes: 25,
    description: 'Bảo vệ môi trường đất, vật dẫn điện/cách điện, các thể của chất (rắn, lỏng, khí) & thụ phấn cây ăn quả.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Đất trồng thường gồm những thành phần nào?', options: ['Chất khoáng, chất hữu cơ, nước và không khí.', 'Chất béo, đường, muối và khí ô-xi.', 'Cát, kim loại, dầu mỏ và nước.', 'Chất diệp lục, chất đạm và khí ni-tơ.'], answer: 'Chất khoáng, chất hữu cơ, nước và không khí.', explanation: 'Đất gồm chất khoáng, chất hữu cơ (mùn), nước và không khí.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Việc làm nào góp phần bảo vệ môi trường đất?', options: ['Trồng cây, che phủ đất và thu gom rác đúng nơi quy định.', 'Đổ rác và nước thải chưa xử lí xuống đất.', 'Chặt phá cây rừng trên sườn dốc.', 'Lạm dụng phân hóa học và thuốc bảo vệ thực vật.'], answer: 'Trồng cây, che phủ đất và thu gom rác đúng nơi quy định.', explanation: 'Trồng cây và thu gom rác đúng nơi giúp bảo vệ đất.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Năng lượng có vai trò nào sau đây?', options: ['Giúp con người, động vật và thực vật hoạt động, sinh trưởng và phát triển.', 'Chỉ cần thiết đối với máy móc.', 'Chỉ có vai trò đối với con người.', 'Không cần thiết đối với thực vật.'], answer: 'Giúp con người, động vật và thực vật hoạt động, sinh trưởng và phát triển.', explanation: 'Mọi sinh vật và máy móc đều cần năng lượng.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M1', question: 'Cách sử dụng điện nào vừa an toàn vừa tiết kiệm?', options: ['Tắt thiết bị khi không sử dụng và không tự ý sửa chữa điện.', 'Chạm tay ướt vào công tắc điện.', 'Rút phích cắm bằng cách kéo dây điện.', 'Cắm nhiều thiết bị công suất lớn vào cùng một ổ cắm.'], answer: 'Tắt thiết bị khi không sử dụng và không tự ý sửa chữa điện.', explanation: 'Tắt thiết bị khi không dùng giúp tiết kiệm; không tự ý sửa điện giúp an toàn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Trong mạch điện đơn giản, nhận xét nào sau đây đúng?', options: ['Kim loại thường dẫn điện; nhựa thường cách điện.', 'Mạch điện vẫn hoạt động khi dây dẫn bị đứt.', 'Giấy và cao su đều là vật dẫn điện tốt.', 'Bóng đèn sáng dù mạch điện chưa kín.'], answer: 'Kim loại thường dẫn điện; nhựa thường cách điện.', explanation: 'Đồng, nhôm, sắt dẫn điện; nhựa, cao su, giấy khô cách điện.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Thiết bị nào dưới đây sử dụng trực tiếp ánh sáng mặt trời để tạo ra điện năng?', options: ['Tấm pin mặt trời.', 'Bếp đun bằng than.', 'Đèn dầu.', 'Máy phát điện chạy bằng xăng.'], answer: 'Tấm pin mặt trời.', explanation: 'Tấm pin mặt trời chuyển hóa năng lượng ánh sáng thành điện năng.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Nhóm nào gồm các bộ phận chính của hoa?', options: ['Đài hoa, cánh hoa, nhị và nhụy.', 'Rễ, thân, lá, quả.', 'Hạt, rễ, thân và cành.', 'Lá mầm, thân và rễ.'], answer: 'Đài hoa, cánh hoa, nhị và nhụy.', explanation: '4 bộ phận chính của hoa: đài hoa, cánh hoa, nhị và nhụy.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Con vật nào dưới đây sinh sản bằng cách đẻ trứng?', options: ['Gà.', 'Chó.', 'Mèo.', 'Trâu.'], answer: 'Gà.', explanation: 'Gà đẻ trứng; chó, mèo, trâu đẻ con.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 10 • Ba thể của chất',
        question: 'Nối ý ở cột A với ý phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Chất rắn' },
          { id: '2', text: 'Chất lỏng' },
          { id: '3', text: 'Chất khí' },
          { id: '4', text: 'Nước đá khi đun nóng' }
        ],
        right: [
          { id: 'a', text: 'Có hình dạng và thể tích xác định.' },
          { id: 'b', text: 'Không có hình dạng xác định, chiếm toàn bộ không gian của vật chứa.' },
          { id: 'c', text: 'Có hình dạng của vật chứa.' },
          { id: 'd', text: 'Chuyển từ thể rắn sang thể lỏng.' }
        ],
        answerMap: { '1': 'a', '2': 'c', '3': 'b', '4': 'd' },
        explanation: '1-a, 2-c, 3-b, 4-d.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 11 • Năng lượng chất đốt',
        question: 'Chọn Đúng (Đ) hoặc Sai (S) trước mỗi nhận xét về năng lượng chất đốt:',
        items: [
          { label: 'a. Than đá, dầu mỏ, khí tự nhiên và củi là một số chất đốt thường dùng.', answer: 'Đ' },
          { label: 'b. Chất đốt chỉ có tác dụng thắp sáng, không thể dùng để đun nấu hoặc sản xuất điện.', answer: 'S' },
          { label: 'c. Khi sử dụng bếp gas, cần khóa van gas sau khi dùng và bảo đảm nơi đun nấu thông thoáng.', answer: 'Đ' },
          { label: 'd. Có thể để bếp đang cháy mà không cần người lớn trông coi.', answer: 'S' }
        ],
        explanation: 'a, c đúng; b, d sai.'
      }
    ]
  },

  // ================= LỊCH SỬ & ĐỊA LÍ (3 ĐỀ) =================
  {
    id: 'lsdl5_de1',
    title: 'Lịch Sử & Địa Lí 5 — Đề 1',
    subject: 'Lịch sử & Địa lí',
    grade: 5,
    minutes: 25,
    description: 'Vị trí địa lí, khí hậu, 54 dân tộc, Văn Lang – Âu Lạc, Phù Nam, Chăm-pa, Lý Công Uẩn dời đô.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Việt Nam nằm ở khu vực nào và có vùng biển thuộc biển nào?', options: ['Đông Nam Á – Biển Đông.', 'Đông Á – Ấn Độ Dương.', 'Nam Á – Biển Đông.', 'Đông Nam Á – Thái Bình Dương.'], answer: 'Đông Nam Á – Biển Đông.', explanation: 'Việt Nam thuộc khu vực Đông Nam Á, giáp Biển Đông.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Địa hình nước ta chủ yếu là:', options: ['Đồi núi.', 'Đồng bằng.', 'Cao nguyên.', 'Đồi thấp.'], answer: 'Đồi núi.', explanation: 'Đồi núi chiếm 3/4 diện tích phần đất liền nước ta.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Khí hậu nước ta có đặc điểm nổi bật là:', options: ['Nhiệt đới ẩm gió mùa.', 'Ôn đới lạnh.', 'Khô hạn quanh năm.', 'Hàn đới.'], answer: 'Nhiệt đới ẩm gió mùa.', explanation: 'Việt Nam có khí hậu nhiệt đới ẩm gió mùa.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M1', question: 'Hai quần đảo lớn của Việt Nam là:', options: ['Hoàng Sa và Trường Sa.', 'Cát Bà và Côn Đảo.', 'Phú Quốc và Cát Bà.', 'Côn Đảo và Phú Quốc.'], answer: 'Hoàng Sa và Trường Sa.', explanation: 'Quần đảo Hoàng Sa và quần đảo Trường Sa.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Việt Nam có bao nhiêu dân tộc cùng sinh sống?', options: ['54 dân tộc.', '45 dân tộc.', '55 dân tộc.', '63 dân tộc.'], answer: '54 dân tộc.', explanation: 'Nước ta có 54 dân tộc anh em cùng sinh sống.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Nhà nước Văn Lang ra đời vào khoảng thời gian nào?', options: ['Thế kỉ VII trước Công nguyên.', 'Thế kỉ II trước Công nguyên.', 'Thế kỉ I sau Công nguyên.', 'Thế kỉ X.'], answer: 'Thế kỉ VII trước Công nguyên.', explanation: 'Nhà nước Văn Lang ra đời khoảng thế kỉ VII TCN.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Vương quốc Phù Nam hình thành chủ yếu ở khu vực nào của nước ta ngày nay?', options: ['Nam Bộ.', 'Bắc Bộ.', 'Trung Bộ.', 'Tây Nguyên.'], answer: 'Nam Bộ.', explanation: 'Vương quốc Phù Nam hình thành ở vùng đồng bằng sông Cửu Long (Nam Bộ).' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Công trình kiến trúc nổi tiếng của cư dân Chăm-pa là:', options: ['Tháp Chăm.', 'Chùa Một Cột.', 'Hoàng thành Thăng Long.', 'Thành Cổ Loa.'], answer: 'Tháp Chăm.', explanation: 'Cư dân Chăm-pa nổi tiếng với các cụm đền tháp Chăm.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 10 • M1', question: 'Ai là người quyết định dời đô từ Hoa Lư ra Đại La và đổi tên thành Thăng Long?', options: ['Lý Công Uẩn.', 'Đinh Bộ Lĩnh.', 'Lê Hoàn.', 'Trần Hưng Đạo.'], answer: 'Lý Công Uẩn.', explanation: 'Năm 1010, vua Lý Thái Tổ (Lý Công Uẩn) ban Chiếu dời đô ra Thăng Long.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 11 • Đại đoàn kết dân tộc',
        question: 'Nối mỗi ý ở cột A với nội dung phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Các dân tộc ở Việt Nam đều là anh em một nhà,' },
          { id: '2', text: 'Đoàn kết, giúp đỡ nhau phát triển kinh tế, văn hóa' },
          { id: '3', text: 'Truyền thống yêu nước, đoàn kết toàn dân tộc' }
        ],
        right: [
          { id: 'a', text: 'giúp cuộc sống của mọi người ngày càng ấm no, hạnh phúc hơn.' },
          { id: 'b', text: 'cùng chung sống, gắn bó lâu đời trên một lãnh thổ.' },
          { id: 'd', text: 'tạo nên sức mạnh giúp nhân dân ta chiến thắng mọi kẻ thù xâm lược.' }
        ],
        answerMap: { '1': 'b', '2': 'a', '3': 'd' },
        explanation: '1-b, 2-a, 3-d.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'essay', form: 'Câu 13 – 16 • Tự luận',
        question: '1) Nêu 2 vai trò của rừng và 4 việc học sinh cần làm để bảo vệ môi trường.\n2) Kể tên 2 cuộc khởi nghĩa tiêu biểu thời Bắc thuộc và người lãnh đạo.',
        sampleAnswer: '1) Vai trò của rừng: Cung cấp gỗ, dược liệu; điều hòa khí hậu, giữ đất chống xói mòn và lũ quét. Việc làm: Không xả rác, trồng cây xanh, tiết kiệm giấy/nước, tuyên truyền bảo vệ môi trường.\n2) Khởi nghĩa Hai Bà Trưng (năm 40, Trưng Trắc – Trưng Nhị); Khởi nghĩa Bà Triệu (năm 248, Triệu Thị Trinh); Khởi nghĩa Lý Bí (năm 542).'
      }
    ]
  },
  {
    id: 'lsdl5_de2',
    title: 'Lịch Sử & Địa Lí 5 — Đề 2',
    subject: 'Lịch sử & Địa lí',
    grade: 5,
    minutes: 25,
    description: 'Biên giới đất liền, đất phù sa, Thánh địa Mỹ Sơn, chiến thắng Bạch Đằng 938, nỏ Liên Châu.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • M1', question: 'Trên đất liền, Việt Nam có chung đường biên giới với những quốc gia nào?', options: ['Trung Quốc, Lào, Campuchia.', 'Trung Quốc và Thái Lan.', 'Lào và Hàn Quốc.', 'Trung Quốc, Lào, Thái Lan.'], answer: 'Trung Quốc, Lào, Campuchia.', explanation: 'Việt Nam giáp Trung Quốc (Bắc), Lào và Campuchia (Tây).' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Đặc điểm khí hậu nào phù hợp với Việt Nam?', options: ['Nhiệt đới ẩm gió mùa.', 'Nóng và ít mưa.', 'Mát và ít mưa.', 'Nóng ẩm nhưng ít chịu ảnh hưởng gió mùa.'], answer: 'Nhiệt đới ẩm gió mùa.', explanation: 'Khí hậu nước ta là nhiệt đới ẩm gió mùa.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Ở nước ta, đất phù sa tập trung chủ yếu ở đâu?', options: ['Các vùng đồng bằng.', 'Các vùng đồi núi thấp.', 'Các cao nguyên.', 'Các vùng núi cao.'], answer: 'Các vùng đồng bằng.', explanation: 'Đất phù sa màu mỡ tập trung ở đồng bằng Bắc Bộ, Nam Bộ và duyên hải miền Trung.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • M1', question: 'Hai quần đảo lớn thuộc chủ quyền của Việt Nam là:', options: ['Quần đảo Hoàng Sa và quần đảo Trường Sa.', 'Quần đảo Nhật Bản và Phi-líp-pin.', 'Hoàng Sa và Ma-lai-xi-a.', 'Trường Sa và Phi-líp-pin.'], answer: 'Quần đảo Hoàng Sa và quần đảo Trường Sa.', explanation: 'Hoàng Sa và Trường Sa là hai quần đảo thuộc chủ quyền Việt Nam.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Nước ta có bao nhiêu dân tộc cùng sinh sống?', options: ['54 dân tộc.', '34 dân tộc.', '35 dân tộc.', '64 dân tộc.'], answer: '54 dân tộc.', explanation: '54 dân tộc.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 7 • M1', question: 'Vương quốc Phù Nam ra đời vào khoảng thời gian nào?', options: ['Thế kỉ I.', 'Thế kỉ X.', 'Thế kỉ XV.', 'Thế kỉ XIX.'], answer: 'Thế kỉ I.', explanation: 'Phù Nam ra đời khoảng thế kỉ I.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Địa điểm nào là quần thể đền tháp tiêu biểu của Vương quốc Chăm-pa?', options: ['Thánh địa Mỹ Sơn.', 'Khu di tích Đền Hùng.', 'Văn Miếu – Quốc Tử Giám.', 'Cố đô Hoa Lư.'], answer: 'Thánh địa Mỹ Sơn.', explanation: 'Thánh địa Mỹ Sơn (Quảng Nam) là di sản văn hóa thế giới của Vương quốc Chăm-pa.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 9 • M1', question: 'Ai là người lãnh đạo quân dân ta giành chiến thắng Bạch Đằng năm 938, chấm dứt hơn một nghìn năm Bắc thuộc?', options: ['Ngô Quyền.', 'Hai Bà Trưng.', 'Bà Triệu.', 'Lý Bí.'], answer: 'Ngô Quyền.', explanation: 'Ngô Quyền lãnh đạo chiến thắng Bạch Đằng năm 938.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 12 • Văn Lang - Âu Lạc',
        question: 'Xác định các nhận định sau là Đúng (Đ) hay Sai (S):',
        items: [
          { label: 'a) Cư dân Văn Lang, Âu Lạc đã biết chế tạo nỏ Liên Châu để phục vụ chiến đấu.', answer: 'Đ' },
          { label: 'b) Thành Cổ Loa được xây dựng theo hình vuông đơn giản, không có tác dụng phòng thủ.', answer: 'S' }
        ],
        explanation: 'a) Đúng. b) Sai vì Thành Cổ Loa xây theo hình xoáy trôn ốc rất kiên cố để phòng thủ.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 11 • Biểu hiện đoàn kết',
        question: 'Nối biểu hiện ở cột A với ý nghĩa phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Cùng nhau giúp đỡ khi gặp thiên tai, khó khăn.' },
          { id: '2', text: 'Tôn trọng phong tục, tập quán của các dân tộc.' },
          { id: '3', text: 'Chung sức xây dựng và bảo vệ Tổ quốc.' }
        ],
        right: [
          { id: 'a', text: 'Góp phần giữ gìn bản sắc văn hóa dân tộc.' },
          { id: 'b', text: 'Thể hiện tình yêu thương, sự sẻ chia.' },
          { id: 'd', text: 'Phát huy sức mạnh đại đoàn kết toàn dân tộc.' }
        ],
        answerMap: { '1': 'b', '2': 'a', '3': 'd' },
        explanation: '1-b, 2-a, 3-d.'
      }
    ]
  },
  {
    id: 'lsdl5_de3',
    title: 'Lịch Sử & Địa Lí 5 — Đề 3',
    subject: 'Lịch sử & Địa lí',
    grade: 5,
    minutes: 25,
    description: 'Rừng rậm nhiệt đới, dân tộc Kinh, chiến thắng Bạch Đằng 1288 (Trần Hưng Đạo), phân bố dân tộc.',
    questions: [
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • M1', question: 'Địa hình phần đất liền của nước ta có đặc điểm là:', options: ['Đồi núi chiếm 3/4 diện tích đất liền.', 'Chủ yếu là địa hình cao nguyên.', 'Đồng bằng chiếm phần lớn diện tích.', 'Địa hình bằng phẳng trên cả nước.'], answer: 'Đồi núi chiếm 3/4 diện tích đất liền.', explanation: '3/4 diện tích phần đất liền nước ta là đồi núi.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • M1', question: 'Loại rừng chiếm diện tích lớn ở nước ta là:', options: ['Rừng rậm nhiệt đới.', 'Rừng ôn đới.', 'Rừng hàn đới.', 'Rừng lá kim.'], answer: 'Rừng rậm nhiệt đới.', explanation: 'Khí hậu nhiệt đới ẩm giúp rừng rậm nhiệt đới chiếm diện tích lớn.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • M1', question: 'Dân tộc có số dân đông nhất ở nước ta là:', options: ['Dân tộc Kinh.', 'Dân tộc Tày.', 'Dân tộc Thái.', 'Dân tộc Mường.'], answer: 'Dân tộc Kinh.', explanation: 'Dân tộc Kinh chiếm khoảng 85% dân số cả nước.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • M1', question: 'Nhà nước đầu tiên trong lịch sử Việt Nam là:', options: ['Văn Lang.', 'Âu Lạc.', 'Đại Việt.', 'Đại Cồ Việt.'], answer: 'Văn Lang.', explanation: 'Nhà nước Văn Lang của các vua Hùng là nhà nước đầu tiên.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 8 • M1', question: 'Hiện nay, di tích đền tháp Chăm của Việt Nam phân bố chủ yếu ở khu vực:', options: ['Miền Trung, Tây Nguyên.', 'Trung du và miền núi Bắc Bộ.', 'Đồng bằng Bắc Bộ.', 'Tây Nguyên và Nam Bộ.'], answer: 'Miền Trung, Tây Nguyên.', explanation: 'Đền tháp Chăm tập trung chủ yếu ở miền Trung và một phần Tây Nguyên.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 9 • M1', question: 'Chiến thắng trên sông Bạch Đằng năm 1288 do ai lãnh đạo?', options: ['Trần Hưng Đạo.', 'Trần Quốc Toản.', 'Ngô Quyền.', 'Lý Thường Kiệt.'], answer: 'Trần Hưng Đạo.', explanation: 'Năm 1288, Trần Hưng Đạo (Trần Quốc Tuấn) chỉ huy đại thắng Bạch Đằng lần thứ 3 chống quân Nguyên.' },
      { part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 10 • M1', question: 'Năm 1010, Lý Công Uẩn đã quyết định dời đô từ Hoa Lư ra vùng đất nào và đổi tên thành Thăng Long?', options: ['Đại La.', 'Cổ Loa.', 'Phú Xuân.', 'Gia Định.'], answer: 'Đại La.', explanation: 'Thành Đại La được đổi tên thành Thăng Long.' },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 11 • Phân bố dân tộc',
        question: 'Nối thông tin ở cột A với nội dung phù hợp ở cột B:',
        left: [
          { id: '1', text: 'Các dân tộc thiểu số' },
          { id: '2', text: 'Các dân tộc Việt Nam' },
          { id: '3', text: 'Dân tộc Kinh' }
        ],
        right: [
          { id: 'a', text: 'Sống chủ yếu ở vùng núi và trung du.' },
          { id: 'b', text: 'Cùng đoàn kết, xây dựng và bảo vệ Tổ quốc.' },
          { id: 'd', text: 'Sống tập trung chủ yếu ở vùng đồng bằng và ven biển.' }
        ],
        answerMap: { '1': 'a', '2': 'b', '3': 'd' },
        explanation: '1-a, 2-b, 3-d.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 12 • Đúng / Sai',
        question: 'Chọn Đúng (Đ) hoặc Sai (S):',
        items: [
          { label: 'Nhà nước Văn Lang ra đời trước nhà nước Âu Lạc.', answer: 'Đ' },
          { label: 'Cư dân Văn Lang chủ yếu sống bằng nghề săn bắt, hái lượm, chưa biết trồng lúa nước và chế tác đồ đồng.', answer: 'S' }
        ],
        explanation: 'Cư dân Văn Lang đã biết trồng lúa nước và đúc đồng rất tinh xảo (trống đồng Đông Sơn).'
      }
    ]
  }
];
