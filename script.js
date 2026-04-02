document.addEventListener('DOMContentLoaded', function () {
  const copyMail = document.getElementById('copy-mail');
  const status = document.getElementById('copy-status');
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-links');
  const brandLink = document.querySelector('.brand');
  const sections = document.querySelectorAll('.section');
  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card, .software-card');
  const mobileBreakpoint = window.matchMedia('(max-width: 760px)');

  function setMenuState(isOpen) {
    if (!navbar || !menuToggle || !navMenu) {
      return;
    }

    navbar.classList.toggle('menu-open', isOpen);
    menuToggle.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navMenu.setAttribute('aria-hidden', String(!isOpen && mobileBreakpoint.matches));
    document.documentElement.classList.toggle('menu-open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  }

  function scrollToSection(targetId) {
    const targetSection = document.querySelector(targetId);

    if (!targetSection) {
      return;
    }

    const navHeight = navbar ? navbar.offsetHeight : 0;
    const offsetTop = targetSection.offsetTop - navHeight - 18;

    window.scrollTo({
      top: Math.max(offsetTop, 0),
      behavior: 'smooth'
    });
  }

  if (copyMail) {
    copyMail.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText('aliahmadkhichi08@gmail.com');
        status.textContent = 'Email copied to clipboard.';
        setTimeout(() => (status.textContent = ''), 2500);
      } catch (error) {
        status.textContent = 'Unable to copy email. Please copy it manually.';
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToSection(this.getAttribute('href'));
      setMenuState(false);
    });
  });

  if (brandLink) {
    brandLink.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToSection(this.getAttribute('href'));
      setMenuState(false);
    });
  }

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', function () {
      setMenuState(!navbar.classList.contains('menu-open'));
    });
  }

  document.addEventListener('click', function (event) {
    if (!navbar || !navbar.classList.contains('menu-open') || !mobileBreakpoint.matches) {
      return;
    }

    if (!navbar.contains(event.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && navbar && navbar.classList.contains('menu-open')) {
      setMenuState(false);
      menuToggle?.focus();
    }
  });

  function handleViewportChange(event) {
    if (!event.matches) {
      setMenuState(false);
      navMenu?.removeAttribute('aria-hidden');
    } else if (navMenu) {
      navMenu.setAttribute('aria-hidden', String(!navbar?.classList.contains('menu-open')));
    }
  }

  if (typeof mobileBreakpoint.addEventListener === 'function') {
    mobileBreakpoint.addEventListener('change', handleViewportChange);
  } else if (typeof mobileBreakpoint.addListener === 'function') {
    mobileBreakpoint.addListener(handleViewportChange);
  }

  handleViewportChange(mobileBreakpoint);

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', function () {
      const filter = this.dataset.filter;

      filterButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');

      projectCards.forEach(card => {
        const category = card.dataset.category;
        const shouldShow = filter === 'all' || filter === category;
        card.classList.toggle('is-hidden', !shouldShow);
      });
    });
  });
});
