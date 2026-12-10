const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Gentle reveal as each scrapbook page enters view.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Floating paper petals — kept subtle so the photos and words stay in focus.
const petalLayer = document.querySelector('.petal-layer');
if (petalLayer && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const makePetal = () => {
    if (document.hidden) return;
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = Math.random() > .5 ? '✿' : '·';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.fontSize = `${10 + Math.random() * 10}px`;
    petal.style.animationDuration = `${9 + Math.random() * 8}s`;
    petalLayer.appendChild(petal);
    setTimeout(() => petal.remove(), 18000);
  };
  setInterval(makePetal, 1900);
}

// Optional personal music: add music.mp3 beside index.html.
const musicButton = document.getElementById('musicToggle');
let birthdayAudio;
if (musicButton) {
  birthdayAudio = new Audio('music.mp3');
  birthdayAudio.loop = true;
  musicButton.addEventListener('click', async () => {
    try {
      if (birthdayAudio.paused) {
        await birthdayAudio.play();
        musicButton.innerHTML = '♫ <span>Playing</span>';
      } else {
        birthdayAudio.pause();
        musicButton.innerHTML = '♫ <span>Music</span>';
      }
    } catch {
      musicButton.innerHTML = '♫ <span>Add music.mp3</span>';
      setTimeout(() => musicButton.innerHTML = '♫ <span>Music</span>', 2200);
    }
  });
}

// Birthday wish interaction.
const wishButton = document.getElementById('makeWish');
const wishResult = document.getElementById('wishResult');
if (wishButton && wishResult) {
  wishButton.addEventListener('click', () => {
    wishResult.classList.add('show');
    wishButton.textContent = 'A wish has been sent ♡';
    for (let i = 0; i < 18; i++) {
      const bit = document.createElement('span');
      bit.className = 'petal';
      bit.textContent = i % 2 ? '♡' : '✿';
      bit.style.position = 'fixed';
      bit.style.left = `${10 + Math.random() * 80}%`;
      bit.style.top = `${35 + Math.random() * 45}%`;
      bit.style.fontSize = `${14 + Math.random() * 18}px`;
      bit.style.animationDuration = `${3 + Math.random() * 2}s`;
      document.body.appendChild(bit);
      setTimeout(() => bit.remove(), 5500);
    }
  });
}
