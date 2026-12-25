/* =====================================================================
   GALLERY DATA — Trường THPT Nguyễn Thị Minh Khai – Bình Dương
   50 curated photos across 5 sections.
   All captions written in a natural student voice (zero PR fluff).
   All Chinese copy strictly uses Simplified Chinese within HSK 1–4 (2.0).
   ===================================================================== */

const SITE_DATA = {
  ui: {
    zh: {
      pageTitle: "阮氏明开高中 – 梦想起飞的地方",
      schoolName: "阮氏明开高中 – 平阳",
      subtitle: "梦想起飞的地方",
      allTab: "全部",
      photoCountSingle: "张照片",
      photoCountPlural: "张照片",
      totalPrefix: "共",
      emptyCategory: "这里现在还没有照片。",
      placeholderLabel: "这里放照片（可以换）",
      footer: "阮氏明开高中 · 平阳 · 网上照片展",
      closeLabel: "关闭",
      prevLabel: "上一张",
      nextLabel: "下一张",
      downloadLabel: "下载照片",
      zoomInLabel: "放大",
      zoomOutLabel: "缩小",
      resetZoomLabel: "重置大小",
      backToTopLabel: "回到顶部",
      heroCta: "开始浏览 ↓",
      heroEyebrow: "平阳 · 网上照片展"
    },
    vi: {
      pageTitle: "THPT Nguyễn Thị Minh Khai – Nơi chắp cánh ước mơ",
      schoolName: "THPT Nguyễn Thị Minh Khai – Bình Dương",
      subtitle: "Nơi chắp cánh ước mơ",
      allTab: "Tất cả",
      photoCountSingle: "ảnh",
      photoCountPlural: "ảnh",
      totalPrefix: "Tổng cộng",
      emptyCategory: "Chưa có ảnh trong mục này.",
      placeholderLabel: "Ảnh mẫu (thay bằng file thật)",
      footer: "Trường THPT Nguyễn Thị Minh Khai · Bình Dương · Triển lãm ảnh online",
      closeLabel: "Đóng",
      prevLabel: "Ảnh trước",
      nextLabel: "Ảnh tiếp",
      downloadLabel: "Tải ảnh",
      zoomInLabel: "Phóng to",
      zoomOutLabel: "Thu nhỏ",
      resetZoomLabel: "Đặt lại tỉ lệ",
      backToTopLabel: "Lên đầu trang",
      heroCta: "Khám phá 50 khoảnh khắc ↓",
      heroEyebrow: "Bình Dương · Triển lãm ảnh online"
    }
  },

  categories: [
    {
      id: "lich-su",
      folder: "assets/01-lich-su/",
      icon: "history",
      name: {
        zh: "学校历史",
        vi: "Lịch sử"
      },
      description: {
        zh: "学校开了6年，现在是第7年。2026年7月30日拿到国家一级标准证书。",
        vi: "Trường thành lập được 6 năm, đang bước vào năm thứ 7. Ngày 30/07/2026, trường nhận bằng Chuẩn quốc gia mức độ 1."
      }
    },
    {
      id: "khuon-vien",
      folder: "assets/02-khuon-vien/",
      icon: "campus",
      name: {
        zh: "校园环境",
        vi: "Khuôn viên"
      },
      description: {
        zh: "学校有49间教室、15间实训室，还有很多树和图书馆。",
        vi: "Trường có 49 phòng học, 15 phòng thực hành, nhiều cây xanh và thư viện."
      }
    },
    {
      id: "dong-phuc",
      folder: "assets/03-dong-phuc/",
      icon: "uniform",
      name: {
        zh: "校服",
        vi: "Đồng phục"
      },
      description: {
        zh: "从开校到现在，学校一共换了3次校服。",
        vi: "Từ ngày mở trường đến nay, đồng phục đã đổi 3 lần."
      }
    },
    {
      id: "dac-sac",
      folder: "assets/04-dac-sac/",
      icon: "culture",
      name: {
        zh: "校园特色",
        vi: "Đặc sắc"
      },
      description: {
        zh: "这里有2026年春节活动和胡志明文化空间。",
        vi: "Gồm ảnh Hội xuân Bính Ngọ 2026 và Không gian văn hóa Hồ Chí Minh do các lớp làm."
      }
    },
    {
      id: "thanh-tich",
      folder: "assets/05-thanh-tich/",
      icon: "awards",
      name: {
        zh: "比赛成绩",
        vi: "Thành tích"
      },
      description: {
        zh: "2024到2026年，学生们在学习、英语和体育比赛中得了很多奖。",
        vi: "Các giải Olympic, tiếng Anh và thể thao của học sinh trường năm học 2024–2026."
      },
      stats: [
        {
          display: {
            zh: "6 → 7 年",
            vi: "6 → 7 năm"
          },
          countTarget: null,
          label: {
            zh: "发展近7年",
            vi: "6–7 năm phát triển"
          }
        },
        {
          display: {
            zh: "24",
            vi: "24"
          },
          countTarget: 24,
          label: {
            zh: "2025–2026年胡志明市奥林匹克竞赛获奖（4二、20三）",
            vi: "Giải Olympic TP.HCM 2025–2026 (4 Nhì, 20 Ba)"
          }
        },
        {
          display: {
            zh: "12",
            vi: "12"
          },
          countTarget: 12,
          label: {
            zh: "2024–2025年扶董健康节奖牌",
            vi: "Huy chương Hội khỏe Phù Đổng 2024–2025"
          }
        }
      ]
    }
  ],

  photos: [
    /* --- 01. Lịch sử / 学校历史 (4) --- */
    {
      id: "ls-01",
      category: "lich-su",
      yearTag: { zh: "6年", vi: "6 năm" },
      src: "assets/01-lich-su/01-bang-ten-truong.jpg",
      title: {
        zh: "学校牌子",
        vi: "Bảng tên trường"
      },
      note: {
        zh: "平阳阮氏明开高中，学校门口的牌子。",
        vi: "Bảng tên THPT Nguyễn Thị Minh Khai đặt ngay trước cổng trường."
      }
    },
    {
      id: "ls-02",
      category: "lich-su",
      yearTag: { zh: "2026", vi: "2026" },
      src: "assets/01-lich-su/02-le-don-bang-chuan-quoc-gia.jpg",
      title: {
        zh: "接证书的时候",
        vi: "Lễ đón bằng Chuẩn quốc gia"
      },
      note: {
        zh: "老师们和四个证书一起拍照（2026年7月30日）。",
        vi: "Thầy cô và đại biểu chụp cạnh 4 bằng công nhận (30/07/2026)."
      }
    },
    {
      id: "ls-03",
      category: "lich-su",
      yearTag: { zh: "2026", vi: "2026" },
      src: "assets/01-lich-su/03-le-nhan-bang-2026-toan-canh.jpg",
      title: {
        zh: "2026年证书展示",
        vi: "Bằng công nhận ngày 30/07/2026"
      },
      note: {
        zh: "2026年7月30日，台上放着四个证书。",
        vi: "4 bằng công nhận Chuẩn quốc gia mức độ 1 và Kiểm định cấp độ 2."
      }
    },
    {
      id: "ls-04",
      category: "lich-su",
      yearTag: { zh: "介绍", vi: "Tư liệu" },
      src: "assets/01-lich-su/04-tieu-su-nguyen-thi-minh-khai.jpg",
      title: {
        zh: "阮氏明开介绍",
        vi: "Bảng giới thiệu Nguyễn Thị Minh Khai"
      },
      note: {
        zh: "学校墙上的介绍，写着阮氏明开的故事。",
        vi: "Bảng tóm tắt tiểu sử Nguyễn Thị Minh Khai treo ở hành lang."
      }
    },

    /* --- 02. Khuôn viên / 校园环境 (14) --- */
    {
      id: "kv-01",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/01-cong-truong-buoi-sang.jpg",
      title: {
        zh: "学校大门",
        vi: "Cổng trường buổi sáng"
      },
      note: {
        zh: "早上的学校大门，上课前学生从这里进来。",
        vi: "Cổng chính trường mỗi sáng trước giờ vào lớp."
      }
    },
    {
      id: "kv-02",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/02-day-phong-hoc-xanh-mat.jpg",
      title: {
        zh: "教室楼",
        vi: "Dãy phòng học"
      },
      note: {
        zh: "学校有49间教室和15间实训室，旁边很多树。",
        vi: "Dãy lớp học nhìn từ sân, xung quanh có nhiều cây."
      }
    },
    {
      id: "kv-03",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/03-san-truong-va-la-co.jpg",
      title: {
        zh: "操场",
        vi: "Sân trường"
      },
      note: {
        zh: "从楼上看下面的操场和红旗。",
        vi: "Sân trường và cột cờ nhìn từ hành lang tầng trên."
      }
    },
    {
      id: "kv-04",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/04-hang-cay-san-truong.jpg",
      title: {
        zh: "操场的大树",
        vi: "Hàng cây sân trường"
      },
      note: {
        zh: "操场旁边的大树，下课很凉快。",
        vi: "Mấy cây cao trước dãy lớp giúp sân đỡ nắng."
      }
    },
    {
      id: "kv-05",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/05-cau-thang-xanh-tu-tren-cao.jpg",
      title: {
        zh: "楼梯和绿草",
        vi: "Bậc thang giữa vườn cây"
      },
      note: {
        zh: "从楼上看到的楼梯和小树。",
        vi: "Lối bậc thang cạnh mảng cây xanh nhìn từ trên xuống."
      }
    },
    {
      id: "kv-06",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/06-goc-nang-san-truong.jpg",
      title: {
        zh: "下午的校园",
        vi: "Sân trường giờ chiều"
      },
      note: {
        zh: "下午太阳照到树上和楼梯上。",
        vi: "Sân trường giờ chiều, nắng rọi qua tán cây."
      }
    },
    {
      id: "kv-07",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/07-duong-di-duoi-bong-cay.jpg",
      title: {
        zh: "树下的路",
        vi: "Lối đi dưới cây"
      },
      note: {
        zh: "学生下课经常走这条路。",
        vi: "Lối đi dưới bóng cây học sinh hay đi qua."
      }
    },
    {
      id: "kv-08",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/08-hanh-lang-lop-hoc.jpg",
      title: {
        zh: "教室外面",
        vi: "Hành lang lớp 11.8"
      },
      note: {
        zh: "这是11.8班外面的走廊。",
        vi: "Hành lang trước dãy lớp 11.8 lúc giờ nghỉ."
      }
    },
    {
      id: "kv-09",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/09-thu-vien-doc-sach.jpg",
      title: {
        zh: "图书馆",
        vi: "Phòng đọc thư viện"
      },
      note: {
        zh: "这是学校图书馆，大家常来这里看书和学习。",
        vi: "Khu bàn đọc sách trong thư viện trường."
      }
    },
    {
      id: "kv-10",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/10-ke-sach-thu-vien.jpg",
      title: {
        zh: "图书馆的书架",
        vi: "Kệ sách thư viện"
      },
      note: {
        zh: "图书馆里有很多书，可以借回去看。",
        vi: "Các dãy kệ sách học sinh hay mượn đọc."
      }
    },
    {
      id: "kv-11",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/11-hoat-dong-thu-vien.jpg",
      title: {
        zh: "图书馆桌子",
        vi: "Góc hoạt động thư viện"
      },
      note: {
        zh: "桌子上放着学生做的房子模型。",
        vi: "Bàn trưng bày mô hình do học sinh làm ở thư viện."
      }
    },
    {
      id: "kv-12",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/12-gio-hoc-tren-lop.jpg",
      title: {
        zh: "教室里上课",
        vi: "Giờ học nhóm"
      },
      note: {
        zh: "学生们坐在教室里一起学习。",
        vi: "Các bạn ngồi thảo luận nhóm ngay trong lớp học."
      }
    },
    {
      id: "kv-13",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/13-tu-sach-lop-hoc.jpg",
      title: {
        zh: "班里的书架",
        vi: "Tủ sách lớp"
      },
      note: {
        zh: "班里的小书架，上面还有奖状。",
        vi: "Kệ sách nhỏ đặt trong lớp cạnh giấy khen."
      }
    },
    {
      id: "kv-14",
      category: "khuon-vien",
      src: "assets/02-khuon-vien/14-goc-trung-bay-sach.jpg",
      title: {
        zh: "读书角",
        vi: "Bàn trưng bày sách và tranh"
      },
      note: {
        zh: "学生们在桌子上放了书和画。",
        vi: "Bàn để sách và tranh vẽ trang trí trong lớp."
      }
    },

    /* --- 03. Đồng phục / 校服 (3) --- */
    {
      id: "dp-01",
      category: "dong-phuc",
      src: "assets/03-dong-phuc/01-dong-phuc-chup-ky-yeu.jpg",
      title: {
        zh: "日常校服",
        vi: "Đồng phục thường ngày"
      },
      note: {
        zh: "学生穿着校服在学校楼梯拍照。",
        vi: "Học sinh mặc đồng phục áo trắng, váy xanh đen chụp ở bậc thang."
      }
    },
    {
      id: "dp-02",
      category: "dong-phuc",
      src: "assets/03-dong-phuc/02-ao-dai-va-dong-phuc-nam.jpg",
      title: {
        zh: "长衫和男校服",
        vi: "Áo dài và đồng phục nam"
      },
      note: {
        zh: "女生穿白长衫，男生穿白衬衫和深色裤子。",
        vi: "Nữ sinh mặc áo dài trắng, nam sinh mặc sơ mi trắng khi dự lễ."
      }
    },
    {
      id: "dp-03",
      category: "dong-phuc",
      src: "assets/03-dong-phuc/03-dong-phuc-doi-thi-tieng-anh.jpg",
      title: {
        zh: "比赛校服",
        vi: "Đồng phục đi thi"
      },
      note: {
        zh: "学生穿着带领结的校服去参加英语比赛。",
        vi: "Đồng phục áo trắng thắt nơ khi đội đi thi English Showdown."
      }
    },

    /* --- 04. Đặc sắc / 校园特色 (14) --- */
    {
      id: "ds-01",
      category: "dac-sac",
      src: "assets/04-dac-sac/01-mam-ngu-qua-tet-2026.jpg",
      title: {
        zh: "春节水果盘",
        vi: "Mâm ngũ quả Tết 2026"
      },
      note: {
        zh: "2026年春节活动上学生做的水果盘。",
        vi: "Mâm ngũ quả và bánh chưng lớp bày ở Hội xuân 2026."
      }
    },
    {
      id: "ds-02",
      category: "dac-sac",
      src: "assets/04-dac-sac/02-san-khau-hoi-xuan-2026.jpg",
      title: {
        zh: "春节舞台",
        vi: "Sân khấu Hội xuân 2026"
      },
      note: {
        zh: "2026年春节，学生在舞台上表演。",
        vi: "Tiết mục văn nghệ trên sân khấu Hội xuân Bính Ngọ 2026."
      }
    },
    {
      id: "ds-03",
      category: "dac-sac",
      src: "assets/04-dac-sac/03-tiet-muc-mua-tet-2026.jpg",
      title: {
        zh: "跳舞节目",
        vi: "Tiết mục múa Tết"
      },
      note: {
        zh: "学生们在春节活动上一起跳舞。",
        vi: "Đội văn nghệ biểu diễn động tác nâng người trên sân khấu."
      }
    },
    {
      id: "ds-04",
      category: "dac-sac",
      src: "assets/04-dac-sac/04-bieu-dien-van-nghe-hoi-xuan.jpg",
      title: {
        zh: "红衣服跳舞",
        vi: "Văn nghệ tập thể"
      },
      note: {
        zh: "大家穿红衣服在操场舞台跳舞。",
        vi: "Các bạn mặc áo đỏ múa tập thể trong ngày Hội xuân."
      }
    },
    {
      id: "ds-05",
      category: "dac-sac",
      src: "assets/04-dac-sac/05-chuc-mung-nam-moi-2026.jpg",
      title: {
        zh: "新年快乐表演",
        vi: "Tiết mục chào xuân"
      },
      note: {
        zh: "红灯笼下面，学生们唱歌跳舞。",
        vi: "Học sinh biểu diễn dưới đèn lồng đỏ mừng năm mới."
      }
    },
    {
      id: "ds-06",
      category: "dac-sac",
      src: "assets/04-dac-sac/06-tro-choi-nhay-bao-bo.jpg",
      title: {
        zh: "跳袋子游戏",
        vi: "Thi nhảy bao bố"
      },
      note: {
        zh: "春节活动里的跳袋子比赛。",
        vi: "Phần thi nhảy bao bố giữa các lớp ngoài sân trường."
      }
    },
    {
      id: "ds-07",
      category: "dac-sac",
      src: "assets/04-dac-sac/07-thoi-trang-tai-che-2026.jpg",
      title: {
        zh: "旧纸做的衣服",
        vi: "Thời trang tái chế"
      },
      note: {
        zh: "学生们用旧东西和纸做的衣服。",
        vi: "Các bộ đồ làm từ vật liệu tái chế trình diễn dịp Tết."
      }
    },
    {
      id: "ds-08",
      category: "dac-sac",
      src: "assets/04-dac-sac/08-khong-gian-van-hoa-hcm-chinh.jpg",
      title: {
        zh: "胡志明文化空间",
        vi: "Không gian văn hóa Hồ Chí Minh"
      },
      note: {
        zh: "学校里的胡志明文化空间，有照片和证书。",
        vi: "Khu vực chính trưng bày ảnh và bằng khen về Bác Hồ."
      }
    },
    {
      id: "ds-09",
      category: "dac-sac",
      src: "assets/04-dac-sac/09-goc-5-dieu-bac-ho-day.jpg",
      title: {
        zh: "班里的文化墙",
        vi: "Góc 5 Điều Bác Hồ dạy"
      },
      note: {
        zh: "学生们挂了小红旗、纸花和帽子的墙。",
        vi: "Góc trang trí nón lá, hoa giấy và 5 Điều Bác Hồ dạy của lớp."
      }
    },
    {
      id: "ds-10",
      category: "dac-sac",
      src: "assets/04-dac-sac/10-tuong-anh-lich-su-bac-ho.jpg",
      title: {
        zh: "老照片墙",
        vi: "Tường ảnh tư liệu"
      },
      note: {
        zh: "墙上有老照片，桌子上有小房子模型。",
        vi: "Ảnh tư liệu đen trắng treo cạnh mô hình Chùa Một Cột."
      }
    },
    {
      id: "ds-11",
      category: "dac-sac",
      src: "assets/04-dac-sac/11-tranh-phan-bac-ho.jpg",
      title: {
        zh: "黑板画",
        vi: "Tranh vẽ phấn"
      },
      note: {
        zh: "学生们在黑板上画的画。",
        vi: "Bức tranh Bác Hồ với thanh niên vẽ bằng phấn trên bảng lớp."
      }
    },
    {
      id: "ds-12",
      category: "dac-sac",
      src: "assets/04-dac-sac/12-goc-doc-lap-tu-do.jpg",
      title: {
        zh: "班里文化角",
        vi: "Góc Độc lập – Tự do"
      },
      note: {
        zh: "学生们自己做的字和照片放在桌子上。",
        vi: "Góc trưng bày chữ cắt giấy và tranh ảnh do học sinh làm."
      }
    },
    {
      id: "ds-13",
      category: "dac-sac",
      src: "assets/04-dac-sac/13-ban-do-viet-nam-thu-cong.jpg",
      title: {
        zh: "越南地图",
        vi: "Bản đồ Việt Nam thủ công"
      },
      note: {
        zh: "学生们用花和红纸做的越南地图。",
        vi: "Bản đồ Việt Nam có Hoàng Sa, Trường Sa làm bằng hoa giấy."
      }
    },
    {
      id: "ds-14",
      category: "dac-sac",
      src: "assets/04-dac-sac/14-khong-gian-hcm-sang-tao.jpg",
      title: {
        zh: "照片板子",
        vi: "Bảng trưng bày hình cuộn phim"
      },
      note: {
        zh: "学生们用红纸和照片做的板子。",
        vi: "Bảng trưng bày làm kiểu cuộn phim trong Không gian văn hóa HCM."
      }
    },

    /* --- 05. Thành tích / 比赛成绩 (15) --- */
    {
      id: "tt-01",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/01-olympic-toan-11.jpg",
      title: {
        zh: "数学11年级",
        vi: "Olympic – Toán 11"
      },
      note: {
        zh: "胡志明市奥林匹克竞赛，数学11年级得3个三等奖。",
        vi: "3 học sinh đạt giải Ba môn Toán 11 (Olympic TP.HCM)."
      }
    },
    {
      id: "tt-02",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/02-olympic-gdktpl.jpg",
      title: {
        zh: "经济和法律",
        vi: "Olympic – GDKT & Pháp luật"
      },
      note: {
        zh: "这个科目得了1个二等奖和3个三等奖。",
        vi: "Đạt 1 giải Nhì lớp 11 và 3 giải Ba lớp 10."
      }
    },
    {
      id: "tt-03",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/03-olympic-sinh-hoc.jpg",
      title: {
        zh: "生物",
        vi: "Olympic – Sinh học"
      },
      note: {
        zh: "生物10和11年级得1个二等奖、2个三等奖。",
        vi: "Đạt 1 giải Nhì lớp 11 và 2 giải Ba lớp 10, 11."
      }
    },
    {
      id: "tt-04",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/04-olympic-ngu-van-10.jpg",
      title: {
        zh: "语文10年级",
        vi: "Olympic – Ngữ văn 10"
      },
      note: {
        zh: "语文10年级获得3个三等奖。",
        vi: "3 học sinh lớp 10 đạt giải Ba môn Ngữ văn."
      }
    },
    {
      id: "tt-05",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/05-olympic-lich-su.jpg",
      title: {
        zh: "历史",
        vi: "Olympic – Lịch sử"
      },
      note: {
        zh: "历史10和11年级得4个三等奖。",
        vi: "4 học sinh lớp 10 và 11 đạt giải Ba môn Lịch sử."
      }
    },
    {
      id: "tt-06",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/06-olympic-tieng-anh-vat-li.jpg",
      title: {
        zh: "英语和物理",
        vi: "Olympic – Tiếng Anh & Vật lí"
      },
      note: {
        zh: "英语11年级2个三等奖，物理10年级2个二等奖。",
        vi: "2 giải Nhì Vật lí 10 và 2 giải Ba Tiếng Anh 11."
      }
    },
    {
      id: "tt-07",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/07-olympic-ngu-van-11.jpg",
      title: {
        zh: "语文11年级",
        vi: "Olympic – Ngữ văn 11"
      },
      note: {
        zh: "语文11年级得1个二等奖和2个三等奖。",
        vi: "Đạt 1 giải Nhì và 2 giải Ba môn Ngữ văn 11."
      }
    },
    {
      id: "tt-08",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/08-english-showdown-2025-san-khau.jpg",
      title: {
        zh: "英语比赛",
        vi: "Vòng thi tiếng Anh trên sân khấu"
      },
      note: {
        zh: "学生在台上参加英语比赛。",
        vi: "Đội thi trả lời câu hỏi tiếng Anh trên sân khấu."
      }
    },
    {
      id: "tt-09",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/09-english-showdown-2025-doi-thi.jpg",
      title: {
        zh: "英语比赛队伍",
        vi: "Đội thi tại bàn câu hỏi"
      },
      note: {
        zh: "学生们坐在桌子旁边讨论问题。",
        vi: "Các bạn ngồi bàn luận câu hỏi lúc đang thi."
      }
    },
    {
      id: "tt-10",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/10-huy-chuong-boi-thanh-pho.jpg",
      title: {
        zh: "游泳比赛奖牌",
        vi: "HCB bơi cấp Thành phố"
      },
      note: {
        zh: "胡志明市2025–2026年游泳比赛第二名。",
        vi: "Học sinh đứng bục 2 môn bơi TP.HCM (năm học 2025–2026)."
      }
    },
    {
      id: "tt-11",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/11-bong-chuyen-nu-hcd.jpg",
      title: {
        zh: "女生排球队",
        vi: "Đội bóng chuyền nữ trên bục giải"
      },
      note: {
        zh: "女生排球队在台上一起拍照。",
        vi: "Đội bóng chuyền nữ chụp kỷ niệm trên bục giải thể thao."
      }
    },
    {
      id: "tt-12",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/12-trao-huy-chuong-toan-quoc-2026.jpg",
      title: {
        zh: "2026年林同比赛",
        vi: "Nhận HCB tại Lâm Đồng 2026"
      },
      note: {
        zh: "2026年在林同参加全国比赛，拿到第二名。",
        vi: "Học sinh nhận HCB tại giải thể thao toàn quốc 2026 ở Lâm Đồng."
      }
    },
    {
      id: "tt-13",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/13-thi-dau-boi-ngua-100m.jpg",
      title: {
        zh: "游泳比赛",
        vi: "Phần thi bơi lội"
      },
      note: {
        zh: "学生正在参加游泳比赛。",
        vi: "Phần thi bơi lội tại giải đấu."
      }
    },
    {
      id: "tt-14",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/14-doan-the-thao-lam-dong-2026.jpg",
      title: {
        zh: "林同游泳比赛",
        vi: "Bục 2 bơi toàn quốc 2026"
      },
      note: {
        zh: "2026年林同全国游泳比赛第二名。",
        vi: "Học sinh đứng bục 2 môn bơi tại Lâm Đồng (20–30/06/2026)."
      }
    },
    {
      id: "tt-15",
      category: "thanh-tich",
      src: "assets/05-thanh-tich/15-hoc-sinh-nhan-giay-khen.jpg",
      title: {
        zh: "学生拿奖状",
        vi: "Thầy và học sinh chụp kỷ niệm"
      },
      note: {
        zh: "老师和学生拿着奖状和奖牌拍照。",
        vi: "Thầy và học sinh chụp cùng giấy khen và huy chương."
      }
    }
  ]
};
