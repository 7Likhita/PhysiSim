/* ===== VIEW RENDERERS ===== */
function renderAppShell(contentHtml, activeNav) {
  const user = getCurrentUser();
  const initials = user
    ? user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  return `
    <div class="app-layout">
      <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">${ICONS.menu}</button>
      <div class="sidebar-overlay" id="sidebar-overlay"></div>
      <aside class="sidebar" id="sidebar">
        <div class="sidebar-header">
          <div class="sidebar-logo">P</div>
          <span class="sidebar-brand">PhysiSim</span>
        </div>
        <nav class="sidebar-nav">
          <button class="nav-item ${activeNav === 'dashboard' ? 'active' : ''}" data-route="dashboard">
            ${ICONS.dashboard} Dashboard
          </button>
          <button class="nav-item ${activeNav === 'lab' ? 'active' : ''}" data-route="lab">
            ${ICONS.lab} Virtual Lab
          </button>
          <button class="nav-item ${activeNav === 'progress' ? 'active' : ''}" data-route="progress">
            ${ICONS.progress} My Progress
          </button>
          <button class="nav-item ${activeNav === 'assistant' ? 'active' : ''}" data-route="assistant">
            ${ICONS.ai} AI Assistant
          </button>
          <button class="nav-item ${activeNav === 'resources' ? 'active' : ''}" data-route="resources">
            ${ICONS.resources} Learning Resources
          </button>
        </nav>
        <div class="sidebar-footer">
          <div class="user-chip">
            <div class="user-avatar">${initials}</div>
            <div class="user-info">
              <div class="user-name">${user ? user.name : 'Guest'}</div>
              <div class="user-class">${user ? user.class : ''}</div>
            </div>
          </div>
          <button class="nav-item mt-1" id="logout-btn" style="margin-top:10px">
            ${ICONS.logout} Logout
          </button>
        </div>
      </aside>
      <main class="main-content">
        ${contentHtml}
      </main>
    </div>
  `;
}

function bindShellEvents() {
  const sidebar = $('#sidebar');
  const overlay = $('#sidebar-overlay');
  const menuBtn = $('#mobile-menu-btn');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar?.classList.toggle('open');
      overlay?.classList.toggle('open');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar?.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  $$('.nav-item[data-route]').forEach(btn => {
    btn.addEventListener('click', () => {
      Router.navigate(btn.dataset.route);
      sidebar?.classList.remove('open');
      overlay?.classList.remove('open');
    });
  });

  const logoutBtn = $('#logout-btn');

  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      logoutUser();
      showToast('Logged out successfully', 'info');
      Router.navigate('welcome');
    });
  }
}

/* ---------- WELCOME ---------- */

function renderWelcome() {
  const app = $('#app');

  app.innerHTML = `
    <div class="welcome-page">
      <div class="float-symbol" style="top:12%;left:8%;animation-delay:0s">⚡</div>
      <div class="float-symbol" style="top:20%;right:10%;animation-delay:2s">🔬</div>
      <div class="float-symbol" style="bottom:18%;left:15%;animation-delay:4s">Ω</div>
      <div class="float-symbol" style="bottom:25%;right:12%;animation-delay:1s">λ</div>
      <div class="float-symbol" style="top:45%;left:5%;animation-delay:3s">📐</div>
      <div class="float-symbol" style="top:55%;right:6%;animation-delay:5s">🔺</div>

      <div class="welcome-content">
        <h1 class="welcome-logo">PhysiSim</h1>
        <p class="welcome-tagline">Discover Physics. Experiment. Understand.</p>

        <div class="ai-bot-container">
          <div class="ai-bot-avatar">${ICONS.bot}</div>
          <div class="ai-message" id="welcome-message"></div>
        </div>

        <div class="welcome-actions">
          <button class="btn btn-primary" id="btn-get-started">Let's Get Started</button>
          <button class="btn btn-secondary" id="btn-explore">Explore PhysiSim</button>
        </div>
      </div>
    </div>
  `;

  const msg = `Hey, Young Scientist! 👋
Welcome to PhysiSim!

Are you ready to learn Physics through a Virtual Lab?

Forget boring memorization. Let's explore, experiment and discover how Physics works in real life!`;

  typeWriter($('#welcome-message'), msg, 22);

  $('#btn-get-started').addEventListener('click', () => Router.navigate('auth'));

  $('#btn-explore').addEventListener('click', () => {
    if (isLoggedIn()) Router.navigate('lab');
    else Router.navigate('auth');
  });
}

/* ---------- AUTH ---------- */

function renderAuth() {
  const app = $('#app');

  app.innerHTML = `
    <div class="auth-page">
      <div class="glass-card auth-card">
        <div class="auth-header">
          <div class="auth-logo">PhysiSim</div>
          <h2 class="auth-title">Welcome, Young Scientist</h2>
          <p class="auth-subtitle">Sign in to access your Virtual Physics Lab</p>
        </div>

        <div class="auth-tabs">
          <button class="auth-tab active" data-tab="login">Login</button>
          <button class="auth-tab" data-tab="register">Register</button>
        </div>

        <form class="auth-form active" id="login-form">
          <div class="form-group">
            <label class="form-label">Email address</label>
            <input type="email" class="form-input" id="login-email" placeholder="you@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" class="form-input" id="login-password" placeholder="••••••••" required>
          </div>
          <div class="form-row">
            <label class="form-check">
              <input type="checkbox" id="remember-me"> Remember me
            </label>
            <a class="link" id="forgot-password">Forgot password?</a>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Login</button>
          <p class="text-muted mt-2" style="font-size:0.8rem;text-align:center">
            Demo: student@physisim.com / demo123
          </p>
        </form>

        <form class="auth-form" id="register-form">
          <div class="form-group">
            <label class="form-label">Full name</label>
            <input type="text" class="form-input" id="reg-name" placeholder="Your full name" required>
          </div>
          <div class="form-group">
            <label class="form-label">Email address</label>
            <input type="email" class="form-input" id="reg-email" placeholder="you@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" class="form-input" id="reg-password" placeholder="Min. 8 characters" required minlength="8">
          </div>
          <div class="form-group">
            <label class="form-label">Confirm password</label>
            <input type="password" class="form-input" id="reg-confirm" placeholder="Re-enter password" required>
          </div>
          <div class="form-group">
            <label class="form-label">Class</label>
            <input type="text" class="form-input" value="Class 10" disabled>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Create Account</button>
        </form>
        <button type="button" class="btn btn-block" id="open-admin-login" style="margin-top:15px">
          Admin Login
        </button>
      </div>
    </div>
  `;
  
  $('#open-admin-login').addEventListener('click', () => {
    Router.navigate('admin-login');
  });
  $$('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.auth-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      $$('.auth-form').forEach(f => f.classList.remove('active'));
      $(`#${tab.dataset.tab}-form`).classList.add('active');
    });
  });

  $('#forgot-password').addEventListener('click', async (e) => {
    e.preventDefault();

    const email = prompt('Enter your registered email address:');

    if (!email) return;

    const newPassword = prompt('Enter your new password (minimum 8 characters):');

    if (!newPassword) return;

    if (newPassword.length < 8) {
        showToast('Password must contain at least 8 characters.', 'error');
        return;
    }

    const confirmPassword = prompt('Confirm your new password:');

    if (!confirmPassword) return;

    if (newPassword !== confirmPassword) {
        showToast('Passwords do not match.', 'error');
        return;
    }

    const result = await resetPassword({ email, newPassword });

    if (result.success) {
        showToast(result.message, 'success');
    } else {
        showToast(result.message, 'error');
    }
});

  
$('#login-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = $('#login-email').value;
    const password = $('#login-password').value;
    const remember = $('#remember-me').checked;

    const result = await loginUser({ email, password, remember });

    if (result.success) {
        showToast(`Welcome back, ${result.user.name}!`, 'success');
        Router.navigate('dashboard');
    } else {
        showToast(result.message, 'error');
    }
});


$('#register-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = $('#reg-name').value;
    const email = $('#reg-email').value;
    const password = $('#reg-password').value;
    const confirm = $('#reg-confirm').value;

    if (password !== confirm) {
        showToast('Passwords do not match.', 'error');
        return;
    }

    const result = await registerUser({ name, email, password });

    if (result.success) {
        showToast(`Account created! Welcome, ${result.user.name}!`, 'success');
        Router.navigate('dashboard');
    } else {
        showToast(result.message, 'error');
    }
});
}

/* ---------- DASHBOARD ---------- */

