import '../styles/main.scss';
import 'swiper/css';
import 'swiper/css/pagination';
import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';

const burger = document.getElementById("burger");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close-btn");
const backdrop = document.getElementById("modal-backdrop");

burger.addEventListener("click", () => {
    modal.classList.add("isModalOpened");
    backdrop.classList.add("modal-backdrop-open");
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

const swiperContainer = document.querySelector('.brands.swiper');

if (swiperContainer) {
  const swiper = new Swiper('.brands.swiper', {
    modules: [Pagination],
    slidesPerView: 1.2, // <--- ИЗМЕНИЛИ ЗДЕСЬ (было 'auto')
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
