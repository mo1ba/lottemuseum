// 페이지 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {

var swiper = new Swiper(".mainSwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  loop: true, // 루프 기능
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    bulletClass: "custom-bullet",
    bulletActiveClass: "custom-bullet-active"
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
});

// 페이지 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
  
  // 한화 REIT 투자자산 슬라이더 초기화
  const investmentSwiper = new Swiper('.investment-swiper', {
    // 기본 설정
    slidesPerView: 4,
    spaceBetween: 10,
    loop: true,
    centeredSlides: false,
    
      loop: true, // 루프 기능
      
    // 자동 재생
    autoplay: {
      delay: 1000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
  
  // 터치/드래그 설정
  touchRatio: 1,
  simulateTouch: true,
  grabCursor: true,
  touchEventsTarget: 'container',
  
  // 효과 설정
  speed: 800,
  effect: 'slide',
  
  // 키보드 네비게이션 (선택사항)
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  
  // 마우스휠 스크롤 (선택사항)
  mousewheel: {
    enabled: false, // 필요시 true로 변경
  },
  
  // 네비게이션 (숨겨도 기능은 유지)
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
  // 반응형 설정 (순서 수정 - 작은 화면부터)
  breakpoints: {
    // 태블릿 (640px ~ 767px)
    640: {
      slidesPerView: 2,
      spaceBetween: 10,
      centeredSlides: true,
    },
    
    // 데스크톱 (1024px 이상)
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
      centeredSlides: false,
    },

    // 대형 화면 (1200px 이상)
    1200: {
      spaceBetween: 40
    }
  },
});

});