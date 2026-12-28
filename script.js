(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const navLinks = [...document.querySelectorAll('.nav-link')];

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
  });

  navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  const sections = [...document.querySelectorAll('main section[id]')];
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Lightbox galeri foto
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = item.querySelector('img').alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

  // Tombol kontak: menyalin nama atau membagikan tautan portfolio.
  const feedback = document.getElementById('contact-feedback');
  document.getElementById('copy-name').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('Muhammad Adam Satria');
      feedback.textContent = 'Nama berhasil disalin.';
    } catch {
      feedback.textContent = 'Silakan salin nama: Muhammad Adam Satria';
    }
  });
  document.getElementById('share-site').addEventListener('click', async () => {
    const shareData = { title: 'Muhammad Adam Satria — Personal Portfolio', text: 'Lihat personal portfolio Muhammad Adam Satria.', url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        feedback.textContent = 'Terima kasih sudah membagikan portfolio ini.';
      } else {
        await navigator.clipboard.writeText(window.location.href);
        feedback.textContent = 'Tautan portfolio berhasil disalin.';
      }
    } catch (error) {
      if (error.name !== 'AbortError') feedback.textContent = 'Tautan: ' + window.location.href;
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
