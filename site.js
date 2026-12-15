'use strict';

const expertiseCards = [
  ['سئو و رشد ارگانیک', 'SEO & Organic Growth', 'search'],
  ['بازاریابی دیجیتال', 'Digital Marketing', 'marketing'],
  ['استراتژی و رشد', 'Business Growth', 'growth'],
  ['تحلیل بازار و رقبا', 'Market & Competitor', 'pie'],
  ['استراتژی محتوا', 'Content Strategy', 'layers'],
  ['تحلیل داده و عملکرد', 'Data Analytics', 'bars'],
  ['بهینه‌سازی وب‌سایت', 'Website & CRO', 'layers'],
  ['برند و رشد محصول', 'Brand & Product Growth', 'diamond']
];

const serviceCards = [
  ['مدیریت و مشاوره سئو', 'settings', 'service-seo'],
  ['استراتژی دیجیتال مارکتینگ', 'target', 'service-strategy'],
  ['مشاوره رشد کسب و کار', 'growth', 'service-growth'],
  ['تحقیق بازار و تحلیل رقبا', 'search', 'service-research'],
  ['طراحی و مدیریت محتوا', 'layers', 'service-content'],
  ['بهینه‌سازی فنی وب‌سایت', 'code', 'service-seo'],
  ['تحلیل داده و گزارش‌دهی', 'bars', 'service-growth'],
  ['هوش مصنوعی و اتوماسیون', 'brain', 'ai'],
  ['استراتژی برند و محصول', 'diamond', 'service-strategy'],
  ['راهکار یکپارچه رشد دیجیتال', 'network', 'service-content']
];

const skillCards = [
  ['SEO & Search', 'search'], ['Analytics & BI', 'bars'],
  ['Technical SEO', 'settings'], ['Programming', 'code'],
  ['CMS & Web', 'wordpress'], ['AI', 'spark'], ['Automation', 'network'],
  ['Marketing', 'marketing'], ['Strategic Skills', 'layers']
];

const technologyCards = [
  ['توسعه نرم‌افزار', 'Software Development', 'code'],
  ['هوش مصنوعی', 'Artificial Intelligence', 'brain'],
  ['اتوماسیون هوشمند', 'Intelligent Automation', 'layers']
];

const reasonCards = [
  ['نگاه تجاری به بازاریابی', 'target'], ['تصمیم‌گیری مبتنی بر داده', 'bars'],
  ['ترکیب بازاریابی و برنامه‌نویسی', 'code'], ['استفاده از فناوری‌های نوین', 'brain'],
  ['تمرکز بر رشد پایدار', 'plant'], ['شفافیت و مسئولیت‌پذیری', 'shield'],
  ['راهکارهای متناسب', 'layers'], ['یادگیری و نوآوری مستمر', 'bolt']
];

const processLabels = [
  'شناخت کسب و کار', 'تحقیق و تحلیل', 'تدوین استراتژی', 'نقشه راه',
  'اجرا', 'سنجش عملکرد', 'بهینه‌سازی', 'اتوماسیون و توسعه'
];

const contactEmail = 'moein12saba@gmail.com';
const mobile = window.matchMedia('(max-width: 700px)');

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function icon(name) {
  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  const use = document.createElementNS(namespace, 'use');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  use.setAttribute('href', `assets/icons.svg#${name}`);
  svg.append(use);
  return svg;
}

function detailButton(className, key) {
  const button = node('button', className);
  button.type = 'button';
  button.dataset.detail = key;
  return button;
}

function fillTiles(containerId, key, cards) {
  const container = document.getElementById(containerId);
  cards.forEach(([title, subtitle, glyph], index) => {
    const tile = detailButton('tile', `${key}:${index}`);
    const labels = node('span');
    if (title) labels.append(node('strong', '', title));
    const english = node('small', '', subtitle);
    english.lang = 'en';
    labels.append(english);
    tile.append(icon(glyph), labels);
    container.append(tile);
  });
}

fillTiles('expertise-grid', 'expertise', expertiseCards);
fillTiles('skills-grid', 'skills', skillCards.map(([text, glyph]) => ['', text, glyph]));
fillTiles('technology-grid', 'technology', technologyCards);

const serviceGrid = document.getElementById('service-grid');
let serviceIndex = 0;
function showServices() {
  const visibleCount = mobile.matches ? 2 : 5;
  const cards = Array.from({length: visibleCount}, (_, offset) => {
    const index = (serviceIndex + offset) % serviceCards.length;
    const [label, glyph, photo] = serviceCards[index];
    const card = detailButton('service-card', `services:${index}`);
    card.style.setProperty('--photo', `url('assets/${photo}.jpg')`);
    card.append(icon(glyph), node('span', '', label));
    return card;
  });
  serviceGrid.replaceChildren(...cards);
}

showServices();
mobile.addEventListener('change', showServices);
document.querySelector('.carousel-next').addEventListener('click', () => {
  serviceIndex = (serviceIndex + (mobile.matches ? 2 : 5)) % serviceCards.length;
  showServices();
});

