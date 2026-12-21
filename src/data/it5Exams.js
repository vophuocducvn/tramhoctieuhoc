// Bộ đề Ôn Tập Học Kì 1 - Môn Tin Học Lớp 5 (2026 - 2027)
// Nguồn: ÔN_TẬP_HỌC_KÌ_1.pdf (30 câu hỏi: trắc nghiệm, điền từ, đúng/sai, nối cột)
import it9_1 from '../assets/exams/it5/p2_x32.png';
import it9_2 from '../assets/exams/it5/p2_x33.png';
import it9_3 from '../assets/exams/it5/p2_x34.png';
import it9_4 from '../assets/exams/it5/p2_x35.png';
import it10_cake from '../assets/exams/it5/p2_x44.png';
import it14_a from '../assets/exams/it5/p3_x47.png';
import it14_b from '../assets/exams/it5/p3_x48.png';
import it14_c from '../assets/exams/it5/p3_x49.png';
import it14_d from '../assets/exams/it5/p3_x50.png';
import it16_a from '../assets/exams/it5/p3_x51.png';
import it16_b from '../assets/exams/it5/p3_x52.png';
import it16_c from '../assets/exams/it5/p3_x53.png';
import it16_d from '../assets/exams/it5/p3_x54.png';
import it20_1 from '../assets/exams/it5/p4_x58.png';
import it20_2 from '../assets/exams/it5/p4_x59.png';
import it20_3 from '../assets/exams/it5/p4_x60.png';
import it20_4 from '../assets/exams/it5/p4_x61.png';

