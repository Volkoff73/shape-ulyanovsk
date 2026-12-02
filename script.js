document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuToggle && mobileMenu) {
    const toggleMenu = (open) => {
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.hidden = !open;
    };

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      toggleMenu(!isExpanded);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
  }

  // Directions filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const directionRows = document.querySelectorAll('.direction-row');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.filter;

      filterBtns.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
      });

      directionRows.forEach((row) => {
        const match = target === 'all' || row.dataset.category === target;
        row.hidden = !match;
      });
    });
  });

  // Plan & program selection into booking form
  const planSelect = document.getElementById('client-plan');
  const bookingSection = document.getElementById('booking');
  const nameInput = document.getElementById('client-name');

  const selectAndScroll = (value) => {
    if (planSelect && value) {
      const optionExists = Array.from(planSelect.options).some((opt) => opt.value === value);
      if (optionExists) {
        planSelect.value = value;
      }
    }
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
    if (nameInput) {
      setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
    }
  };

  document.querySelectorAll('.select-plan').forEach((btn) => {
    btn.addEventListener('click', () => selectAndScroll(btn.dataset.plan));
  });

  document.querySelectorAll('[data-select-option]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      selectAndScroll(link.dataset.selectOption);
    });
  });

  // Booking form validation and confirmation
  const form = document.getElementById('booking-form');
  const phoneInput = document.getElementById('client-phone');
  const errorName = document.getElementById('error-name');
  const errorPhone = document.getElementById('error-phone');
  const successBox = document.getElementById('form-success');
  const successText = document.getElementById('form-success-text');
  const resetBtn = document.getElementById('reset-form-btn');

  if (form && nameInput && phoneInput && successBox && successText) {
    const clearErrors = () => {
      nameInput.classList.remove('is-invalid');
      phoneInput.classList.remove('is-invalid');
      errorName.textContent = '';
      errorPhone.textContent = '';
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      clearErrors();

      const nameVal = nameInput.value.trim();
      const phoneVal = phoneInput.value.trim();
      const digitsOnly = phoneVal.replace(/\D/g, '');
      let valid = true;

      if (nameVal.length < 2) {
        nameInput.classList.add('is-invalid');
        errorName.textContent = 'Пожалуйста, укажите ваше имя.';
        valid = false;
      }

      if (digitsOnly.length < 10) {
        phoneInput.classList.add('is-invalid');
        errorPhone.textContent = 'Введите корректный номер телефона (от 10 цифр).';
        valid = false;
      }

      if (!valid) {
        return;
      }

      const selectedPlan = planSelect ? planSelect.value : 'Пробное занятие (−50%)';
      const contactMethod = form.querySelector('input[name="contactMethod"]:checked')?.value || 'Позвонить';

      successText.textContent = `${nameVal}, заявка на «${selectedPlan}» принята (предпочтительный способ связи: ${contactMethod.toLowerCase()}). Для быстрой записи вы также можете позвонить по номеру +7 (902) 126-98-55 или написать в сообщество ВКонтакте.`;
      form.hidden = true;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        clearErrors();
        successBox.hidden = true;
        form.hidden = false;
      });
    }
  }
});
