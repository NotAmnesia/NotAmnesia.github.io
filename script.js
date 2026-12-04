// Minimal entrance animation
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.project');
  items.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    el.style.transition = `opacity 0.45s ease ${i * 0.06}s, transform 0.45s ease ${i * 0.06}s`;
  });

  requestAnimationFrame(() => {
    items.forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    });
  });
});