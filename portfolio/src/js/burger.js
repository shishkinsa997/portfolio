export function burgerMenu() {
document.addEventListener('DOMContentLoaded', function() {
    const toggle = document.getElementById('burger-toggle');
    const menu = document.querySelector('menu');
    const htmlElement = document.documentElement;

        const closeMenu = () => {
            toggle.checked = false;
            htmlElement.style.overflowY = 'scroll';
            htmlElement.classList.remove('no-scroll');
        };

        const handleDocumentClick = (event) => {
            if (toggle.checked) {
                closeMenu();
                document.removeEventListener('click', handleDocumentClick);
                console.log('clicked');
            }
        };

    toggle.addEventListener('change', () => {
        if (toggle.checked) {
            htmlElement.style.overflowY = 'hidden'; htmlElement.classList.add('no-scroll');
            setTimeout(() => {
                document.addEventListener('click', handleDocumentClick);
                console.log('checked');
            }, 10);

        } else {
            htmlElement.style.overflowY = 'scroll'; htmlElement.classList.remove('no-scroll');
            document.removeEventListener('click', handleDocumentClick);
            console.log('unchecked');
        }
    })
})
};