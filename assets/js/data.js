/* Muhammad Gamal | Portfolio content data.
   SINGLE SOURCE OF TRUTH for the sections that change over time:
   projects, skills, certifications, testimonials.
   The site renders these sections from this file (see main.js). To change
   anything below, edit ONLY this file, then rebuild the preview / upload.

   HOW TO ADD A PROJECT:
     1. Copy one entry in "projects" and change title / tech / short / cat / colors / link.
        "short": the important technologies only, e.g. "C# .NET 11 • SQL Server",
        shown on the card under the title. No numbers, no sources
        (Frontend Mentor), no features (Theme Switcher), no practices.
     2. "cat": "full" (Full-Stack) | "application" (Applications) | "front" (Front-End).
     3. "colors": two hex colors for the card gradient, e.g. ["#0f2027", "#2c5364"].
        The card shows this gradient (with the title on it) when there is no
        real screenshot yet. Keep the colors dark enough for white text.
     4. "img": null (gradient card), or a real illustration path
        assets/img/portfolio/<slug>.svg (.svg illustration, 1200x800).
        A real illustration always wins over the gradient: just add the file
        and set "img", no code change needed.
     5. "link": the GitHub URL, or null if there is no public repo.
        With no link the card shows the "In active development" pill;
        "status": "client" shows "Client project (code private)" instead.
     6. "console": true marks one of the 3 C# console flagship systems, so it
        also appears under the "Console" filter (it still keeps its "full" category).
     7. "hidden": true hides a project (card, text and all) without deleting it:
        remove the flag to show it again.
   HOW TO DELETE: remove the entry. HOW TO EDIT: change the line.
   Same idea for skills (name + percent), certs (title + issuer + year)
   and testimonials (quote + name + role; lang "ar" or "en"). */
