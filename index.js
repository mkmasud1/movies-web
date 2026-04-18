  let header = document.querySelector('header');

  let menu = document.querySelector('#menu_icon');
  let navbar = document.querySelector('.navbar');


  window.addEventListener('scroll',() => {
    header.classList.toggle('shadow', window.scrollY > 0);
  });


  menu.onclick = () => {
    menu.classList.toggle('bx_menu');
    navbar.classList.toggle('active');
  };


  var swiper = new Swiper(".home", {
      spaceBetween: 30,
      centeredSlides: true,
      autoplay: {
        delay: 10000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
    });




$('.responsive').slick({
  dots: true,
  infinite: true,
  speed: 300,
  slidesToShow: 4,
  slidesToScroll: 2,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: true,
        dots: true
      }
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false
      }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false
      }
    }
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});





//      var swiper = new Swiper(".coming_container", {
//       spaceBetween: 20,
//       loop:true,
//       autoplay: {
//         delay: 55000,
//         disableOnInteraction: false,
// },
//       centeredSlides: true,
//       breakpoints:{
//         0:{
//           slidesPerView:2,
//         },
//         568:{
//           slidesPerView:3,
//         },
//         768:{
//           slidesPerView:4,
//         },
//         968:{
//           slidesPerView:5,
//         },
//         1068:{
//           slidesPerView:6,
//         },
        
//       },
// });