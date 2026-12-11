document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // Hamburger Menu Toggle
    // =========================================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');
    const navOverlay = document.getElementById('nav-overlay');

    if (hamburgerBtn && navLinks) {
        const toggleMenu = () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburgerBtn.classList.toggle('active');
            hamburgerBtn.setAttribute('aria-expanded', isOpen);
            if (navOverlay) navOverlay.classList.toggle('active');
        };

        hamburgerBtn.addEventListener('click', toggleMenu);

        // Close menu when a nav link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
                if (navOverlay) navOverlay.classList.remove('active');
            });
        });

        // Close menu when overlay is clicked
        if (navOverlay) {
            navOverlay.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburgerBtn.classList.remove('active');
                hamburgerBtn.setAttribute('aria-expanded', 'false');
                navOverlay.classList.remove('active');
            });
        }
    }

    // =========================================================
    // i18n — Language Toggle System
    // =========================================================
    const translations = {
        zh: {
            langLabel: 'EN',
            navAbout: '關於我',
            navSkills: '專業技能',
            navProjects: '專案作品',
            navContact: '聯絡方式',
            heroBtn: '查看作品',
            aboutTitle: '關於我',
            aboutText: '<strong class="about-greeting">Hi, I\'m LanLan（陳致愷）! 👋</strong><br><br>我是一名軟體工程師，經歷橫跨 <strong class="highlight-purple">AI 應用</strong>、<strong class="highlight-purple">實體機械臂模仿學習</strong> 與 <strong class="highlight-purple">全端工作流程系統</strong>。<br>我喜歡追查資料如何流動、模型如何接入系統，以及錯誤發生在哪個環節，也越來越在意使用者如何理解與運用系統的輸出。<br><br>雲科大資管系畢業後，我即將進入 <strong class="highlight-cyan">中興大學資管所</strong>，研究生成式 AI 摘要如何「有憑有據」，讓使用者能更有效率地查核。',
            researchTitle: '研究興趣',
            researchNote: '碩士班研究規劃',
            researchHeadline: '生成式 AI 摘要的證據對齊與呈現',
            researchDesc: 'AI 摘要「有附引用」不等於「說得對」。我想把摘要拆成可以逐項查核的主張，配對回原文片段並標示支持程度，再用對照實驗檢驗：這樣做能否提高內容的正確性，並幫助使用者更快、更準地查核資格與期限等關鍵條件。',
            eduTitle: '學歷與研究',
            nchu: '國立中興大學 (NCHU)',
            nchuDept: '碩士班 | 資訊管理學系',
            badgeIncoming: '即將入學',
            yuntech: '國立雲林科技大學 (YunTech)',
            yuntechDept: '二技部 | 資訊管理系 (2024–2026)',
            yuntechGpa: 'GPA 3.77 · 班排、系排 10/53（前 18.87%）',
            yuntechThesis: '團隊畢業專題：結合影像辨識與自然語言控制多模態機械臂系統',
            yuntechDesc: '讓使用者用語音指定目標，由視覺模組確認物件，再控制 <strong>SO-101</strong> 機械臂完成抓取與放置。成果為受控環境下的專題原型。',
            yuntechDetail1: '<strong>我的分工：</strong>機械臂硬體操作、環境部署、Leader／Follower 示範資料錄製，以及 LeRobot ACT 模仿學習訓練與實機驗證。',
            yuntechDetail2: '<strong>團隊模組：</strong>SenseVoice 語音辨識、意圖解析、YOLOv8n 物件辨識與 Web UI。',
            yuntechDetail3: '<strong>團隊測試結果：</strong>語音辨識 92%、意圖理解 96%（各 50 句）；抓筆任務 8/10 成功；指令結束到動作開始平均 2.8 秒。',
            yuntechVideo: '團隊操作影片 ->',
            nutc: '國立臺中科技大學 (NUTC)',
            nutcDept: '五專部 | 資訊管理科 (2019–2024)',
            nutcThesis: '畢業專題：VR 於國中生物課程之教學應用',
            nutcDesc: '以 3D 模型、互動體驗與單元測驗，把抽象的神經傳導過程變成可操作的 VR 教材。我是共同作者之一，負責六個單元中前三單元（受器與動器、神經元、中樞神經）的程式。教材收錄於教育部 VR／AR 教材開發計畫（112-V12），並上架教育大市集。',
            badgeExhibit: '展出',
            exhibitText: '2023 臺灣教育科技展 (2023.11)',
            badgeExp: '經歷',
            expText: '北新國中試教體驗 (2023.11)',
            expDesc: '帶領學生體驗新興科技與 VR 虛擬實境應用，啟發學生對科技學習的興趣。',
            eduLinkText: '教育大市集作品頁面 ->',
            workTitle: '工作經歷',
            work1Company: '上海鷹角網絡科技有限公司 (Hypergryph)',
            work1Role: '產品運營實習 · 2026/07 – 2026/08 · 上海',
            work1Item1: '以專案團隊成員身分，參與企業內部流程與資訊化產品的功能跟進與實作。',
            work1Item2: '使用 <strong>React Flow、Fastify、Prisma、SQLite</strong>，把流程需求轉成可操作的介面與資料結構。',
            work1Item3: '實作時同時考量使用者角色、維護與營運成本。',
            workCompany: '神奕教育有限公司 (Vitality Education Technology)',
            workRole: '實習工程師 · 2024/02 – 2024/06',
            workItem1: '<strong>VR 場域建置：</strong>負責台科大、致理科大等多所院校的 VR 頭顯架設與環境部署（VIVE Focus 3、VIVE XR Elite、Meta Quest 3）。',
            workItem2: '<strong>技術支援：</strong>協助客戶進行軟硬體驅動安裝、中控與投影設定，以及現場排錯。',
            workItem3: '<strong>教育訓練：</strong>擔任凱比機器人與 Rokoko 動捕設備的教育訓練講師，並協助國考系統的操作訓練。',
            workItem4: '<strong>專案執行：</strong>參與富春國小飛行模擬器設置、勝利國中 Insta360 環景拍攝與 3DVista 內容製作。',
            skillsTitle: '技能圖譜',
            projectsTitle: '專案作品',
            projTMDesc: '整合台灣氣象、空氣品質、地震、水庫、電力與交通資訊的地圖看板。',
            projTMF1: '以 World Monitor 開源專案為基礎進行在地化二次開發，保留原專案授權',
            projTMF2: 'API 代理、快取與失效保護，處理格式各異的資料來源',
            projSuiDesc: 'Sui 測試鏈上的刮刮樂應用。',
            projSuiF1: '買票、揭曉、兌獎與管理功能串成完整流程',
            projSuiF2: 'React + TypeScript 前端整合 Move 智能合約',
            projSuiF3: '目前為測試鏈示範',
            proj1Desc: '自動化技術新聞聚合器與 Discord 機器人。',
            proj1F1: '監控 Gmail 並自動分類 (AI, Web3, DevOps)',
            proj1F2: '串接 Google Gemini 2.5 Flash 生成中文摘要',
            proj1F3: '發送 Markdown 格式 Discord 通知',
            proj2Desc: '結合台灣氣象與天文的 Discord/Line 智慧助理。',
            proj2F1: '整合 CWA 氣象署與 NASA APOD API',
            proj2F2: 'Gemini AI 扮演「幽默氣象播報員」',
            proj2F3: '自動生成每日天氣與天文科普報告',
            proj3Desc: '本網站的原始碼。採用 Neon Glass 風格重構。',
            proj3F1: 'HTML5 Canvas 粒子互動背景',
            proj3F2: '玻璃擬態 (Glassmorphism) UI 設計',
            proj3F3: '完全響應式與無障礙優化',
            proj4Desc: '結合 TWSE OpenAPI 與 Gemini 的台股分析 Line 機器人。',
            proj4F1: '串接證交所 API 獲取每日個股行情',
            proj4F2: '整合 Gemini 2.0 提供迷因風格盤後分析',
            proj4F3: '專為台灣散戶設計的互動式「地下投顧」',
            proj5Desc: '基於 opBNB 的 AI 驅動虛擬交易 Discord 機器人，先後 <strong class="highlight-purple">參與</strong> 了 <strong class="highlight-purple">BNB Hack: Online Edition</strong> 與 <strong class="highlight-purple">UK AI Agent Hackathon EP4 x OpenClaw</strong>。',
            proj5F1: '串接 <strong>Google Gemini AI</strong>，提供幽默毒舌風格的即時市場洞察。',
            proj5F2: '結合 <strong>opBNB 測試鏈</strong>排行榜，記錄交易者的投資報酬率 (ROI)。',
            proj5F3: '透過 <strong>ccxt (Binance API)</strong> 獲取即時 K 線報價，提供社交化的無風險交易練習。',
            viewGithub: 'GitHub 原始碼',
            viewBuidl: '查看 BUIDL',
            viewDemo: '觀看展示',
            exploreTitle: '探索更多',
            exploreDesc: '前往 GitHub 查看更多專案與實驗性代碼。',
            exploreBtn: '前往 GitHub',
            certsTitle: '證照與進修',
            cert1: 'TQC+ 程式語言 Python 3',
            cert1Issuer: '電腦技能基金會',
            cert3: '網頁設計丙級技術士',
            cert3Issuer: '勞動部',
            cert4: '資訊安全管理系統實務課程 (30 小時)',
            cert4Issuer: '國立臺中科技大學',
            cert2Issuer: 'Google for Education · 有效至 2028',
            cert5: '青年 AI 實戰養成班：服務業品牌營運與智慧行銷 AI 人才培訓班 (264 小時，已結訓)',
            cert5Issuer: '經濟部商業發展署（委託國立中興大學辦理）· 2026/09 – 11',
            navDevLog: '開發日誌',
            devlogTitle: '開發日誌',
            log1: '個人網站搬到新網域 <span class="highlight-cyan">jhihkaichen.dev</span>',
            log2: '完成中興資管碩士班甄試書審資料',
            log4: '完成 264 小時 AI 人才培訓班，取得經濟部商業發展署培訓證書',
            log8: '通過 <span class="highlight-cyan">Certiport Generative AI Foundations</span> 認證',
            log5: '完成 <span class="highlight-purple">鷹角網絡</span> 產品運營實習',
            log6: '雲科大資管系畢業',
            log7: '團隊機械臂專題完成系統測試：抓筆任務 8/10 成功',
            eventsTitle: '社群與活動',
            eventDDTitle: '《Dylan Dog - The Full Moon Nights》繁體中文本地化',
            eventDDOrg: 'BrocantyGames · 志願譯者',
            eventDDDesc: '將點擊式冒險遊戲的英文文本譯為繁體中文，依遊戲情境維持用語與語意一致，譯稿已交付開發者。',
            eventDDDate: '已交稿',
            eventThread: '招募討論串',
            event1Title: 'Build with AI: Taichung AI Studio',
            event1Org: 'Google Developer Groups (GDG) Taichung',
            event2Title: '第九屆《Hit AI & Blockchain》人工智慧暨區塊鏈產業高峰會',
            event2Org: 'Knowing新聞 (KNOWING News)',
            event2Desc: '參加第九屆《Hit AI & Blockchain》高峰會，與業界領袖深度探討 AI Agent 企業級應用、RWA 代幣化與全球算力重組佈局。聚焦 AI 與 Web3 跨界發展利基。',
            event2Date: '2026/03/26',
            eventDesc: '參加工作坊，實戰 Google AI Studio 與 Gemini Pro 模型微調 (Fine-tuning)。<br>探索 Agentic AI 與多模態應用的可能性。',
            eventBtn: '活動頁面',
            contactTitle: '聯絡方式',
            contactDesc: '有什麼有趣的想法嗎？隨時聯繫我！',
            toastMsg: 'Copied: <strong>lanlan0427</strong>'
        },
        en: {
            langLabel: '中',
            navAbout: 'About',
            navSkills: 'Skills',
            navProjects: 'Projects',
            navContact: 'Contact',
            heroBtn: 'View My Work',
            aboutTitle: 'About Me',
            aboutText: '<strong class="about-greeting">Hi, I\'m LanLan (Jhih-Kai Chen)! 👋</strong><br><br>I\'m a software engineer working across <strong class="highlight-purple">AI applications</strong>, <strong class="highlight-purple">physical-robot imitation learning</strong>, and <strong class="highlight-purple">full-stack workflow systems</strong>.<br>I like tracing how data flows, how models plug into systems, and where things break, and I care more and more about how people understand and use what a system outputs.<br><br>After graduating from YunTech in Information Management, I\'m heading to <strong class="highlight-cyan">NCHU\'s MIS graduate program</strong> to study how generative AI summaries can stay grounded in their sources, so people can verify them faster.',
            researchTitle: 'Research Interests',
            researchNote: 'Planned M.S. research',
            researchHeadline: 'Evidence Alignment for Generative AI Summaries',
            researchDesc: 'A summary with citations is not necessarily a correct one. I plan to break summaries into checkable claims, align each claim with source passages and its level of support, and then run controlled experiments: does this improve factual support, and does it help people check key conditions such as eligibility and deadlines faster and more accurately?',
            eduTitle: 'Education & Research',
            nchu: 'National Chung Hsing University (NCHU)',
            nchuDept: 'M.S. | Information Management',
            badgeIncoming: 'Incoming',
            yuntech: 'National Yunlin University of Sci. & Tech. (YunTech)',
            yuntechDept: 'B.S. | Information Management (2024–2026)',
            yuntechGpa: 'GPA 3.77 · Class & department rank 10/53 (top 18.87%)',
            yuntechThesis: 'Team Capstone: Multimodal Robotic Arm with Vision & Natural-Language Control',
            yuntechDesc: 'Users name a target by voice, a vision module confirms the object, and an <strong>SO-101</strong> arm performs the pick-and-place. A prototype tested in a controlled environment.',
            yuntechDetail1: '<strong>My role:</strong> Robot hardware operation, environment deployment, Leader/Follower demonstration recording, and LeRobot ACT imitation-learning training with real-robot validation.',
            yuntechDetail2: '<strong>Team modules:</strong> SenseVoice ASR, intent parsing, YOLOv8n object detection, and the Web UI.',
            yuntechDetail3: '<strong>Team test results:</strong> 92% speech recognition and 96% intent accuracy (50 utterances each); 8/10 successful pen grasps; 2.8 s mean from end of command to motion onset.',
            yuntechVideo: 'Team demo video ->',
            nutc: 'National Taichung University of Sci. & Tech. (NUTC)',
            nutcDept: 'Associate Degree | Information Management (2019–2024)',
            nutcThesis: 'Capstone: VR for Junior High Biology',
            nutcDesc: 'VR courseware that turns abstract neural transmission into hands-on 3D interaction with unit quizzes. As a co-author, I programmed the first three of six units (receptors & effectors, neurons, central nervous system). Part of the Ministry of Education VR/AR courseware program (112-V12) and listed on the MOE Education Marketplace.',
            badgeExhibit: 'Exhibited',
            exhibitText: '2023 Taiwan EdTech Expo (Nov 2023)',
            badgeExp: 'Experience',
            expText: 'Beixin Junior High — Teaching Demo (2023.11)',
            expDesc: 'Led students in hands-on VR experiences, inspiring interest in technology and learning.',
            eduLinkText: 'Education Marketplace ->',
            workTitle: 'Work Experience',
            work1Company: 'Hypergryph',
            work1Role: 'Product Operations Intern · Jul – Aug 2026 · Shanghai',
            work1Item1: 'Contributed to internal workflow and information-system products as a member of the project team.',
            work1Item2: 'Used <strong>React Flow, Fastify, Prisma, and SQLite</strong> to turn workflow requirements into interfaces and data structures.',
            work1Item3: 'Considered user roles, maintenance, and operating costs while implementing features.',
            workCompany: 'Vitality Education Technology Co., Ltd.',
            workRole: 'Engineering Intern · Feb – Jun 2024',
            workItem1: '<strong>VR Deployment:</strong> Set up VR headsets and environments at multiple universities (VIVE Focus 3, VIVE XR Elite, Meta Quest 3).',
            workItem2: '<strong>Technical Support:</strong> Driver installation, central control and projection setup, and on-site troubleshooting.',
            workItem3: '<strong>Training:</strong> Instructor for the Kebbi robot and Rokoko motion capture equipment; assisted with exam-system operation training.',
            workItem4: '<strong>Project Execution:</strong> Flight simulator setup, Insta360 panoramic shooting, and 3DVista content creation.',
            skillsTitle: 'Skills Sphere',
            projectsTitle: 'Projects',
            projTMDesc: 'A map dashboard bringing together Taiwan weather, air quality, earthquakes, reservoirs, power, and traffic data.',
            projTMF1: 'Localized fork of the open-source World Monitor, with upstream attribution kept',
            projTMF2: 'API proxying, caching, and failure handling for heterogeneous data sources',
            projSuiDesc: 'A scratch-card lottery dApp on the Sui testnet.',
            projSuiF1: 'Ticket purchase, reveal, prize claim, and admin tools in one flow',
            projSuiF2: 'React + TypeScript front end wired to Move smart contracts',
            projSuiF3: 'Testnet demo',
            proj1Desc: 'Automated tech news aggregator & Discord bot.',
            proj1F1: 'Monitors Gmail and auto-categorizes (AI, Web3, DevOps)',
            proj1F2: 'Integrates Google Gemini 2.5 Flash for Chinese summaries',
            proj1F3: 'Sends Markdown-formatted Discord notifications',
            proj2Desc: 'A Discord/Line smart assistant combining Taiwan weather & astronomy.',
            proj2F1: 'Integrates CWA Weather Bureau & NASA APOD API',
            proj2F2: 'Gemini AI acts as a "Humorous Weather Reporter"',
            proj2F3: 'Auto-generates daily weather and astronomy reports',
            proj3Desc: 'Source code of this website. Rebuilt with Neon Glass style.',
            proj3F1: 'HTML5 Canvas interactive particle background',
            proj3F2: 'Glassmorphism UI design',
            proj3F3: 'Fully responsive with accessibility optimization',
            proj4Desc: 'Taiwan stock analysis Line Bot using TWSE OpenAPI and Gemini AI.',
            proj4F1: 'Fetches daily stock data via TWSE API',
            proj4F2: 'Meme-style market analysis powered by Gemini 2.0',
            proj4F3: 'Interactive "underground advisor" for retail investors',
            proj5Desc: 'AI-driven mock trading Discord bot on opBNB, a participant in both <strong class="highlight-purple">BNB Hack: Online Edition</strong> and <strong class="highlight-purple">UK AI Agent Hackathon EP4 x OpenClaw</strong>.',
            proj5F1: 'Powered by <strong>Google Gemini AI</strong> for sharp, humorous, and real-time market insights.',
            proj5F2: 'An <strong>opBNB testnet</strong> leaderboard records each trader\'s ROI.',
            proj5F3: 'Real-time market data via <strong>ccxt (Binance API)</strong> for a socialized risk-free trading experience.',
            viewGithub: 'View on GitHub',
            viewBuidl: 'View BUIDL',
            viewDemo: 'Watch Demo',
            exploreTitle: 'Explore More',
            exploreDesc: 'Check out more projects and experimental code on GitHub.',
            exploreBtn: 'Visit GitHub',
            certsTitle: 'Certifications & Training',
            cert1: 'TQC+ Programming Language: Python 3',
            cert1Issuer: 'Computer Skills Foundation (CSF)',
            cert3: 'Web Design Technician, Level C',
            cert3Issuer: 'Ministry of Labor, Taiwan',
            cert4: 'ISMS Practice Course (30 hrs)',
            cert4Issuer: 'National Taichung University of Sci. & Tech.',
            cert2Issuer: 'Google for Education · Valid through 2028',
            cert5: 'Youth AI Practicum: Service Brand Operations & Smart Marketing AI Training (264 hrs, completed)',
            cert5Issuer: 'MOEA Administration of Commerce (run by NCHU) · Sep – Nov 2026',
            navDevLog: 'DevLog',
            devlogTitle: 'DevLog',
            log1: 'Moved this site to <span class="highlight-cyan">jhihkaichen.dev</span>',
            log2: 'Submitted my application to the NCHU MIS M.S. program',
            log4: 'Completed a 264-hour AI training program and received the MOEA certificate',
            log8: 'Earned the <span class="highlight-cyan">Certiport Generative AI Foundations</span> certification',
            log5: 'Finished my product operations internship at <span class="highlight-purple">Hypergryph</span>',
            log6: 'Graduated from YunTech (Information Management)',
            log7: 'Team robotic-arm capstone passed system tests: 8/10 pen grasps',
            eventsTitle: 'Community & Events',
            eventDDTitle: 'Dylan Dog – The Full Moon Nights: Traditional Chinese Localization',
            eventDDOrg: 'BrocantyGames · Volunteer translator',
            eventDDDesc: 'Translated the English script of a point-and-click adventure game into Traditional Chinese, keeping terms and tone consistent with the game\'s context. The translation has been delivered to the developer.',
            eventDDDate: 'Delivered',
            eventThread: 'Recruiting Thread',
            event1Title: 'Build with AI: Taichung AI Studio',
            event1Org: 'Google Developer Groups (GDG) Taichung',
            event2Title: '9th Hit AI & Blockchain Summit',
            event2Org: 'KNOWING News',
            event2Desc: 'Attended the 9th Hit AI & Blockchain Summit, analyzing Enterprise-level AI Agent applications, RWA tokenization, and global computing power restructuring. Focusing on AI & Web3 cross-domain synergies.',
            event2Date: '2026/03/26',
            eventDesc: 'Attended workshop on Google AI Studio and Gemini Pro fine-tuning.<br>Explored possibilities of Agentic AI and multimodal applications.',
            eventBtn: 'Event Page',
            contactTitle: 'Get In Touch',
            contactDesc: 'Got an interesting idea? Feel free to reach out!',
            toastMsg: 'Copied: <strong>lanlan0427</strong>'
        }
    };

    // Typewriter phrases per language
    const typewriterPhrases = {
        zh: [
            '歡迎來到我的數位空間。',
            '我打造 AI 應用與全端系統。',
            '我用模仿學習訓練真實機械臂。',
            '我研究如何讓 AI 摘要有憑有據。'
        ],
        en: [
            'Welcome to my digital space.',
            'I build AI apps & full-stack systems.',
            'I train real robot arms by imitation.',
            'I study how to keep AI summaries grounded.'
        ]
    };

    let currentLang = localStorage.getItem('lang') || 'zh';

    function applyLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang === 'zh' ? 'zh-TW' : 'en';

        const dict = translations[lang];

        // Update text content (data-i18n)
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        // Update innerHTML content (data-i18n-html)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });
    }

    // Language toggle button
    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const newLang = currentLang === 'zh' ? 'en' : 'zh';
            applyLanguage(newLang);
        });
    }

    // Apply saved language on load
    applyLanguage(currentLang);

    // =========================================================
    // Canvas Background Animation
    // =========================================================
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');

        let width, height;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        // Configuration
        const STAR_COUNT = 150;
        const SHOOTING_STAR_FREQ = 0.01; // Easy to adjust frequency

        let stars = [];
        let shootingStars = [];
        let mouse = { x: width / 2, y: height / 2 };

        // Mouse Move Event for Parallax
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        class Star {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2;
                this.speed = Math.random() * 0.05; // Parallax speed factor
                this.brightness = Math.random();
            }

            update() {
                // Parallax Effect: Move stars opposite to mouse
                const dx = (width / 2 - mouse.x) * this.speed;
                const dy = (height / 2 - mouse.y) * this.speed;

                this.currentX = this.x + dx;
                this.currentY = this.y + dy;

                // Twinkle effect
                this.brightness += (Math.random() - 0.5) * 0.1;
                if (this.brightness > 1) this.brightness = 1;
                if (this.brightness < 0.2) this.brightness = 0.2;
            }

            draw() {
                ctx.beginPath();
                ctx.fillStyle = `rgba(255, 255, 255, ${this.brightness})`;
                ctx.arc(this.currentX, this.currentY, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        class ShootingStar {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height * 0.5; // Start from top half
                this.length = Math.random() * 80 + 20;
                this.speed = Math.random() * 10 + 5;
                this.angle = Math.PI / 4; // 45 degrees
                this.opacity = 0;
                this.active = false;
                this.color = Math.random() > 0.5 ? '#00f3ff' : '#bc00dd'; // Cyan or Purple
            }

            ignite() {
                this.active = true;
                this.opacity = 1;
                this.x = Math.random() * width * 1.5 - width * 0.5; // Wider spawn area
                this.y = -50;
            }

            update() {
                if (!this.active) return;

                this.x += this.speed * Math.cos(this.angle);
                this.y += this.speed * Math.sin(this.angle);
                this.opacity -= 0.01;

                if (this.opacity <= 0 || this.y > height || this.x > width) {
                    this.active = false;
                    this.reset();
                }
            }

            draw() {
                if (!this.active) return;

                ctx.beginPath();
                const tailX = this.x - this.length * Math.cos(this.angle);
                const tailY = this.y - this.length * Math.sin(this.angle);

                const gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
                gradient.addColorStop(0, this.color);
                gradient.addColorStop(1, 'transparent');

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 2;
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(tailX, tailY);
                ctx.stroke();
            }
        }

        function init() {
            stars = [];
            for (let i = 0; i < STAR_COUNT; i++) {
                stars.push(new Star());
            }
            // Prepare a pool of shooting stars
            for (let i = 0; i < 3; i++) {
                shootingStars.push(new ShootingStar());
            }
        }

        function animate() {
            if (window.isMatrixMode) {
                // Return early, let the Matrix loop take over canvas
                return;
            }

            // Dark trail effect for cinematic feel
            ctx.fillStyle = 'rgba(10, 10, 20, 0.2)'; // Dark blueish trail
            ctx.fillRect(0, 0, width, height);

            // Draw Stars
            stars.forEach(star => {
                star.update();
                star.draw();
            });

            // Handle Shooting Stars
            if (Math.random() < SHOOTING_STAR_FREQ) {
                const inactiveStar = shootingStars.find(s => !s.active);
                if (inactiveStar) inactiveStar.ignite();
            }

            shootingStars.forEach(s => {
                s.update();
                s.draw();
            });

            requestAnimationFrame(animate);
        }

        init();
        animate();
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Hacker Terminal Logic
    const outputDiv = document.getElementById('terminal-output');
    const input = document.getElementById('terminal-input');

    if (input && outputDiv) {
        // ASCII Art Logo — each line wrapped individually since printLine creates separate <div>s
        const asciiLogo = [
            `<span class="ascii-art">  _                _                  </span>`,
            `<span class="ascii-art"> | |    __ _ _ __ | |    __ _ _ __    </span>`,
            `<span class="ascii-art"> | |   / _\` | '_ \\| |   / _\` | '_ \\  </span>`,
            `<span class="ascii-art"> | |__| (_| | | | | |__| (_| | | | | </span>`,
            `<span class="ascii-art"> |_____\\__,_|_| |_|_____\\__,_|_| |_| </span>`,
        ];

        const welcomeLines = [
            '',
            ' <span class="terminal-dim">╔══════════════════════════════════════╗</span>',
            ' <span class="terminal-dim">║</span>&nbsp;&nbsp;<span class="terminal-cyan">LanLanOS v2.0</span> - Personal Terminal&nbsp;&nbsp;&nbsp;<span class="terminal-dim">║</span>',
            ' <span class="terminal-dim">║</span>&nbsp;&nbsp;<span class="terminal-purple">AI · Robotics · Full-stack Systems</span>&nbsp;&nbsp;<span class="terminal-dim">║</span>',
            ' <span class="terminal-dim">╚══════════════════════════════════════╝</span>',
            '',
            ' Type <span class="cmd">help</span> to see available commands.',
            ''
        ];

        const commands = {
            'help': () => {
                return [
                    '<span class="terminal-dim">╭─────────────────────────────────────────╮</span>',
                    '<span class="terminal-dim">│</span>  <span class="terminal-cyan">⚡ Available Commands</span>                   <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">├─────────────────────────────────────────┤</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">about</span>       →  Who am I?               <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">skills</span>      →  My tech stack           <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">projects</span>    →  What I\'ve built         <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">education</span>   →  Academic background     <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">experience</span>  →  Work internship         <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">contact</span>     →  Get in touch            <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">│</span>  <span class="cmd">clear</span>       →  Clear terminal          <span class="terminal-dim">│</span>',
                    '<span class="terminal-dim">╰─────────────────────────────────────────╯</span>',
                ].join('<br>');
            },
            'sudo': () => {
                return '<span class="terminal-dim" style="color:var(--error-color, #ff4c4c)">Nice try, but you don\'t have root privileges here.</span>';
            },
            'rm -rf /': () => {
                const terminalWindow = document.querySelector('.terminal-window');
                if (terminalWindow) {
                    terminalWindow.classList.add('shake-animation');
                    setTimeout(() => terminalWindow.classList.remove('shake-animation'), 500);
                }
                return '<span style="color:var(--error-color, #ff4c4c); font-weight:bold;">Initiating Self-Destruct... Just kidding.</span>';
            },
            'web3': () => {
                return [
                    '<span class="terminal-cyan" style="white-space: pre;">       /\\       </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">      /  \\      </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">     /____\\     </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">    /      \\    </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">    \\      /    </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">     \\    /     </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">      \\  /      </span>',
                    '<span class="terminal-cyan" style="white-space: pre;">       \\/       </span>',
                    '<span class="terminal-dim" style="color:gold;">We\'re all gonna make it. (WAGMI)</span>',
                ].join('<br>');
            },
            'crypto': () => commands['web3'](),
            'about': () => {
                return [
                    '<span class="terminal-cyan">┌─ About Me ──────────────────────┐</span>',
                    '  Hi! I\'m <span class="terminal-cyan">LanLan</span> (Jhih-Kai Chen) 👋',
                    '  A <span class="terminal-purple">Software Engineer</span> working on',
                    '  AI apps, robot imitation learning,',
                    '  and full-stack workflow systems.',
                    '  Next: <span class="terminal-cyan">NCHU MIS</span> — grounded AI summaries.',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                ].join('<br>');
            },
            'skills': () => {
                return [
                    '<span class="terminal-cyan">┌─ Tech Stack ────────────────────┐</span>',
                    '  <span class="terminal-dim">Languages:</span>  Python, TypeScript, C#, SQL',
                    '  <span class="terminal-dim">Web:      </span>  React, Fastify, Prisma, SQLite',
                    '  <span class="terminal-dim">AI/Robots:</span>  PyTorch, LeRobot ACT, Gemini API',
                    '  <span class="terminal-dim">Web3:     </span>  Move, Solidity',
                    '  <span class="terminal-dim">Tools:    </span>  Git, Docker, GitHub Actions',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                ].join('<br>');
            },
            'projects': () => {
                return [
                    '<span class="terminal-cyan">┌─ Projects ──────────────────────┐</span>',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Taiwan Monitor</span>',
                    '    Taiwan open data → map dashboard',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Sui Taiwan Lottery</span>',
                    '    React + Move → testnet scratch cards',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">AI Tech News Bot</span>',
                    '    Gmail → Gemini AI → Discord',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">TaiwanWeatherBot</span>',
                    '    CWA + NASA APOD → Discord',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Tw_Stock_Degen</span>',
                    '    TWSE API → Gemini AI → Line Bot',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Paper_Degen</span>',
                    '    BNB Hackathon → AI Crypto Paper Trading',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Multimodal Robotic Arm</span> (team)',
                    '    My part: ACT imitation learning on SO-101',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                    '',
                    '  → <a href="#projects" style="color: var(--primary-color)">View full projects section</a>',
                ].join('<br>');
            },
            'education': () => {
                return [
                    '<span class="terminal-cyan">┌─ Education ─────────────────────┐</span>',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">NCHU</span> — M.S. Info Management <span class="terminal-cyan">[incoming]</span>',
                    '',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">YunTech</span> — B.S. Info Management',
                    '    GPA 3.77 · Team capstone: Robotic Arm',
                    '    My part: SO-101 demos + LeRobot ACT',
                    '',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">NUTC</span> — Associate, Info Management',
                    '    Capstone: VR Biology Courseware',
                    '    📍 2023 Taiwan EdTech Expo',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                ].join('<br>');
            },
            'experience': () => {
                return [
                    '<span class="terminal-cyan">┌─ Experience ────────────────────┐</span>',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Hypergryph</span> (2026, Intern)',
                    '    Product Operations',
                    '    • React Flow, Fastify, Prisma, SQLite',
                    '',
                    '  <span class="terminal-purple">▸</span> <span class="cmd">Vitality Education Tech</span> (2024, Intern)',
                    '    VR Field Engineer / Tech Support',
                    '    • Multi-campus VR deployment',
                    '    • Kebbi Robot & Rokoko Instructor',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                ].join('<br>');
            },
            'contact': () => {
                return [
                    '<span class="terminal-cyan">┌─ Contact ───────────────────────┐</span>',
                    '  <span class="terminal-dim">GitHub:</span>   <a href="https://github.com/LanLan0427" target="_blank" style="color: var(--primary-color)">@LanLan0427</a>',
                    '  <span class="terminal-dim">LinkedIn:</span> <a href="https://www.linkedin.com/in/jhih-kai-chen" target="_blank" style="color: var(--primary-color)">jhih-kai-chen</a>',
                    '  <span class="terminal-dim">Discord:</span>  lanlan0427',
                    '<span class="terminal-cyan">└─────────────────────────────────┘</span>',
                ].join('<br>');
            },
            'clear': () => {
                outputDiv.innerHTML = '';
                return '';
            }
        };

        const printLine = (text) => {
            const line = document.createElement('div');
            line.innerHTML = text;
            outputDiv.appendChild(line);
            outputDiv.scrollTop = outputDiv.scrollHeight;
        };

        function processCommand(cmd) {
            const command = cmd.trim().toLowerCase();
            if (commands[command]) {
                return commands[command]();
            } else if (command === '') {
                return '';
            } else {
                return `<span class="terminal-dim">Command not found:</span> ${command}. Type <span class="cmd">help</span> for available commands.`;
            }
        }

        input.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                const cmd = this.value.trim();
                printLine(`<span class="terminal-dim">guest@lanlan:~$</span> ${this.value}`);

                const result = processCommand(cmd);
                if (result !== '') {
                    printLine(result);
                }

                this.value = '';
            }
        });

        // Animated ASCII Logo Greeting
        const allGreetingLines = [...asciiLogo, ...welcomeLines];
        let lineIdx = 0;
        function printNextLine() {
            if (lineIdx < allGreetingLines.length) {
                printLine(allGreetingLines[lineIdx]);
                lineIdx++;
                setTimeout(printNextLine, 60);
            }
        }
        printNextLine();
    }

    // Discord Copy Logic (Toast)
    const discordBtn = document.getElementById('discord-btn');
    const toast = document.getElementById('toast');

    if (discordBtn && toast) {
        discordBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const discordId = 'lanlan0427';

            navigator.clipboard.writeText(discordId).then(() => {
                // Show Toast
                toast.classList.add('show');

                // Hide after 3 seconds
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 3000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    // ---------------------------------------------------------
    // Typewriter Effect (Hero Section)
    // ---------------------------------------------------------
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typeSpeed = 100;

        function type() {
            const phrases = typewriterPhrases[currentLang];
            const currentPhrase = phrases[phraseIndex % phrases.length];

            if (isDeleting) {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                typeSpeed = 50; // Deleting speed
            } else {
                typewriterElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                typeSpeed = 100; // Typing speed
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                typeSpeed = 2000; // Pause at end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                typeSpeed = 500; // Pause before new phrase
            }

            setTimeout(type, typeSpeed);
        }

        type();
    }

    // ---------------------------------------------------------
    // 3D Skill Sphere (TagCloud.js)
    // ---------------------------------------------------------
    const tagCloudContainer = document.getElementById('tagcloud-container');
    if (tagCloudContainer) {
        const myTags = [
            'Python', 'TypeScript', 'JavaScript', 'C#',
            'SQL', 'React', 'React Flow', 'Fastify',
            'Prisma', 'SQLite', 'PyTorch', 'LeRobot ACT',
            'Gemini API', 'Move', 'Solidity', 'Unity 3D',
            'Discord Bot', 'LINE Bot', 'Docker', 'Git'
        ];

        // Config for TagCloud
        // Reference: https://github.com/mcc108/TagCloud
        try {
            TagCloud(tagCloudContainer, myTags, {
                radius: 200, // Size of the sphere
                maxSpeed: 'normal', // 'slow', 'normal', 'fast'
                initSpeed: 'normal',
                direction: 135,
                keep: true, // Keep rolling after mouse leave
                useContainerInlineStyles: false,
                itemClass: 'tagcloud-item' // Add CSS class if needed
            });
        } catch (e) {
            console.error('TagCloud failed to load:', e);
            tagCloudContainer.innerHTML = 'Skills: ' + myTags.join(', ');
        }

        // Custom styling for tags via JS (optional, but ensures visibility)
        const style = document.createElement('style');
        style.innerHTML = `
            .tagcloud-item {
                font-size: 1.2rem;
                font-family: 'Courier New', monospace;
                color: #00f3ff;
                text-shadow: 0 0 5px #00f3ff;
                cursor: pointer;
                transition: color 0.3s;
            }
            .tagcloud-item:hover {
                color: #bc00dd;
                text-shadow: 0 0 10px #bc00dd;
            }
        `;
        document.head.appendChild(style);
    }

    // =========================================================
    // Scroll Reveal Animations (IntersectionObserver)
    // =========================================================
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        revealElements.forEach(el => revealObserver.observe(el));
    }

    // =========================================================
    // Back to Top Button
    // =========================================================
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }, { passive: true });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =========================================================
    // Hero Parallax Effect (only hero text, NOT terminal)
    // =========================================================
    const heroCenter = document.querySelector('.hero-center');

    if (heroCenter) {
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrollY = window.scrollY;
                    const heroBottom = (heroCenter.offsetParent?.offsetTop || 0) + heroCenter.offsetHeight + 200;

                    if (scrollY < heroBottom) {
                        const parallaxOffset = scrollY * 0.3;
                        const fadeOut = Math.max(0, 1 - scrollY / (heroBottom * 0.6));

                        heroCenter.style.transform = `translateY(${parallaxOffset}px)`;
                        heroCenter.style.opacity = fadeOut;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }

    // =========================================================
    // Active Section Highlight in Nav
    // =========================================================
    const navLinksForHighlight = document.querySelectorAll('.nav-links a[href^="#"]');
    const allSections = document.querySelectorAll('section[id]');

    if (navLinksForHighlight.length > 0 && allSections.length > 0) {
        const highlightNav = () => {
            const scrollPos = window.scrollY + 120;

            allSections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLinksForHighlight.forEach(link => {
                        link.classList.remove('nav-active');
                        if (link.getAttribute('href') === '#' + sectionId) {
                            link.classList.add('nav-active');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', highlightNav, { passive: true });
        highlightNav(); // Run once on load
    }

    // =========================================================
    // Mouse Spotlight Effect
    // =========================================================
    const spotlightElements = document.querySelectorAll('.glass-card, .project-card, .explore-card');

    spotlightElements.forEach(el => {
        el.classList.add('spotlight');

        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            el.style.setProperty('--x', `${x}px`);
            el.style.setProperty('--y', `${y}px`);
        });
    });

    // =========================================================
    // GitHub DevLog Integration
    // =========================================================
    const devLogContent = document.querySelector('.devlog-content');

    if (devLogContent) {
        const username = 'LanLan0427';
        // Using v2 cache key to invalidate old cache for logic updates
        const cacheKey = 'github_devlog_cache_v2';
        const cacheTime = 60 * 60 * 1000; // 1 hour cache

        // The hand-written milestones in index.html always stay; recent GitHub pushes
        // are appended below them, just above the blinking cursor line.
        const renderDevLog = (logs) => {
            if (!logs || logs.length === 0) return;

            devLogContent.querySelector('.devlog-github')?.remove();

            const logsHtml = logs.map(log => `
                <div class="log-entry">
                    <span class="log-date">[${log.date}]</span>
                    <span class="log-status ${log.statusClass}">${log.status}</span>
                    <span class="log-msg">${log.msg}</span>
                </div>
            `).join('');

            const block = document.createElement('div');
            block.className = 'devlog-github';
            block.innerHTML = `<div class="devlog-divider">$ git log --remote github.com/${username} -n ${logs.length}</div>` + logsHtml;

            const cursor = devLogContent.querySelector('.flash-cursor');
            devLogContent.insertBefore(block, cursor);
        };

        const fetchGitHubActivity = async () => {
            const cacheKey = 'github_devlog_cache_v4';
            // Check cache
            const cached = localStorage.getItem(cacheKey);
            if (cached) {
                try {
                    const { timestamp, data } = JSON.parse(cached);
                    // 1 hour cache validation
                    if (Date.now() - timestamp < cacheTime) {
                        console.log('DevLog: Using cached data', data);
                        renderDevLog(data);
                        return;
                    }
                } catch (e) {
                    console.error('DevLog: Cache parse error', e);
                    localStorage.removeItem(cacheKey);
                }
            }

            try {
                console.log(`DevLog: Fetching events for ${username}...`);
                const response = await fetch(`https://api.github.com/users/${username}/events/public`);

                if (!response.ok) {
                    if (response.status === 403) throw new Error('API Rate Limit Exceeded');
                    throw new Error(`GitHub API Error: ${response.status}`);
                }

                const events = await response.json();
                console.log('DevLog: Raw events:', events);

                const pushEvents = events
                    .filter(event => event.type === 'PushEvent');

                console.log('DevLog: Push events:', pushEvents);

                if (pushEvents.length === 0) {
                    // No recent public pushes: keep the hand-written milestones from index.html.
                    console.log('DevLog: No recent public pushes, keeping static milestones.');
                    return;
                }

                // Take the 3 most recent (the milestones above already fill most of the panel)
                const recentPushes = pushEvents.slice(0, 3);

                const logs = await Promise.all(recentPushes.map(async event => {
                    const repoName = event.repo.name.replace(`${username}/`, '');
                    const date = new Date(event.created_at).toISOString().split('T')[0];

                    let commitMsg = '';

                    // Try to get message from payload
                    if (event.payload.commits && event.payload.commits.length > 0) {
                        commitMsg = event.payload.commits[0].message;
                    } else if (event.payload.head) {
                        // Fetch individual commit details if missing in payload
                        try {
                            const commitResp = await fetch(`https://api.github.com/repos/${event.repo.name}/commits/${event.payload.head}`);
                            if (commitResp.ok) {
                                const commitData = await commitResp.json();
                                commitMsg = commitData.commit.message;
                            }
                        } catch (e) {
                            console.warn(`DevLog: Failed to fetch commit details for ${event.repo.name}`, e);
                        }
                    }

                    if (!commitMsg) {
                        commitMsg = `Update code in ${repoName}`;
                    }

                    // Truncate to first line
                    commitMsg = commitMsg.split('\n')[0];

                    // Determine Status
                    let status = 'PUSH';
                    let statusClass = 'status-wip';

                    const lowerMsg = commitMsg.toLowerCase();
                    if (lowerMsg.startsWith('feat')) { status = 'FEAT'; statusClass = 'status-feat'; }
                    else if (lowerMsg.startsWith('fix')) { status = 'FIX'; statusClass = 'status-fix'; }
                    else if (lowerMsg.startsWith('docs')) { status = 'DOCS'; statusClass = 'status-done'; }
                    else if (lowerMsg.startsWith('style') || lowerMsg.startsWith('refactor')) { status = 'CODE'; statusClass = 'status-feat'; }
                    else if (lowerMsg.startsWith('perf')) { status = 'PERF'; statusClass = 'status-done'; }
                    else if (lowerMsg.startsWith('test')) { status = 'TEST'; statusClass = 'status-done'; }
                    else if (lowerMsg.startsWith('chore')) { status = 'CHORE'; statusClass = 'status-wip'; }
                    else if (lowerMsg.startsWith('build') || lowerMsg.startsWith('ci')) { status = 'CI/CD'; statusClass = 'status-wip'; }

                    // Format Message
                    let formattedMsg = commitMsg.replace(new RegExp(repoName, 'gi'), `<span class="highlight-cyan">${repoName}</span>`);
                    if (!formattedMsg.toLowerCase().includes(repoName.toLowerCase())) {
                        formattedMsg += ` in <span class="highlight-cyan">${repoName}</span>`;
                    }

                    formattedMsg = formattedMsg.replace(/(v\d+\.\d+)/g, '<span class="highlight-purple">$1</span>');

                    return { date, status, statusClass, msg: formattedMsg };
                }));

                // Cache data
                localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), data: logs }));
                renderDevLog(logs);

            } catch (error) {
                // Visitors should not see an API error: keep the static milestones instead.
                console.warn('DevLog fetch failed, keeping static milestones:', error);
            }
        };

        fetchGitHubActivity();
    }

    // =========================================================
    // Easter Egg: Matrix Mode (Konami Code)
    // =========================================================
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    // Make it global so the canvas loop can read it
    window.isMatrixMode = false;
    let matrixInterval = null;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex] || e.key.toLowerCase() === konamiCode[konamiIndex].toLowerCase()) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                activateMatrixMode();
                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
            // Retry for partial match start
            if (e.key === konamiCode[0] || e.key.toLowerCase() === konamiCode[0].toLowerCase()) {
                konamiIndex = 1;
            }
        }
    });

    function activateMatrixMode() {
        if (window.isMatrixMode) return;
        window.isMatrixMode = true;

        // Apply CSS overrides
        document.body.classList.add('matrix-mode');

        // Show Toast
        if (toast) {
            toast.innerHTML = 'Wake up, Neo... <br><strong style="color:#00FF41">Matrix Mode Activated</strong>';
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
                // Reset toast content roughly after it hides
                setTimeout(() => toast.innerHTML = translations[currentLang].toastMsg, 500);
            }, 4000);
        }

        // Setup Digital Rain Canvas
        const bgCanvas = document.getElementById('bg-canvas');
        if (!bgCanvas) return;
        const ctx = bgCanvas.getContext('2d');

        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$+-*/=%""\'#&_(),.;:?!\\|{}<>[]^~'.split('');
        const fontSize = 16;
        let columns = Math.floor(bgCanvas.width / fontSize);
        let drops = [];
        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        ctx.font = fontSize + 'px var(--font-mono)';

        function drawMatrix() {
            // Check canvas resize
            const currentCols = Math.floor(bgCanvas.width / fontSize);
            if (columns !== currentCols) {
                columns = currentCols;
                drops = [];
                for (let x = 0; x < columns; x++) {
                    drops[x] = 1;
                }
            }

            // Translucent black to create trail effect
            ctx.fillStyle = 'rgba(0, 20, 0, 0.1)';
            ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

            ctx.fillStyle = '#00FF41';

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > bgCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        if (matrixInterval) clearInterval(matrixInterval);
        matrixInterval = setInterval(drawMatrix, 35);
    }

    // =========================================================
    // Easter Egg: Black Hole Portal to Pixelverse (CodePen Version)
    // =========================================================
    function initBlackHole(elementSelector) {
        const el = document.querySelector(elementSelector);
        if (!el) return;

        let h = el.offsetHeight,
            w = el.offsetWidth,
            cw = w,
            ch = h,
            maxorbit = cw / 2, // distance from center
            centery = ch / 2,
            centerx = cw / 2;

        let startTime = new Date().getTime();
        let currentTime = 0;

        let stars = [],
            collapse = false, // if hovered
            expanse = false; // if clicked

        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        el.appendChild(canvas);
        const context = canvas.getContext("2d");

        context.globalCompositeOperation = "screen";

        function setDPI(canvas, dpi) {
            if (!canvas.style.width) canvas.style.width = canvas.width + 'px';
            if (!canvas.style.height) canvas.style.height = canvas.height + 'px';

            let scaleFactor = dpi / 96;
            canvas.width = Math.ceil(canvas.width * scaleFactor);
            canvas.height = Math.ceil(canvas.height * scaleFactor);
            let ctx = canvas.getContext('2d');
            ctx.scale(scaleFactor, scaleFactor);
        }

        function rotate(cx, cy, x, y, angle) {
            let radians = angle,
                cos = Math.cos(radians),
                sin = Math.sin(radians),
                nx = (cos * (x - cx)) + (sin * (y - cy)) + cx,
                ny = (cos * (y - cy)) - (sin * (x - cx)) + cy;
            return [nx, ny];
        }

        setDPI(canvas, 192);

        var Star = function () {
            let rands = [];
            rands.push(Math.random() * (maxorbit / 2) + 1);
            rands.push(Math.random() * (maxorbit / 2) + maxorbit);

            this.orbital = (rands.reduce((p, c) => p + c, 0) / rands.length);
            this.x = centerx;
            this.y = centery + this.orbital;
            this.yOrigin = centery + this.orbital;
            this.speed = (Math.floor(Math.random() * 2.5) + 1.5) * Math.PI / 180;
            this.rotation = 0;
            this.startRotation = (Math.floor(Math.random() * 360) + 1) * Math.PI / 180;
            this.id = stars.length;
            this.collapseBonus = this.orbital - (maxorbit * 0.7);
            if (this.collapseBonus < 0) this.collapseBonus = 0;

            stars.push(this);
            // White particles to blend perfectly into the background
            this.color = 'rgba(255, 255, 255,' + (1 - ((this.orbital) / maxorbit)) + ')';

            this.hoverPos = centery + (maxorbit / 2) + this.collapseBonus;
            this.expansePos = centery + (this.id % 100) * -10 + (Math.floor(Math.random() * 20) + 1);

            this.prevR = this.startRotation;
            this.prevX = this.x;
            this.prevY = this.y;
        }

        Star.prototype.draw = function () {
            if (!expanse) {
                this.rotation = this.startRotation + (currentTime * this.speed);
                if (!collapse) {
                    if (this.y > this.yOrigin) {
                        this.y -= 2.5;
                    }
                    if (this.y < this.yOrigin - 4) {
                        this.y += (this.yOrigin - this.y) / 10;
                    }
                } else {
                    this.trail = 1;
                    if (this.y > this.hoverPos) {
                        this.y -= (this.hoverPos - this.y) / -5;
                    }
                    if (this.y < this.hoverPos - 4) {
                        this.y += 2.5;
                    }
                }
            } else {
                this.rotation = this.startRotation + (currentTime * (this.speed / 2));
                if (this.y > this.expansePos) {
                    this.y -= Math.floor(this.expansePos - this.y) / -140;
                }
            }

            context.save();
            context.fillStyle = this.color;
            context.strokeStyle = this.color;
            context.beginPath();
            let oldPos = rotate(centerx, centery, this.prevX, this.prevY, -this.prevR);
            context.moveTo(oldPos[0], oldPos[1]);
            context.translate(centerx, centery);
            context.rotate(this.rotation);
            context.translate(-centerx, -centery);
            context.lineTo(this.x, this.y);
            context.stroke();
            context.restore();

            this.prevR = this.rotation;
            this.prevX = this.x;
            this.prevY = this.y;
        }

        const centerHover = el.querySelector('.centerHover');
        if (centerHover) {
            centerHover.addEventListener('click', function (e) {
                e.preventDefault();
                if (expanse) return; // Prevent double clicks

                collapse = false;
                expanse = true;
                centerHover.classList.add('open');

                // Get portal center coordinates for animation origin
                const rect = el.getBoundingClientRect();
                const originX = rect.left + rect.width / 2;
                const originY = rect.top + rect.height / 2;

                // Set origin on body for scaling
                document.body.style.transformOrigin = `${originX}px ${originY}px`;
                document.body.classList.add('sucked-into-portal');

                setTimeout(function () {
                    window.location.href = 'pixel.html';
                }, 2000); // Wait for CSS animation to complete
            });
            centerHover.addEventListener('mouseover', function () {
                if (expanse == false) collapse = true;
            });
            centerHover.addEventListener('mouseout', function () {
                if (expanse == false) collapse = false;
            });
        }

        window.requestFrame = (function () {
            return window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || function (callback) { window.setTimeout(callback, 1000 / 60); };
        })();

        function loop() {
            let now = new Date().getTime();
            currentTime = (now - startTime) / 50;
            context.globalCompositeOperation = "source-over"; // reset composite for drawing background trail
            context.fillStyle = 'rgba(10,10,10,0.3)'; // Dark bg for trail
            context.fillRect(0, 0, cw, ch);

            context.globalCompositeOperation = "screen"; // Additive blending for stars
            for (let i = 0; i < stars.length; i++) {
                if (stars[i] != stars) stars[i].draw();
            }
            requestFrame(loop);
        }

        function init() {
            context.fillStyle = 'rgba(10,10,10,1)';
            context.fillRect(0, 0, cw, ch);
            for (let i = 0; i < 1500; i++) new Star(); // 1500 particles
            loop();
        }
        init();
    }

    // initBlackHole('#blackhole-portal-container');
});
