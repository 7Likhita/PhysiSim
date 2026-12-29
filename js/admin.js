/* ===== PHYSISIM ADMIN MODULE ===== */


/* ===== ADMIN LOGIN ===== */

async function renderAdminLogin() {
    const app = $('#app');

    app.innerHTML = `
        <div class="auth-page">
            <div class="glass-card auth-card">
                <div class="auth-header">
                    <div class="auth-logo">PhysiSim</div>
                    <h2 class="auth-title">Admin Login</h2>
                    <p class="auth-subtitle">
                        Sign in to manage PhysiSim
                    </p>
                </div>

                <form class="auth-form active" id="admin-login-form">
                    <div class="form-group">
                        <label class="form-label">Admin Email</label>
                        <input type="email"
                            class="form-input"
                            id="admin-email"
                            placeholder="Enter admin email"
                            required>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password"
                            class="form-input"
                            id="admin-password"
                            placeholder="Enter admin password"
                            required>
                    </div>

                    <p id="admin-login-error"
                        class="text-muted"
                        style="color:var(--danger);font-size:0.85rem">
                    </p>

                    <button type="submit"
                        class="btn btn-primary btn-block">
                        Admin Login
                    </button>

                    <button type="button"
                        class="btn btn-block"
                        id="back-to-student-login"
                        style="margin-top:10px">
                        Back to Student Login
                    </button>
                </form>
            </div>
        </div>
    `;

    $('#admin-login-form').addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = $('#admin-email').value.trim();
        const password = $('#admin-password').value;
        const errorBox = $('#admin-login-error');

        errorBox.textContent = '';

        try {
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (data.success) {
                Router.navigate('admin-dashboard');
            } else {
                errorBox.textContent =
                    data.message || 'Admin login failed.';
            }

        } catch (error) {
            errorBox.textContent =
                'Unable to connect to the server.';
        }
    });

    $('#back-to-student-login').addEventListener('click', () => {
        Router.navigate('auth');
    });
}


/* ===== ADMIN DASHBOARD ===== */

