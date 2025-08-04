// Simple counter animation
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  let update = () => {
    const target = +counter.dataset.target;
    const current = +counter.textContent;
    const increment = Math.ceil(target / 100);
    if (current < target) {
      counter.textContent = current + increment;
      setTimeout(update, 20);
    } else {
      counter.textContent = target;
    }
  };
  // Optional: run only when visible using an IntersectionObserver
  update();
});