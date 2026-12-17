import { randInt, shuffleArray, fmtVN } from '../utils/helpers.js';

export const SCAN_FORM_GENERATORS = {
  f1: () => {
    if (Math.random() < 0.5) {
      const u = randInt(2, 19);
      const hundredths = randInt(1, 9);
      const thousandths = randInt(1, 9);
      const numWords = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
      const correct = `${u},0${hundredths}${thousandths}`;
      const opts = shuffleArray([
        correct,
        `${u},${hundredths}${thousandths}`,
        `${u},${hundredths}0${thousandths}`,
        `${u},00${hundredths}${thousandths}`
      ]);
      return {
        form: 'Dạng 1: Viết số thập phân',
        question: `Số thập phân gồm “${u} đơn vị, ${numWords[hundredths]} phần trăm, ${numWords[thousandths]} phần nghìn” viết là:`,
        options: opts,
        answer: correct,
        explanation: `Hàng phần mười không có nên viết chữ số 0: ${correct}.`
      };
    } else {
      const whole = randInt(12, 85);
      const d1 = randInt(1, 8);
      const d2 = randInt(5, 9);
      const d3 = randInt(1, 9);
      const orig = `${whole},${d1}${d2}${d3}`;
      const correct = `${whole},${d1 + 1}`;
      const opts = shuffleArray([correct, `${whole},${d1}`, `${whole},${d1}${d2}`, `${whole + 1},${d1}`]);
      return {
        form: 'Dạng 1: Làm tròn số thập phân',
        question: `Làm tròn số thập phân ${orig} đến hàng phần mười ta được số:`,
        options: opts,
        answer: correct,
        explanation: `Chữ số hàng phần trăm là ${d2} (≥ 5) nên ta làm tròn lên hàng phần mười thành ${correct}.`
      };
    }
  },
  f2: () => {
    const whole = randInt(12, 75);
    const num = randInt(1, 9);
    const correct = `${whole},0${num}`;
    const opts = shuffleArray([correct, `${whole},${num}`, `${whole},00${num}`, `${Math.floor(whole / 10)},${whole % 10}0${num}`]);
    return {
      form: 'Dạng 2: Hỗn số & Phân số thập phân',
      question: `Hỗn số ${whole} và ${num}/100 viết dưới dạng số thập phân là:`,
      options: opts,
      answer: correct,
      explanation: `${num}/100 = 0,0${num}, cộng với ${whole} đơn vị được ${correct}.`
    };
  },
  f3: () => {
    const base = randInt(5, 14);
    const a = `${base + 1},${randInt(6, 9)}${randInt(1, 8)}5`;
    const b = `${base + 1},${randInt(1, 5)}${randInt(1, 9)}4`;
    const c = `${base},9${randInt(1, 9)}2`;
    const d = `${base},8${randInt(1, 9)}1`;
    const e = `${base - 1},${randInt(2, 8)}43`;
    const correct = `${a}; ${b}; ${c}; ${d}; ${e}`;
    const opts = shuffleArray([
      correct,
      `${a}; ${c}; ${b}; ${d}; ${e}`,
      `${e}; ${d}; ${c}; ${b}; ${a}`,
      `${a}; ${b}; ${d}; ${c}; ${e}`
    ]);
    return {
      form: 'Dạng 3: Xếp thứ tự số thập phân',
      question: `Dãy số thập phân nào dưới đây được xếp theo thứ tự từ lớn đến bé?`,
      options: opts,
      answer: correct,
      explanation: `So sánh lần lượt phần nguyên rồi đến hàng phần mười, phần trăm: ${correct}.`
    };
  },
  f4: () => {
    const type = randInt(1, 4);
    if (type === 1) {
      const km2 = fmtVN(randInt(11, 45) / 10, 1);
      const ha = Math.round(parseFloat(km2.replace(',', '.')) * 100);
      return {
        form: 'Dạng 4: Đổi đơn vị diện tích',
        question: `Viết số thích hợp vào chỗ chấm: ${km2} km² = .......... ha`,
        options: shuffleArray([`${ha}`, `${ha * 10}`, `${ha / 10}`, `${ha * 100}`]),
        answer: `${ha}`,
        explanation: `1 km² = 100 ha nên ${km2} × 100 = ${ha} ha.`
      };
    } else if (type === 2) {
      const ha = fmtVN(randInt(15, 65) / 10, 1);
      const m2 = Math.round(parseFloat(ha.replace(',', '.')) * 10000);
      return {
        form: 'Dạng 4: Đổi đơn vị diện tích',
        question: `Viết số thích hợp vào chỗ chấm: ${ha} ha = .......... m²`,
        options: shuffleArray([`${m2}`, `${m2 / 10}`, `${m2 / 100}`, `${m2 * 10}`]),
        answer: `${m2}`,
        explanation: `1 ha = 10 000 m² nên ${ha} × 10 000 = ${m2} m².`
      };
    } else if (type === 3) {
      const ton = randInt(3, 9);
      const kg = randInt(12, 85);
      const correct = `${ton},0${kg}`;
      return {
        form: 'Dạng 4: Đổi đơn vị khối lượng',
        question: `${ton} tấn ${kg} kg = .......... tấn. Số thập phân thích hợp điền vào chỗ chấm là:`,
        options: shuffleArray([correct, `${ton},${kg}`, `${ton * 10},${kg}`, `${ton},00${kg}`]),
        answer: correct,
        explanation: `1 tấn = 1000 kg nên ${kg} kg = 0,0${kg} tấn. Vậy ${ton} tấn ${kg} kg = ${correct} tấn.`
      };
    } else {
      const m = randInt(2, 8);
      const cm = randInt(2, 9);
      const correct = `${m},0${cm}`;
      return {
        form: 'Dạng 4: Đổi đơn vị độ dài',
        question: `Viết số thập phân thích hợp vào chỗ chấm: ${m} m ${cm} cm = .......... m`,
        options: shuffleArray([correct, `${m},${cm}`, `${m},10${cm}`, `${m},00${cm}`]),
        answer: correct,
        explanation: `1 m = 100 cm nên ${cm} cm = 0,0${cm} m. Kết quả là ${correct} m.`
      };
    }
  },
  f5: () => {
    const mode = randInt(1, 3);
    if (mode === 1) {
      const a = randInt(2, 9);
      const b = randInt(11, 89);
      const orig = `${a},${b}`;
      const correct = `${a * 1000 + b * 10}`;
      return {
        form: 'Dạng 5: Tính nhẩm số thập phân',
        question: `Tính nhẩm kết quả của phép tính: ${orig} : 0,001 = ?`,
        options: shuffleArray([correct, orig, `${a}${b}`, `0,00${a}${b}`]),
        answer: correct,
        explanation: `Chia cho 0,001 ta dịch dấu phẩy sang phải 3 chữ số: ${orig} : 0,001 = ${correct}.`
      };
    } else if (mode === 2) {
      const whole = randInt(14, 78);
      const dec = randInt(1, 9);
      const orig = `${whole},${dec}`;
      const correct = `0,${whole}${dec}`;
      return {
        form: 'Dạng 5: Tính nhẩm số thập phân',
        question: `Tính nhẩm kết quả của phép tính: ${orig} : 100 = ?`,
        options: shuffleArray([correct, `${Math.floor(whole / 10)},${whole % 10}${dec}`, `${whole}${dec}0`, `0,0${whole}${dec}`]),
        answer: correct,
        explanation: `Chia cho 100 ta dịch dấu phẩy sang trái 2 chữ số: ${orig} : 100 = ${correct}.`
      };
    } else {
      const a = randInt(2, 9);
      const b = randInt(15, 95);
      const orig = `${a},${b}`;
      const correct = `0,${a}${b}`;
      return {
        form: 'Dạng 5: Tính nhẩm số thập phân',
        question: `Tính nhẩm kết quả của phép tính: ${orig} × 0,1 = ?`,
        options: shuffleArray([correct, `${a}${b}`, `0,0${a}${b}`, `${a * 10 + Math.floor(b / 10)},${b % 10}`]),
        answer: correct,
        explanation: `Nhân với 0,1 ta dịch dấu phẩy sang trái 1 chữ số: ${orig} × 0,1 = ${correct}.`
      };
    }
  },
  f6: () => {
    const op = randInt(1, 4);
    if (op === 1) {
      const a = randInt(120, 450) + randInt(1, 9) / 10;
      const b = randInt(110, 340) + randInt(11, 89) / 100;
      const ans = fmtVN(a + b, 2);
      return {
        form: 'Dạng 6: Cộng số thập phân',
        question: `Đặt tính rồi tính: ${fmtVN(a, 1)} + ${fmtVN(b, 2)} = ?`,
        options: shuffleArray([ans, fmtVN(a + b + 10, 2), fmtVN(a + b - 0.1, 2), fmtVN(a + b + 0.09, 2)]),
        answer: ans,
        explanation: `Đặt tính thẳng dấu phẩy rồi cộng như số tự nhiên: ${fmtVN(a, 1)} + ${fmtVN(b, 2)} = ${ans}.`
      };
    } else if (op === 2) {
      const a = randInt(520, 890) + randInt(55, 95) / 100;
      const b = randInt(210, 480) + randInt(12, 48) / 100;
      const ans = fmtVN(a - b, 2);
      return {
        form: 'Dạng 6: Trừ số thập phân',
        question: `Đặt tính rồi tính: ${fmtVN(a, 2)} - ${fmtVN(b, 2)} = ?`,
        options: shuffleArray([ans, fmtVN(a - b + 1, 2), fmtVN(a - b - 10, 2), fmtVN(a - b + 0.1, 2)]),
        answer: ans,
        explanation: `Đặt tính thẳng cột dấu phẩy và thực hiện phép trừ: ${ans}.`
      };
    } else if (op === 3) {
      const a = randInt(32, 88) / 10;
      const b = randInt(24, 68) / 10;
      const ans = fmtVN(a * b, 2);
      return {
        form: 'Dạng 6: Nhân số thập phân',
        question: `Đặt tính rồi tính: ${fmtVN(a, 1)} × ${fmtVN(b, 1)} = ?`,
        options: shuffleArray([ans, fmtVN(a * b * 10, 1), fmtVN(a * b + 1.2, 2), fmtVN(a * b - 0.6, 2)]),
        answer: ans,
        explanation: `Nhân như số tự nhiên rồi đếm có 2 chữ số ở phần thập phân của cả hai thừa số: ${ans}.`
      };
    } else {
      const q = randInt(24, 65) / 10;
      const b = randInt(12, 24);
      const a = Number((q * b).toFixed(2));
      const ans = fmtVN(q, 1);
      return {
        form: 'Dạng 6: Chia số thập phân',
        question: `Đặt tính rồi tính: ${fmtVN(a, 2)} : ${b} = ?`,
        options: shuffleArray([ans, fmtVN(q * 10, 0), fmtVN(q + 0.2, 1), fmtVN(q - 0.1, 1)]),
        answer: ans,
        explanation: `Chia phần nguyên trước, viết dấu phẩy vào thương rồi hạ tiếp phần thập phân: ${ans}.`
      };
    }
  },
  f7: () => {
    const divisor = randInt(14, 28);
    const q = randInt(12, 25) / 10;
    const remCent = randInt(5, divisor - 1);
    const dividend = Number((divisor * q + remCent / 100).toFixed(2));
    const correct = fmtVN(remCent / 100, 2);
    return {
      form: 'Dạng 7: Số dư phép chia thập phân',
      question: `Số dư của phép chia ${fmtVN(dividend, 2)} : ${divisor} nếu chỉ lấy hai chữ số ở phần thập phân của thương là:`,
      options: shuffleArray([correct, fmtVN(remCent / 10, 1), `${remCent}`, fmtVN(remCent / 1000, 3)]),
      answer: correct,
      explanation: `Gióng thẳng dấu phẩy của số bị chia ${fmtVN(dividend, 2)} xuống hàng phần trăm, số dư là ${correct}.`
    };
  },
  f8: () => {
    if (Math.random() < 0.5) {
      const a = randInt(215, 540) / 100;
      const x = randInt(310, 680) / 100;
      const sum = Number((a + x).toFixed(2));
      const ans = fmtVN(x, 2);
      return {
        form: 'Dạng 8: Tìm thành phần chưa biết',
        question: `Tìm A biết: ${fmtVN(a, 2)} + A = ${fmtVN(sum, 2)}`,
        options: shuffleArray([ans, fmtVN(sum + a, 2), fmtVN(x + 0.1, 2), fmtVN(x - 0.1, 2)]),
        answer: ans,
        explanation: `Muốn tìm số hạng chưa biết ta lấy tổng trừ đi số hạng đã biết: A = ${fmtVN(sum, 2)} - ${fmtVN(a, 2)} = ${ans}.`
      };
    } else {
      const factor = [2.5, 4.5, 5.5, 8.5, 9.5][randInt(0, 4)];
      const b = randInt(24, 56);
      const prod = Number((factor * b).toFixed(1));
      return {
        form: 'Dạng 8: Tìm thành phần chưa biết',
        question: `Tìm B biết: ${fmtVN(factor, 1)} × B = ${fmtVN(prod, 1)}`,
        options: shuffleArray([`${b}`, `${b + 2}`, `${b - 2}`, `${b * 10}`]),
        answer: `${b}`,
        explanation: `Muốn tìm thừa số chưa biết ta lấy tích chia cho thừa số đã biết: B = ${fmtVN(prod, 1)} : ${fmtVN(factor, 1)} = ${b}.`
      };
    }
  },
  f9: () => {
    const type = randInt(1, 3);
    if (type === 1) {
      const mid = randInt(25, 85) / 10;
      const ans = fmtVN(10 * mid, 1);
      return {
        form: 'Dạng 9: Tính thuận tiện nhất',
        question: `Tính bằng cách thuận tiện nhất: 2,5 × ${fmtVN(mid, 1)} × 4 = ?`,
        options: shuffleArray([ans, fmtVN(mid, 1), fmtVN(100 * mid, 0), fmtVN(10 * mid + 4, 1)]),
        answer: ans,
        explanation: `Nhóm (2,5 × 4) × ${fmtVN(mid, 1)} = 10 × ${fmtVN(mid, 1)} = ${ans}.`
      };
    } else if (type === 2) {
      const factor = randInt(32, 78) / 10;
      const p1 = randInt(25, 65) / 10;
      const p2 = Number((10 - p1).toFixed(1));
      const ans = fmtVN(factor * 10, 1);
      return {
        form: 'Dạng 9: Tính thuận tiện nhất',
        question: `Tính bằng cách thuận tiện nhất: ${fmtVN(factor, 1)} × ${fmtVN(p1, 1)} + ${fmtVN(factor, 1)} × ${fmtVN(p2, 1)} = ?`,
        options: shuffleArray([ans, fmtVN(factor, 1), fmtVN(factor * 100, 0), fmtVN(factor * 10 + 10, 1)]),
        answer: ans,
        explanation: `Đặt thừa số chung: ${fmtVN(factor, 1)} × (${fmtVN(p1, 1)} + ${fmtVN(p2, 1)}) = ${fmtVN(factor, 1)} × 10 = ${ans}.`
      };
    } else {
      const main = randInt(425, 885) / 10;
      const p1 = randInt(325, 675) / 100;
      const p2 = Number((10 - p1).toFixed(2));
      const ans = fmtVN(main + 10, 1);
      return {
        form: 'Dạng 9: Tính thuận tiện nhất',
        question: `Tính bằng cách thuận tiện nhất: ${fmtVN(main, 1)} + ${fmtVN(p1, 2)} + ${fmtVN(p2, 2)} = ?`,
        options: shuffleArray([ans, fmtVN(main + 1, 1), fmtVN(main + 100, 1), fmtVN(main + 9, 1)]),
        answer: ans,
        explanation: `Nhóm (${fmtVN(p1, 2)} + ${fmtVN(p2, 2)}) + ${fmtVN(main, 1)} = 10 + ${fmtVN(main, 1)} = ${ans}.`
      };
    }
  },
  f10: () => {
    const length = [20, 24, 25, 30, 35, 40][randInt(0, 5)];
    const num = [2, 3][randInt(0, 1)];
    const width = Number(((length * num) / 5).toFixed(1));
    const area = fmtVN(length * width, 2);
    return {
      form: 'Dạng 10: Toán có lời văn hình học',
      question: `Một mảnh vườn hình chữ nhật có chiều dài ${length} m, chiều rộng bằng ${num}/5 chiều dài. Diện tích mảnh vườn đó là:`,
      options: shuffleArray([`${area} m²`, `${fmtVN((length + width) * 2, 1)} m²`, `${fmtVN(length * width / 2, 2)} m²`, `${fmtVN(width, 1)} m²`]),
      answer: `${area} m²`,
      explanation: `Chiều rộng = ${length} × ${num}/5 = ${fmtVN(width, 1)} m. Diện tích = ${length} × ${fmtVN(width, 1)} = ${area} m².`
    };
  }
};

