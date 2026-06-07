/* ═══════════════════════════════════════════════════════════ */
/*  WEDDING INVITATION — JavaScript                            */
/* ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Image Skeletons ─── */
  const skeletonImages = document.querySelectorAll('.skeleton-img');
  skeletonImages.forEach(img => {
    if (img.complete) {
      img.parentElement.classList.add('loaded');
    } else {
      img.addEventListener('load', () => {
        img.parentElement.classList.add('loaded');
      });
      img.addEventListener('error', () => {
        img.parentElement.classList.add('loaded');
      });
    }
  });

  /* ─── Elements ─── */
  const frontPage = document.getElementById('front-page');
  const ringBtn = document.getElementById('ring-btn');
  const invitation = document.getElementById('invitation');
  const bgMusic = document.getElementById('bg-music');
  const musicToggle = document.getElementById('music-toggle');

  /* ─── Front Page → Open Invitation ─── */
  ringBtn.addEventListener('click', openInvitation);
  ringBtn.addEventListener('touchend', (e) => {
    e.preventDefault();
    openInvitation();
  });

  function openInvitation() {
    // Prevent double trigger
    if (frontPage.classList.contains('fade-out')) return;

    // Step 1: Add glow burst on the ring
    const ringImg = ringBtn.querySelector('.ring-image');
    ringImg.style.filter = 'drop-shadow(0 0 40px rgba(201,169,110,0.8))';

    // Step 2: Trigger the zoom-in and fade-out animation on the wrapper
    ringBtn.classList.add('zooming-out');

    // Step 3: After the animation completes (~900ms), fade out the entire front page
    setTimeout(() => {
      frontPage.classList.add('fade-out');

      // Step 4: After fade-out (~800ms), reveal the invitation
      setTimeout(() => {
        frontPage.classList.add('removed');
        invitation.classList.remove('hidden');

        // Scroll to top of invitation
        window.scrollTo({ top: 0, behavior: 'instant' });

        // Initialize AOS after content is visible
        AOS.init({
          duration: 800,
          easing: 'ease-out-cubic',
          once: true,
          offset: 50,
          disable: false
        });

        // Start countdown
        startCountdown();

        // Start background music
        if (bgMusic && bgMusic.paused) {
          bgMusic.play().then(() => {
            if (musicToggle) {
              const icon = musicToggle.querySelector('.music-icon');
              if (icon) icon.textContent = '♪';
              musicToggle.style.background = 'var(--mint)';
            }
          }).catch(e => console.log("Audio play blocked", e));
        }

        // Add magical particles
        createParticles();

      }, 800);
    }, 1000);
  }

  /* ─── Magical Particles ─── */
  function createParticles() {
    const container = document.createElement('div');
    container.className = 'particles-overlay';
    invitation.appendChild(container);

    for (let i = 0; i < 25; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.animationDuration = (Math.random() * 5 + 6) + 's';
      particle.style.animationDelay = (Math.random() * 5) + 's';
      const size = Math.random() * 3 + 1;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      container.appendChild(particle);
    }
  }


  /* ─── Countdown Timer ─── */
  function startCountdown() {
    // Wedding date: June 27, 2026 at 8:00 AM PHT (UTC+8)
    const weddingDate = new Date('2026-06-27T08:00:00+08:00');

    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minutesEl = document.getElementById('cd-minutes');
    const secondsEl = document.getElementById('cd-seconds');

    function updateCountdown() {
      const now = new Date();
      const diff = weddingDate - now;

      if (diff <= 0) {
        daysEl.textContent = '🎉';
        hoursEl.textContent = '🎉';
        minutesEl.textContent = '🎉';
        secondsEl.textContent = '🎉';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      // Animate number change
      animateNumber(daysEl, days);
      animateNumber(hoursEl, hours);
      animateNumber(minutesEl, minutes);
      animateNumber(secondsEl, seconds);
    }

    function animateNumber(el, value) {
      const str = String(value).padStart(2, '0');
      if (el.textContent !== str) {
        el.style.transform = 'translateY(-4px)';
        el.style.opacity = '0.5';
        setTimeout(() => {
          el.textContent = str;
          el.style.transform = 'translateY(0)';
          el.style.opacity = '1';
        }, 150);
      }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }


  /* ─── Music Toggle ─── */
  if (musicToggle && bgMusic) {
    musicToggle.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play();
        const icon = musicToggle.querySelector('.music-icon');
        if (icon) icon.textContent = '♪';
        musicToggle.style.background = 'var(--mint)';
      } else {
        bgMusic.pause();
        const icon = musicToggle.querySelector('.music-icon');
        if (icon) icon.textContent = '♫';
        musicToggle.style.background = 'rgba(255, 255, 255, 0.85)';
      }
    });
  }


  /* ─── Parallax-like subtle scroll effects ─── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  function handleScroll() {
    const scrollY = window.scrollY;

    // Parallax on couple photo
    const coupleWrapper = document.querySelector('.couple-photo-wrapper');
    if (coupleWrapper) {
      const rect = coupleWrapper.getBoundingClientRect();
      const viewH = window.innerHeight;
      if (rect.top < viewH && rect.bottom > 0) {
        const progress = (viewH - rect.top) / (viewH + rect.height);
        const offset = (progress - 0.5) * 20;
        const photo = coupleWrapper.querySelector('.couple-photo');
        if (photo) {
          photo.style.objectPosition = `center ${20 + offset}%`;
        }
      }
    }
  }

});
