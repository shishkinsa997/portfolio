export function setupAccordion() {
document.addEventListener('DOMContentLoaded', function() {
    const detailsElements = document.querySelectorAll('.faq-question');

    detailsElements.forEach(details => {
        const summary = details.querySelector('.faq-summary');
        const content = details.querySelector('.faq-text');
        const icon = details.querySelector('.faq-icon');

        content.style.overflow = 'hidden';
        if (details.open) {
            content.style.paddingBottom = '20px';
            content.style.height = 'auto';
            // icon.style.transform = 'scale(0)';
        } else {
            content.style.paddingBottom = '0px';
            content.style.height = '0px';
            // icon.style.transform = 'none';
        }

        summary.addEventListener('click', function(e) {
            e.preventDefault();

            detailsElements.forEach(otherDetails => {
                if (otherDetails !== details && otherDetails.open) {
                    animateClose(otherDetails);
                }
            });

            if (details.open) {
                animateClose(details);
            } else {
                animateOpen(details);
            }
        });
    });

    function animateOpen(details) {
        const content = details.querySelector('.faq-text');
        const icon = details.querySelector('.faq-icon');

        content.style.transition = 'none';
        content.style.paddingBottom = '20px';
        content.style.height = 'auto';
        // icon.style.transform = 'scale(0)';
        const targetHeight = content.scrollHeight;

        content.style.paddingBottom = '0px';
        content.style.height = '0px';
        // icon.style.transform = 'none';
        void content.offsetHeight;

        details.open = true;
        content.style.willChange = 'height';
        requestAnimationFrame(() => {
            content.style.transition = 'height 300ms ease';
            content.style.height = targetHeight + 'px';
        });

        function onEnd(e) {
            if (e.propertyName !== 'height') return;
            // icon.style.transform = 'scale(0)';
            content.style.paddingBottom = '20px';
            content.style.height = 'auto';
            content.style.transition = '';
            content.style.willChange = '';
            content.removeEventListener('transitionend', onEnd);
        }
        content.addEventListener('transitionend', onEnd);
    }

    function animateClose(details) {
        const content = details.querySelector('.faq-text');
        const icon = details.querySelector('.faq-icon');

        content.style.transition = 'none';
        content.style.height = content.scrollHeight + 'px';
        void content.offsetHeight;

        content.style.willChange = 'height';
        requestAnimationFrame(() => {
            // icon.style.transform = 'none';
            content.style.transition = 'height 300ms ease';
            content.style.paddingBottom = '0px';
            content.style.height = '0px';
        });

        function onEnd(e) {
            if (e.propertyName !== 'height') return;
            details.open = false;
            // icon.style.transform = 'none';
            content.style.transition = '';
            content.style.willChange = '';
            content.style.paddingBottom = '0px';
            content.style.height = '0px';
            content.removeEventListener('transitionend', onEnd);
        }
        content.addEventListener('transitionend', onEnd);
    }
});
}