function renderDashboard() {
  const user = getCurrentUser();
  const progress = getProgress();
  const overall = getOverallProgress(progress);
  const completedCount = progress.completed.length;
  const remaining = 7 - completedCount;
  const lastExp = EXPERIMENTS.find(e => e.id === progress.lastExperiment);
  const achievements = getAchievements(progress);

  const content = `
    <div class="page-header">
      <h1 class="page-title">Welcome to Your Physics Lab, Young Scientist!</h1>
      <p class="page-subtitle">Hello, ${user.name} — ready to explore physics today?</p>
    </div>

    <div class="stats-grid">
      <div class="glass-card stat-card">
        <div class="stat-icon blue">${ICONS.flask}</div>
        <div class="stat-value">7</div>
        <div class="stat-label">Total Experiments</div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon green">${ICONS.check}</div>
        <div class="stat-value">${completedCount}</div>
        <div class="stat-label">Experiments Completed</div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon yellow">${ICONS.clock}</div>
        <div class="stat-value">${remaining}</div>
        <div class="stat-label">Experiments Remaining</div>
      </div>
      <div class="glass-card stat-card">
        <div class="stat-icon purple">${ICONS.trophy}</div>
        <div class="stat-value">${overall}%</div>
        <div class="stat-label">Overall Learning Progress</div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="glass-card section-card">
        <h3 class="section-title">${ICONS.lab} Continue Learning</h3>
        ${lastExp ? `
          <div class="continue-card" data-route="${lastExp.route}">
            <div class="continue-icon">${lastExp.icon}</div>
            <div class="continue-info">
              <h4>${lastExp.number} – ${lastExp.title}</h4>
              <p>${progress.progress[lastExp.id] || 0}% complete · Click to resume</p>
            </div>
          </div>
        ` : '<p class="text-muted">No recent experiments. Start exploring the Virtual Lab!</p>'}
      </div>

      <div class="glass-card section-card">
        <h3 class="section-title">${ICONS.progress} Learning Progress</h3>
        <div class="progress-ring-wrap">
          <div class="progress-ring">
            <svg width="120" height="120">
              <circle class="bg" cx="60" cy="60" r="52"></circle>
              <circle class="fg" id="dash-ring" cx="60" cy="60" r="52"
                stroke-dasharray="${2 * Math.PI * 52}"
                stroke-dashoffset="${2 * Math.PI * 52}"></circle>
            </svg>
            <div class="progress-ring-value">
              <span>${overall}%</span>
              <small>Complete</small>
            </div>
          </div>
          <div class="progress-details">
            <div class="progress-detail-row">
              <span>Completed</span>
              <span>${completedCount} / 7</span>
            </div>
            <div class="progress-detail-row">
              <span>Time spent</span>
              <span>${formatTime(progress.totalTimeMinutes)}</span>
            </div>
            <div class="progress-detail-row">
              <span>Accuracy</span>
              <span>${progress.accuracy}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="glass-card section-card">
        <h3 class="section-title">${ICONS.trophy} Achievements</h3>
        <div class="achievements-grid">
          ${achievements.map(a => `
            <div class="badge-item ${a.unlocked ? 'earned' : 'locked'}">
              <div class="badge-icon">${a.icon}</div>
              <div class="badge-name">${a.name}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="glass-card section-card">
        <h3 class="section-title">Quick Navigation</h3>
        <div class="quick-nav-grid">
          <div class="glass-card quick-nav-item" data-route="lab">
            ${ICONS.lab}
            <span>Explore Experiments</span>
          </div>
          <div class="glass-card quick-nav-item" data-route="progress">
            ${ICONS.progress}
            <span>My Progress</span>
          </div>
          <div class="glass-card quick-nav-item" data-route="assistant">
            ${ICONS.ai}
            <span>AI Physics Assistant</span>
          </div>
          <div class="glass-card quick-nav-item" data-route="resources">
            ${ICONS.resources}
            <span>Learning Resources</span>
          </div>
        </div>
      </div>
    </div>
  `;

  $('#app').innerHTML = renderAppShell(content, 'dashboard');
  bindShellEvents();

  requestAnimationFrame(() => {
    const circle = $('#dash-ring');

    if (circle) {
      const r = 52;
      const circ = 2 * Math.PI * r;
      circle.style.strokeDashoffset = circ - (overall / 100) * circ;
    }
  });

  $$('[data-route]').forEach(el => {
    if (el.classList.contains('nav-item')) return;

    el.addEventListener('click', () => Router.navigate(el.dataset.route));
  });
}

/* ---------- VIRTUAL LAB ---------- */

function renderLab() {
  const progress = getProgress();

  const cards = EXPERIMENTS.map(exp => {
    const pct = progress.progress[exp.id] || 0;
    const done = progress.completed.includes(exp.id);

    return `
      <div class="glass-card exp-card ${done ? 'completed' : ''}" data-route="${exp.route}">
        <div class="exp-number">EXPERIMENT ${exp.number}</div>
        <div class="exp-icon">${exp.icon}</div>
        <h3 class="exp-title">${exp.title}</h3>
        <p class="exp-subtitle">${exp.subtitle}</p>
        <div class="exp-footer">
          <span class="exp-status ${done ? 'done' : 'pending'}">${done ? 'Completed' : 'Not started'}</span>
          <button class="btn btn-primary btn-sm">Open Experiment</button>
        </div>
      </div>
    `;
  }).join('');

  const content = `
    <div class="page-header">
      <h1 class="page-title">Explore Your Virtual Physics Lab</h1>
      <p class="page-subtitle">Choose an experiment and experience Physics beyond textbooks.</p>
    </div>
    <div class="exp-grid">${cards}</div>
  `;

  $('#app').innerHTML = renderAppShell(content, 'lab');
  bindShellEvents();

  $$('.exp-card').forEach(card => {
    card.addEventListener('click', () => Router.navigate(card.dataset.route));
  });
}



/* ---------- EXPERIMENT ---------- */

function renderExperiment(id) {
  const exp = EXPERIMENTS.find(e => e.id === id);

  if (!exp) {
    Router.navigate('lab');
    return;
  }

  const isOhmsLaw = Number(id) === 1;
  const isSeries = Number(id) === 2;
  const isParallel = Number(id) === 3;
  const isFocalLength = Number(id) === 4;
  const isRefractionSlab = Number(id) === 5;
  const isRefractionPrism = Number(id) === 6;
  const isConvexLens = Number(id) === 7;

  const content = `
    <div class="page-header" style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <button class="btn btn-ghost btn-sm" id="back-to-lab">
        ${ICONS.back} Back to Experiments
      </button>
    </div>

    <div class="glass-card" style="padding:24px;margin-bottom:24px">
      <h2>Knowledge Assessment</h2>
      <p>Test your understanding before and after performing the experiment.</p>
      <div id="quizContainer"></div>
    </div>

    <div class="glass-card" style="padding:24px">
      <div class="exp-icon" style="margin:0 0 12px">${exp.icon}</div>
      <div class="exp-number">EXPERIMENT ${exp.number}</div>
      <h1 class="page-title" style="margin:0;font-size:1.4rem">${exp.title}</h1>

      ${
        isOhmsLaw
          ? `
            <p>Perform the experiment using the virtual circuit.</p>

            <div class="guided-lab" id="ohms-guidance">
              <div class="guided-lab-header">
                <div>
                  <span class="guided-kicker">GUIDED PROCEDURE</span>
                  <h3 id="guided-step-title">Step 1: Build the circuit</h3>
                </div>
                <span class="guided-progress" id="guided-progress">Step 1 of 6</span>
              </div>

              <p id="guided-step-text">
                Connect the rheostat, ammeter, resistor, key, and battery in series.
                Connect the voltmeter in parallel across the resistor.
              </p>

              <ol class="guided-steps">
                <li class="active" data-guided-step="1"><span>1</span>Build the circuit</li>
                <li data-guided-step="2"><span>2</span>Record a reading</li>
                <li data-guided-step="3"><span>3</span>Take at least 4 readings</li>
                <li data-guided-step="4"><span>4</span>Submit observations</li>
                <li data-guided-step="5"><span>5</span>Calculate resistance</li>
                <li data-guided-step="6"><span>6</span>Compare results</li>
              </ol>

              <div class="guided-warning hidden" id="guided-warning" role="alert"></div>

              <div class="guided-hint" id="guided-hint" aria-live="polite">
                <strong>Hint:</strong>
                <span id="guided-hint-text">
                  Check zero errors and connections before starting.
                  Use the ammeter in series and voltmeter in parallel.
                </span>
              </div>

              <button type="button" class="btn btn-ghost btn-sm" id="show-next-hint">
                Show another hint
              </button>
            </div>

            <div id="simulation-section" style="padding:15px;margin-top:15px">
              <iframe
        src="/simulations/Exp1_OhmsLaw/ohms.html"
        width="100%"
        height="750"
        style="border:none;border-radius:10px"
        title="Ohms Law Simulation">
      </iframe>
        </div>
          `
          
          : isSeries
            ? `
              <h3 style="margin-top:20px">Resistors in Series Simulation</h3>

              <div class="guided-lab" style="margin-top:15px;padding:20px">
                <h3>Guided Procedure</h3>
                <ol>
                  <li>Connect the two resistors one after another in series.</li>
                  <li>Connect the ammeter in series with the resistor combination.</li>
                  <li>Connect the voltmeter in parallel across both resistors.</li>
                  <li>Connect the battery, rheostat and plug key.</li>
                  <li>Insert the plug in the key and observe the meter readings.</li>
                  <li>Change the rheostat position and repeat the readings three times.</li>
                </ol>

                <p><strong>Why?</strong> In a series combination, the same current flows through both resistors.</p>

                <div id="series-warning" class="guided-warning hidden" role="alert"></div>

                <button type="button" class="btn btn-ghost btn-sm" id="series-help">
                  Need a hint?
                </button>
                <p id="series-hint"></p>
              </div>

              <div style="margin-top:20px">
                <h3>Resistors in Series Simulation</h3>
                 <iframe
        src="/simulations/Exp2_ResistorsInSeries/series.html"
        width="100%"
        height="750"
        style="border:none;border-radius:10px"
        title="Resistors in Series Simulation">
      </iframe>

          </div>
            `

                      : isParallel
              ? `
                <div style="padding:18px;margin-top:20px;background:var(--surface);border-radius:12px">
                  <h3>Resistors in Parallel Simulation</h3>

                  <iframe
                    src="/simulations/Experiment3_ResistorsInParallel/parallel.html"
                    width="100%"
                    height="750"
                    style="border:none;border-radius:10px"
                    title="Resistors in Parallel Simulation">
                  </iframe>
                </div>
              `

       
            
            : isFocalLength
  ? `
    <div class="guided-lab" id="experiment-4-guidance"
         style="margin-top:20px;padding:20px">

      <div class="guided-lab-header">
        <div>
          <span class="guided-kicker">GUIDED PROCEDURE</span>
          <h3 style="margin-top:8px">Finding the Focal Length</h3>
        </div>
        <span class="guided-progress" id="experiment-4-progress">
          Step 1 of 8
        </span>
      </div>

      <p style="margin:12px 0 18px">
        Follow the steps to arrange the optical apparatus, obtain a sharp
        image and determine the focal length.
      </p>

      <div id="experiment-4-steps"
           style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">

        <div class="experiment-4-step active" data-step="1"
             style="padding:14px;border:1px solid var(--accent);border-radius:10px">
          <strong>1. Select mode</strong>
          <p>Choose either the concave mirror or convex lens experiment.</p>
        </div>

        <div class="experiment-4-step" data-step="2"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>2. Place object</strong>
          <p>Drag the object onto the optical bench to begin the setup.</p>
        </div>

        <div class="experiment-4-step" data-step="3"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>3. Place optical element</strong>
          <p>Position the selected mirror or lens on the optical bench.</p>
        </div>

        <div class="experiment-4-step" data-step="4"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>4. Position screen</strong>
          <p>Place the screen where the image can be received.</p>
        </div>

        <div class="experiment-4-step" data-step="5"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>5. Align setup</strong>
          <p>Make sure the object, optical element and screen are aligned.</p>
        </div>

        <div class="experiment-4-step" data-step="6"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>6. Adjust screen</strong>
          <p>Move the screen until a clear and sharp image is formed.</p>
        </div>

        <div class="experiment-4-step" data-step="7"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>7. Note readings</strong>
          <p>Observe the displayed distances and calculated focal length.</p>
        </div>

        <div class="experiment-4-step" data-step="8"
             style="padding:14px;border:1px solid var(--border);border-radius:10px">
          <strong>8. Record readings</strong>
          <p>Save the observation and repeat with different positions.</p>
        </div>

      </div>

      <div id="experiment-4-live-hint"
           aria-live="polite"
           style="margin-top:18px;padding:14px;border-radius:10px;
                  background:var(--surface)">
        <strong>Hint:</strong>
        <span id="experiment-4-hint-text">
          Start by selecting the concave mirror or convex lens mode.
        </span>
      </div>

    </div>

    <div
      id="experiment-4-frame-container"
      style="margin-top:20px;width:100%;"
    >
        <iframe
        src="/simulations/experiment-4/index.html"
        title="Focal Length of Concave Mirror and Convex Lens Virtual Lab"
        style="
          display:block;
          width:100%;
          height:750px;
          border:0;
          border-radius:12px;
          background:#f7f4ec;
        "
        loading="lazy"
      ></iframe>
    </div>

    
<!-- EXPERIMENT 4 - LIVE SIMULATION OBSERVATIONS -->
<div id="experiment-4-observation-area"
     class="glass-card"
     style="width:100%;box-sizing:border-box;padding:24px;margin-top:24px">

  <h2>Experiment 4 – Observation Table</h2>

  <p>
    The readings recorded in the simulation will appear here automatically.
  </p>

  <!-- Existing connection elements retained -->
  <span id="experiment-4-parent-focal" style="display:none">—</span>
  <span id="experiment-4-parent-image" style="display:none">—</span>
  <span id="experiment-4-parent-sharpness" style="display:none">—</span>

  <button type="button"
          id="experiment-4-parent-record"
          style="display:none">
    Record Reading
  </button>

  <button type="button"
          id="experiment-4-parent-clear"
          style="display:none">
    Clear Readings
  </button>

  <div style="overflow-x:auto;margin-top:18px">

    <table style="width:100%;border-collapse:collapse">
      <thead>
        <tr>
          <th style="padding:12px;text-align:center">Reading</th>
          <th style="padding:12px;text-align:center">Object Distance (cm)</th>
          <th style="padding:12px;text-align:center">Image Distance (cm)</th>
          <th style="padding:12px;text-align:center">Focal Length (cm)</th>
        </tr>
      </thead>

      <tbody id="experiment-4-parent-observation-body">
        <tr>
          <td colspan="4" style="padding:14px;text-align:center">
            No readings recorded yet.
          </td>
        </tr>
      </tbody>
    </table>

  </div>

  <div style="margin-top:20px;padding:15px;background:var(--surface);border-radius:10px">

    <strong>Mean Focal Length:</strong>
    <span id="experiment-4-parent-mean">—</span>

    <p id="experiment-4-parent-message" style="margin-top:10px"></p>

  </div>

</div>


<!-- EXPERIMENT 4 - ACCURACY -->
<div id="experiment-4-accuracy-stage"
     class="glass-card"
     style="display:none;width:100%;box-sizing:border-box;padding:24px;margin-top:24px">

  <h2>Calculate Accuracy</h2>
  <p>Enter the standard/actual focal length of the mirror or lens for comparison.</p>

  <label style="display:block;margin-top:15px">
    Theoretical Focal Length (cm)
    <input type="number"
      id="experiment-4-theoretical-focal"
      class="form-input"
      min="0.1"
      step="any"
      placeholder="Enter theoretical focal length (e.g., 15 or 20)">
  </label>

  <p style="margin-top:15px">
    Experimental Mean Focal Length:
    <strong id="experiment-4-experimental-focal">-- cm</strong>
  </p>

  <button type="button"
    id="experiment-4-calculate-accuracy"
    class="btn btn-primary"
    style="margin-top:15px">
    Calculate Accuracy
  </button>

  <div id="experiment-4-accuracy-result" style="margin-top:20px"></div>
  <div id="experiment-4-final-result" style="margin-top:20px"></div>
</div>
<!-- EXPERIMENT 4 POST-TEST -->
<div id="experiment-4-post-test-section"
     class="glass-card"
     style="display:none;width:100%;box-sizing:border-box;padding:24px;margin:24px 0 0">

  <h2>Experiment 4 – Post-Test Assessment</h2>

  <p>
    You have completed all three observations and calculated the mean
    focal length. Now test what you have learned.
  </p>

  <button
    type="button"
    class="btn btn-primary"
    id="experiment-4-start-post-test"
    style="margin-top:15px">
    Start Post-Test
  </button>

  <div id="experiment-4-postTestContainer" style="margin-top:20px"></div>

</div>
  `
  : isRefractionSlab
    ? `
      <div class="experiment-card" style="margin-top:20px;">

        <div class="experiment-header">
          <div>
            <h2>Refraction Through a Glass Slab</h2>
            <p>Experiment 5 · Physics Virtual Laboratory</p>
          </div>
        </div>

        
        <!-- EXPERIMENT 5 PROCEDURE -->
        <section id="experiment-5-guidance" style="margin-top:24px;">

          <h3>Experimental Procedure</h3>
          <p>
            Follow these four steps to study refraction through a rectangular
            glass slab using the virtual simulation.
          </p>

          <div id="experiment-5-procedure-grid"
               style="
                 display:grid;
                 grid-template-columns:repeat(4,minmax(0,1fr));
                 gap:14px;
                 margin-top:18px;
               ">

            <div class="experiment-5-step active" data-step="1">
              <strong>Step 1</strong>
              <p>Adjust the angle of incidence using the slider and observe the incident ray.</p>
            </div>

            <div class="experiment-5-step" data-step="2">
              <strong>Step 2</strong>
              <p>Change the slab thickness and observe its effect on lateral displacement.</p>
            </div>

            <div class="experiment-5-step" data-step="3">
              <strong>Step 3</strong>
              <p>Select three different angles of incidence and record each observation.</p>
            </div>

            <div class="experiment-5-step" data-step="4">
              <strong>Step 4</strong>
              <p>Review the calculated mean angles and mean lateral displacement.</p>
            </div>

          </div>

          <div id="experiment-5-procedure-hint"
               style="
                 margin-top:16px;
                 padding:14px 18px;
                 border-radius:10px;
                 background:var(--surface);
               ">
            <strong id="experiment-5-hint-title">Step 1 Guidance</strong>
            <p id="experiment-5-hint">
              Move the angle of incidence slider and observe how the ray diagram changes.
            </p>
          </div>

          <p id="experiment-5-progress" style="margin-top:12px;">
            Completed steps: 0 / 4
          </p>

        </section>

        <!-- EXPERIMENT 5 SIMULATION -->
        <section id="experiment-5-simulation-section"
                 style="margin-top:28px;">

          <h3>Virtual Simulation</h3>
          <p>
            Adjust the angle of incidence, observe the path of light through
            the glass slab and record your readings.
          </p>

          <iframe
            id="experiment-5-iframe"
            src="/simulations/experiment-5/index.html"
            title="Refraction Through a Glass Slab Virtual Laboratory"
            style="
              display:block;
              width:100%;
              height:900px;
              border:0;
              border-radius:14px;
              margin-top:16px;
              background:#0a0e1a;
            "
            allowfullscreen>
          </iframe>

        </section>
<!-- PARENT OBSERVATION TABLE -->
        <section id="experiment-5-observation-section"
                 style="margin-top:28px;">

          <h3>Observation Table</h3>
          <p>
            Readings recorded in the simulation will appear here.
          </p>

          <div style="overflow-x:auto;margin-top:14px;">
            <table class="observation-table"
                   id="experiment-5-observation-table"
                   style="width:100%;">

              <thead>
                <tr>
                  <th>Reading</th>
                  <th>Angle of Incidence (i)</th>
                  <th>Angle of Refraction (r)</th>
                  <th>Angle of Emergence (e)</th>
                  <th>Lateral Displacement (cm)</th>
                </tr>
              </thead>

              <tbody id="experiment-5-observation-body">
                <tr>
                  <td colspan="5" style="text-align:center;">
                    No observations recorded yet.
                  </td>
                </tr>
              </tbody>

            </table>
          </div>

          <div id="experiment-5-results"
               style="
                 margin-top:20px;
                 padding:18px;
                 border-radius:12px;
                 background:var(--surface);
               ">

            <h3>Calculated Results</h3>

            <div style="
              display:grid;
              grid-template-columns:repeat(auto-fit,minmax(150px,1fr));
              gap:14px;
              margin-top:14px;
            ">

              <div>
                <strong>Mean Incidence Angle</strong>
                <p id="experiment-5-mean-i">—</p>
              </div>

              <div>
                <strong>Mean Refraction Angle</strong>
                <p id="experiment-5-mean-r">—</p>
              </div>

              <div>
                <strong>Mean Emergence Angle</strong>
                <p id="experiment-5-mean-e">—</p>
              </div>

              <div>
                <strong>Mean Lateral Displacement</strong>
                <p id="experiment-5-mean-displacement">—</p>
              </div>

            </div>
<p id="experiment-5-result-message"
               style="margin-top:14px;">
              Complete three observations to calculate the final results.
            </p>

          </div>

          <!-- EXPERIMENT 5 ACCURACY STAGE -->
          <div id="experiment-5-accuracy-stage"
               style="
                 display:none;
                 margin-top:20px;
                 padding:18px;
                 border-radius:12px;
                 background:var(--surface);
               ">

            <h3>Calculate Accuracy (Snell's Law)</h3>
            <p>
              Compare your experimental refractive index (n = sin i / sin r)
              with the standard refractive index of the glass slab.
            </p>

            <label style="display:block;margin-top:14px;">
              Standard / Theoretical Refractive Index (n)
              <input
                type="number"
                id="experiment-5-theoretical-n"
                class="form-input"
                value="1.50"
                min="1.00"
                max="3.00"
                step="0.01"
                placeholder="Enter theoretical refractive index (e.g., 1.50)">
            </label>

            <p style="margin-top:14px;">
              Experimental Mean Refractive Index:
              <strong id="experiment-5-experimental-n">—</strong>
            </p>

            <button
              type="button"
              id="experiment-5-calculate-accuracy"
              class="btn btn-primary"
              style="margin-top:14px;">
              Calculate Accuracy
            </button>

            <div id="experiment-5-accuracy-result" style="margin-top:18px;"></div>
            <div id="experiment-5-final-result" style="margin-top:14px;"></div>

          </div>

        </section>

              <!-- POST-TEST: HIDDEN UNTIL ALL WORK IS COMPLETED -->
        <section id="experiment-5-post-test-section"
                 style="display:none;margin-top:28px;">

          <h3>Post-Experiment Knowledge Assessment</h3>

          <p id="experiment-5-post-test-lock-message">
            Complete the procedure, observations and calculations first.
          </p>

          <button
            type="button"
            id="experiment-5-start-post-test"
            class="btn btn-primary">
            Start Post-Test
          </button>

          <div id="experiment-5-postTestContainer"
               style="margin-top:18px;">
          </div>

        </section>
      </div>
             
    `
        : isRefractionPrism
        
      ? `
        <div class="experiment-card" style="margin-top:20px;">

          <div class="experiment-header">
            <div>
              <h2>Refraction Through a Glass Prism</h2>
              <p>Experiment 6 · Physics Virtual Laboratory</p>
            </div>
          </div>

          <!-- GUIDED PROCEDURE -->
          <section
            id="experiment-6-guided-procedure"
            style="margin-top:20px;padding:22px;border-radius:14px;">

            <h3>Guided Procedure</h3>

            <p>
              Follow these steps to perform the refraction experiment
              using the virtual simulation.
            </p>

            <ol style="line-height:1.9;padding-left:22px;">
              <li>Select the glass prism and place it on the drawing board.</li>
              <li>Place the light source in front of the prism.</li>
              <li>Adjust the angle of incidence using the slider.</li>
              <li>Click Trace Light Ray to observe the path of light.</li>
              <li>Observe the refracted ray, emergent ray and angle of deviation.</li>
              <li>Record the readings in the observation table.</li>
            </ol>

            <p style="margin-top:12px;">
              <strong>Remember:</strong>
              Change the angle of incidence and repeat the experiment
              to obtain different readings.
            </p>

          </section>

          <!-- SIMULATION BOARD -->
          <section
            id="experiment-6-simulation-section"
            style="margin-top:25px;">

            <h3>Virtual Simulation Board</h3>

            <iframe
              id="experiment-6-iframe"
              src="/simulations/Experiment-6/index.html"
              title="Refraction Through a Glass Prism Simulation"
              width="100%"
              height="950"
              style="
                display:block;
                width:100%;
                border:none;
                border-radius:14px;
                margin-top:15px;
                background:white;
              "
              allowfullscreen>
            </iframe>

          </section>

              </div>
     

    
        `: isConvexLens

      ? `
        <div class="experiment-card" style="margin-top:20px;">

          <div class="experiment-header">
            <div>
              <h2>Image Formation by a Convex Lens</h2>
              <p>Experiment 7 · Physics Virtual Laboratory</p>
            </div>
          </div>

          <!-- GUIDED PROCEDURE -->
          <section
            id="experiment-7-guided-procedure"
            style="margin-top:20px;padding:22px;border-radius:14px;">

            <h3>Guided Procedure</h3>

            <p>
              Follow these steps to perform the convex lens experiment
              using the virtual simulation.
            </p>

           <ol style="line-height:1.9;padding-left:22px;">
  <li>Note that the convex lens is fixed at the 50 cm mark.</li>
  <li>Set the candle position using the Candle position slider.</li>
  <li>Move the Screen position slider until the image is sharp.</li>
  <li>Click Record reading.</li>
  <li>Repeat for at least three different candle positions.</li>
  <li>Click Show ray diagram and observe how the image is formed.</li>
  <li>Note the mean focal length and power shown below the table.</li>
</ol>

<p style="margin-top:12px;">
  <strong>Remember:</strong>
  If the candle is at or within the focus (40 cm to 45 cm), no image
  forms on the screen.
</p>
          

          </section>

          <!-- SIMULATION BOARD -->
          <section
            id="experiment-7-simulation-section"
            style="margin-top:25px;">

            <h3>Virtual Simulation Board</h3>

            <iframe
              id="experiment-7-iframe"
              src="/simulations/Experiment-7/index.html"
              title="Image Formation by a Convex Lens Simulation"
              width="100%"
              height="950"
              style="
                display:block;
                width:100%;
                border:none;
                border-radius:14px;
                margin-top:15px;
                background:white;
              "
              allowfullscreen>
            </iframe>

          </section>

        </div>
      `
        : ''
    }
    ${
     isOhmsLaw
        ? `
          <!-- OBSERVATION TABLE -->

          <div class="glass-card" style="padding:24px;margin-top:24px">
            <h2>Ohm's Law - Observation Table</h2>
            <p>Enter the voltage and current readings from the virtual meters.</p>

            <div style="display:flex;gap:15px;flex-wrap:wrap;margin:20px 0">
              <label style="flex:1;min-width:150px">
                Voltage (V)
                <input class="form-input" id="voltage-input"
                  type="number" min="0" step="any"
                  placeholder="Enter voltage reading">
              </label>

              <label style="flex:1;min-width:150px">
                Current (A)
                <input class="form-input" id="current-input"
                  type="number" min="0" step="any"
                  placeholder="Enter current reading">
              </label>
            </div>

            <button class="btn btn-primary" id="add-reading">
              + Add Reading
            </button>

            <div style="overflow-x:auto;margin-top:24px">
              <table style="width:100%;border-collapse:collapse">
                <thead>
                  <tr>
                    <th style="padding:10px">Reading</th>
                    <th style="padding:10px">Voltage (V)</th>
                    <th style="padding:10px">Current (A)</th>
                  </tr>
                </thead>
                <tbody id="observation-body">
                  <tr>
                    <td colspan="3" style="padding:15px;text-align:center">
                      No readings recorded yet.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button class="btn btn-primary" id="submit-observations"
              style="margin-top:20px" disabled>
              Submit Observations
            </button>

            <div id="observation-status" style="margin-top:15px"></div>

            <button class="btn btn-primary" id="calculate-resistance"
              style="margin-top:15px;display:none">
              Calculate Resistance
            </button>

            <div id="resistance-result" style="margin-top:24px"></div>
          </div>

          <!-- GRAPH -->

          <div id="graph-section" style="margin-top:24px;display:none">
            <div class="glass-card" style="padding:20px">
              <h2>Voltage vs Current Graph</h2>
              <p>The graph is generated automatically from your observations.</p>

              <div style="display:flex;justify-content:flex-end;gap:18px;flex-wrap:wrap;padding:12px;background:var(--surface);border-radius:10px;margin:15px 0">
                <span>🔵 X-axis: Current (A)</span>
                <span>🟣 Y-axis: Voltage (V)</span>
              </div>

              <div style="position:relative;height:350px;width:100%">
                <canvas id="vi-graph"></canvas>
              </div>

              <div id="graph-status" style="margin-top:10px"></div>
            </div>
          </div>

          <!-- ACCURACY -->

          <div id="accuracy-stage" class="glass-card"
  style="display:none;width:100%;box-sizing:border-box;padding:24px;margin:24px 0 0">

            <h2>Calculate Accuracy</h2>
            <p>Enter the theoretical resistance value for comparison.</p>

            <label style="display:block;margin-top:15px">
              Theoretical Resistance (Ω)
              <input type="number"
                id="theoretical-resistance"
                class="form-input"
                min="0.01"
                step="any"
                placeholder="Enter theoretical resistance">
            </label>

            <p style="margin-top:15px">
              Experimental Resistance:
              <strong id="experimental-resistance">-- Ω</strong>
            </p>

            <button type="button" id="calculate-accuracy"
              class="btn btn-primary" style="margin-top:15px">
              Calculate Accuracy
            </button>

            <div id="accuracy-result" style="margin-top:20px"></div>
          </div>

          <!-- FINAL RESULT -->

          <div id="experiment-result" style="margin-top:24px"></div>

          <!-- POST-TEST -->

          <div id="post-test-section" class="glass-card"
  style="display:none;width:100%;box-sizing:border-box;padding:24px;margin:24px 0 0">

            <h2>Post-Test Assessment</h2>
            <p>
              You have completed the experiment.
              Now test what you have learned by answering the post-test questions.
            </p>

            <button type="button" id="start-post-test"
              class="btn btn-primary" style="margin-top:15px">
              Start Post-Test
            </button>

            <div id="postTestContainer" style="margin-top:20px"></div>
          </div>
        `
        : ''
    }

    ${isSeries ? SeriesObservation.render() : ''}
    ${isParallel ? renderParallelObservation() : ''}
    ${isRefractionPrism || isConvexLens ? OpticsAccuracy.render(id) : ''}
  `;

  $('#app').innerHTML = renderAppShell(content, 'lab');
  bindShellEvents();

  if (isRefractionPrism || isConvexLens) OpticsAccuracy.init(id);


// ==========================================
  // EXPERIMENT 5 - PARENT SIMULATION INTEGRATION
  // ==========================================

  if (Number(id) === 5) {

    if (window.__experiment5MessageHandler) {
      window.removeEventListener(
        'message',
        window.__experiment5MessageHandler
      );
    }

    window.__experiment5MessageHandler = function (event) {

      if (event.origin !== window.location.origin) return;

      const data = event.data;

      if (!data || data.type !== 'EXPERIMENT_5_UPDATE') return;

      const readings = Array.isArray(data.readings)
        ? data.readings
        : [];

      const completedSteps = Array.isArray(data.completedSteps)
        ? data.completedSteps
        : [];

      // UPDATE PARENT OBSERVATION TABLE
      const observationBody = document.getElementById(
        'experiment-5-observation-body'
      );

      if (observationBody) {

        if (readings.length === 0) {

          observationBody.innerHTML = `
            <tr>
              <td colspan="5" style="text-align:center;">
                No observations recorded yet.
              </td>
            </tr>
          `;

        } else {

          observationBody.innerHTML = readings.map((reading, index) => `
            <tr>
              <td>${index + 1}</td>
              <td>${Number(reading.incidence).toFixed(2)}°</td>
              <td>${Number(reading.refraction).toFixed(2)}°</td>
              <td>${Number(reading.emergence).toFixed(2)}°</td>
              <td>${Number(reading.displacement).toFixed(2)}</td>
            </tr>
          `).join('');

        }
      }

      // UPDATE MEAN RESULTS
      if (data.mean) {

        const meanFields = {
          'experiment-5-mean-i': data.mean.incidence,
          'experiment-5-mean-r': data.mean.refraction,
          'experiment-5-mean-e': data.mean.emergence,
          'experiment-5-mean-displacement': data.mean.displacement
        };

        Object.entries(meanFields).forEach(([elementId, value]) => {

          const element = document.getElementById(elementId);

          if (element && Number.isFinite(Number(value))) {
            const suffix = elementId.includes('displacement') ? ' cm' : '°';
            element.textContent = Number(value).toFixed(2) + suffix;
          }

        });
      }

      // UPDATE PARENT PROCEDURE CARDS
      const procedureCards = document.querySelectorAll(
        '#experiment-5-procedure-grid .experiment-5-step'
      );

      procedureCards.forEach((card) => {

        const stepNumber = Number(card.dataset.step);
        const completed = completedSteps.includes(stepNumber);
        const activeStep = Math.min(completedSteps.length + 1, 4);

        card.classList.toggle('completed', completed);
        card.classList.toggle(
          'active',
          !completed && stepNumber === activeStep
        );

        card.style.border = completed
          ? '1px solid #22c55e'
          : stepNumber === activeStep
            ? '1px solid #00d4ff'
            : '1px solid var(--border-color, rgba(255,255,255,0.12))';

        card.style.boxShadow = completed
          ? '0 0 10px rgba(34,197,94,0.18)'
          : stepNumber === activeStep
            ? '0 0 12px rgba(0,212,255,0.2)'
            : 'none';

      });

      // UPDATE PROCEDURE PROGRESS
      const progress = document.getElementById(
        'experiment-5-progress'
      );

      if (progress) {
        progress.textContent =
          `Completed steps: ${completedSteps.length} / 4`;
      }

      // UPDATE PROCEDURE HINT
      const hints = {
        1: 'Move the angle of incidence slider and observe how the ray diagram changes.',
        2: 'Change the slab thickness and observe its effect on lateral displacement.',
        3: 'Select three different angles of incidence and record each observation.',
        4: 'Review the calculated mean angles and mean lateral displacement.'
      };

      const nextStep = Math.min(completedSteps.length + 1, 4);

      const hintTitle = document.getElementById(
        'experiment-5-hint-title'
      );

      const hintText = document.getElementById(
        'experiment-5-hint'
      );

      if (hintTitle && hintText && completedSteps.length < 4) {
        hintTitle.textContent = `Step ${nextStep} Guidance`;
        hintText.textContent = hints[nextStep];
      }

      // UNLOCK ACCURACY STAGE ONLY AFTER ALL STEPS AND THREE READINGS
      const allStepsCompleted =
        completedSteps.length === 4 &&
        Array.from({ length: 4 }, (_, index) => index + 1)
          .every(step => completedSteps.includes(step));

      const canUnlock =
        allStepsCompleted &&
        readings.length === 3 &&
        data.procedureCompleted === true &&
        data.calculationCompleted === true &&
        data.mean &&
        Number.isFinite(Number(data.mean.incidence)) &&
        Number.isFinite(Number(data.mean.refraction)) &&
        Number.isFinite(Number(data.mean.emergence)) &&
        Number.isFinite(Number(data.mean.displacement));

      const postTestSection = document.getElementById(
        'experiment-5-post-test-section'
      );

      const postTestButton = document.getElementById(
        'experiment-5-start-post-test'
      );

      const lockMessage = document.getElementById(
        'experiment-5-post-test-lock-message'
      );

      const resultMessage = document.getElementById(
        'experiment-5-result-message'
      );

      const accuracyStage = document.getElementById(
        'experiment-5-accuracy-stage'
      );

      const expRefractiveText = document.getElementById(
        'experiment-5-experimental-n'
      );

      // Calculate experimental refractive index n = sin(i) / sin(r) across valid readings
      let experimentalRefractiveIndex = null;
      if (readings.length > 0) {
        const validRatios = readings
          .map(r => {
            const iRad = (Number(r.incidence) * Math.PI) / 180;
            const rRad = (Number(r.refraction) * Math.PI) / 180;
            return Math.sin(rRad) > 0 ? Math.sin(iRad) / Math.sin(rRad) : null;
          })
          .filter(val => val !== null && Number.isFinite(val));

        if (validRatios.length > 0) {
          experimentalRefractiveIndex =
            validRatios.reduce((sum, val) => sum + val, 0) / validRatios.length;
        }
      }

      window.__experiment5MeanRefractiveIndex = experimentalRefractiveIndex;

      if (expRefractiveText) {
        expRefractiveText.textContent =
          experimentalRefractiveIndex !== null
            ? experimentalRefractiveIndex.toFixed(3)
            : '—';
      }

      // Reveal Accuracy stage once all steps and 3 readings are completed; keep Post-Test locked until accuracy is calculated
      if (accuracyStage) {
        accuracyStage.style.display = canUnlock ? 'block' : 'none';
      }

      if (!canUnlock && postTestSection) {
        postTestSection.style.display = 'none';
      }

      if (postTestButton) {
        postTestButton.disabled = !canUnlock;
      }

      if (lockMessage && canUnlock) {
        lockMessage.textContent =
          'Your procedure, observations and accuracy calculations are complete. You can now attempt the post-test.';
      }

      if (resultMessage && readings.length >= 3) {
        resultMessage.textContent = canUnlock
          ? 'Observations complete! Calculate your refractive index accuracy below to unlock the post-test.'
          : 'Complete the remaining procedure steps and calculations.';
      }

    }; // End of Experiment 5 message handler

    window.addEventListener(
      'message',
      window.__experiment5MessageHandler
    );

    // EXPERIMENT 5 - ACCURACY CALCULATION BUTTON
    const exp5CalcAccuracyBtn = document.getElementById(
      'experiment-5-calculate-accuracy'
    );

    if (exp5CalcAccuracyBtn) {
      exp5CalcAccuracyBtn.addEventListener('click', () => {
        const theoInput = document.getElementById('experiment-5-theoretical-n');
        const accuracyResultDiv = document.getElementById('experiment-5-accuracy-result');
        const finalResultDiv = document.getElementById('experiment-5-final-result');
        const postTestSection = document.getElementById('experiment-5-post-test-section');
        const postTestButton = document.getElementById('experiment-5-start-post-test');

        const theoreticalN = Number(theoInput?.value);
        const experimentalN = window.__experiment5MeanRefractiveIndex;

        if (!theoInput?.value.trim() || !Number.isFinite(theoreticalN) || theoreticalN <= 0) {
          showToast('Enter a valid theoretical refractive index (e.g., 1.50).', 'error');
          return;
        }

        if (experimentalN === null || !Number.isFinite(experimentalN)) {
          showToast('Complete 3 observations in the simulation first.', 'error');
          return;
        }

        const difference = Math.abs(experimentalN - theoreticalN);
        const percentageError = (difference / theoreticalN) * 100;
        const accuracy = Math.max(0, 100 - percentageError);

        if (accuracyResultDiv) {
          accuracyResultDiv.innerHTML = `
            <div style="padding:20px;background:rgba(255,255,255,0.04);border-radius:12px;border:1px solid rgba(255,255,255,0.12);">
              <h3>Accuracy Report</h3>
              <p>Theoretical Refractive Index (n): <strong>${theoreticalN.toFixed(3)}</strong></p>
              <p>Experimental Mean Refractive Index (sin i / sin r): <strong>${experimentalN.toFixed(3)}</strong></p>
              <p>Difference: <strong>${difference.toFixed(3)}</strong></p>
              <p>Percentage Error: <strong>${percentageError.toFixed(2)}%</strong></p>
              <h2 style="margin-top:15px;">Accuracy: ${accuracy.toFixed(2)}%</h2>
            </div>
          `;
        }

        if (finalResultDiv) {
          finalResultDiv.innerHTML = `
            <div style="padding:20px;background:rgba(255,255,255,0.04);border-radius:12px;border:1px solid rgba(255,255,255,0.12);">
              <h3>Final Result</h3>
              <p>
                ${accuracy >= 95
                  ? 'Snell’s Law is verified: the experimental refractive index closely matches the standard glass slab value.'
                  : 'Snell’s Law is verified with a slight experimental deviation from the standard refractive index.'}
              </p>
              <p style="margin-top:12px;">
                <strong>Mean Refractive Index (n) = ${experimentalN.toFixed(3)}</strong>
              </p>
            </div>
          `;
        }

        if (postTestSection) {
          postTestSection.style.display = 'block';
          if (postTestButton) postTestButton.disabled = false;
          postTestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        showToast('Accuracy calculated successfully!', 'success');
      });
    }

    // EXPERIMENT 5 - POST-TEST BUTTON
    const experiment5PostTestButton = document.getElementById(
      'experiment-5-start-post-test'
    );

    const experiment5PostTestContainer = document.getElementById(
      'experiment-5-postTestContainer'
    );

    if (experiment5PostTestButton && experiment5PostTestContainer) {

      experiment5PostTestButton.addEventListener('click', () => {

        if (experiment5PostTestButton.disabled) return;

        QuizSystem.container = experiment5PostTestContainer;
        QuizSystem.experimentId = Number(id);

        QuizSystem.start('postTest');

      });

    }

  }

/* EXPERIMENT 4 - RECEIVE SIMULATION UPDATES */

if (isFocalLength) {
  const experiment4Frame =
    $('#experiment-4-frame-container iframe');

  // Prevent duplicate message listeners when reopening Experiment 4.
  if (window.__experiment4MessageHandler) {
    window.removeEventListener(
      'message',
      window.__experiment4MessageHandler
    );
  }

    window.__experiment4MessageHandler = function(event) {
    if (
      !experiment4Frame ||
      event.source !== experiment4Frame.contentWindow ||
      event.origin !== window.location.origin
    ) {
      return;
    }

    const data = event.data;

    /* UPDATE GUIDED PROCEDURE */

    if (data?.type === 'EXPERIMENT_4_PROCEDURE') {
      const step = Number(data.step);

      if (step < 1 || step > 8) return;

      $('#experiment-4-progress').textContent =
        `Step ${step} of 8`;

      $('#experiment-4-hint-text').textContent =
        data.hint || '';

      $$('.experiment-4-step').forEach(box => {
        const boxStep = Number(box.dataset.step);

        box.style.borderColor =
          boxStep < step
            ? '#22c55e'
            : boxStep === step
              ? 'var(--accent)'
              : 'var(--border)';

        box.style.background =
          boxStep < step
            ? 'rgba(34, 197, 94, 0.08)'
            : boxStep === step
              ? 'rgba(0, 212, 255, 0.08)'
              : 'transparent';

        box.classList.toggle('complete', boxStep < step);
        box.classList.toggle('active', boxStep === step);
      });

      return;
    }

        /* UPDATE MEASUREMENTS AND OBSERVATIONS */

    if (data?.type !== 'EXPERIMENT_4_UPDATE') return;

    const focalElement = $('#experiment-4-parent-focal');
    const imageElement = $('#experiment-4-parent-image');
    const sharpnessElement = $('#experiment-4-parent-sharpness');
    const meanElement = $('#experiment-4-parent-mean');
    const messageElement = $('#experiment-4-parent-message');

    if (focalElement) {
      focalElement.textContent = data.focalLength ?? '—';
    }

    if (imageElement) {
      imageElement.textContent = data.imageDistance ?? '—';
    }

    if (sharpnessElement) {
      sharpnessElement.textContent = data.sharpness ?? '—';
    }

    if (meanElement) {
      meanElement.textContent =
        data.meanFocalLength !== null &&
        data.meanFocalLength !== undefined
          ? `${Number(data.meanFocalLength).toFixed(2)} cm`
          : '—';
    }

    if (messageElement) {
      messageElement.textContent = data.message || '';
    }

    const tableBody =
      $('#experiment-4-parent-observation-body');

    if (!tableBody) return;

    const readings = Array.isArray(data.readings)
      ? data.readings
      : [];

    if (readings.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="4" style="padding:14px;text-align:center">
            No readings recorded yet.
          </td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = readings.map((reading, index) => {
      const objectDistance = Number(reading.objectDistance);
      const imageDistance = Number(reading.imageDistance);
      const focalLength = Number(reading.focalLength);

      return `
        <tr>
          <td style="padding:12px;text-align:center">
            ${index + 1}
          </td>

          <td style="padding:12px;text-align:center">
            ${Number.isFinite(objectDistance)
              ? objectDistance.toFixed(2) + ' cm'
              : '—'}
          </td>

          <td style="padding:12px;text-align:center">
            ${Number.isFinite(imageDistance)
              ? imageDistance.toFixed(2) + ' cm'
              : '—'}
          </td>

          <td style="padding:12px;text-align:center">
            ${Number.isFinite(focalLength)
              ? focalLength.toFixed(2) + ' cm'
              : '—'}
          </td>
        </tr>
      `;
    }).join('');
  };

    window.addEventListener(
    'message',
    window.__experiment4MessageHandler
  );

    // Parent Record Reading button
  const parentRecordButton =
    $('#experiment-4-parent-record');

  parentRecordButton.addEventListener('click', () => {
    console.log("Parent Record button clicked");

    if (!experiment4Frame) {
      console.error("Experiment 4 iframe not found.");
      return;
    }

    experiment4Frame.contentWindow.postMessage(
      { type: 'EXPERIMENT_4_RECORD' },
      window.location.origin
    );

    console.log("Record command sent to simulation.");
  });

  // Parent Clear Readings button
  const parentClearButton =
    $('#experiment-4-parent-clear');

  parentClearButton.addEventListener('click', () => {
    console.log("Parent Clear Readings button clicked");

    if (!experiment4Frame) {
      console.error("Experiment 4 iframe not found.");
      return;
    }

    experiment4Frame.contentWindow.postMessage(
      { type: 'EXPERIMENT_4_CLEAR' },
      window.location.origin
    );
  });
}

QuizSystem.render('quizContainer', id);

if (isSeries) {
  const hints = [
    'Join R1 and R2 end to end so there is only one path for current.',
    'Connect the ammeter in series and the voltmeter in parallel.',
    'Check that R(series) is close to R1 + R2.'
  ];
  let hintNumber = 0;
  $('#series-help').addEventListener('click', () => {
    $('#series-hint').textContent = hints[hintNumber++ % hints.length];
  });
}
TroubleshootingGuide.render(id);


// ==========================================
// EXPERIMENT 4 - ACCURACY & POST-TEST UNLOCKING
// ==========================================

if (isFocalLength) {
    const accuracyStage = document.getElementById('experiment-4-accuracy-stage');
    const expFocalText = document.getElementById('experiment-4-experimental-focal');
    const theoFocalInput = document.getElementById('experiment-4-theoretical-focal');
    const calcAccuracyBtn = document.getElementById('experiment-4-calculate-accuracy');
    const accuracyResultDiv = document.getElementById('experiment-4-accuracy-result');
    const finalResultDiv = document.getElementById('experiment-4-final-result');

    const postTestSection = document.getElementById('experiment-4-post-test-section');
    const postTestButton = document.getElementById('experiment-4-start-post-test');
    const postTestContainer = document.getElementById('experiment-4-postTestContainer');
    const experiment4Frame = document.querySelector('#experiment-4-frame-container iframe');

    let latestMeanFocalLength = null;

    if (accuracyStage) accuracyStage.style.display = 'none';
    if (postTestSection) postTestSection.style.display = 'none';

    if (window.__physiSimExperiment4MessageHandler) {
        window.removeEventListener('message', window.__physiSimExperiment4MessageHandler);
    }

    window.__physiSimExperiment4MessageHandler = function (event) {
        if (
            !experiment4Frame ||
            event.source !== experiment4Frame.contentWindow ||
            event.origin !== window.location.origin
        ) {
            return;
        }

        const data = event.data;
        if (data?.type !== 'EXPERIMENT_4_UPDATE') return;

        const hasThreeReadings = Array.isArray(data.readings) && data.readings.length >= 3;
        const meanVal = Number(data.meanFocalLength);
        const hasMean =
            data.meanFocalLength !== null &&
            data.meanFocalLength !== undefined &&
            String(data.meanFocalLength).trim() !== '' &&
            Number.isFinite(meanVal);

        if (hasThreeReadings && hasMean) {
            latestMeanFocalLength = meanVal;
            if (expFocalText) expFocalText.textContent = `${meanVal.toFixed(2)} cm`;
            if (accuracyStage) accuracyStage.style.display = 'block';
        } else {
            latestMeanFocalLength = null;
            if (accuracyStage) accuracyStage.style.display = 'none';
            if (postTestSection) postTestSection.style.display = 'none';
        }
    };

    window.addEventListener('message', window.__physiSimExperiment4MessageHandler);

    if (calcAccuracyBtn) {
        calcAccuracyBtn.addEventListener('click', function () {
            const theoretical = Number(theoFocalInput.value);

            if (!theoFocalInput.value.trim() || !Number.isFinite(theoretical) || theoretical <= 0) {
                showToast('Enter a valid theoretical focal length.', 'error');
                return;
            }

            if (latestMeanFocalLength === null) {
                showToast('Complete 3 readings in the simulation first.', 'error');
                return;
            }

            const difference = Math.abs(latestMeanFocalLength - theoretical);
            const percentageError = (difference / theoretical) * 100;
            const accuracy = Math.max(0, 100 - percentageError);


            if (accuracyResultDiv) {
                accuracyResultDiv.innerHTML = `
                    <div style="padding:20px;background:var(--surface);border-radius:12px">
                        <h3>Accuracy Report</h3>
                        <p>Theoretical Focal Length: <strong>${theoretical.toFixed(2)} cm</strong></p>
                        <p>Experimental Mean Focal Length: <strong>${latestMeanFocalLength.toFixed(2)} cm</strong></p>
                        <p>Difference: <strong>${difference.toFixed(2)} cm</strong></p>
                        <p>Percentage Error: <strong>${percentageError.toFixed(2)}%</strong></p>
                        <h2 style="margin-top:15px">Accuracy: ${accuracy.toFixed(2)}%</h2>
                    </div>
                `;
            }

            if (finalResultDiv) {
                finalResultDiv.innerHTML = `
                    <div style="padding:20px;background:var(--surface);border-radius:12px">
                        <h3>Final Result</h3>
                        <p>
                            ${accuracy >= 95
                                ? 'There is close agreement between the standard focal length and the experimental mean focal length.'
                                : 'There is a slight deviation between the standard focal length and the experimental mean focal length.'}
                        </p>
                        <p style="margin-top:12px">
                            <strong>Mean Focal Length (f) = ${latestMeanFocalLength.toFixed(2)} cm</strong>
                        </p>
                    </div>
                `;
            }

            

            if (postTestSection) {
                postTestSection.style.display = 'block';
                postTestSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            showToast('Accuracy calculated successfully!', 'success');
        });
    }

    if (postTestButton && postTestContainer && postTestSection) {
        postTestButton.addEventListener('click', function () {
            QuizSystem.container = postTestContainer;
            QuizSystem.experimentId = Number(id);
            QuizSystem.start('postTest');
        });
    }
}

$('#back-to-lab').addEventListener('click', () => Router.navigate('lab'));

  if (isSeries) {
    SeriesObservation.init();
    return;
  }

  if (isParallel) {
    initParallelObservation();
    return;
  }

  if (!isOhmsLaw) return;

  // ELEMENTS

  const voltageInput = $('#voltage-input');
  const currentInput = $('#current-input');
  const addButton = $('#add-reading');
  const submitButton = $('#submit-observations');
  const calculateButton = $('#calculate-resistance');
  const tableBody = $('#observation-body');

  const postTestSection = $('#post-test-section');
  const postTestButton = $('#start-post-test');
  const postTestContainer = $('#postTestContainer');

  let calculatedAverageResistance = null;
  let readings = [];
  let attemptId = null;
  let submitted = false;
  let calculated = false;
  let guidanceStep = 1;
  let hintIndex = 0;
  let hintTimer = null;
  let resistanceChart = null;

  // GUIDANCE

  const guidanceSteps = [
    {
      title: 'Step 1: Build the circuit',
      text: 'Connect the rheostat, ammeter, resistor, key, and battery in series. Connect the voltmeter in parallel across the resistor.',
      hints: [
        'Check zero errors and tighten all connections.',
        'The ammeter is connected in series and the voltmeter in parallel.',
        'Check that the key is closed before taking readings.'
      ]
    },
    {
      title: 'Step 2: Record a reading',
      text: 'Close the key and adjust the rheostat to obtain a current reading. Record the ammeter and voltmeter readings.',
      hints: [
        'Ammeter measures current in amperes.',
        'Voltmeter measures potential difference in volts.',
        'Adjust the rheostat to change the current.'
      ]
    },
    {
      title: 'Step 3: Take at least 4 readings',
      text: 'Adjust the rheostat and record four different current values with their corresponding voltages.',
      hints: [
        'Take at least four different readings.',
        'Change the rheostat setting gradually.',
        'Record voltage and current for the same setting.'
      ]
    },
    {
      title: 'Step 4: Submit observations',
      text: 'Check the observation table and submit at least four valid readings.',
      hints: [
        'Check that every row has voltage and current.',
        'Do not submit fewer than four readings.',
        'After submission, the readings become fixed.'
      ]
    },
    {
      title: 'Step 5: Calculate resistance',
      text: 'Select Calculate Resistance. Resistance is calculated using R = V / I.',
      hints: [
        'Resistance is voltage divided by current.',
        'The average is calculated from all readings.',
        'Check your readings if the resistance varies widely.'
      ]
    },
    {
      title: 'Step 6: Compare results',
      text: 'View the graph and calculate the accuracy using the theoretical resistance.',
      hints: [
        'Current belongs on the x-axis.',
        'Voltage belongs on the y-axis.',
        'A straight-line graph supports Ohm’s Law.'
      ]
    }
  ];

  function setGuidanceWarning(message) {
    const warning = $('#guided-warning');
    if (!warning) return;
    warning.textContent = message;
    warning.classList.remove('hidden');
  }

  function clearGuidanceWarning() {
    const warning = $('#guided-warning');
    if (warning) warning.classList.add('hidden');
  }

  function updateGuidance(step) {
    guidanceStep = step;
    hintIndex = 0;

    const guidance = guidanceSteps[step - 1];

    $('#guided-step-title').textContent = guidance.title;
    $('#guided-progress').textContent = `Step ${step} of 6`;
    $('#guided-step-text').textContent = guidance.text;
    $('#guided-hint-text').textContent = guidance.hints[0];

    $$('.guided-steps li').forEach(item => {
      const itemStep = Number(item.dataset.guidedStep);
      item.classList.toggle('active', itemStep === step);
      item.classList.toggle('complete', itemStep < step);
    });
  }

  function resetHintTimer() {
    if (hintTimer) clearTimeout(hintTimer);

    hintTimer = setTimeout(() => {
      const guidance = guidanceSteps[guidanceStep - 1];
      hintIndex = (hintIndex + 1) % guidance.hints.length;
      if (!$('#guided-hint-text')) return;
      $('#guided-hint-text').textContent = guidance.hints[hintIndex];
      $('#guided-hint').classList.add('active');
    }, 30000);
  }

  function updateObservationTable() {
    if (readings.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="3" style="padding:15px;text-align:center">
            No readings recorded yet.
          </td>
        </tr>`;
      return;
    }

    tableBody.innerHTML = readings.map((reading, index) => `
      <tr>
        <td style="padding:10px;text-align:center">${index + 1}</td>
        <td style="padding:10px;text-align:center">${reading.voltage}</td>
        <td style="padding:10px;text-align:center">${reading.current}</td>
      </tr>
    `).join('');
  }

  $('#show-next-hint').addEventListener('click', () => {
    const guidance = guidanceSteps[guidanceStep - 1];
    hintIndex = (hintIndex + 1) % guidance.hints.length;
    $('#guided-hint-text').textContent = guidance.hints[hintIndex];
    $('#guided-hint').classList.add('active');
    resetHintTimer();
  });

  [voltageInput, currentInput].forEach(input => {
    input.addEventListener('input', () => {
      clearGuidanceWarning();

      if (readings.length === 0 && guidanceStep === 1) {
        updateGuidance(2);
      }

      resetHintTimer();
    });
  });

  resetHintTimer();

  // ADD READING

  addButton.addEventListener('click', () => {
    if (submitted) return;

    const voltage = Number(voltageInput.value);
    const current = Number(currentInput.value);

    if (voltageInput.value.trim() === '' || currentInput.value.trim() === '') {
      setGuidanceWarning('Enter both voltage and current readings.');
      showToast('Enter both meter readings.', 'error');
      resetHintTimer();
      return;
    }

    if (!Number.isFinite(voltage) || !Number.isFinite(current) ||
        voltage <= 0 || current <= 0) {
      setGuidanceWarning('Voltage and current must be positive numbers.');
      showToast('Enter valid positive readings.', 'error');
      resetHintTimer();
      return;
    }

    const duplicate = readings.some(reading =>
      Math.abs(reading.voltage - voltage) < 0.001 &&
      Math.abs(reading.current - current) < 0.001
    );

    if (duplicate) {
      setGuidanceWarning('This reading is already recorded. Enter a different reading.');
      showToast('This reading looks like a duplicate.', 'error');
      resetHintTimer();
      return;
    }

    readings.push({
      voltage,
      current,
      resistance: null
    });

    updateObservationTable();
    submitButton.disabled = false;

    clearGuidanceWarning();

    $('#observation-status').textContent =
      `Reading ${readings.length} added successfully.`;

    updateGuidance(readings.length >= 4 ? 4 : 3);
    showToast(`Reading ${readings.length} added.`, 'success', 2200);

    voltageInput.value = '';
    currentInput.value = '';

    resetHintTimer();
  });

  // SUBMIT OBSERVATIONS

  submitButton.addEventListener('click', async () => {
    if (readings.length === 0 || submitted) return;

    if (readings.length < 4) {
      setGuidanceWarning(
        `Add ${4 - readings.length} more readings before submitting.`
      );
      showToast('Take at least four readings first.', 'error');
      updateGuidance(3);
      resetHintTimer();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = 'Saving...';

    try {
      const response = await fetch('/api/experiments/observations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          readings: readings.map(reading => ({
            voltage: reading.voltage,
            current: reading.current
          }))
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save observations.');
      }

      attemptId = data.attempt_id;
      submitted = true;

      addButton.disabled = true;
      voltageInput.disabled = true;
      currentInput.disabled = true;

      $('#observation-status').textContent =
        'Observations saved successfully in MySQL!';

      calculateButton.style.display = 'inline-block';

      clearGuidanceWarning();
      updateGuidance(5);

      calculateButton.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });

      showToast('Observations saved successfully!', 'success');
      resetHintTimer();

    } catch (error) {
      submitButton.disabled = false;
      submitButton.textContent = 'Submit Observations';
      showToast(error.message, 'error');
    }
  });

  // CALCULATE RESISTANCE AND GENERATE GRAPH

  calculateButton.addEventListener('click', async () => {
    if (!submitted || calculated) return;

    readings.forEach(reading => {
      reading.resistance = reading.voltage / reading.current;
    });

    const averageResistance =
      readings.reduce((sum, reading) => sum + reading.resistance, 0) /
      readings.length;

    calculatedAverageResistance = averageResistance;

    try {
      const response = await fetch('/api/experiments/results', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'same-origin',
        body: JSON.stringify({
          attempt_id: attemptId,
          average_resistance: averageResistance,
          result_status: 'Calculated'
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Could not save result.');
      }

      showToast('Result saved in MySQL!', 'success');

    } catch (error) {
      showToast(error.message, 'error');
    }

    calculated = true;
    calculateButton.disabled = true;

    clearGuidanceWarning();
    updateGuidance(6);

    $('#resistance-result').innerHTML = `
      <div style="padding:20px;background:var(--surface);border-radius:12px">
        <h2>Resistance Calculation</h2>

        <h3 style="margin-top:15px">Formula</h3>
        <p style="font-size:1.2rem;font-weight:bold">
          R = V / I
        </p>

        <h3 style="margin-top:24px">Calculated Resistance Table</h3>

        <div style="overflow-x:auto">
          <table style="width:100%;border-collapse:collapse">
            <thead>
              <tr>
                <th style="padding:10px">Reading</th>
                <th style="padding:10px">Voltage (V)</th>
                <th style="padding:10px">Current (A)</th>
                <th style="padding:10px">Resistance (Ω)</th>
              </tr>
            </thead>
            <tbody>
              ${readings.map((reading, index) => `
                <tr>
                  <td style="padding:10px;text-align:center">${index + 1}</td>
                  <td style="padding:10px;text-align:center">${reading.voltage}</td>
                  <td style="padding:10px;text-align:center">${reading.current}</td>
                  <td style="padding:10px;text-align:center">
                    ${reading.resistance.toFixed(2)} Ω
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:20px;padding:15px;background:var(--glass);border-radius:10px">
          <strong>Average Resistance:</strong>
          ${averageResistance.toFixed(2)} Ω
        </div>
      </div>
    `;

    // DISPLAY GRAPH

    $('#graph-section').style.display = 'block';

    const graphPoints = readings.map(reading => ({
      x: reading.current,
      y: reading.voltage
    })).sort((a, b) => a.x - b.x);

    const ctx = document.getElementById('vi-graph');

    if (typeof Chart !== 'undefined' && ctx) {
      if (resistanceChart) {
        resistanceChart.destroy();
      }

      resistanceChart = new Chart(ctx, {
        type: 'scatter',
        data: {
          datasets: [{
            label: 'Voltage vs Current',
            data: graphPoints,
            showLine: true,
            borderWidth: 2,
            pointRadius: 5
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              title: {
                display: true,
                text: 'Current (A)'
              }
            },
            y: {
              title: {
                display: true,
                text: 'Voltage (V)'
              }
            }
          }
        }
      });
    } else {
      $('#graph-status').textContent =
        'Graph library is unavailable. Resistance calculation is complete.';
    }

    // SHOW ACCURACY AFTER GRAPH

    $('#accuracy-stage').style.display = 'block';

    $('#experimental-resistance').textContent =
      `${calculatedAverageResistance.toFixed(2)} Ω`;

    $('#accuracy-stage').scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    showToast('Resistance calculated and graph generated.', 'success');
  });

  // CALCULATE ACCURACY ONCE

  $('#calculate-accuracy').addEventListener('click', () => {
    const theoreticalInput = $('#theoretical-resistance');
    const theoreticalResistance = Number(theoreticalInput.value);
    const accuracyButton = $('#calculate-accuracy');

    if (
      theoreticalInput.value.trim() === '' ||
      !Number.isFinite(theoreticalResistance) ||
      theoreticalResistance <= 0
    ) {
      showToast('Enter a valid theoretical resistance.', 'error');
      return;
    }

    if (calculatedAverageResistance === null) {
      showToast('Calculate resistance first.', 'error');
      return;
    }

    if (accuracyButton.disabled) return;

    const percentageError =
      (Math.abs(calculatedAverageResistance - theoreticalResistance) /
      theoreticalResistance) * 100;

    const accuracy = Math.max(0, 100 - percentageError);

    $('#accuracy-result').innerHTML = `
      <div style="padding:20px;background:var(--surface);border-radius:12px">
        <h3>Accuracy Report</h3>

        <p>
          Theoretical Resistance:
          <strong>${theoreticalResistance.toFixed(2)} Ω</strong>
        </p>

        <p>
          Experimental Resistance:
          <strong>${calculatedAverageResistance.toFixed(2)} Ω</strong>
        </p>

        <p>
          Percentage Error:
          <strong>${percentageError.toFixed(2)}%</strong>
        </p>

        <h2 style="margin-top:15px">
          Accuracy: ${accuracy.toFixed(2)}%
        </h2>
      </div>
    `;

    // PREVENT REPEATED ACCURACY CALCULATION

   
    // FINAL RESULT AFTER ACCURACY

    $('#experiment-result').innerHTML = `
      <div class="glass-card" style="padding:24px">
        <h2>Final Result</h2>

        <p>
          The potential difference across a conductor is directly
          proportional to the current flowing through it, provided
          the temperature remains constant. Hence, Ohm's Law is verified.
        </p>

        <p style="margin-top:15px">
          <strong>
            Resistance of the given resistor =
            ${calculatedAverageResistance.toFixed(2)} Ω
          </strong>
        </p>
      </div>
    `;

    // SHOW POST-TEST AFTER FINAL RESULT

    postTestSection.style.display = 'block';

    postTestSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    showToast('Accuracy calculated successfully!', 'success');
  });

  // START POST-TEST

  if (postTestButton && postTestContainer && postTestSection) {
    postTestButton.addEventListener('click', () => {
      QuizSystem.container = postTestContainer;
      QuizSystem.experimentId = Number(id);
      QuizSystem.start('postTest');

      postTestContainer.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }
}





/* ---------- EXPERIMENT 3: PARALLEL OBSERVATIONS ---------- */

const PARALLEL_STAGES = [
  { key: "r1", name: "First Resistor (R₁)" },
  { key: "r2", name: "Second Resistor (R₂)" },
  { key: "rp", name: "Parallel Combination (Rₚ)" }
];

function renderParallelObservation() {

  function createInputs(stage) {
    const rows = ["a", "b", "c"];

    return `
      <div style="overflow-x:auto">
        <table style="
          width:100%;
          border-collapse:collapse;
          margin-top:12px;
          text-align:center;
        ">
          <thead>
            <tr style="background:rgba(0,180,220,0.18)">
              <th style="padding:12px;border:1px solid #64748b">Trial</th>
              <th style="padding:12px;border:1px solid #64748b">Voltage (V)</th>
              <th style="padding:12px;border:1px solid #64748b">Current (A)</th>
            </tr>
          </thead>

          <tbody>
            ${rows.map((row, index) => `
              <tr style="
                background:${index % 2 === 0
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(255,255,255,0.09)"};
              ">
                <td style="padding:10px;border:1px solid #64748b">
                  ${row}
                </td>

                <td style="padding:10px;border:1px solid #64748b">
                  <input class="form-input"
                    type="number"
                    min="0.001"
                    step="any"
                    id="${stage}-voltage-${index}"
                    placeholder="Voltage">
                </td>

                <td style="padding:10px;border:1px solid #64748b">
                  <input class="form-input"
                    type="number"
                    min="0.001"
                    step="any"
                    id="${stage}-current-${index}"
                    placeholder="Current">
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  return `
    <div class="glass-card" style="padding:24px;margin-top:24px">

      <h2>Resistors in Parallel - Observation</h2>

      <p>
        Perform the three stages and enter the voltage and current
        readings shown by your virtual meters.
      </p>

      <div style="margin-top:20px">
        <h3>Stage 1: First Resistor (R₁)</h3>
        <p>Connect only R₁ and record three readings.</p>
        ${createInputs("r1")}
      </div>

      <div style="margin-top:25px">
        <h3>Stage 2: Second Resistor (R₂)</h3>
        <p>Connect only R₂ and record three readings.</p>
        ${createInputs("r2")}
      </div>

      <div style="margin-top:25px">
        <h3>Stage 3: Parallel Combination (Rₚ)</h3>
        <p>Connect R₁ and R₂ in parallel and record three readings.</p>
        ${createInputs("rp")}
      </div>

      <button class="btn btn-primary"
        id="parallel-calculate"
        style="margin-top:22px">
        Submit Observation
      </button>

      <div id="parallel-result" style="margin-top:24px"></div>

    </div>

    <div class="glass-card" id="parallel-post-test-section"
      style="display:none;padding:24px;margin-top:24px">

      <h2>Post-Test Assessment</h2>

      <button class="btn btn-primary"
        id="parallel-start-post-test">
        Start Post-Test
      </button>

      <div id="parallel-postTestContainer" style="margin-top:20px"></div>

    </div>
  `;
}

let parallelGraphChart = null;
let parallelGraphReadings = {};

function renderParallelGraphPage() {
  return `
    <div class="glass-card" style="padding:24px;margin-top:25px">
      <h2>Voltage vs Current Graph</h2>
      <p>
        The graph is generated from your observation readings.
      </p>

      <div style="height:350px;margin-top:20px">
        <canvas id="parallel-voltage-current-chart"></canvas>
      </div>

      <button class="btn btn-primary"
        id="parallel-continue-result"
        style="margin-top:20px">
        Continue to Result
      </button>
    </div>
  `;
}

function drawParallelGraph() {
  const canvas = document.getElementById(
    "parallel-voltage-current-chart"
  );

  if (!canvas || typeof Chart === "undefined") {
    showToast("Chart.js could not be loaded.", "error");
    return;
  }

  if (parallelGraphChart) {
    parallelGraphChart.destroy();
  }

  const makeDataset = (key, label) => ({
    label: label,
    data: parallelGraphReadings[key]
      .map(item => ({
        x: item.current,
        y: item.voltage
      }))
      .sort((a, b) => a.x - b.x),
    showLine: true
  });

  parallelGraphChart = new Chart(canvas, {
    type: "scatter",
    data: {
      datasets: [
        makeDataset("r1", "First Resistor (R₁)"),
        makeDataset("r2", "Second Resistor (R₂)"),
        makeDataset("rp", "Parallel Combination (Rₚ)")
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: {
          title: {
            display: true,
            text: "Current (A)"
          }
        },
        y: {
          title: {
            display: true,
            text: "Voltage (V)"
          }
        }
      }
    }
  });
}


function initParallelObservation() {

  const button = document.getElementById("parallel-calculate");
  if (!button) return;

  button.addEventListener("click", () => {

    const results = {};
    const means = {};

    for (const stage of PARALLEL_STAGES) {

      const readings = [];

      for (let index = 0; index < 3; index++) {

        const voltage = Number(
          document.getElementById(
            `${stage.key}-voltage-${index}`
          ).value
        );

        const current = Number(
          document.getElementById(
            `${stage.key}-current-${index}`
          ).value
        );

        if (
          !Number.isFinite(voltage) ||
          !Number.isFinite(current) ||
          voltage <= 0 ||
          current <= 0
        ) {
          showToast(
            `Enter valid readings for ${stage.name}, trial ${index + 1}.`,
            "error"
          );
          return;
        }

        readings.push({
          voltage,
          current,
          resistance: voltage / current
        });
      }

      results[stage.key] = readings;

      means[stage.key] = readings.reduce(
        (sum, item) => sum + item.resistance, 0
      ) / 3;
    }

    parallelGraphReadings = results;

    let tableRows = "";

    for (const stage of PARALLEL_STAGES) {

      results[stage.key].forEach((item, index) => {

        tableRows += `
          <tr style="background:${
            index % 2 === 0
              ? "rgba(255,255,255,0.04)"
              : "rgba(255,255,255,0.09)"
          }">

            ${index === 0 ? `
              <td rowspan="3" style="padding:13px;border:1px solid #64748b">
                <strong>${stage.name}</strong>
              </td>
            ` : ""}

            <td style="padding:13px;border:1px solid #64748b">
              ${["a", "b", "c"][index]}
            </td>

            <td style="padding:13px;border:1px solid #64748b">
              ${item.voltage.toFixed(2)}
            </td>

            <td style="padding:13px;border:1px solid #64748b">
              ${item.current.toFixed(2)}
            </td>

            <td style="padding:13px;border:1px solid #64748b">
              ${item.resistance.toFixed(2)} Ω
            </td>

            ${index === 0 ? `
              <td rowspan="3" style="padding:13px;border:1px solid #64748b">
                <strong>${means[stage.key].toFixed(2)} Ω</strong>
              </td>
            ` : ""}

          </tr>
        `;
      });
    }

    const theoretical =
      (means.r1 * means.r2) / (means.r1 + means.r2);

    const error =
      (Math.abs(means.rp - theoretical) / theoretical) * 100;

    const accuracy = Math.max(0, 100 - error);

    const accuracyColor =
      accuracy >= 90 ? "#22c55e" : accuracy >= 75 ? "#f59e0b" : "#ef4444";

    const accuracyCard = `
      <div class="glass-card" style="padding:24px;margin-top:25px;border:1px solid ${accuracyColor}">
        <h2>Accuracy & Error Analysis</h2>
        <p>Theoretical Equivalent Resistance (Rₚ = R₁·R₂ / (R₁ + R₂)):
          <strong>${theoretical.toFixed(2)} Ω</strong>
        </p>
        <p>Experimental Equivalent Resistance (Mean Rₚ):
          <strong>${means.rp.toFixed(2)} Ω</strong>
        </p>
        <p>Percentage Error:
          <strong>${error.toFixed(2)}%</strong>
        </p>
        <p style="font-size:1.15rem;margin-top:10px">
          Accuracy: <strong style="color:${accuracyColor}">${accuracy.toFixed(2)}%</strong>
        </p>
      </div>
    `;

    const output = document.getElementById("parallel-result");

    output.innerHTML = `

      <div id="parallel-calculation-page">

        <div class="glass-card" style="padding:24px">

          <h2>Observation Table - Resistors in Parallel</h2>
          <p>Formula: R = V / I</p>

          <div style="overflow-x:auto">
            <table style="width:100%;border-collapse:collapse;text-align:center;margin-top:15px;font-size:14px">

              <thead>
                <tr style="background:rgba(0,180,220,0.18)">
                  <th style="padding:14px;border:1px solid #64748b">Resistor Used</th>
                  <th style="padding:14px;border:1px solid #64748b">No. of Observations</th>
                  <th style="padding:14px;border:1px solid #64748b">Voltmeter Reading (V)</th>
                  <th style="padding:14px;border:1px solid #64748b">Ammeter Reading (A)</th>
                  <th style="padding:14px;border:1px solid #64748b">R = V/I (Ω)</th>
                  <th style="padding:14px;border:1px solid #64748b">Mean Resistance (Ω)</th>
                </tr>
              </thead>

              <tbody>${tableRows}</tbody>

            </table>
          </div>
        </div>

        <div class="glass-card" style="padding:24px;margin-top:25px">
          <h2>Mean Resistance Summary</h2>

          <table style="width:100%;border-collapse:collapse;text-align:center">
            <thead>
              <tr style="background:rgba(0,180,220,0.18)">
                <th style="padding:14px;border:1px solid #64748b">Resistor</th>
                <th style="padding:14px;border:1px solid #64748b">Mean Resistance (Ω)</th>
              </tr>
            </thead>

            <tbody>
              ${PARALLEL_STAGES.map(stage => `
                <tr>
                  <td style="padding:14px;border:1px solid #64748b">${stage.name}</td>
                  <td style="padding:14px;border:1px solid #64748b">
                    <strong>${means[stage.key].toFixed(2)} Ω</strong>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          <button class="btn btn-primary" id="parallel-view-graph"
            style="margin-top:20px">
            View V-I Graph
          </button>
        </div>

        ${accuracyCard}

      </div>

      <div id="parallel-graph-page" style="display:none">

        <div class="glass-card" style="padding:24px;margin-top:25px">
          <h2>Voltage vs Current Graph</h2>
          <p>V-I graph for all three resistor stages.</p>

          <div style="height:350px;margin-top:20px">
            <canvas id="parallel-voltage-current-chart"></canvas>
          </div>

          <button class="btn btn-primary" id="parallel-continue-result"
            style="margin-top:25px">
            Continue to Result
          </button>
        </div>

      </div>

      <div id="parallel-result-page" style="display:none">

        <div class="glass-card" style="padding:24px;margin-top:25px">
          <h2>Experiment Result</h2>

          <p>
            The equivalent resistance of two resistors connected
            in parallel is less than the individual resistances.
          </p>

          <p>Experimental Equivalent Resistance:
            <strong>${means.rp.toFixed(2)} Ω</strong>
          </p>

          <p>Theoretical Equivalent Resistance:
            <strong>${theoretical.toFixed(2)} Ω</strong>
          </p>

          <p>Percentage Error:
            <strong>${error.toFixed(2)}%</strong>
          </p>

          <p>Accuracy:
            <strong style="color:${accuracyColor}">${accuracy.toFixed(2)}%</strong>
          </p>
        </div>

      </div>
    `;

    document.getElementById("parallel-view-graph")
      .addEventListener("click", () => {
        document.getElementById("parallel-graph-page").style.display = "block";
        drawParallelGraph();
      });

    document.getElementById("parallel-continue-result")
      .addEventListener("click", () => {
        document.getElementById("parallel-result-page").style.display = "block";
        document.getElementById(
          "parallel-post-test-section"
        ).style.display = "block";
      });

  });

  const postTestButton = document.getElementById(
    "parallel-start-post-test"
  );

  if (postTestButton) {
    postTestButton.addEventListener("click", () => {
      QuizSystem.container = document.getElementById(
        "parallel-postTestContainer"
      );
      QuizSystem.experimentId = 3;
      QuizSystem.start("postTest");
    });
  }

}
/* ---------- AI ASSISTANT ---------- */

function renderAssistant() {
  const content = `
    <div class="page-header">
      <h1 class="page-title">Physio AI</h1>
      <p class="page-subtitle">Your friendly AI Physics Assistant for Class 10</p>
    </div>
    <div class="glass-card section-card chat-layout">
      <div class="chat-header">
        <div class="chat-bot-avatar">${ICONS.bot}</div>
        <div class="chat-bot-info">
          <h3>Physio AI</h3>
          <p>Always ready to help you understand Physics</p>
        </div>
      </div>

      <div class="chat-actions">
        <button class="btn btn-ghost btn-sm" id="clear-chat">${ICONS.clear} Clear conversation</button>
      </div>

      <div class="chat-messages" id="chat-messages">
        <div class="chat-bubble bot">Hello, Young Scientist! I'm Physio AI. Having trouble understanding a Physics concept? Ask me anything!</div>
      </div>

      <div class="chat-suggestions" id="chat-suggestions">
        ${SUGGESTED_QUESTIONS.map(q => `<button class="suggestion-chip" data-q="${q}">${q}</button>`).join('')}
      </div>

      <div class="chat-input-area">
        <input type="text" class="form-input" id="chat-input" placeholder="Ask a physics question..." autocomplete="off">
        <button class="btn btn-primary" id="chat-send">${ICONS.send}</button>
      </div>
    </div>
  `;

  $('#app').innerHTML = renderAppShell(content, 'assistant');
  bindShellEvents();

  const messagesEl = $('#chat-messages');
  const inputEl = $('#chat-input');

  function addBubble(text, type) {
    const bubble = createEl('div', {
      className: `chat-bubble ${type}`,
      textContent: text
    });

    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    return bubble;
  }

  function addTyping() {
    const bubble = createEl('div', {
      className: 'chat-bubble bot typing'
    });

    bubble.innerHTML = '<span></span><span></span><span></span>';
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    return bubble;
  }

  function getAIResponse(question) {
    const key = question.toLowerCase().trim();

    for (const [k, v] of Object.entries(AI_RESPONSES)) {
      if (k !== 'default' && key.includes(k.replace(/'/g, ""))) return v;
      if (k !== 'default' && key.includes(k)) return v;
    }

    if (key.includes('ohm')) return AI_RESPONSES["explain ohm's law simply"];
    if (key.includes('resistor')) return AI_RESPONSES["why do we use resistors?"];
    if (key.includes('refract')) return AI_RESPONSES["what is refraction?"];
    if (key.includes('lens') || key.includes('convex')) return AI_RESPONSES["explain convex lenses"];
    if (key.includes('hint')) return AI_RESPONSES["give me a hint"];
    if (key.includes('understand') || key.includes('help') || key.includes('stuck')) {
      return AI_RESPONSES["i don't understand this experiment"];
    }

    return AI_RESPONSES.default;
  }

  function sendMessage(text) {
    if (!text.trim()) return;

    addBubble(text.trim(), 'user');
    inputEl.value = '';

    const typing = addTyping();

    setTimeout(() => {
      typing.remove();
      const reply = getAIResponse(text);
      addBubble(reply, 'bot');
    }, 900 + Math.random() * 600);
  }

  $('#chat-send').addEventListener('click', () => sendMessage(inputEl.value));

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage(inputEl.value);
  });

  $$('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => sendMessage(chip.dataset.q));
  });

  $('#clear-chat').addEventListener('click', () => {
    messagesEl.innerHTML = '';

    addBubble(
      "Hello, Young Scientist! I'm Physio AI. Having trouble understanding a Physics concept? Ask me anything!",
      'bot'
    );

    showToast('Conversation cleared', 'info');
  });
}

/* ---------- PROGRESS ---------- */

function renderProgress() {
  const progress = getProgress();
  const overall = getOverallProgress(progress);
  const completedCount = progress.completed.length;
  const achievements = getAchievements(progress);

  const expBars = EXPERIMENTS.map(exp => {
    const pct = progress.progress[exp.id] || 0;
    const done = pct >= 100;

    return `
      <div class="exp-progress-item ${done ? 'done' : ''}">
        <span class="exp-num">${exp.number}</span>
        <div>
          <div style="font-size:0.85rem;margin-bottom:4px">${exp.title}</div>
          <div class="exp-progress-bar">
            <div class="exp-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <span class="exp-progress-pct">${pct}%</span>
      </div>
    `;
  }).join('');

  const content = `
    <div class="page-header">
      <h1 class="page-title">My Learning Progress</h1>
      <p class="page-subtitle">Track your journey through the Virtual Physics Lab</p>
    </div>

    <div class="glass-card section-card mb-3">
      <div class="progress-overview">
        <div class="progress-ring">
          <svg width="160" height="160">
            <circle class="bg" cx="80" cy="80" r="70" stroke-width="10"></circle>
            <circle class="fg" id="prog-ring" cx="80" cy="80" r="70" stroke-width="10"
              stroke-dasharray="${2 * Math.PI * 70}"
              stroke-dashoffset="${2 * Math.PI * 70}"></circle>
          </svg>
          <div class="progress-ring-value">
            <span style="font-size:1.8rem">${overall}%</span>
            <small>Overall</small>
          </div>
        </div>
        <div class="exp-progress-list">${expBars}</div>
      </div>
    </div>

    <div class="metrics-grid">
      <div class="glass-card metric-card">
        <div class="metric-value text-accent">${formatTime(progress.totalTimeMinutes)}</div>
        <div class="metric-label">Total Time Spent</div>
      </div>
      <div class="glass-card metric-card">
        <div class="metric-value text-success">${completedCount}</div>
        <div class="metric-label">Completed Experiments</div>
      </div>
      <div class="glass-card metric-card">
        <div class="metric-value">${7 - completedCount}</div>
        <div class="metric-label">Remaining Experiments</div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="glass-card section-card">
        <h3 class="section-title">${ICONS.trophy} Achievement Badges</h3>
        <div class="achievements-grid">
          ${achievements.map(a => `
            <div class="badge-item ${a.unlocked ? 'earned' : 'locked'}">
              <div class="badge-icon">${a.icon}</div>
              <div class="badge-name">${a.name}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="glass-card section-card">
        <h3 class="section-title">Recent Learning Activity</h3>
        <div class="activity-list">
          ${progress.activities.map(a => `
            <div class="activity-item">
              <div class="activity-dot"></div>
              <span>${a.text}</span>
              <span class="activity-time">${a.time}</span>
            </div>
          `).join('')}
        </div>
        <div class="mt-2">
          <div class="progress-detail-row">
            <span>Assessment Accuracy</span>
            <span class="text-accent">${progress.accuracy}%</span>
          </div>
        </div>
      </div>
    </div>
  `;

  $('#app').innerHTML = renderAppShell(content, 'progress');
  bindShellEvents();

  requestAnimationFrame(() => {
    const circle = $('#prog-ring');

    if (circle) {
      const r = 70;
      const circ = 2 * Math.PI * r;
      circle.style.strokeDashoffset = circ - (overall / 100) * circ;
    }
  });
}

/* ---------- RESOURCES ---------- */

function renderResources() {
  const cards = RESOURCES.map(r => `
    <div class="glass-card resource-card">
      <div class="resource-icon">${r.icon}</div>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      <div class="resource-tags">
        ${r.tags.map(t => `<span class="tag">${t}</span>`).join('')}
      </div>
      <div>
     ${r.file
        ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
             <a class="btn btn-primary btn-sm" href="${r.file}" target="_blank" rel="noopener">👁 Open</a>
             <a class="btn btn-secondary btn-sm" href="${r.file}" download>⬇ Download</a>
           </div>`
        : r.link
        ? `<a class="btn btn-primary btn-sm mt-1" href="${r.link}" target="_blank" rel="noopener">Open Link</a>`
        : `<button class="btn btn-secondary btn-sm mt-1" disabled title="PDF will be available later">PDF Coming Soon</button>`}
    </div>
    </div>
  `).join('');

  const content = `
    <div class="page-header">
      <h1 class="page-title">Learning Resources</h1>
      <p class="page-subtitle">CBSE Class 10 Physics  lab resources</p>
    </div>
    <div class="resources-grid">${cards}</div>
  `;

  $('#app').innerHTML = renderAppShell(content, 'resources');
  bindShellEvents();
}

/* ---------- 404 ---------- */

function render404() {
  $('#app').innerHTML = `
    <div class="welcome-page">
      <div class="welcome-content">
        <h1 class="welcome-logo">404</h1>
        <p class="welcome-tagline">Page not found</p>
        <button class="btn btn-primary" onclick="Router.navigate('dashboard')">Go to Dashboard</button>
      </div>
    </div>
  `;
}
