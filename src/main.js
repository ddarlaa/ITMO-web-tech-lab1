import './style.css'
const BASE_URL = import.meta.env.BASE_URL || ''

// ========================================
// STATE & ROUTER (SPA LOGIC)
// ========================================



function renderApp() {
  const hash = window.location.hash || '#/';
  const app = document.querySelector('#app');
  
  let pageContent = '';
  switch (hash) {
    case '#/': pageContent = getHomeHTML(); break;
    case '#/portfolio': pageContent = getPortfolioHTML(); break;
    case '#/contacts': pageContent = getContactsHTML(); break;
    case '#/life': pageContent = getLifeHTML(); break;
    default: pageContent = getHomeHTML();
  }

  app.innerHTML = `

    ${getHeaderHTML(hash)}
    <main id="normal-site" class="page-transition">
      ${pageContent}
    </main>
    ${getFooterHTML()}
  `;

  attachEvents();
  
  window.scrollTo({top:0, behavior:'instant'});
}

window.addEventListener('hashchange', renderApp);

// Session intro lives outside the routed #app.
function showIntro() {
    try {
      if (sessionStorage.getItem('darla:intro')) return;
      sessionStorage.setItem('darla:intro', 'seen');
    } catch { /* Storage disabled: show once per document. */ }
    document.body.insertAdjacentHTML('beforeend', getLoadingScreenHTML());
    const animalFacts = [
      'Octopuses have three hearts.',
      'Sea otters hold hands while sleeping so they do not drift apart.',
      'Goats have rectangular pupils.',
      'Crows can remember human faces.'
    ];
    document.querySelector('#animal-fact').textContent = animalFacts[Math.floor(Math.random() * animalFacts.length)];
    const intro = document.querySelector('#loading-screen');
    const dismiss = () => intro.remove();
    intro.onclick = dismiss;
    window.addEventListener('pagehide', dismiss, { once: true });
    setTimeout(dismiss, 3000);
}

// ========================================
// HTML GENERATORS
// ========================================

function getLoadingScreenHTML() {
  return `
    <div id="loading-screen">
      <div class="loading-content">
        <p class="loading-label">/// LOADING PORTFOLIO...</p>
        <p id="animal-fact"></p>
        <p class="loading-hint">did you know?</p>
        <div class="loading-bar"><div class="loading-bar-progress"></div></div>
      </div>
    </div>
  `;
}

function getHeaderHTML(currentHash) {
  const date = new Date().toLocaleDateString('en-GB');
  const navItem = (path, name) => 
    `<a href="${path}" class="${currentHash === path ? 'active-link' : ''}">${name}</a>`;

  return `<header class="site-header">
    <nav class="navigation">
      <div class="nav-links">
        ${navItem('#/', 'home')}
        ${navItem('#/portfolio', 'portfolio')}
      </div>
      <div class="masthead">
        <a class="brand" href="#/">Daria Pugina</a>
        <span class="date-stamp">${date}</span>
      </div>
      <div class="nav-links">
        ${navItem('#/life', 'life')}
        ${navItem('#/contacts', 'contacts')}
      </div>
    </nav>
  </header>`;
}

function getFooterHTML() {
  return `
    <footer class="site-footer">
      <span>© 2026 DARLA</span>
      <span>made with love and JavaScript</span>
    </footer>
  `;
}

