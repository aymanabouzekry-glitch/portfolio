(() => {
  "use strict";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const translations = {
    ar: {
      skip:"تخطَّ إلى المحتوى", navProjects:"المشاريع", navServices:"الخدمات", navSkills:"المهارات", navContact:"تواصل", startProject:"ابدأ مشروعك",
      availability:"متاح لبناء منتجات رقمية جادة", role:"مطوّر منصات وتطبيقات ذكاء اصطناعي",
      heroLead:"أحوّل الأفكار إلى منتجات رقمية تبيع: منصات SaaS متعددة العملاء، تطبيقات فيديو بالذكاء الاصطناعي، وأنظمة مؤسسية آمنة بواجهات عربية وإنجليزية لا تُربك المستخدم.",
      seeWork:"استكشف المشاريع", whatsappMe:"كلمني واتساب", proof1:"أمان وصلاحيات صارمة", proof2:"اختبارات آلية شاملة", proof3:"عربي / English", proof4:"تجربة بيع واضحة",
      signalLabel:"من الفكرة إلى منتج قابل للبيع", signalTitle:"بنية. واجهة. أمان. إطلاق.", testsShort:"اختباراً آلياً",
      miniClassuna:"منصة تعليمية SaaS", miniVidora:"فيديو بالذكاء الاصطناعي", miniRenewal:"حوكمة تجديد العقود", miniFa:"موقع تنفيذي مؤسسي",
      statTests:"اختباراً آلياً يحمي المنتج", statProjects:"مشاريع رقمية متكاملة", statSaas:"منصتا SaaS بباقات واشتراكات", statLang:"واجهات عربية وإنجليزية أصلية",
      projectsKicker:"أعمال مختارة", projectsTitle:"منتجات حقيقية، لا نماذج للعرض فقط", projectsLead:"كل مشروع مبني حول نتيجة تجارية واضحة: بيع الاشتراكات، توليد المحتوى، منع خسارة العقود، وبناء حضور مؤسسي موثوق.",
      classunaType:"منصة تعليمية SaaS", classunaPitch:"منصة واحدة تبيعها لمعلمين وسناتر ومدارس، وكل عميل يحصل على أكاديميته وطلابه ومدفوعاته في مساحة معزولة تماماً.",
      classunaF1:"تسجيل ذاتي وباقات اشتراك وتجربة مجانية", classunaF2:"كورسات واختبارات وبث مباشر ودردشة ومايك بإذن المضيف", classunaF3:"دفع الطلاب للعميل مباشرة وأكواد تفعيل", classunaF4:"حماية محتوى بعلامة مائية وفصل صارم للأدوار",
      dashTitle:"لوحة الأكاديمية", liveNow:"بث مباشر", students:"الطلاب", courses:"الكورسات", sales:"المبيعات",
      vidoraType:"تطبيق ذكاء اصطناعي", vidoraPitch:"استوديو فيديو عربي يحوّل الفكرة أو الصورة إلى محتوى جاهز للنشر: إعلانات، سوشيال، شروحات، أفلام قصيرة وفيديوهات ترند يضع فيها المستخدم نفسه مكان الشخصية.",
      vidoraF1:"تعليق صوتي باللهجات العربية ولغات العالم", vidoraF2:"قوالب ترند بدمج الوجه وأسعار منفصلة بالرصيد", vidoraF3:"فحص جودة تلقائي وإعادة مجانية للقطات الفاشلة", vidoraF4:"مستويات جودة واضحة بدل تعقيد أسماء النماذج",
      posterDance:"رقصة الشارع", posterAction:"بطل أكشن", posterAstronaut:"رائد فضاء", posterFootball:"نجم كرة", exampleBadge:"أمثلة توضيحية متحركة",
      renewalType:"منصة مؤسسية", renewalPitch:"مركز قيادة لتجديد العقود يمنع المواعيد المنسية والغرامات والمفاجآت: كل عقد، مالك، اعتماد وتنبيه في مكان واحد قابل للتدقيق.",
      renewalF1:"تذكيرات آلية قبل المواعيد النهائية بجداول مرنة", renewalF2:"اعتمادات تجديد متعددة المراحل وصلاحيات دقيقة", renewalF3:"سجل تدقيق وامتثال وتحليلات مخاطر وموردين", renewalF4:"تنبيهات بريد وSlack وTeams وWhatsApp", realScreenshot:"لقطة حقيقية من المنصة",
      faType:"موقع تنفيذي مؤسسي", faPitch:"حضور رقمي تنفيذي لشركة تدريب واستشارات: صناعة القيادة الاحترافية بخبرة إقليمية رائدة، وبرامج لمجالس الإدارة والإدارات العليا تُقدَّم بثقة ووضوح.",
      faF1:"برامج قيادة تنفيذية وتطوير إدارات عليا", faF2:"سابقة أعمال ومؤشرات جودة وتقييمات موثقة", faF3:"شهادات إتمام برقم تسلسلي قابل للتحقق", faF4:"تجربة عربية مؤسسية سريعة ومتجاوبة", visitSite:"زيارة الموقع الحقيقي",
      faCardKicker:"بيت الخبرة في القيادة الاحترافية", faCardTitle:"صناعة القيادة الاحترافية بخبرة إقليمية رائدة", faYears:"عاماً في التدريب التنفيذي", faRating:"التقييم العام للمدرب", faB2b:"تخصيص كامل للمؤسسات",
      servicesKicker:"ماذا أبني لك؟", servicesTitle:"خدمات مصممة لتتحول إلى إيراد", servicesLead:"لا أسلّم صفحات جميلة فقط؛ أبني التدفق الكامل: مستخدم يفهم، يدفع، يستخدم، ويرجع مرة أخرى.",
      s1t:"منصة تعليمية متكاملة", s1d:"أكاديميات متعددة العملاء، كورسات، بث، اختبارات، دفع وحماية محتوى.",
      s2t:"تطبيق ذكاء اصطناعي", s2d:"توليد محتوى وفيديو وصوت مع رصيد وباقات وتجربة عربية سهلة.",
      s3t:"منصة SaaS مؤسسية", s3d:"صلاحيات، اعتمادات، تنبيهات، تقارير وسجل تدقيق يليق بالشركات.",
      s4t:"موقع شركة تنفيذي", s4d:"حضور موثوق يشرح قيمتك بسرعة ويحوّل الزائر إلى طلب اجتماع.",
      s5t:"من الفكرة إلى منتج قابل للبيع", s5d:"تحديد النطاق، تجربة المستخدم، البناء، الاختبارات، التسعير بالرصيد أو الاشتراك، ثم الإطلاق والتحسين بناءً على الاستخدام الحقيقي.", discussIdea:"ناقش فكرتك على واتساب",
      skillsKicker:"القدرات", skillsTitle:"هندسة منتج، لا مجرد كود", skillsLead:"أجمع بين منطق الأعمال، الأمان، الواجهة العربية، والاختبارات حتى لا ينهار المنتج عند أول عميل حقيقي.",
      skillSaas:"SaaS متعدد العملاء", skillAi:"تكاملات ذكاء اصطناعي", skillSecurity:"أمان وصلاحيات", skillRtl:"واجهات عربية RTL", skillTests:"اختبارات آلية", skillPayments:"باقات ودفع ورصيد", skillDash:"لوحات تحكم وتقارير",
      contactKicker:"عندك فكرة تستحق التنفيذ؟", contactTitle:"لنبنِ منتجاً يليق بطموحك", contactLead:"أرسل فكرتك أو المشكلة التي تريد حلها، وسنحوّلها إلى خطة منتج واضحة: ماذا يُبنى أولاً، كيف يبيع، وما الذي يمكن تأجيله.",
      chatWhatsapp:"ابدأ محادثة واتساب", khamsatSoon:"خمسات — قريباً", mostaqlSoon:"مستقل — قريباً",
      footerText:"منصات وتطبيقات ذكاء اصطناعي تُبنى لتُستخدم وتُباع.", floatWa:"واتساب",
      pageTitle:"aymanabouzekry — مطوّر منصات وتطبيقات ذكاء اصطناعي"
    },
    en: {
      skip:"Skip to content", navProjects:"Projects", navServices:"Services", navSkills:"Skills", navContact:"Contact", startProject:"Start a project",
      availability:"Available for serious digital products", role:"Platform & AI App Developer",
      heroLead:"I turn ideas into digital products that sell: multi-client SaaS platforms, AI video applications, and secure enterprise systems with Arabic and English interfaces users instantly understand.",
      seeWork:"Explore projects", whatsappMe:"Chat on WhatsApp", proof1:"Strict security & permissions", proof2:"Comprehensive automated tests", proof3:"Arabic / English", proof4:"A clear path to purchase",
      signalLabel:"From idea to a sellable product", signalTitle:"Architecture. Interface. Security. Launch.", testsShort:"automated tests",
      miniClassuna:"Education SaaS platform", miniVidora:"AI video generation", miniRenewal:"Contract renewal governance", miniFa:"Executive corporate website",
      statTests:"automated tests protecting the product", statProjects:"complete digital projects", statSaas:"SaaS platforms with plans & subscriptions", statLang:"native Arabic and English interfaces",
      projectsKicker:"Selected work", projectsTitle:"Real products, not display mockups", projectsLead:"Every project is built around a commercial outcome: selling subscriptions, generating content, preventing contract losses, and building trusted corporate presence.",
      classunaType:"Education SaaS Platform", classunaPitch:"One platform to sell to teachers, centers, and schools—each client gets their own academy, students, and payments in a fully isolated workspace.",
      classunaF1:"Self-registration, subscription plans, and a free trial", classunaF2:"Courses, quizzes, live classes, chat, and host-approved microphones", classunaF3:"Student payments go directly to the client, plus activation codes", classunaF4:"Watermarked content protection and strict role separation",
      dashTitle:"Academy dashboard", liveNow:"Live now", students:"Students", courses:"Courses", sales:"Sales",
      vidoraType:"AI Application", vidoraPitch:"An Arabic video studio that turns an idea or photo into publish-ready content: ads, social clips, explainers, short films, and trend videos that place the user inside the scene.",
      vidoraF1:"Voice-over in Arabic dialects and world languages", vidoraF2:"Face-swap trend templates with separate credit pricing", vidoraF3:"Automatic quality checks and free regeneration for failed shots", vidoraF4:"Clear quality tiers instead of confusing model names",
      posterDance:"Street Dance", posterAction:"Action Hero", posterAstronaut:"Astronaut", posterFootball:"Football Star", exampleBadge:"Animated illustrative examples",
      renewalType:"Enterprise Platform", renewalPitch:"A contract-renewal command center that prevents forgotten deadlines, penalties, and surprises—every contract, owner, approval, and alert in one auditable place.",
      renewalF1:"Automated pre-deadline reminders with flexible schedules", renewalF2:"Multi-stage renewal approvals and precise permissions", renewalF3:"Audit trail, compliance, vendor and risk analytics", renewalF4:"Email, Slack, Teams, and WhatsApp alerts", realScreenshot:"Real platform screenshot",
      faType:"Executive Corporate Website", faPitch:"An executive digital presence for a training and consulting firm: professional leadership built on leading regional expertise, with programs for boards and senior management presented with confidence and clarity.",
      faF1:"Executive leadership and senior-management programs", faF2:"Track record, quality indicators, and documented evaluations", faF3:"Completion certificates with verifiable serial numbers", faF4:"Fast, responsive Arabic corporate experience", visitSite:"Visit the live website",
      faCardKicker:"The house of expertise in professional leadership", faCardTitle:"Building professional leadership with leading regional expertise", faYears:"years in executive training", faRating:"overall trainer rating", faB2b:"fully tailored for organizations",
      servicesKicker:"What can I build for you?", servicesTitle:"Services designed to become revenue", servicesLead:"I do not deliver pretty pages alone; I build the complete flow—a user who understands, pays, succeeds, and comes back.",
      s1t:"Complete education platform", s1d:"Multi-client academies, courses, live classes, quizzes, payments, and content protection.",
      s2t:"AI application", s2d:"Content, video, and voice generation with credits, plans, and an effortless Arabic experience.",
      s3t:"Enterprise SaaS platform", s3d:"Permissions, approvals, alerts, reports, and an audit trail worthy of serious companies.",
      s4t:"Executive company website", s4d:"A trusted presence that explains your value fast and turns visitors into meeting requests.",
      s5t:"From idea to sellable product", s5d:"Scope, user experience, build, testing, credit or subscription pricing, launch, and improvement based on real usage.", discussIdea:"Discuss your idea on WhatsApp",
      skillsKicker:"Capabilities", skillsTitle:"Product engineering, not just code", skillsLead:"I combine business logic, security, Arabic interface design, and testing so the product does not collapse with its first real customer.",
      skillSaas:"Multi-tenant SaaS", skillAi:"AI integrations", skillSecurity:"Security & permissions", skillRtl:"Arabic RTL interfaces", skillTests:"Automated testing", skillPayments:"Plans, payments & credits", skillDash:"Dashboards & reports",
      contactKicker:"Have an idea worth building?", contactTitle:"Let’s build a product worthy of your ambition", contactLead:"Send your idea or the problem you want solved, and we will turn it into a clear product plan: what to build first, how it sells, and what can wait.",
      chatWhatsapp:"Start a WhatsApp chat", khamsatSoon:"Khamsat — soon", mostaqlSoon:"Mostaql — soon",
      footerText:"Platforms and AI applications built to be used—and sold.", floatWa:"WhatsApp",
      pageTitle:"aymanabouzekry — Platform & AI App Developer"
    }
  };

  let lang = "ar";
  try { lang = localStorage.getItem("portfolio-lang") || "ar"; } catch (_) {}
  if (!translations[lang]) lang = "ar";

  function applyLanguage(next) {
    lang = translations[next] ? next : "ar";
    const dict = translations[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.dataset.i18n];
      if (value) el.textContent = value;
    });
    document.querySelector(".lang-ar")?.classList.toggle("active", lang === "ar");
    document.querySelector(".lang-en")?.classList.toggle("active", lang === "en");
    try { localStorage.setItem("portfolio-lang", lang); } catch (_) {}
  }
  document.getElementById("langToggle")?.addEventListener("click", () => applyLanguage(lang === "ar" ? "en" : "ar"));
  applyLanguage(lang);

  // Animated starfield with twinkle, drift, parallax and occasional meteors.
  const canvas = document.getElementById("stars");
  const ctx = canvas?.getContext("2d");
  let stars = [], meteors = [], w = 0, h = 0, pointerX = 0, pointerY = 0;
  function resizeStars() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + "px"; canvas.style.height = h + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(260, Math.floor(w * h / 6500));
    stars = Array.from({length: count}, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.7 + .25, a: Math.random() * .75 + .2,
      phase: Math.random() * Math.PI * 2, speed: Math.random() * .018 + .004,
      drift: Math.random() * .08 + .015, depth: Math.random() * .8 + .2,
      color: Math.random() < .16 ? "245,196,81" : Math.random() < .22 ? "167,139,250" : "255,255,255"
    }));
  }
  function spawnMeteor() {
    meteors.push({x: Math.random() * w * .75 + w * .2, y: -30, vx: -(Math.random() * 5 + 6), vy: Math.random() * 4 + 6, life: 1});
  }
  function drawStars(time = 0) {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      if (!reduced) {
        s.y += s.drift; s.x -= s.drift * .25;
        if (s.y > h + 4) { s.y = -4; s.x = Math.random() * w; }
        if (s.x < -4) s.x = w + 4;
      }
      const twinkle = reduced ? 1 : .62 + Math.sin(time * s.speed + s.phase) * .38;
      const x = s.x + pointerX * 14 * s.depth;
      const y = s.y + pointerY * 10 * s.depth;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${s.color},${(s.a * twinkle).toFixed(3)})`;
      ctx.shadowBlur = s.r > 1.45 ? 12 : 0;
      ctx.shadowColor = `rgba(${s.color},.9)`;
      ctx.arc(x, y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    if (!reduced && Math.random() < .006 && meteors.length < 2) spawnMeteor();
    meteors = meteors.filter(m => m.life > 0 && m.y < h + 80);
    for (const m of meteors) {
      const grad = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 13, m.y - m.vy * 13);
      grad.addColorStop(0, `rgba(255,255,255,${.95 * m.life})`);
      grad.addColorStop(.35, `rgba(245,196,81,${.55 * m.life})`);
      grad.addColorStop(1, "rgba(139,92,246,0)");
      ctx.strokeStyle = grad; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 13, m.y - m.vy * 13); ctx.stroke();
      m.x += m.vx; m.y += m.vy; m.life -= .012;
    }
    if (!reduced) requestAnimationFrame(drawStars);
  }
  resizeStars(); drawStars();
  window.addEventListener("resize", () => { resizeStars(); if (reduced) drawStars(); }, {passive:true});
  window.addEventListener("pointermove", (e) => {
    pointerX = e.clientX / Math.max(w, 1) - .5;
    pointerY = e.clientY / Math.max(h, 1) - .5;
    const glow = document.querySelector(".cursor-glow");
    if (glow && !reduced) { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }
  }, {passive:true});

  // Scroll progress.
  const bar = document.getElementById("progressBar");
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", updateProgress, {passive:true}); updateProgress();

  // Reveal on scroll.
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }
    });
  }, {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Animated counters.
  function animateCounter(el) {
    const target = Number(el.dataset.count || 0);
    if (reduced) { el.textContent = target.toLocaleString("en-US"); return; }
    const start = performance.now(), duration = 1500;
    function tick(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); }
    });
  }, {threshold:.55});
  document.querySelectorAll(".counter").forEach(el => counterObserver.observe(el));

  // Gentle 3D tilt on large project cards.
  if (!reduced && window.matchMedia("(pointer:fine)").matches) {
    document.querySelectorAll(".tilt").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(1200px) rotateX(${(-y * 3.2).toFixed(2)}deg) rotateY(${(x * 3.2).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * .08}px, ${y * .14 - 2}px)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = ""; });
    });
  }
})();