async function renderAdminDashboard() {
    const app = $('#app');

    app.innerHTML = `
        <div style="padding:30px 20px;max-width:1200px;margin:auto">

            <div class="page-header">
                <h1 class="page-title">
                    PhysiSim Admin Dashboard
                </h1>

                <p class="page-subtitle">
                    Welcome to the administration panel.
                    Manage students and monitor learning activities.
                </p>
            </div>

            <div class="stats-grid">

                <div class="glass-card stat-card">
                    <div class="stat-icon blue">👨‍🎓</div>

                    <div class="stat-value"
                        id="admin-student-count">
                        ...
                    </div>

                    <div class="stat-label">
                        Registered Students
                    </div>
                </div>

                <div class="glass-card stat-card">
                    <div class="stat-icon green">🧪</div>

                    <div class="stat-value">7</div>

                    <div class="stat-label">
                        Total Experiments
                    </div>
                </div>

                <div class="glass-card stat-card">
                    <div class="stat-icon purple">📝</div>

                    <div class="stat-value" id="admin-question-count">70</div>

                    <div class="stat-label">
                        Quiz Questions
                    </div>
                </div>

            </div>

            <div class="glass-card section-card"
                style="margin-top:25px">

                <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    flex-wrap:wrap;
                    gap:12px">

                    <h3 class="section-title">
                        Student Management
                    </h3>

                    <button class="btn btn-secondary btn-sm"
                        id="admin-refresh">
                        Refresh
                    </button>
                </div>

                <p class="text-muted"
                    style="margin-bottom:20px">
                    View the registered student accounts.
                </p>
                <div style="margin-bottom:18px">
                    <input
                        type="text"
                        id="admin-student-search"
                        class="form-input"
                        placeholder="Search students by name or ID..."
                        style="max-width:400px">
                </div>

                <div style="overflow-x:auto">

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        text-align:left;
                        color:var(--text);
                        min-width:750px;
                    ">

                        <thead>
                            <tr style="
                                border-bottom:1px solid var(--border-strong);
                            ">
                                <th style="padding:14px 12px">
                                    Student ID
                                </th>

                                <th style="padding:14px 12px">
                                    Name
                                </th>

                                <th style="padding:14px 12px">
                                    Email
                                </th>

                                <th style="padding:14px 12px">
                                    Registration Date
                                </th>
                                <th style="padding:14px 12px">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody id="admin-student-list">
                            <tr>
                                <td colspan="5"
                                    style="padding:18px;text-align:center">
                                    Loading students...
                                </td>
                            </tr>
                        </tbody>

                    </table>
                </div>
            </div>

                        <!-- QUIZ RESULTS SECTION -->

            <div class="glass-card section-card"
                style="margin-top:25px">

                <h3 class="section-title">
                    Student Quiz Results
                </h3>

                <p class="text-muted"
                    style="margin-bottom:20px">
                    View student pre-test and post-test performance.
                </p>

                <div style="overflow-x:auto">

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        text-align:left;
                        color:var(--text);
                        min-width:750px;
                    ">

                        <thead>
                            <tr style="
                                border-bottom:1px solid var(--border-strong);
                            ">

                                <th style="padding:14px 12px">
                                    Student
                                </th>

                                <th style="padding:14px 12px">
                                    Experiment ID
                                </th>

                                <th style="padding:14px 12px">
                                    Test Type
                                </th>

                                <th style="padding:14px 12px">
                                    Score
                                </th>

                                <th style="padding:14px 12px">
                                    Percentage
                                </th>

                                <th style="padding:14px 12px">
                                    Completed At
                                </th>

                            </tr>
                        </thead>

                        <tbody id="admin-quiz-results">
                            <tr>
                                <td colspan="6"
                                    style="padding:18px;text-align:center">
                                    Loading quiz results...
                                </td>
                            </tr>
                        </tbody>

                    </table>

                </div>
            </div>

                        <!-- QUIZ QUESTION MANAGEMENT -->

            <div class="glass-card section-card"
                style="margin-top:25px">

                <h3 class="section-title">
                    Quiz Question Management
                </h3>

                <p class="text-muted"
                    style="margin-bottom:20px">
                    View, add, edit and delete Pre-Test and Post-Test questions.
                </p>

                <!-- FILTER QUESTIONS -->

                <div style="
                    display:flex;
                    gap:12px;
                    flex-wrap:wrap;
                    margin-bottom:20px">

                    <select id="question-filter-experiment"
                        class="form-input"
                        style="max-width:180px">

                        <option value="">All Experiments</option>
                        <option value="1">Ohm's Law</option>
                        <option value="2">Resistors in Series</option>
                        <option value="3">Resistors in Parallel</option>
                        <option value="4">Focal Length of Concave Mirror & Convex Lens</option>
                        <option value="5">Refraction Through Glass Slab</option>
                        <option value="6">Refraction Through Prism</option>
                        <option value="7">Image Formation by a Convex Lens</option>

                    </select>

                    <select id="question-filter-type"
                        class="form-input"
                        style="max-width:180px">

                        <option value="">All Test Types</option>
                        <option value="pre-test">Pre-Test</option>
                        <option value="post-test">Post-Test</option>

                    </select>

                    <button class="btn btn-secondary btn-sm"
                        id="admin-filter-questions">
                        Apply Filter
                    </button>

                </div>

                <!-- ADD / EDIT QUESTION FORM -->

                <div style="
                    padding:20px;
                    border:1px solid var(--border);
                    border-radius:12px;
                    margin-bottom:25px">

                    <h4 id="question-form-heading"
                        style="margin-bottom:18px">
                        Add New Question
                    </h4>

                    <form id="admin-question-form">

                        <div class="form-group">

                            <label class="form-label">
                                Experiment
                            </label>

                            <select class="form-input"
                                id="question-experiment"
                                required>

                                <option value="">Select Experiment</option>
                                <option value="1">Ohm's Law</option>
                                <option value="2">Resistors in Series</option>
                                <option value="3">Resistors in Parallel</option>
                                <option value="4">Focal Length of Concave Mirror & Convex Lens</option>
                                <option value="5">Refraction Through Glass Slab</option>
                                <option value="6">Refraction Through Prism</option>
                                <option value="7">Image Formation by a Convex Lens</option>

                            </select>

                        </div>

                        <div class="form-group">

                            <label class="form-label">
                                Test Type
                            </label>

                            <select class="form-input"
                                id="question-type"
                                required>

                                <option value="pre-test">Pre-Test</option>
                                <option value="post-test">Post-Test</option>

                            </select>

                        </div>

                        <div class="form-group">

                            <label class="form-label">
                                Topic
                            </label>

                            <input type="text"
                                class="form-input"
                                id="question-topic"
                                placeholder="Enter topic"
                                required>

                        </div>

                        <div class="form-group">

                            <label class="form-label">
                                Question
                            </label>

                            <textarea class="form-input"
                                id="question-text"
                                placeholder="Enter question"
                                required></textarea>

                        </div>

                        <div class="form-group">

                            <label class="form-label">Option A</label>

                            <input type="text"
                                class="form-input"
                                id="question-option-a"
                                required>

                        </div>

                        <div class="form-group">

                            <label class="form-label">Option B</label>

                            <input type="text"
                                class="form-input"
                                id="question-option-b"
                                required>

                        </div>

                        <div class="form-group">

                            <label class="form-label">Option C</label>

                            <input type="text"
                                class="form-input"
                                id="question-option-c"
                                required>

                        </div>

                        <div class="form-group">

                            <label class="form-label">Option D</label>

                            <input type="text"
                                class="form-input"
                                id="question-option-d"
                                required>

                        </div>

                        <div class="form-group">

                            <label class="form-label">
                                Correct Answer
                            </label>

                            <select class="form-input"
                                id="question-correct-answer"
                                required>

                                <option value="A">Option A</option>
                                <option value="B">Option B</option>
                                <option value="C">Option C</option>
                                <option value="D">Option D</option>

                            </select>

                        </div>

                        <div class="form-group">

                            <label class="form-label">
                                Explanation
                            </label>

                            <textarea class="form-input"
                                id="question-explanation"
                                placeholder="Enter explanation (optional)"></textarea>

                        </div>

                        <p id="question-form-message"
                            class="text-muted"
                            style="margin-bottom:12px">
                        </p>

                        <button type="submit"
                            class="btn btn-primary"
                            id="question-save-button">
                            Add Question
                        </button>

                        <button type="button"
                            class="btn btn-secondary"
                            id="question-cancel-edit"
                            style="display:none">
                            Cancel Edit
                        </button>

                    </form>

                </div>

                <!-- QUESTIONS TABLE -->

                <h4 style="margin-bottom:15px">
                    Existing Questions
                </h4>

                <div style="overflow-x:auto">

                    <table style="
                        width:100%;
                        border-collapse:collapse;
                        text-align:left;
                        color:var(--text);
                        min-width:900px">

                        <thead>
                            <tr style="
                                border-bottom:1px solid var(--border-strong)">

                                <th style="padding:12px">
                                    ID
                                </th>

                                <th style="padding:12px">
                                    Experiment
                                </th>

                                <th style="padding:12px">
                                    Test Type
                                </th>

                                <th style="padding:12px">
                                    Question
                                </th>

                                <th style="padding:12px">
                                    Correct Answer
                                </th>

                                <th style="padding:12px">
                                    Actions
                                </th>

                            </tr>
                        </thead>

                        <tbody id="admin-question-list">

                            <tr>
                                <td colspan="6"
                                    style="padding:18px;text-align:center">
                                    Loading questions...
                                </td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

            <div style="
                margin-top:25px;
                text-align:right">

                <button class="btn btn-primary"
                    id="admin-logout">
                    Logout
                </button>

            </div>

        </div>
    `;

    /* ===== ADMIN SIDEBAR AND SECTION LAYOUT ===== */

    const dashboardRoot = app.firstElementChild;

    dashboardRoot.style.maxWidth = 'none';
    dashboardRoot.style.padding = '0';

    const pageHeader = dashboardRoot.querySelector('.page-header');
    const statsGrid = dashboardRoot.querySelector('.stats-grid');

    const sectionCards = dashboardRoot.querySelectorAll('.section-card');

    const studentCard = sectionCards[0];
    const resultsCard = sectionCards[1];
    const questionCard = sectionCards[2];

    // Separate Add Question and Manage Questions sections

    const questionFormPanel =
        questionCard.querySelector('#admin-question-form').parentElement;

    const questionFilter =
        questionCard.querySelector('#question-filter-experiment').parentElement;

    const questionTable =
        questionCard.querySelector('#admin-question-list')
            .closest('div[style*="overflow-x:auto"]');

    const questionTableHeading =
        questionCard.querySelector('h4[style*="margin-bottom:15px"]');

    const logoutButton = dashboardRoot.querySelector('#admin-logout');
    const logoutWrapper = logoutButton.parentElement;

    const adminLayout = document.createElement('div');
    adminLayout.id = 'admin-layout';

    adminLayout.innerHTML = `
        <style>
            #admin-layout {
                display: flex;
                min-height: 100vh;
                width: 100%;
                gap: 0;
            }

            #admin-sidebar {
                width: 235px;
                min-width: 235px;
                background: var(--surface);
                border-right: 1px solid var(--border);
                padding: 20px 12px;
                display: flex;
                flex-direction: column;
                transition: width 0.25s ease, min-width 0.25s ease;
                overflow: hidden;
            }

            #admin-sidebar.collapsed {
                width: 70px;
                min-width: 70px;
            }

            #admin-sidebar .admin-brand {
                font-size: 1.25rem;
                font-weight: 700;
                padding: 8px 10px 22px;
                white-space: nowrap;
            }

            #admin-sidebar button {
                cursor: pointer;
                font: inherit;
            }

            .admin-nav-button {
                display: flex;
                align-items: center;
                gap: 13px;
                width: 100%;
                padding: 12px 13px;
                margin-bottom: 7px;
                border: none;
                border-radius: 10px;
                background: transparent;
                color: var(--text);
                text-align: left;
                white-space: nowrap;
                transition: background 0.2s ease;
            }

            .admin-nav-button:hover,
            .admin-nav-button.active {
                background: var(--border);
            }

            .admin-nav-icon {
                width: 22px;
                min-width: 22px;
                text-align: center;
                font-size: 1.1rem;
            }

            #admin-sidebar.collapsed .admin-nav-label,
            #admin-sidebar.collapsed .admin-brand-text {
                display: none;
            }

            #admin-sidebar.collapsed .admin-brand {
                padding-left: 12px;
            }

            #admin-sidebar.collapsed .admin-nav-button {
                justify-content: center;
                padding-left: 8px;
                padding-right: 8px;
            }

            #admin-sidebar-toggle {
                width: 100%;
                padding: 10px;
                margin-bottom: 18px;
                border: 1px solid var(--border);
                border-radius: 9px;
                background: transparent;
                color: var(--text);
                text-align: left;
            }

            #admin-sidebar.collapsed #admin-sidebar-toggle {
                text-align: center;
            }

            #admin-main-content {
                flex: 1;
                min-width: 0;
                padding: 28px;
                overflow-x: hidden;
            }

            .admin-content-page {
                display: none;
                width: 100%;
                max-width: 1200px;
                margin: 0 auto;
            }

            .admin-content-page.active {
                display: block;
            }

            .admin-sidebar-spacer {
                flex: 1;
                min-height: 25px;
            }

            #admin-sidebar-logout {
                margin-top: 15px;
            }

            @media (max-width: 700px) {
                #admin-sidebar {
                    width: 70px;
                    min-width: 70px;
                    padding-left: 7px;
                    padding-right: 7px;
                }

                #admin-sidebar .admin-nav-label,
                #admin-sidebar .admin-brand-text {
                    display: none;
                }

                #admin-sidebar .admin-nav-button {
                    justify-content: center;
                    padding-left: 8px;
                    padding-right: 8px;
                }

                #admin-main-content {
                    padding: 15px;
                }
            }
        </style>

        <aside id="admin-sidebar">

            <div class="admin-brand">
                <span class="admin-brand-text">PhysiSim</span>
            </div>

            <button type="button" id="admin-sidebar-toggle">
                ☰ <span class="admin-nav-label">Collapse Panel</span>
            </button>

            <nav id="admin-navigation">

                <button class="admin-nav-button active"
                    data-admin-page="dashboard">
                    <span class="admin-nav-icon">🏠</span>
                    <span class="admin-nav-label">Dashboard</span>
                </button>

                <button class="admin-nav-button"
                    data-admin-page="students">
                    <span class="admin-nav-icon">👨‍🎓</span>
                    <span class="admin-nav-label">Student Management</span>
                </button>
                <button class="admin-nav-button"
    data-admin-page="analytics">
    <span class="admin-nav-icon">📈</span>
    <span class="admin-nav-label">Student Analytics</span>
</button>

                <button class="admin-nav-button"
                    data-admin-page="add-questions">
                    <span class="admin-nav-icon">➕</span>
                    <span class="admin-nav-label">Add Quiz Questions</span>
                </button>

                <button class="admin-nav-button"
                    data-admin-page="manage-questions">
                    <span class="admin-nav-icon">📝</span>
                    <span class="admin-nav-label">Manage Quiz Questions</span>
                </button>

                <button class="admin-nav-button"
                    data-admin-page="results">
                    <span class="admin-nav-icon">📊</span>
                    <span class="admin-nav-label">Student Quiz Results</span>
                </button>

            </nav>

            <div class="admin-sidebar-spacer"></div>

            <div id="admin-sidebar-logout"></div>

        </aside>

        <main id="admin-main-content">

            <section id="admin-page-dashboard"
                class="admin-content-page active">
            </section>

            <section id="admin-page-students"
                class="admin-content-page">
            </section>

            <section id="admin-page-add-questions"
                class="admin-content-page">
            </section>

            <section id="admin-page-manage-questions"
                class="admin-content-page">
            </section>

            <section id="admin-page-results"
                class="admin-content-page">
            </section>
            <section id="admin-page-analytics"
    class="admin-content-page">

    <div class="page-header">
        <h2 class="page-title">Student Performance Analytics</h2>
        <p class="page-subtitle">
            View individual student progress across all seven experiments.
        </p>
    </div>

    <div class="glass-card section-card">

<p class="text-muted" style="margin-bottom:20px">
    Select a student from Student Management and click View Analytics.
</p>
<button type="button" id="back-to-students" class="btn btn-secondary btn-sm">
    ← Back to Student Management
</button>

<div id="student-analytics-content">
    <p class="text-muted">No student selected yet.</p>
</div>

    </div>

</section>

        </main>
    `;

    dashboardRoot.appendChild(adminLayout);

    // Move existing dashboard content into its sections

    const dashboardPage =
        adminLayout.querySelector('#admin-page-dashboard');

    dashboardPage.appendChild(pageHeader);
    dashboardPage.appendChild(statsGrid);

    adminLayout.querySelector('#admin-page-students')
        .appendChild(studentCard);

    adminLayout.querySelector('#admin-page-results')
        .appendChild(resultsCard);

    const addQuestionsPage =
        adminLayout.querySelector('#admin-page-add-questions');

    addQuestionsPage.appendChild(questionFormPanel);

    const manageQuestionsPage =
        adminLayout.querySelector('#admin-page-manage-questions');

    manageQuestionsPage.appendChild(questionFilter);
    manageQuestionsPage.appendChild(questionTableHeading);
    manageQuestionsPage.appendChild(questionTable);

    // Move logout button into sidebar

    adminLayout.querySelector('#admin-sidebar-logout')
        .appendChild(logoutButton);

    logoutWrapper.remove();

    // Sidebar navigation

    const navigationButtons =
        adminLayout.querySelectorAll('.admin-nav-button');

    navigationButtons.forEach(button => {

        button.addEventListener('click', () => {

            const selectedPage = button.dataset.adminPage;

            adminLayout.querySelectorAll('.admin-content-page')
                .forEach(page => {
                    page.classList.remove('active');
                });

            const targetPage =
                adminLayout.querySelector(`#admin-page-${selectedPage}`);

            if (targetPage) {
                targetPage.classList.add('active');
            }

            navigationButtons.forEach(navButton => {
                navButton.classList.remove('active');
            });

            button.classList.add('active');
        });
    });

    // Collapse and expand sidebar

    const sidebar =
        adminLayout.querySelector('#admin-sidebar');

    const sidebarToggle =
        adminLayout.querySelector('#admin-sidebar-toggle');

    sidebarToggle.addEventListener('click', () => {

        sidebar.classList.toggle('collapsed');

        sidebarToggle.innerHTML =
            sidebar.classList.contains('collapsed')
                ? '☰'
                : '☰ <span class="admin-nav-label">Collapse Panel</span>';
    });


    /* ===== LOAD STUDENT RECORDS ===== */

    async function loadStudents() {
        const count = $('#admin-student-count');
        let allAdminStudents = [];
        const list = $('#admin-student-list');

        count.textContent = '...';

        list.innerHTML = `
            <tr>
                <td colspan="5"
                    style="padding:18px;text-align:center">
                    Loading students...
                </td>
            </tr>
        `;

        try {
            const response = await fetch('/api/admin/students', {
                credentials: 'same-origin'
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'Unable to load student records.'
                );
            }

            count.textContent = data.total_students;

            if (!data.students || data.students.length === 0) {

                list.innerHTML = `
                    <tr>
                        <td colspan="5"
                            style="padding:18px;text-align:center"
                            class="text-muted">
                            No students registered yet.
                        </td>
                    </tr>
                `;

                return;
            }

            allAdminStudents = data.students;

function renderStudentRows() {

    const searchValue = $('#admin-student-search')
        .value.trim().toLowerCase();

    const filteredStudents = allAdminStudents.filter(student =>

        String(student.student_id).toLowerCase().includes(searchValue) ||

        String(student.name || '').toLowerCase().includes(searchValue)

    );

    if (filteredStudents.length === 0) {

        list.innerHTML = `
            <tr>
                <td colspan="5"
                    style="padding:18px;text-align:center"
                    class="text-muted">
                    No matching students found.
                </td>
            </tr>
        `;

        return;
    }

    list.innerHTML = filteredStudents.map(student => `

        <tr style="border-bottom:1px solid var(--border)">

            <td style="padding:14px 12px">
                ${student.student_id}
            </td>

            <td style="padding:14px 12px">
                ${escapeAdminText(student.name)}
            </td>

            <td style="padding:14px 12px">
                ${escapeAdminText(student.email)}
            </td>

            <td style="padding:14px 12px">
                ${new Date(student.created_at).toLocaleDateString()}
            </td>

            <td style="padding:14px 12px">
                <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-view-analytics="${student.student_id}">
                    View Analytics
                </button>
            </td>

        </tr>

    `).join('');
}

renderStudentRows();

$('#admin-student-search').addEventListener(
    'input',
    renderStudentRows
);

        } catch (error) {

            count.textContent = '—';

            list.innerHTML = `
                <tr>
                    <td colspan="5"
                        style="padding:18px;text-align:center;color:var(--danger)">
                        Unable to load student records.
                    </td>
                </tr>
            `;

            console.error(error);
        }
    }

    /* ===== LOAD STUDENT PERFORMANCE ANALYTICS ===== */

async function loadStudentAnalytics(studentId) {

    const content = $('#student-analytics-content');

    if (!studentId) {
        content.innerHTML = '<p class="text-muted">Please select a student.</p>';
        return;
    }

    content.innerHTML = '<p class="text-muted">Loading student performance...</p>';

    try {

        const response = await fetch(
            `/api/admin/students/${studentId}/performance`,
            { credentials: 'same-origin' }
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.message || 'Unable to load student analytics.');
        }

        const student = data.student;
        const quizAttempts = data.quiz_attempts || [];
        const experimentAttempts = data.experiment_attempts || [];
        const experiments = [...(data.experiments || [])].sort(
            (a, b) => Number(a.experiment_id) - Number(b.experiment_id)
        );
        const observations = data.observations || [];

        const formatDate = value => {
            if (!value) return 'Not available';

            const date = new Date(value);

            return Number.isNaN(date.getTime())
                ? 'Not available'
                : date.toLocaleString();
        };

        const formatNumber = value => {
            if (value === null || value === undefined || value === '') {
                return 'Not available';
            }

            const number = Number(value);

            return Number.isFinite(number)
                ? number.toFixed(2)
                : 'Not available';
        };

        // Sort records by actual date, newest first.
        const newestFirst = (records, dateField) => {
            return [...records].sort((a, b) => {
                const dateA = new Date(a[dateField]).getTime();
                const dateB = new Date(b[dateField]).getTime();

                return (Number.isFinite(dateB) ? dateB : 0) -
                       (Number.isFinite(dateA) ? dateA : 0);
            });
        };

        const studentInformation = `
            <div style="margin-bottom:22px">
                <h3 class="section-title">
                    ${escapeAdminText(student.name)}
                </h3>

                <p class="text-muted">
                    Student ID: ${escapeAdminText(student.student_id)}
                    <br>
                    Email: ${escapeAdminText(student.email)}
                </p>
            </div>
        `;

        // LEVEL 1: Show student information and seven experiments.

        function renderStudentExperiments() {

            content.innerHTML = `
                ${studentInformation}

                <h3 class="section-title" style="margin-bottom:15px">
                    Select an Experiment
                </h3>

                <div style="
                    display:grid;
                    grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                    gap:15px">

                    ${experiments.map(experiment => `
                        <button
                            type="button"
                            class="glass-card"
                            data-analytics-action="experiment"
                            data-experiment-id="${experiment.experiment_id}"
                            style="
                                padding:20px;
                                text-align:left;
                                color:var(--text);
                                cursor:pointer;
                                border:1px solid var(--border);
                                border-radius:12px">

                            <h4 style="margin-bottom:8px">
                                Experiment ${experiment.experiment_id}
                            </h4>

                            <p class="text-muted">
                                ${escapeAdminText(experiment.experiment_name)}
                            </p>

                            <p style="margin-top:12px">
                                View Performance →
                            </p>

                        </button>
                    `).join('')}

                </div>
            `;

            if (!experiments.length) {
                content.innerHTML += `
                    <p class="text-muted">
                        No experiments available.
                    </p>
                `;
            }
        }

        // LEVEL 2: Show Pre-Test, Simulation Attempts and Post-Test.

        function renderExperimentSections(experiment) {

            content.innerHTML = `
                <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-analytics-action="back-experiments">
                    ← Back to Experiments
                </button>

                ${studentInformation}

                <h3 class="section-title" style="margin-bottom:20px">
                    Experiment ${experiment.experiment_id}:
                    ${escapeAdminText(experiment.experiment_name)}
                </h3>

                <div style="
                    display:grid;
                    grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
                    gap:15px">

                    <button
                        type="button"
                        class="glass-card"
                        data-analytics-action="section"
                        data-section="pre-test"
                        data-experiment-id="${experiment.experiment_id}"
                        style="
                            padding:22px;
                            text-align:left;
                            color:var(--text);
                            cursor:pointer;
                            border:1px solid var(--border);
                            border-radius:12px">

                        <h4>Pre-Test</h4>
                        <p class="text-muted">
                            View pre-test attempts and scores.
                        </p>
                        <p style="margin-top:12px">View Pre-Test →</p>
                    </button>

                    <button
                        type="button"
                        class="glass-card"
                        data-analytics-action="section"
                        data-section="simulation"
                        data-experiment-id="${experiment.experiment_id}"
                        style="
                            padding:22px;
                            text-align:left;
                            color:var(--text);
                            cursor:pointer;
                            border:1px solid var(--border);
                            border-radius:12px">

                        <h4>Simulation Attempts</h4>
                        <p class="text-muted">
                            View all attempts made in the simulation.
                        </p>
                        <p style="margin-top:12px">View Simulation Attempts →</p>
                    </button>

                    <button
                        type="button"
                        class="glass-card"
                        data-analytics-action="section"
                        data-section="post-test"
                        data-experiment-id="${experiment.experiment_id}"
                        style="
                            padding:22px;
                            text-align:left;
                            color:var(--text);
                            cursor:pointer;
                            border:1px solid var(--border);
                            border-radius:12px">

                        <h4>Post-Test</h4>
                        <p class="text-muted">
                            View post-test attempts and scores.
                        </p>
                        <p style="margin-top:12px">View Post-Test →</p>
                    </button>

                </div>
            `;
        }

        // Render Pre-Test and Post-Test records.

        function renderQuizRecords(records) {

            const sortedRecords = newestFirst(records, 'completed_at');

            if (!sortedRecords.length) {
                return `
                    <p class="text-muted">
                        No quiz attempts recorded.
                    </p>
                `;
            }

            return sortedRecords.map(record => `
                <div style="
                    padding:15px;
                    border:1px solid var(--border);
                    border-radius:10px;
                    margin-bottom:12px">

                    <p>
                        <strong>Attempt ID:</strong>
                        ${escapeAdminText(record.quiz_result_id)}
                    </p>

                    <p>
                        <strong>Score:</strong>
                        ${escapeAdminText(record.score)} /
                        ${escapeAdminText(record.total_questions)}
                    </p>

                    <p>
                        <strong>Percentage:</strong>
                        ${formatNumber(record.percentage)}%
                    </p>

                    <p>
                        <strong>Date:</strong>
                        ${formatDate(record.completed_at)}
                    </p>

                </div>
            `).join('');
        }

        // Render all simulation attempts with their observations.
        // Newest attempt appears first.

        function renderSimulationRecords(records) {

            const sortedRecords = newestFirst(
                records,
                'attempt_created_at'
            );

            if (!sortedRecords.length) {
                return `
                    <p class="text-muted">
                        No experiment attempts recorded.
                    </p>
                `;
            }

            return sortedRecords.map(record => {

                const recordObservations = observations
                    .filter(observation =>
                        Number(observation.attempt_id) ===
                        Number(record.attempt_id)
                    )
                    .sort((a, b) =>
                        Number(a.reading_number) - Number(b.reading_number)
                    );

                return `
                    <div style="
                        padding:18px;
                        border:1px solid var(--border);
                        border-radius:10px;
                        margin-bottom:15px">

                        <h4 style="margin-bottom:15px">
                            Simulation Attempt
                        </h4>

                        <p>
                            <strong>Attempt ID:</strong>
                            ${escapeAdminText(record.attempt_id)}
                        </p>

                        <p>
                            <strong>Attempt Status:</strong>
                            ${escapeAdminText(record.attempt_status || 'Not available')}
                        </p>

                        <p>
                            <strong>Result Status:</strong>
                            ${escapeAdminText(record.result_status || 'Not available')}
                        </p>

                        <p>
                            <strong>Average Resistance:</strong>
                            ${formatNumber(record.average_resistance)}
                        </p>

                        <p>
                            <strong>Accuracy:</strong>
                            ${
                                record.accuracy_percentage === null ||
                                record.accuracy_percentage === undefined
                                    ? 'Not available'
                                    : formatNumber(record.accuracy_percentage) + '%'
                            }
                        </p>

                        <p>
                            <strong>Date:</strong>
                            ${formatDate(record.attempt_created_at)}
                        </p>

                        <p style="margin-top:15px">
                            <strong>Observation Readings:</strong>
                        </p>

                        ${
                            recordObservations.length
                                ? recordObservations.map(observation => `
                                    <p class="text-muted">
                                        Reading ${escapeAdminText(observation.reading_number)}:
                                        Voltage = ${formatNumber(observation.voltage)},
                                        Current = ${formatNumber(observation.current)}
                                    </p>
                                `).join('')
                                : `
                                    <p class="text-muted">
                                        No observations recorded.
                                    </p>
                                `
                        }

                    </div>
                `;

            }).join('');
        }

        // LEVEL 3: Display the selected test or simulation records.

        function renderSelectedSection(experiment, section) {

            const experimentId = Number(experiment.experiment_id);

            const experimentQuizAttempts = quizAttempts.filter(quiz =>
                Number(quiz.experiment_id) === experimentId
            );

            const experimentSimulationAttempts = experimentAttempts.filter(
                attempt =>
                    Number(attempt.experiment_id) === experimentId
            );

            let heading = '';
            let recordsHTML = '';

            if (section === 'pre-test') {

                heading = 'Pre-Test Results';

                recordsHTML = renderQuizRecords(
                    experimentQuizAttempts.filter(quiz =>
                        ['preTest', 'pre-test'].includes(quiz.test_type)
                    )
                );

            } else if (section === 'post-test') {

                heading = 'Post-Test Results';

                recordsHTML = renderQuizRecords(
                    experimentQuizAttempts.filter(quiz =>
                        ['postTest', 'post-test'].includes(quiz.test_type)
                    )
                );

            } else if (section === 'simulation') {

                heading = 'Simulation Attempts';

                recordsHTML = renderSimulationRecords(
                    experimentSimulationAttempts
                );
            }

            content.innerHTML = `
                <button
                    type="button"
                    class="btn btn-secondary btn-sm"
                    data-analytics-action="back-sections"
                    data-experiment-id="${experiment.experiment_id}">
                    ← Back to Experiment
                </button>

                ${studentInformation}

                <h3 class="section-title" style="margin-bottom:20px">
                    Experiment ${experiment.experiment_id}:
                    ${escapeAdminText(experiment.experiment_name)}
                </h3>

                <h4 style="margin-bottom:18px">
                    ${heading}
                </h4>

                ${recordsHTML}
            `;
        }

        // Handle navigation inside the analytics page.

        content.onclick = event => {

            const button = event.target.closest('[data-analytics-action]');

            if (!button) return;

            const action = button.dataset.analyticsAction;

            if (action === 'experiment') {

                const experiment = experiments.find(item =>
                    Number(item.experiment_id) ===
                    Number(button.dataset.experimentId)
                );

                if (experiment) {
                    renderExperimentSections(experiment);
                }

                return;
            }

            if (action === 'back-experiments') {
                renderStudentExperiments();
                return;
            }

            if (action === 'section') {

                const experiment = experiments.find(item =>
                    Number(item.experiment_id) ===
                    Number(button.dataset.experimentId)
                );

                if (experiment) {
                    renderSelectedSection(
                        experiment,
                        button.dataset.section
                    );
                }

                return;
            }

            if (action === 'back-sections') {

                const experiment = experiments.find(item =>
                    Number(item.experiment_id) ===
                    Number(button.dataset.experimentId)
                );

                if (experiment) {
                    renderExperimentSections(experiment);
                }
            }
        };

        // Start at the selected student's seven experiments.

        renderStudentExperiments();

    } catch (error) {

        content.innerHTML = `
            <p style="color:var(--danger)">
                ${escapeAdminText(error.message)}
            </p>
        `;

        console.error('Student analytics error:', error);
    }
}

    /* ===== VIEW SELECTED STUDENT ANALYTICS ===== */

