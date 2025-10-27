export function setupForm() {
document.addEventListener('DOMContentLoaded', function() {
    const formOverlay = document.getElementById("overlay");
    const formClose = document.getElementById("overlay-close");
    const btnBook = document.querySelectorAll(".book-btn");
    const btnSubmit = document.querySelectorAll(".submit-btn");
    const header = document.querySelector(".header");

    const openMenu = () => {
        formOverlay.style.left = "0px";
        document.body.style.overflow = "hidden";
    };

    const closeMenu = () => {
        formOverlay.style.left = "-200%";
        document.body.style.overflow = "scroll"
    };

    btnBook.forEach(btn => {
        btn.addEventListener("click", () => {
            openMenu();
            formOverlay.classList.add("opened");
        });
    })

    formClose.addEventListener("click", () => {
        closeMenu();
        formOverlay.classList.remove("opened");
    });

    btnSubmit.forEach(btn => {
        btn.addEventListener("click", () => {
            closeMenu();
            formOverlay.classList.remove("opened");
            header?.scrollIntoView({ behavior: 'smooth' });
        });
    })
})}