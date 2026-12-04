// ---------- data ----------
const skills = [
  { name: 'React.js', icon: 'fa-brands fa-react', level: 95, text: 'خبرة متقدمة في بناء تطبيقات React معقدة' },
  { name: 'Next.js', icon: 'fa-solid fa-n', level: 90, text: 'تطوير تطبيقات SSG وSSR متقدمة' },
  { name: 'TypeScript', icon: 'fa-solid fa-code', level: 88, text: 'كتابة كود آمن ومنظم بشكل احترافي' },
  { name: 'Tailwind CSS', icon: 'fa-solid fa-wind', level: 94, text: 'تصميم واجهات حديثة بسرعة عالية' },
  { name: 'Node.js', icon: 'fa-brands fa-node-js', level: 82, text: 'بناء APIs وخدمات الخلفية' },
  { name: 'Figma', icon: 'fa-brands fa-figma', level: 86, text: 'تصميم واجهات احترافية ونماذج تفاعلية' }
];

const tools = [
  { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#e44d26' },
  { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#2965f1' },
  { name: 'JavaScript', icon: 'fa-brands fa-js', color: '#f7df1e' },
  { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#f1502f' }
];

const projects = [
  { title: 'متجر إلكتروني متكامل', cat: 'web', label: 'موقع ويب', img: 'portfolio1.png', desc: 'منصة تجارة إلكترونية حديثة مع نظام دفع آمن وإدارة المنتجات', tags: ['React', 'Node.js', 'MongoDB'], second: 'github' },
  { title: 'تطبيق إدارة المهام', cat: 'app', label: 'تطبيق', img: 'portfolio2.png', desc: 'تطبيق ويب تفاعلي لإدارة المهام مع ميزات التعاون الجماعي', tags: ['Vue.js', 'Firebase', 'Tailwind'], second: 'github' },
  { title: 'موقع شخصي إبداعي', cat: 'design', label: 'تصميم', img: 'portfolio3.png', desc: 'تصميم موقع شخصي بأسلوب عصري وألوان جريئة', tags: ['Figma', 'UI/UX', 'Prototype'], second: 'figma' },
  { title: 'موقع شركة استشارية', cat: 'web', label: 'موقع ويب', img: 'portfolio4.png', desc: 'موقع احترافي لشركة استشارات مع نظام حجز المواعيد', tags: ['Next.js', 'TypeScript', 'Prisma'], second: 'github' },
  { title: 'لوحة تحليلات اجتماعية', cat: 'app', label: 'تطبيق', img: 'portfolio5.png', desc: 'منصة تحليل وإدارة حسابات التواصل الاجتماعي', tags: ['React', 'Chart.js', 'API'], second: 'github' },
  { title: 'متجر أزياء فاخر', cat: 'shop', label: 'تجارة', img: 'portfolio6.png', desc: 'منصة تسوق راقية للأزياء مع تجربة مستخدم استثنائية', tags: ['Next.js', 'Stripe', 'Sanity'], second: 'github' },
  { title: 'موقع مطعم وتوصيل', cat: 'web', label: 'موقع ويب', img: 'portfolio7.png', desc: 'منصة طلب طعام مع نظام توصيل وتتبع الطلبات', tags: ['React', 'Express', 'PostgreSQL'], second: 'github' },
  { title: 'تطبيق لياقة بدنية', cat: 'app', label: 'تطبيق', img: 'portfolio8.png', desc: 'تطبيق متكامل لتتبع التمارين والتغذية والتقدم', tags: ['React Native', 'Redux', 'Firebase'], second: 'github' },
  { title: 'تصميم تطبيق جوال', cat: 'design', label: 'تصميم', img: 'portfolio9.png', desc: 'تصميم UI/UX كامل لتطبيق جوال متعدد الوظائف', tags: ['Figma', 'Adobe XD', 'Sketch'], second: 'figma' }
];

const jobs = [
  { date: '2022 - الآن', icon: 'fa-briefcase', title: 'مطور واجهات أمامية أول', company: 'شركة التقنية المتقدمة', text: 'قيادة فريق من 5 مطورين في بناء تطبيقات ويب معقدة باستخدام React و Next.js. تحسين أداء التطبيقات بنسبة 40% وتطوير نظام تصميم شامل.', tags: ['React', 'Next.js', 'TypeScript', 'Team Lead'] },
  { date: '2020 - 2022', icon: 'fa-laptop-code', title: 'مطور Full Stack', company: 'استوديو الإبداع الرقمي', text: 'تطوير أكثر من 25 موقع وتطبيق للعملاء. العمل على مشاريع متنوعة من التجارة الإلكترونية إلى المنصات التعليمية باستخدام MERN Stack.', tags: ['Node.js', 'React', 'Express', 'MongoDB'] },
  { date: '2019 - 2020', icon: 'fa-code', title: 'مطور واجهات أمامية', company: 'وكالة التسويق الرقمي', text: 'تطوير واجهات مستخدم تفاعلية ومتجاوبة لحملات تسويقية متعددة. التعاون مع فريق التصميم لتحويل النماذج إلى تطبيقات عملية.', tags: ['JavaScript', 'jQuery', 'Bootstrap', 'HTML/CSS'] },
  { date: '2018 - 2019', icon: 'fa-graduation-cap', title: 'متدرب تطوير ويب', company: 'شركة البرمجيات الذكية', text: 'برنامج تدريبي مكثف لمدة عام في تطوير الويب. تعلم أساسيات البرمجة وأفضل الممارسات والعمل على مشاريع حقيقية تحت إشراف مطورين محترفين.', tags: ['Git', 'APIs', 'Responsive Design'] }
];

const reviews = [
  { name: 'أحمد السعيد', job: 'مدير شركة التقنية الحديثة', img: 'avatar1.jpg', text: '"شغل أحمد معانا كان حاجة تانية خالص. قدم حلول مبتكرة لكل المشاكل اللي واجهتنا. الموقع اللي عمله عدى كل توقعاتنا في التصميم والأداء."' },
  { name: 'سيف أسامة', job: 'ميديا باير', img: 'avatar2.jpg', text: '"المتجر بتاعنا بقى محترف ومريح جداً في الاستخدام. مبيعاتنا زادت 60% في أول شهر. شكراً يا أحمد على المجهود الجبار!"' },
  { name: 'خالد صلاح', job: 'مدير تطوير الأعمال', img: 'avatar3.jpg', text: '"شغل محترفين بجد ومواعيد مظبوطة. التطبيق اللي عمله لنا شغال زي الفل على كل الأجهزة. بننصح بيه جداً لأي مشروع."' },
  { name: 'أحمد الرفاعي', job: 'جرافيك ديزاينر', img: 'avatar4.jpg', text: '"تجربة ممتازة من الأول للآخر. أحمد سمع طلباتنا كويس وقدم أفكار برة الصندوق. الموقع الجديد عجب العملاء جداً."' }
];

const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#ef4444', '#f59e0b', '#10b981', '#06b6d4'];

// ---------- build the dynamic sections ----------
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

$('#skillsGrid').innerHTML = skills.map(s => `
  <div class="card skill">
    <div class="skill-top"><i class="${s.icon}"></i><h4>${s.name}</h4></div>
    <div class="bar"><span style="width:${s.level}%"></span></div>
    <p>${s.text}</p>
  </div>`).join('');

$('#toolsGrid').innerHTML = tools.map(t => `
  <div class="card tool"><i class="${t.icon}" style="color:${t.color}"></i>${t.name}</div>`).join('');

$('#projects').innerHTML = projects.map(p => `
  <article class="project" data-cat="${p.cat}">
    <img src="${p.img}" alt="${p.title}">
    <div class="p-body">
      <div class="p-top">
        <span class="p-cat">${p.label}</span>
        <div class="p-links">
          <a href="#"><i class="fa-solid fa-eye"></i></a>
          <a href="#"><i class="fa-brands fa-${p.second}"></i></a>
        </div>
      </div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </div>
  </article>`).join('');

$('#timeline').innerHTML = jobs.map(j => `
  <div class="tl-item card">
    <div class="tl-top"><span class="date">${j.date}</span><i class="fa-solid ${j.icon}"></i></div>
    <h3>${j.title}</h3>
    <h5>${j.company}</h5>
    <p>${j.text}</p>
    <div class="tags">${j.tags.map(t => `<span>${t}</span>`).join('')}</div>
  </div>`).join('');

// ---------- 1) active link on scroll ----------
const sections = ['home', 'about', 'portfolio', 'experience', 'testimonials', 'contact'].map(id => document.getElementById(id));
const links = $$('.nav-link');

function updateActiveLink() {
  const pos = window.scrollY + 140;
  let current = sections[0].id;
  sections.forEach(sec => {
    if (pos >= sec.offsetTop) current = sec.id;
  });
  // if we hit the bottom of the page, the last section should be active
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 5) current = 'contact';
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}

// ---------- scroll to top button ----------
const toTop = $('#toTop');
window.addEventListener('scroll', () => {
  updateActiveLink();
  toTop.classList.toggle('show', window.scrollY > 500);
});
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
updateActiveLink();

// ---------- 2) dark / light theme ----------
const root = document.documentElement;
const themeIcon = $('#themeSwitch i');

function setTheme(mode) {
  // dark = add the "dark" class on <html>, light = remove it
  root.classList.toggle('dark', mode === 'dark');
  themeIcon.className = mode === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
  localStorage.setItem('theme', mode);
}
setTheme(localStorage.getItem('theme') || 'dark');
$('#themeSwitch').addEventListener('click', () => {
  setTheme(root.classList.contains('dark') ? 'light' : 'dark');
});

// ---------- 3) portfolio tabs (no bootstrap) ----------
const tabs = $$('.tab');
const cards = $$('.project');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const filter = tab.dataset.filter;
    cards.forEach(card => {
      const show = filter === 'all' || card.dataset.cat === filter;
      card.classList.toggle('hide', !show);
    });
  });
});

