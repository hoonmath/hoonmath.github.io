(() => {
  'use strict';
  if (!document.documentElement.classList.contains('mobile-view')) return;
  const care = document.querySelector('#care');
  const previousExplorer = care?.querySelector('.care-explorer');
  if (!previousExplorer) return;

  // Only the explicit mobile layout gets this overview. The desktop explorer stays intact.
  const features = [
    {
      id: 'review', title: '복습영상', side: 'left', row: 1,
      description: '매 회차 수업 영상을 다시 보며 개념과 풀이 과정을 복습합니다. 이해가 부족했던 부분을 반복해서 확인하고, 자신의 학습 속도에 맞춰 수업 내용을 정리할 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-lecture.png', alt: '최서훈T 복습 강의 화면' }, { src: 'assets/images/care/care-07.png', alt: '회차별 복습영상과 시청 기록' }],
      lecture: { src: 'assets/images/care/mobile-care-lecture.png', alt: '최서훈T 복습 강의 화면' }
    },
    {
      id: 'resources', title: '자료실', side: 'left', row: 2,
      description: '반별 수업 자료와 과제, 추가 학습 자료를 한곳에서 확인합니다. 필요한 자료를 찾아 수업 준비와 복습에 활용할 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-resources.png', alt: '자료실의 기출 문제와 학습 자료 목록' }]
    },
    {
      id: 'notices', title: '공지사항', side: 'left', row: 3,
      description: '수업 일정과 보강, 과제·시험 안내를 확인합니다. 학생과 학부모님 모두 수업에 필요한 공지 내용을 언제든지 살펴볼 수 있습니다.',
      images: [{ src: 'assets/images/care/mobile-care-notices.png', alt: '강의 공지와 보강 수업 안내' }, { src: 'assets/images/care/care-06.png', alt: '과제 안내 상세 화면' }]
    },
    {
      id: 'tests', title: 'TEST 누적관리', side: 'right', row: 1,
      description: '회차별 테스트 성적과 누적 성적의 흐름을 확인합니다. 테스트별 점수와 학습 변화를 함께 살펴보고, 다음 학습에서 보완할 내용을 점검할 수 있습니다.',
      images: [{ src: 'assets/images/care/care-01.png', alt: '주간·데일리 테스트와 과제 성적' }, { src: 'assets/images/care/care-02.png', alt: '누적 성적 추이와 학습 현황' }]
    },
    {
      id: 'questions', title: '24시간 온라인질의응답', side: 'right', row: 2,
      description: '공부하다 막히는 문제는 시간에 구애받지 않고 질문을 남길 수 있습니다. 질문과 선생님의 답변을 다시 확인하며 이해가 부족한 부분을 보완합니다.',
      images: [{ src: 'assets/images/care/mobile-care-questions.png', alt: '온라인 질의응답 목록' }, { src: 'assets/images/care/care-11.png', alt: '질문과 답변 상세 화면' }]
    },
    {
      id: 'consultation', title: '상담예약', side: 'right', row: 3,
      description: '상담 가능한 날짜와 시간을 확인하고 예약합니다. 학생의 현재 학습 상태와 목표, 반 선택 등 궁금한 내용을 상담으로 이어갈 수 있습니다.',
      images: [{ src: 'assets/images/care/care-09.png', alt: '상담 날짜·시간 및 예약 확인' }, { src: 'assets/images/care/care-08.png', alt: '상담 일정 선택' }]
    }
  ];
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
  features.forEach((feature) => {
    const button = element('button', `mobile-care-feature is-${feature.side} feature-${feature.id}`);
    button.type = 'button';
    button.dataset.careFeature = feature.id;
    button.style.gridRow = String(feature.row);
    button.setAttribute('aria-label', `${feature.title} 설명 보기`);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', modal.id);
    const label = element('span', 'mobile-care-feature-label');
    const words = feature.id === 'questions' ? ['24시간', '온라인 질의응답'] : feature.id === 'tests' ? ['TEST', '누적관리'] : [feature.title];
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
})();
