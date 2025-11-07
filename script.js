const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navIcons = document.querySelector('.nav-icons');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  navIcons.classList.toggle('active');
});



function setActiveCard(clickedCard) {
    const allCards = document.querySelectorAll('.review-card');
    
    allCards.forEach(card => {
        card.classList.remove('large-card');
        card.classList.add('small-card');
    });
    
    clickedCard.classList.remove('small-card');
    clickedCard.classList.add('large-card');

    const slider = document.querySelector('.reviews-slider');
    const cardRect = clickedCard.getBoundingClientRect();
    const sliderRect = slider.getBoundingClientRect();
    
    const scrollPosition = clickedCard.offsetLeft - (sliderRect.width / 2) + (cardRect.width / 2);

    slider.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
}

function moveSlider(direction) {
    const allCards = document.querySelectorAll('.review-card');
    const currentLargeCard = document.querySelector('.large-card');
    
    let currentIndex = Array.from(allCards).indexOf(currentLargeCard);
    
    let newIndex = currentIndex + direction;
    
    if (newIndex < 0) {
        newIndex = allCards.length - 1; // Loop to the end
    } else if (newIndex >= allCards.length) {
        newIndex = 0; // Loop to the start
    }
    
    if (allCards[newIndex]) {
        setActiveCard(allCards[newIndex]);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.review-card');
    if (cards.length > 0) {
        // Initial setup: Make the second card (index 1) large
        const initialActiveIndex = 1; 
        if (cards[initialActiveIndex]) {
            setActiveCard(cards[initialActiveIndex]);
        }
    }
});