// --- СТРАНИЦА 1: HOME ---
function getHomeHTML() {
  return `
    <section id="about" class="hero">
      <a class="snapshot rear" href="#/life"><img src="${BASE_URL}images/about-photo.jpg" alt="City at sunset">life lately ↗</a>
      <div class="dossier">
        <small>PERSONAL FILE / 01</small>
        <h1>Hi, I’m<br><em>Darla!</em></h1>
        <dl>
          <dt>Name</dt><dd>Daria Pugina</dd>
          <dt>Studying</dt><dd>Software Engineering at ITMO</dd>
          <dt>Interests</dt><dd>Web, backend & creative tech</dd>
        </dl>
        <a class="ink" href="#/portfolio">Selected work ↗</a>
      </div>
      <figure class="snapshot portrait"><img src="${BASE_URL}images/main darla.png" alt="Daria Pugina">that’s me ♡</figure>
    </section>
    <section class="content-section bio">
      <small>CURRICULUM VITAE &nbsp; / &nbsp; 02</small>
      <h2>Engineer & designer</h2>
      <p>My actual full name is Daria Pugina. I've been studying Software Engineering for 3 years in ITMO University, Russia. Besides all the hardskills of Full-Stack Developer I'm mastering my visual skills in design, photography and 3D.</p>
    </section>

    <section class="content-section skills-section">
      <div class="section-heading"><h2>SKILLS</h2></div>
      <div class="skills-grid">
        <div class="skill-card"><h3>PROGRAMMING</h3><div class="skill-list"><span>C#</span><span>C</span><span>Python</span><span>JavaScript</span><span>CSS</span></div></div>
        <div class="skill-card"><h3>BACKEND</h3><div class="skill-list"><span>ASP.NET</span><span>PostgreSQL</span><span>Docker</span><span>Grafana</span><span>Nginx</span></div></div>
        <div class="skill-card skill-card-pink"><h3>CREATIVE</h3><div class="skill-list"><span>Unity</span><span>Figma</span><span>Photoshop</span><span>Lightroom</span></div></div>
      </div>
    </section>

    <section class="content-section education-section">
      <div class="section-heading"><h2>EDUCATION & ACHIEVEMENTS</h2></div>
      <div class="education-list">
        <article class="education-item">
          <div class="education-year">2024 — 2028</div>
          <div class="education-info">
            <h3>ITMO University, Software Engineering</h3>
            <p class="education-degree">Bachelor’s Degree</p>
            <p class="education-description">Full tuition, scholarship for the extracurricular activities.</p>
          </div>
        </article>
        <article class="education-item">
          <div class="education-year">Fall 2026</div>
          <div class="education-info">
            <h3>Abdullah Gul University (Turkey)</h3>
            <p class="education-degree">Exchange Semester</p>
            <p class="education-description">Mobile programming, analysis of algorithms and operating systems.</p>
          </div>
        </article>
        <article class="education-item">
          <div class="education-year">Extra</div>
          <div class="education-info">
            <h3>Volunteering & Community</h3>
            <p class="education-description">Active participant in conversation clubs and Buddy System. Volunteering in extracurricular university events.</p>
          </div>
        </article>
      </div>
    </section>
  `;
}

// --- СТРАНИЦА 2: PORTFOLIO ---
function getPortfolioHTML() {
  const projects = [
    { name: 'IceBreaker App', date: 'October 2026', desc: 'Service to get to know each other better. Developed with C# and ASP.NET, using PostgreSQL and Docker.', img: 'icebreaker app pic.jpg', link: 'https://github.com/ddarlaa/IceBreakerApp/tree/laba5' },
    { name: 'ITMO Sailing SMM', date: 'Summer 2026', desc: 'Content plan, designs, and texts for ITMO Sailing Club Telegram channel. 350+ subscribers.', img: 'smm proof.jpg', link: 'https://t.me/sailingclub_itmo' },
    { name: 'Personal Blog (Hugo)', date: 'August 2026', desc: 'Hugo site with a blog and several small JS projects. HTML, CSS, JavaScript.', img: 'blogging.jpg', link: 'https://ddarlaa.github.io/front_laba2/blog/' },
    {
      name: 'Notiva',
      date: 'December 2026',
      desc: 'A mobile application for students. As part of an international development team, I worked on backend architecture, database design, authentication and secure data access using Supabase and PostgreSQL.',
      technologies: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'GitHub Actions'],
      img: 'notiva-cover.svg',
      link: 'https://github.com/ddarlaa/Notiva-project',
      linkLabel: 'View repository'
    }
  ];

  return `
    <section class="content-section portfolio-section">
      <div class="section-heading"><h2>Selected work</h2></div>
      <div class="portfolio-grid-page">
        ${projects.map(p => `
          <article class="project-card">
            <div class="project-date-badge">${p.date}</div>
            <img src="${BASE_URL}images/${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            ${p.technologies ? `<div class="skill-list">${p.technologies.map(tech => `<span>${tech}</span>`).join('')}</div>` : ''}
            <a href="${p.link}" class="ink" target="_blank" rel="noopener">${p.linkLabel ?? (p.link.includes('github.com/') ? 'View source' : 'View project')} ↗</a>
          </article>
        `).join('')}
      </div>
    </section>
  `;
}


