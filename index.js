document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const opened = mainNav.classList.toggle('nav--open');
      navToggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
    });
  }

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mainNav) mainNav.classList.remove('nav--open');
      }
    });
  });

  // Contact form validation (simple)
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (form && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const email = form.email.value.trim();
      const name = form.name.value.trim();
      const message = form.message.value.trim();

      if (!email || !name || !message) {
        feedback.textContent = 'Please fill all fields.';
        feedback.style.color = '#ffb6c1';
        return;
      }

      if (!email.includes('@') || email.length < 5) {
        feedback.textContent = 'Please enter a valid email.';
        feedback.style.color = '#ffb6c1';
        return;
      }

      feedback.style.color = '#b794f4';
      feedback.textContent = 'Sending...';

      setTimeout(() => {
        feedback.textContent = 'Message sent! I will contact you soon. 💜';
        form.reset();
      }, 900);
    });
  }

  // Simple intersection observer to reveal sections on scroll
  const sections = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.12 });
    sections.forEach(section => observer.observe(section));
  } else {
    // Fallback: show immediately
    sections.forEach(s => s.classList.add('in-view'));
  }
});
