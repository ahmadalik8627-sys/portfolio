document.addEventListener('DOMContentLoaded', function () {
  const copyMail = document.getElementById('copy-mail');
  const status = document.getElementById('copy-status');
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const sections = document.querySelectorAll('.section');
  const filterButtons = document.querySelectorAll('.filter-button');
  const projectCards = document.querySelectorAll('.project-card, .software-card');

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
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed nav
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }

      if (navbar) {
        navbar.classList.remove('menu-open');
      }

      if (menuToggle) {
        menuToggle.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      }

      document.documentElement.classList.remove('menu-open');
      document.body.classList.remove('menu-open');
    });
  });

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navbar.classList.toggle('menu-open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      document.documentElement.classList.toggle('menu-open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    });
  }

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
