/* ===== PHYISISIM APP ENTRY ===== */

function hideLoader() {
  const loader = $('#loading-screen');
  if (loader) {
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
  }
}

function initRoutes() {
  Router.register('welcome', renderWelcome);
  Router.register('auth', renderAuth);
  Router.register('dashboard', renderDashboard);
  Router.register('admin-login', renderAdminLogin);
Router.register('admin-dashboard', renderAdminDashboard);
  Router.register('lab', renderLab);
  Router.register('assistant', renderAssistant);
  Router.register('progress', renderProgress);
  Router.register('resources', renderResources);
  Router.register('experiment', renderExperiment);
  Router.register('404', render404);

  // Explicit experiment routes for clarity
  for (let i = 1; i <= 7; i++) {
    Router.register(`experiment-${i}`, () => renderExperiment(i));
  }
}

function initFloatingAI() {
  const fab = $('#floating-ai-btn');
  if (fab) {
    fab.addEventListener('click', () => Router.navigate('assistant'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initRoutes();
  initFloatingAI();

  // Simulate loading
  setTimeout(() => {
    hideLoader();
    Router.init();
  }, 2000);
});
