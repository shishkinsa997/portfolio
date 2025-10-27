export function setupPackagesHover() {
document.addEventListener('DOMContentLoaded', function() {

    const pack = document.querySelectorAll('.package');

    pack.forEach(details => {
        const button = details.querySelector('.package button');
        const label = details.querySelector('.package button span');

        details.addEventListener('mouseover', () => {
            details.style.border = '1px solid #FF3C3C';
            label.style.color = '#222';
            button.style.boxShadow = 'inset 380px 0 0 0 #FF3C3C';
        });

        details.addEventListener('mouseleave', () => {
            details.style.border = '1px solid #222';
            label.style.color = '#fff';
            button.style.boxShadow = 'none';
    });
    });
})}