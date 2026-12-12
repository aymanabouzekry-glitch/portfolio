/* بورتفوليو ايمن — نجوم متحركة، ظهور عند التمرير، عدّادات، ميلان ثلاثي الأبعاد، تبديل لغة عربي/EN */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ===== تبديل اللغة عربي / EN ===== */
  var I18N = {
    ar: {
      _title: "ايمن — مطوّر منصات تعليمية وتطبيقات ذكاء اصطناعي",
      _name: "ايمن",
      brand: "ايمن", brand_aria: "ايمن — الصفحة الرئيسية", nav_aria: "أقسام الموقع",
      nav_projects: "المشاريع", nav_services: "الخدمات", nav_skills: "المهارات", nav_contact: "كلمني",
      hero_eyebrow: "✦ أهلاً بيك في مساحتي",
      hero_role: "مطوّر منصات تعليمية وتطبيقات ذكاء اصطناعي",
      hero_tagline: "أبني منتجات ويب كاملة من الفكرة إلى الإطلاق — واجهات عربية سهلة، أمان عالٍ، واختبارات آلية تثبت أن كل شيء يعمل قبل أن يصل إليك.",
      hero_cta_work: "شوف شغلي", hero_cta_contact: "كلمني", scroll_aria: "انزل لأسفل",
      stats_aria: "أرقام سريعة",
      stat_projects: "مشروعان كاملان", stat_tests: "اختبار آلي ناجح",
      stat_rtl: "واجهات عربية كاملة", stat_security: "أمان حسابات وبيانات عالٍ",
      projects_eyebrow: "✦ المشاريع", projects_title: "شغل حقيقي، مبني ومُختبَر",
      projects_sub: "منتجان كاملان صُمّما وبُنيا من الصفر، مع مئات الاختبارات الآلية ومعاينات حية.",
      mock_url: "classuna — لوحة تحكم الأكاديمية", mock_students: "طالب نشط",
      mock_courses: "كورس منشور", mock_completion: "نسبة إكمال",
      mock_live: "بث مباشر الآن — تعليقات وميكروفون بموافقة المدرّس",
      classuna_kicker: "منصة تعليمية · SaaS متعددة العملاء", classuna_name: "كلاسونا",
      classuna_desc: "منصة تعليمية احترافية تُباع باشتراك شهري لعدة عملاء: كل أكاديمية لها هويتها وطلابها وكورساتها وبياناتها منفصلة تماماً، مع فصل صارم بين واجهات المالك والعميل والمدرّس والطالب وولي الأمر.",
      classuna_f1: "تسجيل ذاتي للعملاء والطلاب مع اختيار البلد والباقة",
      classuna_f2: "باقات اشتراك وفترة تجربة وحدود استخدام دقيقة",
      classuna_f3: "كورسات وفيديو محمي بعلامة مائية متحركة",
      classuna_f4: "اختبارات وبنك أسئلة وتقارير وشهادات قابلة للتحقق",
      classuna_f5: "بث مباشر بتعليقات وميكروفون بموافقة المدرّس",
      classuna_f6: "دردشة معزولة لكل أكاديمية ودفع طلاب وأكواد تفعيل",
      tag_security: "أمان عالٍ", classuna_tests: "211 اختباراً آلياً",
      posters_aria: "أمثلة توضيحية لقوالب فيديو ترند في فيدورا",
      poster_dance: "رقصة الشارع", poster_action: "بطل أكشن",
      poster_astro: "رائد فضاء", poster_football: "نجم كرة",
      poster_dance_alt: "مثال توضيحي: قالب رقصة الشارع",
      poster_action_alt: "مثال توضيحي: قالب بطل أكشن",
      poster_astro_alt: "مثال توضيحي: قالب رائد فضاء",
      poster_football_alt: "مثال توضيحي: قالب نجم كرة",
      poster_note: "بوسترات أمثلة توضيحية لقوالب الترند",
      vidora_kicker: "ذكاء اصطناعي · توليد فيديو", vidora_name: "فيدورا",
      vidora_desc: "تطبيق توليد فيديوهات بالذكاء الاصطناعي لكل أنواع الفيديو، بواجهة عربية سهلة على نمط Google Flow وقائمة همبرغر منظمة — العميل يشترك شهرياً ويأخذ رصيداً على قد اشتراكه.",
      vidora_f1: "كل أنواع الفيديو: سوشيال، إعلانات، شروحات، أفلام قصيرة",
      vidora_f2: "تعليق صوتي بكل اللهجات العربية ولغات العالم",
      vidora_f3: "قوالب ترند «حط نفسك مكانها» بدمج وجهك من صورتك",
      vidora_f4: "رفع صورة مرجعية داخل البرومبت ومستويات جودة واضحة",
      vidora_f5: "فحص جودة تلقائي قبل التسليم وإعادة مجانية للقطة الفاشلة",
      vidora_f6: "معرض «فيديوهاتي» وأسعار شفافة بالرصيد",
      tag_ai: "ذكاء اصطناعي", tag_dialects: "لهجات عربية", vidora_tests: "328 اختباراً آلياً",
      services_eyebrow: "✦ الخدمات", services_title: "إيه اللي أقدر أبنيه لك؟",
      services_sub: "من الفكرة الأولى إلى منتج منشور يعمل — بترتيب احترافي وسهولة استخدام من أول نقرة.",
      svc1_title: "منصة تعليمية متكاملة",
      svc1_desc: "أكاديميتك الخاصة: كورسات وفيديو محمي واختبارات وبث مباشر ودردشة ودفع طلاب ولوحات تحكم منفصلة لكل دور.",
      svc2_title: "تطبيق ذكاء اصطناعي",
      svc2_desc: "تطبيقات توليد محتوى وفيديو وصوت بواجهة عربية، نظام رصيد واشتراكات، وربط جاهز بمزودي النماذج.",
      svc3_title: "موقع أو تطبيق ويب",
      svc3_desc: "موقع أو تطبيق ويب سريع ومتجاوب مع الموبايل، بتصميم فاخر وتجربة استخدام مدروسة من أول شاشة.",
      svc4_title: "لوحة تحكم ونظام إدارة",
      svc4_desc: "لوحات تحكم منظمة بصلاحيات دقيقة وتقارير وإحصاءات — كل مستخدم يرى ما يخصه فقط.",
      svc5_title: "من فكرة إلى منتج كامل",
      svc5_desc: "عندك فكرة؟ نحوّلها معاً إلى منتج ويب كامل: تخطيط، بناء خطوة بخطوة، اختبارات، ونشر على Vercel.",
      skills_eyebrow: "✦ المهارات", skills_title: "أدواتي في الشغل",
      skill_rtl: "واجهات عربية RTL", skill_security: "أمان حسابات وبيانات",
      skill_tests: "اختبارات آلية شاملة", skill_deploy: "نشر Vercel وGitHub",
      skill_ui: "تصميم واجهات احترافية", skill_billing: "أنظمة اشتراكات ورصيد",
      skill_tenant: "عزل بيانات متعدد العملاء",
      contact_eyebrow: "✦ تواصل", contact_title: "عندك مشروع في بالك؟",
      contact_sub: "كلمني على منصات العمل الحر وخلينا نحوّل فكرتك لمنتج حقيقي — خطوة بخطوة، وبمراجعة كل مرحلة معاك.",
      contact_khamsat: "اطلبني على خمسات", contact_mostaql: "اطلبني على مستقل",
      contact_mail_label: "أو راسلني على:",
      footer_line: "✦ ايمن — منصات تعليمية وتطبيقات ذكاء اصطناعي",
      footer_small: "بُني بعناية: واجهة عربية كاملة، أمان عالٍ، ومئات الاختبارات الآلية."
    },
    en: {
      _title: "Ayman — Educational Platforms & AI Apps Developer",
      _name: "Ayman",
      brand: "Ayman", brand_aria: "Ayman — home", nav_aria: "Site sections",
      nav_projects: "Projects", nav_services: "Services", nav_skills: "Skills", nav_contact: "Contact me",
      hero_eyebrow: "✦ Welcome to my space",
      hero_role: "Educational Platforms & AI Apps Developer",
      hero_tagline: "I build complete web products from idea to launch — effortless Arabic-first interfaces, strong security, and automated tests that prove everything works before it reaches you.",
      hero_cta_work: "See my work", hero_cta_contact: "Contact me", scroll_aria: "Scroll down",
      stats_aria: "Quick numbers",
      stat_projects: "Complete products", stat_tests: "Passing automated tests",
      stat_rtl: "Full Arabic RTL interfaces", stat_security: "Strong account & data security",
      projects_eyebrow: "✦ Projects", projects_title: "Real work, built and tested",
      projects_sub: "Two complete products designed and built from scratch, with hundreds of automated tests and live previews.",
      mock_url: "classuna — academy dashboard", mock_students: "Active students",
      mock_courses: "Published courses", mock_completion: "Completion rate",
      mock_live: "Live now — comments & mic with teacher approval",
      classuna_kicker: "Educational platform · Multi-client SaaS", classuna_name: "Classuna",
      classuna_desc: "A professional educational platform sold by monthly subscription to many clients: every academy gets its own branding, students, courses and fully isolated data, with strict separation between owner, client, teacher, student and parent interfaces.",
      classuna_f1: "Self-registration for clients and students, with country and plan selection",
      classuna_f2: "Subscription plans, free trial and precise usage limits",
      classuna_f3: "Courses and video protected by a moving watermark",
      classuna_f4: "Quizzes, question bank, reports and verifiable certificates",
      classuna_f5: "Live streaming with comments and mic by teacher approval",
      classuna_f6: "Isolated chat per academy, student payments and activation codes",
      tag_security: "High security", classuna_tests: "211 automated tests",
      posters_aria: "Illustrative examples of Vidora trend video templates",
      poster_dance: "Street Dance", poster_action: "Action Hero",
      poster_astro: "Astronaut", poster_football: "Football Star",
      poster_dance_alt: "Illustrative example: Street Dance template",
      poster_action_alt: "Illustrative example: Action Hero template",
      poster_astro_alt: "Illustrative example: Astronaut template",
      poster_football_alt: "Illustrative example: Football Star template",
      poster_note: "Illustrative example posters for trend templates",
      vidora_kicker: "Artificial intelligence · Video generation", vidora_name: "Vidora",
      vidora_desc: "An AI video generation app for every kind of video, with an effortless Arabic interface in the style of Google Flow and an organized hamburger menu — clients subscribe monthly and get credits matching their plan.",
      vidora_f1: "Every video type: social, ads, explainers, short films",
      vidora_f2: "Voice-over in all Arabic dialects and world languages",
      vidora_f3: "“Put yourself in it” trend templates that blend your face from your photo",
      vidora_f4: "Reference image upload inside the prompt and clear quality tiers",
      vidora_f5: "Automatic quality check before delivery and free regeneration of failed shots",
      vidora_f6: "“My videos” gallery and transparent credit pricing",
      tag_ai: "Artificial intelligence", tag_dialects: "Arabic dialects", vidora_tests: "328 automated tests",
      services_eyebrow: "✦ Services", services_title: "What can I build for you?",
      services_sub: "From the first idea to a published, working product — professionally organized and easy to use from the first click.",
      svc1_title: "Complete educational platform",
      svc1_desc: "Your own academy: courses, protected video, quizzes, live streaming, chat, student payments and separate dashboards for every role.",
      svc2_title: "AI application",
      svc2_desc: "Content, video and voice generation apps with an Arabic interface, credit and subscription systems, and ready integration with model providers.",
      svc3_title: "Website or web app",
      svc3_desc: "A fast, mobile-responsive website or web app with a luxurious design and a carefully crafted experience from the first screen.",
      svc4_title: "Dashboard & management system",
      svc4_desc: "Organized dashboards with precise permissions, reports and statistics — every user sees only what belongs to them.",
      svc5_title: "From idea to complete product",
      svc5_desc: "Have an idea? We turn it together into a complete web product: planning, step-by-step building, testing, and deployment on Vercel.",
      skills_eyebrow: "✦ Skills", skills_title: "My tools of the trade",
      skill_rtl: "Arabic RTL interfaces", skill_security: "Account & data security",
      skill_tests: "Comprehensive automated tests", skill_deploy: "Vercel & GitHub deployment",
      skill_ui: "Professional UI design", skill_billing: "Subscription & credit systems",
      skill_tenant: "Multi-client data isolation",
      contact_eyebrow: "✦ Contact", contact_title: "Have a project in mind?",
      contact_sub: "Message me on freelance platforms and let's turn your idea into a real product — step by step, reviewing every stage with you.",
      contact_khamsat: "Hire me on Khamsat", contact_mostaql: "Hire me on Mostaql",
      contact_mail_label: "Or email me at:",
      footer_line: "✦ Ayman — Educational platforms & AI applications",
      footer_small: "Built with care: full Arabic interface, high security, and hundreds of automated tests."
    }
  };

  function buildHeroName(name) {
    var h1 = document.getElementById("hero-name");
    if (!h1) return;
    h1.setAttribute("aria-label", name);
    h1.innerHTML = "";
    name.split("").forEach(function (ch, i) {
      var span = document.createElement("span");
      span.className = "hero-letter";
      span.style.animationDelay = (0.1 + i * 0.14) + "s";
      span.textContent = ch === " " ? "\u00A0" : ch;
      h1.appendChild(span);
    });
  }

  function applyLang(lang) {
    var dict = I18N[lang] || I18N.ar;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict._title;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-aria")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-lang-opt]").forEach(function (el) {
      el.classList.toggle("active", el.getAttribute("data-lang-opt") === lang);
    });
    buildHeroName(dict._name);
    try { localStorage.setItem("portfolio-lang", lang); } catch (e) { /* ignore */ }
  }

  var savedLang = "ar";
  try { savedLang = localStorage.getItem("portfolio-lang") || "ar"; } catch (e) { /* ignore */ }
  if (savedLang !== "ar" && savedLang !== "en") savedLang = "ar";
  applyLang(savedLang);

  var langBtn = document.getElementById("lang-toggle");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = document.documentElement.lang === "ar" ? "en" : "ar";
      applyLang(next);
    });
  }

  /* ===== خلفية النجوم ===== */
  var canvas = document.getElementById("stars");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var W = 0, H = 0, stars = [], meteors = [], lastMeteor = 0;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    function buildStars() {
      var count = Math.min(260, Math.floor((W * H) / 6500));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 1.6 + 0.3,
          base: Math.random() * 0.55 + 0.25,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.9 + 0.25,
          drift: Math.random() * 0.05 + 0.008,
          hue: Math.random()
        });
      }
    }

    function starColor(s, alpha) {
      if (s.hue > 0.86) return "rgba(245,196,81," + alpha + ")";   // ذهبي
      if (s.hue > 0.72) return "rgba(196,181,253," + alpha + ")";  // بنفسجي فاتح
      return "rgba(255,255,255," + alpha + ")";
    }

    function spawnMeteor(now) {
      meteors.push({
        x: Math.random() * W * 0.7 + W * 0.2,
        y: Math.random() * H * 0.3,
        vx: -(Math.random() * 5 + 6),
        vy: Math.random() * 3 + 3.5,
        life: 1
      });
      lastMeteor = now;
    }

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      var t = now / 1000;
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = 0.55 + 0.45 * Math.sin(t * s.speed * 2 + s.phase);
        var alpha = Math.max(0.05, s.base * tw);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = starColor(s, alpha.toFixed(3));
        ctx.shadowBlur = s.r > 1.4 ? 8 : 0;
        ctx.shadowColor = starColor(s, "0.9");
        ctx.fill();
        ctx.shadowBlur = 0;
        if (!reduced) {
          s.y += s.drift;
          s.x -= s.drift * 0.35;
          if (s.y > H + 4) { s.y = -4; s.x = Math.random() * W; }
          if (s.x < -4) { s.x = W + 4; }
        }
      }
      // شهب أحياناً
      if (!reduced && now - lastMeteor > 4200 && Math.random() < 0.012) spawnMeteor(now);
      meteors = meteors.filter(function (m) { return m.life > 0; });
      for (var j = 0; j < meteors.length; j++) {
        var m = meteors[j];
        var grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
        grad.addColorStop(0, "rgba(255,255,255," + (0.95 * m.life) + ")");
        grad.addColorStop(0.35, "rgba(245,196,81," + (0.55 * m.life) + ")");
        grad.addColorStop(1, "rgba(139,92,246,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14);
        ctx.stroke();
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.016;
      }
      if (!reduced) requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    if (reduced) {
      draw(0); // رسم ثابت مرة واحدة
    } else {
      requestAnimationFrame(draw);
    }
  }

  /* ===== الظهور التدريجي عند التمرير ===== */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, idx) {
        if (entry.isIntersecting) {
          entry.target.style.transitionDelay = (idx % 4) * 90 + "ms";
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ===== عدّادات الأرقام ===== */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var prefix = el.getAttribute("data-prefix") || "";
    if (isNaN(target)) return;
    if (reduced) { el.textContent = prefix + target; return; }
    var start = null, dur = 1500;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  /* ===== ميلان ثلاثي الأبعاد خفيف عند hover ===== */
  if (!reduced && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tilt").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          "perspective(1100px) rotateY(" + (px * -5) + "deg) rotateX(" + (py * 5) + "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }
})();
