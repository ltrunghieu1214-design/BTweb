document.addEventListener('DOMContentLoaded', function () {
    // === LOGIC CHO MODAL (POPUP ĐIỀN THÔNG TIN) ===
    const btnAuth = document.getElementById('btnAuth');
    const modalOverlay = document.getElementById('authModal');
    const closeModal = document.getElementById('closeModal');
    const authForm = document.getElementById('authForm');

    // Mở popup
    btnAuth.addEventListener('click', function () {
        modalOverlay.classList.add('show');
    });

    // Đóng popup bằng nút X
    closeModal.addEventListener('click', function () {
        modalOverlay.classList.remove('show');
    });

    // Đóng popup khi bấm ra ngoài khung
    window.addEventListener('click', function (event) {
        if (event.target === modalOverlay) {
            modalOverlay.classList.remove('show');
        }
    });

    // Xử lý khi submit form
    authForm.addEventListener('submit', function (event) {
        event.preventDefault();
        alert('Cảm ơn bạn! Thông tin của bạn đã được ghi nhận. Chúng tôi sẽ liên hệ lại sớm nhất.');
        modalOverlay.classList.remove('show');
        authForm.reset(); // Làm trống form sau khi gửi
    });

    // === LOGIC CHO CAROUSEL (SLIDE ẢNH) ===
    let slideIndex = 0;
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const totalSlides = slides.length;

    // Cập nhật giao diện slide
    function updateCarousel() {
        track.style.transform = `translateX(-${slideIndex * 100}%)`;
        indicators.forEach(ind => ind.classList.remove('active'));
        indicators[slideIndex].classList.add('active');
    }

    // Chuyển tới slide kế/trước
    function moveSlide(step) {
        slideIndex += step;
        if (slideIndex < 0) {
            slideIndex = totalSlides - 1;
        } else if (slideIndex >= totalSlides) {
            slideIndex = 0;
        }
        updateCarousel();
    }

    // Chuyển tới slide cụ thể khi bấm vào chấm tròn
    function currentSlide(index) {
        slideIndex = parseInt(index);
        updateCarousel();
    }

    // Gắn sự kiện cho nút slide
    btnPrev.addEventListener('click', () => moveSlide(-1));
    btnNext.addEventListener('click', () => moveSlide(1));

    // Gắn sự kiện cho các chấm tròn
    indicators.forEach(indicator => {
        indicator.addEventListener('click', function () {
            currentSlide(this.getAttribute('data-slide'));
        });
    });

    // Tự động đổi ảnh mỗi 5 giây
    setInterval(() => {
        moveSlide(1);
    }, 5000);
});
