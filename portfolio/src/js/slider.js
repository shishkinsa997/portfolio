export function setupSlider() {
document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelector('.slides');
    const nextBtn = document.querySelector('.slider-hover-right');
    const prevBtn = document.querySelector('.slider-hover-left');
    const slidesWidth = slides.scrollWidth;
    const wrapperWidth = slides.parentElement.offsetWidth;
    const centerSlides = ( - slidesWidth + wrapperWidth) / 2;
    // const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    function isTouchDevice() {
        return 'ontouchstart' in window ||
            navigator.maxTouchPoints > 0 ||
            navigator.msMaxTouchPoints > 0;
    }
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

    const desk = () => {
        console.log('desk');
    }

    const mob = () => {
        console.log('mob');
    }


    const toLeft = () => {
        if (translateX > 0) return
        direction = 1;
        moving = true;
        animate();
    };

    const toRight = () => {
        if (translateX < -5000) return
        direction = -1;
        moving = true;
        animate();

    };

    const stopMove = () => moving = false;

    if (isTouchDevice) {
        prevBtn.addEventListener('touchstart', toLeft);
        nextBtn.addEventListener('touchstart', toRight);

        prevBtn.addEventListener('touchend', stopMove);
        prevBtn.addEventListener('touchcancel', stopMove);
        nextBtn.addEventListener('touchend', stopMove);
        nextBtn.addEventListener('touchcancel', stopMove);
    }
    if (!isTouchDevice) {
        prevBtn.addEventListener('mouseenter', toLeft);
        nextBtn.addEventListener('mouseenter', toRight);

        prevBtn.addEventListener('mouseleave', stopMove);
        nextBtn.addEventListener('mouseleave', stopMove);
    }
});
}
