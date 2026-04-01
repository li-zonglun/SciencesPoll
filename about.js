/**
 * SciencesPoll — About page logic
 * Renders team (2 co-founders) and methodology steps
 */

(function () {
  'use strict';

  // ---------- Team Data (2 co-founders) ----------
  const team = [
    {
      name: 'Singto (Thanapat Skulpanich)',
      nickname: null,
      role: 'Co-founder · Data Processing Lead',
      initials: 'TS',
      image: 'singto-profile.png',
      link: 'https://www.linkedin.com/in/thanapat-skulpanich-60394b316/',
    },
    {
      name: 'Zonglun Li',
      nickname: null,
      role: 'Co-founder · Data Collection & Presentation Lead',
      initials: 'ZL',
      image: 'zonglun-profile.jpg',
      link: 'https://www.linkedin.com/in/lizonglun/?locale=en-US',
    },
  ];

  // ---------- Methodology Steps ----------
  const steps = [
    {
      number: '01',
      title: 'Question Design',
      text: 'Each poll begins with a rigorous question design phase. Questions are drafted by our team, reviewed for neutrality and clarity, and pilot-tested with a small group before deployment.',
    },
    {
      number: '02',
      title: 'Sampling Strategy',
      text: 'We use stratified random sampling based on faculty, year of study, and campus residence. This ensures that our samples are representative of the broader student population.',
    },
    {
      number: '03',
      title: 'Data Collection',
      text: 'Surveys are distributed through a combination of online forms and in-person intercepts across campus locations, typically over a 3–5 day fielding window.',
    },
    {
      number: '04',
      title: 'Weighting & Analysis',
      text: 'Responses are weighted to match known campus demographics. We calculate margins of error using standard confidence intervals (95%) and report results with full transparency.',
    },
    {
      number: '05',
      title: 'Peer Review',
      text: 'Before publication, every poll undergoes an internal peer review. A member who was not involved in the survey audits the methodology, data, and write-up.',
    },
    {
      number: '06',
      title: 'Publication',
      text: 'Results are published on our website with full methodology notes, sample sizes, fielding dates, and margins of error. Raw data is available upon request.',
    },
  ];

  // ---------- Render Team ----------
  const teamGrid = document.getElementById('team-grid');
  if (teamGrid) {
    team.forEach((member) => {
      const el = document.createElement('a');
      el.href = member.link;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.className = 'glass-card team-member';
      el.style.display = 'block';
      el.style.textDecoration = 'none';
      el.style.color = 'inherit';
      
      const avatarHTML = member.image
        ? `<div class="team-member__avatar"><img src="${member.image}" alt="${member.name}" onerror="this.outerHTML='${member.initials}'" /></div>`
        : `<div class="team-member__avatar">${member.initials}</div>`;
        
      const nicknameHTML = member.nickname
        ? `<div class="team-member__nickname">(${member.nickname})</div>`
        : '';
        
      el.innerHTML = `
        ${avatarHTML}
        <div class="team-member__name">${member.name}</div>
        ${nicknameHTML}
        <div class="team-member__role">${member.role}</div>
      `;
      teamGrid.appendChild(el);
    });
  }

  // ---------- Render Methodology ----------
  const methGrid = document.getElementById('methodology-grid');
  if (methGrid) {
    steps.forEach((step) => {
      const el = document.createElement('div');
      el.className = 'glass-card method-step';
      el.innerHTML = `
        <span class="method-step__number">${step.number}</span>
        <h3 class="method-step__title">${step.title}</h3>
        <p class="method-step__text">${step.text}</p>
      `;
      methGrid.appendChild(el);
    });
  }
})();
