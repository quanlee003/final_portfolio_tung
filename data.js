// Source of truth for Tran Hoang Tung — Actor Portfolio (Bilingual VI / EN)
// Drop real video paths (e.g. 'assets/video/showreel.mp4') or YouTube/Vimeo embed URLs below when ready.

window.PORTFOLIO_DATA = {
  media: {
    showreelUrl: "assets/video/tung-showreel-2026.mp4", // e.g. "assets/video/showreel.mp4" or "https://www.youtube.com/embed/..."
    selfTapeUrl: "", // e.g. "assets/video/intro.mp4"
    castingModeHideEmptyVideo: true // Set true when sending final link if no reel is attached yet
  },

  contact: {
    phoneDisplay: "0964 786 607",
    phoneHref: "tel:+84964786607",
    email: "tranhoangtung1809@gmail.com",
    facebook: "https://www.facebook.com/notreallytung/",
    city: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" }
  },

  // The first theme uses one portrait. The second reveals cards in array order.
  heroPhotoSources: {
    comedy: {
      src: "assets/photos/hero/comedy/portrait.jpg",
      label: { vi: "Trần Hoàng Tùng dưới nắng", en: "Tran Hoang Tung in sunlight" }
    },
    villain: [
      { id: "khac-night", src: "assets/photos/hero/villain/khac-night.jpg",
        label: { vi: "Khắc dưới ánh đèn", en: "Khắc under a bare bulb" } },
      { id: "villain-1", src: "assets/photos/hero/villain/villain-01-first-look.webp",
        label: { vi: "Ánh nhìn đầu tiên", en: "The first look" } },
      { id: "villain-2", src: "assets/photos/hero/villain/villain-02-the-kid.webp",
        label: { vi: "Đứa trẻ", en: "The kid" } },
      { id: "villain-3", src: "assets/photos/hero/villain/villain-03-the-mime.webp",
        label: { vi: "Kẻ diễn câm", en: "The mime" } },
      { id: "villain-4", src: "assets/photos/hero/villain/villain-04-schemer.webp",
        label: { vi: "Kẻ tính toán", en: "The schemer" } },
      { id: "villain-5", src: "assets/photos/hero/villain/villain-05-outburst.webp",
        label: { vi: "Cơn bùng nổ", en: "The outburst" } },
      { id: "villain-6", src: "assets/photos/hero/villain/villain-06-after-clash.webp",
        label: { vi: "Sau cuộc đối đầu", en: "After the clash" } }
    ]
  },

  modes: {
    villain: {
      badge: { vi: "CHẾ ĐỘ 02 · PHẢN DIỆN NGẦM", en: "TAKE 02 · QUIET VILLAIN" }
    },
    comedy: {
      badge: { vi: "CHẾ ĐỘ 01 · TƯNG TỬNG", en: "TAKE 01 · COMEDY" }
    }
  },

  // Add one object per screen credit. Empty director/watchUrl fields stay ready for later updates.
  films: [
    {
      id: "giuong",
      year: "2026",
      title: { vi: "Giường", en: "Giường" },
      role: { vi: "Phèo", en: "Phèo" },
      billing: { vi: "Vai chính", en: "Lead" },
      typeTag: { vi: "Phim ngắn", en: "Short film" },
      logline: { vi: "Phèo là bản ngã tối trỗi dậy khi con người lạc lối. Tùng đảm nhận vai chính, thể hiện cuộc giằng co ấy qua nhân vật.", en: "\"Phèo\" is the darker self that emerges when a person loses their way." },
      director: "Long Cao", production: "", watchUrl: "",
      frames: []
    },
    {
      id: "banh-khuc-nong",
      year: "2026",
      title: { vi: "Bánh Khúc Nóng", en: "Hot Sticky Rice Cake (Bánh Khúc Nóng)" },
      role: { vi: "Hòa", en: "Hòa" },
      billing: { vi: "Vai chính", en: "Lead" },
      typeTag: {"vi": "Chính kịch", "en": "Slice of life"},
      logline: {"vi": "Gánh nợ đè nặng lên Hòa, chàng trai bán bánh khúc đêm. Tùng vào vai một người hay gắt gỏng, nói năng cộc lốc nhưng lại khó làm ngơ trước người khác.", "en": "\"Hòa\" sells bánh khúc at night under the weight of mounting debts. Tung plays him as quick to snap and short on words, yet unable to look away when someone needs help."},
      director: "TuTa", production: "", watchUrl: "",
      frames: [
        { src: "assets/frames/bkn-hoa-01.jpg", label: { vi: "Ngõ đêm", en: "Night Alley" } },
        { src: "assets/frames/bkn-hoa-02.jpg", label: { vi: "Ánh đèn đường", en: "Streetlight" } },
        { src: "assets/frames/bkn-hoa-03.jpg", label: { vi: "Góc cao ánh cam", en: "Amber Overhead" } },
        { src: "assets/frames/bkn-hoa-04.jpg", label: { vi: "Đứng đợi", en: "Waiting" } }
      ]
    },
    {
      id: "tron-tim",
      year: "2026",
      title: { vi: "Trốn tìm", en: "Hide & Seek (Trốn tìm)" },
      role: { vi: "Xe ôm", en: "Motorbike taxi driver" },
      billing: { vi: "Vai phụ", en: "Supporting" },
      typeTag: {"vi": "Hài", "en": "Comedy"},
      logline: {"vi": "Trong một cuộc cãi vã giữa phố, Tùng vào vai tài xế xe ôm công nghệ. Nhịp tung hứng giữa anh tài xế và người đối diện tạo nên nét hài cho cảnh phim.", "en": "Tung plays a motorbike taxi driver caught up in a street argument. The comedy comes from the rhythm of the back-and-forth between the two men."},
      director: "Ngô Minh", production: "", watchUrl: "",
      frames: [
        { src: "assets/frames/trontim-01.jpg", label: { vi: "Giữa phố", en: "Street Clash" } },
        { src: "assets/frames/trontim-02.jpg", label: { vi: "Nhìn thẳng", en: "Standoff" } }
      ]
    },
    {
      id: "khop-can",
      year: "2026",
      title: { vi: "Khớp cắn", en: "Bite Alignment (Khớp cắn)" },
      role: { vi: "Khắc", en: "Khắc" },
      billing: { vi: "Vai chính", en: "Lead" },
      typeTag: {"vi": "Kinh dị", "en": "Horror"},
      logline: {"vi": "Khắc là một nha sĩ có khiếm khuyết ở hàm mặt. Khao khát có một nụ cười lành lặn để hòa nhập dần trở thành nỗi ám ảnh. Trong vai Khắc, Tùng để sự bất an lộ ra qua ánh mắt và nụ cười gượng.", "en": "\"Khắc\" is a dentist with a facial and jaw condition. His longing for a complete smile and a sense of belonging turns into an obsession. Tung lets the unease show in Khắc’s eyes and his strained smile."},
      director: "Trần Đức Minh Quân", production: "", watchUrl: "",
      frames: [
        { src: "assets/frames/khopcan-khac-01.jpg", label: { vi: "Soi dụng cụ", en: "Tool Prep" } },
        { src: "assets/frames/khopcan-khac-02.jpg", label: { vi: "Găng tay lạnh", en: "Gloved Stare" } },
        { src: "assets/frames/khopcan-khac-03.jpg", label: { vi: "Nụ cười lệch nhịp", en: "The Snap" } },
        { src: "assets/frames/khopcan-khac-04.jpg", label: { vi: "Cơn khát", en: "Breakdown" } },
        { src: "assets/frames/khopcan-khac-05.jpg", label: { vi: "Áp sát", en: "Close Approach" } }
      ]
    },
    {
      id: "tranh-suong",
      year: "2026",
      title: { vi: "Tranh Sương", en: "Mist Painting (Tranh Sương)" },
      role: { vi: "Thành", en: "Thành" },
      billing: { vi: "Vai chính", en: "Lead" },
      typeTag: {"vi": "Tâm lý gia đình", "en": "Family drama"},
      logline: {"vi": "Sau cái chết của em gái, Thành sống trong day dứt và những cơn ảo giác. Tùng vào vai người anh ở tuổi thiếu niên, một nhân vật ít lời phải đối diện với cảm giác có lỗi.", "en": "Haunted by his younger sister’s death, \"Thành\" retreats into silence as hallucinations take hold. Tung plays the teenage brother struggling to live with his guilt."},
      director: "Vũ Thái Tuân", production: "", watchUrl: "",
      frames: [] // Pending film stills
    }

  ],

  npcLab: {
    eyebrow: { vi: "NGOÀI KHUNG HÌNH", en: "BEYOND THE FRAME" },
    title: { vi: "YouTube Stupid Stuff", en: "YouTube Stupid Stuff" },
    desc: {
      vi: "Khi tự viết, quay và dựng tiểu phẩm, tôi được thử xem một câu đùa còn buồn cười đến đâu nếu mình nói nó với vẻ mặt thật nghiêm túc.",
      en: "Writing, shooting and editing my own sketches lets me test how funny a joke can be when I tell it with a perfectly straight face."
    },
    items: [
      { tag: "SKIT", name: "Khăn Ohyeah", url: "https://www.youtube.com/watch?v=0ZuS7FWX6VY" },
      { tag: "SKIT", name: "Cho Em Làm Lại Lần Này Nữa Thôi", url: "https://www.youtube.com/watch?v=1F5PX0ucx8w" },
      { tag: "SKIT", name: "NPC of Genesis", url: "https://www.youtube.com/watch?v=ljU6CN5BQMg" },
      { tag: "GUIDE", name: "Cách Trị Đầu Gấu", url: "https://www.youtube.com/watch?v=2MX6m9Ey8BU" },
      { tag: "RANT", name: "Rant Topics - Đánh rắm", url: "https://www.youtube.com/watch?v=eeFIJOG5v5c" },
      { tag: "RANT", name: "Rant Topics - Hạn chế trẻ nhỏ", url: "https://www.youtube.com/watch?v=Npweq1a8lS8" },
      { tag: "HORROR-COMEDY", name: "Chiếc Đèn Ma Quái", url: "https://www.youtube.com/watch?v=wzE-4229nN8" },
      { tag: "MV", name: "MV Dành Cho U", url: "https://www.youtube.com/watch?v=VRSkhplA1-4" }
    ]
  },

  stats: [
    { label: {"vi": "Tuổi vào vai", "en": "Playing age"}, value: {"vi": "14–30", "en": "14–30"} },
    { label: {"vi": "Năm sinh", "en": "Born"}, value: {"vi": "2003", "en": "2003"} },
    { label: {"vi": "Chiều cao", "en": "Height"}, value: {"vi": "180 cm", "en": "180 cm"} },
    { label: {"vi": "Cân nặng", "en": "Weight"}, value: {"vi": "57 kg", "en": "57 kg"} },
    { label: {"vi": "Tóc", "en": "Hair"}, value: {"vi": "Đen ngả nâu", "en": "Brown-black"} },
    { label: {"vi": "Mắt", "en": "Eyes"}, value: {"vi": "Nâu", "en": "Brown"} },
    { label: {"vi": "Dáng mặt", "en": "Face shape"}, value: {"vi": "Chữ nhật, hàm rõ", "en": "Rectangular, defined jaw"} },
    { label: {"vi": "Cỡ giày", "en": "Shoe size"}, value: {"vi": "EU 42", "en": "EU 42"} }
  ],
  villainStats: [
    { label: { vi: "Tuổi vào vai", en: "Playing age" }, value: { vi: "Ma cà rồng", en: "Vampire" } },
    { label: { vi: "Năm sinh", en: "Born" }, value: { vi: "Bất tử", en: "Immortal" } },
    { label: { vi: "Chiều cao", en: "Height" }, value: { vi: "???", en: "???" } },
    { label: { vi: "Cân nặng", en: "Weight" }, value: { vi: "skeleton", en: "skeleton" } },
    { label: { vi: "Tóc", en: "Hair" }, value: { vi: "đẹp do thợ", en: "beauty because stylist" } },
    { label: { vi: "Mắt", en: "Eyes" }, value: { vi: "10/10", en: "10/10" } },
    { label: { vi: "Dáng mặt", en: "Face shape" }, value: { vi: "lệch", en: "asymmetrical" } },
    { label: { vi: "Cỡ giày", en: "Shoe size" }, value: { vi: "size 42", en: "size 42" } }
  ],
  villainSports: { vi: "phải nể tao", en: "show some respect" },

  skills: {
    languages: [
      {
        id: "vn-north", name: {"vi": "Tiếng Việt · Miền Bắc", "en": "Northern Vietnamese"},
        level: {"vi": "Bản ngữ", "en": "Native"},
        sampleLine: "Xin chào, tôi tên là Tùng.", lang: "vi",
        audioUrl: "assets/audio/vn-north.mp3", duration: 14.85,
        peaks: [4, 17, 32, 39, 21, 4, 4, 25, 34, 24, 29, 9, 5, 4, 4, 37, 33, 8, 25, 32, 13, 22, 33, 28, 30, 5, 4, 4, 31, 23, 27, 15, 30, 14, 4, 4, 4, 4, 10, 40, 35, 22, 13, 4, 4, 37, 30, 8, 11, 35, 33, 30, 12, 4, 25, 22, 18, 23, 30, 23, 22, 24, 26, 8, 13, 20, 20, 21, 17, 6, 6, 4]
      },
      {
        id: "vn-south", name: {"vi": "Tiếng Việt · Miền Nam", "en": "Southern Vietnamese"},
        level: {"vi": "Diễn thoại", "en": "Dialogue"},
        sampleLine: "Tôi thích đi dạo dưới trời mưa…", lang: "vi",
        audioUrl: "assets/audio/vn-south.mp3", duration: 17.55,
        peaks: [4, 19, 26, 35, 32, 17, 19, 23, 21, 24, 29, 28, 27, 22, 17, 4, 4, 4, 18, 22, 20, 20, 24, 15, 19, 12, 4, 4, 4, 4, 4, 31, 37, 10, 23, 32, 34, 19, 40, 25, 27, 23, 5, 5, 22, 27, 29, 17, 20, 19, 21, 28, 20, 29, 17, 17, 4, 4, 4, 4, 5, 21, 16, 6, 10, 22, 22, 26, 14, 20, 5, 4]
      },
      {
        id: "en-us", name: {"vi": "Tiếng Anh", "en": "English"},
        level: {"vi": "Giọng Mỹ", "en": "American accent"},
        sampleLine: "Never been afraid to die…", lang: "en",
        audioUrl: "assets/audio/en-us.mp3", duration: 8.55,
        peaks: [6, 6, 5, 5, 25, 32, 28, 31, 33, 21, 31, 21, 22, 40, 34, 16, 8, 6, 7, 6, 6, 6, 18, 33, 36, 22, 15, 22, 35, 31, 16, 32, 24, 13, 30, 17, 26, 33, 18, 25, 34, 31, 18, 23, 19, 29, 18, 29, 38, 22, 7, 6, 5, 6, 5, 5, 5, 6, 5, 5, 20, 30, 24, 24, 34, 22, 7, 5, 5, 5, 5, 3]
      },
      {
        id: "ko-basic", name: {"vi": "Tiếng Hàn", "en": "Korean"},
        level: {"vi": "Cơ bản", "en": "Basic"},
        sampleLine: "아니, 저 아니에요. 몰라요.", lang: "ko",
        audioUrl: "assets/audio/ko-basic.mp3", duration: 18.54,
        peaks: [4, 11, 18, 17, 4, 5, 17, 19, 20, 20, 9, 4, 21, 19, 14, 4, 4, 9, 22, 20, 14, 4, 4, 9, 21, 23, 11, 4, 20, 20, 5, 3, 23, 24, 21, 6, 5, 5, 6, 13, 19, 40, 11, 4, 3, 3, 3, 3, 6, 38, 37, 15, 3, 3, 21, 10, 4, 4, 20, 13, 23, 15, 4, 17, 17, 21, 13, 3, 10, 18, 10, 3]
      },
    ],
    sportIcons: ["⚽", "🏸", "🏀", "🏊", "🏓"],
    sports: {
      vi: ["Bóng đá", "Cầu lông", "Bóng rổ", "Bơi lội", "Bóng bàn"],
      en: ["Football", "Badminton", "Basketball", "Swimming", "Table Tennis"]
    }
  },

  ui: {
    vi: {
      navHome: "HOME",
      navBook: "LIÊN HỆ",
      navSpecs: "VỀ TÙNG",
      navWork: "PHIM",
      navVoice: "THỬ GIỌNG",
      navReel: "SHOWREEL",
      coinPrompt: "Muốn biết thêm về tôi:",
      heroKicker: "DIỄN VIÊN ĐIỆN ẢNH · HÀ NỘI",
      flipToComedy: "Lật đồng xu sang chế độ Tưng tửng",
      flipToVillain: "Lật đồng xu sang chế độ Phản diện ngầm",
      specsTitle: "Về Tùng",
      aboutStart: "Tôi là Trần Hoàng Tùng, diễn viên tự do tại Hà Nội. Tháng 6/2026, tôi bắt đầu bước chân vào con đường này. Chỉ có 2 từ diễn tả cho cái nghề này: \“hứng thú\”.",
      aboutRoles: "Tôi thích những nhân vật khiến tôi và cũng như người xem khi thấy trên màn ảnh trong vài giây đầu tiên là nhân vật này thực sự có vai trò gì. Có khi là kẻ bình thường vô hại. Có khi lại là một kẻ tâm thần trong hình hài ngây thơ. Tôi muốn phát triển cả hai kiểu vai phần sáng và phần tối ấy trong mình.",
      portraitCaption: "Chính diện  /  Góc nghiêng",
      portraitAlt: "Trần Hoàng Tùng nhìn thẳng và nghiêng sang phải",
      sportHeading: "Thể thao",
      langHeading: "Thử giọng",
      play: "Phát",
      pause: "Tạm dừng",
      seek: "Tua",
      voiceError: "Không phát được bản thu. Hãy thử lại hoặc mở tệp âm thanh.",
      filmsEyebrow: "HỒ SƠ VAI DIỄN",
      filmsTitle: "Filmography",
      filmsNote: "Vuốt ảnh để xem thêm cảnh phim.",
      director: "Đạo diễn",
      directorPending: "Đang cập nhật",
      production: "Sản xuất",
      watchFilm: "Xem phim",
      watchPending: "Link phim đang cập nhật",
      reelStatus: "Showreel và video tự giới thiệu đang được hoàn thiện.",
      listenLink: "Nghe thử giọng",
      slateReady: "● SẴN SÀNG ON-SET",
      reelEyebrow: "VIDEO & SELF-TAPE",
      reelTitle: "Máy chạy. Tùng bật mode.",
      showreelName: "Showreel tổng hợp",
      showreelSub: "Trích cảnh từ các vai diễn của Trần Hoàng Tùng.",
      introName: "Self-tape tự giới thiệu",
      introSub: "Trần Hoàng Tùng · Hà Nội",
      videoWaiting: "CHỜ BẢN DỰNG CHÍNH THỨC",
      footerEyebrow: "BOOK ME TODAY · HÀ NỘI",
      footerTitle: "Mời Tùng thử vai",
      footerNote: "Tùng nhận lời mời casting phim ngắn, phim điện ảnh, MV và các dự án độc lập.",
      btnEmail: "Gửi email casting",
      btnCall: "Gọi / Zalo",
      btnFb: "Facebook",
      btnCv: "Xem CV một trang"
    },
    en: {
      navHome: "HOME",
      navBook: "CONTACT",
      navSpecs: "ABOUT",
      navWork: "FILMS",
      navVoice: "VOICE",
      navReel: "SHOWREEL",
      coinPrompt: "Get to know Tùng:",
      heroKicker: "FILM ACTOR · HANOI",
      flipToComedy: "Flip the coin for comedy",
      flipToVillain: "Flip the coin for the quiet antagonist",
      specsTitle: "About me",
      aboutStart: "I’m Tung Tran, a freelance actor based in Hanoi. I started out shooting my own comedy sketches for YouTube and began acting in short films in June 2026.",
      aboutRoles: "I love the moment when you need an extra second to work out what a character is thinking. That’s what draws me to both comedy and quietly menacing roles in shorts and feature films.",
      portraitCaption: "Front  /  Profile",
      portraitAlt: "Tran Hoang Tung, front view and right profile",
      sportHeading: "Sports",
      langHeading: "Voice samples",
      play: "Play",
      pause: "Pause",
      seek: "Seek",
      voiceError: "Playback failed. Try again or open the audio file.",
      filmsEyebrow: "SCREEN CREDITS",
      filmsTitle: "Filmography",
      filmsNote: "Swipe through the film stills.",
      director: "Director",
      directorPending: "To be announced",
      production: "Production",
      watchFilm: "Watch film",
      watchPending: "Film link coming soon",
      reelStatus: "The showreel and introduction are in progress.",
      listenLink: "Listen to voice samples",
      slateReady: "● AVAILABLE NOW",
      reelEyebrow: "REELS & SELF-TAPE",
      reelTitle: "Camera on. Tung: locked in.",
      showreelName: "Acting Showreel",
      showreelSub: "Selected scenes featuring Tran Hoang Tung.",
      introName: "Self-tape introduction",
      introSub: "Tran Hoang Tung · Hanoi",
      videoWaiting: "FINAL CUT PENDING",
      footerEyebrow: "BOOK ME TODAY · HANOI",
      footerTitle: "Invite Tung to audition",
      footerNote: "Available for short films, features, music videos & indie shoots.",
      btnEmail: "Email Casting",
      btnCall: "Call / Zalo",
      btnFb: "Facebook",
      btnCv: "Open 1-Page Resume"
    }
  }
};
