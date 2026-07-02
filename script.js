// ===== 마감 카운트다운 배너 =====
(function initCountdown() {
  const timerEl = document.getElementById('banner-timer');
  if (!timerEl) return;

  // 페이지 방문 시점 기준 24시간 카운트다운 (마감 임박 연출용)
  const STORAGE_KEY = 'aiprofit_deadline';
  let deadline = Number(localStorage.getItem(STORAGE_KEY));

  if (!deadline || deadline < Date.now()) {
    deadline = Date.now() + 24 * 60 * 60 * 1000;
    localStorage.setItem(STORAGE_KEY, String(deadline));
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function tick() {
    const remaining = deadline - Date.now();
    if (remaining <= 0) {
      timerEl.textContent = '00:00:00';
      return;
    }
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((remaining % (1000 * 60)) / 1000);
    timerEl.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  tick();
  setInterval(tick, 1000);
})();

// ===== FAQ 아코디언 =====
(function initFaq() {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      items.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
})();

// ===== 신청 폼 유효성 검사 & 제출 =====
(function initForm() {
  const form = document.getElementById('apply-form');
  if (!form) return;

  const successMessage = document.getElementById('success-message');

  const validators = {
    name: (value) => value.trim().length >= 2,
    phone: (value) => /^01[016789]-?\d{3,4}-?\d{4}$/.test(value.trim()),
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    agree: (checked) => checked === true,
  };

  const errorMessages = {
    name: '이름을 2자 이상 입력해주세요.',
    phone: '휴대폰 번호 형식을 확인해주세요. (예: 010-1234-5678)',
    email: '올바른 이메일 주소를 입력해주세요.',
    agree: '개인정보 수집 및 이용에 동의해주세요.',
  };

  function showError(field, message) {
    const errorEl = form.querySelector(`.error-msg[data-for="${field}"]`);
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors() {
    form.querySelectorAll('.error-msg').forEach((el) => {
      el.textContent = '';
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();

    const name = form.name.value;
    const phone = form.phone.value;
    const email = form.email.value;
    const agree = form.agree.checked;

    let isValid = true;

    if (!validators.name(name)) {
      showError('name', errorMessages.name);
      isValid = false;
    }
    if (!validators.phone(phone)) {
      showError('phone', errorMessages.phone);
      isValid = false;
    }
    if (!validators.email(email)) {
      showError('email', errorMessages.email);
      isValid = false;
    }
    if (!validators.agree(agree)) {
      showError('agree', errorMessages.agree);
      isValid = false;
    }

    if (!isValid) {
      form.querySelector('.error-msg:not(:empty)')?.closest('.form-row')
        ?.querySelector('input, select')?.focus();
      return;
    }

    // TODO: 실제 서비스 연동 시 이 부분을 백엔드 API(fetch) 또는
    // 구글폼/스프레드시트 연동 코드로 교체하세요.
    const submission = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      job: form.job.value,
      submittedAt: new Date().toISOString(),
    };

    console.log('신청 정보:', submission);

    form.hidden = true;
    successMessage.hidden = false;
    successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
})();

// ===== 헤더 스크롤 스타일 =====
(function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 4px 12px rgba(20, 18, 31, 0.06)';
    } else {
      header.style.boxShadow = 'none';
    }
  });
})();

// ===== 하단 고정 CTA: 신청 섹션 도달 시 숨기기 =====
(function initStickyCta() {
  const stickyCta = document.querySelector('.sticky-cta');
  const applySection = document.getElementById('apply');
  if (!stickyCta || !applySection || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      stickyCta.style.display = entry.isIntersecting ? 'none' : '';
    },
    { threshold: 0.15 }
  );

  observer.observe(applySection);
})();
