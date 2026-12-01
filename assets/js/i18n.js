/* Muhammad Gamal | Portfolio i18n + Blog.
   Language toggle (EN / عربي), blog article modal.
   Vanilla JS, no dependencies. Language is remembered in localStorage (MG-Lang). */
(function () {
  "use strict";

  /* ================= Translations ================= */
  var I18N = {
    en: {
      "meta.title": "Muhammad Gamal Hamam | Software Engineer",
      "name.display": "Muhammad Gamal Hamam",
      "nav.home": "Home", "nav.about": "About", "nav.skills": "Skills",
      "nav.services": "Services", "nav.resume": "Resume",
      "nav.portfolio": "Projects", "nav.blog": "Blog",
      "nav.testimonials": "Testimonials", "nav.contact": "Contact",
      "hero.im": "I’m",
      "hero.roleSr": "Software Engineer",
      "hero.quote": "The expert in anything was once a beginner",
      "hero.available": "Available for freelance", "hero.exp": "Years of Experience",
      "hero.projects": "View Projects", "hero.contact": "Contact Me",
      "about.title": "About",
      "about.sub": "A committed, eager-to-learn and enthusiastic engineer, seeking a Software Engineer opportunity driven by challenges and learning",
      "about.role": "Software Engineer | Full Stack .NET | Flutter",
      "about.p1": "I’m Muhammad. With <span data-years-since=\"2020-06\">6+</span> years of experience, I build full-stack .NET systems and Flutter apps that solve real business problems, from database design to launch and beyond. I started in networking, earning CCNA and CCNP around my Electronics and Communication Engineering degree, before moving into software development. That background still helps me design reliable systems.",
      "about.city": "<strong>City:</strong> Cairo, Egypt",
      "about.phone": "<strong>Phone:</strong><span class=\"phone-numbers\" dir=\"ltr\"><a href=\"tel:+201555333183\">+20 155 533 3183</a><a href=\"tel:+201040799977\">+20 104 079 9977</a></span>",
      "about.email": "<strong>Email:</strong> <a href=\"https://outlook.live.com/mail/0/deeplink/compose?to=Muhammad.gamal.hamam@outlook.com&subject=Hello%20Muhammad\" target=\"_blank\" rel=\"noopener\">Muhammad.gamal.hamam@outlook.com</a>",
      "about.specialize": "<strong>Specialize:</strong> Web Development | Mobile Development",
      "about.level": "<strong>Level:</strong> Senior",
      "about.freelance": "<strong>Freelance:</strong> Available",
      "about.graduated": "<strong>Graduated ITI:</strong> Jun 2020",
      "stats.years": "Years of experience", "stats.projects": "Projects built",
      "stats.flagship": "Flagship systems", "stats.tables": "Tables in largest database",
      "skills.title": "Skills",
      "skills.sub": "Technologies, frameworks and programming languages I work with",
      "skills.note": "Also: OOP, SOLID, Design Patterns, Clean Architecture, MVVM, System Analysis, Database Design, Agile / Scrum, REST APIs, WPF",
      "services.title": "Services",
      "services.sub": "What I can build for you: from idea and analysis to a deployed, working system",
      "svc1t": "Full Stack .NET",
      "svc1d": "Web applications with ASP.NET Core, MVC, Web API, SignalR, Entity Framework and SQL Server, with clean code, SOLID, and maintainable architecture",
      "svc2t": "Flutter Mobile Apps",
      "svc2d": "Cross-platform mobile apps with Flutter and Dart: Bloc / Provider / GetX state management, APIs, local storage, authentication and notifications",
      "svc3t": "Systems Analysis & Databases",
      "svc3d": "Requirements analysis, system workflows, and database design in SQL Server, Oracle, PostgreSQL and MongoDB, from specification to a working schema",
      "svc4t": "DevOps & CI/CD",
      "svc4d": "Source control, CI/CD pipelines, deployment and environment configuration with Azure DevOps and Git, for reliable, repeatable releases",
      "cert.title": "Certifications & Courses",
      "cert.sub": "Certified and continuously learning",
      "resume.title": "Resume",
      "resume.sub": "The full CV: career objective, core competencies, experience and education",
      "resume.objective": "Career Objective", "resume.competencies": "Core Competencies", "resume.education": "Education",
      "resume.objectiveText": "Senior Software Engineer with <span data-years-since=\"2020-06\">6+</span> years of experience in full stack .NET development, Flutter mobile applications, systems analysis, database design, and DevOps practices. Strong background in building scalable web and mobile solutions using ASP.NET Core, Entity Framework, Flutter, Dart, SQL Server, and modern software engineering practices. Skilled in clean code, problem solving, software architecture, Agile collaboration, and delivering reliable solutions across the full development lifecycle.",
      "resume.experience": "Experience",
      "resume.exp.dotnet1": "Designed and developed web applications using ASP.NET MVC, ASP.NET Core, Web API, Entity Framework, and SQL Server",
      "resume.exp.dotnet2": "Built backend services, implemented business logic, and supported database design and integration",
      "resume.exp.dotnet3": "Applied software engineering principles to deliver maintainable and scalable solutions",
      "resume.exp.flutter1": "Developed cross-platform mobile applications using Flutter and Dart",
      "resume.exp.flutter2": "Implemented state management using Bloc, Provider, and GetX",
      "resume.exp.flutter3": "Integrated APIs, local storage, authentication, notifications, and responsive UI components",
      "resume.exp.analyst1": "Analyzed business requirements and translated them into technical specifications",
      "resume.exp.analyst2": "Designed system workflows, database structures, and software solution outlines",
      "resume.exp.analyst3": "Supported planning and improvement of software processes and application architecture",
      "resume.exp.devops1": "Supported CI/CD workflows, source control, and deployment processes",
      "resume.exp.devops2": "Worked with Azure DevOps, Git, and environment configuration",
      "resume.exp.devops3": "Assisted in improving software delivery efficiency and release reliability",
      "resume.exp.sofcoNet1": "Contributed to web application development using ASP.NET MVC, Entity Framework, and SQL Server",
      "resume.exp.sofcoNet2": "Implemented features, fixed bugs, and supported team delivery",
      "resume.exp.sofcoNet3": "Worked remotely with the development team on feature development and maintenance",
      "resume.exp.sofcoFlutter1": "Developed mobile application features using Flutter",
      "resume.exp.sofcoFlutter2": "Implemented UI screens, API integration, and application improvements",
      "resume.exp.sofcoFlutter3": "Supported testing and refinement of mobile functionality",
      "resume.exp.intern1": "Trained on DevOps fundamentals, version control, and deployment workflows",
      "resume.exp.intern2": "Gained hands-on exposure to Azure DevOps and CI/CD practices",
      "resume.edu.diploma": "Professional Diploma | Professional Web Development & BI Track",
      "resume.edu.diplomaNote": "9-month program",
      "resume.edu.bachelor": "Bachelor of Electronics and Communication Engineering",
      "resume.edu.grade": "Grade: Very Good with Honor",
      "resume.comp.softwareEng": "Senior Software Engineering",
      "resume.comp.fullstack": "Full Stack .NET Development",
      "resume.comp.flutter": "Flutter Mobile Development",
      "resume.comp.analysis": "System Analysis and Database Design",
      "resume.comp.apis": "REST APIs, Integration, Authentication",
      "resume.comp.wpf": "WPF, Desktop Applications",
      "resume.download": "Download Resume (PDF)",
      "portfolio.title": "Projects",
      "portfolio.sub": "Featured systems first, then a selection from 25+ projects built, including freelance and client work",
      "portfolio.view": "View on GitHub",
      "portfolio.inDevelopment": "In active development",
      "portfolio.clientProject": "Client project (code private)",
      "portfolio.showMore": "Show more",
      "filter.all": "All", "filter.full": "Full-Stack", "filter.console": "Console", "filter.app": "Applications", "filter.front": "Front-End",
      "blog.title": "Blog",
      "blog.sub": "Practical notes from real projects: C#, SQL Server, Flutter and DevOps",
      "blog.readmore": "Read article →",
      "blog.a1.read": "2 min read",
      "blog.a1t": "Clean Architecture in .NET 11: a practical guide",
      "blog.a1e": "How I structure real systems so the next feature, or the next developer, never breaks what already works",
      "blog.a2.read": "2 min read",
      "blog.a2t": "SQL Server indexing: 5 mistakes that kill performance",
      "blog.a2e": "The indexing errors I see in almost every database, and the simple fixes that turn minutes into milliseconds",
      "blog.a3.read": "2 min read",
      "blog.a3t": "Flutter state management: Bloc vs Provider vs GetX",
      "blog.a3e": "Which one I choose for which app, after shipping real apps with all three",
      "blog.a4.read": "2 min read",
      "blog.a4t": "Flutter performance: 5 habits that kill your 60fps",
      "blog.a4e": "Your app doesn't need a faster phone. It needs fewer rebuilds. Five habits that turn a smooth UI into a stuttering one, and the fixes",
      "blog.a5.read": "2 min read",
      "blog.a5t": "Entity Framework: kill the N+1 query problem",
      "blog.a5e": "One loop, a hundred queries: how to spot N+1 in your code and fix it with a single Include",
      "blog.a6.read": "2 min read",
      "blog.a6t": "CI/CD for solo developers with Azure DevOps",
      "blog.a6e": "A pipeline you can set up in 30 minutes, and why even a one-person team needs it",
      "testi.title": "Testimonials",
      "testi.sub": "What clients and teammates say about working with Muhammad",
      "testi.note": "Worked with Muhammad? <a href=\"#contact\">Share your feedback</a>",
      "contact.title": "Contact",
      "contact.sub": "Interested in working together? Let’s talk",
      "contact.location": "Location", "contact.email": "Email", "contact.phone": "Phone & WhatsApp", "contact.city": "Cairo, Egypt",
      "ph.name": "Your Name", "ph.email": "Your Email", "ph.subject": "Subject", "ph.message": "Message",
      "form.send": "Send Message", "form.sent": "✓ Message sent",
      "form.err.required": "All fields are required.", "form.err.name": "Please enter at least 2 characters for your name.", "form.err.email": "Please enter a correct email address.", "form.sending": "Sending…", "form.err.send": "Form did not send ({reason}). Your mail app has opened with the message ready, just press Send.",
      "form.thanks": "<span class=\"sent-check\">✓</span> Thanks! I’ll be in touch soon.",
      "form.another": "Send another message →",
      "footer.cta.t": "Let’s work together",
      "footer.cta.p": "Have a project in mind? I’d love to hear about it",
      "footer.role": "Software Engineer"
    },
    ar: {
      "meta.title": "محمد جمال همام | مهندس برمجيات",
      "name.display": "محمد جمال همام",
      "nav.home": "الرئيسية", "nav.about": "نبذة عني", "nav.skills": "المهارات",
      "nav.services": "الخدمات", "nav.resume": "السيرة الذاتية",
      "nav.portfolio": "المشاريع", "nav.blog": "المدونة",
      "nav.testimonials": "آراء العملاء", "nav.contact": "تواصل معي",
      "hero.im": "أنا",
      "hero.roleSr": "مهندس برمجيات",
      "hero.quote": "الخبير في أي شيء كان يومًا ما مبتدئًا",
      "hero.available": "متاح للعمل الحر", "hero.exp": "سنوات الخبرة",
      "hero.projects": "شاهد المشاريع", "hero.contact": "تواصل معي",
      "about.title": "نبذة عني",
      "about.sub": "مهندس ملتزم وشغوف بالتعلم، أبحث عن فرصة كمهندس برمجيات في بيئة عمل تقودها التحديات والتعلم المستمر",
      "about.role": "مهندس برمجيات | Full Stack .NET | Flutter",
      "about.p1": "أنا محمد. بخبرة تتجاوز <span data-years-since=\"2020-06\">6</span> سنوات، أبني أنظمة Full Stack .NET وتطبيقات Flutter بتحل مشاكل حقيقية، من تصميم قاعدة البيانات لحد الإطلاق وما بعده. بدأت في مجال الشبكات، وحصلت على CCNA و CCNP في فترة دراستي لهندسة الإلكترونيات والاتصالات وبعدها، قبل أن أنتقل إلى تطوير البرمجيات. وهي خلفية ما زالت تساعدني في تصميم أنظمة موثوقة.",
      "about.city": "<strong>المدينة:</strong> القاهرة، مصر",
      "about.phone": "<strong>الهاتف:</strong><span class=\"phone-numbers\" dir=\"ltr\"><a href=\"tel:+201555333183\">+20 155 533 3183</a><a href=\"tel:+201040799977\">+20 104 079 9977</a></span>",
      "about.email": "<strong>البريد الإلكتروني:</strong> <a href=\"https://outlook.live.com/mail/0/deeplink/compose?to=Muhammad.gamal.hamam@outlook.com&subject=Hello%20Muhammad\" target=\"_blank\" rel=\"noopener\">Muhammad.gamal.hamam@outlook.com</a>",
      "about.specialize": "<strong>التخصص:</strong> تطوير الويب | تطوير الموبايل",
      "about.level": "<strong>المستوى:</strong> خبير",
      "about.freelance": "<strong>عمل حر:</strong> متاح",
      "about.graduated": "<strong>تخرجت من ITI:</strong> يونيو 2020",
      "stats.years": "سنوات الخبرة", "stats.projects": "مشروع منفذ",
      "stats.flagship": "أنظمة رئيسية", "stats.tables": "جدول في أكبر قاعدة بيانات",
      "skills.title": "المهارات",
      "skills.sub": "التقنيات والأطر ولغات البرمجة التي أعمل بها",
      "skills.note": "أيضًا: OOP, SOLID, Design Patterns, Clean Architecture, MVVM, System Analysis, Database Design, Agile / Scrum, REST APIs, WPF",
      "services.title": "الخدمات",
      "services.sub": "ما يمكنني بناؤه لك: من الفكرة والتحليل حتى نظام يعمل ومنشور",
      "svc1t": "Full Stack .NET",
      "svc1d": "تطبيقات ويب باستخدام ASP.NET Core و MVC و Web API و SignalR و Entity Framework و SQL Server، بكود نظيف و SOLID وبنية قابلة للصيانة",
      "svc2t": "تطبيقات Flutter",
      "svc2d": "تطبيقات موبايل متعددة المنصات باستخدام Flutter و Dart: إدارة الحالة Bloc / Provider / GetX، واجهات API، تخزين محلي، مصادقة وإشعارات",
      "svc3t": "تحليل الأنظمة وقواعد البيانات",
      "svc3d": "تحليل المتطلبات وسير العمل وتصميم قواعد البيانات في SQL Server و Oracle و PostgreSQL و MongoDB، من المواصفات حتى مخطط يعمل",
      "svc4t": "DevOps و CI/CD",
      "svc4d": "إدارة الكود وخطوط CI/CD والنشر وإعداد البيئات باستخدام Azure DevOps و Git، لإصدارات موثوقة وقابلة للتكرار",
      "cert.title": "الشهادات والدورات",
      "cert.sub": "معتمد وأتعلم باستمرار",
      "resume.title": "السيرة الذاتية",
      "resume.sub": "السيرة الذاتية كاملة: الهدف المهني، الكفاءات الأساسية، الخبرة، التعليم",
      "resume.objective": "الهدف المهني", "resume.competencies": "الكفاءات الأساسية", "resume.education": "التعليم",
      "resume.objectiveText": "مهندس برمجيات بخبرة تتجاوز <span data-years-since=\"2020-06\">6</span> سنوات في تطوير Full Stack باستخدام .NET، وتطبيقات Flutter للهواتف المحمولة، وتحليل النظم، وتصميم قواعد البيانات، وممارسات DevOps. أمتلك خبرة قوية في بناء حلول ويب وموبايل قابلة للتوسع باستخدام ASP.NET Core وEntity Framework وFlutter وDart وSQL Server، وفق أحدث ممارسات هندسة البرمجيات. متمكن من كتابة كود نظيف، وحل المشكلات، وتصميم المعماريات البرمجية، والعمل التعاوني وفق منهجية Agile، وتسليم حلول موثوقة عبر جميع مراحل دورة حياة التطوير.",
      "resume.experience": "الخبرة",
      "resume.exp.dotnet1": "تصميم وتطوير تطبيقات ويب باستخدام ASP.NET MVC و ASP.NET Core و Web API و Entity Framework و SQL Server",
      "resume.exp.dotnet2": "بناء خدمات خلفية، وتنفيذ منطق الأعمال، ودعم تصميم قواعد البيانات وتكاملها",
      "resume.exp.dotnet3": "تطبيق مبادئ هندسة البرمجيات لتسليم حلول قابلة للصيانة والتوسع",
      "resume.exp.flutter1": "تطوير تطبيقات موبايل متعددة المنصات باستخدام Flutter و Dart",
      "resume.exp.flutter2": "تنفيذ State Management باستخدام Bloc و Provider و GetX",
      "resume.exp.flutter3": "ربط الـ APIs، والتخزين المحلي، والمصادقة، والإشعارات، ومكونات واجهة مستخدم متجاوبة",
      "resume.exp.analyst1": "تحليل متطلبات الأعمال وتحويلها إلى مواصفات فنية",
      "resume.exp.analyst2": "تصميم سير عمل الأنظمة، وهياكل قواعد البيانات، ومخططات الحلول البرمجية",
      "resume.exp.analyst3": "دعم التخطيط وتطوير عمليات البرمجيات ومعمارية التطبيقات",
      "resume.exp.devops1": "دعم عمليات CI/CD والتحكم في الإصدارات وعمليات النشر",
      "resume.exp.devops2": "العمل مع Azure DevOps و Git وإعداد البيئات",
      "resume.exp.devops3": "المساهمة في تحسين كفاءة تسليم البرمجيات وموثوقية الإصدارات",
      "resume.exp.sofcoNet1": "المساهمة في تطوير تطبيقات الويب باستخدام ASP.NET MVC و Entity Framework و SQL Server",
      "resume.exp.sofcoNet2": "تنفيذ مزايا جديدة، وإصلاح الأخطاء، ومساندة الفريق في التسليم",
      "resume.exp.sofcoNet3": "العمل عن بُعد مع فريق التطوير على تطوير المزايا وصيانة التطبيقات",
      "resume.exp.sofcoFlutter1": "تطوير مزايا تطبيقات الموبايل باستخدام Flutter",
      "resume.exp.sofcoFlutter2": "تنفيذ شاشات الواجهة، وربط الـ APIs، وتحسين التطبيقات",
      "resume.exp.sofcoFlutter3": "دعم اختبار وظائف الموبايل وتحسينها",
      "resume.exp.intern1": "التدريب على أساسيات DevOps والتحكم في الإصدارات وعمليات النشر",
      "resume.exp.intern2": "خبرة عملية مع Azure DevOps وممارسات CI/CD",
      "resume.edu.diploma": "دبلومة مهنية في تطوير الويب وذكاء الأعمال (BI)",
      "resume.edu.diplomaNote": "برنامج مدته 9 أشهر",
      "resume.edu.bachelor": "بكالوريوس هندسة الإلكترونيات والاتصالات",
      "resume.edu.grade": "التقدير: جيد جدًا مع مرتبة الشرف",
      "resume.comp.softwareEng": "هندسة البرمجيات (Senior)",
      "resume.comp.fullstack": "تطوير Full Stack باستخدام .NET",
      "resume.comp.flutter": "تطوير تطبيقات الموبايل باستخدام Flutter",
      "resume.comp.analysis": "تحليل النظم وتصميم قواعد البيانات",
      "resume.comp.apis": "REST APIs، التكامل، المصادقة",
      "resume.comp.wpf": "WPF وتطبيقات سطح المكتب",
      "resume.download": "تحميل السيرة الذاتية (PDF)",
      "portfolio.title": "المشاريع",
      "portfolio.sub": "الأنظمة المميزة أولًا، ثم مجموعة مختارة من أكثر من 25 مشروعًا، بما فيها أعمال حرة ولعملاء",
      "portfolio.view": "عرض على GitHub",
      "portfolio.inDevelopment": "قيد التطوير",
      "portfolio.clientProject": "مشروع عميل (الكود خاص)",
      "portfolio.showMore": "عرض المزيد",
      "filter.all": "الكل", "filter.full": "متكامل", "filter.console": "كونسول", "filter.app": "تطبيقات", "filter.front": "واجهات",
      "blog.title": "المدونة",
      "blog.sub": "ملاحظات عملية من مشاريع حقيقية: C# و SQL Server و Flutter و DevOps",
      "blog.readmore": "اقرأ المقال ←",
      "blog.a1.read": "دقيقتان قراءة",
      "blog.a1t": "المعمارية النظيفة في .NET 11: دليل عملي",
      "blog.a1e": "كيف أبني الأنظمة الحقيقية بحيث لا تكسر الميزة التالية، أو المطور التالي، ما يعمل بالفعل",
      "blog.a2.read": "دقيقتان قراءة",
      "blog.a2t": "فهارس SQL Server: 5 أخطاء تقتل الأداء",
      "blog.a2e": "أخطاء الفهارس التي أراها في كل قاعدة بيانات تقريبًا، وإصلاحات بسيطة تحوّل الدقائق إلى أجزاء من الثانية",
      "blog.a3.read": "دقيقتان قراءة",
      "blog.a3t": "إدارة الحالة في Flutter: Bloc أم Provider أم GetX؟",
      "blog.a3e": "أيها أختار لأي تطبيق، بعد بناء تطبيقات حقيقية بالثلاثة",
      "blog.a4.read": "دقيقتان قراءة",
      "blog.a4t": "أداء Flutter: 5 عادات تقتل الـ 60fps",
      "blog.a4e": "تطبيقك لا يحتاج هاتفًا أسرع، بل إعادة بناء أقل. خمس عادات تحوّل الواجهة السلسة إلى واجهة متقطعة، وكيف تصلحها",
      "blog.a5.read": "دقيقتان قراءة",
      "blog.a5t": "Entity Framework: اقضِ على مشكلة N+1",
      "blog.a5e": "حلقة واحدة ومئة استعلام: كيف تكتشف N+1 في كودك وتصلحها بـ Include واحد",
      "blog.a6.read": "دقيقتان قراءة",
      "blog.a6t": "CI/CD للمطور المنفرد باستخدام Azure DevOps",
      "blog.a6e": "خط نشر تجهّزه في 30 دقيقة، ولماذا يحتاجه حتى فريق من شخص واحد",
      "testi.title": "آراء العملاء",
      "testi.sub": "ماذا يقول العملاء وزملاء العمل عن العمل مع محمد",
      "testi.note": "عملت مع محمد؟ <a href=\"#contact\">شارك رأيك</a>",
      "contact.title": "تواصل معي",
      "contact.sub": "مهتم بالعمل معًا؟ لنتحدث",
      "contact.location": "الموقع", "contact.email": "البريد الإلكتروني", "contact.phone": "الهاتف والواتساب", "contact.city": "القاهرة، مصر",
      "ph.name": "اسمك", "ph.email": "بريدك الإلكتروني", "ph.subject": "الموضوع", "ph.message": "رسالتك",
      "form.send": "أرسل الرسالة", "form.sent": "✓ تم إرسال الرسالة",
      "form.err.required": "كل الحقول مطلوبة.", "form.err.name": "من فضلك أدخل حرفين على الأقل في الاسم.", "form.err.email": "من فضلك أدخل بريدًا إلكترونيًا صحيحًا.", "form.sending": "جارٍ الإرسال…", "form.err.send": "تعذّر إرسال النموذج ({reason}). تم فتح تطبيق البريد والرسالة جاهزة، اضغط إرسال فقط.",
      "form.thanks": "<span class=\"sent-check\">✓</span> شكرًا! هتواصل معاك قريب.",
      "form.another": "أرسل رسالة أخرى ←",
      "footer.cta.t": "لنعمل معًا",
      "footer.cta.p": "لديك مشروع في ذهنك؟ يسعدني أن أسمع عنه",
      "footer.role": "مهندس برمجيات"
    }
  };

  var TYPED = {
    en: ["Software Engineer", "Full Stack .NET Developer", "Flutter Developer", "Systems Analyst"],
    ar: ["مهندس برمجيات", "مطوّر Full Stack .NET", "مطوّر Flutter", "محلل أنظمة"]
  };

  /* ================= Blog articles (full text in English) ================= */
  var ARTICLES = {
    1: { tag: "C#", date: "Nov 2026", body:
      "<p>Clean Architecture is not about folders. It is about one rule: the inside of your system must never depend on the outside. Your business logic should not know whether data comes from SQL Server, a file, or an API, and it should not care.</p>" +
      "<p>In my .NET 11 systems I use four layers. <strong>Domain</strong> holds the entities and the rules that are true no matter what. <strong>Application</strong> holds the use cases: what the system does, step by step. <strong>Infrastructure</strong> holds the database, the email sender, the file storage, everything that can change. <strong>Presentation</strong> is the console menu, the API controller, or the UI, nothing more.</p>" +
      "<p>Dependencies point inward only. Infrastructure depends on Application, Application depends on Domain, and Domain depends on nothing. That one rule is what makes a 94-table system like E-Commerce Management System still easy to change: when I replaced the discount logic, I changed one service, not fifty screens.</p>" +
      "<p>The practical test I use: can I swap SQL Server for an in-memory list and run the whole system without touching the business logic? If yes, the architecture is clean. If no, the leak is exactly where the pain will come from later.</p>" +
      "<p>Start small. You do not need a framework or a template. One folder per layer, interfaces between them, and the discipline to never let a controller talk to the database directly. That is 90% of Clean Architecture.</p>" ,
      ar: "<p>الـ Clean Architecture ليست مسألة مجلدات. إنها قاعدة واحدة: الجزء الداخلي من نظامك يجب ألا يعتمد أبدًا على الجزء الخارجي. منطق الأعمال لا يجب أن يعرف هل تأتي البيانات من SQL Server أم من ملف أم من API، ولا يجب أن يهتم.</p>" +
      "<p>في أنظمتي المبنية على .NET 11 أستخدم أربع طبقات. طبقة <strong>Domain</strong> تحتوي الكيانات والقواعد الصحيحة مهما حدث. طبقة <strong>Application</strong> تحتوي حالات الاستخدام: ما الذي يفعله النظام، خطوة بخطوة. طبقة <strong>Infrastructure</strong> تحتوي قاعدة البيانات ومرسل البريد والتخزين، كل ما يمكن أن يتغير. أما طبقة <strong>Presentation</strong> فهي قائمة الكونسول أو الـ API controller أو الواجهة، ولا شيء أكثر.</p>" +
      "<p>الاعتماديات تشير إلى الداخل فقط. Infrastructure تعتمد على Application، وApplication تعتمد على Domain، وDomain لا تعتمد على شيء. هذه القاعدة الواحدة هي ما يجعل نظامًا من 94 جدولًا مثل E-Commerce Management System سهل التعديل: عندما استبدلت منطق الخصومات، غيّرت خدمة واحدة، وليس خمسين شاشة.</p>" +
      "<p>الاختبار العملي الذي أستخدمه: هل أستطيع استبدال SQL Server بقائمة في الذاكرة وتشغيل النظام كاملًا دون المساس بمنطق الأعمال؟ إن كانت الإجابة نعم، فالمعمارية نظيفة. وإن كانت لا، فمكان التسريب هو بالضبط المكان الذي سيأتي منه الألم لاحقًا.</p>" +
      "<p>ابدأ صغيرًا. لا تحتاج إطار عمل ولا قالبًا جاهزًا. مجلد واحد لكل طبقة، وواجهات (interfaces) بينها، والانضباط في ألا تدع controller يتحدث مع قاعدة البيانات مباشرة. هذا هو 90% من الـ Clean Architecture.</p>" },
    2: { tag: "SQL Server", date: "Nov 2026", body:
      "<p>Most slow databases I review do not have a hardware problem. They have an indexing problem, and usually one of these five mistakes.</p>" +
      "<p><strong>1. No index on the foreign key.</strong> Every join on an unindexed foreign key is a full table scan. If a column appears in a JOIN or a WHERE, it probably needs an index.</p>" +
      "<p><strong>2. Indexing everything.</strong> Every index slows down INSERT, UPDATE and DELETE, and costs storage. Index what you query, not what exists.</p>" +
      "<p><strong>3. SELECT * in production code.</strong> It defeats covering indexes and drags columns nobody asked for across the network. Name your columns.</p>" +
      "<p><strong>4. Functions on indexed columns.</strong> <code>WHERE YEAR(CreatedAt) = 2026</code> cannot use the index on CreatedAt. Rewrite it as a range: <code>CreatedAt &gt;= '2026-01-01' AND CreatedAt &lt; '2027-01-01'</code>.</p>" +
      "<p><strong>5. Never maintaining indexes.</strong> Fragmentation grows with every write. A regular rebuild or reorganize, and updated statistics, is part of the job, not an optional extra.</p>" +
      "<p>Before adding an index, read the execution plan. It tells you exactly which scan hurts. After adding it, measure again. An index that does not show up in a plan is an index you do not need.</p>" ,
      ar: "<p>معظم قواعد البيانات البطيئة التي أراجعها لا تعاني من مشكلة في العتاد. إنها تعاني من مشكلة في الفهارس، وعادةً ما تكون واحدة من هذه الأخطاء الخمسة.</p>" +
      "<p><strong>1. لا يوجد فهرس على المفتاح الأجنبي.</strong> كل JOIN على مفتاح أجنبي بلا فهرس يعني مسحًا كاملًا للجدول. إذا ظهر عمود في JOIN أو WHERE، فغالبًا يحتاج إلى فهرس.</p>" +
      "<p><strong>2. فهرسة كل شيء.</strong> كل فهرس يُبطئ INSERT وUPDATE وDELETE، ويكلّف مساحة تخزين. فهرِس ما تستعلم عنه، لا ما هو موجود.</p>" +
      "<p><strong>3. استخدام SELECT * في كود الإنتاج.</strong> إنه يُبطل فائدة الفهارس المغطاة (covering indexes) ويسحب أعمدة لم يطلبها أحد عبر الشبكة. حدّد أعمدتك بالاسم.</p>" +
      "<p><strong>4. استخدام دوال على أعمدة مفهرسة.</strong> <code>WHERE YEAR(CreatedAt) = 2026</code> لا يمكنه استخدام الفهرس على CreatedAt. أعد كتابته كنطاق: <code>CreatedAt &gt;= '2026-01-01' AND CreatedAt &lt; '2027-01-01'</code>.</p>" +
      "<p><strong>5. عدم صيانة الفهارس أبدًا.</strong> التجزئة (fragmentation) تنمو مع كل عملية كتابة. إعادة البناء أو إعادة التنظيم بشكل دوري، مع تحديث الإحصائيات، جزء من العمل، وليست إضافة اختيارية.</p>" +
      "<p>قبل إضافة أي فهرس، اقرأ خطة التنفيذ (execution plan). إنها تخبرك بالضبط أي مسح (scan) هو المؤلم. وبعد إضافته، قِس مرة أخرى. الفهرس الذي لا يظهر في أي خطة هو فهرس لا تحتاجه.</p>" },
    3: { tag: "Flutter", date: "Nov 2026", body:
      "<p>Every Flutter developer asks the same question: Bloc, Provider, or GetX? After shipping production apps with all three, here is how I choose.</p>" +
      "<p><strong>Provider</strong> is the simplest. For small apps, forms, and settings screens, it is all you need. It is part of the official ecosystem, easy to teach, and hard to misuse badly. If your app has a handful of screens, start here.</p>" +
      "<p><strong>Bloc</strong> is the most disciplined. Events in, states out, everything testable. For apps with complex business rules, carts, orders, payments, multi-step flows, Bloc pays for itself. The cost is boilerplate: more files, more ceremony. In a team, that ceremony is a feature, not a bug: everyone reads the same pattern.</p>" +
      "<p><strong>GetX</strong> is the fastest to write. Routing, state, and dependency injection in a few lines. For prototypes and solo projects with tight deadlines it is genuinely productive. The risk is magic: things happen implicitly, and a large GetX codebase can become hard to trace.</p>" +
      "<p>My rule of thumb: solo prototype: GetX. Small production app: Provider. Serious app with a team: Bloc. And whatever you choose, keep the state logic out of the widgets. A widget should display state, never own it.</p>" ,
      ar: "<p>كل مطور Flutter يسأل السؤال نفسه: Bloc أم Provider أم GetX؟ بعد أن نشرت تطبيقات إنتاجية بالثلاثة، هذه هي طريقتي في الاختيار.</p>" +
      "<p><strong>Provider</strong> هو الأبسط. للتطبيقات الصغيرة والنماذج وشاشات الإعدادات، هو كل ما تحتاجه. إنه جزء من المنظومة الرسمية، سهل التعليم، ويصعب إساءة استخدامه بشكل كبير. إذا كان تطبيقك يحتوي على عدد قليل من الشاشات، ابدأ من هنا.</p>" +
      "<p><strong>Bloc</strong> هو الأكثر انضباطًا. أحداث تدخل وحالات تخرج، وكل شيء قابل للاختبار. للتطبيقات ذات قواعد الأعمال المعقدة، السلال والطلبات والمدفوعات والتدفقات متعددة الخطوات، فإن Bloc يستحق ثمنه. الثمن هو الكود النمطي (boilerplate): ملفات أكثر وطقوس أكثر. وفي الفريق، هذه الطقوس ميزة وليست عيبًا: الجميع يقرأ النمط نفسه.</p>" +
      "<p><strong>GetX</strong> هو الأسرع في الكتابة. التوجيه (routing) والحالة وحقن الاعتماديات في أسطر قليلة. للنماذج الأولية والمشاريع الفردية ذات المواعيد الضيقة، إنه منتج فعلًا. أما الخطر فهو «السحر»: أشياء تحدث ضمنيًا، وقاعدة كود GetX كبيرة قد يصعب تتبّعها.</p>" +
      "<p>قاعدتي العملية: نموذج أولي فردي: GetX. تطبيق إنتاجي صغير: Provider. تطبيق جاد مع فريق: Bloc. ومهما اخترت، أبقِ منطق الحالة خارج الـ widgets. الـ widget يجب أن يعرض الحالة، لا أن يملكها.</p>" },
    4: { tag: "Flutter", date: "Nov 2026", body:
      "<p>A Flutter app that drops frames doesn't have a slow phone problem. It has a rebuild problem. Flutter can render 60 frames per second easily, until your widgets rebuild far more often than they should. Here are the five habits I see most, and what to do instead.</p>" +
      "<p><strong>1. Rebuilding the whole screen for one value.</strong> Calling <code>setState</code> at the top of a large widget tree rebuilds everything below it. Split the changing part into its own small widget, or use a <code>ValueListenableBuilder</code> or <code>Selector</code> so only the widget that displays the value rebuilds.</p>" +
      "<p><strong>2. Building lists the expensive way.</strong> A <code>ListView</code> with hundreds of children built at once is a jank machine. Use <code>ListView.builder</code> so items are built only when they scroll into view, and keep each item's build method cheap: no network calls, no heavy formatting inside <code>build</code>.</p>" +
      "<p><strong>3. Skipping const.</strong> Every <code>const</code> constructor you skip is work the framework repeats on every rebuild. Mark widgets <code>const</code> wherever the inputs never change, especially the static parts of a screen that sit next to the parts that do change.</p>" +
      "<p><strong>4. Expensive work inside build.</strong> Parsing dates, formatting numbers, filtering lists: if it runs inside <code>build</code>, it runs on every frame. Compute it once, cache it, or move it into the state layer. <code>build</code> should describe the UI, not do the work.</p>" +
      "<p><strong>5. Ignoring RepaintBoundary.</strong> When an animated widget repaints, everything in the same layer repaints with it. Wrap animated or frequently changing widgets in a <code>RepaintBoundary</code> so the rest of the screen stays untouched.</p>" +
      "<p>How do you know you have a problem? Open DevTools, turn on the performance overlay, and watch the frame times. A frame that takes more than 16 milliseconds is a dropped frame, and the timeline tells you exactly which widget caused it. Fix the worst one first, measure again, and repeat.</p>",
      ar: "<p>تطبيق Flutter الذي تسقط إطاراته لا يعاني من مشكلة هاتف بطيء. إنه يعاني من مشكلة إعادة بناء. يستطيع Flutter عرض 60 إطارًا في الثانية بسهولة، إلى أن تُعاد بناء الـ widgets أكثر بكثير مما يجب. هذه هي العادات الخمس التي أراها أكثر، وما الذي تفعله بدلًا منها.</p>" +
      "<p><strong>1. إعادة بناء الشاشة كاملة من أجل قيمة واحدة.</strong> استدعاء <code>setState</code> في أعلى شجرة widgets كبيرة يعيد بناء كل ما تحته. افصل الجزء المتغير في widget صغير مستقل، أو استخدم <code>ValueListenableBuilder</code> أو <code>Selector</code> بحيث يُعاد بناء الـ widget الذي يعرض القيمة فقط.</p>" +
      "<p><strong>2. بناء القوائم بالطريقة المكلفة.</strong> قائمة <code>ListView</code> تحتوي مئات العناصر المبنية دفعة واحدة هي آلة تقطيع. استخدم <code>ListView.builder</code> بحيث تُبنى العناصر فقط عندما تظهر في الشاشة، وأبقِ دالة build لكل عنصر رخيصة: لا استدعاءات شبكة ولا تنسيق ثقيل داخل <code>build</code>.</p>" +
      "<p><strong>3. تجاهل const.</strong> كل constructor من نوع <code>const</code> تتخطاه هو عمل يكرره الإطار في كل إعادة بناء. اجعل الـ widgets من نوع <code>const</code> أينما كانت المدخلات لا تتغير أبدًا، خاصة الأجزاء الثابتة من الشاشة التي تقع بجانب الأجزاء المتغيرة.</p>" +
      "<p><strong>4. عمل مكلف داخل build.</strong> تحليل التواريخ وتنسيق الأرقام وتصفية القوائم: إذا كان يعمل داخل <code>build</code>، فإنه يعمل في كل إطار. احسبه مرة واحدة، أو خزّنه، أو انقله إلى طبقة الحالة. دالة <code>build</code> يجب أن تصف الواجهة، لا أن تقوم بالعمل.</p>" +
      "<p><strong>5. تجاهل RepaintBoundary.</strong> عندما يعيد الرسم (repaint) عنصر متحرك، يعيد كل ما في الطبقة نفسها الرسم معه. غلّف الـ widgets المتحركة أو كثيرة التغير في <code>RepaintBoundary</code> حتى تبقى بقية الشاشة دون مساس.</p>" +
      "<p>كيف تعرف أن لديك مشكلة؟ افتح DevTools، وفعّل تراكب الأداء (performance overlay)، وراقب أزمنة الإطارات. الإطار الذي يستغرق أكثر من 16 مللي ثانية هو إطار مفقود، والخط الزمني يخبرك بالضبط أي widget سببه. أصلح الأسوأ أولًا، وقِس مرة أخرى، وكرر.</p>" },
    5: { tag: ".NET", date: "Oct 2026", body:
      "<p>The N+1 problem is the most common performance bug in Entity Framework code, and it hides in the most innocent-looking loop.</p>" +
      "<p>You load 100 orders. Then, for each order, you read <code>order.Customer.Name</code>. Entity Framework fires one query for the orders, and then one more query per order to load its customer. One loop, 101 queries. With 1,000 orders it is 1,001 queries, and your page takes seconds instead of milliseconds.</p>" +
      "<p>The fix is usually one word: <code>Include</code>. <code>context.Orders.Include(o =&gt; o.Customer).ToList()</code> loads orders and customers in a single query. For deeper graphs, <code>ThenInclude</code> chains further. For read-only lists, add <code>AsNoTracking()</code>, it skips change tracking you do not need and makes the query faster still.</p>" +
      "<p>How do you know you have the problem? Turn on logging and watch the query count. If one request produces dozens of nearly identical queries, you found it. Or project directly: <code>Select(o =&gt; new { o.Id, CustomerName = o.Customer.Name })</code> fetches exactly the columns you display and nothing else.</p>" +
      "<p>Rule of thumb: a page should fire a handful of queries, not a hundred. Count them once per feature, and the N+1 problem stops being invisible.</p>" ,
      ar: "<p>مشكلة N+1 هي أشهر أخطاء الأداء في كود Entity Framework، وتختبئ في أبريء حلقة (loop) يمكن أن تراها.</p>" +
      "<p>تحمّل 100 طلب. ثم، لكل طلب، تقرأ <code>order.Customer.Name</code>. يطلق Entity Framework استعلامًا واحدًا للطلبات، ثم استعلامًا آخر لكل طلب لتحميل عميله. حلقة واحدة، 101 استعلام. ومع 1,000 طلب تصبح 1,001 استعلام، وتستغرق صفحتك ثواني بدلًا من أجزاء من الثانية.</p>" +
      "<p>والحل عادةً كلمة واحدة: <code>Include</code>. فالكود <code>context.Orders.Include(o =&gt; o.Customer).ToList()</code> يحمّل الطلبات والعملاء في استعلام واحد. وللرسوم البيانية الأعمق، يربط <code>ThenInclude</code> المزيد. أما للقوائم للقراءة فقط، فأضف <code>AsNoTracking()</code>، إنه يتخطى تتبّع التغييرات الذي لا تحتاجه، ويجعل الاستعلام أسرع.</p>" +
      "<p>كيف تعرف أن لديك المشكلة؟ فعّل التسجيل (logging) وراقب عدد الاستعلامات. إذا أنتج طلب واحد عشرات الاستعلامات المتشابهة تقريبًا، فقد وجدتها. أو اعرض مباشرة: <code>Select(o =&gt; new { o.Id, CustomerName = o.Customer.Name })</code> يجلب بالضبط الأعمدة التي تعرضها ولا شيء غيرها.</p>" +
      "<p>القاعدة العملية: الصفحة يجب أن تطلق حفنة من الاستعلامات، لا مئة. عُدّها مرة واحدة لكل ميزة، وستتوقف مشكلة N+1 عن كونها خفية.</p>" },
    6: { tag: "DevOps", date: "Oct 2026", body:
      "<p>“CI/CD is for teams” is a myth. As a solo developer, a pipeline saves you from your own worst enemy: the manual deploy at 1 a.m.</p>" +
      "<p>Here is the minimal setup I use with Azure DevOps, and it takes about 30 minutes. One repository, one pipeline file. On every push to main, the pipeline restores packages, builds the solution, and runs the tests. If the build fails, nothing deploys, the failure is visible before the user ever sees it.</p>" +
      "<p>Deployment is a second stage: publish the build output to the server, or to a staging slot first. The key rule is that the only way to production is through the pipeline. No copying files by hand, no “quick fix on the server”. If it is not in the repository, it does not exist.</p>" +
      "<p>The payoff appears the first time you break something. Instead of debugging a live server, you look at the pipeline log, fix the code, push, and watch it go green. Thirty minutes of setup buys you that confidence on every release after.</p>" +
      "<p>Start with build + test. Add deployment next week. Add staging when you need it. A pipeline that does one thing reliably beats a perfect pipeline that was never built.</p>" ,
      ar: "<p>«الـ CI/CD للفرق» خرافة. كمطور فردي، خط الأنابيب (pipeline) ينقذك من أسوأ أعدائك: النشر اليدوي في الواحدة بعد منتصف الليل.</p>" +
      "<p>إليك الإعداد الأدنى الذي أستخدمه مع Azure DevOps، ويستغرق حوالي 30 دقيقة. مستودع واحد وملف pipeline واحد. مع كل push إلى main، يستعيد خط الأنابيب الحزم ويبني الحل ويشغّل الاختبارات. وإذا فشل البناء، لا يُنشر شيء، يظهر الفشل قبل أن يراه المستخدم أبدًا.</p>" +
      "<p>النشر هو المرحلة الثانية: نشر ناتج البناء إلى الخادم، أو إلى بيئة staging أولًا. القاعدة الأساسية هي أن الطريق الوحيد إلى الإنتاج يمر عبر خط الأنابيب. لا نسخ ملفات يدويًا، ولا «إصلاح سريع على الخادم». إذا لم يكن في المستودع، فهو غير موجود.</p>" +
      "<p>ويظهر العائد في أول مرة تكسر فيها شيئًا. بدلًا من تصحيح أخطاء خادم حي، تنظر إلى سجل خط الأنابيب، وتصلح الكود، وتدفع التغيير، وتشاهده يتحول إلى اللون الأخضر. ثلاثون دقيقة من الإعداد تشتري لك هذه الثقة في كل إصدار بعدها.</p>" +
      "<p>ابدأ بالبناء + الاختبار. وأضف النشر الأسبوع المقبل. وأضف بيئة staging عندما تحتاجها. خط أنابيب يفعل شيئًا واحدًا بموثوقية يتفوق على خط أنابيب مثالي لم يُبنَ أبدًا.</p>" }
  };

  /* ================= Language ================= */
  var lang = "en";
  try { lang = localStorage.getItem("MG-Lang") === "ar" ? "ar" : "en"; } catch (e) { /* ignore */ }

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || "";
  }

  /* Lets main.js show the sent-state texts in the current language. */
  window.__sentTexts = function () { return { thanks: t("form.thanks"), sent: t("form.sent") }; };
  window.__formTexts = function () { return { required: t("form.err.required"), name: t("form.err.name"), email: t("form.err.email"), sending: t("form.sending"), sendFailed: t("form.err.send"), send: t("form.send") }; };

  function applyLang(next) {
    lang = next === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("meta.title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.innerHTML = v;
    });
    if (window.__fillYears) window.__fillYears(); /* fill any [data-years-since] span just injected by a translation */
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n-ph"));
      if (v) { el.setAttribute("placeholder", v); el.setAttribute("aria-label", v); }
    });
    var label = document.getElementById("lang-label");
    if (label) label.textContent = lang === "ar" ? "EN" : "عربي";
    if (window.__setTypedItems) window.__setTypedItems(TYPED[lang]);
    /* Keep an already-sent form translated. */
    var form = document.getElementById("contact-form");
    if (form && form.classList.contains("sent")) {
      var btn = document.getElementById("submit-btn");
      var st = document.getElementById("form-status");
      if (btn) btn.textContent = t("form.sent");
      if (st) st.innerHTML = t("form.thanks");
    }
    try { localStorage.setItem("MG-Lang", lang); } catch (e) { /* private mode */ }
  }

  var toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.addEventListener("click", function () {
    applyLang(lang === "ar" ? "en" : "ar");
  });
  applyLang(lang);

  /* ================= Blog modal ================= */
  var modal = document.getElementById("blog-modal");
  var modalTitle = document.getElementById("blog-modal-title");
  var modalMeta = document.getElementById("blog-modal-meta");
  var modalBody = document.getElementById("blog-modal-body");
  var modalClose = document.getElementById("blog-modal-close");
  var blogOpener = null;
  function closeBlog() {
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = ""; /* restore page scroll */
    if (blogOpener) { blogOpener.focus(); blogOpener = null; }
  }
  function openBlog(card) {
    var id = card.getAttribute("data-article");
    var a = ARTICLES[id];
    if (!a || !modal) return;
    modalTitle.textContent = t("blog.a" + id + "t");
    modalMeta.textContent = a.tag + " • " + a.date + " • " + t("blog.a" + id + ".read");
    var bodyHtml = a.body;
    if (lang === "ar") bodyHtml = a.ar ? a.ar : "<p class=\"blog-lang-note\">المقال الكامل باللغة الإنجليزية.</p>" + a.body;
    modalBody.innerHTML = bodyHtml;
    blogOpener = card;
    modal.classList.add("open");
    document.body.style.overflow = "hidden"; /* lock the page behind the modal */
    if (modalClose) modalClose.focus();
  }
  document.querySelectorAll(".blog-card").forEach(function (card) {
    card.addEventListener("click", function () { openBlog(card); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBlog(card); }
    });
  });
  if (modalClose) modalClose.addEventListener("click", closeBlog);
  if (modal) modal.addEventListener("click", function (e) { if (e.target === modal) closeBlog(); });
  /* Focus trap: Tab cycles inside the modal instead of reaching the page behind it. */
  if (modal) modal.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = modal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
    f = Array.prototype.filter.call(f, function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBlog(); });
})();
