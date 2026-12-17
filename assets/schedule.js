(() => {
  'use strict';
  const dialog = document.querySelector('#schedule-dialog');
  const trigger = document.querySelector('.schedule-overview-trigger');
  if (!dialog || !trigger) return;

  const minutes = (time) => {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  };
  const format = (value) => `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
  const weekdays = ['월', '화', '수', '목', '금', '토', '일'];

  function renderTable(table, events, firstTime, lastTime) {
    const body = table.querySelector('tbody');
    const rows = document.createDocumentFragment();
    for (let time = firstTime; time < lastTime; time += 30) {
      const row = document.createElement('tr');
      const label = document.createElement('th');
      label.scope = 'row';
      label.className = 'schedule-axis';
      label.textContent = format(time);
      row.append(label);

      weekdays.forEach((day, index) => {
        const dayEvents = events.filter((event) => event.day === index + 1);
        if (dayEvents.some((event) => event.start < time && time < event.end)) return;
        const cell = document.createElement('td');
        if (!dayEvents.length) cell.className = 'schedule-empty';
        const event = dayEvents.find((entry) => entry.start === time);
        if (event) {
          cell.rowSpan = (event.end - event.start) / 30;
          cell.className = `schedule-event schedule-event-${event.type}`;
          cell.setAttribute('aria-label', `${day}요일 ${event.teacher ? `${event.teacher} ` : ''}${event.title} ${event.grade || ''} ${format(event.start)}부터 ${format(event.end)}까지`);

          if (event.teacher) {
            const teacher = document.createElement('span');
            teacher.className = 'schedule-event-teacher';
            teacher.textContent = event.teacher;
            cell.append(teacher);
          }
          const title = document.createElement('strong');
          title.textContent = event.title;
          cell.append(title);
          if (event.grade) {
            const grade = document.createElement('span');
            grade.className = 'schedule-event-grade';
            grade.textContent = event.grade;
            cell.append(grade);
          }
          const hours = document.createElement('span');
          hours.className = 'schedule-event-time';
          hours.textContent = `${format(event.start)}–${format(event.end)}`;
          cell.append(hours);
        }
        row.append(cell);
      });
      rows.append(row);
    }
    body.replaceChildren(rows);
  }

  // Keep the original first view driven by the class cards on the page.
  const teacherEvents = new Map();
  document.querySelectorAll('.class-times > [data-day]').forEach((entry) => {
    const card = entry.closest('.class-card');
    const clinic = entry.parentElement.dataset.scheduleType === 'clinic';
    const event = {
      day: Number(entry.dataset.day),
      start: minutes(entry.dataset.start),
      end: minutes(entry.dataset.end),
      type: clinic ? 'clinic' : card.dataset.school,
      title: clinic ? '클리닉' : card.querySelector('h3 strong').textContent,
      grade: clinic ? '' : card.querySelector('h3 > span').textContent
    };
    teacherEvents.set(`${event.type}-${event.day}-${event.start}-${event.end}`, event);
  });
  renderTable(dialog.querySelector('[data-schedule-panel="teacher"] table'), [...teacherEvents.values()], minutes('09:30'), minutes('21:30'));

  const schoolEvents = {
    daeil: [
      { day: 2, start: '18:00', end: '21:30', type: 'daeil', title: '대일고', grade: '1학년' },
      { day: 2, start: '17:00', end: '18:00', type: 'clinic', title: '클리닉' },
      { day: 3, start: '18:30', end: '22:00', type: 'subject', teacher: '김형진T', title: '통합과학' },
      { day: 6, start: '14:00', end: '17:00', type: 'clinic', title: '클리닉' },
      { day: 6, start: '18:00', end: '21:30', type: 'daeil', title: '대일고', grade: '1학년' },
      { day: 7, start: '09:30', end: '13:00', type: 'subject', teacher: '김도윤T', title: '영어' },
      { day: 7, start: '14:00', end: '17:00', type: 'subject', teacher: '진수빈T', title: '국어' }
    ],
    gwanak: [
      { day: 2, start: '18:30', end: '22:00', type: 'subject', teacher: '김형진T', title: '통합과학' },
      { day: 4, start: '17:00', end: '18:00', type: 'clinic', title: '클리닉' },
      { day: 4, start: '18:00', end: '21:30', type: 'gwanak', title: '관악고', grade: '1학년' },
      { day: 6, start: '09:30', end: '13:00', type: 'gwanak', title: '관악고', grade: '1학년' },
      { day: 6, start: '14:00', end: '17:00', type: 'clinic', title: '클리닉' },
      { day: 6, start: '18:00', end: '21:00', type: 'subject', teacher: '김소윤T', title: '국어' },
      { day: 7, start: '14:00', end: '17:00', type: 'subject', teacher: '서지혜T', title: '영어' }
    ]
  };
  Object.entries(schoolEvents).forEach(([school, events]) => {
    renderTable(
      dialog.querySelector(`[data-schedule-panel="${school}"] table`),
      events.map((event) => ({ ...event, start: minutes(event.start), end: minutes(event.end) })),
      minutes('08:30'), minutes('22:00')
    );
  });

  const tabs = [...dialog.querySelectorAll('[role="tab"][data-schedule-view]')];
  const panels = [...dialog.querySelectorAll('[role="tabpanel"][data-schedule-panel]')];
  function selectView(tab, moveFocus = false) {
    const view = tab.dataset.scheduleView;
    tabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => { panel.hidden = panel.dataset.schedulePanel !== view; });
    if (moveFocus) tab.focus();
    dialog.scrollTop = 0;
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectView(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = index;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      selectView(tabs[nextIndex], true);
    });
  });

  trigger.addEventListener('click', () => {
    selectView(tabs[0]);
    dialog.showModal();
    dialog.scrollTop = 0;
  });
  dialog.querySelector('.schedule-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
})();
