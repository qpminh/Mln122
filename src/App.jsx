import React, { useState, useEffect, useRef } from "react";

const CHARACTER_URL = "https://cdn-icons-png.flaticon.com/512/235/235430.png";

const locations = [
  {
    id: 1,
    x: 100,
    y: 490,
    label: "Bắt đầu",
    icon: "🏰",
    type: "start",
    color: "from-blue-400 to-blue-600",
  },
  {
    id: 2,
    x: 280,
    y: 470,
    label: "Định nghĩa",
    icon: "📖",
    type: "content",
    color: "from-green-400 to-green-600",
    title: "Định nghĩa Kinh tế thị trường",
    pages: [
      {
        subtitle: "Khái niệm cơ bản",
        content:
          "Là mô hình do Đảng Cộng sản Việt Nam đề ra.",
      },
      {
        subtitle: "Nguồn gốc ra đời",
        content:
          "Bắt nguồn từ công cuộc đổi mới 1986.Thay thế mô hình kinh tế kế hoạch hóa tập trung trước đây. Dựa trên nhận thức mới: Phát triển sản xuất hàng hóa và thị trường là tất yếu khách quan",
      },
      {
        subtitle: "Bản chất Định hướng XHCN",
        content:
          "Phát triển kinh tế gắn liền với xây dựng chủ nghĩa xã hội. Lấy người dân làm trung tâm, Không theo con đường Tư bản chủ nghĩa.",
      },
    ],
  },
  {
    id: 3,
    x: 450,
    y: 450,
    label: "Đặc trưng cơ bản",
    icon: "🌇",
    type: "content",
    color: "from-amber-400 to-orange-600",
    title: "Đặc trưng của Kinh tế thị trường",
    pages: [
      {
        subtitle: "VẬN HÀNH THEO QUY LUẬT THỊ TRƯỜNG",
        content:
          "Quy luật cung – cầu, cạnh tranh điều tiết nguồn lực. Nhà nước định hướng, quản lý bằng pháp luật & chiến lược.",
      },
      {
        subtitle: " ĐA DẠNG THÀNH PHẦN KINH TẾ",
        content:
          "Hiện trạng: Nhiều thành phần (Nhà nước, tư nhân, nước ngoài...). Vai trò: Kinh tế Nhà nước chủ đạo; tư nhân là động lực phát triển.",
      },
      {
        subtitle: "PHÂN PHỐI CÔNG BẰNG",
        content:
          "Nguyên tắc: Theo lao động, hiệu quả, và đóng góp vốn.Định hướng XHCN: Điều tiết qua phúc lợi, giảm bất bình đẳng — khác TBCN.",
      },
      {
        subtitle: "Phát triển vì con người",
        content:
          "Mục tiêu: Dân giàu, nước mạnh, dân chủ, công bằng, văn minh. Trọng tâm: Phát triển toàn diện con người, không để ai bị bỏ lại phía sau.",
      },
      {
        subtitle: "KINH TẾ THỊ TRƯỜNG HIỆN ĐẠI & HỘI NHẬP",
        content:
          "Bản chất: Nền kinh tế hiện đại, theo chuẩn mực quốc tế. Xu hướng: Tiếp cận kinh tế số, kinh tế xanh, phát triển bền vững. Định hướng: Hội nhập sâu rộng, gắn với lợi ích quốc gia - dân tộc.",
      },
    ],
  },
  {
    id: 4,
    x: 650,
    y: 440,
    label: "Quan hệ lợi ích",
    icon: "⚖️",
    type: "content",
    color: "from-purple-400 to-purple-600",
    title: "Quan hệ Lợi ích",
    pages: [
      {
        subtitle: "Hài Hòa Lợi Ích Cốt Lõi",
        content:
          "Mối quan hệ: Nhà nước - Doanh nghiệp - Người lao động. Nguyên tắc: Hài hòa, cùng hưởng thành quả phát triển tương xứng với đóng góp.",
      },
      {
        subtitle: "Định Hướng & Điều Tiết Của Nhà Nước",
        content:
          "Các thành phần kinh tế vận hành theo quy luật thị trường.Vai trò Nhà nước: Định hướng, điều tiết để ngăn ngừa xung đột, bảo đảm ổn định xã hội.",
      },
      {
        subtitle: " Kết Hợp Hài Hòa Các Cấp Độ Lợi Ích",
        content:
          "Lợi ích tập thể, quốc gia là mục tiêu cao nhất. Vẫn tôn trọng và bảo vệ lợi ích chính đáng của cá nhân và nhóm xã hội.",
      },
    ],
  },
  {
    id: 5,
    x: 900,
    y: 380,
    label: "Tóm tắt",
    icon: "📋",
    type: "content",
    color: "from-violet-400 to-violet-600",
    title: "Tóm tắt Kiến thức",
    pages: [
      {
        subtitle: "Bước Phát Triển Lý Luận Quan Trọng",
        content:
          "Là thành quả của tư duy đổi mới, phù hợp với thực tiễn Việt Nam và xu thế thời đại. Không phải sự gán ghép cơ học giữa KTTT và CNXH.",
      },
      {
        subtitle: "Giải Quyết Hài Hòa Các Mối Quan Hệ Lớn",
        content:
          "Kinh tế & Xã hội: Giữa tăng trưởng kinh tế và công bằng xã hội. Phát triển & Bền vững: Giữa tốc độ và tính bền vững.Hội nhập & Độc lập: Giữa chủ động hội nhập và giữ vững chủ quyền quốc gia.",
      },
    ],
  },
  {
    id: 6,
    x: 710,
    y: 300,
    label: "Quiz 1",
    icon: "🔮",
    type: "quiz",
    color: "from-rose-400 to-rose-600",
    quizzes: [
      {
        question: "KTTHĐHXHCN của Việt Nam được hình thành từ năm nào?",
        options: ["1975", "1981", "1986", "1992"],
        correct: 2, // Đáp án đúng là C (1986)
        explanation:
          "Kinh tế thị trường định hướng XHCN của Việt Nam được hình thành từ năm 1986.",
      },
      {
        question:
          "Đặc trưng nào thể hiện rõ nhất sự khác biệt giữa KTTHĐHXHCN và kinh tế thị trường tư bản chủ nghĩa?",
        options: [
          "Cùng vận hành theo quy luật cung cầu",
          "Đều dựa trên sở hữu tư nhân về tư liệu sản xuất",
          "Gắn tăng trưởng kinh tế với công bằng và tiến bộ xã hội",
          "Tập trung tuyệt đối vào lợi nhuận",
        ],
        correct: 2, // Đáp án đúng là C
        explanation:
          "Sự khác biệt giữa KTTHĐHXHCN và kinh tế thị trường tư bản chủ nghĩa là KTTHĐHXHCN gắn tăng trưởng kinh tế với công bằng và tiến bộ xã hội.",
      },
      {
        question:
          "Trong quá trình phát triển KTTHĐHXHCN, Nhà nước Việt Nam cần làm gì để đảm bảo vai trò chủ đạo của kinh tế nhà nước?",
        options: [
          "Độc quyền hóa toàn bộ các lĩnh vực sản xuất",
          "Phát triển doanh nghiệp Nhà nước trong lĩnh vực then chốt, kết hợp kinh tế tư nhân",
          "Loại bỏ hoàn toàn yếu tố tư nhân ra khỏi nền kinh tế",
          "Giới hạn cạnh tranh bằng chính sách bao cấp",
        ],
        correct: 1, // Đáp án đúng là B
        explanation:
          "Nhà nước Việt Nam cần phát triển doanh nghiệp Nhà nước trong các lĩnh vực then chốt, kết hợp với kinh tế tư nhân để đảm bảo vai trò chủ đạo của kinh tế nhà nước.",
      },
      {
        question:
          "Khi nền kinh tế xuất hiện tình trạng chênh lệch giàu nghèo tăng cao, biện pháp nào phù hợp với định hướng XHCN?",
        options: [
          "Tăng thuế thu nhập và mở rộng chính sách an sinh xã hội",
          "Tự do hóa hoàn toàn thị trường",
          "Giảm đầu tư vào phúc lợi xã hội",
          "Tập trung phát triển doanh nghiệp nước ngoài",
        ],
        correct: 0, // Đáp án đúng là A
        explanation:
          "Trong tình trạng chênh lệch giàu nghèo tăng cao, biện pháp phù hợp là tăng thuế thu nhập và mở rộng chính sách an sinh xã hội để giảm sự bất bình đẳng.",
      },
      {
        question:
          "Theo bạn, đâu là ý nghĩa lý luận và thực tiễn lớn nhất của việc Việt Nam lựa chọn mô hình KTTHĐHXHCN?",
        options: [
          "Đảm bảo ổn định chính trị, phát triển kinh tế gắn với công bằng xã hội và hội nhập quốc tế",
          "Mở rộng thị trường xuất khẩu và thu hút đầu tư nước ngoài thuần túy",
          "Chuyển đổi sang cơ chế thị trường tư bản chủ nghĩa",
          "Giảm sự can thiệp của Nhà nước vào nền kinh tế",
        ],
        correct: 0, // Đáp án đúng là A
        explanation:
          "Việc Việt Nam lựa chọn mô hình KTTHĐHXHCN đảm bảo ổn định chính trị, phát triển kinh tế gắn với công bằng xã hội và hội nhập quốc tế.",
      },
    ],
  },
  {
    id: 7,
    x: 450,
    y: 290,
    label: "Áp dụng tại VN",
    icon: "🇻🇳",
    type: "content",
    color: "from-cyan-400 to-cyan-600",
    title: "Áp dụng tại Việt Nam",
    pages: [
      {
        subtitle: "Quan hệ quản lý nền kinh tế",
        content:
          "Kinh tế nhà nước, tập thể, tư nhân, FDI (Đầu tư trực tiếp nước ngoài). Kinh tế Nhà nước giữ vai trò chủ đạo trong các lĩnh vực then chốt.",
      },
      {
        subtitle: "Quan hệ sở hữu và thành phần kinh tế",
        content:
          "Theo cơ chế thị trường. Có sự định hướng và quản lý của Nhà nước.",
      },
      {
        subtitle: "Quan hệ phân phối",
        content:
          "Theo kết quả lao động & hiệu quả kinh tế. Có điều tiết để đảm bảo công bằng.",
      },
      {
        subtitle: "Mục Tiêu Phát Triển",
        content:
          "Lấy con người làm trung tâm.Hướng tới \"Dân giàu, nước mạnh, dân chủ, công bằng, văn minh\".",
      },
      {
        subtitle: " Quan hệ gắn tăng trưởng kinh tế  với công bằng xã hội",
        content:
          "Chủ động hội nhập quốc tế. Phát triển kinh tế số, kinh tế xanh.",
      },
    ],
  },
  {
    id: 8,
    x: 280,
    y: 150,
    label: "Ví dụ thực tiễn",
    icon: "💼",
    type: "content",
    color: "from-teal-400 to-teal-600",
    title: "Ví dụ Thực tiễn",
    pages: [
      {
        subtitle: "Vai Trò Chủ Đạo",
        content:
          "Các doanh nghiệp nhà nước nẵm giữ các ngành then chốt, đảm bảo an ninh năng lượng quốc gia.",
      },
      {
        subtitle: "Kinh Tế Tư Nhân",
        content:
          "Vingroup, Hòa Phát,... - Động lực tăng trưởng, tạo việc làm.",
      },
      {
        subtitle: "Công Bằng Xã Hội",
        content:
          "Bảo hiểm y tế, Giáo dục công - Chia sẻ thành quả phát triển.",
      },
       {
        subtitle: "Bảo Vệ Lợi Ích Quốc Gia",
        content:
          "Kiểm soát lĩnh vực nhạy cảm - Giữ vững chủ quyền khi hội nhập.",
      },
    ],
  },
  {
    id: 9,
    x: 520,
    y: 130,
    label: "Quiz 2",
    icon: "🎯",
    type: "quiz",
    color: "from-orange-400 to-orange-600",
    quizzes: [
      {
        question:
          "Chính sách nào của Việt Nam giúp bảo vệ chủ quyền, an ninh thông tin và năng lượng trong bối cảnh kinh tế thị trường định hướng XHCN?",
        options: [
          "Mở cửa hoàn toàn cho đầu tư nước ngoài",
          "Chỉ bảo vệ các lĩnh vực quan trọng liên quan đến an ninh quốc gia",
          "Ưu tiên bảo vệ chủ quyền, an ninh thông tin, năng lượng, và kiểm soát các lĩnh vực nhạy cảm",
          "Thực hiện tự do hóa tất cả các ngành công nghiệp",
        ],
        correct: 2, // Đáp án đúng: C
        explanation:
          "Chính sách của Việt Nam ưu tiên bảo vệ chủ quyền, an ninh thông tin, năng lượng và kiểm soát các lĩnh vực nhạy cảm để đảm bảo quyền tự chủ quốc gia trong nền kinh tế mở.",
      },
      {
        question:
          "Tại sao sinh viên cần đóng góp vào sự phát triển của mô hình kinh tế thị trường định hướng xã hội chủ nghĩa?",
        options: [
          "Để tìm kiếm lợi nhuận cá nhân mà không cần quan tâm đến cộng đồng",
          "Để tăng trưởng nhanh nhất mà không cần lo lắng về công bằng xã hội",
          "Để góp phần nâng cao chất lượng nguồn nhân lực quốc gia và thúc đẩy sự phát triển bền vững",
          "Để tập trung vào học tập mà không cần tham gia vào các hoạt động xã hội",
        ],
        correct: 2, // Đáp án đúng: C
        explanation:
          "Sinh viên là lực lượng trí thức trẻ, chủ động tiếp thu tri thức mới, sáng tạo, và đóng góp vào nâng cao chất lượng nguồn nhân lực quốc gia, thúc đẩy phát triển bền vững.",
      },
      {
        question:
          "Khi Việt Nam khuyến khích phát triển kinh tế tư nhân song song với kinh tế nhà nước, điều này thể hiện điều gì?",
        options: [
          "Sự phụ thuộc hoàn toàn vào doanh nghiệp tư nhân",
          "Tinh thần hợp tác, cạnh tranh bình đẳng giữa các thành phần kinh tế",
          "Xu hướng tư nhân hóa toàn bộ nền kinh tế",
          "Giảm vai trò của khu vực nhà nước",
        ],
        correct: 1, // Đáp án đúng: B
        explanation:
          "Khuyến khích phát triển kinh tế tư nhân song song với kinh tế nhà nước thể hiện tinh thần hợp tác và cạnh tranh bình đẳng giữa các thành phần kinh tế.",
      },
      {
        question:
          "Một sinh viên muốn vừa phát triển bản thân vừa đóng góp cho sự phát triển xã hội, hành động nào phù hợp nhất với định hướng XHCN?",
        options: [
          "Tập trung học và làm việc vì thu nhập cá nhân",
          "Chỉ tham gia vào các hoạt động kinh tế mà không quan tâm môi trường",
          "Học tập, sáng tạo, khởi nghiệp gắn với trách nhiệm xã hội và phát triển bền vững",
          "Ưu tiên lợi nhuận cá nhân, không cần gắn với trách nhiệm cộng đồng",
        ],
        correct: 2, // Đáp án đúng: C
        explanation:
          "Hành động phù hợp là học tập, sáng tạo và khởi nghiệp gắn với trách nhiệm xã hội và phát triển bền vững, phù hợp với định hướng XHCN.",
      },
      {
        question:
          "Theo quan điểm của bạn, đâu là ý nghĩa thực tiễn của việc phát triển mô hình KTTHĐHXHCN tại Việt Nam trong thời kỳ hội nhập?",
        options: [
          "Giúp Việt Nam hòa nhập kinh tế toàn cầu nhưng vẫn giữ được bản sắc và chủ quyền quốc gia",
          "Áp dụng máy móc mô hình kinh tế tư bản",
          "Giảm vai trò của Nhà nước để cạnh tranh tự do hơn",
          "Chỉ tập trung phát triển khu vực tư nhân",
        ],
        correct: 0, // Đáp án đúng: A
        explanation:
          "Mô hình KTTHĐHXHCN giúp Việt Nam hòa nhập với nền kinh tế toàn cầu nhưng vẫn giữ được bản sắc và chủ quyền quốc gia, phát triển kinh tế gắn với công bằng xã hội.",
      },
    ],
  },
  {
    id: 10,
    x: 750,
    y: 120,
    label: "Liên hệ cá nhân",
    icon: "👤",
    type: "content",
    color: "from-indigo-400 to-indigo-600",
    title: "Liên hệ Thực tế Cá nhân",
    pages: [
      {
        subtitle: "NÂNG CAO NĂNG LỰC BẢN THÂN",
        content:
          "Chủ động tiếp thu tri thức, công nghệ mới. Góp phần nâng cao chất lượng nguồn nhân lực quốc gia.",
      },
      {
        subtitle: "KHỞI NGHIỆP & SÁNG TẠO",
        content:
          "Tham gia khởi nghiệp, phát triển doanh nghiệp. Kết hợp hiệu quả kinh tế với trách nhiệm xã hội.",
      },
      {
        subtitle: "SỐNG VÀ LÀM VIỆC CÓ TRÁCH NHIỆM",
        content:
          "Học tập, làm việc tích cực, chính trực. Nâng cao ý thức bảo vệ môi trường, chia sẻ tri thức. Góp phần thúc đẩy phát triển bền vững.",
      },
    ],
  },
  {
    id: 11,
    x: 1000,
    y: 100,
    label: "Kết thúc",
    icon: "🎓",
    type: "end",
    color: "from-pink-400 to-pink-600",
    title: "Hoàn thành Hành trình!",
    pages: [
      {
        subtitle: "Chúc mừng",
        content:
          "Chúc mừng bạn đã hoàn thành hành trình tìm hiểu về Kinh tế thị trường định hướng xã hội chủ nghĩa!",
      },
      {
        subtitle: "Áp dụng kiến thức",
        content:
          "Hãy áp dụng kiến thức vào thực tế cuộc sống, góp phần xây dựng nền kinh tế phát triển bền vững.",
      },
      {
        subtitle: "Lan tỏa giá trị",
        content:
          "Chia sẻ kiến thức với mọi người xung quanh, cùng nhau lan tỏa giá trị tích cực cho cộng đồng và xã hội.",
      },
    ],
  },
];

