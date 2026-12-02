const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileDrawerLinks = mobileDrawer
  ? mobileDrawer.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta')
  : [];
const desktopLinks = document.querySelectorAll('.desktop-nav__link');
const allSectionNavLinks = document.querySelectorAll('.desktop-nav__link[href^="#"], .mobile-drawer__link[href^="#"]');

function setMobileMenuOpen(open) {
  if (!menuToggle || !mobileDrawer) return;
  const shouldOpen = Boolean(open) && window.innerWidth < 768;
  mobileDrawer.classList.toggle('is-open', shouldOpen);
  document.body.classList.toggle('is-menu-open', shouldOpen);
  document.body.style.overflow = '';
  document.documentElement.style.overflow = '';
  menuToggle.setAttribute('aria-expanded', String(shouldOpen));
  menuToggle.setAttribute(
    'aria-label',
    shouldOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
  );
  mobileDrawer.setAttribute('aria-hidden', String(!shouldOpen));
}

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const isCurrentlyOpen = mobileDrawer.classList.contains('is-open');
    setMobileMenuOpen(!isCurrentlyOpen);
  });

  mobileDrawerLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setMobileMenuOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
      setMobileMenuOpen(false);
      menuToggle.focus();
    }
  });

  const desktopMq = window.matchMedia('(min-width: 768px)');
  const handleViewportChange = () => {
    if (desktopMq.matches && mobileDrawer.classList.contains('is-open')) {
      setMobileMenuOpen(false);
    }
  };
  if (typeof desktopMq.addEventListener === 'function') {
    desktopMq.addEventListener('change', handleViewportChange);
  }
  window.addEventListener('resize', handleViewportChange, { passive: true });
  window.addEventListener('hashchange', () => setMobileMenuOpen(false));
  window.addEventListener('pageshow', () => setMobileMenuOpen(false));
}

/* Scrollspy dinámico para resaltar la sección visible en la barra de navegación */
const trackedSections = Array.from(desktopLinks)
  .map((link) => {
    const hash = link.getAttribute('href') || '';
    if (!hash.startsWith('#') || hash.length < 2) return null;
    const section = document.getElementById(hash.slice(1));
    return section ? { id: section.id, el: section } : null;
  })
  .filter(Boolean);

let activeSectionId = null;

function setActiveNavSection(sectionId) {
  if (activeSectionId === sectionId) return;
  activeSectionId = sectionId;
  allSectionNavLinks.forEach((link) => {
    const isMatch = Boolean(sectionId) && link.getAttribute('href') === `#${sectionId}`;
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function resolveActiveSection() {
  if (!trackedSections.length) return null;
  const headerOffset = 96;
  const scrollY = window.scrollY || window.pageYOffset || 0;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const docHeight = document.documentElement.scrollHeight;

  const firstTop = trackedSections[0].el.getBoundingClientRect().top + scrollY;
  if (scrollY + headerOffset + viewportHeight * 0.2 < firstTop) {
    return null;
  }

  if (scrollY + viewportHeight >= docHeight - 24) {
    return trackedSections[trackedSections.length - 1].id;
  }

  const probeY = scrollY + headerOffset + viewportHeight * 0.25;
  let currentId = trackedSections[0].id;
  for (const item of trackedSections) {
    const top = item.el.getBoundingClientRect().top + scrollY;
    if (top <= probeY) {
      currentId = item.id;
    } else {
      break;
    }
  }
  return currentId;
}

if (trackedSections.length) {
  let scrollRafId = null;
  const syncActiveSection = () => {
    scrollRafId = null;
    setActiveNavSection(resolveActiveSection());
  };
  const scheduleSync = () => {
    if (scrollRafId === null) {
      scrollRafId = window.requestAnimationFrame(syncActiveSection);
    }
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const sectionObserver = new IntersectionObserver(scheduleSync, {
      rootMargin: '-20% 0px -50% 0px',
      threshold: [0, 0.25, 0.5]
    });
    trackedSections.forEach(({ el }) => sectionObserver.observe(el));
  }

  window.addEventListener('scroll', scheduleSync, { passive: true });
  window.addEventListener('resize', scheduleSync, { passive: true });

  allSectionNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const hash = link.getAttribute('href') || '';
      if (hash.startsWith('#') && hash.length > 1) {
        setActiveNavSection(hash.slice(1));
      }
    });
  });

  syncActiveSection();
}

