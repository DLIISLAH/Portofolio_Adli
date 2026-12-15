document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Active nav link on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  const updateNavOnScroll = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  // Service cards carousel highlight
  const offerCards = document.querySelectorAll('.offer-card');
  const offerDots = document.querySelectorAll('#offerDots .dot');
  const offerPrev = document.getElementById('offerPrev');
  const offerNext = document.getElementById('offerNext');
  let activeOffer = 1;

  const setActiveOffer = (index) => {
    if (!offerCards.length) return;
    activeOffer = (index + offerCards.length) % offerCards.length;
    offerCards.forEach((card, i) => card.classList.toggle('is-active', i === activeOffer));
    offerDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeOffer));
  };

  offerCards.forEach((card, i) => card.addEventListener('click', () => setActiveOffer(i)));
  offerDots.forEach((dot, i) => dot.addEventListener('click', () => setActiveOffer(i)));
  if (offerPrev) offerPrev.addEventListener('click', () => setActiveOffer(activeOffer - 1));
  if (offerNext) offerNext.addEventListener('click', () => setActiveOffer(activeOffer + 1));

  // Testimonial switcher
  const testimonials = [
    {
      quote:
        '"Website yang baik tidak harus rumit atau penuh gimmick visual, melainkan harus jelas fungsinya, cepat dimuat, dan mudah dinavigasi oleh siapa saja di layar ponsel maupun desktop."',
      author: 'Adli Islah Triutomo',
      role: 'Frontend Web Developer — Banyumas, ID',
    },
    {
      quote:
        '"Dalam setiap proyek, penulisan HTML semantik dan CSS yang terstruktur menjadi prioritas agar website mudah dikembangkan lebih lanjut serta nyaman diakses di semua perangkat."',
      author: 'Adli Islah Triutomo',
      role: 'UI & Web Layout Enthusiast',
    },
  ];

  const testiQuote = document.getElementById('testiQuote');
  const testiAuthor = document.getElementById('testiAuthor');
  const testiRole = document.getElementById('testiRole');
  const testiDots = document.querySelectorAll('#testiDots .dot');
  const testiPrev = document.getElementById('testiPrev');
  const testiNext = document.getElementById('testiNext');
  let activeTesti = 0;

  const setTesti = (index) => {
    activeTesti = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeTesti];
    if (testiQuote) testiQuote.textContent = item.quote;
    if (testiAuthor) testiAuthor.textContent = item.author;
    if (testiRole) testiRole.textContent = item.role;
    testiDots.forEach((dot, i) => dot.classList.toggle('is-active', i === activeTesti));
  };

  testiDots.forEach((dot, i) => dot.addEventListener('click', () => setTesti(i)));
  if (testiPrev) testiPrev.addEventListener('click', () => setTesti(activeTesti - 1));
  if (testiNext) testiNext.addEventListener('click', () => setTesti(activeTesti + 1));

  // Project Preview Modal
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalTech = document.getElementById('modalTech');
  const modalRepoWrap = document.getElementById('modalRepoWrap');
  const modalRepoLink = document.getElementById('modalRepoLink');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.preview-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!modal) return;
      const imgSrc = trigger.dataset.image || '';
      if (imgSrc) {
        modalImage.src = imgSrc;
        modalImage.alt = trigger.dataset.title || 'Project Preview';
        modalImage.style.display = 'block';
      } else {
        modalImage.src = '';
        modalImage.style.display = 'none';
      }

      modalCategory.textContent = trigger.dataset.category || '';
      modalTitle.textContent = trigger.dataset.title || '';
      modalDesc.textContent = trigger.dataset.desc || '';

      const repoUrl = trigger.dataset.repo || '';
      if (modalRepoWrap && modalRepoLink) {
        if (repoUrl) {
          modalRepoLink.href = repoUrl;
          modalRepoWrap.style.display = 'block';
        } else {
          modalRepoWrap.style.display = 'none';
        }
      }

      modalTech.innerHTML = '';
      (trigger.dataset.tech || '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .forEach((tech) => {
          const span = document.createElement('span');
          span.className = 'tech-tag';
          span.textContent = tech;
          modalTech.appendChild(span);
        });

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
});
