import '../styles/main.scss';
import 'swiper/css';
import 'swiper/css/pagination';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

const burger = document.getElementById("burger");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-btn");
const backdrop = document.getElementById("modal-backdrop");

function openSidebar() {
    modal.classList.add("isModalOpened");
    backdrop.classList.add("modal-backdrop-open");
}

burger.addEventListener("click", openSidebar);

const headerActionBtns = document.querySelectorAll('.header__action--tablet');
headerActionBtns.forEach(btn => {
    btn.addEventListener("click", openSidebar);
});

// Логика закрытия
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

const swiperContainer = document.querySelector('.brands.swiper');

if (swiperContainer) {
  const swiper = new Swiper('.brands.swiper', {
    modules: [Pagination],
    slidesPerView: 1.2,
    spaceBetween: 16,
    observer: true,
    observeParents: true,
    breakpoints: {
      768: {
        enabled: false,
      },
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
  });

  const toggleBtn = document.querySelector('.brands-toggle');
  const brandsContainer = document.querySelector('.brands');
  const toggleText = toggleBtn.querySelector('.brands-toggle__text');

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

      if (swiper && swiper.enabled) {
        swiper.update();
      }
    });
  }
}

const readMoreBtn = document.querySelector('.services__more');
const hiddenText = document.querySelector('.services__text--desktop');
const readMoreText = document.querySelector('.services__more-text');

if (readMoreBtn && hiddenText) {
  readMoreBtn.addEventListener('click', () => {
    hiddenText.classList.toggle('is-visible');
    readMoreBtn.classList.toggle('is-expanded');

    if (hiddenText.classList.contains('is-visible')) {
      readMoreText.textContent = 'Скрыть';
    } else {
      readMoreText.textContent = 'Читать далее';
    }
  });
}

const langBtns = document.querySelectorAll('.lang-btn');

langBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    langBtns.forEach(b => b.classList.remove('active'));

    btn.classList.add('active');
  });
});