const formatContent = {
  lectura: {
    title: '¿Qué es el polimorfismo?',
    text: 'Aprende el concepto, explora un ejemplo y comprueba lo que has comprendido.'
  },
  audio: {
    title: 'Escucha la explicación en 3 minutos',
    text: 'Repasa las ideas clave en formato de audio guiado mientras tomas apuntes.'
  },
  practica: {
    title: 'Aplica lo que acabas de estudiar',
    text: 'Resuelve preguntas personalizadas con retroalimentación inmediata de NexIA.'
  }
};

const formatTabs = document.querySelectorAll('.format-tab');
const formatPreviewTitle = document.getElementById('formatPreviewTitle');
const formatPreviewText = document.getElementById('formatPreviewText');

formatTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    formatTabs.forEach((t) => {
      t.classList.remove('format-tab--active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('format-tab--active');
    tab.setAttribute('aria-selected', 'true');

    const key = tab.dataset.format;
    if (key && formatContent[key] && formatPreviewTitle && formatPreviewText) {
      formatPreviewTitle.textContent = formatContent[key].title;
      formatPreviewText.textContent = formatContent[key].text;
    }
  });
});

const modeOptions = document.querySelectorAll('.mode-option');
modeOptions.forEach((option) => {
  option.addEventListener('click', () => {
    modeOptions.forEach((opt) => {
      opt.classList.remove('mode-option--active');
      opt.classList.add('mode-option--muted');
      opt.setAttribute('aria-checked', 'false');
      const dot = opt.querySelector('.radio-dot');
      if (dot) dot.classList.remove('radio-dot--active');
    });
    option.classList.remove('mode-option--muted');
    option.classList.add('mode-option--active');
    option.setAttribute('aria-checked', 'true');
    const activeDot = option.querySelector('.radio-dot');
    if (activeDot) activeDot.classList.add('radio-dot--active');
  });
});

const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const errorBox = document.getElementById('loginError');
    const email = (emailInput?.value || '').trim().toLowerCase();
    const password = passwordInput?.value || '';

    const DOCENTE_EMAIL = 'docente@gmail.com';
    const DOCENTE_PASSWORD = 'Docente123';

    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = '';
    }

    if (email === DOCENTE_EMAIL) {
      if (password === DOCENTE_PASSWORD) {
        localStorage.setItem('nexia_role', 'docente');
        localStorage.setItem('nexia_user', JSON.stringify({
          email: DOCENTE_EMAIL,
          name: 'Docente NexIA',
          role: 'docente'
        }));
        window.location.href = 'docente.html';
        return;
      }

      if (errorBox) {
        errorBox.hidden = false;
        errorBox.textContent = 'Contraseña incorrecta para la cuenta docente.';
      }
      return;
    }

    localStorage.setItem('nexia_role', 'estudiante');
    localStorage.setItem('nexia_user', JSON.stringify({
      email: email || 'estudiante@gmail.com',
      name: 'Usuario',
      role: 'estudiante'
    }));
    window.location.href = 'app.html';
  });
}

const loginSubtitleEl = document.getElementById('loginSubtitle');
const loginEmailEl = document.getElementById('email');
if (loginSubtitleEl && typeof URLSearchParams !== 'undefined') {
  const params = new URLSearchParams(window.location.search);
  const roleParam = (params.get('role') || '').trim().toLowerCase();
  if (roleParam === 'docente') {
    loginSubtitleEl.textContent = 'Acceso docente seleccionado · Ingresa tu contraseña para abrir el panel preclase.';
    if (loginEmailEl && !loginEmailEl.value) loginEmailEl.value = 'docente@gmail.com';
  } else if (roleParam === 'estudiante') {
    loginSubtitleEl.textContent = 'Acceso estudiante seleccionado · Ingresa con tu correo para abrir tu espacio.';
  }
}

const loginHelpBtn = document.getElementById('loginHelpBtn');
const loginHelpBox = document.getElementById('loginHelpBox');
if (loginHelpBtn && loginHelpBox) {
  loginHelpBtn.addEventListener('click', () => {
    loginHelpBox.hidden = !loginHelpBox.hidden;
  });
}
