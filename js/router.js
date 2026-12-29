/* ===== SIMPLE HASH ROUTER ===== */

const Router = {
  routes: {},
  current: null,

  register(path, handler) {
    this.routes[path] = handler;
  },

  navigate(path, replace = false) {
    if (replace) {
      location.replace('#' + path);
    } else {
      location.hash = path;
    }
  },

  resolve() {
    let hash = location.hash.slice(1) || '';
    // Default route logic handled by app
    if (!hash) {
      hash = isLoggedIn() ? 'dashboard' : 'welcome';
    }

    // Auth guard for protected routes
    const publicRoutes = [
    'welcome',
    'auth',
    'admin-login',
    'admin-dashboard'
  ];
    const isPublic = publicRoutes.includes(hash);
    if (!isPublic && !isLoggedIn()) {
      this.navigate('auth', true);
      return;
    }
    if ((hash === 'welcome' || hash === 'auth') && isLoggedIn()) {
      this.navigate('dashboard', true);
      return;
    }

    const handler = this.routes[hash] || this.routes['404'];
    if (handler) {
      this.current = hash;
      handler();
    } else {
      // Try experiment pattern
      const expMatch = hash.match(/^experiment-(\d+)$/);
      if (expMatch && this.routes['experiment']) {
        this.current = hash;
        this.routes['experiment'](parseInt(expMatch[1], 10));
      } else if (this.routes['404']) {
        this.routes['404']();
      }
    }

    // Update floating AI button visibility
    const fab = $('#floating-ai-btn');
    if (fab) {
      if (isLoggedIn() && hash !== 'assistant') {
        fab.classList.remove('hidden');
      } else {
        fab.classList.add('hidden');
      }
    }
  },

  init() {
    window.addEventListener('hashchange', () => this.resolve());
    this.resolve();
  }
};
