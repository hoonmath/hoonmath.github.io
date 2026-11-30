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
  // Use the class cards as the single source for the weekly overview, including shared clinics.
  const events = new Map();
  document.querySelectorAll('.class-times > [data-day]').forEach((entry) => {
    const card = entry.closest('.class-card');
    const clinic = entry.parentElement.dataset.scheduleType === 'clinic';
    const type = clinic ? 'clinic' : card.dataset.school;
    const event = {
      day: Number(entry.dataset.day), start: minutes(entry.dataset.start), end: minutes(entry.dataset.end), type,
      title: clinic ? '클리닉' : card.querySelector('h3 strong').textContent,
      grade: clinic ? '' : card.querySelector('h3 > span').textContent
    };
    events.set(`${type}-${event.day}-${event.start}-${event.end}`, event);
  });
  const firstTime = 9 * 60 + 30;
  const lastTime = 21 * 60 + 30;
  const weekdays = ['월', '화', '수', '목', '금', '토', '일'];
  const body = dialog.querySelector('tbody');
  const rows = document.createDocumentFragment();
  for (let time = firstTime; time < lastTime; time += 30) {
    const row = document.createElement('tr');
    const label = document.createElement('th');
    label.scope = 'row';
    label.className = 'schedule-axis';
    label.textContent = format(time);
    row.append(label);
    weekdays.forEach((day, index) => {
      const entries = [...events.values()].filter((event) => event.day === index + 1);
      if (entries.some((event) => event.start < time && time < event.end)) return;
      const cell = document.createElement('td');
      if (!entries.length) cell.className = 'schedule-empty';
      const event = entries.find((event) => event.start === time);
      if (event) {
        cell.rowSpan = (event.end - event.start) / 30;
        cell.className = `schedule-event schedule-event-${event.type}`;
        cell.dataset.day = String(event.day);
        cell.dataset.start = format(event.start);
        cell.dataset.end = format(event.end);
        cell.setAttribute('aria-label', `${day}요일 ${event.title} ${event.grade} ${format(event.start)}부터 ${format(event.end)}까지`);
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
  body.append(rows);
  trigger.addEventListener('click', () => {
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
