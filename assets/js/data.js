/* Muhammad Gamal — Portfolio content data.
   SINGLE SOURCE OF TRUTH for the sections that change over time:
   projects, skills, certifications, testimonials.
   The site renders these sections from this file (see main.js) — to change
   anything below, edit ONLY this file, then rebuild the preview / upload.

   HOW TO ADD A PROJECT:
     1. Copy one entry in "projects" and change title / tech / cat / img / link.
     2. "cat": "full" (Full-Stack) | "application" (Applications) | "front" (Front-End).
     3. "img": a 700x360 image in assets/img/portfolio/ — an SVG placeholder
        or a real screenshot (.jpg / .webp). Name a real screenshot after the
        project slug, e.g. prime-ecommerce.jpg.
     4. "link": the GitHub URL — or null if there is no public repo.
        With no link the card shows the "In active development" pill;
        "status": "client" shows "Client project — code private" instead.
   HOW TO DELETE: remove the entry. HOW TO EDIT: change the line.
   Same idea for skills (name + percent), certs (title + issuer + year)
   and testimonials (quote + name + role; lang "ar" or "en"). */
(function () {
  "use strict";
  window.SITE_DATA = {
    projects: [
      { slug: "prime-ecommerce", title: "PrimeEcommerce V5", tech: "Full-Stack • C# .NET 11 • SQL Server — 94 tables, 18 sections, 50 KPIs, Amazon-like logic: offers, coupons, subscriptions, memberships, role-based access", cat: "full", img: "assets/img/portfolio/prime-ecommerce.svg", alt: "PrimeEcommerce V5 — Amazon-like e-commerce system", link: null, status: "dev" },
      { slug: "bank-system", title: "Bank Management System", tech: "Full-Stack • C# .NET 11 • SQL Server — 60 tables, console system with roles and full banking operations", cat: "full", img: "assets/img/portfolio/bank-system.svg", alt: "Bank Management System in C# .NET 11", link: null, status: "dev" },
      { slug: "clinic-system", title: "Cliniquoo — Clinic System", tech: "Full-Stack • C# .NET 11 • SQL Server — clinic management, clean code, ready for SOLID / Clean Architecture", cat: "full", img: "assets/img/portfolio/clinic-system.svg", alt: "Cliniquoo clinic management system", link: null, status: "dev" },
      { slug: "ecommerce-aspnet", title: "E-Commerce — ASP.NET MVC", tech: "Full-Stack • ASP.NET MVC • SignalR • Entity Framework (CodeFirst) • SQL Server", cat: "full", img: "assets/img/portfolio/ecommerce-aspnet.svg", alt: "E-Commerce web application ASP.NET MVC", link: "https://github.com/MuhammadGamalHamam/E-Commerce-WebsApp-Using-ASP.NETMVC-SignalR-EntityFramework-CodeFirst--MSSQLServer", status: "dev" },
      { slug: "news-app", title: "News App", tech: "Application • Flutter", cat: "application", img: "assets/img/portfolio/news-app.svg", alt: "News App", link: "https://github.com/MuhammadGamalHamam/News_App", status: "dev" },
      { slug: "quiz-app", title: "Quiz App", tech: "Application • Flutter • Get", cat: "application", img: "assets/img/portfolio/quiz-app.svg", alt: "Quiz App", link: "https://github.com/MuhammadGamalHamam/Quiz_App", status: "dev" },
      { slug: "notes-app", title: "Notes App", tech: "Application • Flutter • Sqflite", cat: "application", img: "assets/img/portfolio/notes-app.svg", alt: "Notes App", link: "https://github.com/MuhammadGamalHamam/Notes_App", status: "dev" },
      { slug: "expenses-app", title: "Expenses App", tech: "Application • Flutter • Sqflite", cat: "application", img: "assets/img/portfolio/expenses-app.svg", alt: "Expenses App", link: "https://github.com/MuhammadGamalHamam/Expenses_App", status: "dev" },
      { slug: "signup-ui", title: "Signup & Signin UI", tech: "Application • Flutter", cat: "application", img: "assets/img/portfolio/signup-ui.svg", alt: "Signup and Signin UI", link: "https://github.com/MuhammadGamalHamam/Signup_and_Signin_UI", status: "dev" },
      { slug: "calculator-app", title: "Calculator App", tech: "Application • Flutter • Math Expressions", cat: "application", img: "assets/img/portfolio/calculator-app.svg", alt: "Calculator App", link: "https://github.com/MuhammadGamalHamam/Calculator-App", status: "dev" },
      { slug: "food-restaurant", title: "Food Restaurant Website", tech: "Front-End • HTML • CSS • JavaScript", cat: "front", img: "assets/img/portfolio/food-restaurant.svg", alt: "Food Restaurant Website", link: "https://github.com/MuhammadGamalHamam/Food._Resturant_Website", status: "dev" },
      { slug: "bookstore", title: "Bookstore Website", tech: "Front-End • HTML • CSS • JavaScript", cat: "front", img: "assets/img/portfolio/bookstore.svg", alt: "Bookstore Website", link: "https://github.com/MuhammadGamalHamam/Bookstore_Website", status: "dev" },
      { slug: "room-homepage", title: "Room Homepage", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/room-homepage.svg", alt: "Room Homepage", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Room-Homepage", status: "dev" },
      { slug: "pod-website", title: "Pod — Request Access", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/pod-website.svg", alt: "Pod Request Access landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Pod-Request-Access-Landing-Page", status: "dev" },
      { slug: "insure-landing", title: "Insure Landing Page", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/insure-landing.svg", alt: "Insure landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Insure-Landing-page", status: "dev" },
      { slug: "chat-illustration", title: "Chat App CSS Illustration", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/chat-illustration.svg", alt: "Chat App CSS Illustration", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Chat-App-CSS-Illustration", status: "dev" },
      { slug: "clipboard-landing", title: "Clipboard Landing Page", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/clipboard-landing.svg", alt: "Clipboard landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Clipboard-Landing-Page", status: "dev" },
      { slug: "tracking-intro", title: "Project Tracking Intro", tech: "Front-End • Frontend Mentor", cat: "front", img: "assets/img/portfolio/tracking-intro.svg", alt: "Project tracking intro component", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Tracking-Intro-Component", status: "dev" },
      { slug: "rest-countries", title: "REST Countries API", tech: "Front-End • JavaScript • REST API • Theme Switcher", cat: "front", img: "assets/img/portfolio/rest-countries.svg", alt: "REST Countries API with color theme switcher", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-REST-Countries-API-with-color-theme-switcher", status: "dev" }
    ],
    skills: [
      { name: "C# | .NET 11 | ASP.NET Core", pct: 95 },
      { name: "ASP.NET MVC | Web API | SignalR", pct: 90 },
      { name: "LINQ | Entity Framework", pct: 90 },
      { name: "SQL Server", pct: 90 },
      { name: "Oracle | PostgreSQL | MongoDB | SQLite", pct: 75 },
      { name: "Flutter | Dart", pct: 85 },
      { name: "Angular | ReactJS | TypeScript", pct: 80 },
      { name: "NodeJS (Express | Socket.IO)", pct: 75 },
      { name: "Azure DevOps | CI/CD | Git", pct: 85 },
      { name: "HTML5 | CSS3 | JavaScript | Bootstrap", pct: 85 },
      { name: "Power BI", pct: 80 }
    ],
    certs: [
      { title: "Flutter Payment Integration: Stripe, PayPal & More", issuer: "Udemy — Tharwat Samy", year: "2023" },
      { title: "Flutter Clean Architecture", issuer: "Udemy — Usama Elgendy", year: "2022" },
      { title: "Flutter Advanced Course — Bloc & MVVM", issuer: "Udemy — Tharwat Samy", year: "2022" },
      { title: "The Complete Flutter & Dart Development Course", issuer: "Udemy — Abdullah Mansour", year: "2021" },
      { title: "The Complete 2020 Flutter Development Bootcamp with Dart", issuer: "Udemy — Dr. Angela Yu", year: "2021" },
      { title: "Flutter & Dart - The Complete Guide", issuer: "Udemy — Hassan Fulaih", year: "2021" },
      { title: "Oracle Developer 11g Track", issuer: "SQL, PL/SQL, Forms, Reports", year: "2018" },
      { title: "Border Gateway Protocol (BGP)", issuer: "Networking", year: "2017" },
      { title: "Multiprotocol Label Switching (MPLS)", issuer: "Networking", year: "2017" },
      { title: "CCNP — Routing & Switching (300-101) (300-115)", issuer: "Cisco Certified Network Professional", year: "2017" },
      { title: "Microsoft Certified Solutions Associate (MCSA) 2012", issuer: "Microsoft", year: "2016" },
      { title: "CCNA — Routing & Switching (200-125)", issuer: "Cisco Certified Network Associate", year: "2017" }
    ],
    testimonials: [
      { lang: "ar", quote: "حل مشكلة أداء قاعدة البيانات اللي عانينا منها شهور، وصار الاستعلام ياخذ ثواني بدل دقائق.", name: "المهندس. تركي الشهري", role: "الرئيس التنفيذي لشركة تقنية • السعودية" },
      { lang: "en", quote: "Delivered on schedule, and the codebase is clean and well documented — easy for our team to maintain.", name: "Mr. James Whitfield", role: "CTO • e-commerce platform • UAE" },
      { lang: "ar", quote: "التواصل كان واضح طول المشروع، مع تقارير دورية عن التقدم، وأي تأخير كان يبلغنا عنه قبل ما يصير.", name: "الأستاذة. نورة السبيعي", role: "مديرة مشروع تقني • السعودية" },
      { lang: "en", quote: "He understood our users' needs well, and the interface turned out simple and intuitive.", name: "Ms. Sarah Mitchell", role: "Product Manager • Canada" },
      { lang: "ar", quote: "المنصة تتحمل آلاف الطلاب في نفس الوقت، والاختبارات الإلكترونية تشتغل بدون مشاكل.", name: "الأستاذ. مشعل السبيعي", role: "المؤسس والمدير التنفيذي لمنصة تعليمية • السعودية" },
      { lang: "ar", quote: "بعد التسليم استمر الدعم والرد علينا بسرعة، وهذا اللي يفرق فعليا.", name: "الأستاذ. سلطان الغامدي", role: "مدير عمليات • شركة تقنية • السعودية" }
    ]
  };
})();
