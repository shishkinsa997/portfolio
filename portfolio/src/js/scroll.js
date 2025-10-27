export function scrollDown() {
    const scrollButton = document.querySelector('.scroll');
    const about = document.getElementById('about');

    scrollButton.addEventListener('click', () => {
        about?.scrollIntoView({ behavior: 'smooth' });
    });
}