document.addEventListener('DOMContentLoaded', function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in-up').forEach((el) => observer.observe(el));

  const testsSlider = document.getElementById('testsSlider');
  const testsNext = document.getElementById('testsNext');
  const testsPrev = document.getElementById('testsPrev');

  if (testsSlider && testsNext && testsPrev) {
    testsNext.onclick = () => testsSlider.scrollBy({ left: 340, behavior: 'smooth' });
    testsPrev.onclick = () => testsSlider.scrollBy({ left: -340, behavior: 'smooth' });
  }

  const riskSlider = document.getElementById('riskSlider');
  const riskNext = document.getElementById('riskNext');
  const riskPrev = document.getElementById('riskPrev');

  if (riskSlider && riskNext && riskPrev) {
    riskNext.onclick = () => riskSlider.scrollBy({ left: 340, behavior: 'smooth' });
    riskPrev.onclick = () => riskSlider.scrollBy({ left: -340, behavior: 'smooth' });
  }

  const counters = document.querySelectorAll('.stat-box h3');
  const speed = 200; 

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        const target = +entry.target.textContent.replace(/\D/g, '');
        let count = 0;
        const update = () => {
          const inc = target / speed;
          if (count < target) {
            count += inc;
            entry.target.textContent = Math.ceil(count) + '+';
            requestAnimationFrame(update);
          } else {
            entry.target.textContent = target + '+';
          }
        };
        update();
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => countObserver.observe(el));

});
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backToTop.classList.add('show');
  else backToTop.classList.remove('show');
});
backToTop.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
