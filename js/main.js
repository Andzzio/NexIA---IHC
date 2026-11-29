const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileLinks = document.querySelectorAll('.mobile-drawer__link');
const desktopLinks = document.querySelectorAll('.desktop-nav__link');

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });
}

desktopLinks.forEach((link) => {
  link.addEventListener('click', () => {
    desktopLinks.forEach((item) => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'location');
  });
});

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
