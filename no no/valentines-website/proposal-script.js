// Floating hearts enhancement
document.addEventListener('DOMContentLoaded', function () {
    const heartsContainer = document.querySelector('.hearts-container');

    // Create additional floating hearts
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = ['❤️', '💕', '💖', '💘', '💗', '💓', '💞', '💝'][Math.floor(Math.random() * 8)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
        heartsContainer.appendChild(heart);
    }

    // Create magical background particles
    const bgParticles = document.getElementById('bgParticles');
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 5 + 2 + 'px';
        particle.style.width = size;
        particle.style.height = size;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particle.style.animationDelay = Math.random() * 10 + 's';
        bgParticles.appendChild(particle);
    }
});
// Button interactions
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Function to move the 'No' button randomly with animation
function moveNoButton() {
    const xPos = Math.random() * (window.innerWidth - noBtn.offsetWidth - 40) + 20;
    const yPos = Math.random() * (window.innerHeight - noBtn.offsetHeight - 40) + 20;

    noBtn.style.position = 'fixed';
    noBtn.style.left = xPos + 'px';
    noBtn.style.top = yPos + 'px';
    noBtn.style.zIndex = '1000';
    noBtn.style.transition = 'all 0.2s ease-out';
}

// Function to move button away from mouse cursor
function moveAwayFromMouse(e) {
    const rect = noBtn.getBoundingClientRect();
    const btnCenterX = rect.left + rect.width / 2;
    const btnCenterY = rect.top + rect.height / 2;
    
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    const distance = Math.sqrt(Math.pow(mouseX - btnCenterX, 2) + Math.pow(mouseY - btnCenterY, 2));
    
    // If mouse is within 150px of the button, move it away
    if (distance < 150) {
        const angle = Math.atan2(btnCenterY - mouseY, btnCenterX - mouseX);
        const moveDistance = 200;
        
        let newX = btnCenterX + Math.cos(angle) * moveDistance - rect.width / 2;
        let newY = btnCenterY + Math.sin(angle) * moveDistance - rect.height / 2;
        
        // Keep button within window bounds
        newX = Math.max(20, Math.min(window.innerWidth - rect.width - 20, newX));
        newY = Math.max(20, Math.min(window.innerHeight - rect.height - 20, newY));
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        noBtn.style.zIndex = '1000';
        noBtn.style.transition = 'all 0.15s ease-out';
    }
}

// Yes button click
yesBtn.addEventListener('click', function () {
    // Immediate celebration effect and redirection
    this.style.transform = 'scale(1.2)';
    this.style.boxShadow = '0 0 50px #ff4081';

    createExplosion();

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000); // Small delay to show explosion
});

// No button - move away on hover, click, and when mouse gets close
document.addEventListener('mousemove', moveAwayFromMouse);
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', moveNoButton);
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    moveNoButton();
});

// Celebration functions
function createExplosion() {
    const colors = ['#ff4081', '#f50057', '#c51162', '#ff80ab', '#ff4081'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            createParticle(colors[Math.floor(Math.random() * colors.length)]);
        }, i * 20);
    }
}

function createParticle(color) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '10px';
    particle.style.height = '10px';
    particle.style.backgroundColor = color;
    particle.style.borderRadius = '50%';
    particle.style.left = '50%';
    particle.style.top = '50%';
    particle.style.transform = 'translate(-50%, -50%)';
    particle.style.zIndex = '1001';
    particle.style.pointerEvents = 'none';
    particle.style.boxShadow = '0 0 10px ' + color;

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 300 + 100;
    const duration = Math.random() * 2 + 1;

    particle.style.transition = `all ${duration}s cubic-bezier(0.1, 0.8, 0.2, 1)`;

    document.body.appendChild(particle);

    setTimeout(() => {
        particle.style.left = (50 + Math.cos(angle) * distance) + '%';
        particle.style.top = (50 + Math.sin(angle) * distance) + '%';
        particle.style.opacity = '0';
        particle.style.transform = 'translate(-50%, -50%) scale(0)';
    }, 10);

    setTimeout(() => {
        particle.remove();
    }, (duration + 0.1) * 1000);
}

// Function to navigate to main site
function goToMainSite() {
    window.location.href = 'index.html';
}

