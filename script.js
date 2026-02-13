document.addEventListener('DOMContentLoaded', function() {
    // 1. SELECT ELEMENTS
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const questionContainer = document.getElementById('question-container');
    const successContainer = document.getElementById('success-container');
    const floatingHeartsContainer = document.getElementById('floating-hearts');
    const successGif = document.getElementById('success-gif');
    const container = document.querySelector('.container');

    let yesScale = 1;
    const phraseElements = []; 

    const backgroundPhrases = [
        "you are already mine ❤️",
        "you don't have no other options 🔒",
        "escape is impossible! 🏃‍♀️",
        "you're stuck with me forever ♾️",
        "it was written in the stars ✨"
    ];

    // 2. SETUP FIXED BACKGROUND PHRASES (With Safe Zone Logic)
    function initPhrases() {
        const cardRect = container.getBoundingClientRect();
        
        backgroundPhrases.forEach((text) => {
            const el = document.createElement('div');
            el.className = 'bg-phrase'; 
            el.textContent = text;
            
            let x, y;
            let isInsideCard = true;

            // Loop until we find a spot that isn't behind the center card
            while (isInsideCard) {
                // Generate random coordinates
                x = Math.random() * (window.innerWidth - 300) + 50;
                y = Math.random() * (window.innerHeight - 100) + 50;

                // Safety Check: Is this coordinate inside the card's area?
                const padding = 50; // Extra space around the card
                const overlapsX = x > (cardRect.left - padding) && x < (cardRect.right + padding);
                const overlapsY = y > (cardRect.top - padding) && y < (cardRect.bottom + padding);

                if (!(overlapsX && overlapsY)) {
                    isInsideCard = false;
                }
            }
            
            el.style.left = x + 'px';
            el.style.top = y + 'px';
            
            document.body.appendChild(el);
            phraseElements.push(el);
        });
    }

    initPhrases();

    // 3. INITIALIZE BACKGROUND
    createFloatingBackground();

    // 4. YES BUTTON LOGIC
    yesBtn.addEventListener('click', function() {
        questionContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        phraseElements.forEach(p => p.style.display = 'none');
        
        const videoL = document.getElementById('video-l');
        const videoR = document.getElementById('video-r');
        const srcL = document.getElementById('src-l');
        const srcR = document.getElementById('src-r');

        srcL.src = "me and k.mp4"; 
        srcR.src = "generated_video (1).mp4";

        videoL.load();
        videoR.load();
        createConfetti();
        createBurstHearts();
    });

    // 5. THE SNAP-TO-PHRASE LOGIC
    function handleNoEscape(e) {
        if (e) e.preventDefault();

        const targetPhrase = phraseElements[Math.floor(Math.random() * phraseElements.length)];
        const rect = targetPhrase.getBoundingClientRect();

        // Snap "No" button to the left of the phrase
        noBtn.style.position = 'fixed';
        noBtn.style.left = (rect.left - noBtn.offsetWidth - 12) + 'px';
        noBtn.style.top = (rect.top + (rect.height / 2) - (noBtn.offsetHeight / 2)) + 'px';
        noBtn.style.zIndex = '2001';

        // High contrast visibility
        phraseElements.forEach(p => {
            p.style.opacity = "0.2";
            p.style.filter = "blur(1px)";
        });
        targetPhrase.style.opacity = "1";
        targetPhrase.style.filter = "blur(0px)";
        targetPhrase.style.color = "#4a0000"; // Deep blood red for maximum contrast

        yesScale += 0.25;
        yesBtn.style.transform = `scale(${yesScale})`;
    }

    noBtn.addEventListener('mouseover', handleNoEscape);
    noBtn.addEventListener('click', handleNoEscape);
    noBtn.addEventListener('touchstart', handleNoEscape);

    // --- HELPER FUNCTIONS ---
    function createFloatingBackground() {
        const items = ['heart', 'Zeba', 'Zeba', 'pulse']; 
        const hearts = ['❤️', '💕', '💖', '💗', '💘'];
        for (let i = 0; i < 25; i++) {
            const type = items[Math.floor(Math.random() * items.length)];
            const wrapper = document.createElement('div');
            wrapper.className = 'floating-item';
            if (type === 'heart') {
                wrapper.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            } else if (type === 'Zeba') {
                wrapper.textContent = 'Zeba';
                wrapper.className += ' floating-name';
            } else if (type === 'Zeba') {
                wrapper.textContent = 'Zeba '; 
                wrapper.className += ' floating-name';
            } else if (type === 'pulse') {
                wrapper.innerHTML = `<div class="loading"><svg width="48px" height="20px"><polyline id="back" points="0.5 10 10.5 10 15.5 1 21.5 19 26.5 6 32.5 14 38.5 10 47.5 10"></polyline><polyline id="front" points="0.5 10 10.5 10 15.5 1 21.5 19 26.5 6 32.5 14 38.5 10 47.5 10"></polyline></svg></div>`;
            }
            wrapper.style.left = Math.random() * 100 + '%';
            wrapper.style.animationDelay = Math.random() * 8 + 's';
            floatingHeartsContainer.appendChild(wrapper);
        }
    }

    function createConfetti() {
        for (let i = 0; i < 80; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = ['#e91e63','#ff4081','#ff1744'][Math.floor(Math.random()*3)];
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 3000);
        }
    }

    function createBurstHearts() {
        const center = successGif.getBoundingClientRect();
        for (let i = 0; i < 20; i++) {
            const h = document.createElement('div');
            h.className = 'burst-heart';
            h.textContent = '💖';
            h.style.left = (center.left + center.width/2) + 'px';
            h.style.top = (center.top + center.height/2) + 'px';
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 2000);
        }
    }
});