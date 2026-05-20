export function initNavigation() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const pages = document.querySelectorAll('.page');

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navBtns.forEach(b => b.classList.remove('active'));
      pages.forEach(p => p.classList.remove('active'));
      
      btn.classList.add('active');
      const pageId = `page-${btn.dataset.page}`;
      document.getElementById(pageId).classList.add('active');
    });
  });

  document.getElementById('btn-back-to-templates').addEventListener('click', () => {
    document.getElementById('page-editor').classList.remove('active');
    document.getElementById('page-templates').classList.add('active');
  });
}
