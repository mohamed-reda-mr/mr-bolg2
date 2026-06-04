'use strict';

/* ─── LOADER ─── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('out');
    // trigger hero reveals after loader
    setTimeout(() => {
      document.querySelectorAll('#hero .reveal, #hero .reveal-left, #hero .reveal-right, #hero .reveal-scale')
        .forEach(el => el.classList.add('in'));
    }, 150);
  }, 1900);
});

/* ─── SCROLL PROGRESS BAR ─── */
const progressBar = document.getElementById('scroll-progress');
function updateProgress() {
  const scrolled = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && total > 0) {
    progressBar.style.width = ((scrolled / total) * 100) + '%';
  }
}

/* ─── NAVBAR ─── */
const nav = document.getElementById('nav');
function handleNav() {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 24);
}

/* ─── ACTIVE NAV LINK ─── */
function updateActiveLink() {
  const ids = ['hero','featured','categories','guides','timeline','tutorials','faq','contact'];
  const links = document.querySelectorAll('.nav-link, .mob-nav-link');
  let current = '';
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 110) current = id;
  });
  links.forEach(l => {
    const href = l.getAttribute('href') || '';
    l.classList.toggle('active', href === '#' + current);
  });
}

/* ─── BACK TO TOP ─── */
const backTop = document.getElementById('back-top');
function updateBackTop() {
  if (!backTop) return;
  backTop.classList.toggle('visible', window.scrollY > 500);
}
backTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── TIMELINE DRAW ─── */
function initTimelineDraw() {
  const fill = document.querySelector('.timeline-line-fill');
  if (!fill) return;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) fill.classList.add('drawn');
    else fill.classList.remove('drawn');
  }, { threshold: 0.1 });
  const section = document.getElementById('timeline');
  if (section) obs.observe(section);
}

/* ─── SCROLL LISTENER ─── */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateProgress();
      handleNav();
      updateActiveLink();
      updateBackTop();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

/* ─── MOBILE MENU ─── */
const menuBtn    = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn?.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  menuBtn.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

document.querySelectorAll('.mob-nav-link').forEach(l => {
  l.addEventListener('click', () => {
    mobileMenu?.classList.remove('open');
    menuBtn?.classList.remove('open');
    document.body.style.overflow = '';
  });
});

