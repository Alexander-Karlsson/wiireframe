const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) {
      headerLogo.classList.add('visible');
      header.classList.add('scrolled');
      document.body.classList.add('scrolled-past-hero');
    } else {
      headerLogo.classList.remove('visible');
      header.classList.remove('scrolled');
      document.body.classList.remove('scrolled-past-hero');
    }
  });
}, { threshold: 0.1 });

observer.observe(hero);