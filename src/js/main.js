import 'swiper/css';
import 'swiper/css/pagination';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

import '../styles/main.scss';

const burger = document.getElementById("burger");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-btn");
const backdrop = document.getElementById("modal-backdrop");

function openSidebar() {
    modal.classList.add("isModalOpened");
    backdrop.classList.add("modal-backdrop-open");
}

burger.addEventListener("click", openSidebar);

const headerActionBtns = document.querySelectorAll('.header__action--tablet:not([data-modal-open])');
headerActionBtns.forEach(btn => {
    btn.addEventListener("click", openSidebar);
});

closeBtn.addEventListener("click", () => {
    modal.classList.remove("isModalOpened");
    backdrop.classList.remove("modal-backdrop-open");
});

backdrop.addEventListener("click", () => {
    modal.classList.remove("isModalOpened");
    backdrop.classList.remove("modal-backdrop-open");
});

const menuItems = document.querySelectorAll('.sidebar__item');
menuItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    menuItems.forEach(el => el.classList.remove('active'));
    item.classList.add('active');
  });
});

const tabs = document.querySelectorAll('.tabs__item');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('tabs__item--active'));
    tab.classList.add('tabs__item--active');
  });
});

let brandsSwiper = null;
let equipmentSwiper = null;
let pricesSwiper = null;

if (window.innerWidth < 768) {

  brandsSwiper = new Swiper('.brands.swiper', {
    modules: [Pagination],
    slidesPerView: 1.25,
    spaceBetween: 16,
    observer: true,
    observeParents: true,
    pagination: {
      el: '.brands .swiper-pagination',
      clickable: true,
    },
  });

  equipmentSwiper = new Swiper('.equipment__slider', {
    modules: [Pagination],
    slidesPerView: 1.25,
    spaceBetween: 16,
    observer: true,
    observeParents: true,
    pagination: {
      el: '.equipment__pagination',
      clickable: true,
    },
  });

  pricesSwiper = new Swiper('.prices__slider', {
    modules: [Pagination],
    slidesPerView: 'auto',
    spaceBetween: 16,
    slidesOffsetBefore: 8,
    slidesOffsetAfter: 8,
    observer: true,
    observeParents: true,
    pagination: {
      el: '.prices__pagination',
      clickable: true,
    },
  });
}

const toggleBtn = document.querySelector('.brands-toggle');
const brandsContainer = document.querySelector('.brands');
const toggleText = toggleBtn ? toggleBtn.querySelector('.brands-toggle__text') : null;

if (toggleBtn && brandsContainer) {
  toggleBtn.addEventListener('click', () => {
    const isExpanded = brandsContainer.classList.contains('brands--expanded');

    if (!isExpanded) {
      brandsContainer.classList.add('brands--expanded');
      toggleBtn.classList.add('brands-toggle--expanded');
      toggleText.textContent = toggleBtn.dataset.textHide;
    } else {
      brandsContainer.classList.remove('brands--expanded');
      toggleBtn.classList.remove('brands-toggle--expanded');
      toggleText.textContent = toggleBtn.dataset.textShow;
    }

    if (brandsSwiper) {
      brandsSwiper.update();
    }
  });
}

const equipmentToggle = document.querySelector('.equipment-toggle');
const equipmentList = document.querySelector('.equipment__list');

if (equipmentToggle && equipmentList) {
  equipmentToggle.addEventListener('click', () => {
    const isExpanded = equipmentList.classList.contains('is-expanded');

    equipmentList.classList.toggle('is-expanded');
    equipmentToggle.classList.toggle('equipment-toggle--expanded');

    const textSpan = equipmentToggle.querySelector('.equipment-toggle__text');

    if (isExpanded) {
      textSpan.textContent = equipmentToggle.dataset.textShow || 'Показать все';
    } else {
      textSpan.textContent = equipmentToggle.dataset.textHide || 'Скрыть';
    }

    if (equipmentSwiper) {
      equipmentSwiper.update();
    }
  });
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea';
let activeModal = null;
let lastTrigger = null;

function openModal(name, trigger) {
  const target = document.getElementById(`modal-${name}`);
  if (!target) return;

  activeModal = target;
  lastTrigger = trigger;

  target.classList.add('modal--state--open');
  target.setAttribute('aria-hidden', 'false');
  document.body.classList.add('body--scroll--locked');

  const firstField = target.querySelector('.modal__input');
  if (firstField) firstField.focus({ preventScroll: true });
}

function closeModal() {
  if (!activeModal) return;

  activeModal.classList.remove('modal--state--open');
  activeModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('body--scroll--locked');

  if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  activeModal = null;
  lastTrigger = null;
}

document.querySelectorAll('[data-modal-open]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(btn.dataset.modalOpen, btn));
});

document.querySelectorAll('[data-modal-close]').forEach((el) => {
  el.addEventListener('click', closeModal);
});

document.addEventListener('keydown', (e) => {
  if (!activeModal) return;

  if (e.key === 'Escape') {
    closeModal();
    return;
  }

  if (e.key === 'Tab') {
    const items = activeModal.querySelectorAll(FOCUSABLE);
    const first = items[0];
    const last = items[items.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

document.querySelectorAll('.modal__form').forEach((form) => {
  const phoneInput = form.querySelector('.modal__input--type--phone');

  phoneInput.addEventListener('input', () => {
    phoneInput.value = phoneInput.value.replace(/[^\d+()\s-]/g, '');
    phoneInput.classList.remove('modal__input--invalid');
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const phoneDigits = phoneInput.value.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      phoneInput.classList.add('modal__input--invalid');
      phoneInput.focus();
      return;
    }

    form.reset();
    closeModal();
  });
});

const servicesMore = document.querySelector('.services__more');
const servicesTabletText = document.querySelector('.services__text--tablet');
const servicesDesktopText = document.querySelector('.services__text--desktop');

if (servicesMore && servicesTabletText && servicesDesktopText) {
  const servicesMoreText = servicesMore.querySelector('.services__more-text');

  const toggleServicesText = () => {
    const isExpanded = servicesMore.classList.toggle('is-expanded');

    servicesTabletText.classList.toggle('is-visible', isExpanded);
    servicesDesktopText.classList.toggle('is-visible', isExpanded);
    servicesMore.setAttribute('aria-expanded', String(isExpanded));
    servicesMoreText.textContent = isExpanded
      ? servicesMore.dataset.textHide
      : servicesMore.dataset.textShow;
  };

  servicesMore.addEventListener('click', toggleServicesText);
}

const langButtons = document.querySelectorAll('.lang-btn');

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    langButtons.forEach((el) => el.classList.remove('active'));
    btn.classList.add('active');
  });
});
