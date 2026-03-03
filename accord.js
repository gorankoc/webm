/**
 * solutions-accordion.js
 */

const initSolutionsAccordion = () => {
    const accordion = document.querySelector('.solutions__accordion');
    if (!accordion) return;

    const items = accordion.querySelectorAll('.accordion-item');

    // =============================================
    // Close item
    // =============================================
    const closeItem = (item) => {
        const trigger = item.querySelector('.accordion-item__trigger');
        const content = item.querySelector('.accordion-item__content');
        const icon    = item.querySelector('.accordion-item__icon');

        trigger.setAttribute('aria-expanded', 'false');
        content.classList.remove('is-open');

        item.classList.remove('accordion-item--expanded');
        icon.classList.remove('accordion-item__icon--active');
        icon.classList.add('accordion-item__icon--default');
    };

    // =============================================
    // Open item
    // =============================================
    const openItem = (item) => {
        const trigger = item.querySelector('.accordion-item__trigger');
        const content = item.querySelector('.accordion-item__content');
        const icon    = item.querySelector('.accordion-item__icon');

        trigger.setAttribute('aria-expanded', 'true');
        content.classList.add('is-open');

        item.classList.add('accordion-item--expanded');
        icon.classList.remove('accordion-item__icon--default');
        icon.classList.add('accordion-item__icon--active');
    };

    // =============================================
    // Toggle
    // =============================================
    const handleTriggerClick = (clickedItem) => {
        const isExpanded = clickedItem.classList.contains('accordion-item--expanded');

        items.forEach((item) => closeItem(item));

        if (!isExpanded) {
            openItem(clickedItem);
        }
    };

    // =============================================
    // Init
    // =============================================
    items.forEach((item) => {
        if (item.classList.contains('accordion-item--expanded')) {
            openItem(item);
        } else {
            closeItem(item);
        }
    });

    // =============================================
    // Event listeners
    // =============================================
    items.forEach((item) => {
        const trigger = item.querySelector('.accordion-item__trigger');
        trigger.addEventListener('click', () => handleTriggerClick(item));
    });
};

document.addEventListener('DOMContentLoaded', initSolutionsAccordion);