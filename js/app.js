let Skillora = (() => {
  let KEYS = {
    courses: 'skillora_courses_v1',
    enrolled: 'skillora_enrolled_v1',
    quizzes: 'skillora_quizzes_v1',
    activity: 'skillora_activity_v1',
    weekly: 'skillora_weekly_minutes_v1',
    streak: 'skillora_streak_v1'
  };
  let starterCourses = [
    { id: 'c101', title: 'JavaScript Essentials', category: 'Web Development', level: 'Beginner', duration: 8, description: 'Build a strong foundation in variables, functions, arrays, and modern JavaScript.', icon: 'fa-code', theme: 'blue' },
    { id: 'c102', title: 'UI/UX Design Foundations', category: 'UI/UX Design', level: 'Beginner', duration: 6, description: 'Learn user-centered design, wireframes, visual hierarchy, and usability basics.', icon: 'fa-pen-ruler', theme: 'purple' },
    { id: 'c103', title: 'Data Analytics with Python', category: 'Data Science', level: 'Intermediate', duration: 12, description: 'Explore data cleaning, analysis, and visualization with practical Python workflows.', icon: 'fa-chart-simple', theme: 'green' },
    { id: 'c104', title: 'React for Modern Web', category: 'Web Development', level: 'Intermediate', duration: 10, description: 'Create reusable components, manage state, and build responsive React interfaces.', icon: 'fa-atom', theme: 'teal' },
    { id: 'c105', title: 'Digital Marketing Basics', category: 'Business', level: 'Beginner', duration: 5, description: 'Understand audience research, content strategy, SEO, and campaign fundamentals.', icon: 'fa-bullhorn', theme: 'orange' },
    { id: 'c106', title: 'SQL & Database Design', category: 'Data Science', level: 'Intermediate', duration: 9, description: 'Query data confidently and understand relational database design principles.', icon: 'fa-database', theme: 'pink' },
    { id: 'c107', title: 'Creative Problem Solving', category: 'Personal Growth', level: 'Beginner', duration: 4, description: 'Build practical frameworks for clear thinking, decision-making, and creativity.', icon: 'fa-lightbulb', theme: 'orange' },
    { id: 'c108', title: 'Advanced JavaScript Patterns', category: 'Web Development', level: 'Advanced', duration: 11, description: 'Deepen your skills with async workflows, architecture patterns, and performance.', icon: 'fa-terminal', theme: 'purple' }
  ];
  let questionBanks = {
    'Web Development': [
      { q: 'What does HTML primarily define?', a: ['The structure and content of a webpage', 'The server database', 'The browser graphics card', 'The internet connection'], correct: 0, explain: 'HTML describes the structure and meaning of content on a webpage.' },
      { q: 'Which CSS layout system is best suited for one-dimensional layouts?', a: ['Canvas', 'Flexbox', 'SQL', 'LocalStorage'], correct: 1, explain: 'Flexbox is designed for one-dimensional layout: a row or a column.' },
      { q: 'What does responsive design aim to achieve?', a: ['Only desktop layouts', 'Automatic database backup', 'Layouts that adapt to different screens', 'A fixed width for all devices'], correct: 2, explain: 'Responsive design adapts the layout and content to screen sizes and device capabilities.' },
      { q: 'Which attribute provides alternative text for an image?', a: ['title', 'srcset', 'alt', 'href'], correct: 2, explain: 'The alt attribute provides a text alternative for an image.' },
      { q: 'What is the purpose of semantic HTML?', a: ['To make elements meaningful and accessible', 'To speed up the CPU', 'To store passwords', 'To replace CSS'], correct: 0, explain: 'Semantic elements communicate meaning and structure to browsers, assistive technologies, and developers.' }
    ],
    'JavaScript': [
      { q: 'Which keyword declares a block-scoped variable that can be reassigned?', a: ['const', 'let', 'static', 'define'], correct: 1, explain: 'let declares a block-scoped variable that may be reassigned.' },
      { q: 'What does Array.map() return?', a: ['The first array item', 'A new array with transformed items', 'A boolean only', 'The original array deleted'], correct: 1, explain: 'map() creates a new array by applying a callback to each item.' },
      { q: 'Which method converts a JSON string into a JavaScript value?', a: ['JSON.stringify()', 'JSON.parse()', 'JSON.convert()', 'parse.JSON()'], correct: 1, explain: 'JSON.parse() reads JSON text and returns a JavaScript value.' },
      { q: 'What is an event listener used for?', a: ['Listening and responding to events', 'Creating HTML tags automatically', 'Compressing CSS', 'Saving images'], correct: 0, explain: 'Event listeners run a callback when an event such as click or input occurs.' },
      { q: 'Which storage persists after the browser is closed?', a: ['A local variable', 'sessionStorage only', 'LocalStorage', 'A function argument'], correct: 2, explain: 'LocalStorage persists across browser sessions until it is cleared.' }
    ],
    'Data Science': [
      { q: 'What is a common first step before analyzing a dataset?', a: ['Delete all rows', 'Clean and inspect the data', 'Build a dashboard immediately', 'Change all values to strings'], correct: 1, explain: 'Inspecting and cleaning data helps identify missing, inconsistent, or incorrect values.' },
      { q: 'Which SQL clause filters rows?', a: ['ORDER BY', 'GROUP BY', 'WHERE', 'JOIN'], correct: 2, explain: 'WHERE filters rows based on a condition.' },
      { q: 'What is a median?', a: ['The most frequent value', 'The middle value in ordered data', 'The sum of values', 'The largest value'], correct: 1, explain: 'The median is the central value in a sorted dataset (or the mean of the two central values).' },
      { q: 'What does a line chart often show?', a: ['Change over time', 'Only categories with no order', 'A database schema', 'Text formatting'], correct: 0, explain: 'Line charts are often used to show trends across ordered values, especially time.' },
      { q: 'What is a correlation?', a: ['Proof of causation', 'A measure of association between variables', 'A missing value', 'A chart type'], correct: 1, explain: 'Correlation describes association, not necessarily causation.' }
    ],
    'UI/UX Design': [
      { q: 'What is the primary purpose of a wireframe?', a: ['Show a basic layout and structure', 'Choose final animations', 'Write production code', 'Measure server load'], correct: 0, explain: 'Wireframes map layout, hierarchy, and content placement before detailed styling.' },
      { q: 'What does accessibility in design help ensure?', a: ['Only expert users can navigate', 'People with varied abilities can use the product', 'Every screen has animation', 'All text is tiny'], correct: 1, explain: 'Accessible design considers diverse abilities and usage needs.' },
      { q: 'Which is a useful usability practice?', a: ['Hide important controls', 'Use unclear labels', 'Provide consistent navigation', 'Require guessing'], correct: 2, explain: 'Consistent navigation makes interfaces easier to learn and use.' },
      { q: 'What is visual hierarchy?', a: ['A random decoration pattern', 'Organizing elements by importance', 'A file compression method', 'A database index'], correct: 1, explain: 'Visual hierarchy guides attention through size, contrast, spacing, and placement.' },
      { q: 'What is a user persona?', a: ['A fictional profile representing a user segment', 'A CSS selector', 'An error log', 'A design export'], correct: 0, explain: 'Personas summarize typical users, goals, behaviors, and needs.' }
    ],
    'Business': [
      { q: 'What is a target audience?', a: ['Everyone without distinction', 'The group a product or message is intended for', 'A website footer', 'A software version'], correct: 1, explain: 'A target audience is the group a product, service, or message is designed to reach.' },
      { q: 'What does SEO stand for?', a: ['Search Engine Optimization', 'Sales Event Output', 'Secure Email Operation', 'Social Engagement Option'], correct: 0, explain: 'SEO is Search Engine Optimization, improving visibility in organic search.' },
      { q: 'What is a value proposition?', a: ['A list of office rules', 'A clear statement of value to customers', 'A payroll calculation', 'A file format'], correct: 1, explain: 'A value proposition explains why a customer should choose an offering.' },
      { q: 'Which metric can measure conversion?', a: ['The share of visitors who complete a desired action', 'Number of colors on a page', 'Page file size only', 'Keyboard brand'], correct: 0, explain: 'Conversion rate measures the proportion that completes the intended action.' },
      { q: 'What is market research used for?', a: ['Understanding customers and market conditions', 'Making a website slower', 'Replacing product testing', 'Avoiding feedback'], correct: 0, explain: 'Research helps businesses understand customer needs and market opportunities.' }
    ]
  };
  let read = (key, fallback) => {
    try {
      let value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch (e) {
      return fallback;
    }
  };
  let write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  let getCourses = () => { let list = read(KEYS.courses, null); if (!Array.isArray(list)) { list = starterCourses.map(c => ({ ...c })); write(KEYS.courses, list); } return list; };
  let getEnrolled = () => read(KEYS.enrolled, {});
  let getQuizzes = () => read(KEYS.quizzes, []);
  let getActivity = () => read(KEYS.activity, []);
  let getWeekly = () => read(KEYS.weekly, {});
  let getStreak = () => read(KEYS.streak, { days: 0, lastDate: '' });
  let uid = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  let escapeHTML = s => String(s ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  let iconFor = c => `<i class="fa-solid ${escapeHTML(c.icon || 'fa-book-open')}"></i>`;
  let card = (c, enrolled, progress = 0, edit = false) => `<article class="course-card"><div class="course-card-cover cover-${escapeHTML(c.theme || 'blue')}"><div class="cover-icon">${iconFor(c)}</div></div><div class="course-card-body"><div class="course-meta"><span>${escapeHTML(c.category)}</span><span class="course-level">${escapeHTML(c.level)}</span></div><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.description)}</p>${enrolled ? `<div class="course-progress"><div class="progress-top"><span>Course progress</span><span>${progress}%</span></div><div class="progress-track"><span style="width:${progress}%"></span></div></div>` : ''}<div class="course-card-footer"><span class="course-duration"><i class="fa-regular fa-clock"></i> ${c.duration} hours</span><div class="course-actions">${edit ? `<button class="edit-course" data-id="${escapeHTML(c.id)}">Edit</button><button class="delete-course" data-id="${escapeHTML(c.id)}" title="Delete course"><i class="fa-solid fa-trash"></i></button>` : enrolled ? `<button class="learn-course" data-id="${escapeHTML(c.id)}">${progress >= 100 ? 'Review' : 'Continue'} <i class="fa-solid fa-arrow-right"></i></button>` : `<button class="enroll-course" data-id="${escapeHTML(c.id)}">Enroll <i class="fa-solid fa-arrow-right"></i></button>`}</div></div></div></article>`;
  function logActivity(message, icon = 'fa-check') {
    let activity = getActivity();
    activity.unshift({ id: uid(), message, icon, date: new Date().toISOString() });
    write(KEYS.activity, activity.slice(0, 30));
  }
  function enroll(id) {
    let courses = getCourses();
    let course = courses.find(item => item.id === id);
    if (!course) return;

    let enrolled = getEnrolled();
    if (!enrolled[id]) {
      enrolled[id] = {
        progress: 0,
        enrolledAt: new Date().toISOString(),
        minutes: 0
      };
      write(KEYS.enrolled, enrolled);
      logActivity(`Enrolled in ${course.title}`, 'fa-book-open');
      renderCoursesPage();
    }
  }
  function progressCourse(id) { let e = getEnrolled(), c = getCourses().find(x => x.id === id); if (!e[id] || !c) return; let old = e[id].progress || 0, inc = old >= 100 ? 0 : 20; e[id].progress = Math.min(100, old + inc); let mins = 10; e[id].minutes = (e[id].minutes || 0) + mins; write(KEYS.enrolled, e); let w = getWeekly(), day = new Date().toISOString().slice(0, 10); w[day] = (w[day] || 0) + mins; write(KEYS.weekly, w); updateStreak(); if (inc) logActivity(`Studied ${c.title} · +${mins} min`, 'fa-book-open'); renderDashboard(); }
  function updateStreak() {
    let streak = getStreak();
    let today = new Date().toISOString().slice(0, 10);
    if (streak.lastDate !== today) {
      let yesterdayDate = new Date();
      yesterdayDate.setDate(yesterdayDate.getDate() - 1);
      let yesterday = yesterdayDate.toISOString().slice(0, 10);
      streak.days = streak.lastDate === yesterday ? (streak.days || 0) + 1 : 1;
      streak.lastDate = today;
      write(KEYS.streak, streak);
    }
  }
  function renderHomeCourses() { let el = document.getElementById('home-course-grid'); if (!el) return; el.innerHTML = getCourses().slice(0, 3).map(c => card(c, false, 0, false)).join(''); el.querySelectorAll('.enroll-course').forEach(b => b.addEventListener('click', () => enroll(b.dataset.id))); }
  function renderCoursesPage() { let el = document.getElementById('course-grid'); if (!el) return; let courses = getCourses(), e = getEnrolled(); let search = (document.getElementById('course-search')?.value || '').trim().toLowerCase(), cat = document.getElementById('course-category')?.value || 'all', level = document.getElementById('course-level')?.value || 'all'; let filtered = courses.filter(c => (`${c.title} ${c.category} ${c.description}`.toLowerCase().includes(search)) && (cat === 'all' || c.category === cat) && (level === 'all' || c.level === level)); el.innerHTML = filtered.map(c => card(c, !!e[c.id], e[c.id]?.progress || 0, true)).join(''); document.getElementById('course-empty')?.classList.toggle('hidden', filtered.length > 0); bindCourseButtons(el); setupCourseModal(); populateCategoryFilter(); }
  function bindCourseButtons(root = document) { root.querySelectorAll('.enroll-course').forEach(b => b.onclick = () => enroll(b.dataset.id)); root.querySelectorAll('.learn-course').forEach(b => b.onclick = () => progressCourse(b.dataset.id)); root.querySelectorAll('.edit-course').forEach(b => b.onclick = () => openCourseModal(b.dataset.id)); root.querySelectorAll('.delete-course').forEach(b => b.onclick = () => { if (confirm('Delete this course from the catalog? This also removes your enrollment data.')) { let id = b.dataset.id; write(KEYS.courses, getCourses().filter(c => c.id !== id)); let e = getEnrolled(); delete e[id]; write(KEYS.enrolled, e); renderCoursesPage(); } }); }
  function populateCategoryFilter() { let sel = document.getElementById('course-category'); if (!sel) return; let current = sel.value; let cats = [...new Set(getCourses().map(c => c.category))]; sel.innerHTML = '<option value="all">All categories</option>' + cats.map(c => `<option value="${escapeHTML(c)}">${escapeHTML(c)}</option>`).join(''); if (cats.includes(current)) sel.value = current; }
  function setupCourseModal() { let modal = document.getElementById('course-modal'); if (!modal || modal.dataset.bound) return; modal.dataset.bound = 'true'; document.getElementById('open-add-course').onclick = () => openCourseModal(); document.getElementById('close-course-modal').onclick = closeCourseModal; document.getElementById('cancel-course').onclick = closeCourseModal; modal.addEventListener('click', e => { if (e.target === modal) closeCourseModal(); }); document.getElementById('course-form').addEventListener('submit', e => { e.preventDefault(); let id = document.getElementById('edit-course-id').value; let c = { id: id || uid(), title: document.getElementById('course-title').value.trim(), category: document.getElementById('course-form-category').value.trim(), level: document.getElementById('course-form-level').value, duration: Number(document.getElementById('course-duration').value), description: document.getElementById('course-description').value.trim(), icon: document.getElementById('course-icon').value.trim() || 'fa-book-open', theme: themeForCategory(document.getElementById('course-form-category').value) }; let list = getCourses(); if (id) { list = list.map(x => x.id === id ? c : x); logActivity(`Updated course: ${c.title}`, 'fa-pen'); } else { list.unshift(c); logActivity(`Added course: ${c.title}`, 'fa-plus'); } write(KEYS.courses, list); closeCourseModal(); renderCoursesPage(); }); document.getElementById('course-search')?.addEventListener('input', renderCoursesPage); document.getElementById('course-category')?.addEventListener('change', renderCoursesPage); document.getElementById('course-level')?.addEventListener('change', renderCoursesPage); }
  function themeForCategory(cat) { return ({ 'Web Development': 'blue', 'UI/UX Design': 'purple', 'Data Science': 'green', 'Business': 'orange', 'Personal Growth': 'pink' })[cat] || 'teal'; }
  function openCourseModal(id) { let modal = document.getElementById('course-modal'), c = id ? getCourses().find(x => x.id === id) : null; document.getElementById('course-modal-title').textContent = c ? 'Edit course' : 'Add a course'; document.getElementById('edit-course-id').value = c?.id || ''; document.getElementById('course-title').value = c?.title || ''; document.getElementById('course-form-category').value = c?.category || ''; document.getElementById('course-form-level').value = c?.level || 'Beginner'; document.getElementById('course-duration').value = c?.duration || 4; document.getElementById('course-description').value = c?.description || ''; document.getElementById('course-icon').value = c?.icon || 'fa-book-open'; modal.classList.remove('hidden'); }
  function closeCourseModal() { document.getElementById('course-modal')?.classList.add('hidden'); }
  function renderDashboard() {
    let e = getEnrolled(), courses = getCourses(), entries = Object.entries(e), total = entries.length, progress = total ? Math.round(entries.reduce((s, [, v]) => s + (v.progress || 0), 0) / total) : 0, completed = entries.filter(([, v]) => v.progress >= 100).length, minutes = entries.reduce((s, [, v]) => s + (v.minutes || 0), 0); let stats = document.getElementById('dashboard-stats'); if (stats) stats.innerHTML = statHTML([{ icon: 'fa-book-open', label: 'Enrolled courses', value: total, detail: 'Your active learning paths' }, { icon: 'fa-chart-line', label: 'Overall progress', value: progress + '%', detail: 'Across all enrolled courses' }, { icon: 'fa-circle-check', label: 'Completed', value: completed, detail: 'Courses finished' }, { icon: 'fa-clock', label: 'Study time', value: formatMinutes(minutes), detail: 'Total tracked learning' }]); let list = document.getElementById('enrolled-courses'); if (list) { let active = entries.map(([id, v]) => ({ c: courses.find(c => c.id === id), v })).filter(x => x.c); list.innerHTML = active.length ? active.map(({ c, v }) => `<div class="enrolled-row"><div class="enrolled-icon">${iconFor(c)}</div><div class="enrolled-info"><strong>${escapeHTML(c.title)}</strong><small>${escapeHTML(c.category)} · ${v.progress >= 100 ? 'Completed' : 'In progress'}</small><div class="progress-track" style="margin-top:8px"><span style="width:${v.progress || 0}%"></span></div></div><div class="enrolled-progress">${v.progress || 0}%</div></div>`).join('') : `<div class="empty-state"><p>No enrolled courses yet. Start exploring and enroll in your first course.</p><a href="courses.html" class="btn btn-primary">Explore courses</a></div>`; list.querySelectorAll('.enrolled-row').forEach((row, i) => row.onclick = () => progressCourse(active[i].c.id)); }
    let activity = document.getElementById('learning-activity'); if (activity) { let a = getActivity().slice(0, 6); activity.innerHTML = a.length ? a.map(x => `<div class="activity-item"><i class="fa-solid ${escapeHTML(x.icon)}"></i><span><strong>${escapeHTML(x.message)}</strong><br><small>${relativeDate(x.date)}</small></span></div>`).join('') : `<div class="empty-state"><p>Your activity will show up here when you start learning.</p></div>`; }
    let streak = getStreak(); let sc = document.getElementById('streak-count'); if (sc) sc.textContent = `${streak.days || 0} day streak`; let daysEl = document.getElementById('streak-days'); if (daysEl) { let weekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S']; let day = new Date().getDay(); let active = (day + 6) % 7; daysEl.innerHTML = weekdays.map((d, i) => `<div class="streak-day ${i <= active && streak.days > 0 ? 'active' : ''}"><span>${i <= active && streak.days > 0 ? '✓' : d}</span>${d}</div>`).join(''); }
    let weekly = getWeekly(), now = new Date(), weekTotal = Array.from({ length: 7 }, (_, i) => { let d = new Date(now); d.setDate(d.getDate() - ((now.getDay() + 6) % 7) + i); return weekly[d.toISOString().slice(0, 10)] || 0; }).reduce((a, b) => a + b, 0), fill = document.getElementById('weekly-goal-fill'); if (fill) fill.style.width = Math.min(100, weekTotal / 180 * 100) + '%'; let txt = document.getElementById('weekly-goal-text'); if (txt) txt.textContent = `${weekTotal} / 180 minutes completed`;
  }
  function statHTML(items) { return items.map(x => `<div class="dashboard-stat"><div class="dashboard-stat-top"><span>${escapeHTML(x.label)}</span><span class="dashboard-stat-icon"><i class="fa-solid ${x.icon}"></i></span></div><strong>${escapeHTML(x.value)}</strong><small>${escapeHTML(x.detail)}</small></div>`).join(''); }
  function formatMinutes(minutes) {
    return minutes < 60
      ? `${minutes} min`
      : `${Math.floor(minutes / 60)}h ${minutes % 60 ? minutes % 60 + 'm' : ''}`;
  }

  function relativeDate(date) {
    let diff = Math.floor((Date.now() - new Date(date).getTime()) / 86400000);
    if (diff <= 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    return `${diff} days ago`;
  }
  function renderRecommendations() { let el = document.getElementById('recommendation-grid'); if (!el) return; let courses = getCourses(), e = getEnrolled(), enrolledIds = Object.keys(e), categories = enrolledIds.map(id => courses.find(c => c.id === id)?.category).filter(Boolean); let rec = courses.filter(c => !e[c.id]); rec.sort((a, b) => { let as = categories.includes(a.category) ? 2 : 1, bs = categories.includes(b.category) ? 2 : 1; return bs - as; }); el.innerHTML = rec.slice(0, 6).map(c => card(c, false, 0, false)).join(''); el.querySelectorAll('.enroll-course').forEach(b => b.onclick = () => { enroll(b.dataset.id); renderRecommendations(); }); document.getElementById('recommendation-empty')?.classList.toggle('hidden', rec.length > 0); }
  function renderPerformance() {
    let e = getEnrolled(), courses = getCourses(), attempts = getQuizzes(), stats = document.getElementById('performance-stats'), total = attempts.length, avg = total ? Math.round(attempts.reduce((s, x) => s + x.score, 0) / total) : 0, minutes = Object.values(e).reduce((s, v) => s + (v.minutes || 0), 0), completed = Object.values(e).filter(v => v.progress >= 100).length; if (stats) stats.innerHTML = statHTML([{ icon: 'fa-trophy', label: 'Average quiz score', value: total ? avg + '%' : '—', detail: 'Across all quiz attempts' }, { icon: 'fa-clipboard-check', label: 'Quiz attempts', value: total, detail: 'Total completed quizzes' }, { icon: 'fa-clock', label: 'Learning time', value: formatMinutes(minutes), detail: 'Tracked study sessions' }, { icon: 'fa-circle-check', label: 'Courses completed', value: completed, detail: 'Finished learning paths' }]); let hist = document.getElementById('quiz-history'), empty = document.getElementById('quiz-history-empty'); if (hist) { hist.innerHTML = attempts.slice().reverse().map(a => `<tr><td>${escapeHTML(a.topic)} Quiz</td><td>${new Date(a.date).toLocaleDateString()}</td><td>${a.score}% (${a.correct}/${a.total})</td><td><span class="result-pill ${a.score < 60 ? 'needs-work' : ''}">${a.score >= 80 ? 'Great work' : a.score >= 60 ? 'Passed' : 'Keep practicing'}</span></td></tr>`).join(''); empty?.classList.toggle('hidden', attempts.length > 0); }
    if (typeof Chart !== 'undefined') { let scoreEl = document.getElementById('score-chart'), catEl = document.getElementById('category-chart'), actEl = document.getElementById('activity-chart'); if (scoreEl) { let recent = attempts.slice(-7); new Chart(scoreEl, { type: 'line', data: { labels: recent.map((a, i) => `Attempt ${i + 1}`), datasets: [{ label: 'Score %', data: recent.map(a => a.score), borderColor: '#5579f5', backgroundColor: 'rgba(85,121,245,.12)', fill: true, tension: .35, pointBackgroundColor: '#5579f5' }] }, options: chartOptions('Score (%)', 0, 100) }); } if (catEl) { let labels = [...new Set(courses.map(c => c.category))], counts = labels.map(cat => Object.keys(e).filter(id => courses.find(c => c.id === id)?.category === cat).length); new Chart(catEl, { type: 'doughnut', data: { labels, datasets: [{ data: counts, backgroundColor: ['#5278f5', '#8b65e8', '#27a77a', '#f29a52', '#d86c9b', '#29a1a1'], borderWidth: 0 }] }, options: { responsive: true, plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, boxWidth: 8, padding: 15, font: { size: 11 } } } } } }); } if (actEl) { let weekly = getWeekly(), now = new Date(), days = [], values = []; for (let i = 6; i >= 0; i--) { let d = new Date(now); d.setDate(d.getDate() - i); days.push(d.toLocaleDateString(undefined, { weekday: 'short' })); values.push(weekly[d.toISOString().slice(0, 10)] || 0); } new Chart(actEl, { type: 'bar', data: { labels: days, datasets: [{ label: 'Minutes', data: values, backgroundColor: '#8aa3fb', borderRadius: 6 }] }, options: chartOptions('Minutes studied', 0) }); } }
  }
  function chartOptions(yLabel, min, max) { return { responsive: true, maintainAspectRatio: true, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#9aa4b5', font: { size: 10 } } }, y: { min, max, grid: { color: '#eef1f6' }, ticks: { color: '#9aa4b5', font: { size: 10 } }, title: { display: !!yLabel, text: yLabel, color: '#8d97a8', font: { size: 10 } } } } }; }
  function initQuiz() {
    let start = document.getElementById('start-quiz'), topic = document.getElementById('quiz-topic'), main = document.getElementById('quiz-main'); if (!start || !main) return; let state = null; start.onclick = () => { state = { topic: topic.value, questions: questionBanks[topic.value] || questionBanks['Web Development'], index: 0, answers: [], finished: false }; renderQuestion(); }; function renderQuestion() { let q = state.questions[state.index]; let selected = state.answers[state.index]; let progress = (state.index / state.questions.length) * 100; main.innerHTML = `<div class="quiz-question"><div class="quiz-progress-head"><span>Question ${state.index + 1} of ${state.questions.length}</span><span>${Math.round(progress)}% complete</span></div><div class="quiz-progress"><span style="width:${progress}%"></span></div><p class="section-label">${escapeHTML(state.topic.toUpperCase())}</p><h2>${escapeHTML(q.q)}</h2><div class="quiz-options">${q.a.map((a, i) => `<button class="quiz-option ${selected === i ? 'selected' : ''}" data-option="${i}">${String.fromCharCode(65 + i)}. ${escapeHTML(a)}</button>`).join('')}</div><div class="quiz-next"><span class="chart-note">Choose one answer</span><button class="btn btn-primary" id="quiz-next" ${selected === undefined ? 'disabled' : ''}>${state.index === state.questions.length - 1 ? 'Finish quiz' : 'Next question'} <i class="fa-solid fa-arrow-right"></i></button></div></div>`; main.querySelectorAll('.quiz-option').forEach(b => b.onclick = () => { state.answers[state.index] = Number(b.dataset.option); renderQuestion(); }); main.querySelector('#quiz-next').onclick = () => { if (state.answers[state.index] === undefined) return; if (state.index < state.questions.length - 1) { state.index++; renderQuestion(); } else finishQuiz(); }; }
    function finishQuiz() { let correct = state.questions.filter((q, i) => q.correct === state.answers[i]).length, score = Math.round(correct / state.questions.length * 100); let attempts = getQuizzes(); attempts.push({ id: uid(), topic: state.topic, score, correct, total: state.questions.length, date: new Date().toISOString() }); write(KEYS.quizzes, attempts); logActivity(`Completed ${state.topic} quiz · ${score}%`, 'fa-clipboard-check'); main.innerHTML = `<div class="quiz-result"><div class="quiz-welcome-icon"><i class="fa-solid ${score >= 80 ? 'fa-trophy' : 'fa-chart-line'}"></i></div><p class="section-label">QUIZ COMPLETED</p><div class="quiz-result-score">${score}%</div><h2>${score >= 80 ? 'Fantastic work!' : score >= 60 ? 'Nice progress!' : 'Keep practicing!'}</h2><p>You got ${correct} out of ${state.questions.length} questions right in ${escapeHTML(state.topic)}.</p><a class="btn btn-primary" href="performance.html">View performance <i class="fa-solid fa-arrow-right"></i></a><button class="btn btn-secondary" id="retake-quiz">Try again</button></div>`; main.querySelector('#retake-quiz').onclick = () => { state.index = 0; state.answers = []; renderQuestion(); }; }
  }
  function setupMobileNav() {
    document.querySelectorAll('.mobile-menu').forEach(btn => {
      btn.onclick = () => {
        let nav = document.querySelector('.header-nav');
        if (!nav) return;
        nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(nav.classList.contains('open')));
      };
    });
  }
  document.addEventListener('DOMContentLoaded', setupMobileNav);
  return { renderHomeCourses, renderCoursesPage, renderDashboard, renderPerformance, renderRecommendations, initQuiz };
})();
