// main.js for Animagent - Retro Landing Page

document.addEventListener('DOMContentLoaded', () => {
    console.log('Animagent main.js loaded! Retro vibes engaged.');

    // Visitor Counter
    const visitorCountElement = document.getElementById('visitorCount');
    if (visitorCountElement) {
        // Simulate a random visitor count increase
        const currentCount = parseInt(visitorCountElement.textContent || '0');
        visitorCountElement.textContent = (currentCount + Math.floor(Math.random() * 100) + 1).toString();
    }

    // "ENTER SITE" button functionality
    const enterSiteButton = document.querySelector('.button-2000s');
    if (enterSiteButton) {
        enterSiteButton.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior
            console.log('ENTER SITE button clicked!');
            alert('ACCESS GRANTED! Welcome to Animagent! (Simulated entry)');
            // In a real scenario, this would redirect to the main site
        });
    }

    // Marquee text animation check (CSS handles this, but good to ensure)
    const marqueeText = document.querySelector('.marquee-text');
    if (marqueeText) {
        console.log('Marquee text element found.');
    }

    // Blink text animation check (CSS handles this)
    const blinkTexts = document.querySelectorAll('.blink-text, .blink-text-fast');
    if (blinkTexts.length > 0) {
        console.log(`Found ${blinkTexts.length} blinking text elements.`);
    }
});