const projects = document.getElementById('work-links');
siteContent.workLinks.forEach((url) => {
  const link = node('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(document.createTextNode(new URL(url).hostname), icon('external'));
  projects.append(link);
});

const reasons = document.getElementById('reasons-grid');
reasonCards.forEach(([label, glyph], index) => {
  const button = detailButton('reason', `reasons:${index}`);
  button.append(icon(glyph), node('span', '', label));
  reasons.append(button);
});

const process = document.getElementById('process-steps');
processLabels.forEach((label, index) => {
  const step = node('li');
  const number = node('b', '', String(index + 1).padStart(2, '0'));
  number.setAttribute('aria-hidden', 'true');
  step.append(number, node('span', '', label));
  process.append(step);
});

const details = document.getElementById('details');
const detailsTitle = document.getElementById('details-title');
const detailsBody = document.getElementById('details-body');
const singleDetails = {
  about: ['نگاهی فراتر از بازاریابی دیجیتال', siteContent.introduction['03']],
  work: ['مجموعه‌ها و پروژه‌های محل همکاری', siteContent.introduction['06']],
  mission: ['ماموریت من', siteContent.about[0].blocks],
  vision: ['چشم‌انداز من', siteContent.about[1].blocks],
  philosophy: ['فلسفه کاری من', siteContent.about[2].blocks],
  resume: ['رزومه معین صبا', siteContent.introduction['03']]
};

function getTileTitle(group, index) {
  const cards = {expertise: expertiseCards, services: serviceCards, technology: technologyCards, reasons: reasonCards};
  return cards[group]?.[index][0] ?? siteContent[group][index].title;
}

function addBlocks(blocks, title) {
  blocks.forEach((block) => {
    const text = block.replace(/\*\*/g, '').trim();
    if (text.startsWith('##') || text.startsWith('---') || text === title || /^(عنوان.*|زیرعنوان|توضیحات|متن معرفی|وب سایت های محل همکاری|شعار بخش):$/.test(text)) return;
    const lines = text.split('\n');
    if (lines.every(line => line.startsWith('- '))) {
      const list = node('ul');
      lines.forEach(line => {
        const label = line.slice(2);
        const li = node('li');
        if (label.startsWith('https://')) {
          const link = node('a', '', new URL(label).hostname);
          link.href = label;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          li.append(link);
        } else {
          li.textContent = label;
        }
        li.dir = 'auto';
        list.append(li);
      });
      detailsBody.append(list);
    } else {
      const paragraph = node('p', '', text);
      paragraph.dir = 'auto';
      detailsBody.append(paragraph);
    }
  });
}

function addDetailList(group, title, labels) {
  detailsBody.append(node('h3', '', title));
  const list = node('ul', 'detail-list');
  labels.forEach((label, index) => {
    const li = node('li');
    const button = detailButton('', `${group}:${index}`);
    button.textContent = label;
    li.append(button);
    list.append(li);
  });
  detailsBody.append(list);
}

function showDetail(key) {
  const [group, index] = key.split(':');
  detailsBody.replaceChildren();
  if (index !== undefined) {
    const entry = siteContent[group][index];
    const title = getTileTitle(group, index);
    detailsTitle.textContent = title;
    const subtitle = node('p', 'english', entry.title);
    subtitle.lang = 'en';
    detailsBody.append(subtitle);
    addBlocks(entry.blocks, title);
    if (group === 'services') {
      const contact = node('a', 'button primary', 'درخواست جلسه مشاوره');
      contact.href = '#contact';
      contact.addEventListener('click', () => details.close());
      detailsBody.append(contact);
    }
  } else if (group === 'expertise') {
    detailsTitle.textContent = 'تخصص‌هایی در مسیر رشد کسب و کار';
    addDetailList('expertise', 'حوزه‌های تخصصی', expertiseCards.map(([label]) => label));
  } else if (group === 'process') {
    detailsTitle.textContent = 'فرایند همکاری';
    const list = node('ol');
    siteContent.process.forEach(({blocks}) => list.append(node('li', '', blocks.join(' '))));
    detailsBody.append(list);
  } else {
    const [title, blocks] = singleDetails[group];
    detailsTitle.textContent = title;
    addBlocks(blocks, title);
    if (group === 'resume') {
      const work = detailButton('button primary', 'work');
      work.textContent = 'مشاهده سوابق کاری';
      detailsBody.append(work);
      addDetailList('expertise', 'حوزه‌های تخصصی', expertiseCards.map(([label]) => label));
    }
  }
  if (!details.open) details.showModal();
  details.scrollTop = 0;
  details.querySelector('.dialog-close').focus();
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-detail]');
  if (button) showDetail(button.dataset.detail);
  if (event.target === details) details.close();
});

const toggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const navLinks = [...navigation.querySelectorAll('a')];

function setMenu(open) {
  navigation.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
}

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function syncNavigation() {
  const current = navLinks.find(link => link.hash === location.hash) ?? navLinks[0];
  navLinks.forEach(link => link.removeAttribute('aria-current'));
  current.setAttribute('aria-current', 'location');
}

window.addEventListener('hashchange', syncNavigation);
syncNavigation();

const contactForm = document.getElementById('contact-form');
const formLabels = {
  name: 'نام و نام خانوادگی', company: 'نام شرکت یا کسب‌وکار', website: 'آدرس وب‌سایت',
  email: 'ایمیل', phone: 'شماره تماس', service: 'نوع همکاری', budget: 'بودجه تقریبی',
  description: 'توضیحات پروژه و اهداف'
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const values = new FormData(contactForm);
  const lineBreak = '\r\n';
  const subject = `درخواست همکاری | ${values.get('service')}`;
  const body = Object.entries(formLabels).flatMap(([name, label]) => {
    const value = values.get(name)?.trim();
    return value ? [`${label}: ${value}`] : [];
  }).join(lineBreak);
  const compose = node('a', '', 'باز کردن پیش‌نویس ایمیل');
  compose.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const status = contactForm.querySelector('.form-status');
  status.replaceChildren('برای ارسال درخواست، پیش‌نویس را در برنامه ایمیل بفرستید. ', compose);
  status.hidden = false;
  compose.click();
});