// Add keyboard shortcuts
document.addEventListener('keydown', function (e) {
    if (e.key === 'y' || e.key === 'Y') {
        yesBtn.click();
    } else if (e.key === 'n' || e.key === 'N') {
        noBtn.click();
    }
});

// Add special effects on page load
window.addEventListener('load', function () {
    // Create initial sparkle effect
    setTimeout(createSparkles, 1000);

    // Make the name letters pulse individually
    const letters = document.querySelectorAll('.heart-letter');
    letters.forEach((letter, index) => {
        setTimeout(() => {
            letter.style.animation = 'letterBounce 0.5s ease';
        }, index * 200);
    });
});

function createSparkles() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.position = 'fixed';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.fontSize = (Math.random() * 20 + 10) + 'px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '100';
            sparkle.style.animation = 'sparkleFloat 2s ease-out forwards';

            document.body.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 2000);
        }, i * 100);
    }
}

// Add sparkle animation CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleFloat {
        0% {
            opacity: 1;
            transform: translateY(0) rotate(0deg);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) rotate(360deg);
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Add touch support for mobile devices
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
});

document.addEventListener('touchend', function (e) {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;

    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;

    // Swipe up gesture
    if (Math.abs(diffY) > Math.abs(diffX) && diffY > 50) {
        createHeartsExplosion(touchEndX, touchEndY);
    }
});

function createHeartsExplosion(x, y) {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['❤️', '💕', '💖', '💘'][Math.floor(Math.random() * 4)];
            heart.style.position = 'fixed';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '100';
            heart.style.animation = 'heartExplosion 1s ease-out forwards';

            document.body.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 1000);
        }, i * 50);
    }
}

// Add heart explosion animation CSS
const heartExplosionStyle = document.createElement('style');
heartExplosionStyle.textContent = `
    @keyframes heartExplosion {
        0% {
            opacity: 1;
            transform: translate(0, 0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translate(
                ${Math.random() * 200 - 100}px, 
                ${Math.random() * 200 - 100}px
            ) scale(0);
        }
    }
`;
document.head.appendChild(heartExplosionStyle);

// YouTube IFrame API for 100% Reliable Music
let player;
const musicBtn = document.createElement('button');
musicBtn.innerHTML = '🎵';
musicBtn.className = 'music-toggle-btn';
musicBtn.style.position = 'fixed';
musicBtn.style.bottom = '20px';
musicBtn.style.right = '20px';
musicBtn.style.background = 'white';
musicBtn.style.border = '2px solid #d81b60';
musicBtn.style.borderRadius = '50%';
musicBtn.style.width = '60px'; // Slightly larger for easier clicking
musicBtn.style.height = '60px';
musicBtn.style.fontSize = '24px';
musicBtn.style.cursor = 'pointer';
musicBtn.style.zIndex = '2000';
musicBtn.style.boxShadow = '0 5px 25px rgba(216, 27, 96, 0.4)';
musicBtn.style.transition = 'all 0.3s ease';
document.body.appendChild(musicBtn);

// Create a div for the YouTube player
const youtubePlayerDiv = document.createElement('div');
youtubePlayerDiv.id = 'youtube-player';
document.body.appendChild(youtubePlayerDiv);

// Load YouTube API
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

let isMusicPlaying = false;

window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'JjrqiIfF8to', // Endi Unna Nan Love Panren Official ID
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'JjrqiIfF8to'
        },
        events: {
            'onReady': onPlayerReady
        }
    });
};

function onPlayerReady(event) {
    musicBtn.addEventListener('click', function () {
        if (isMusicPlaying) {
            player.pauseVideo();
            this.innerHTML = '🎵';
            this.style.background = 'white';
            this.style.transform = 'scale(1)';
            isMusicPlaying = false;
        } else {
            player.playVideo();
            this.innerHTML = '⏸️';
            this.style.background = '#ff4081';
            this.style.color = 'white';
            this.style.transform = 'scale(1.1)';
            isMusicPlaying = true;
        }
    });
}

// Sparkle effect for the button
setInterval(() => {
    if (isMusicPlaying) {
        musicBtn.style.boxShadow = `0 0 ${Math.random() * 20 + 10}px #ff4081`;
    }
}, 500);