// ---------- 4) testimonials carousel ----------
const track = $('#carTrack');
const dotsBox = $('#dots');
let index = 0;
let timer;

dotsBox.innerHTML = reviews.map((_, i) => `<button data-i="${i}" aria-label="شريحة ${i + 1}"></button>`).join('');

function showSlide() {
  // show 3 cards starting from the current index, wrapping around
  const visible = [0, 1, 2].map(k => reviews[(index + k) % reviews.length]);
  track.innerHTML = visible.map(r => `
    <div class="card t-card">
      <div class="t-head"><img src="${r.img}" alt="${r.name}"><div><h4>${r.name}</h4><small>${r.job}</small></div></div>
      <div class="stars">★★★★★</div>
      <p>${r.text}</p>
    </div>`).join('');
  dotsBox.querySelectorAll('button').forEach((d, i) => d.classList.toggle('active', i === index));
}

function go(step) {
  index = (index + step + reviews.length) % reviews.length;
  showSlide();
  restartAuto();
}
function restartAuto() {
  clearInterval(timer);
  timer = setInterval(() => { index = (index + 1) % reviews.length; showSlide(); }, 5000);
}

$('#nextBtn').addEventListener('click', () => go(1));
$('#prevBtn').addEventListener('click', () => go(-1));
dotsBox.addEventListener('click', e => {
  if (e.target.dataset.i === undefined) return;
  index = Number(e.target.dataset.i);
  showSlide();
  restartAuto();
});
showSlide();
restartAuto();