export function generateGrade5ScanExamQuestions(formKey = 'all', count = 10) {
  const keys = Object.keys(SCAN_FORM_GENERATORS);
  const result = [];
  if (formKey !== 'all' && SCAN_FORM_GENERATORS[formKey]) {
    for (let i = 0; i < count; i++) {
      result.push(SCAN_FORM_GENERATORS[formKey]());
    }
    return result;
  }
  const order = shuffleArray(keys);
  for (let i = 0; i < count; i++) {
    const k = order[i % order.length];
    result.push(SCAN_FORM_GENERATORS[k]());
  }
  return shuffleArray(result);
}

export function getSubjectQuestions(grade, subject, count) {
  if (grade === 5 && subject === 'Toán') {
    return generateGrade5ScanExamQuestions('all', count);
  }

  const pools = {
    5: {
      'Tiếng Việt': [
        { question: 'Trong câu: "Trí tuệ nhân tạo có vai trò quan trọng. Nó giúp con người làm việc hiệu quả.", hai câu liên kết bằng cách nào?', options: ['Dùng từ ngữ thay thế (Nó)', 'Lặp từ ngữ', 'Dùng từ ngữ nối', 'Dùng dấu gạch ngang'], answer: 'Dùng từ ngữ thay thế (Nó)', explanation: 'Đại từ "Nó" ở câu sau thay thế cho "Trí tuệ nhân tạo" ở câu trước.' },
        { question: 'Cặp kết từ nào nối các vế câu ghép chỉ quan hệ tương phản?', options: ['Mặc dù ... nhưng ...', 'Bởi vì ... nên ...', 'Nếu ... thì ...', 'Không những ... mà còn ...'], answer: 'Mặc dù ... nhưng ...', explanation: 'Cặp kết từ "Mặc dù ... nhưng ..." biểu thị quan hệ tương phản giữa hai vế câu.' },
        { question: 'Từ "chân" trong cụm từ nào mang nghĩa gốc?', options: ['Đau chân khi chạy bộ', 'Chân bàn bằng gỗ', 'Chân núi mù sương', 'Chân trời góc bể'], answer: 'Đau chân khi chạy bộ', explanation: '"Đau chân" chỉ bộ phận cơ thể người/động vật dùng để đi đứng (nghĩa gốc).' },
        { question: 'Phần cuối của một bản báo cáo công việc cần có những thông tin nào?', options: ['Người viết báo cáo, chữ kí, họ và tên', 'Quốc hiệu và tiêu ngữ', 'Danh sách các bạn tổ khác', 'Lời cảm ơn nhà trường'], answer: 'Người viết báo cáo, chữ kí, họ và tên', explanation: 'Cuối bản báo cáo ghi rõ Người viết báo cáo, chữ kí và họ tên.' },
        { question: 'Từ đồng nghĩa với từ "chiêm ngưỡng" là từ nào?', options: ['Ngắm nhìn', 'Quây quần', 'Trầm tĩnh', 'Vững chãi'], answer: 'Ngắm nhìn', explanation: '"Chiêm ngưỡng" và "ngắm nhìn" đều chỉ hành động nhìn ngắm với thái độ trân trọng.' },
        { question: 'Đoạn văn nêu ý kiến phản đối một hiện tượng cần có đủ mấy phần?', options: ['3 phần: Mở đầu, triển khai, kết thúc', '1 phần duy nhất', '2 phần: Chào hỏi và kí tên', '4 phần liệt kê số liệu'], answer: '3 phần: Mở đầu, triển khai, kết thúc', explanation: 'Đoạn văn gồm 3 phần rõ ràng: Mở đầu (nêu ý kiến), Triển khai (lí do, dẫn chứng) và Kết thúc.' }
      ],
      'Tiếng Anh': [
        { question: 'Choose the correct answer: What school activity does he like? — He likes _______.', options: ['solving maths problems', 'solve maths problems', 'solves maths problems', 'solved maths problems'], answer: 'solving maths problems', explanation: 'Sau động từ "likes" ta dùng động từ thêm đuôi -ing (solving).' },
        { question: 'What does "doing projects" mean in Vietnamese?', options: ['Làm các dự án học tập', 'Chơi đá bóng', 'Đọc truyện tranh', 'Hát đồng ca'], answer: 'Làm các dự án học tập', explanation: '"Doing projects" nghĩa là làm các dự án học tập theo nhóm hoặc cá nhân.' },
        { question: 'Complete the sentence: Why does Mai like reading books? — _______ she thinks it is interesting.', options: ['Because', 'Where', 'When', 'How many'], answer: 'Because', explanation: 'Câu hỏi bắt đầu bằng "Why" (Tại sao) được trả lời bằng "Because" (Bởi vì).' },
        { question: 'Which word has a different stress or category? (School activities)', options: ['classroom', 'reading', 'singing', 'dancing'], answer: 'classroom', explanation: '"Classroom" là danh từ chỉ địa điểm (phòng học), các từ còn lại là hoạt động.' },
        { question: 'How do you say "Hoạt động ở trường yêu thích của chúng tôi" in English?', options: ['Our favourite school activities', 'My favourite food and drink', 'Our summer holiday', 'My daily routines'], answer: 'Our favourite school activities', explanation: 'Đây chính là tên chủ đề Unit 7 sách Tiếng Anh 5 Global Success.' }
      ],
      'Tin học': [
        { question: 'Phát biểu nào sau đây SAI về bản quyền nội dung thông tin?', options: ['Nội dung thông tin bắt buộc phải gồm đầy đủ cả văn bản, hình ảnh và âm thanh', 'Tác giả có quyền cho phép người khác sử dụng thông tin của mình', 'Tác giả có quyền không cho phép người khác sử dụng thông tin của mình', 'Chỉ được sử dụng nội dung thông tin có bản quyền khi được phép'], answer: 'Nội dung thông tin bắt buộc phải gồm đầy đủ cả văn bản, hình ảnh và âm thanh', explanation: 'Nội dung thông tin có thể chỉ là một bài thơ, một bức ảnh hoặc một bản nhạc.' },
        { question: 'Trong Scratch, lệnh nào giúp nhân vật lặp lại một khối lệnh cho đến khi điều kiện được thỏa mãn?', options: ['lặp lại cho đến khi <điều kiện>', 'liên tục', 'lặp lại 10', 'đợi 1 giây'], answer: 'lặp lại cho đến khi <điều kiện>', explanation: 'Khối lệnh "lặp lại cho đến khi" thực hiện lặp có điều kiện dừng.' },
        { question: 'Hai biến a = 3, b = 4 lưu độ dài hai cạnh hình chữ nhật. Lệnh [nói kết hợp "Diện tích là " (a * b)] đưa ra thông báo nào?', options: ['Diện tích là 12', 'Diện tích là 7', 'Diện tích là 3', 'Diện tích là 4'], answer: 'Diện tích là 12', explanation: 'Phép nhân a * b = 3 * 4 = 12 nên màn hình hiển thị "Diện tích là 12".' },
        { question: 'Trong phần mềm File Explorer, sau khi nhập từ khóa vào ô tìm kiếm và nhấn Enter, máy tính sẽ tìm ở đâu?', options: ['Trong thư mục đang mở hiện tại và các thư mục con của nó', 'Chỉ tìm trong thùng rác', 'Chỉ tìm ngoài màn hình nền Desktop', 'Tìm trên mạng Internet'], answer: 'Trong thư mục đang mở hiện tại và các thư mục con của nó', explanation: 'Ô tìm kiếm của File Explorer tìm trong phạm vi thư mục đang được chọn.' },
        { question: 'Cấu trúc rẽ nhánh dạng thiếu trong Scratch được diễn đạt theo mẫu nào?', options: ['nếu <điều kiện> thì <công việc>', 'nếu <điều kiện> thì <công việc 1> nếu không thì <công việc 2>', 'lặp lại 15 lần <công việc>', 'đợi 2 giây rồi dừng lại'], answer: 'nếu <điều kiện> thì <công việc>', explanation: 'Dạng thiếu chỉ có một nhánh "nếu <điều kiện> thì <công việc>".' }
      ]
    },
    1: {
      'Toán': [],
      'Tiếng Việt': [
        { question: 'Từ nào viết đúng quy tắc chính tả?', options: ['ghế gỗ', 'gế gỗ', 'kế gỗ', 'cế gỗ'], answer: 'ghế gỗ', explanation: 'Trước nguyên âm ê ta phải viết gh (ghế gỗ).' },
        { question: 'Chữ "k" chỉ đứng trước những chữ cái nào sau đây?', options: ['e, ê, i', 'a, o, u', 'ă, â, ô', 'ơ, ư, a'], answer: 'e, ê, i', explanation: 'Quy tắc chính tả Tiếng Việt: k, gh, ngh đứng trước e, ê, i.' },
        { question: 'Từ nào viết đúng chính tả dưới đây?', options: ['con nghé', 'con ngé', 'con gné', 'con nhé'], answer: 'con nghé', explanation: 'Đứng trước chữ e ta dùng ngh (con nghé).' },
        { question: 'Tiếng "cái kéo" có mấy tiếng?', options: ['2 tiếng', '1 tiếng', '3 tiếng', '4 tiếng'], answer: '2 tiếng', explanation: 'Gồm tiếng "cái" và tiếng "kéo" (2 tiếng).' }
      ],
      'Tiếng Anh': [
        { question: 'Quả táo chín có màu đỏ. Màu đỏ trong Tiếng Anh là gì?', options: ['Red', 'Blue', 'Yellow', 'Green'], answer: 'Red', explanation: 'Red nghĩa là màu đỏ.' },
        { question: 'Số 5 trong Tiếng Anh đọc là gì?', options: ['Five', 'Two', 'Three', 'Four'], answer: 'Five', explanation: 'One (1), Two (2), Three (3), Four (4), Five (5).' },
        { question: 'Màu vàng trong Tiếng Anh là từ nào?', options: ['Yellow', 'Green', 'Red', 'Blue'], answer: 'Yellow', explanation: 'Yellow nghĩa là màu vàng.' },
        { question: 'Khi gặp cô giáo buổi sáng, con chào như thế nào?', options: ['Good morning!', 'Good night!', 'Goodbye!', 'Thank you!'], answer: 'Good morning!', explanation: 'Good morning nghĩa là Chào buổi sáng.' }
      ],
      'Tin học': [
        { question: 'Bộ phận nào của máy tính giống như màn hình ti vi dùng để hiển thị hình ảnh?', options: ['Màn hình máy tính', 'Chuột máy tính', 'Bàn phím', 'Loa'], answer: 'Màn hình máy tính', explanation: 'Màn hình hiển thị chữ và hình ảnh cho người dùng xem.' },
        { question: 'Khi ngồi học với máy tính, tư thế nào là đúng nhất?', options: ['Ngồi thẳng lưng, mắt cách màn hình khoảng 50–80 cm', 'Cúi sát mặt vào màn hình', 'Nằm dài trên bàn học', 'Vừa ăn uống vừa gõ bàn phím'], answer: 'Ngồi thẳng lưng, mắt cách màn hình khoảng 50–80 cm', explanation: 'Ngồi thẳng lưng giúp bảo vệ mắt và cột sống của bé.' },
        { question: 'Bộ phận nào có nhiều phím chữ và phím số để gõ văn bản?', options: ['Bàn phím', 'Chuột máy tính', 'Màn hình', 'Tai nghe'], answer: 'Bàn phím', explanation: 'Bàn phím gồm các phím chữ cái và chữ số.' },
        { question: 'Sau khi sử dụng xong máy tính, chúng ta cần làm gì?', options: ['Tắt máy tính đúng cách và sắp xếp ghế gọn gàng', 'Rút phích cắm điện đột ngột', 'Để máy chạy suốt đêm', 'Đập mạnh vào bàn phím'], answer: 'Tắt máy tính đúng cách và sắp xếp ghế gọn gàng', explanation: 'Tắt máy đúng cách giúp bảo vệ máy tính bền lâu.' }
      ]
    }
  };

  if (grade === 1 && subject === 'Toán') {
    const dyn = [];
    for (let i = 0; i < count; i++) {
      if (i % 2 === 0) {
        const a = randInt(1, 6);
        const b = randInt(1, 10 - a);
        const ans = `${a + b}`;
        dyn.push({
          question: `Tính nhẩm: ${a} + ${b} = ?`,
          options: shuffleArray([ans, `${a + b + 1}`, `${Math.max(0, a + b - 1)}`, `${a + b + 2}`]),
          answer: ans,
          explanation: `${a} cộng ${b} bằng ${ans}.`
        });
      } else {
        const a = randInt(5, 10);
        const b = randInt(1, a - 1);
        const ans = `${a - b}`;
        dyn.push({
          question: `Tính nhẩm: ${a} - ${b} = ?`,
          options: shuffleArray([ans, `${a - b + 1}`, `${Math.max(0, a - b - 1)}`, `${a}`]),
          answer: ans,
          explanation: `${a} trừ ${b} bằng ${ans}.`
        });
      }
    }
    return dyn;
  }

  const rawList = (pools[grade] && pools[grade][subject]) || pools[5]['Tiếng Việt'];
  return shuffleArray(rawList).slice(0, count).map(q => ({
    ...q,
    options: shuffleArray(q.options)
  }));
}