mobileMenu?.addEventListener('click', e => {
  if (e.target === mobileMenu) {
    mobileMenu.classList.remove('open');
    menuBtn?.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ─── THEME TOGGLE ─── */
const themeBtn = document.getElementById('theme-btn');
let isDark = true;
themeBtn?.addEventListener('click', () => {
  isDark = !isDark;
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  themeBtn.textContent = isDark ? '☀' : '🌙';
});

/* ─── LANGUAGE TOGGLE ─── */
const langBtn = document.getElementById('lang-btn');
let isAr = true;

/* Translation map */
const T = {
  /* Navbar */
  'nav-articles':   { ar:'المقالات',   en:'Articles'    },
  'nav-cats':       { ar:'الأقسام',    en:'Categories'  },
  'nav-guides':     { ar:'الأدلة',     en:'Guides'      },
  'nav-tutorials':  { ar:'الشروحات',   en:'Tutorials'   },
  'nav-contact':    { ar:'التواصل',    en:'Contact'     },
  /* Hero */
  'h-badge':        { ar:'محتوى تقني حصري',  en:'Exclusive Tech Content' },
  'h-line1':        { ar:'اكتشف',             en:'Discover'               },
  'h-line2':        { ar:'عالم التقنية',       en:'The Tech World'         },
  'h-line3':        { ar:'بمنظور مختلف',       en:'Differently'            },
  'h-desc':         { ar:'مدونة تقنية متخصصة في البرمجة وتطوير الويب والحلول التقنية. محتوى عربي عالي الجودة يبسّط المعقد ويقدّمه باحترافية.',
                       en:'A specialized tech blog covering programming, web development, and technical solutions — high-quality Arabic content that simplifies complexity.' },
  'h-btn1':         { ar:'استعرض المقالات',    en:'Browse Articles'       },
  'h-btn2':         { ar:'تصفح الأقسام',       en:'Explore Categories'    },
  'h-stat1-n':      { ar:'١٢٠+',               en:'120+'                  },
  'h-stat1-l':      { ar:'مقال منشور',         en:'Articles'              },
  'h-stat2-n':      { ar:'١٥ك+',              en:'15k+'                  },
  'h-stat2-l':      { ar:'قارئ شهري',          en:'Monthly Readers'       },
  'h-stat3-n':      { ar:'٦',                  en:'6'                     },
  'h-stat3-l':      { ar:'أقسام تقنية',        en:'Categories'            },
  /* Pills */
  'pills-hd':       { ar:'المجالات التي نغطيها', en:'Topics We Cover'     },
  'pill-1':         { ar:'برمجة',               en:'Programming'           },
  'pill-2':         { ar:'تقنية',               en:'Technology'            },
  'pill-3':         { ar:'تطوير ويب',           en:'Web Development'       },
  'pill-4':         { ar:'تيليغرام',            en:'Telegram'              },
  'pill-5':         { ar:'تطبيقات',             en:'Applications'          },
  'pill-6':         { ar:'حلول تقنية',          en:'Tech Solutions'        },
  /* Sections eyebrows & titles */
  'ey-featured':    { ar:'المقالات المميزة',    en:'Featured Articles'     },
  'tt-featured':    { ar:'أحدث ما تم نشره',    en:'Latest Published'      },
  'ey-cats':        { ar:'الأقسام',             en:'Categories'            },
  'tt-cats':        { ar:'تصفح حسب الاهتمام',  en:'Browse by Interest'    },
  'ey-guides':      { ar:'الأدلة الشائعة',      en:'Popular Guides'        },
  'tt-guides':      { ar:'أكثر الأدلة قراءةً', en:'Most-Read Guides'      },
  'ey-timeline':    { ar:'ما ستجده هنا',        en:'What You Will Find'    },
  'tt-timeline':    { ar:'رحلة معرفية متكاملة', en:'A Complete Knowledge Journey' },
  'ey-tutorials':   { ar:'أحدث الشروحات',       en:'Latest Tutorials'      },
  'tt-tutorials':   { ar:'شروحات خطوة بخطوة',  en:'Step-by-Step Tutorials'},
  'ey-faq':         { ar:'الأسئلة الشائعة',     en:'FAQ'                   },
  'tt-faq':         { ar:'أسئلة يطرحها القراء', en:'Reader Questions'      },
  'ey-contact':     { ar:'التواصل',             en:'Contact'               },
  'tt-contact':     { ar:'تواصل معنا',          en:'Get in Touch'          },
  /* See all links */
  'see-all':        { ar:'عرض الكل',            en:'View All'              },
  /* Cat names */
  'cat-tech':       { ar:'تقنية',               en:'Technology'            },
  'cat-prog':       { ar:'برمجة',               en:'Programming'           },
  'cat-tg':         { ar:'تيليغرام',            en:'Telegram'              },
  'cat-apps':       { ar:'تطبيقات',             en:'Applications'          },
  'cat-web':        { ar:'تطوير ويب',           en:'Web Dev'               },
  /* Guide titles */
  'g1-t': { ar:'دليل المبتدئ الكامل لتعلم البرمجة من الصفر',   en:"Complete Beginner's Guide to Programming" },
  'g1-d': { ar:'خارطة طريق واضحة تبدأ من الأساسيات وصولاً إلى مشاريع حقيقية', en:'A clear roadmap from basics to real-world projects' },
  'g2-t': { ar:'كل ما تحتاجه عن Next.js في 2025',               en:'Everything You Need About Next.js in 2025' },
  'g2-d': { ar:'App Router وServer Components والنشر على Vercel', en:'App Router, Server Components and Vercel deployment' },
  'g3-t': { ar:'إتقان Git وGitHub من المبتدئ للمحترف',           en:'Master Git & GitHub: Beginner to Pro' },
  'g3-d': { ar:'التحكم بالإصدارات والتعاون في المشاريع وأفضل الممارسات', en:'Version control, collaboration and best practices' },
  'g4-t': { ar:'بناء تطبيقات تيليغرام: البوتات والمنصات',        en:'Building Telegram Apps: Bots & Platforms' },
  'g4-d': { ar:'بناء بوتات احترافية والاستفادة من API تيليغرام', en:'Build professional bots and leverage Telegram API' },
  /* Timeline */
  'tl1-t': { ar:'برمجة',        en:'Programming'   },
  'tl1-d': { ar:'شروحات حديثة وموارد مختارة لكل المستويات',      en:'Modern tutorials and curated resources for all levels' },
  'tl2-t': { ar:'تقنية',        en:'Technology'    },
  'tl2-d': { ar:'آخر الأدوات والمقالات في عالم التقنية',          en:'Latest tools and articles in the tech world' },
  'tl3-t': { ar:'تيليغرام',     en:'Telegram'      },
  'tl3-d': { ar:'أدلة وحلول شاملة لاستخدام تيليغرام احترافياً',  en:'Comprehensive guides for using Telegram professionally' },
  'tl4-t': { ar:'تطبيقات',      en:'Applications'  },
  'tl4-d': { ar:'مراجعات وشروحات للتطبيقات الأكثر استخداماً',    en:'Reviews and tutorials for the most-used apps' },
  'tl5-t': { ar:'تطوير ويب',    en:'Web Development'},
  'tl5-d': { ar:'مواضيع الـ Frontend والـ Backend بعمق تقني حقيقي', en:'Frontend and backend topics with real technical depth' },
  /* FAQ */
  'fq1-q': { ar:'ما هو تخصص هذه المدونة؟',          en:'What is this blog about?' },
  'fq1-a': { ar:'مدونة محمد رضا متخصصة في المحتوى التقني العربي: البرمجة وتطوير الويب وشروحات التطبيقات والحلول التقنية والتيليغرام.',
             en:"Mohamed Reda's blog focuses on Arabic tech content: programming, web development, app tutorials, technical solutions, and Telegram." },
  'fq2-q': { ar:'هل المحتوى مجاني؟',                en:'Is the content free?' },
  'fq2-a': { ar:'نعم، جميع المقالات والأدلة والشروحات متاحة مجاناً. الهدف نشر المعرفة التقنية باللغة العربية للجميع.',
             en:'Yes, all articles, guides and tutorials are completely free. The goal is spreading tech knowledge in Arabic for everyone.' },
  'fq3-q': { ar:'كيف أتابع أحدث المقالات؟',         en:'How do I follow new articles?' },
  'fq3-a': { ar:'يمكنك الاشتراك في النشرة البريدية أو متابعتنا على تيليغرام.',
             en:'Subscribe to the newsletter or follow us on Telegram to get every new post instantly.' },
  'fq4-q': { ar:'هل يمكنني اقتراح موضوع؟',          en:'Can I suggest a topic?' },
  'fq4-a': { ar:'بالتأكيد! نرحب دائماً بالاقتراحات. تواصل معنا عبر نموذج التواصل.',
             en:'Absolutely! We always welcome suggestions. Contact us through the contact form.' },
  'fq5-q': { ar:'ما مستوى المحتوى؟',                en:'What level is the content?' },
  'fq5-a': { ar:'المدونة تستهدف جميع المستويات — من المبتدئ إلى المحترف الذي يبحث عن عمق أكبر.',
             en:'The blog targets all levels — from beginners to professionals seeking deeper understanding.' },
  /* Contact */
  'ci-e-t': { ar:'البريد الإلكتروني',  en:'Email'           },
  'ci-e-v': { ar:'contact@mohamedreda.blog', en:'contact@mohamedreda.blog' },
  'ci-t-t': { ar:'تيليغرام',           en:'Telegram'        },
  'ci-t-v': { ar:'@MohamedRedaBlog',   en:'@MohamedRedaBlog'},
  'ci-l-t': { ar:'الموقع',             en:'Location'        },
  'ci-l-v': { ar:'مصر — متاح دولياً', en:'Egypt — Available Worldwide' },
  'ci-r-t': { ar:'وقت الرد',           en:'Response Time'   },
  'ci-r-v': { ar:'خلال ٢٤ ساعة',      en:'Within 24 hours' },
  'cf-name-l': { ar:'الاسم الكامل',    en:'Full Name'       },
  'cf-email-l':{ ar:'البريد الإلكتروني', en:'Email'         },
  'cf-sub-l':  { ar:'الموضوع',         en:'Subject'         },
  'cf-msg-l':  { ar:'الرسالة',         en:'Message'         },
  'cf-name-p': { ar:'أدخل اسمك...',   en:'Your name...'    },
  'cf-email-p':{ ar:'email@example.com', en:'email@example.com' },
  'cf-sub-p':  { ar:'موضوع رسالتك...', en:'Your subject...' },
  'cf-msg-p':  { ar:'اكتب رسالتك هنا...', en:'Write your message here...' },
  'cf-send':   { ar:'إرسال الرسالة',   en:'Send Message'   },
  /* Footer */
  'ft-desc': { ar:'مدونة تقنية متخصصة تقدم محتوى عربياً عالي الجودة في البرمجة وتطوير الويب والحلول التقنية.',
               en:'A specialized tech blog delivering high-quality Arabic content in programming, web development and technical solutions.' },
  'ft-col1': { ar:'الأقسام',     en:'Categories' },
  'ft-col2': { ar:'روابط',       en:'Links'       },
  'ft-col3': { ar:'تابعنا',      en:'Follow Us'   },
  'ft-copy': { ar:'© 2025 محمد رضا. جميع الحقوق محفوظة.', en:'© 2025 Mohamed Reda. All rights reserved.' },
};

function applyLang(lang) {
  /* text elements */
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    if (!T[key]) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')
      el.placeholder = T[key][lang];
    else
      el.textContent = T[key][lang];
  });
}

langBtn?.addEventListener('click', () => {
  isAr = !isAr;
  const lang = isAr ? 'ar' : 'en';
  const dir  = isAr ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir',  dir);
  document.documentElement.setAttribute('data-lang', lang);
  langBtn.textContent = isAr ? 'EN' : 'AR';
  applyLang(lang);
});

/* ─── FAQ ACCORDION ─── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ─── SCROLL REVEAL — re-animates every viewport entry ─── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) target.classList.add('in');
    else                target.classList.remove('in');
  });
}, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
  .forEach(el => revealObs.observe(el));

/* ─── SMOOTH ANCHOR SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ─── INIT ─── */
handleNav();
updateBackTop();
initTimelineDraw();