// --- СТРАНИЦА 3: CONTACTS ---
function getContactsHTML() {
  return `
    <section class="postcard">
      <div>
        <small>A POSTCARD FROM DARLA</small>
        <h1>Say <em>hello!</em></h1>
        <p>Have a project in mind? Or a favourite spot for a photo walk? I’d love to hear from you.</p>
        <a class="ink" href="mailto:d.pugina@list.ru">d.pugina@list.ru ↗</a>
        <button id="copy" aria-live="polite">Copy email</button>
      </div>
      <div class="addresses">
        <img class="stamp" src="${BASE_URL}images/about-photo.jpg" alt="">
        <a href="https://t.me/ddarla">Telegram <span>@ddarla ↗</span></a>
        <a href="https://github.com/ddarlaa">GitHub <span>@ddarlaa ↗</span></a>
        <a href="https://instagram.com/ddaarrla">Instagram <span>@ddaarrla ↗</span></a>
        <a href="tel:+79119726104">Phone <span>+7 911 972 61 04 ↗</span></a>
      </div>
    </section>
  `;
}

const photos = [
  ['images/sailing proof.jpg', 'under sail'],
  ['images/cave explorer.jpg', 'going underground'],
  ['sailing proof2.jpg', 'back on deck']
];

function getLifeHTML() {
  return `<section class="album">
    <small>OFF THE CLOCK / PHOTO DIARY</small>
    <h1>Life <em>lately</em></h1>
    <p>Sailing, late-night walks, books and ambient music.</p>
    <div class="photos">${photos.map(([src,caption]) =>
      `<figure class="snapshot"><img src="${BASE_URL}${src}" alt="${caption}">${caption}</figure>`).join('')}
    </div>
  </section>
  <section class="wall">
    <small>GUESTBOOK / SAVED ONLY IN THIS BROWSER</small>
    <h2>Party <em>wall</em></h2>
    <div class="notes">
      <form id="letter">
        <label>From<input name="author" maxlength="32" placeholder="Anonymous"></label>
        <label>Message<textarea required name="message" maxlength="240" placeholder="Leave a song, a memory or a hello…"></textarea></label>
        <button>Pin a note ♡</button>
        <output aria-live="polite"></output>
      </form>
      <div id="cards"></div>
    </div>
  </section>`;
}

function attachEvents() {
  const copy = document.querySelector('#copy');
  if (copy) copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText('d.pugina@list.ru');
      copy.textContent = 'Copied ♡';
    } catch { copy.textContent = 'Select the address to copy'; }
  };
  const form = document.querySelector('#letter');
  if (!form) return;
  const cards = document.querySelector('#cards');
  const status = form.querySelector('output');
  function draw(notes) {
    cards.replaceChildren();
    for (const note of notes) {
      const card = document.createElement('article');
      const message = document.createElement('p');
      message.textContent = note.msg;
      card.append(message, '— ' + note.name);
      cards.append(card);
    }
  }
  function read() {
    const notes = JSON.parse(localStorage.getItem('partyWallNotes') || '[]');
    if (!Array.isArray(notes)) throw Error('Invalid notes');
    return notes.filter(n => typeof n?.msg === 'string');
  }
  try { draw(read()); }
  catch { status.textContent = 'Saved notes unavailable.'; }
  form.onsubmit = event => {
    event.preventDefault();
    const msg = form.elements.message.value.trim();
    if (!msg) {
      status.textContent = 'Write a message first.';
      return;
    }
    const name = form.elements.author.value.trim() || 'Anonymous';
    try {
      const notes = [{name,msg}, ...read()];
      localStorage.setItem('partyWallNotes', JSON.stringify(notes));
      draw(notes);
      form.reset();
      status.textContent = 'Pinned!';
    } catch { status.textContent = 'Could not save in this browser.'; }
  };
}

renderApp();
showIntro();
