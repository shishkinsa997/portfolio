export function setupSlider() {
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelector('.slides');
    const nextBtn = document.querySelector('.slider-hover-right');
    const prevBtn = document.querySelector('.slider-hover-left');
    const rect = slides.getBoundingClientRect();
    const slidesWidth = slides.scrollWidth;
    const wrapperWidth = slides.parentElement.offsetWidth;
    const centerSlides = ( - slidesWidth + wrapperWidth) / 2;

    let translateX = centerSlides -20;
    let moveSpeed = 3;
    let moving = false;
    let direction = 0;
    updateSlider()
    function updateSlider() {
        if (translateX > 0) {
            translateX = 0;
        }
        if (translateX < centerSlides * 2) {
            translateX = centerSlides * 2;
        }
        slides.style.transform = `translateX(${translateX}px)`;
    }

    function animate() {
        if (!moving) return;
        translateX += direction * moveSpeed;
        // console.log(slidesWidth);
        // console.log(wrapperWidth);
        // console.log(window.innerWidth);
        updateSlider();
        requestAnimationFrame(animate);

    }

    prevBtn.addEventListener('mouseenter', () => {
        if (translateX > 0) return
        direction = 1;
        moving = true;
        animate();
    });

    nextBtn.addEventListener('mouseenter', () => {
        if (translateX < -5000) return
        direction = -1;
        moving = true;
        animate();
    });

    prevBtn.addEventListener('mouseleave', () => moving = false);
    nextBtn.addEventListener('mouseleave', () => moving = false);
    });
}
