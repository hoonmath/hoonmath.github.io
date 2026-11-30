(() => {
  'use strict';
  if (!document.documentElement.classList.contains('mobile-view')) return;
  const care = document.querySelector('#care');
  const previousExplorer = care?.querySelector('.care-explorer');
  if (!previousExplorer) return;

  // Only the explicit mobile layout gets this overview. The desktop explorer stays intact.
  const features = [
    {
      id: 'review', title: '복습영상', side: 'right', row: 2,
      description: '매 회차 수업 영상을 다시 보며 개념과 풀이 과정을 복습합니다. 이해가 부족했던 부분을 반복해서 확인하고, 자신의 학습 속도에 맞춰 수업 내용을 정리할 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-lecture.png', alt: '최서훈T 복습 강의 화면' }, { src: 'assets/images/care/care-07.png', alt: '회차별 복습영상과 시청 기록' }],
      lecture: { src: 'assets/images/care/mobile-care-lecture.png', alt: '최서훈T 복습 강의 화면' }
    },
    {
      id: 'resources', title: '자료실', side: 'left', row: 3,
      description: '반별 수업 자료와 과제, 추가 학습 자료를 한곳에서 확인합니다. 필요한 자료를 찾아 수업 준비와 복습에 활용할 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-resources.png', alt: '자료실의 기출 문제와 학습 자료 목록' }]
    },
    {
      id: 'notices', title: '공지사항', side: 'left', row: 2,
      description: '수업 일정과 보강, 과제·시험 안내를 확인합니다. 학생과 학부모님 모두 수업에 필요한 공지 내용을 언제든지 살펴볼 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-notices.png', alt: '강의 공지와 보강 수업 안내' }, { src: 'assets/images/care/mobile-care-homework.png', alt: '과제 안내와 추가 과제 공지' }]
    },
    {
      id: 'tests', title: 'TEST 누적관리', side: 'left', row: 1,
      description: '회차별 테스트 성적과 누적 성적의 흐름을 확인합니다. 테스트별 점수와 학습 변화를 함께 살펴보고, 다음 학습에서 보완할 내용을 점검할 수 있습니다.',
      images: [{ src: 'assets/images/care/care-01.png', alt: '주간·데일리 테스트와 과제 성적' }]
    },
    {
      id: 'questions', title: '온라인 질의응답', side: 'right', row: 3,
      description: '공부하다 막히는 문제는 시간에 구애받지 않고 질문을 남길 수 있습니다. 질문과 선생님의 답변을 다시 확인하며 이해가 부족한 부분을 보완합니다.',
      images: [{ src: 'assets/images/care/mobile-care-questions.png', alt: '온라인 질의응답 목록' }]
    },
    {
      id: 'consultation', title: '상담예약', side: 'right', row: 1,
      description: '상담 가능한 날짜와 시간을 확인하고 예약합니다. 학생의 현재 학습 상태와 목표, 반 선택 등 궁금한 내용을 상담으로 이어갈 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-consultation.png', alt: '상담 예약 날짜와 시간 확인' }]
    }
  ];
  features.sort((a, b) => a.row - b.row || (a.side === b.side ? 0 : a.side === 'left' ? -1 : 1));
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const makeImage = ({ src, alt }) => {
    const img = element('img');
    img.src = src;
    img.alt = alt;
    img.loading = 'lazy';
    return img;
  };
  const modal = element('dialog', 'mobile-care-dialog');
  modal.id = 'mobile-care-dialog';
  modal.setAttribute('aria-labelledby', 'mobile-care-dialog-title');
  modal.setAttribute('aria-describedby', 'mobile-care-dialog-description');
  const modalHeader = element('div', 'mobile-care-dialog-header');
  const modalTitle = element('h2');
  modalTitle.id = 'mobile-care-dialog-title';
  const close = element('button', 'mobile-care-dialog-close', '닫기');
  close.type = 'button';
  close.setAttribute('aria-label', '학습관리 기능 설명 닫기');
  modalHeader.append(modalTitle, close);
  const description = element('p', 'mobile-care-dialog-description');
  description.id = 'mobile-care-dialog-description';
  const figure = element('figure', 'mobile-care-dialog-figure');
  const galleryImage = element('img');
  const caption = element('figcaption');
  figure.append(galleryImage, caption);
  const controls = element('div', 'mobile-care-dialog-controls');
  const previous = element('button', '', '이전');
  const next = element('button', '', '다음');
  previous.type = next.type = 'button';
  const location = element('span');
  location.setAttribute('aria-live', 'polite');
  controls.append(previous, location, next);
  modal.append(modalHeader, description, figure, controls);
  document.body.append(modal);
  let opener = null;
  let currentFeature = null;
  let currentImage = 0;
  const renderImage = () => {
    const asset = currentFeature.images[currentImage];
    galleryImage.src = asset.src;
    galleryImage.alt = caption.textContent = asset.alt;
    figure.classList.toggle('is-lecture', currentFeature.id === 'review' && !!currentFeature.lecture && currentImage === 0);
    controls.hidden = currentFeature.images.length < 2;
    location.textContent = `${currentImage + 1} / ${currentFeature.images.length}`;
  };
  const openFeature = (feature, button) => {
    opener = button;
    currentFeature = feature;
    currentImage = 0;
    modalTitle.textContent = feature.title;
    description.textContent = feature.description;
    renderImage();
    modal.showModal();
    modal.scrollTop = 0;
  };
  const move = (direction) => {
    currentImage = (currentImage + direction + currentFeature.images.length) % currentFeature.images.length;
    renderImage();
  };
  close.addEventListener('click', () => modal.close());
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  });
  modal.addEventListener('click', (event) => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
  modal.addEventListener('close', () => opener?.focus({ preventScroll: true }));
  const board = element('div', 'mobile-care-overview');
  board.setAttribute('role', 'group');
  board.setAttribute('aria-label', '누적관리시스템 여섯 가지 기능');
  const phoneButton = element('button', 'mobile-care-main-phone');
  phoneButton.type = 'button';
  phoneButton.setAttribute('aria-label', '누적관리시스템 첫 화면 확대');
  phoneButton.setAttribute('aria-haspopup', 'dialog');
  phoneButton.setAttribute('aria-controls', modal.id);
  phoneButton.append(makeImage({ src: 'assets/images/care/mobile-care-dashboard.png', alt: '성적 추이, 강의 공지, 강의 자료와 영상이 모인 관리시스템 첫 화면' }));
  phoneButton.addEventListener('click', () => openFeature({
    id: 'home', title: '누적관리시스템', description: '학생과 학부모님 모두 관리시스템에서 학습 현황을 확인할 수 있습니다. 주변의 기능 탭을 누르면 각 기능의 화면과 설명을 볼 수 있습니다.',
    images: [{ src: 'assets/images/care/mobile-care-dashboard.png', alt: '누적관리시스템 첫 화면' }]
  }, phoneButton));
  board.append(phoneButton);
  const svgNamespace = 'http://www.w3.org/2000/svg';
  const connectors = document.createElementNS(svgNamespace, 'svg');
  connectors.classList.add('mobile-care-connectors');
  connectors.setAttribute('aria-hidden', 'true');
  connectors.setAttribute('focusable', 'false');
  board.append(connectors);
  features.forEach((feature) => {
    const button = element('button', `mobile-care-feature is-${feature.side} feature-${feature.id}`);
    button.type = 'button';
    button.dataset.careFeature = feature.id;
    button.style.gridRow = String(feature.row);
    button.setAttribute('aria-label', `${feature.title} 설명 보기`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', modal.id);
    const label = element('span', 'mobile-care-feature-label');
    const words = feature.id === 'questions' ? ['온라인', '질의응답'] : feature.id === 'tests' ? ['TEST', '누적관리'] : [feature.title];
    words.forEach((word) => label.append(element('span', '', word)));
    const thumb = element('span', `mobile-care-feature-thumb${feature.id === 'review' ? ' is-tablet' : ''}`);
    const img = makeImage(feature.lecture || feature.images[0]);
    img.alt = '';
    thumb.append(img);
    button.append(label, thumb);
    button.addEventListener('click', () => openFeature(feature, button));
    board.append(button);
  });
  const overview = element('div', 'mobile-care-map');
  overview.append(board, element('p', 'mobile-care-map-hint', '각 기능을 눌러 화면과 설명을 확인하세요.'));
  previousExplorer.replaceWith(overview);
  // Place the visual map first, keeping the original login instructions below it.
  care.querySelector('#care-title').after(overview);

  // Coordinates identify actual controls in the supplied 331 x 652 dashboard image.
  // Re-measure after layout changes so the lines follow the same controls on every screen.
  const screenTargets = {
    tests: [0.25, 0.54], consultation: [0.78, 0.35],
    notices: [0.25, 0.65], review: [0.76, 0.70],
    resources: [0.50, 0.70], questions: [0.50, 0.815]
  };
  const renderConnectors = () => {
    const bounds = board.getBoundingClientRect();
    const phone = phoneButton.querySelector('img').getBoundingClientRect();
    if (!bounds.width || !phone.width || !phone.height) return;
    connectors.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    const shapes = [];
    features.forEach((feature) => {
      const button = board.querySelector(`[data-care-feature="${feature.id}"]`);
      const label = button.querySelector('.mobile-care-feature-label').getBoundingClientRect();
      const column = button.getBoundingClientRect();
      const left = feature.side === 'left';
      const fromX = (left ? label.right + 3 : label.left - 3) - bounds.left;
      const fromY = label.top + label.height / 2 - bounds.top;
      const [x, y] = screenTargets[feature.id];
      const targetX = phone.left + phone.width * x - bounds.left;
      const targetY = phone.top + phone.height * y - bounds.top;
      const gap = left ? phone.left - column.right : column.left - phone.right;
      const lane = feature.row === 1 ? 0.25 : feature.row === 2 ? 0.55 : 0.8;
      const gutterX = (left ? column.right + gap * lane : column.left - gap * lane) - bounds.left;
      const points = [[fromX, fromY], [gutterX, fromY]];
      // Enter central controls from the empty strip beneath them, avoiding adjacent cards.
      if (feature.id === 'resources' || feature.id === 'questions') {
        const approachY = phone.top + phone.height * (feature.id === 'resources' ? 0.755 : 0.855) - bounds.top;
        points.push([gutterX, approachY], [targetX, approachY], [targetX, targetY]);
      } else {
        points.push([gutterX, targetY], [targetX, targetY]);
      }
      const line = document.createElementNS(svgNamespace, 'polyline');
      line.dataset.careConnector = feature.id;
      line.setAttribute('points', points.map((point) => point.join(',')).join(' '));
      const dot = document.createElementNS(svgNamespace, 'circle');
      dot.dataset.careTarget = feature.id;
      dot.setAttribute('cx', targetX);
      dot.setAttribute('cy', targetY);
      dot.setAttribute('r', '2');
      shapes.push(line, dot);
    });
    connectors.replaceChildren(...shapes);
  };
  let pendingFrame = 0;
  const scheduleConnectors = () => {
    cancelAnimationFrame(pendingFrame);
    pendingFrame = requestAnimationFrame(renderConnectors);
  };
  const observer = new ResizeObserver(scheduleConnectors);
  observer.observe(board);
  observer.observe(phoneButton);
  board.querySelectorAll('.mobile-care-feature').forEach((button) => observer.observe(button));
  board.querySelectorAll('img').forEach((img) => img.addEventListener('load', scheduleConnectors));
  document.fonts.ready.then(scheduleConnectors);
  scheduleConnectors();
})();
