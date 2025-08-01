
const visual_list = new Swiper(".visual_list", {
    navigation: { //슬라이드 방향 버튼 생성 코드
        nextEl: ".swiper-button-next", //다음 슬라이드
        prevEl: ".swiper-button-prev", //이전 슬라이드 
    },
    pagination: { //아래쪽 페이지 위치 버튼 생성
        el: ".swiper-pagination",
        type: "fraction", //버튼 종류설정 < ' bullets ' , ' progressbar ' >
        clickable: true, //버튼 클릭여부
    },
    loop: true,
})

const system_list = new Swiper(".system_list", {
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    spaceBetween: 30,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        880: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3,
        },
    },
})














