// ---------- 5) settings sidebar (colors + fonts) ----------
const panel = $('#settings');
const swatchBox = $('#swatches');
const fontSelect = $('#fontSelect');

swatchBox.innerHTML = colors.map(c => `<button style="background:${c}" data-c="${c}" aria-label="${c}"></button>`).join('');

function applyColor(c) {
  root.style.setProperty('--primary', c);
  // second colour is just the same hue shifted a bit, so the gradients still look right
  root.style.setProperty('--secondary', shiftHue(c, 40));
  swatchBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === c));
  localStorage.setItem('color', c);
}

function shiftHue(hex, deg) {
  let r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return `hsl(${(h + deg) % 360}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function applyFont(f) {
  root.style.setProperty('--font', f);
  fontSelect.value = f;
  localStorage.setItem('font', f);
}

$('#gearBtn').addEventListener('click', () => panel.classList.toggle('open'));
$('#closeSet').addEventListener('click', () => panel.classList.remove('open'));
swatchBox.addEventListener('click', e => { if (e.target.dataset.c) applyColor(e.target.dataset.c); });
fontSelect.addEventListener('change', () => applyFont(fontSelect.value));
$('#resetBtn').addEventListener('click', () => {
  localStorage.removeItem('color');
  localStorage.removeItem('font');
  root.style.removeProperty('--primary');
  root.style.removeProperty('--secondary');
  root.style.removeProperty('--font');
  swatchBox.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === colors[0]));
  fontSelect.selectedIndex = 0;
});

// restore saved choices
if (localStorage.getItem('color')) applyColor(localStorage.getItem('color'));
else swatchBox.firstElementChild.classList.add('on');
if (localStorage.getItem('font')) applyFont(localStorage.getItem('font'));

// close the panel when clicking outside it
document.addEventListener('click', e => {
  if (!panel.contains(e.target) && !e.target.closest('#gearBtn')) panel.classList.remove('open');
});

// ---------- contact form ----------
$('#contactForm').addEventListener('submit', e => {
  e.preventDefault();
  $('#formMsg').textContent = 'وصلت رسالتك، هرد عليك قريب إن شاء الله ✅';
  e.target.reset();
});