export const IT5_EXAMS = [
  {
    id: 'it5_de1',
    title: 'Đề Ôn Tin Học 5 — Phần 1 (Câu 1 – 15)',
    subject: 'Tin học',
    grade: 5,
    minutes: 20,
    description: 'Scratch, tìm kiếm thông tin trên website, cây thư mục, bản quyền số, nút lệnh Word & Paint.',
    questions: [
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 1 • Scratch',
        question: 'Phần mềm nào sau đây giúp em tạo ra sản phẩm số là chương trình trò chơi?',
        options: ['Scratch.', 'Google Translate.', 'Kids Games Learning Science.', 'Microsoft Word.'],
        answer: 'Scratch.',
        explanation: 'Scratch là phần mềm lập trình kéo thả khối lệnh giúp tạo trò chơi, hoạt hình.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 2 • Website',
        question: 'Trên một website, biểu tượng hình kính lúp 🔍 thường dùng để làm gì?',
        options: ['Mở công cụ tìm kiếm thông tin trong website.', 'Quay trở về trang chủ.', 'Xem danh sách các chủ đề.', 'Đóng trang web đang mở.'],
        answer: 'Mở công cụ tìm kiếm thông tin trong website.',
        explanation: 'Biểu tượng kính lúp 🔍 dùng để tìm kiếm thông tin.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 3 • Chia sẻ tệp',
        question: 'Để chia sẻ một tệp cho bạn, cách nào phù hợp?',
        options: ['Gửi tệp qua thư điện tử', 'Đọc tên tệp thật to', 'Tắt màn hình', 'Xóa tệp'],
        answer: 'Gửi tệp qua thư điện tử',
        explanation: 'Thư điện tử (Email) là phương tiện phù hợp để gửi và chia sẻ tệp.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 4 • Vai trò thông tin',
        question: 'Phát biểu nào sau đây SAI khi nói về vai trò của thông tin trong giải quyết vấn đề?',
        options: ['Thông tin không có vai trò gì trong giải quyết vấn đề.', 'Để giải quyết vấn đề em cần đưa ra quyết định.', 'Để có được quyết định phù hợp em cần có thông tin.', 'Có đầy đủ thông tin sẽ giúp em giải quyết vấn đề tốt hơn.'],
        answer: 'Thông tin không có vai trò gì trong giải quyết vấn đề.',
        explanation: 'Thông tin đóng vai trò rất quan trọng giúp đưa ra quyết định đúng đắn.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 5 • Cây thư mục',
        question: 'Để tạo một cấu trúc cây thư mục hợp lí trong máy tính, em cần phân loại các tệp theo những tiêu chí nào?',
        options: ['Phân loại theo thời gian, nội dung, loại tệp hoặc người sở hữu.', 'Chỉ phân loại theo kích thước tệp lớn hay nhỏ.', 'Lưu tất cả các tệp vào cùng một thư mục ngoài màn hình nền.', 'Đặt tên các thư mục bằng những ký hiệu ngẫu nhiên cho ngắn gọn.'],
        answer: 'Phân loại theo thời gian, nội dung, loại tệp hoặc người sở hữu.',
        explanation: 'Phân loại khoa học theo thời gian, nội dung, loại tệp hoặc người sở hữu giúp tìm kiếm dễ dàng.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 6 • Tìm kiếm thông tin',
        question: 'Gia đình bạn An ở Cần Thơ chuẩn bị đi du lịch tại Sa Pa vào dịp Tết Dương lịch. Thông tin nào quan trọng nhất bạn An cần tìm kiếm trước chuyến đi để chuẩn bị trang phục phù hợp?',
        options: ['Dự báo thời tiết ở Sa Pa trong những ngày gia đình đi du lịch.', 'Giá vé các khu vui chơi giải trí ở Nha Trang.', 'Danh sách các món ăn đặc sản ở vùng biển miền Trung.', 'Lịch sử hình thành của các thành phố lớn ở nước Úc.'],
        answer: 'Dự báo thời tiết ở Sa Pa trong những ngày gia đình đi du lịch.',
        explanation: 'Biết dự báo thời tiết ở Sa Pa giúp chuẩn bị quần áo ấm phù hợp.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'fill', form: 'Câu 7 • Bản quyền số',
        question: 'Điền 2 từ/cụm từ thích hợp trong ngoặc đơn (cho phép, nguồn tin, giữ bí mật, cá nhân) cách nhau bởi dấu phẩy:\n“Khi sử dụng nội dung thông tin của người khác, cần được tác giả .......... và ghi rõ .......... để thể hiện sự tôn trọng bản quyền.”',
        answer: ['cho phép, nguồn tin', 'cho phép,nguồn tin'],
        placeholder: 'VD: cho phép, nguồn tin',
        explanation: 'Cần được tác giả cho phép và ghi rõ nguồn tin.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'tf', form: 'Câu 8 • Đạo đức & Văn hóa số',
        question: 'Chọn Đúng (Đ) hoặc Sai (S) cho mỗi tình huống sau:',
        items: [
          { label: 'a) Thấy bạn An để quên cuốn nhật ký trên bàn, Bình mở ra đọc lén rồi kể cho các bạn khác nghe.', answer: 'S' },
          { label: 'b) Trước khi sao chép tệp bài trình chiếu của bạn Minh để tham khảo, Khoa đã hỏi xin phép bạn Minh.', answer: 'Đ' }
        ],
        explanation: 'a) Sai vì đọc lén nhật ký là xâm phạm quyền riêng tư. b) Đúng vì biết tôn trọng bản quyền.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 9 • Nút lệnh Word',
        question: 'Nối mỗi nút lệnh định dạng kí tự trong Microsoft Word ở cột A với chức năng ở cột B:',
        images: [
          { label: '1. Nút 1', src: it9_1 },
          { label: '2. Nút 2', src: it9_2 },
          { label: '3. Nút 3', src: it9_3 },
          { label: '4. Nút 4', src: it9_4 }
        ],
        left: [
          { id: '1', text: 'Nút lệnh 1 (B)' },
          { id: '2', text: 'Nút lệnh 2 (I)' },
          { id: '3', text: 'Nút lệnh 3 (U)' },
          { id: '4', text: 'Nút lệnh 4 (A)' }
        ],
        right: [
          { id: 'a', text: 'Chọn màu chữ' },
          { id: 'b', text: 'Tạo kiểu chữ đậm' },
          { id: 'c', text: 'Tạo kiểu chữ gạch chân' },
          { id: 'd', text: 'Tạo kiểu chữ nghiêng' }
        ],
        answerMap: { '1': 'b', '2': 'd', '3': 'c', '4': 'a' },
        explanation: 'B = Bold (đậm), I = Italic (nghiêng), U = Underline (gạch chân), A = Font Color (màu chữ).'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 10 • Paint (Shapes)',
        image: it10_cake,
        question: 'Trong phần mềm đồ họa Paint, để vẽ một chiếc bánh sinh nhật có dạng hình chữ nhật và một quả bóng bay hình tròn/bầu dục, em sử dụng cặp công cụ vẽ hình (Shapes) nào dưới đây?',
        options: ['Hình bầu dục (Oval) và Hình chữ nhật (Rectangle)', 'Hình ngũ giác và Đường thẳng', 'Đường cong và Bút chì', 'Tẩy và Công cụ viết chữ A'],
        answer: 'Hình bầu dục (Oval) và Hình chữ nhật (Rectangle)',
        explanation: 'Dùng công cụ Oval (hình tròn/bầu dục) và Rectangle (hình chữ nhật).'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 11 • Microsoft Word',
        question: 'Em có thể làm gì với phần mềm Microsoft Word?',
        options: ['Viết truyện.', 'Luyện gõ bàn phím nhanh và đúng cách.', 'Tương tác, thảo luận với các bạn.', 'Viết chương trình trò chơi.'],
        answer: 'Viết truyện.',
        explanation: 'Microsoft Word là phần mềm soạn thảo văn bản, dùng để viết truyện, bài văn, báo cáo.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 12 • Thư điện tử',
        question: 'Phần mềm thư điện tử giúp em làm gì?',
        options: ['Trao đổi thông tin.', 'Trò chuyện với bạn bè.', 'Tạo ra sản phẩm số.', 'Giải trí.'],
        answer: 'Trao đổi thông tin.',
        explanation: 'Thư điện tử giúp gửi, nhận và trao đổi thông tin nhanh chóng.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 13 • Thiết bị lưu trữ',
        question: 'Em có thể chia sẻ thông tin mình lưu trên máy tính bằng thiết bị lưu trữ di động nào sau đây?',
        options: ['USB.', 'Máy ghi âm.', 'Mạng xã hội.', 'Loa.'],
        answer: 'USB.',
        explanation: 'USB là thiết bị lưu trữ di động phổ biến.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 14 • Giao diện Website',
        question: 'Trên website, nút về trang chủ thường có hình gì?',
        options: ['Hình ngôi nhà', 'Hình tờ báo', 'Hình ghim bản đồ', 'Hình quả địa cầu'],
        optionImages: [it14_a, it14_b, it14_c, it14_d],
        answer: 'Hình ngôi nhà',
        explanation: 'Biểu tượng ngôi nhà (Home) dùng để quay về trang chủ.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 15 • Tìm kiếm thông tin',
        question: 'Website nào sau đây giúp em tìm hiểu về điểm du lịch Suối Tiên?',
        options: ['Website của Sở Du lịch TP Hồ Chí Minh.', 'Website của Sở Du lịch Hà Nội.', 'Website của Sở Du lịch Đà Nẵng.', 'Website của Sở Du lịch Nghệ An.'],
        answer: 'Website của Sở Du lịch TP Hồ Chí Minh.',
        explanation: 'Khu du lịch Suối Tiên nằm ở Thành phố Hồ Chí Minh.'
      }
    ]
  },
  {
    id: 'it5_de2',
    title: 'Đề Ôn Tin Học 5 — Phần 2 (Câu 16 – 30)',
    subject: 'Tin học',
    grade: 5,
    minutes: 20,
    description: 'Định dạng đoạn văn Word, bản quyền ảnh, hợp tác tìm thông tin, tổ chức thư mục Lớp 5.',
    questions: [
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 16 • Word',
        question: 'Lệnh nào sau đây giúp em định dạng màu chữ trong Word?',
        options: ['Font Color', 'Highlight', 'Text Effects', 'Clear Formatting'],
        optionImages: [it16_a, it16_b, it16_c, it16_d],
        answer: 'Font Color',
        explanation: 'Nút chữ A có gạch màu bên dưới (Font Color) dùng để đổi màu chữ.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'fill', form: 'Câu 17 • Bản quyền thông tin',
        question: 'Điền 3 từ thích hợp trong ngoặc đơn (quyền, cho phép, nguồn tin, sử dụng) cách nhau bởi dấu phẩy:\n“Bản quyền nội dung thông tin là .......... của tác giả .......... hoặc không cho phép người khác .......... nội dung thông tin.”',
        answer: ['quyền, cho phép, sử dụng', 'quyền,cho phép,sử dụng'],
        placeholder: 'VD: quyền, cho phép, sử dụng',
        explanation: 'Bản quyền là quyền của tác giả cho phép hoặc không cho phép người khác sử dụng nội dung thông tin.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 18 • Phân loại tệp',
        question: 'Tệp "Ke hoach hoc tap.docx" cần được sắp xếp vào thư mục nào?',
        options: ['Thư mục văn bản.', 'Thư mục ảnh.', 'Thư mục video.', 'Thư mục trình chiếu.'],
        answer: 'Thư mục văn bản.',
        explanation: 'Đuôi .docx là tệp văn bản Microsoft Word nên xếp vào Thư mục văn bản.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 19 • Bố trí hình ảnh',
        question: 'Em thực hiện thao tác thay đổi cách bố trí hình ảnh trong văn bản tại bảng chọn nào?',
        options: ['Layout Options.', 'Picture Format.', 'Positions.', 'Picture Styles.'],
        answer: 'Layout Options.',
        explanation: 'Nút Layout Options xuất hiện cạnh ảnh giúp thay đổi cách bố trí ảnh so với văn bản.'
      },
      {
        part: 'PHẦN II. TỰ LUẬN & ĐÚNG/SAI / NỐI CỘT', type: 'match', form: 'Câu 20 • Căn lề trong Word',
        question: 'Nối mỗi nút lệnh căn lề đoạn văn bản ở cột A với chức năng tương ứng ở cột B:',
        images: [
          { label: '1. Nút 1', src: it20_1 },
          { label: '2. Nút 2', src: it20_2 },
          { label: '3. Nút 3', src: it20_3 },
          { label: '4. Nút 4', src: it20_4 }
        ],
        left: [
          { id: '1', text: 'Nút lệnh 1 (Align Left)' },
          { id: '2', text: 'Nút lệnh 2 (Align Right)' },
          { id: '3', text: 'Nút lệnh 3 (Center)' },
          { id: '4', text: 'Nút lệnh 4 (Justify)' }
        ],
        right: [
          { id: 'a', text: 'Canh lề trái' },
          { id: 'b', text: 'Canh lề phải' },
          { id: 'c', text: 'Canh giữa' },
          { id: 'd', text: 'Canh đều' }
        ],
        answerMap: { '1': 'a', '2': 'b', '3': 'c', '4': 'd' },
        explanation: '1-a (Canh lề trái), 2-b (Canh lề phải), 3-c (Canh giữa), 4-d (Canh đều).'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 21 • Hợp tác nhóm',
        question: 'Khi cả nhóm cùng tìm thông tin để giải quyết một vấn đề, việc làm nào thể hiện sự hợp tác tốt?',
        options: ['Lắng nghe ý kiến các bạn rồi cùng chọn thông tin', 'Chỉ làm theo ý mình, không nghe bạn', 'Để các bạn khác làm hết phần việc', 'Chê bai thông tin bạn khác tìm được'],
        answer: 'Lắng nghe ý kiến các bạn rồi cùng chọn thông tin',
        explanation: 'Lắng nghe và cùng thảo luận lựa chọn là tinh thần hợp tác tốt.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 22 • Giải quyết vấn đề',
        question: 'Lớp em muốn trồng một chậu cây ở góc lớp ít ánh nắng. Thông tin nào cần tìm nhất để giải quyết vấn đề này?',
        options: ['Những loại cây sống tốt ở nơi ít ánh sáng', 'Những loại cây ăn quả cho nhiều quả', 'Giá bán của các loại hoa ngày Tết', 'Những loài cây cao nhất thế giới'],
        answer: 'Những loại cây sống tốt ở nơi ít ánh sáng',
        explanation: 'Cần tìm loại cây ưa bóng râm, sống tốt nơi ít ánh sáng.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 23 • Tổ chức thư mục',
        question: 'Bạn Nam muốn sắp xếp tài liệu học tập. Cách tổ chức thư mục nào sau đây hợp lí nhất?',
        options: ['Thư mục Lớp 5 chứa các thư mục con theo từng môn', 'Để tất cả các tệp ở ngoài màn hình nền máy tính', 'Mỗi tệp tạo riêng một thư mục ngoài màn hình nền', 'Đặt tên các thư mục là Mới 1, Mới 2, Mới 3'],
        answer: 'Thư mục Lớp 5 chứa các thư mục con theo từng môn',
        explanation: 'Tổ chức theo cây thư mục Lớp 5 -> từng môn học rất khoa học, dễ tìm.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 24 • Phân loại thư mục',
        question: 'Bạn Tú tạo hai thư mục Hoc-ki-1 và Hoc-ki-2. Trong mỗi thư mục, Tú lại tạo ba thư mục Toan, Tieng-Viet, Tin-hoc. Tú đã phân loại tệp như thế nào?',
        options: ['Theo thời gian trước, rồi theo nội dung (môn học)', 'Theo loại tệp trước, rồi theo người sở hữu', 'Theo người sở hữu trước, rồi theo thời gian', 'Theo nội dung (môn học) trước, rồi theo thời gian'],
        answer: 'Theo thời gian trước, rồi theo nội dung (môn học)',
        explanation: 'Hoc-ki-1, Hoc-ki-2 là theo thời gian; Toan, Tieng-Viet, Tin-hoc là theo nội dung môn học.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 25 • Tôn trọng bản quyền',
        question: 'Em muốn dùng một bức ảnh đẹp của người khác trên mạng cho bài trình chiếu. Em nên làm gì?',
        options: ['Xin phép tác giả hoặc ghi rõ nguồn ảnh', 'Lấy ảnh và ghi tên mình là tác giả', 'Lấy ảnh mà không cần ghi gì cả', 'Cắt bỏ tên tác giả trên ảnh rồi dùng'],
        answer: 'Xin phép tác giả hoặc ghi rõ nguồn ảnh',
        explanation: 'Luôn xin phép tác giả hoặc ghi rõ nguồn khi sử dụng ảnh của người khác.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 26 • Phần mềm đồ họa',
        question: 'Em muốn vẽ một tấm thiệp chúc mừng sinh nhật bạn. Em nên dùng phần mềm nào?',
        options: ['Phần mềm đồ hoạ', 'Phần mềm soạn thảo văn bản', 'Trình duyệt web', 'Phần mềm luyện gõ phím'],
        answer: 'Phần mềm đồ hoạ',
        explanation: 'Phần mềm đồ họa (như Paint) dùng để vẽ tranh, vẽ thiệp.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 27 • Tìm kiếm Internet',
        question: 'Khi tìm kiếm thông tin trên Internet, việc làm nào đúng?',
        options: ['Dùng từ khoá ngắn gọn, đúng nội dung cần tìm và đối chiếu với nhiều nguồn tin cậy', 'Tin ngay kết quả đầu tiên mà không cần kiểm tra', 'Gõ thật dài, càng nhiều từ càng tốt', 'Chỉ xem hình ảnh, không đọc nội dung'],
        answer: 'Dùng từ khoá ngắn gọn, đúng nội dung cần tìm và đối chiếu với nhiều nguồn tin cậy',
        explanation: 'Từ khóa ngắn gọn chính xác và kiểm chứng từ nhiều nguồn uy tín giúp tìm thông tin chuẩn xác.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 28 • Cây thư mục',
        question: 'Trong cây thư mục, phát biểu nào sau đây đúng?',
        options: ['Một thư mục có thể chứa các thư mục con và các tệp', 'Một thư mục không thể chứa thư mục khác', 'Trong một thư mục, có thể có hai tệp trùng tên hoàn toàn', 'Tệp có thể chứa thư mục'],
        answer: 'Một thư mục có thể chứa các thư mục con và các tệp',
        explanation: 'Thư mục có thể chứa nhiều thư mục con và nhiều tệp khác nhau.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 29 • Bản quyền ảnh',
        question: 'Em muốn dùng một bức ảnh của người khác trên Internet để đưa vào bài trình bày. Em nên làm gì?',
        options: ['Chỉ dùng khi được phép và ghi rõ nguồn, tên tác giả', 'Tải về và ghi là ảnh do mình chụp', 'Dùng tuỳ ý vì ảnh đã có trên mạng', 'Sửa ảnh một chút rồi dùng mà không cần ghi nguồn'],
        answer: 'Chỉ dùng khi được phép và ghi rõ nguồn, tên tác giả',
        explanation: 'Tôn trọng bản quyền: chỉ dùng khi được phép và ghi rõ nguồn, tên tác giả.'
      },
      {
        part: 'PHẦN I. TRẮC NGHIỆM', type: 'mcq', form: 'Câu 30 • Nút lệnh Word',
        question: 'Trong phần mềm soạn thảo văn bản, muốn làm cho chữ in đậm, em chọn đoạn chữ rồi nhấn nút nào?',
        options: ['B', 'I', 'U', 'A (màu chữ)'],
        answer: 'B',
        explanation: 'Nút B (Bold) dùng để in đậm chữ.'
      }
    ]
  }
];
