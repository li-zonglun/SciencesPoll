/**
 * SciencesPoll — Main page logic
 * Poll data + rendering + modal with bonus info + counter animations
 */

(function () {
  'use strict';

  // ---------- Poll Data ----------
  const polls = [
    {
      id: 1,
      question: 'Should the university extend library hours to 2 AM during exam season?',
      date: '2026-03-28',
      status: 'closed',
      sampleSize: 847,
      marginOfError: '±3.4%',
      options: [
        { label: 'Yes, extend to 2 AM', pct: 68, color: 'accent' },
        { label: 'Keep current hours (midnight)', pct: 22, color: 'accent-2' },
        { label: 'No opinion', pct: 10, color: 'accent-3' },
      ],
    },
    {
      id: 2,
      question: 'Which campus sustainability initiative should receive priority funding?',
      date: '2026-03-25',
      status: 'closed',
      sampleSize: 623,
      marginOfError: '±3.9%',
      options: [
        { label: 'Solar panel expansion', pct: 41, color: 'accent' },
        { label: 'Zero-waste dining halls', pct: 34, color: 'accent-2' },
        { label: 'Electric shuttle fleet', pct: 25, color: 'accent-3' },
      ],
    },
    {
      id: 3,
      question: 'Do you support a mandatory pass/fail option for first-year courses?',
      date: '2026-03-20',
      status: 'closed',
      sampleSize: 1_102,
      marginOfError: '±2.9%',
      options: [
        { label: 'Strongly support', pct: 45, color: 'accent' },
        { label: 'Somewhat support', pct: 27, color: 'accent-2' },
        { label: 'Oppose', pct: 28, color: 'accent-3' },
      ],
    },
    {
      id: 4,
      question: 'How would you rate the quality of campus mental health services?',
      date: '2026-03-15',
      status: 'closed',
      sampleSize: 935,
      marginOfError: '±3.2%',
      options: [
        { label: 'Excellent / Good', pct: 29, color: 'accent' },
        { label: 'Fair', pct: 38, color: 'accent-2' },
        { label: 'Poor / Very poor', pct: 33, color: 'accent-3' },
      ],
    },
    {
      id: 5,
      question: 'Should the student union allocate more budget to cultural clubs?',
      date: '2026-03-10',
      status: 'closed',
      sampleSize: 712,
      marginOfError: '±3.7%',
      options: [
        { label: 'Yes, significantly more', pct: 52, color: 'accent' },
        { label: 'Slightly more', pct: 30, color: 'accent-2' },
        { label: 'No, keep it the same', pct: 18, color: 'accent-3' },
      ],
    },
    {
      id: 6,
      question: 'What is your preferred format for large lectures?',
      date: '2026-03-05',
      status: 'closed',
      sampleSize: 1_340,
      marginOfError: '±2.7%',
      options: [
        { label: 'Hybrid (in-person + live stream)', pct: 54, color: 'accent' },
        { label: 'Fully in-person', pct: 31, color: 'accent-2' },
        { label: 'Fully online', pct: 15, color: 'accent-3' },
      ],
    },
  ];

  // ---------- Helpers ----------
  const grid = document.getElementById('polls-grid');

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function countForOption(pct, sampleSize) {
    return Math.round((pct / 100) * sampleSize);
  }

  // ---------- Render Polls ----------
  function createPollCard(poll) {
    const card = document.createElement('div');
    card.className = 'glass-card poll-card poll-card--clickable';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `View details: ${poll.question}`);

    const statusTag = poll.status === 'live' ? 'tag--live' : 'tag--closed';
    const statusLabel = poll.status === 'live' ? '● Live' : 'Closed';

    card.innerHTML = `
      <div class="poll-card__header">
        <span class="tag ${statusTag}">${statusLabel}</span>
        <span class="poll-card__date">${formatDate(poll.date)}</span>
      </div>
      <p class="poll-card__question">${poll.question}</p>
      <div class="poll-card__options">
        ${poll.options.map((opt) => `
          <div class="poll-option">
            <div class="poll-option__header">
              <span class="poll-option__label">${opt.label}</span>
              <span class="poll-option__pct">${opt.pct}%</span>
            </div>
            <div class="poll-bar">
              <div class="poll-bar__fill poll-bar__fill--${opt.color}" data-width="${opt.pct}"></div>
            </div>
          </div>`).join('')}
      </div>
      <div class="poll-card__meta">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
        <span>${poll.sampleSize.toLocaleString()} respondents</span>
        <span>&middot;</span>
        <span>${poll.marginOfError}</span>
      </div>
    `;

    card.addEventListener('click', () => openModal(poll));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(poll); }
    });

    return card;
  }

  polls.forEach((poll) => grid.appendChild(createPollCard(poll)));

  // ---------- Modal ----------
  const overlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');

  function openModal(poll) {
    const statusTag = poll.status === 'live' ? 'tag--live' : 'tag--closed';
    const statusLabel = poll.status === 'live' ? '● Live' : 'Closed';

    modalContent.innerHTML = `
      <div class="modal__tag">
        <span class="tag ${statusTag}">${statusLabel}</span>
      </div>
      <h2 class="modal__question">${poll.question}</h2>
      <div class="modal__options">
        ${poll.options.map((opt) => {
          const count = countForOption(opt.pct, poll.sampleSize);
          return `
          <div class="modal__option">
            <div class="modal__option-header">
              <span class="modal__option-label">${opt.label}</span>
              <span class="modal__option-pct">${opt.pct}%</span>
            </div>
            <div class="poll-bar modal__bar">
              <div class="poll-bar__fill poll-bar__fill--${opt.color}" style="width: ${opt.pct}%"></div>
            </div>
            <span class="modal__option-count">${count.toLocaleString()} students selected this option</span>
          </div>`;
        }).join('')}
      </div>
      <div class="modal__meta">
        <div class="modal__meta-item">
          <span class="modal__meta-label">Total Respondents</span>
          <span class="modal__meta-value">${poll.sampleSize.toLocaleString()}</span>
        </div>
        <div class="modal__meta-item">
          <span class="modal__meta-label">Margin of Error</span>
          <span class="modal__meta-value">${poll.marginOfError}</span>
        </div>
        <div class="modal__meta-item">
          <span class="modal__meta-label">Field Date</span>
          <span class="modal__meta-value">${formatDate(poll.date)}</span>
        </div>
        <div class="modal__meta-item">
          <span class="modal__meta-label">Status</span>
          <span class="modal__meta-value" style="text-transform:capitalize;">${poll.status}</span>
        </div>
      </div>
    `;

    overlay.classList.add('open');
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal(); });

  // ---------- Animate Poll Bars ----------
  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.poll-bar__fill').forEach((fill) => {
            fill.style.width = fill.dataset.width + '%';
          });
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  document.querySelectorAll('.poll-card').forEach((card) => barObserver.observe(card));

  // ---------- Counter Animation ----------
  function animateCounter(el, target) {
    const duration = 1500;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - progress) * (1 - progress);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(document.getElementById('stat-polls'), polls.length);
            animateCounter(document.getElementById('stat-respondents'), polls.reduce((s, p) => s + p.sampleSize, 0));
            document.getElementById('stat-margin').textContent = '±3%';
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    statsObserver.observe(statsSection);
  }
})();
