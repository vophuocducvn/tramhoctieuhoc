// 10 Đề Kiểm Tra Định Kì Cuối Học Kì I - Môn Toán Lớp 5 (2026 - 2027)
// Nguồn: 10_ĐỀ_TOÁN_5..pdf (kèm đáp án & hướng dẫn chấm chi tiết)

import mathTri1 from '../assets/exams/math5_2112/image1.jpeg';
import mathTri2 from '../assets/exams/math5_2112/image2.jpeg';

export const MATH5_EXAMS = [
  {
    id: 'math5_2112',
    title: 'Toán 5 — Đề Ôn Cuối Kì I (Cập nhật 21-12)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    isNew2112: true,
    description: 'Chuẩn cấu trúc 2 phần (Trắc nghiệm 8 câu có hình ảnh đồ vật tam giác + Tự luận 4 bài: đặt tính, đổi đơn vị, hình thang, tỉ lệ).',
    questions: [
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        partNote: '8 câu • Khoanh đáp án đúng / Điền từ / Đúng-Sai',
        type: 'mcq', form: 'Câu 1 • Hỗn số',
        question: 'Hỗn số 14 và 3/100 được viết thành số thập phân là:',
        options: ['14,3', '14,03', '14,003', '1,403'],
        answer: '14,03',
        explanation: '14 3/100 = 14 + 0,03 = 14,03.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'mcq', form: 'Câu 2 • Làm tròn số',
        question: 'Làm tròn số 2,8684 đến hàng phần mười được:',
        options: ['2,9', '2,86', '2,87', '3'],
        answer: '2,9',
        explanation: 'Chữ số hàng phần trăm là 6 (>= 5) nên làm tròn lên thành 2,9.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'mcq', form: 'Câu 3 • Chia nhẩm',
        question: 'Kết quả của phép tính 36,5 : 0,1 là:',
        options: ['3,65', '36,5', '365', '0,365'],
        answer: '365',
        explanation: 'Chia cho 0,1 tức là nhân với 10, dịch dấu phẩy sang phải 1 chữ số được 365.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'mcq', form: 'Câu 4 • Phân số thập phân',
        question: 'Trong các phân số 66/60; 29/300; 31/125; 16/1000, phân số thập phân là:',
        options: ['66/60', '29/300', '31/125', '16/1000'],
        answer: '16/1000',
        explanation: 'Phân số thập phân có mẫu số là 10, 100, 1000... nên 16/1000 là phân số thập phân.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'fill', form: 'Câu 5 • Nhận dạng hình tam giác',
        image: [
          { src: mathTri1, caption: 'Hình 1: Cờ lưu niệm' },
          { src: mathTri2, caption: 'Hình 2: Thước ê-ke' }
        ],
        question: 'Mỗi đồ vật dưới đây có dạng hình tam giác gì? (Viết 2 đáp án cách nhau bởi dấu phẩy, VD: tam giác nhọn, tam giác vuông)',
        answer: ['tam giác nhọn, tam giác vuông', 'tam giác nhọn,tam giác vuông', 'tam giác cân, tam giác vuông'],
        placeholder: 'VD: tam giác nhọn, tam giác vuông',
        explanation: 'Hình 1 (cờ lưu niệm) có 3 góc nhọn → tam giác nhọn. Hình 2 (thước ê-ke) có 1 góc vuông → tam giác vuông.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'tf', form: 'Câu 6 • Hình tròn',
        question: 'Đúng ghi Đ, sai ghi S vào ô trống:',
        items: [
          { label: 'a) Trong hình tròn, bán kính gấp đôi đường kính.', answer: 'S' },
          { label: 'b) Mọi điểm nằm trên đường tròn đều cách tâm một khoảng bằng bán kính.', answer: 'Đ' }
        ],
        explanation: 'a) Sai (đường kính gấp đôi bán kính); b) Đúng.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'mcq', form: 'Câu 7 • Diện tích tam giác',
        question: 'Một hình tam giác có đáy 10 cm, chiều cao 5 cm. Diện tích hình tam giác đó là:',
        options: ['50 cm²', '25 cm²', '30 cm²', '100 cm²'],
        answer: '25 cm²',
        explanation: 'S = (10 × 5) : 2 = 25 (cm²).'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM',
        type: 'mcq', form: 'Câu 8 • Toán thực tế',
        question: 'Trong giờ thực hành làm bánh, Rô-bốt hướng dẫn lấy 1/4 lít nước. Biết 1 lít = 1000 ml, phân số thập phân và lượng nước cần lấy tương ứng là:',
        options: ['250/1000 và 250 ml', '750/1000 và 750 ml', '25/100 và 25 ml', '75/100 và 75 ml'],
        answer: '250/1000 và 250 ml',
        explanation: '1/4 = 250/1000 lít = 250 ml.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN (6,0 điểm)',
        partNote: '4 câu • Đặt tính & Giải toán',
        type: 'essay', form: 'Câu 9 • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính:\na) 25,62 + 3,48\nb) 91 – 44,5\nc) 3,8 × 24\nd) 84 : 1,2',
        sampleAnswer: 'a) 25,62 + 3,48 = 29,1\nb) 91 – 44,5 = 46,5\nc) 3,8 × 24 = 91,2\nd) 84 : 1,2 = 840 : 12 = 70'
      },
      {
        part: 'PHẦN II. TỰ LUẬN (6,0 điểm)',
        type: 'fill', form: 'Câu 10 • Đổi đơn vị',
        question: 'Viết số thích hợp vào chỗ chấm (cách nhau bởi dấu phẩy):\na) 6,2 ha = ……… km²     b) 5 tấn 170 kg = ……… tấn',
        answer: ['0,062, 5,17', '0,062,5,17', '0,062, 5,170'],
        placeholder: 'VD: 0,062, 5,17',
        explanation: 'a) 6,2 ha = 0,062 km² (chia 100); b) 5 tấn 170 kg = 5,17 tấn.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN (6,0 điểm)',
        type: 'essay', form: 'Câu 11 • Hình thang',
        question: 'Một thửa ruộng hình thang có đáy lớn dài 120 m, đáy bé bằng 2/3 đáy lớn. Chiều cao bằng trung bình cộng của hai đáy.\na) Tính diện tích thửa ruộng hình thang đó.\nb) Người ta mở rộng thửa ruộng bằng cách kéo dài đáy lớn và đáy bé thêm một đoạn về cùng một phía. Để diện tích tăng thêm 1 250 m² thì tổng độ dài hai đoạn kéo thêm là bao nhiêu mét?',
        sampleAnswer: 'a) Đáy bé = 120 × 2/3 = 80 (m).\nChiều cao = (120 + 80) : 2 = 100 (m).\nDiện tích thửa ruộng = (120 + 80) × 100 : 2 = 10 000 (m²).\nb) Phần diện tích tăng thêm là hình thang có chiều cao vẫn bằng 100 m.\nTổng độ dài hai đoạn kéo thêm = (1 250 × 2) : 100 = 25 (m).'
      },
      {
        part: 'PHẦN II. TỰ LUẬN (6,0 điểm)',
        type: 'essay', form: 'Câu 12 • Giải toán',
        question: 'Cô Hoa mua 1,5 kg cam hết 27 000 đồng. Cô Lan mua 2,5 kg cam cùng loại như thế. Hỏi cô Lan đã mua cam hết bao nhiêu tiền?',
        sampleAnswer: 'Giá tiền 1 kg cam là: 27 000 : 1,5 = 18 000 (đồng).\nSố tiền cô Lan phải trả là: 18 000 × 2,5 = 45 000 (đồng).\nĐáp số: 45 000 đồng.'
      }
    ]
  },
  {
    id: 'math5_de1',
    title: 'Đề Số 1 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Phân số, làm tròn số thập phân, diện tích tam giác, chu vi hình tròn, đặt tính & giải toán bồn hoa.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Phân số',
        question: 'Kết quả của phép tính 1/4 + 1/5 là:',
        options: ['9/20', '17/8', '13/5', '15/8'],
        answer: '9/20',
        explanation: '1/4 + 1/5 = 5/20 + 4/20 = 9/20.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Làm tròn số',
        question: 'Làm tròn số thập phân 98,827 đến hàng phần trăm, ta được số:',
        options: ['98,83', '98,82', '98,84', '98,85'],
        answer: '98,83',
        explanation: 'Chữ số hàng phần nghìn là 7 (≥ 5) nên làm tròn lên hàng phần trăm thành 98,83.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • So sánh số thập phân',
        question: 'Trong các số thập phân 51,504; 51,54; 51,405; 51,054, số bé nhất là:',
        options: ['51,054', '51,405', '51,54', '51,504'],
        answer: '51,054',
        explanation: 'Phần nguyên đều là 51, hàng phần mười bé nhất là 0 ở số 51,054.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình tam giác',
        question: 'Một miếng bìa hình tam giác có độ dài đáy 9,6 dm, chiều cao 3,5 dm. Diện tích miếng bìa là:',
        options: ['16,8 dm²', '26,2 dm²', '33,6 dm²', '8,4 dm²'],
        answer: '16,8 dm²',
        explanation: 'Diện tích = (9,6 × 3,5) : 2 = 16,8 (dm²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Chu vi hình tròn',
        question: 'Chu vi hình tròn có bán kính 2,5 cm là:',
        options: ['15,7 cm', '19,625 cm', '7,85 cm', '31,4 cm'],
        answer: '15,7 cm',
        explanation: 'Chu vi C = 2,5 × 2 × 3,14 = 15,7 (cm).'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: 'Viết số thích hợp vào chỗ chấm: 71,76 : 100 = ..........',
        answer: '0,7176',
        placeholder: 'VD: 0,7176',
        explanation: 'Chia cho 100 ta dịch dấu phẩy sang trái 2 chữ số: 71,76 : 100 = 0,7176.'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: 'Viết số thích hợp vào chỗ chấm: 3,178 : 100 = ..........',
        answer: '0,03178',
        placeholder: 'VD: 0,03178',
        explanation: 'Chia cho 100 ta dịch dấu phẩy sang trái 2 chữ số: 3,178 : 100 = 0,03178.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: 'Đổi đơn vị: 7,43 kg = .......... g',
        answer: ['7430', '7 430'],
        unit: 'g',
        explanation: '1 kg = 1000 g nên 7,43 × 1000 = 7 430 g.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: 'Đổi đơn vị: 5,3 km² = .......... ha',
        answer: '530',
        unit: 'ha',
        explanation: '1 km² = 100 ha nên 5,3 × 100 = 530 ha.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 500,9 + 13,52 = ?',
        answer: '514,42',
        explanation: '500,9 + 13,52 = 514,42.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 93,89 − 5,792 = ?',
        answer: '88,098',
        explanation: '93,890 − 5,792 = 88,098.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 88,47 × 2,4 = ?',
        answer: '212,328',
        explanation: '88,47 × 2,4 = 212,328.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 3,48 : 0,4 = ?',
        answer: '8,7',
        explanation: '3,48 : 0,4 = 34,8 : 4 = 8,7.'
      },
      {
        type: 'fill', form: 'Bài 4 • Hình tam giác',
        question: 'Một hình tam giác có diện tích 18 cm² và chiều cao 2,5 cm thì độ dài đáy là .......... cm.',
        answer: '14,4',
        unit: 'cm',
        explanation: 'Độ dài đáy = 18 × 2 : 2,5 = 36 : 2,5 = 14,4 (cm).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 5,71 × 18,1 − 5,71 × 9,1 − 5,71 = ?',
        answer: '45,68',
        explanation: '5,71 × (18,1 − 9,1 − 1) = 5,71 × 8 = 45,68.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: (182,6 − 48,2) : 12 + 7,89 = ?',
        answer: '19,09',
        explanation: '134,4 : 12 + 7,89 = 11,2 + 7,89 = 19,09.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán có lời văn',
        question: 'Một bồn hoa hình tròn có bán kính 3 m. Người ta làm hàng rào xung quanh bồn hoa, mỗi mét hàng rào hết 25 000 đồng. Hỏi làm hàng rào hết bao nhiêu đồng? (Chỉ nhập số tiền)',
        answer: ['471000', '471 000', '471.000'],
        unit: 'đồng',
        explanation: 'a) Diện tích bồn hoa: 3 × 3 × 3,14 = 28,26 (m²). b) Chu vi bồn hoa: 3 × 2 × 3,14 = 18,84 (m). Số tiền làm hàng rào: 25 000 × 18,84 = 471 000 (đồng).'
      }
    ]
  },
  {
    id: 'math5_de2',
    title: 'Đề Số 2 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Giá trị chữ số, hình thang, diện tích hình tròn, so sánh đại lượng, giải toán mảnh vườn & ao tròn.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Giá trị chữ số',
        question: 'Chữ số 3 trong số thập phân 89,263 có giá trị là:',
        options: ['3/1000', '3/10', '3', '3/100'],
        answer: '3/1000',
        explanation: 'Chữ số 3 đứng ở hàng phần nghìn nên có giá trị 3/1000.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Phân số thập phân',
        question: 'Phân số thập phân 67/100 viết dưới dạng số thập phân là:',
        options: ['0,67', '0,067', '67', '6,7'],
        answer: '0,67',
        explanation: '67/100 = 0,67.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Đổi đơn vị',
        question: '9 tấn 37 kg = ....... kg. Số thích hợp điền vào chỗ chấm là:',
        options: ['9 037', '90 037', '9 370', '937'],
        answer: '9 037',
        explanation: '9 tấn = 9 000 kg; 9 000 + 37 = 9 037 kg.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình thang',
        question: 'Hình thang có đáy lớn 25 m, đáy bé 11 m, chiều cao 12 m. Diện tích hình thang là:',
        options: ['216 m²', '432 m²', '1 650 m²', '96 m²'],
        answer: '216 m²',
        explanation: 'Diện tích = (25 + 11) × 12 : 2 = 36 × 6 = 216 (m²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Diện tích hình tròn',
        question: 'Diện tích hình tròn có bán kính 4 m là:',
        options: ['50,24 m²', '200,96 m²', '25,12 m²', '12,56 m²'],
        answer: '50,24 m²',
        explanation: 'S = 4 × 4 × 3,14 = 50,24 (m²).'
      },
      {
        type: 'mcq', form: 'Bài 2a • So sánh',
        question: 'Điền dấu thích hợp: 4 l ....... 4 000 ml',
        options: ['=', '<', '>'],
        answer: '=',
        explanation: '1 lít = 1 000 ml nên 4 l = 4 000 ml.'
      },
      {
        type: 'mcq', form: 'Bài 2b • So sánh',
        question: 'Điền dấu thích hợp: 1,6 tấn ....... 1 650 kg',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '1,6 tấn = 1 600 kg < 1 650 kg.'
      },
      {
        type: 'mcq', form: 'Bài 2c • So sánh',
        question: 'Điền dấu thích hợp: 2 ha ....... 20 500 m²',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '2 ha = 20 000 m² < 20 500 m².'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 12,96 + 1,858 = ?',
        answer: '14,818',
        explanation: '12,960 + 1,858 = 14,818.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 764,1 − 751,33 = ?',
        answer: '12,77',
        explanation: '764,10 − 751,33 = 12,77.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 33,8 × 15 = ?',
        answer: '507',
        explanation: '33,8 × 15 = 507.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính rồi tính',
        question: 'Đặt tính rồi tính: 4,2 : 1,2 = ?',
        answer: '3,5',
        explanation: '4,2 : 1,2 = 42 : 12 = 3,5.'
      },
      {
        type: 'fill', form: 'Bài 4 • Trung bình cộng',
        question: 'Trung bình cộng của ba số 3,86; 8,78 và 8,36 là ..........',
        answer: '7',
        explanation: '(3,86 + 8,78 + 8,36) : 3 = 21 : 3 = 7.'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 2,03 × 6,3 + 2,03 × 3,7 = ?',
        answer: '20,3',
        explanation: '2,03 × (6,3 + 3,7) = 2,03 × 10 = 20,3.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 55,4 + 3,2 × 5 = ?',
        answer: '71,4',
        explanation: '55,4 + 16 = 71,4.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán hình học',
        question: 'Mảnh vườn hình thang có đáy lớn 10,2 m, đáy bé 6,6 m, chiều cao 9 m. Giữa vườn xây ao hình tròn bán kính 3 m. Diện tích phần đất còn lại là bao nhiêu m²?',
        answer: '47,34',
        unit: 'm²',
        explanation: 'Diện tích mảnh vườn: (10,2 + 6,6) × 9 : 2 = 75,6 (m²). Diện tích ao: 3 × 3 × 3,14 = 28,26 (m²). Phần đất còn lại: 75,6 − 28,26 = 47,34 (m²).'
      }
    ]
  },
  {
    id: 'math5_de3',
    title: 'Đề Số 3 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Làm tròn số, cộng phân số, tìm thành phần chưa biết, chu vi/diện tích hình tròn, cắt bìa hình vuông.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Làm tròn số',
        question: 'Làm tròn số thập phân 56,475 đến hàng phần mười, ta được số:',
        options: ['56,5', '56,4', '56,6', '56,7'],
        answer: '56,5',
        explanation: 'Chữ số hàng phần trăm là 7 (≥ 5) nên làm tròn lên thành 56,5.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Cộng phân số',
        question: 'Kết quả của phép tính 3/8 + 1/6 là:',
        options: ['13/24', '1', '13/15', '3/8'],
        answer: '13/24',
        explanation: '3/8 + 1/6 = 9/24 + 4/24 = 13/24.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Tìm thành phần chưa biết',
        question: '? × 2,5 = 22,5. Số thích hợp thay cho ? là:',
        options: ['9', '25', '20', '56,25'],
        answer: '9',
        explanation: '22,5 : 2,5 = 9.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Chu vi hình tròn',
        question: 'Chu vi hình tròn có bán kính 3,7 cm là:',
        options: ['23,236 cm', '42,9866 cm', '11,618 cm', '46,472 cm'],
        answer: '23,236 cm',
        explanation: 'C = 3,7 × 2 × 3,14 = 23,236 (cm).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Hình tam giác',
        question: 'Một miếng bìa hình tam giác có độ dài đáy 8,8 dm, chiều cao 8,5 dm. Diện tích miếng bìa là:',
        options: ['37,4 dm²', '34,6 dm²', '74,8 dm²', '18,7 dm²'],
        answer: '37,4 dm²',
        explanation: 'S = 8,8 × 8,5 : 2 = 37,4 (dm²).'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '62,9 × 0,1 = ..........',
        answer: '6,29',
        explanation: 'Nhân với 0,1 dịch dấu phẩy sang trái 1 chữ số: 6,29.'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '94,7 × 1 000 = ..........',
        answer: ['94700', '94 700'],
        explanation: 'Nhân với 1 000 dịch dấu phẩy sang phải 3 chữ số: 94 700.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '30 ha 920 m² = .......... m²',
        answer: ['300920', '300 920'],
        unit: 'm²',
        explanation: '30 ha = 300 000 m²; cộng thêm 920 m² = 300 920 m².'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '4 km 220 m = .......... km',
        answer: '4,22',
        unit: 'km',
        explanation: '220 m = 0,22 km; 4 km 220 m = 4,22 km.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '41,66 + 520,5 = ?',
        answer: '562,16',
        explanation: '41,66 + 520,50 = 562,16.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '86,14 − 25,9 = ?',
        answer: '60,24',
        explanation: '86,14 − 25,90 = 60,24.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '64,67 × 2,6 = ?',
        answer: '168,142',
        explanation: '64,67 × 2,6 = 168,142.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '36,72 : 18 = ?',
        answer: '2,04',
        explanation: '36,72 : 18 = 2,04.'
      },
      {
        type: 'fill', form: 'Bài 4 • Diện tích hình tròn',
        question: 'Một bồn hoa hình tròn có bán kính 1,5 m. Diện tích bồn hoa là .......... m².',
        answer: '7,065',
        unit: 'm²',
        explanation: 'S = 1,5 × 1,5 × 3,14 = 7,065 (m²).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 6 + 1,64 + 4 + 8,36 = ?',
        answer: '20',
        explanation: '(6 + 4) + (1,64 + 8,36) = 10 + 10 = 20.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 5,8 × (37,4 − 21,7) = ?',
        answer: '91,06',
        explanation: '5,8 × 15,7 = 91,06.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán hình học',
        question: 'Từ một tấm bìa hình vuông cạnh 6 dm, bạn Lan cắt ra một hình tròn có đường kính bằng cạnh hình vuông. Tính diện tích phần bìa còn thừa (dm²).',
        answer: '7,74',
        unit: 'dm²',
        explanation: 'Diện tích hình vuông: 6 × 6 = 36 (dm²). Bán kính hình tròn: 6 : 2 = 3 (dm). Diện tích hình tròn: 3 × 3 × 3,14 = 28,26 (dm²). Phần bìa còn thừa: 36 − 28,26 = 7,74 (dm²).'
      }
    ]
  },
  {
    id: 'math5_de4',
    title: 'Đề Số 4 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'So sánh số thập phân, đổi đơn vị diện tích, hình tròn, hình thang, giải toán bánh xe đạp.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • So sánh',
        question: 'Trong các số thập phân 21,66; 21,606; 21,616; 21,066, số lớn nhất là:',
        options: ['21,66', '21,066', '21,606', '21,616'],
        answer: '21,66',
        explanation: 'Hàng phần mười là 6, hàng phần trăm của 21,66 là 6 (lớn hơn 0 và 1).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Đổi đơn vị',
        question: '6 m² 7 dm² = ....... m². Số thích hợp điền vào chỗ chấm là:',
        options: ['6,07', '67', '6,007', '6,7'],
        answer: '6,07',
        explanation: '1 m² = 100 dm² nên 7 dm² = 0,07 m². Vậy 6 m² 7 dm² = 6,07 m².'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Giá trị chữ số',
        question: 'Chữ số 4 trong số thập phân 89,641 có giá trị là:',
        options: ['4/100', '4/1000', '4/10', '4'],
        answer: '4/100',
        explanation: 'Chữ số 4 ở hàng phần trăm nên có giá trị 4/100.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Diện tích hình tròn',
        question: 'Diện tích hình tròn có bán kính 6 m là:',
        options: ['113,04 m²', '37,68 m²', '452,16 m²', '18,84 m²'],
        answer: '113,04 m²',
        explanation: 'S = 6 × 6 × 3,14 = 113,04 (m²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Hình thang',
        question: 'Hình thang có đáy lớn 22 m, đáy bé 19 m, chiều cao 7,5 m. Diện tích hình thang là:',
        options: ['153,75 m²', '307,5 m²', '1 567,5 m²', '97 m²'],
        answer: '153,75 m²',
        explanation: 'S = (22 + 19) × 7,5 : 2 = 41 × 7,5 : 2 = 153,75 (m²).'
      },
      {
        type: 'mcq', form: 'Bài 2 • So sánh đại lượng',
        question: 'Điền dấu thích hợp: 8 kg 5 g ....... 8,5 kg',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '8 kg 5 g = 8,005 kg < 8,5 kg.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '27,26 + 19,25 = ?',
        answer: '46,51',
        explanation: '27,26 + 19,25 = 46,51.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '45,53 − 14,46 = ?',
        answer: '31,07',
        explanation: '45,53 − 14,46 = 31,07.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '86,39 × 83 = ?',
        answer: ['7170,37', '7 170,37'],
        explanation: '86,39 × 83 = 7 170,37.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '1,04 : 1,6 = ?',
        answer: '0,65',
        explanation: '1,04 : 1,6 = 10,4 : 16 = 0,65.'
      },
      {
        type: 'fill', form: 'Bài 4 • Tìm thành phần chưa biết',
        question: 'Tìm thành phần chưa biết: ? : 9 = 2,5. Số thích hợp thay cho ? là ..........',
        answer: '22,5',
        explanation: 'Số bị chia = 2,5 × 9 = 22,5.'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 8,56 × 0,25 × 4 = ?',
        answer: '8,56',
        explanation: '8,56 × (0,25 × 4) = 8,56 × 1 = 8,56.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 3,55 : 0,5 − 2,95 = ?',
        answer: '4,15',
        explanation: '7,1 − 2,95 = 4,15.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán chu vi bánh xe',
        question: 'Bánh xe đạp của bạn An có đường kính 0,6 m. Khi bánh xe lăn trên mặt đất được 500 vòng thì xe đạp đi được bao nhiêu ki-lô-mét?',
        answer: '0,942',
        unit: 'km',
        explanation: 'Chu vi bánh xe: 0,6 × 3,14 = 1,884 (m). Quãng đường đi được: 1,884 × 500 = 942 (m) = 0,942 km.'
      }
    ]
  },
  {
    id: 'math5_de5',
    title: 'Đề Số 5 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Phân số thập phân, làm tròn, trừ phân số, tam giác, hình tròn, bài toán thu hoạch thóc trên ruộng hình thang.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Phân số thập phân',
        question: 'Phân số thập phân 45/1000 viết dưới dạng số thập phân là:',
        options: ['0,045', '0,45', '4,5', '0,0045'],
        answer: '0,045',
        explanation: '45/1000 = 0,045.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Làm tròn số',
        question: 'Làm tròn số thập phân 18,701 đến hàng đơn vị, ta được số:',
        options: ['19', '18', '20', '21'],
        answer: '19',
        explanation: 'Chữ số hàng phần mười là 7 (≥ 5) nên làm tròn lên thành 19.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Trừ phân số',
        question: 'Kết quả của phép tính 9/10 − 2/4 là:',
        options: ['2/5', '5/2', '26/15', '28/15'],
        answer: '2/5',
        explanation: '9/10 − 1/2 = 9/10 − 5/10 = 4/10 = 2/5.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình tam giác',
        question: 'Một miếng bìa hình tam giác có độ dài đáy 8,3 dm, chiều cao 6 dm. Diện tích miếng bìa là:',
        options: ['24,9 dm²', '49,8 dm²', '28,6 dm²', '12,45 dm²'],
        answer: '24,9 dm²',
        explanation: 'S = 8,3 × 6 : 2 = 24,9 (dm²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Hình tròn',
        question: 'Diện tích hình tròn có bán kính 5 m là:',
        options: ['78,5 m²', '31,4 m²', '314 m²', '15,7 m²'],
        answer: '78,5 m²',
        explanation: 'S = 5 × 5 × 3,14 = 78,5 (m²).'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '9,461 : 0,1 = ..........',
        answer: '94,61',
        explanation: 'Chia cho 0,1 dịch dấu phẩy sang phải 1 chữ số: 94,61.'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '17,38 × 0,01 = ..........',
        answer: '0,1738',
        explanation: 'Nhân với 0,01 dịch dấu phẩy sang trái 2 chữ số: 0,1738.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '939 cm² = .......... dm²',
        answer: '9,39',
        unit: 'dm²',
        explanation: '1 dm² = 100 cm² nên 939 cm² = 9,39 dm².'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '2,1 km² = .......... ha',
        answer: '210',
        unit: 'ha',
        explanation: '1 km² = 100 ha nên 2,1 km² = 210 ha.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '443,8 + 8,249 = ?',
        answer: '452,049',
        explanation: '443,800 + 8,249 = 452,049.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '418,9 − 388,36 = ?',
        answer: '30,54',
        explanation: '418,90 − 388,36 = 30,54.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '44,21 × 7,6 = ?',
        answer: '335,996',
        explanation: '44,21 × 7,6 = 335,996.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '2,2 : 0,4 = ?',
        answer: '5,5',
        explanation: '2,2 : 0,4 = 22 : 4 = 5,5.'
      },
      {
        type: 'fill', form: 'Bài 4 • Bán kính hình tròn',
        question: 'Một hình tròn có chu vi 9,42 dm. Bán kính của hình tròn đó là .......... dm.',
        answer: '1,5',
        unit: 'dm',
        explanation: 'Bán kính r = 9,42 : 3,14 : 2 = 3 : 2 = 1,5 (dm).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 3,58 × 5,2 + 3,58 × 3,8 + 3,58 = ?',
        answer: '35,8',
        explanation: '3,58 × (5,2 + 3,8 + 1) = 3,58 × 10 = 35,8.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 95,4 − 45,3 + 1,6 × 10 = ?',
        answer: '66,1',
        explanation: '95,4 − 45,3 + 16 = 50,1 + 16 = 66,1.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán thửa ruộng',
        question: 'Một thửa ruộng hình thang có đáy lớn 36 m, đáy bé ngắn hơn đáy lớn 13 m, chiều cao 22 m. Trung bình cứ 100 m² thu hoạch được 65 kg thóc. Hỏi trên cả thửa ruộng thu được bao nhiêu kg thóc?',
        answer: '421,85',
        unit: 'kg',
        explanation: 'Đáy bé: 36 − 13 = 23 (m). Diện tích: (36 + 23) × 22 : 2 = 649 (m²). Số thóc thu được: 649 : 100 × 65 = 421,85 (kg).'
      }
    ]
  },
  {
    id: 'math5_de6',
    title: 'Đề Số 6 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Nhân phân số, tìm thành phần chưa biết, hình thang, bài toán ô tô tiêu thụ xăng.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Nhân phân số',
        question: 'Kết quả của phép tính 3/4 × 3/5 là:',
        options: ['9/20', '3/4', '1/3', '1/2'],
        answer: '9/20',
        explanation: '(3 × 3) / (4 × 5) = 9/20.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Giá trị chữ số',
        question: 'Chữ số 4 trong số thập phân 89,324 có giá trị là:',
        options: ['4/1000', '4', '4/10', '4/100'],
        answer: '4/1000',
        explanation: 'Chữ số 4 đứng ở hàng phần nghìn.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Tìm thành phần chưa biết',
        question: '? × 2,5 = 17,5. Số thích hợp thay cho ? là:',
        options: ['7', '20', '43,75', '15'],
        answer: '7',
        explanation: '17,5 : 2,5 = 7.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình thang',
        question: 'Hình thang có đáy lớn 15 m, đáy bé 8 m, chiều cao 8,5 m. Diện tích hình thang là:',
        options: ['97,75 m²', '63 m²', '195,5 m²', '510 m²'],
        answer: '97,75 m²',
        explanation: 'S = (15 + 8) × 8,5 : 2 = 23 × 8,5 : 2 = 97,75 (m²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Chu vi hình tròn',
        question: 'Chu vi hình tròn có bán kính 1,6 cm là:',
        options: ['10,048 cm', '8,0384 cm', '20,096 cm', '5,024 cm'],
        answer: '10,048 cm',
        explanation: 'C = 1,6 × 2 × 3,14 = 10,048 (cm).'
      },
      {
        type: 'mcq', form: 'Bài 2a • So sánh',
        question: 'Điền dấu thích hợp: 8 m 7 cm ....... 8,7 m',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '8 m 7 cm = 8,07 m < 8,7 m.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '562,2 + 38,56 = ?',
        answer: '600,76',
        explanation: '562,20 + 38,56 = 600,76.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '73,89 − 52,26 = ?',
        answer: '21,63',
        explanation: '73,89 − 52,26 = 21,63.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '34,09 × 88 = ?',
        answer: ['2999,92', '2 999,92'],
        explanation: '34,09 × 88 = 2 999,92.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '73,05 : 15 = ?',
        answer: '4,87',
        explanation: '73,05 : 15 = 4,87.'
      },
      {
        type: 'fill', form: 'Bài 4 • Tìm x',
        question: 'Tìm thành phần chưa biết: ? − 9,21 = 21,31. Số thích hợp thay cho ? là ..........',
        answer: '30,52',
        explanation: 'Số bị trừ = 21,31 + 9,21 = 30,52.'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 6,84 × 15,6 − 6,84 × 14,6 = ?',
        answer: '6,84',
        explanation: '6,84 × (15,6 − 14,6) = 6,84 × 1 = 6,84.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: (178,92 − 85,8) : 4 + 3,4 = ?',
        answer: '26,68',
        explanation: '93,12 : 4 + 3,4 = 23,28 + 3,4 = 26,68.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán tỉ lệ',
        question: 'Một ô tô đi 100 km tiêu thụ hết 7,5 l xăng. Đi quãng đường 250 km, biết giá 1 l xăng là 23 000 đồng. Tính số tiền mua xăng (đồng).',
        answer: ['431250', '431 250', '431.250'],
        unit: 'đồng',
        explanation: 'Đi 1 km hết 7,5 : 100 = 0,075 (l). Đi 250 km hết 0,075 × 250 = 18,75 (l). Tiền xăng: 23 000 × 18,75 = 431 250 (đồng).'
      }
    ]
  },
  {
    id: 'math5_de7',
    title: 'Đề Số 7 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Đổi đơn vị đo, làm tròn số, chu vi bánh xe, bài toán mảnh vườn hình chữ nhật đào giếng tròn.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Đổi đơn vị',
        question: '2 km 75 m = ....... km. Số thích hợp điền vào chỗ chấm là:',
        options: ['2,075', '2 075', '2,75', '9,5'],
        answer: '2,075',
        explanation: '75 m = 0,075 km nên 2 km 75 m = 2,075 km.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • So sánh',
        question: 'Trong các số thập phân 22,052; 22,502; 22,205; 22,52, số lớn nhất là:',
        options: ['22,52', '22,502', '22,205', '22,052'],
        answer: '22,52',
        explanation: '22,52 = 22,520 > 22,502 > 22,205 > 22,052.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Làm tròn số',
        question: 'Làm tròn số thập phân 29,474 đến hàng đơn vị, ta được số:',
        options: ['29', '30', '28', '31'],
        answer: '29',
        explanation: 'Chữ số hàng phần mười là 4 (< 5) nên giữ nguyên phần nguyên là 29.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Chu vi hình tròn',
        question: 'Chu vi hình tròn có bán kính 2,9 cm là:',
        options: ['18,212 cm', '36,424 cm', '9,106 cm', '26,4074 cm'],
        answer: '18,212 cm',
        explanation: 'C = 2,9 × 2 × 3,14 = 18,212 (cm).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Hình thang',
        question: 'Hình thang có đáy lớn 18 m, đáy bé 14 m, chiều cao 8,5 m. Diện tích hình thang là:',
        options: ['136 m²', '1 071 m²', '81 m²', '272 m²'],
        answer: '136 m²',
        explanation: 'S = (18 + 14) × 8,5 : 2 = 32 × 8,5 : 2 = 136 (m²).'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '528,7 : 10 = ..........',
        answer: '52,87',
        explanation: 'Chia cho 10 dịch dấu phẩy sang trái 1 chữ số: 52,87.'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '6,012 × 10 = ..........',
        answer: '60,12',
        explanation: 'Nhân với 10 dịch dấu phẩy sang phải 1 chữ số: 60,12.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '2 km 322 m = .......... km',
        answer: '2,322',
        unit: 'km',
        explanation: '322 m = 0,322 km -> 2,322 km.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '7,7 km² = .......... ha',
        answer: '770',
        unit: 'ha',
        explanation: '7,7 × 100 = 770 ha.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '318,1 + 742,6 = ?',
        answer: ['1060,7', '1 060,7'],
        explanation: '318,1 + 742,6 = 1 060,7.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '488,6 − 59,66 = ?',
        answer: '428,94',
        explanation: '488,60 − 59,66 = 428,94.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '23,74 × 2,2 = ?',
        answer: '52,228',
        explanation: '23,74 × 2,2 = 52,228.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '29,16 : 3,6 = ?',
        answer: '8,1',
        explanation: '29,16 : 3,6 = 291,6 : 36 = 8,1.'
      },
      {
        type: 'fill', form: 'Bài 4 • Chu vi bánh xe',
        question: 'Một bánh xe có đường kính 0,65 m. Chu vi của bánh xe là .......... m.',
        answer: '2,041',
        unit: 'm',
        explanation: 'C = 0,65 × 3,14 = 2,041 (m).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 2,5 × 8,45 × 4 = ?',
        answer: '84,5',
        explanation: '(2,5 × 4) × 8,45 = 10 × 8,45 = 84,5.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 51,8 + 1,9 × 9 = ?',
        answer: '68,9',
        explanation: '51,8 + 17,1 = 68,9.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán hình học',
        question: 'Một mảnh vườn hình chữ nhật có chiều dài 21 m, chiều rộng 14 m. Ở giữa vườn đào cái giếng hình tròn bán kính 2 m, phần đất còn lại trồng rau. Tính diện tích đất trồng rau (m²).',
        answer: '281,44',
        unit: 'm²',
        explanation: 'Diện tích mảnh vườn: 21 × 14 = 294 (m²). Diện tích giếng: 2 × 2 × 3,14 = 12,56 (m²). Đất trồng rau: 294 − 12,56 = 281,44 (m²).'
      }
    ]
  },
  {
    id: 'math5_de8',
    title: 'Đề Số 8 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Tìm thành phần chưa biết, phân số thập phân, tính chiều cao hình thang, giải toán trồng rau trên mảnh đất tam giác.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Tìm thành phần chưa biết',
        question: '? × 0,8 = 4,8. Số thích hợp thay cho ? là:',
        options: ['6', '3,84', '5,6', '4'],
        answer: '6',
        explanation: '4,8 : 0,8 = 6.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Phân số thập phân',
        question: 'Phân số thập phân 98/10 viết dưới dạng số thập phân là:',
        options: ['9,8', '0,98', '980', '98'],
        answer: '9,8',
        explanation: '98/10 = 9,8.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Cộng phân số',
        question: 'Kết quả của phép tính 3/5 + 1/6 là:',
        options: ['23/30', '2/3', '9/4', '1/6'],
        answer: '23/30',
        explanation: '3/5 + 1/6 = 18/30 + 5/30 = 23/30.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Diện tích hình tròn',
        question: 'Diện tích hình tròn có bán kính 2,5 m là:',
        options: ['19,625 m²', '78,5 m²', '15,7 m²', '7,85 m²'],
        answer: '19,625 m²',
        explanation: 'S = 2,5 × 2,5 × 3,14 = 19,625 (m²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Hình tam giác',
        question: 'Một miếng bìa hình tam giác có độ dài đáy 5,1 dm, chiều cao 6,5 dm. Diện tích miếng bìa là:',
        options: ['16,575 dm²', '23,2 dm²', '33,15 dm²', '8,2875 dm²'],
        answer: '16,575 dm²',
        explanation: 'S = 5,1 × 6,5 : 2 = 16,575 (dm²).'
      },
      {
        type: 'mcq', form: 'Bài 2d • So sánh',
        question: 'Điền dấu thích hợp: 9,1 tấn ....... 9 150 kg',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '9,1 tấn = 9 100 kg < 9 150 kg.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '13,6 + 534,9 = ?',
        answer: '548,5',
        explanation: '13,6 + 534,9 = 548,5.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '911,2 − 380,32 = ?',
        answer: '530,88',
        explanation: '911,20 − 380,32 = 530,88.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '19,25 × 64 = ?',
        answer: ['1232', '1 232'],
        explanation: '19,25 × 64 = 1 232.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '31,68 : 3,6 = ?',
        answer: '8,8',
        explanation: '31,68 : 3,6 = 316,8 : 36 = 8,8.'
      },
      {
        type: 'fill', form: 'Bài 4 • Chiều cao hình thang',
        question: 'Một hình thang có diện tích 111 m², đáy lớn 26 m, đáy bé 11 m. Chiều cao của hình thang là .......... m.',
        answer: '6',
        unit: 'm',
        explanation: 'Chiều cao = 111 × 2 : (26 + 11) = 222 : 37 = 6 (m).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 2,84 × 102 − 2,84 × 2 = ?',
        answer: '284',
        explanation: '2,84 × (102 − 2) = 2,84 × 100 = 284.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 2,3 × (58,1 − 13,3) = ?',
        answer: '103,04',
        explanation: '2,3 × 44,8 = 103,04.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán hình tam giác',
        question: 'Một mảnh đất hình tam giác có độ dài đáy 36 m, chiều cao bằng 3/4 độ dài đáy. Cứ 1 m² thu được 1,5 kg rau. Hỏi trên cả mảnh đất thu được bao nhiêu kg rau?',
        answer: '729',
        unit: 'kg',
        explanation: 'Chiều cao: 36 × 3 : 4 = 27 (m). Diện tích: 36 × 27 : 2 = 486 (m²). Số rau thu được: 486 × 1,5 = 729 (kg).'
      }
    ]
  },
  {
    id: 'math5_de9',
    title: 'Đề Số 9 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Làm tròn số, viết số thập phân, đổi đơn vị, tính thuận tiện 1,01 × 125 × 8, giải toán phân số diện tích.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Làm tròn số',
        question: 'Làm tròn số thập phân 65,267 đến hàng đơn vị, ta được số:',
        options: ['65', '64', '67', '66'],
        answer: '65',
        explanation: 'Chữ số hàng phần mười là 2 (< 5) nên giữ nguyên 65.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • Giá trị chữ số',
        question: 'Chữ số 9 trong số thập phân 18,694 có giá trị là:',
        options: ['9/100', '9', '9/10', '9/1000'],
        answer: '9/100',
        explanation: 'Chữ số 9 đứng ở hàng phần trăm.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Đổi đơn vị',
        question: '5,2 ha = ....... m². Số thích hợp điền vào chỗ chấm là:',
        options: ['52 000', '5 200', '520 000', '520'],
        answer: '52 000',
        explanation: '5,2 × 10 000 = 52 000 m².'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình tam giác',
        question: 'Một miếng bìa hình tam giác có độ dài đáy 8,9 dm, chiều cao 9,5 dm. Diện tích miếng bìa là:',
        options: ['42,275 dm²', '36,8 dm²', '84,55 dm²', '21,1375 dm²'],
        answer: '42,275 dm²',
        explanation: 'S = 8,9 × 9,5 : 2 = 42,275 (dm²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Chu vi hình tròn',
        question: 'Chu vi hình tròn có bán kính 1,5 cm là:',
        options: ['9,42 cm', '18,84 cm', '7,065 cm', '4,71 cm'],
        answer: '9,42 cm',
        explanation: 'C = 1,5 × 2 × 3,14 = 9,42 (cm).'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '8,481 × 10 = ..........',
        answer: '84,81',
        explanation: '8,481 × 10 = 84,81.'
      },
      {
        type: 'fill', form: 'Bài 2a • Tính nhẩm',
        question: '0,677 × 0,01 = ..........',
        answer: '0,00677',
        explanation: '0,677 × 0,01 = 0,00677.'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '11 ha 477 m² = .......... m²',
        answer: ['110477', '110 477'],
        unit: 'm²',
        explanation: '11 ha = 110 000 m²; 110 000 + 477 = 110 477 m².'
      },
      {
        type: 'fill', form: 'Bài 2b • Đổi đơn vị',
        question: '439 cm² = .......... dm²',
        answer: '4,39',
        unit: 'dm²',
        explanation: '439 : 100 = 4,39 dm².'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '193,6 + 78,62 = ?',
        answer: '272,22',
        explanation: '193,60 + 78,62 = 272,22.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '673,4 − 27,526 = ?',
        answer: '645,874',
        explanation: '673,400 − 27,526 = 645,874.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '81,27 × 2,5 = ?',
        answer: '203,175',
        explanation: '81,27 × 2,5 = 203,175.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '278,4 : 32 = ?',
        answer: '8,7',
        explanation: '278,4 : 32 = 8,7.'
      },
      {
        type: 'fill', form: 'Bài 4 • Viết số thập phân',
        question: 'Số thập phân gồm 8 chục, 1 đơn vị, 6 phần trăm viết là ..........',
        answer: '81,06',
        explanation: '8 chục + 1 đơn vị = 81; không có phần mười nên viết 0; 6 phần trăm -> 81,06.'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 1,01 × 125 × 8 = ?',
        answer: ['1010', '1 010'],
        explanation: '1,01 × (125 × 8) = 1,01 × 1000 = 1 010.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 4,65 : 1,5 − 1,45 = ?',
        answer: '1,65',
        explanation: '3,1 − 1,45 = 1,65.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán hình thang',
        question: 'Một mảnh đất hình thang có đáy lớn 36 m, đáy bé 18 m, chiều cao 30 m. Người ta dùng 1/3 diện tích mảnh đất để làm nhà, phần còn lại trồng cây ăn quả. Tính diện tích đất trồng cây ăn quả (m²).',
        answer: '540',
        unit: 'm²',
        explanation: 'Diện tích mảnh đất: (36 + 18) × 30 : 2 = 810 (m²). Diện tích làm nhà: 810 : 3 = 270 (m²). Diện tích trồng cây ăn quả: 810 − 270 = 540 (m²).'
      }
    ]
  },
  {
    id: 'math5_de10',
    title: 'Đề Số 10 — Toán Lớp 5 (Cuối Kì I)',
    subject: 'Toán',
    grade: 5,
    minutes: 40,
    description: 'Nhân phân số, so sánh, tìm chiều cao tam giác, giải toán tổng - hiệu hình thang.',
    questions: [
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.1 • Nhân phân số',
        question: 'Kết quả của phép tính 2/5 × 4/6 là:',
        options: ['4/15', '28/15', '15/2', '25/8'],
        answer: '4/15',
        explanation: '2/5 × 4/6 = 8/30 = 4/15.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.2 • So sánh',
        question: 'Trong các số thập phân 63,019; 63,109; 63,901; 63,19, số bé nhất là:',
        options: ['63,019', '63,19', '63,109', '63,901'],
        answer: '63,019',
        explanation: 'Hàng phần mười bé nhất là 0 ở số 63,019.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.3 • Phân số thập phân',
        question: 'Phân số thập phân 35/100 viết dưới dạng số thập phân là:',
        options: ['0,35', '3,5', '35', '0,035'],
        answer: '0,35',
        explanation: '35/100 = 0,35.'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.4 • Hình thang',
        question: 'Hình thang có đáy lớn 25 m, đáy bé 21 m, chiều cao 6,5 m. Diện tích hình thang là:',
        options: ['149,5 m²', '299 m²', '1 706,25 m²', '105 m²'],
        answer: '149,5 m²',
        explanation: 'S = (25 + 21) × 6,5 : 2 = 46 × 6,5 : 2 = 149,5 (m²).'
      },
      {
        type: 'mcq', part: 'PHẦN I. TRẮC NGHIỆM', form: 'Bài 1.5 • Diện tích hình tròn',
        question: 'Diện tích hình tròn có bán kính 4 m là:',
        options: ['50,24 m²', '200,96 m²', '25,12 m²', '12,56 m²'],
        answer: '50,24 m²',
        explanation: 'S = 4 × 4 × 3,14 = 50,24 (m²).'
      },
      {
        type: 'mcq', form: 'Bài 2a • So sánh',
        question: 'Điền dấu thích hợp: 2 m 3 cm ....... 2,3 m',
        options: ['<', '>', '='],
        answer: '<',
        explanation: '2 m 3 cm = 2,03 m < 2,3 m.'
      },
      {
        type: 'fill', form: 'Bài 3a • Đặt tính',
        question: '35,43 + 153,6 = ?',
        answer: '189,03',
        explanation: '35,43 + 153,60 = 189,03.'
      },
      {
        type: 'fill', form: 'Bài 3b • Đặt tính',
        question: '55,18 − 1,664 = ?',
        answer: '53,516',
        explanation: '55,180 − 1,664 = 53,516.'
      },
      {
        type: 'fill', form: 'Bài 3c • Đặt tính',
        question: '96,77 × 67 = ?',
        answer: ['6483,59', '6 483,59'],
        explanation: '96,77 × 67 = 6 483,59.'
      },
      {
        type: 'fill', form: 'Bài 3d • Đặt tính',
        question: '2,7 : 3,6 = ?',
        answer: '0,75',
        explanation: '2,7 : 3,6 = 27 : 36 = 0,75.'
      },
      {
        type: 'fill', form: 'Bài 4 • Chiều cao tam giác',
        question: 'Một hình tam giác có diện tích 36 cm², độ dài đáy 10 cm. Chiều cao của hình tam giác là .......... cm.',
        answer: '7,2',
        unit: 'cm',
        explanation: 'Chiều cao = 36 × 2 : 10 = 7,2 (cm).'
      },
      {
        type: 'fill', form: 'Bài 5a • Tính thuận tiện',
        question: 'Tính bằng cách thuận tiện: 3,27 × 0,42 + 0,58 × 3,27 = ?',
        answer: '3,27',
        explanation: '3,27 × (0,42 + 0,58) = 3,27 × 1 = 3,27.'
      },
      {
        type: 'fill', form: 'Bài 5b • Giá trị biểu thức',
        question: 'Tính giá trị của biểu thức: 63,8 − 21,6 + 1,3 × 10 = ?',
        answer: '55,2',
        explanation: '63,8 − 21,6 + 13 = 42,2 + 13 = 55,2.'
      },
      {
        type: 'fill', form: 'Bài 6 • Giải toán tổng-hiệu hình thang',
        question: 'Một thửa ruộng hình thang có tổng độ dài hai đáy là 42 m, đáy lớn hơn đáy bé 8 m, chiều cao bằng đáy bé. Tính diện tích thửa ruộng (m²).',
        answer: '357',
        unit: 'm²',
        explanation: 'Đáy bé: (42 − 8) : 2 = 17 (m). Chiều cao = đáy bé = 17 m. Diện tích: 42 × 17 : 2 = 357 (m²).'
      }
    ]
  }
];