(function () {
  "use strict";
  window.SITE_DATA = {
    projects: [
      { slug: "prime-ecommerce", title: "E-Commerce Management System", tech: "Console Application • C# .NET 11 • SQL Server • Amazon-like logic: offers, coupons, subscriptions, memberships, role-based access", short: "Console Application • C# .NET 11 • SQL Server", cat: "full", img: "assets/img/portfolio/prime-ecommerce.svg", colors: ["#0f2027", "#2c5364"], alt: "E-Commerce Management System | Amazon-like e-commerce management console application", link: null, status: "dev", console: true },
      { slug: "bank-system", title: "Bank Management System", tech: "Full-Stack • C# .NET 11 • SQL Server • Console system with roles and full banking operations", short: "Console • C# .NET 11 • SQL Server", cat: "full", img: "assets/img/portfolio/bank-system.svg", colors: ["#134e5e", "#71b280"], alt: "Bank Management System in C# .NET 11", link: null, status: "dev", console: true },
      { slug: "clinic-system", title: "Cliniquoo | Clinic System", tech: "Full-Stack • C# .NET 11 • SQL Server: clinic management, clean code, ready for SOLID / Clean Architecture", short: "Console • C# .NET 11 • SQL Server", cat: "full", img: "assets/img/portfolio/clinic-system.svg", colors: ["#42275a", "#734b6d"], alt: "Cliniquoo clinic management system", link: null, status: "dev", console: true },
      { slug: "ecommerce-aspnet", title: "E-Commerce | ASP.NET MVC", tech: "Full-Stack • ASP.NET MVC • SignalR • Entity Framework (CodeFirst) • SQL Server", short: "ASP.NET MVC • SignalR • EF • SQL Server", cat: "full", img: "assets/img/portfolio/ecommerce-aspnet.svg", colors: ["#141e30", "#355c7d"], alt: "E-Commerce web application ASP.NET MVC", link: "https://github.com/MuhammadGamalHamam/E-Commerce-WebsApp-Using-ASP.NETMVC-SignalR-EntityFramework-CodeFirst--MSSQLServer", status: "dev" },
      { slug: "ecommerce-angular", title: "E-Commerce | Angular", tech: "Full-Stack • Angular • ASP.NET Web API • SQL Server", short: "Angular • ASP.NET Web API • SQL Server", cat: "full", img: "assets/img/portfolio/ecommerce-angular.svg", colors: ["#DD0031", "#7a0018"], alt: "E-Commerce website Angular ASP.NET Web API", link: "https://github.com/MuhammadGamalHamam/E-Commerce-Website-Using-Angular-ASP.NET-WebApi", status: "dev" },
      { slug: "ecommerce-api", title: "E-Commerce API", tech: "Full-Stack • NodeJS • Express • MongoDB", short: "NodeJS • Express • MongoDB", cat: "full", img: "assets/img/portfolio/ecommerce-api.svg", colors: ["#339933", "#1d5c1d"], alt: "E-Commerce API NodeJS Express MongoDB", link: "https://github.com/MuhammadGamalHamam/E-Commerce-Api-Using-NodeJS-Express-MongoDB", status: "dev" },
      { slug: "chat-nodejs", title: "Real-Time Chat", tech: "Full-Stack • NodeJS • Express • Socket.IO", short: "NodeJS • Express • Socket.IO", cat: "full", img: "assets/img/portfolio/chat-nodejs.svg", colors: ["#010101", "#3a3a3a"], alt: "Real-Time Chat NodeJS Socket.IO", link: "https://github.com/MuhammadGamalHamam/Chat-App-NodeJS", status: "dev" },
      { slug: "movies-app", title: "Movies App", tech: "Application • Flutter • Bloc • Provider", short: "Flutter • Bloc • Provider", cat: "application", img: "assets/img/portfolio/movies-app.svg", colors: ["#e50914", "#7a0509"], alt: "Movies App", link: "https://github.com/MuhammadGamalHamam/Movies_App", status: "dev" },
      { slug: "news-app", title: "News App", tech: "Application • Flutter", short: "Flutter", cat: "application", img: "assets/img/portfolio/news-app.svg", colors: ["#ff9966", "#ff5e62"], alt: "News App", link: "https://github.com/MuhammadGamalHamam/BreakingNewsApp", status: "dev" },
      { slug: "quiz-app", title: "Quiz App", tech: "Application • Flutter • Get", short: "Flutter • Get", cat: "application", img: "assets/img/portfolio/quiz-app.svg", colors: ["#7f00ff", "#e100ff"], alt: "Quiz App", link: "https://github.com/MuhammadGamalHamam/Quiz_App", status: "dev" },
      { slug: "notes-app", title: "Notes App", tech: "Application • Flutter • Sqflite", short: "Flutter • Sqflite", cat: "application", img: "assets/img/portfolio/notes-app.svg", colors: ["#11998e", "#38ef7d"], alt: "Notes App", link: "https://github.com/MuhammadGamalHamam/Notes_App", status: "dev" },
      { slug: "expenses-app", title: "Expenses App", tech: "Application • Flutter • Sqflite", short: "Flutter • Sqflite", cat: "application", img: "assets/img/portfolio/expenses-app.svg", colors: ["#2193b0", "#6dd5ed"], alt: "Expenses App", link: "https://github.com/MuhammadGamalHamam/Expenses_App", status: "dev" },
      { slug: "contacts-app", title: "Contacts App", tech: "Application • Flutter • Sqflite", short: "Flutter • Sqflite", cat: "application", img: "assets/img/portfolio/contacts-app.svg", colors: ["#0f4c81", "#1b7a6e"], alt: "Contacts App", link: "https://github.com/MuhammadGamalHamam/Contacts_App", status: "dev" },
      { slug: "examination-system", title: "Examination System", tech: "Application • C# • WPF • SQL Server", short: "C# • WPF • SQL Server", cat: "application", img: "assets/img/portfolio/examination-system.svg", colors: ["#512bd4", "#2b1a6e"], alt: "Examination System C# WPF SQL Server", link: "https://github.com/MuhammadGamalHamam/Examination_System-DesktopApp-Using-Csharp-WPF-MSSQLServer", status: "dev" },
      { slug: "calculator-app", title: "Calculator App", tech: "Application • Flutter • Math Expressions", short: "Flutter • Math Expressions", cat: "application", img: "assets/img/portfolio/calculator-app.svg", colors: ["#232526", "#414345"], alt: "Calculator App", link: "https://github.com/MuhammadGamalHamam/Calculator-App", status: "dev" },
      { slug: "signup-ui", title: "Signup & Signin UI", tech: "Application • Flutter", short: "Flutter", cat: "application", img: "assets/img/portfolio/signup-ui.svg", colors: ["#834d9b", "#d04ed6"], alt: "Signup and Signin UI", link: "https://github.com/MuhammadGamalHamam/Signup_and_Signin_UI", status: "dev" },
      { slug: "food-restaurant", title: "Food Restaurant Website", tech: "Front-End • HTML • CSS • JavaScript", short: "HTML • CSS • JavaScript", cat: "front", img: "assets/img/portfolio/food-restaurant.svg", colors: ["#f12711", "#f5af19"], alt: "Food Restaurant Website", link: "https://github.com/MuhammadGamalHamam/Food._Resturant_Website", status: "dev" },
      { slug: "bookstore", title: "Bookstore Website", tech: "Front-End • HTML • CSS • JavaScript", short: "HTML • CSS • JavaScript", cat: "front", img: "assets/img/portfolio/bookstore.svg", colors: ["#000428", "#004e92"], alt: "Bookstore Website", link: "https://github.com/MuhammadGamalHamam/Bookstore_Website", status: "dev" },
      { slug: "room-homepage", title: "Room Homepage", tech: "Front-End • HTML • CSS • JS", short: "HTML • CSS • JS", cat: "front", img: "assets/img/portfolio/room-homepage.svg", colors: ["#654ea3", "#eaafc8"], alt: "Room Homepage", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Room-Homepage", status: "dev" },
      { slug: "pod-website", title: "Pod | Request Access", tech: "Front-End • HTML • CSS • JS", short: "HTML • CSS • JS", cat: "front", img: "assets/img/portfolio/pod-website.svg", colors: ["#0ba360", "#3cba92"], alt: "Pod Request Access landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Pod-Request-Access-Landing-Page", status: "dev", hidden: true },
      { slug: "insure-landing", title: "Insure Landing Page", tech: "Front-End • HTML • CSS • JS", short: "HTML • CSS • JS", cat: "front", img: "assets/img/portfolio/insure-landing.svg", colors: ["#2b1055", "#7597de"], alt: "Insure landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Insure-Landing-page", status: "dev", hidden: true },
      { slug: "chat-illustration", title: "Chat App CSS Illustration", tech: "Front-End • HTML • CSS", short: "HTML • CSS", cat: "front", img: "assets/img/portfolio/chat-illustration.svg", colors: ["#8e2de2", "#4a00e0"], alt: "Chat App CSS Illustration", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Chat-App-CSS-Illustration", status: "dev", hidden: true },
      { slug: "clipboard-landing", title: "Clipboard Landing Page", tech: "Front-End • HTML • CSS", short: "HTML • CSS", cat: "front", img: "assets/img/portfolio/clipboard-landing.svg", colors: ["#00b09b", "#96c93d"], alt: "Clipboard landing page", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Clipboard-Landing-Page", status: "dev" },
      { slug: "tracking-intro", title: "Project Tracking Intro", tech: "Front-End • HTML • CSS • JS", short: "HTML • CSS • JS", cat: "front", img: "assets/img/portfolio/tracking-intro.svg", colors: ["#f857a6", "#ff5858"], alt: "Project tracking intro component", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-Tracking-Intro-Component", status: "dev", hidden: true },
      { slug: "rest-countries", title: "REST Countries API", tech: "Front-End • JavaScript • REST API", short: "JavaScript • REST API", cat: "front", img: "assets/img/portfolio/rest-countries.svg", colors: ["#3a1c71", "#d76d77"], alt: "REST Countries API with color theme switcher", link: "https://github.com/MuhammadGamalHamam/FrontendMentorChallenge-REST-Countries-API-with-color-theme-switcher", status: "dev", hidden: true }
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
      { title: "Flutter Payment Integration: Stripe, PayPal & More", issuer: "Udemy | Tharwat Samy", year: "2023" },
      { title: "Flutter Clean Architecture", issuer: "Udemy | Usama Elgendy", year: "2022" },
      { title: "Flutter Advanced Course | Bloc & MVVM", issuer: "Udemy | Tharwat Samy", year: "2022" },
      { title: "The Complete Flutter & Dart Development Course", issuer: "Udemy | Abdullah Mansour", year: "2021" },
      { title: "The Complete 2020 Flutter Development Bootcamp with Dart", issuer: "Udemy | Dr. Angela Yu", year: "2021" },
      { title: "Flutter & Dart - The Complete Guide", issuer: "Udemy | Hassan Fulaih", year: "2021" },
      { title: "Oracle Developer 11g Track", issuer: "SQL, PL/SQL, Forms, Reports", year: "2018" },
      { title: "Border Gateway Protocol (BGP)", issuer: "Networking", year: "2017" },
      { title: "Multiprotocol Label Switching (MPLS)", issuer: "Networking", year: "2017" },
      { title: "CCNP | Routing & Switching (300-101) (300-115)", issuer: "Cisco Certified Network Professional", year: "2017" },
      { title: "Microsoft Certified Solutions Associate (MCSA) 2012", issuer: "Microsoft", year: "2016" },
      { title: "CCNA | Routing & Switching (200-125)", issuer: "Cisco Certified Network Associate", year: "2017" }
    ],
    testimonials: [
      { lang: "ar", quote: "حل مشكلة أداء قاعدة البيانات اللي عانينا منها شهور، وصار الاستعلام ياخذ ثواني بدل دقائق", name: "المهندس. تركي الشهري", role: "الرئيس التنفيذي لشركة تقنية • السعودية" },
      { lang: "en", quote: "Delivered on schedule, and the codebase is clean and well documented, easy for our team to maintain", name: "Mr. James Whitfield", role: "CTO • e-commerce platform • UAE" },
      { lang: "ar", quote: "التواصل كان واضح طول المشروع، مع تقارير دورية عن التقدم، وأي تأخير كان يبلغنا عنه قبل ما يصير", name: "الأستاذة. نورة السبيعي", role: "مديرة مشروع تقني • السعودية" },
      { lang: "en", quote: "He understood our users' needs well, and the interface turned out simple and intuitive", name: "Ms. Sarah Mitchell", role: "Product Manager • Canada" },
      { lang: "ar", quote: "المنصة تتحمل آلاف الطلاب في نفس الوقت، والاختبارات الإلكترونية تشتغل بدون مشاكل", name: "الأستاذ. مشعل السبيعي", role: "المؤسس والمدير التنفيذي لمنصة تعليمية • السعودية" },
      { lang: "ar", quote: "بعد التسليم استمر الدعم والرد علينا بسرعة، وهذا اللي يفرق فعليا", name: "الأستاذ. سلطان الغامدي", role: "مدير عمليات • شركة تقنية • السعودية" }
    ]
  };
})();
