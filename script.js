document.addEventListener('DOMContentLoaded', () => {
  const swiper = new Swiper('.swiper-container', {
    effect: 'fade',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 1,
    loop: false,
    fadeEffect: { crossFade: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    on: {
      slideChangeTransitionStart() {
        const video = document.getElementById('video-slide');
        if (video) {
          if (swiper.activeIndex === 4) {
            video.play().catch(() => {});
          } else {
            video.pause();
            video.currentTime = 0;
          }
        }
        triggerHeartAnimation();
      }
    }
  });

  const yesBtn = document.getElementById('yes-btn');
  const noBtn = document.getElementById('no-btn');
  const responseMessage = document.getElementById('response-message');

  yesBtn.addEventListener('click', () => {
    responseMessage.textContent = 'Thank you for making me the happiest person!';
    responseMessage.classList.add('show');
  });

  noBtn.addEventListener('click', () => {
    responseMessage.textContent = 'I appreciate your honesty, thank you for listening.';
    responseMessage.classList.add('show');
  });

  const musicToggle = document.getElementById('music-toggle');
  const backgroundMusic = document.getElementById('background-music');

  musicToggle.addEventListener('click', () => {
    if (backgroundMusic.paused) {
      backgroundMusic.play();
      musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    } else {
      backgroundMusic.pause();
      musicToggle.innerHTML = '<i class="fas fa-music-slash"></i>';
    }
  });

  // Heartbeat animation on slide content heart icon
  function triggerHeartAnimation() {
    const hearts = document.querySelectorAll('.heart-animation i');
    hearts.forEach(heart => {
      heart.style.animation = 'none';
      void heart.offsetHeight; // Trigger reflow
      heart.style.animation = null;
    });
  }

  // Trigger animation initially for first slide heart
  triggerHeartAnimation();
});
