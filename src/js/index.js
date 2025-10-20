import Swiper from 'swiper/bundle';

// import styles bundle
import 'swiper/css/bundle';

const swiper = new Swiper(".mySwiper", {
    spaceBetween: 30,
    centeredSlides: true,
    loop: true,
    speed: 2000,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }

});
const reviewsSwiper = new Swiper(".reviews-swiper", {
    loop: true,
    speed: 1000,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    slidesPerView: 5,

});

const headingSwiper = new Swiper(".heading-swiper", {
    loop: true,
    speed: 1000,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    slidesPerView: 2,
});
const benefitsSwiper = new Swiper(".benefits-swiper", {

    slidesPerView: 4,
    spaceBetween: 30,
    speed: 1000,
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

});


import mobileNav from './modules/mobile-nav.js';
mobileNav();



// import isAvifWebp from 'avif-webp-checker';
// isAvifWebp({ mode: 'webp' });