export default function App() {
  const [gameState, setGameState] = useState("book");
  const [bookOpen, setBookOpen] = useState(0);
  const [pos, setPos] = useState({ x: 100, y: 490 });
  const [target, setTarget] = useState(null);
  const [contentView, setContentView] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const animationRef = useRef(null);
  const [quizResult, setQuizResult] = useState(null);
  const [isMoving, setIsMoving] = useState(false);
  const [visitedLocations, setVisitedLocations] = useState([1]);
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [totalScore, setTotalScore] = useState(0);
  const [quizAttempts, setQuizAttempts] = useState({});

  const handleMouseMove = (e) => {
    if (gameState !== "book") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const centerX = rect.width / 2;

    if (x > centerX) {
      const openAmount = Math.min(180, ((x - centerX) / centerX) * 180);
      setBookOpen(openAmount);
    } else {
      setBookOpen(0);
    }
  };

  const handleMouseLeave = () => {
    if (gameState === "book") {
      setBookOpen(0);
    }
  };

  const handleBookClick = () => {
    if (bookOpen > 150) {
      setGameState("opening");
      setTimeout(() => setGameState("game"), 800);
    }
  };

  useEffect(() => {
    if (!target || !isMoving) return;

    const animate = () => {
      setPos((prev) => {
        const dx = target.x - prev.x;
        const dy = target.y - prev.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 2) {
          setIsMoving(false);
          setTarget(null);

          setTimeout(() => {
            if (
              selectedLocation?.type === "content" ||
              selectedLocation?.type === "end"
            ) {
              setContentView("content");
            }
            if (selectedLocation?.type === "quiz") {
              setContentView("quiz");
            }
          }, 100);

          return target;
        }

        const speed = Math.max(3, distance * 0.08);
        return {
          x: prev.x + (dx / distance) * speed,
          y: prev.y + (dy / distance) * speed,
        };
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [target, isMoving, selectedLocation]);

  const moveToLocation = (loc) => {
    if (isMoving || contentView) return;
    setSelectedLocation(loc);
    setTarget({ x: loc.x, y: loc.y });
    setIsMoving(true);
    setCurrentQuizIndex(0);
    setCurrentPageIndex(0);
    setShowExplanation(false);
    if (!visitedLocations.includes(loc.id)) {
      setVisitedLocations([...visitedLocations, loc.id]);
    }
  };

  const handleQuizAnswer = (idx) => {
    const currentQuiz = selectedLocation.quizzes[currentQuizIndex];
    const correct = idx === currentQuiz.correct;
    setQuizResult(correct);
    setShowExplanation(true);

    if (correct) {
      setTotalScore(totalScore + 10);
    }

    const attemptKey = `${selectedLocation.id}-${currentQuizIndex}`;
    setQuizAttempts({
      ...quizAttempts,
      [attemptKey]: (quizAttempts[attemptKey] || 0) + 1,
    });

    setTimeout(() => {
      setQuizResult(null);
      setShowExplanation(false);

      if (correct && currentQuizIndex < selectedLocation.quizzes.length - 1) {
        setCurrentQuizIndex(currentQuizIndex + 1);
      } else if (
        correct &&
        currentQuizIndex === selectedLocation.quizzes.length - 1
      ) {
        setTimeout(() => {
          setContentView(null);
          setSelectedLocation(null);
          setCurrentQuizIndex(0);
        }, 1000);
      }
    }, 3000);
  };

  const nextPage = () => {
    if (currentPageIndex < selectedLocation.pages.length - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const prevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };

  const closeContent = () => {
    setContentView(null);
    setSelectedLocation(null);
    setQuizResult(null);
    setCurrentQuizIndex(0);
    setCurrentPageIndex(0);
    setShowExplanation(false);
  };

  const resetGame = () => {
    setPos({ x: 100, y: 490 });
    setVisitedLocations([1]);
    setTotalScore(0);
    setQuizAttempts({});
    setContentView(null);
    setSelectedLocation(null);
    setCurrentQuizIndex(0);
    setCurrentPageIndex(0);
  };

  if (gameState === "book") {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-teal-950 via-cyan-950 to-emerald-950 flex items-center justify-center overflow-hidden relative">
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full animate-pulse"
              style={{
                width: Math.random() * 4 + 1 + "px",
                height: Math.random() * 4 + 1 + "px",
                left: Math.random() * 100 + "%",
                top: Math.random() * 100 + "%",
                animationDelay: Math.random() * 3 + "s",
                animationDuration: Math.random() * 2 + 2 + "s",
                opacity: Math.random() * 0.5 + 0.3,
              }}
            ></div>
          ))}
        </div>

        {/* <div className="text-center mb-32 z-10">
          <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-200 mb-8 animate-pulse drop-shadow-2xl">
            ✨ Kéo để Mở Cuốn Sách Cổ ✨
          </div>
          <p className="text-cyan-300 text-xl font-medium">
            Di chuyển chuột từ giữa sang phải →
          </p>
        </div> */}

        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleBookClick}
          className="absolute bottom-20 cursor-pointer select-none"
          style={{
            perspective: "2000px",
            perspectiveOrigin: "center center",
          }}
        >
          <div className="relative w-[600px] h-[400px]">
            <div
              className="absolute left-0 top-0 w-[300px] h-[400px] bg-gradient-to-br from-amber-100 via-yellow-50 to-amber-200 rounded-l-3xl shadow-2xl border-l-8 border-y-8 border-amber-800 origin-right transition-all duration-500"
              style={{
                transform: `rotateY(0deg)`,
                boxShadow:
                  "inset 0 0 50px rgba(0,0,0,0.1), -20px 0 60px rgba(0,0,0,0.5)",
              }}
            >
              <div className="absolute inset-8 border-4 border-amber-400/40 rounded-lg" />
              <div className="flex flex-col items-center justify-center h-full p-8">
                <div className="text-7xl mb-4">📜</div>
                <p className="text-amber-900 text-sm font-serif leading-relaxed text-center italic">
                  "Kinh tế thị trường định hướng xã hội chủ nghĩa và các quan hệ
                  lợi ích kinh tế ở Việt Nam"
                </p>
              </div>
            </div>

            <div
              className="absolute right-0 top-0 w-[300px] h-[400px] bg-gradient-to-br from-teal-600 via-cyan-700 to-teal-900 rounded-r-3xl shadow-2xl border-r-8 border-y-8 border-teal-800 origin-left transition-all duration-500"
              style={{
                transform: `rotateY(${bookOpen}deg)`,
                boxShadow:
                  "inset 0 0 50px rgba(0,0,0,0.1), 20px 0 60px rgba(0,0,0,0.5)",
                backfaceVisibility: "hidden",
              }}
            >
              <div className="absolute inset-8 border-4 border-teal-500/30 rounded-lg" />
              <div className="flex flex-col items-center justify-center h-full p-8">
                <div className="text-6xl mb-4 animate-bounce">🗺️</div>
                <h1 className="text-3xl font-bold text-teal-100 mb-2 font-serif drop-shadow-lg">
                  Hành trình
                </h1>
                <h2 className="text-2xl font-bold text-cyan-200 font-serif mb-4 drop-shadow-lg">
                  Khám phá
                </h2>
                <p className="text-teal-300 text-sm text-center italic">
                  Kéo để tiết lộ hành trình →
                </p>
              </div>
            </div>

            <div
              className="absolute right-0 top-0 w-[300px] h-[400px] bg-gradient-to-bl from-amber-100 via-yellow-50 to-amber-200 rounded-r-3xl shadow-2xl border-r-8 border-y-8 border-amber-800 origin-left transition-all duration-500"
              style={{
                transform: `rotateY(${bookOpen - 180}deg)`,
                boxShadow:
                  "inset 0 0 50px rgba(0,0,0,0.1), 20px 0 60px rgba(0,0,0,0.5)",
                backfaceVisibility: "hidden",
              }}
            >
              <div className="absolute inset-8 border-4 border-amber-400/40 rounded-lg" />
              <div className="flex flex-col items-center justify-center h-full p-8">
                <div className="text-6xl mb-4">🗺️</div>
                <h1 className="text-3xl font-bold text-amber-900 mb-2 font-serif">
                  Economic
                </h1>
                <h2 className="text-2xl font-bold text-amber-800 font-serif">
                  Adventure
                </h2>
                {bookOpen > 150 && (
                  <div className="mt-6 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white font-bold rounded-full animate-bounce shadow-lg text-sm">
                    Nhấn để Vào →
                  </div>
                )}
              </div>
            </div>

            <div
              className="absolute left-1/2 top-0 w-4 h-[400px] bg-gradient-to-b from-teal-900 via-cyan-800 to-teal-900 -translate-x-1/2 z-10"
              style={{
                boxShadow: "0 0 20px rgba(0,0,0,0.8)",
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (gameState === "opening") {
    return (
      <div className="w-full h-screen bg-gradient-to-br from-teal-950 via-cyan-950 to-emerald-950 flex items-center justify-center overflow-hidden">
        <div
          className="text-8xl animate-pulse"
          style={{
            animation: "zoomIn 0.8s ease-out",
          }}
        >
          ✨
        </div>
        <style>{`
          @keyframes zoomIn {
            from {
              transform: scale(0);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-br from-slate-900 via-teal-950 to-cyan-950 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(20,184,166,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(6,182,212,0.15),transparent_50%)]" />
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 3 + 1 + "px",
              height: Math.random() * 3 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: Math.random() * 5 + "s",
              opacity: Math.random() * 0.4 + 0.2,
            }}
          />
        ))}
      </div>

      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-700 ${
          contentView
            ? "opacity-20 blur-sm scale-95"
            : "opacity-100 blur-0 scale-100"
        }`}
      >
        <div className="relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 z-10">
            <div className="bg-gradient-to-r from-teal-600 via-cyan-600 to-emerald-600 min-w-[700px] px-12 py-5 rounded-full shadow-2xl border-4 border-teal-400/50 backdrop-blur-xl">
              <h2 className="text-3xl font-bold text-white drop-shadow-2xl flex items-center gap-3 justify-center">
                <span className="text-4xl">🗺️</span>
                <span className="text-base">
                  Kinh tế thị trường định hướng XHCN và quan hệ lợi ích
                </span>
                <span className="text-4xl">✨</span>
              </h2>
            </div>
          </div>

          <div className="relative w-[1100px] h-[550px] rounded-[40px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.8)] border-8 border-teal-600/50 backdrop-blur-xl">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-rose-100">
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6TTI0IDQyYzMuMzEgMCA2IDIuNjkgNiA2cy0yLjY5IDYtNiA2LTYtMi42OS02LTYgMi42OS02IDYtNnoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSIyIiBvcGFjaXR5PSIuMSIvPjwvZz48L3N2Zz4=')]" />
            </div>

            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient
                  id="pathGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.6" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {locations.slice(0, -1).map((loc, i) => {
                const nextLoc = locations[i + 1];
                const visited = visitedLocations.includes(nextLoc.id);
                return (
                  <line
                    key={i}
                    x1={loc.x}
                    y1={loc.y}
                    x2={nextLoc.x}
                    y2={nextLoc.y}
                    stroke={visited ? "url(#pathGradient)" : "#cbd5e1"}
                    strokeWidth="4"
                    strokeDasharray={visited ? "0" : "10,5"}
                    filter={visited ? "url(#glow)" : "none"}
                    style={{
                      transition: "all 0.5s ease",
                    }}
                  />
                );
              })}
            </svg>

            <div
              className="absolute z-30 transition-all duration-100 ease-linear"
              style={{
                left: pos.x - 35,
                top: pos.y - 35,
                transform: isMoving ? "scale(1.2)" : "scale(1)",
              }}
            >
              <div className="relative w-[70px] h-[70px]">
                {isMoving && (
                  <>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 animate-ping opacity-75" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 to-teal-400 animate-pulse opacity-50" />
                  </>
                )}
                <img
                  src={CHARACTER_URL}
                  alt="character"
                  className="relative w-full h-full drop-shadow-2xl"
                  style={{
                    filter:
                      "drop-shadow(0 8px 16px rgba(20, 184, 166, 0.6)) drop-shadow(0 0 20px rgba(20, 184, 166, 0.4))",
                  }}
                />
              </div>
            </div>

            {locations.map((loc) => {
              const visited = visitedLocations.includes(loc.id);
              const isActive = selectedLocation?.id === loc.id;

              return (
                <div
                  key={loc.id}
                  className="absolute z-20"
                  style={{
                    left: loc.x - 70,
                    top: loc.y - 90,
                  }}
                >
                  <button
                    onClick={() => moveToLocation(loc)}
                    disabled={isMoving || contentView}
                    className={`relative flex flex-col items-center transition-all duration-300 ${
                      isMoving || contentView
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer hover:scale-125 hover:-translate-y-2"
                    }`}
                  >
                    <div
                      className={`relative w-20 h-20 rounded-full bg-gradient-to-br ${
                        loc.color
                      } shadow-2xl border-4 border-white flex items-center justify-center mb-2 transition-all duration-300 ${
                        visited ? "shadow-[0_0_30px_rgba(20,184,166,0.6)]" : ""
                      } ${isActive ? "animate-pulse" : ""}`}
                    >
                      {visited && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 animate-ping opacity-30" />
                      )}
                      <span className="text-4xl relative z-10">{loc.icon}</span>
                    </div>

                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-2 rounded-full shadow-xl border-2 border-teal-400/50 backdrop-blur-sm">
                      <span className="text-white font-bold text-sm whitespace-nowrap drop-shadow-lg">
                        {loc.label}
                      </span>
                    </div>

                    {visited && loc.type !== "start" && (
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center border-2 border-white shadow-lg">
                        <span className="text-white text-lg">✓</span>
                      </div>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex gap-4">
            <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-3 rounded-full shadow-xl border-2 border-teal-400/50 backdrop-blur-xl">
              <p className="text-white font-bold flex items-center gap-3">
                <span className="text-2xl">📍</span>
                <span>
                  Tiến độ: {visitedLocations.length} / {locations.length}
                </span>
                <span className="text-2xl">✨</span>
              </p>
            </div>
            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-3 rounded-full shadow-xl border-2 border-teal-400/50 backdrop-blur-xl">
              <p className="text-white font-bold flex items-center gap-3">
                <span className="text-2xl">🏆</span>
                <span>Điểm: {totalScore}</span>
              </p>
            </div>
            <button
              onClick={resetGame}
              className="bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-500 hover:to-pink-500 px-8 py-3 rounded-full shadow-xl border-2 border-red-400/50 backdrop-blur-xl transition-all hover:scale-110"
            >
              <p className="text-white font-bold flex items-center gap-2">
                <span>Reset</span>
              </p>
            </button>
          </div>
        </div>
      </div>

      {contentView === "content" &&
        (selectedLocation?.type === "content" ||
          selectedLocation?.type === "end") && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="relative max-w-2xl w-full"
              style={{
                animation: "modalSlide 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              <div className="relative bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.9)] border-4 border-teal-500/50 backdrop-blur-2xl overflow-hidden">
                <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-teal-500/20 to-transparent rounded-br-full" />
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-teal-500/20 to-transparent rounded-tl-full" />

                <div className="relative p-6">
                  <div className="flex items-start justify-between mb-4 pb-3 border-b-2 border-teal-500/30">
                    <div className="flex items-center gap-2">
                      <div
                        className={`text-3xl p-2 rounded-lg bg-gradient-to-br ${selectedLocation.color} shadow-xl`}
                      >
                        {selectedLocation.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-teal-400 mb-1">
                          {selectedLocation.type === "end"
                            ? "HOÀN THÀNH"
                            : "KHÁM PHÁ"}
                        </div>
                        <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-200">
                          {selectedLocation.title}
                        </h2>
                      </div>
                    </div>
                    <button
                      onClick={closeContent}
                      className="text-teal-300 hover:text-teal-200 text-3xl font-bold transition-colors hover:rotate-90 duration-300"
                    >
                      ×
                    </button>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-teal-300 text-xs font-bold">
                        Trang
                      </span>
                      <span className="text-teal-300 text-xs font-bold">
                        {currentPageIndex + 1} / {selectedLocation.pages.length}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border-2 border-teal-500/30">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
                        style={{
                          width: `${
                            ((currentPageIndex + 1) /
                              selectedLocation.pages.length) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-xl p-4 mb-4 border-3 border-amber-300/50 shadow-inner min-h-[200px]">
                    <h3 className="text-teal-700 text-lg font-bold mb-3 flex items-center gap-2">
                      <span className="text-2xl">📌</span>
                      {selectedLocation.pages[currentPageIndex].subtitle}
                    </h3>
                    <p className="text-gray-800 leading-relaxed text-base font-medium">
                      {selectedLocation.pages[currentPageIndex].content}
                    </p>
                  </div>

                  {selectedLocation.type === "end" &&
                    currentPageIndex === selectedLocation.pages.length - 1 && (
                      <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border-3 border-green-400 rounded-xl p-4 mb-4">
                        <div className="text-center">
                          <div className="text-5xl mb-2">🎊</div>
                          <p className="text-green-300 text-xl font-bold mb-2">
                            Chúc mừng!
                          </p>
                          <p className="text-green-200 text-base">
                            Tổng điểm:{" "}
                            <span className="font-bold text-xl">
                              {totalScore}
                            </span>{" "}
                            điểm
                          </p>
                          <p className="text-green-200 text-sm mt-1">
                            Đã thăm: {visitedLocations.length}/
                            {locations.length} địa điểm
                          </p>
                        </div>
                      </div>
                    )}

                  <div className="flex justify-between items-center gap-2">
                    <button
                      onClick={prevPage}
                      disabled={currentPageIndex === 0}
                      className="group relative bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-full font-bold text-base shadow-2xl transition-all duration-300 hover:scale-105 border-3 border-teal-400"
                    >
                      <span className="flex items-center gap-1">
                        <span className="text-lg group-hover:-translate-x-1 transition-transform">
                          ←
                        </span>
                        Trước
                      </span>
                    </button>

                    <button
                      onClick={closeContent}
                      className="group relative bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-500 hover:to-slate-600 text-white px-6 py-2.5 rounded-full font-bold text-base shadow-2xl transition-all duration-300 hover:scale-105 border-3 border-slate-400"
                    >
                      Đóng
                    </button>

                    {selectedLocation.type === "end" &&
                    currentPageIndex === selectedLocation.pages.length - 1 ? (
                      <button
                        onClick={() => {
                          closeContent();
                          resetGame();
                        }}
                        className="group relative bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-4 py-2.5 rounded-full font-bold text-base shadow-2xl transition-all duration-300 hover:scale-105 border-3 border-green-400"
                      >
                        <span className="flex items-center gap-1">
                          Chơi lại
                        </span>
                      </button>
                    ) : (
                      <button
                        onClick={nextPage}
                        disabled={
                          currentPageIndex === selectedLocation.pages.length - 1
                        }
                        className="group relative bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 disabled:opacity-30 disabled:cursor-not-allowed text-white px-4 py-2.5 rounded-full font-bold text-base shadow-2xl transition-all duration-300 hover:scale-105 border-3 border-teal-400"
                      >
                        <span className="flex items-center gap-1">
                          Tiếp
                          <span className="text-lg group-hover:translate-x-1 transition-transform">
                            →
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      {contentView === "quiz" && selectedLocation?.type === "quiz" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="relative max-w-2xl w-full"
            style={{
              animation: "modalSlide 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            <div className="relative bg-gradient-to-br from-teal-900 via-cyan-900 to-emerald-900 rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.9)] border-4 border-cyan-500/50 backdrop-blur-2xl overflow-hidden">
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-white rounded-full animate-pulse"
                    style={{
                      width: Math.random() * 2 + 1 + "px",
                      height: Math.random() * 2 + 1 + "px",
                      left: Math.random() * 100 + "%",
                      top: Math.random() * 100 + "%",
                      animationDelay: Math.random() * 2 + "s",
                      animationDuration: Math.random() * 3 + 2 + "s",
                    }}
                  />
                ))}
              </div>

              <div className="relative p-6">
                <div className="flex items-start justify-between mb-4 pb-3 border-b-2 border-cyan-500/30">
                  <div className="flex items-center gap-2">
                    <div className="text-3xl p-2 rounded-lg bg-gradient-to-br from-teal-600 to-cyan-600 shadow-xl">
                      🔮
                    </div>
                    <div>
                      <div className="text-xs font-bold text-cyan-400 mb-1">
                        CÂU {currentQuizIndex + 1}/
                        {selectedLocation.quizzes.length}
                      </div>
                      <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-teal-200 to-cyan-200">
                        Kiểm tra kiến thức
                      </h2>
                    </div>
                  </div>
                  <button
                    onClick={closeContent}
                    className="text-cyan-300 hover:text-cyan-200 text-3xl font-bold transition-colors hover:rotate-90 duration-300"
                  >
                    ×
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between mb-1">
                    <span className="text-cyan-300 text-xs font-bold">
                      Tiến độ
                    </span>
                    <span className="text-cyan-300 text-xs font-bold">
                      {currentQuizIndex + 1} / {selectedLocation.quizzes.length}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-teal-950 rounded-full overflow-hidden border-2 border-cyan-500/30">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
                      style={{
                        width: `${
                          ((currentQuizIndex + 1) /
                            selectedLocation.quizzes.length) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl p-4 mb-4 border-3 border-cyan-300/50 shadow-inner">
                  <p className="text-gray-900 text-base font-bold text-center leading-relaxed">
                    {selectedLocation.quizzes[currentQuizIndex].question}
                  </p>
                </div>

                <div className="space-y-2 mb-4">
                  {selectedLocation.quizzes[currentQuizIndex].options.map(
                    (opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuizAnswer(i)}
                        disabled={quizResult !== null}
                        className="group w-full bg-gradient-to-r from-teal-100 to-cyan-100 hover:from-teal-200 hover:to-cyan-200 text-gray-900 font-bold rounded-lg py-3 px-4 transition-all duration-300 disabled:opacity-50 border-3 border-cyan-300/50 hover:scale-[1.02] hover:shadow-xl text-left relative overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center text-sm">
                          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center text-white font-bold mr-3 text-sm flex-shrink-0">
                            {String.fromCharCode(65 + i)}
                          </span>
                          {opt}
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                      </button>
                    )
                  )}
                </div>

                {quizResult !== null && (
                  <div
                    className={`text-center p-4 rounded-xl mb-4 border-3 ${
                      quizResult
                        ? "bg-gradient-to-br from-emerald-500/20 to-green-500/20 border-emerald-400"
                        : "bg-gradient-to-br from-red-500/20 to-rose-500/20 border-red-400"
                    }`}
                    style={{
                      animation:
                        "resultBounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
                    }}
                  >
                    <div
                      className={`text-4xl mb-2 ${
                        quizResult ? "animate-bounce" : "animate-pulse"
                      }`}
                    >
                      {quizResult ? "🎉" : "💫"}
                    </div>
                    <p
                      className={`text-xl font-bold mb-1 ${
                        quizResult ? "text-emerald-300" : "text-red-300"
                      }`}
                    >
                      {quizResult ? "Chính xác!" : "Chưa đúng!"}
                    </p>
                    {quizResult && (
                      <p className="text-emerald-200 text-base font-bold mb-2">
                        +10 điểm! 🏆
                      </p>
                    )}
                    {showExplanation && (
                      <div className="mt-3 bg-white/10 rounded-lg p-3">
                        <p className="text-white text-xs leading-relaxed">
                          💡{" "}
                          {
                            selectedLocation.quizzes[currentQuizIndex]
                              .explanation
                          }
                        </p>
                      </div>
                    )}
                    {quizResult &&
                      currentQuizIndex <
                        selectedLocation.quizzes.length - 1 && (
                        <p className="text-emerald-200 text-sm mt-2 font-medium">
                          Câu tiếp theo...
                        </p>
                      )}
                    {quizResult &&
                      currentQuizIndex ===
                        selectedLocation.quizzes.length - 1 && (
                        <p className="text-emerald-200 text-sm mt-2 font-medium">
                          Hoàn thành! 🏆
                        </p>
                      )}
                  </div>
                )}

                <div className="flex justify-center">
                  <button
                    onClick={closeContent}
                    className="group relative bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-600 hover:from-cyan-500 hover:via-teal-500 hover:to-cyan-500 text-white px-6 py-2.5 rounded-full font-bold text-base shadow-2xl transition-all duration-300 hover:scale-105 border-3 border-cyan-400 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      Tiếp tục
                      <span className="text-lg group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes modalSlide {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes resultBounce {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        ::-webkit-scrollbar {
          width: 12px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(20, 184, 166, 0.1);
          border-radius: 10px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #14b8a6, #06b6d4);
          border-radius: 10px;
          border: 2px solid rgba(20, 184, 166, 0.2);
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #0d9488, #0891b2);
        }
      `}</style>
    </div>
  );
}

<style>{` ... `}</style>;
