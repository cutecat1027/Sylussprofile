// iconImage: đường dẫn ảnh symbol; icon: ký tự dự phòng.
// Thêm nhóm hoặc mục bằng cách sao chép object tương ứng.
const GROUPS = [
  {
    "name": "Danh tính",
    "en": "IDENTITY",
    "icon": "◎",
    "iconImage": "assets/icons/icon-1.png",
    "iconScale": 1,
    "items": [
      {
        "name": "BASIC INFOR",
        "notes": [
          "Tuổi: 28",
          "Ngày sinh: 18.04",
          "Cung Hoàng đạo: Bạch Dương",
          "Chiều cao: 1m90",
          "Mã ẩn: 109-72-95",
          "Evol: Thao túng năng lượng",
        ],
        "kind": "basic",
        "image": "assets/profile.png",
        "video": "",
        "imageScale": 1.5,
        "imagePosition": [
          10,
          0
        ]
      }
    ],
  },
  {
    "name": "Về Anh Ấy",
    "en": "SUBJECT PROFILE",
    "icon": "◇",
    "iconImage": "assets/icons/icon-2.png",
    "iconScale": 1,
    "items": [
      {
        "name": "TỔNG QUAN",
        "notes": [
          "Thủ lĩnh Onychinus, người được đồn thổi là kẻ thống trị thật sự của khu N109, mặc dù rất ít người từng thật sự nhìn thấy anh ta.",
          "Bất cứ ai ở khu N109 cũng đều muốn đạt được một giao dịch với anh ấy, những chỉ có số ít thực sự từng có được cơ hội đó.",
          "Vết thương của anh ta lành lại chỉ trong chớp mắt, còn cái chết dường như cũng né tránh anh.",
          "Anh ta lái một chiếc mô tô phân khối lớn màu đen, chưa từng phóng nhanh vượt ẩu. (Mặc dù, nói thật thì, ở khu N109 cũng không có giới hạn tốc độ cao...)",
          "Giọng hát của anh ta rất tuyệt vời. (Đó là họ nói vậy!)",
          "Anh ta có nói ẩn náu ở khắp mọi nơi.",
          "Cuộc sống của một nhân vật lớn hóa ra giản dị đến vậy..."
        ],
        "kind": "list",
        "image": "assets/basicinfor.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          70,
          0
        ]
      },
      {
        "name": "Trích từ Spacepedia",
        "notes": [
          "Kẻ đứng đầu Onychinus được đồn rằng đã xây dựng cả đế chế của mình trên những thương vụ vũ khí Evol phi pháp cùng các giao dịch Protocore trong bóng tối. Hắn là nhân vật có sức ảnh hưởng lớn nhất và nắm giữ quyền lực tuyệt đối tại N109 Zone, một cái tên chỉ cần nhắc đến cũng đủ khiến vô số kẻ phải dè chừng.",
          "Thế nhưng, đã một khoảng thời gian dài không ai còn nắm được tung tích của hắn nữa."
        ],
        "kind": "prose",
        "image": "assets/basicinfor.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          70,
          0
        ]
      },
      {
        "name": "Đặc điểm nhận dạng",
        "notes": [
          "Sylus sở hữu vẻ ngoài khiến người khác khó lòng rời mắt ngay từ lần đầu gặp gỡ. Ở tuổi 28, anh cao khoảng 190 cm với thân hình săn chắc, mạnh mẽ nhưng vẫn giữ được nét thanh lịch đầy áp lực. Chỉ cần có sự hiện diện của anh cũng đủ khiến cả không gian trở nên nặng nề.",
          "Mái tóc bạc hơi rối càng làm nổi bật những đường nét sắc sảo trên gương mặt anh. Thế nhưng, thứ thu hút ánh nhìn nhất vẫn là đôi mắt đỏ rực ấy, lạnh lùng, nguy hiểm và có thể nhìn thấu mọi suy nghĩ của đối phương. Mỗi khi sử dụng Evol, mắt phải của Sylus sẽ phát ra ánh sáng đỏ nhàn nhạt, khiến khí chất vốn đã đáng sợ của anh càng trở nên áp đảo hơn.",
          "Hình ảnh của Sylus thường gắn liền với một chiếc áo blazer đen, điểm thêm họa tiết lông vũ thêu tay chìm, khoác hờ trên vai, kết hợp cùng áo sơ mi tối màu được điểm xuyết bởi những vệt đỏ trải dài như lông quạ. Phong cách thường nhật mang lại cảm giác vừa tinh tế, sang trọng, vừa phảng phất hơi thở nguy hiểm rất riêng của người đứng đầu bí ẩn của Onychinus.",
          "Anh luôn cài một chiếc ghim đỏ mang hình quạ đen, giống hệt chiếc ghim mà anh từng trao cho \"em\". Một chi tiết nhỏ mang dấu ấn âm thầm khẳng định sự liên kết không thể gọi tên giữa hai người."
        ],
        "kind": "prose",
        "image": "assets/basicinfor.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          70,
          0
        ]
      },
      {
        "name": "Tính cách",
        "notes": [
          "Sylus là kiểu người luôn mang trong mình sự tự tin tuyệt đối cùng thái độ thẳng thắn đến mức gần như áp đảo. Anh hiếm khi xem bất kỳ ai là mối đe doạ thật sự, bởi trong hầu hết mọi tình huống, Sylus luôn là người nắm quyền kiểm soát và cũng là kẻ mạnh nhất trong căn phòng.",
          "Ngay cả khi đối mặt với hiểm nguy, anh vẫn giữ được vẻ bình tĩnh và điềm nhiên đáng sợ. Sylus cực kỳ ghét cảm giác nhàm chán, thậm chí có thể xem là một kẻ nghiện cảm giác mạnh. Anh yêu thích mô-tô tốc độ cao, nhảy khỏi máy bay hay không hề ngần ngại sử dụng thuốc nổ để giải quyết vấn đề. Dẫu tàn nhẫn với kẻ thù, Sylus chưa bao giờ lạm dụng sức mạnh lên những kẻ yếu thế hơn mình. Anh hiểu rất rõ sự chênh lệch quyền lực và luôn có nguyên tắc riêng khi hành động.",
          "Ấn dưới vẻ ngoài ngạo nghễ ấy là một bộ óc cực kỳ sắc bén và đầy tính toán. Sylus luôn suy nghĩ trước người khác nhiều bước, lường trước gần như mọi khả năng có thể xảy ra trong từng tình huống. Sự thông minh của anh không chỉ dừng lại ở chiến lược hay thao túng cục diện, mà còn mở rộng sang lĩnh vực cơ khí và kỹ thuật. Chính anh là người chế tạo và duy trì Mephisto, con quạ máy dùng cho mục đích giám sát của mình.",
          "Tuy nhiên, phía sau vẻ lạnh lùng và nguy hiểm đó lại tồn tại một mặt mềm lòng hiếm thấy. Sylus có thói quen chăm sóc những động vật bị thương hoặc bị bỏ rơi, đồng thời luôn vô thức “nhặt về” những kẻ lang thang không nơi nương tựa. Mối liên kết của anh với cặp song sinh, Mephisto và cả \"em\" đều cho thấy Sylus thật ra dễ tổn thương hơn những gì anh muốn người khác nhìn thấy.",
          "Khi ở cạnh \"em\", anh ngày càng trở nên thích trêu chọc và bộc lộ sự dịu dàng theo cách rất riêng. Sylus thích nuông chiều tham vọng của đối phương, khuyến khích \"em\" ra lệnh cho mình và luôn âm thầm hỗ trợ \"em\" trở nên mạnh mẽ hơn. Anh xây dựng sự tự tin cho \"em\" bằng chính sự công nhận và kỳ vọng của bản thân.",
          "Đôi lúc, Sylus nói chuyện với giọng điệu kiêu ngạo đến mức khó phân biệt liệu anh đang trêu chọc hay thật lòng. Nhưng phần lớn thời gian... đáp án thường là cả hai."
        ],
        "kind": "prose",
        "image": "assets/basicinfor.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          70,
          0
        ]
      }
    ],
  },
  {
    "name": "Cuộc sống",
    "en": "DAILY LIFE",
    "icon": "⌁",
    "iconImage": "assets/icons/icon-3.png",
    "iconScale": 1,
    "items": [
      {
        "name": "Công việc",
        "notes": [
          "Anh ta sở hữu hơn mười hai kho vũ khí rải rác khắp thế giới. Đúng là một con quạ già ranh mãnh!"
        ],
        "kind": "list",
        "image": "assets/daily life.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          70,
          0
        ]
      },
      {
        "name": "Cuộc sống hàng ngày",
        "notes": [
          "Anh ấy cũng có thể bị thương, cũng sẽ chảy máu. Nhưng không hiểu bằng cách nào, những vết thương ấy luôn tự lành lại rất nhanh...",
          "Giọng hát của anh thật kỳ diệu. Mỗi nốt nhạc như thể đều mang trong mình một sinh mệnh riêng.",
          "Anh rất giỏi cưỡi ngựa, lại còn có những phương pháp thuần hóa vô cùng đặc biệt.",
          "Anh chẳng mấy bận tâm đến những lời đe dọa.",
          "Anh hoàn toàn không có kiên nhẫn với những thứ nhàm chán.",
          "Anh không thích ánh nắng mặt trời. Mà dường như ánh nắng cũng chẳng mấy dễ chịu với anh...",
          "Một người có vận may tệ đến mức này chắc chắn sẽ là bạn đồng hành hoàn hảo trong các trò chơi bài.",
          "Bản tính thận trọng khiến anh luôn có thói quen xóa sạch mọi dấu vết về sự hiện diện của mình tại những nơi không thường lưu lại.",
          "Anh chưa bao giờ buồn nhìn giá tiền...",
          "Em thật không ngờ Sylus lại xem Earth: Animals, mà có vẻ anh ấy còn là người hâm mộ của chương trình này nữa...",
          "Những lúc rảnh rỗi, anh sẽ cùng Luke và Kieran chơi các trò chơi chiến đấu không gian tại căn cứ. Có vẻ như anh cũng có thiên phú đáng nể trong lĩnh vực chiến tranh liên sao...",
          "Những kiểu trang phục Sylus sẵn sàng thử khiến tôi vô cùng bất ngờ... Mà nghĩ lại cũng phải thôi, với vóc dáng đó thì mặc gì cũng đẹp.",
          "Ông chủ của Onychinus cũng đâu phải toàn năng. Đến cả việc lồng vỏ chăn còn không làm nổi nữa là...",
          "Sylus không thích thói quen. Anh luôn thích thú với những điều bất ngờ...",
        ],
        "kind": "list",
        "image": "assets/daily life.png",
        "video": "",
        "imageScale": 1,
        "imagePosition": [
          80,
          0
        ]
      }
    ],
  },
  {
    "name": "Quá khứ",
    "en": "PAST RECORDS",
    "icon": "◷",
    "iconImage": "assets/icons/icon-4.png",
    "iconScale": 1,
    "items": [
      {
        "name": "Quá khứ của anh ấy",
        "notes": [
          "Anh chơi đàn organ rất giỏi! Không biết có phải anh đã học nó ở một nơi nào đó đặc biệt không...?",
          "Anh từng suýt mất mạng giữa sa mạc, nhưng may mắn thay, người dân địa phương đã chỉ cho anh con đường dẫn đến nơi an toàn.",
          "Ai mà ngờ được Sylus lại đến hội chợ đền đầu năm ở Linkon vào mỗi năm chứ...",
          "Hóa ra nơi đầu tiên Sylus nhìn thấy sau khi đặt chân đến đây lại trở thành nơi trú ẩn an toàn đầu tiên của anh.",
          "Chỉ với một ván cược duy nhất, Sylus đã giành được tòa dinh thự cổ của một gia tộc quý tộc lâu đời. Những kẻ tham lam cuối cùng cũng phải trả giá cho lòng tham của mình.",
          "Sylus không chỉ học cách giết thời gian trong bóng tối, mà còn tự xây dựng cho mình vô số \"quy tắc sinh tồn về đêm\".",
          "Sylus đã hứa với tôi rằng, từ nay về sau, mỗi dịp sinh nhật đều sẽ là một khoảnh khắc độc nhất vô nhị trong đời, chỉ thuộc về hai chúng tôi.",
        ],
        "kind": "list",
        "image": "assets/past.png",
        "video": "",
        "imageScale": 1.4,
        "imagePosition": [
          65,
          0
        ]
      }
    ],
  },
  {
    "name": "Sở thích",
    "en": "INTERESTS",
    "icon": "◉",
    "iconImage": "assets/icons/icon-5.png",
    "iconScale": 1,
    "items": [
      {
        "name": "Sở thích của anh ấy",
        "notes": [
          "Anh thích quyền anh và đôi khi còn tham gia các trận đấu quyền anh ngầm.",
          "Anh có niềm đam mê đặc biệt với việc sưu tầm đĩa than.",
          "Ngoài sách lịch sử, Sylus cũng rất hứng thú với những câu chuyện và truyền thuyết thần thoại."
        ],
        "kind": "list",
        "image": "assets/interest.png",
        "video": "",
        "imageScale": 1.2,
        "imagePosition": [
          65,
          0
        ]
      }
    ],
  },
  {
    "name": "Câu chuyện",
    "en": "OUR STORY",
    "icon": "♡",
    "iconImage": "assets/icons/icon-6.png",
    "iconScale": 1,
    "items": [
      {
        "name": "Câu chuyện của chúng tôi",
        "notes": [
          "Anh nói rằng chúng tôi là \"cùng một loại người\", và dường như anh biết em... Chuyện này rốt cuộc là thế nào?",
          "Trong mắt anh tồn tại một sức mạnh đáng sợ, nhưng lại khiến em cảm thấy quen thuộc đến lạ... Có phải là vì Aether Core không?"
        ],
        "kind": "list",
        "image": "assets/ourstory.png",
        "video": "",
        "imageScale": 1.2,
        "imagePosition": [
          65,
          0
        ]
      }
    ],
  },
  {
    "name": "Danh tính khác",
    "en": "OTHER IDENTITY",
    "icon": "▣",
    "iconImage": "assets/icons/icon-7.png",
    "iconScale": 1,
    "items": [
      {
        "name": "IDENTITY 01",
        "notes": [
          "Chưa có dữ liệu — thay bằng ghi chú của em."
        ],
        "image": "assets/SYLUS.png",
        "subtitle": "Hồ sơ mẫu",
        "kind": "alias",
        "video": "",
        "imageScale": 1.3,
        "imagePosition": [
          50,
          0
        ]
      },
      {
        "name": "IDENTITY 02",
        "notes": [
          "Chưa có dữ liệu — thay bằng ghi chú của em."
        ],
        "image": "assets/STAYRUS.png",
        "subtitle": "Hồ sơ mẫu",
        "kind": "alias",
        "video": "",
        "imageScale": 1.5,
        "imagePosition": [
          45,
          0
        ]
      }
    ],
  }
];
