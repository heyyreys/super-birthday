(function() {
    'use strict';

    const CONFIG = {
        targetDate: new Date(2026, 2, 2, 0, 0, 0, 0),
        petalCount: 25,
        sparkleCount: 15,
        updateInterval: 1000
    };

    let elements = {};

    const TIME = {
        SECOND: 1000,
        MINUTE: 1000 * 60,
        HOUR: 1000 * 60 * 60,
        DAY: 1000 * 60 * 60 * 24
    };

    function init() {
        cacheElements();
        createPetals();
        createSparkles();
        startCountdown();
    }

    function cacheElements() {
        elements = {
            title: document.getElementById('cd-title'),
            days: document.getElementById('cd-days'),
            hours: document.getElementById('cd-hours'),
            mins: document.getElementById('cd-mins'),
            secs: document.getElementById('cd-secs'),
            message: document.getElementById('cd-message'),
            petalsContainer: document.getElementById('petals-container'),
            sparklesContainer: document.getElementById('sparkles')
        };
    }

    function createPetals() {
        const container = elements.petalsContainer;
        if (!container) return;

        for (let i = 0; i < CONFIG.petalCount; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            
            const size = 10 + Math.random() * 12;
            const startX = Math.random() * 100;
            const duration = 8 + Math.random() * 12;
            const delay = Math.random() * 15;
            const swayAmount = 50 + Math.random() * 100;
            
            petal.style.cssText = `
                left: ${startX}%;
                width: ${size}px;
                height: ${size}px;
                animation-duration: ${duration}s;
                animation-delay: -${delay}s;
                --sway: ${swayAmount}px;
            `;
            
            petal.style.setProperty('--sway-amount', `${swayAmount}px`);
            container.appendChild(petal);
        }

        addPetalSwayStyles();
    }

    function addPetalSwayStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes petalFall {
                0% {
                    transform: translateY(-20px) rotate(0deg) translateX(0);
                    opacity: 0;
                }
                10% { opacity: 0.85; }
                25% {
                    transform: translateY(25vh) rotate(180deg) translateX(var(--sway-amount, 50px));
                }
                50% {
                    transform: translateY(50vh) rotate(360deg) translateX(calc(var(--sway-amount, 50px) * -0.5));
                }
                75% {
                    transform: translateY(75vh) rotate(540deg) translateX(var(--sway-amount, 50px));
                }
                90% { opacity: 0.85; }
                100% {
                    transform: translateY(105vh) rotate(720deg) translateX(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function createSparkles() {
        const container = elements.sparklesContainer;
        if (!container) return;

        for (let i = 0; i < CONFIG.sparkleCount; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            
            const x = 10 + Math.random() * 80;
            const y = 5 + Math.random() * 50;
            const size = 2 + Math.random() * 4;
            const delay = Math.random() * 3;
            const duration = 1.5 + Math.random() * 2;
            
            sparkle.style.cssText = `
                left: ${x}%;
                top: ${y}%;
                width: ${size}px;
                height: ${size}px;
                animation-delay: ${delay}s;
                animation-duration: ${duration}s;
            `;
            
            container.appendChild(sparkle);
        }
    }

    function startCountdown() {
        updateCountdown();
        setInterval(updateCountdown, CONFIG.updateInterval);
    }

    function updateCountdown() {
        const now = new Date();
        const diff = CONFIG.targetDate.getTime() - now.getTime();

        if (diff <= 0) {
            showCelebration();
            return;
        }

        const days = Math.floor(diff / TIME.DAY);
        const hours = Math.floor((diff % TIME.DAY) / TIME.HOUR);
        const mins = Math.floor((diff % TIME.HOUR) / TIME.MINUTE);
        const secs = Math.floor((diff % TIME.MINUTE) / TIME.SECOND);

        elements.days.textContent = padNumber(days, 3);
        elements.hours.textContent = padNumber(hours, 2);
        elements.mins.textContent = padNumber(mins, 2);
        elements.secs.textContent = padNumber(secs, 2);

        updateLabel(elements.days, days, 'Day');
        updateLabel(elements.hours, hours, 'Hour');
        updateLabel(elements.mins, mins, 'Minute');
        updateLabel(elements.secs, secs, 'Second');
    }

    function padNumber(num, length) {
        return String(num).padStart(length, '0');
    }

    function updateLabel(element, value, singular) {
        const label = element.nextElementSibling;
        if (label) {
            label.textContent = value === 1 ? singular : singular + 's';
        }
    }

    function showCelebration() {
        elements.title.innerHTML = '🎂 Happy Birthday! 🎉';
        elements.title.classList.add('celebrate');

        const timeBlocks = document.querySelectorAll('.time-block, .time-separator');
        timeBlocks.forEach(block => block.style.display = 'none');

        elements.message.innerHTML = `
            <div class="surprise-container">
                <p style="margin-bottom: 20px;">✨ The moment has arrived! ✨</p>
                <a href="main.html" class="surprise-btn">
                    Open Your Surprise 💝
                </a>
            </div>
        `;
    }

    function addCelebrationPetals() {
        const container = elements.petalsContainer;
        if (!container) return;

        for (let i = 0; i < 20; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';
            
            const size = 12 + Math.random() * 15;
            const startX = Math.random() * 100;
            const duration = 6 + Math.random() * 8;
            
            petal.style.cssText = `
                left: ${startX}%;
                width: ${size}px;
                height: ${size}px;
                animation-duration: ${duration}s;
                animation-delay: 0s;
                --sway-amount: ${60 + Math.random() * 80}px;
            `;
            
            container.appendChild(petal);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