$('#admin-student-list').addEventListener('click', event => {

    const button = event.target.closest('[data-view-analytics]');

    if (!button) return;

    const studentId = button.dataset.viewAnalytics;

    // Open the Student Analytics page
    adminLayout.querySelector(
        '[data-admin-page="analytics"]'
    ).click();

    // Load the selected student's performance
    loadStudentAnalytics(studentId);

});
const backToStudentsButton = $('#back-to-students');

backToStudentsButton.addEventListener('click', () => {
    // Clear the previously selected student's analytics
    $('#student-analytics-content').innerHTML = `
        <p class="text-muted">No student selected yet.</p>
    `;

    // Return to Student Management
    const studentManagementButton = Array.from(
        adminLayout.querySelectorAll('.admin-nav-button')
    ).find(button =>
        button.textContent.includes('Student Management')
    );

    if (studentManagementButton) {
        studentManagementButton.click();
    }
});
    /* ===== LOAD QUIZ RESULTS ===== */

    async function loadQuizResults() {

        const list = $('#admin-quiz-results');

        list.innerHTML = `
            <tr>
                <td colspan="6"
                    style="padding:18px;text-align:center">
                    Loading quiz results...
                </td>
            </tr>
        `;

        try {

            const response = await fetch('/api/admin/quiz-results', {
                credentials: 'same-origin'
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'Unable to load quiz results.'
                );
            }

            if (!data.results || data.results.length === 0) {

                list.innerHTML = `
                    <tr>
                        <td colspan="6"
                            style="padding:18px;text-align:center"
                            class="text-muted">
                            No quiz attempts recorded yet.
                        </td>
                    </tr>
                `;

                return;
            }

            list.innerHTML = data.results.map(result => `

                <tr style="border-bottom:1px solid var(--border)">

                    <td style="padding:14px 12px">
                        ${escapeAdminText(result.student_name)}
                    </td>

                    <td style="padding:14px 12px">
                        ${result.experiment_id}
                    </td>

                    <td style="padding:14px 12px">
                        ${['preTest', 'pre-test'].includes(result.test_type)
                            ? 'Pre-Test'
                            : 'Post-Test'}
                    </td>

                    <td style="padding:14px 12px">
                        ${result.score} / ${result.total_questions}
                    </td>

                    <td style="padding:14px 12px">
                        ${result.percentage}%
                    </td>

                    <td style="padding:14px 12px">
                        ${new Date(result.completed_at).toLocaleString()}
                    </td>

                </tr>

            `).join('');

        } catch (error) {

            list.innerHTML = `
                <tr>
                    <td colspan="6"
                        style="padding:18px;text-align:center;color:var(--danger)">
                        Unable to load quiz results.
                    </td>
                </tr>
            `;

            console.error("Quiz results error:", error);
        }

    }  // END OF loadQuizResults()
    
    /* ===== LOAD QUIZ QUESTIONS ===== */

    let editingQuestionId = null;

    async function loadQuizQuestions() {

        const list = $('#admin-question-list');

        list.innerHTML = `
            <tr>
                <td colspan="6" style="padding:18px;text-align:center">
                    Loading questions...
                </td>
            </tr>
        `;

        try {

            const experimentId = $('#question-filter-experiment').value;
            const questionType = $('#question-filter-type').value;

            const params = new URLSearchParams();

            if (experimentId) params.append('experiment_id', experimentId);
            if (questionType) params.append('question_type', questionType);

            const response = await fetch(
                `/api/admin/quiz-questions?${params.toString()}`,
                { credentials: 'same-origin' }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || 'Unable to load questions.');
            }
// Update total question count (without applying filters)
const countResponse = await fetch('/api/admin/quiz-questions', {
    credentials: 'same-origin'
});

const countData = await countResponse.json();

if (!countResponse.ok || !countData.success) {
    throw new Error('Unable to update question count.');
}

$('#admin-question-count').textContent = countData.questions.length;
            if (!data.questions || data.questions.length === 0) {

                list.innerHTML = `
                    <tr>
                        <td colspan="6" style="padding:18px;text-align:center">
                            No questions found.
                        </td>
                    </tr>
                `;

                return;
            }

            list.innerHTML = data.questions.map(question => `

                <tr style="border-bottom:1px solid var(--border)">

                    <td style="padding:12px">
                        ${question.question_id}
                    </td>

                    <td style="padding:12px">
                        ${question.experiment_id ?? ''}
                    </td>

                    <td style="padding:12px">
                        ${question.question_type === 'pre-test' ? 'Pre-Test' : 'Post-Test'}
                    </td>

                    <td style="padding:12px;max-width:350px">
                        ${escapeAdminText(question.question_text)}
                    </td>

                    <td style="padding:12px">
                        ${escapeAdminText(question.correct_answer)}
                    </td>

                    <td style="padding:12px;white-space:nowrap">

                        <button type="button"
                            class="btn btn-secondary btn-sm"
                            data-edit-question="${question.question_id}">
                            Edit
                        </button>

                        <button type="button"
                            class="btn btn-sm"
                            style="background:var(--danger);color:white"
                            data-delete-question="${question.question_id}">
                            Delete
                        </button>

                    </td>

                </tr>

            `).join('');

            // EDIT AND DELETE BUTTON ACTIONS

            list.onclick = async (event) => {

                const editButton = event.target.closest('[data-edit-question]');
                const deleteButton = event.target.closest('[data-delete-question]');

                // EDIT QUESTION

                if (editButton) {

                    const questionId = Number(editButton.dataset.editQuestion);

                    const question = data.questions.find(
                        item => Number(item.question_id) === questionId
                    );

                    if (!question) return;

                    editingQuestionId = questionId;

                    $('#question-experiment').value = question.experiment_id ?? '';
                    $('#question-type').value = question.question_type;
                    $('#question-topic').value = question.topic ?? '';
                    $('#question-text').value = question.question_text ?? '';

                    $('#question-option-a').value = question.option_a ?? '';
                    $('#question-option-b').value = question.option_b ?? '';
                    $('#question-option-c').value = question.option_c ?? '';
                    $('#question-option-d').value = question.option_d ?? '';

                    $('#question-correct-answer').value = question.correct_answer;
                    $('#question-explanation').value = question.explanation ?? '';

                    $('#question-form-heading').textContent = 'Edit Quiz Question';
                    $('#question-save-button').textContent = 'Update Question';
                    $('#question-cancel-edit').style.display = 'inline-block';

                    $('#question-form-message').textContent =
                        `Editing Question ID: ${questionId}`;

                    $('#question-form-message').style.color = 'var(--text)';

                    adminLayout.querySelector(
                        '[data-admin-page="add-questions"]'
                    ).click();

                    $('#question-form-heading').scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });

                    return;
                }

                // DELETE QUESTION

                if (deleteButton) {

                    const questionId = Number(deleteButton.dataset.deleteQuestion);

                    const confirmed = confirm(
                        `Are you sure you want to delete Question ID ${questionId}?`
                    );

                    if (!confirmed) return;

                    try {

                        deleteButton.disabled = true;
                        deleteButton.textContent = 'Deleting...';

                        const response = await fetch(
                            `/api/admin/quiz-questions/${questionId}`,
                            {
                                method: 'DELETE',
                                credentials: 'same-origin'
                            }
                        );

                        const result = await response.json();

                        if (!response.ok || !result.success) {
                            throw new Error(
                                result.message || 'Unable to delete question.'
                            );
                        }

                        if (editingQuestionId === questionId) {
                            questionForm.reset();
                            editingQuestionId = null;

                            $('#question-form-heading').textContent = 'Add New Question';
                            $('#question-save-button').textContent = 'Add Question';
                            $('#question-cancel-edit').style.display = 'none';
                        }

                        alert('Question deleted successfully!');

                        await loadQuizQuestions();

                    } catch (error) {

                        alert(error.message);
                        deleteButton.disabled = false;
                        deleteButton.textContent = 'Delete';

                    }
                }
            };

        } catch (error) {

            list.innerHTML = `
                <tr>
                    <td colspan="6"
                        style="padding:18px;text-align:center;color:var(--danger)">
                        Unable to load quiz questions.
                    </td>
                </tr>
            `;

            console.error('Quiz questions error:', error);
        }
    }


    /* ===== ADD / EDIT QUIZ QUESTION ===== */

    const questionForm = document.getElementById('admin-question-form');

    if (questionForm) {

        questionForm.addEventListener('submit', async (event) => {

            event.preventDefault();

            const message = $('#question-form-message');
            const saveButton = $('#question-save-button');

            const questionData = {

                experiment_id: Number($('#question-experiment').value),
                question_type: $('#question-type').value,
                topic: $('#question-topic').value.trim(),
                question_text: $('#question-text').value.trim(),

                option_a: $('#question-option-a').value.trim(),
                option_b: $('#question-option-b').value.trim(),
                option_c: $('#question-option-c').value.trim(),
                option_d: $('#question-option-d').value.trim(),

                correct_answer: $('#question-correct-answer').value,
                explanation: $('#question-explanation').value.trim()
            };

            try {

                saveButton.disabled = true;
                saveButton.textContent = editingQuestionId
                    ? 'Updating...'
                    : 'Saving...';

                const isEditing = editingQuestionId !== null;

                const response = await fetch(
                    isEditing
                        ? `/api/admin/quiz-questions/${editingQuestionId}`
                        : '/api/admin/quiz-questions',
                    {
                        method: isEditing ? 'PUT' : 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        credentials: 'same-origin',
                        body: JSON.stringify(questionData)
                    }
                );

                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(
                        result.message || 'Unable to save question.'
                    );
                }

                message.textContent = isEditing
                    ? 'Question updated successfully!'
                    : 'Question added successfully!';

                message.style.color = 'green';

                questionForm.reset();

                editingQuestionId = null;

                $('#question-form-heading').textContent = 'Add New Question';
                $('#question-cancel-edit').style.display = 'none';

                await loadQuizQuestions();

            } catch (error) {

                message.textContent = error.message;
                message.style.color = 'red';

            } finally {

                saveButton.disabled = false;
                saveButton.textContent = editingQuestionId
                    ? 'Update Question'
                    : 'Add Question';

            }

        });

    }


    /* ===== CANCEL EDIT ===== */

    $('#question-cancel-edit').addEventListener('click', () => {

        questionForm.reset();

        editingQuestionId = null;

        $('#question-form-heading').textContent = 'Add New Question';
        $('#question-save-button').textContent = 'Add Question';
        $('#question-cancel-edit').style.display = 'none';

        $('#question-form-message').textContent = '';

    });

    /* ===== VERIFY ADMIN LOGIN ===== */

    try {
        const response = await fetch('/api/admin/me', {
            credentials: 'same-origin'
        });

        const adminData = await response.json();

        if (!response.ok || !adminData.success) {
            Router.navigate('admin-login', true);
            return;
        }

        await loadStudents();
        await loadQuizResults();
        await loadQuizQuestions();

    } catch (error) {
        console.error(error);
        Router.navigate('admin-login', true);
        return;
    }


        /* ===== REFRESH BUTTON ===== */

    $('#admin-refresh').addEventListener('click', () => {
        loadStudents();
        loadQuizResults();
        loadQuizQuestions();
    });


    /* ===== FILTER QUIZ QUESTIONS ===== */

    $('#admin-filter-questions').addEventListener('click', () => {
        loadQuizQuestions();
    });


    /* ===== ADMIN LOGOUT ===== */

    $('#admin-logout').addEventListener('click', async () => {

        try {
            await fetch('/api/admin/logout', {
                method: 'POST',
                credentials: 'same-origin'
            });

        } finally {
            Router.navigate('admin-login', true);
        }
    });
}


/* ===== ESCAPE STUDENT DATA ===== */

function escapeAdminText(value) {
    const div = document.createElement('div');

    div.textContent = value ?? '';

    return div.innerHTML;
}