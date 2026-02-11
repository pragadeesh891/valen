// Music Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicIcon = document.getElementById('musicIcon');
    const musicText = document.getElementById('musicText');
    let isPlaying = false;

    if (musicToggle && bgMusic) {
        musicToggle.addEventListener('click', function() {
            if (isPlaying) {
                bgMusic.pause();
                musicToggle.classList.remove('playing');
                musicIcon.textContent = '🎵';
                musicText.textContent = 'Click Here - Play Music';
                isPlaying = false;
            } else {
                bgMusic.play().then(() => {
                    musicToggle.classList.add('playing');
                    musicIcon.textContent = '🎶';
                    musicText.textContent = 'Click Here - Pause Music';
                    isPlaying = true;
                }).catch(error => {
                    console.log('Audio play failed:', error);
                });
            }
        });
    }
});

// Floating hearts animation enhancement
document.addEventListener('DOMContentLoaded', function() {
    const heartsContainer = document.querySelector('.hearts-container');
    
    // Create additional floating hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = ['❤️', '💕', '💖', '💘', '💗', '💓', '💞', '💝'][Math.floor(Math.random() * 8)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 6 + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heartsContainer.appendChild(heart);
    }
});

// Gift box opening functionality
const giftBoxes = document.querySelectorAll('.gift-box');

giftBoxes.forEach((box, index) => {
    box.addEventListener('click', function() {
        // Toggle open/close state
        this.classList.toggle('opened');
        this.classList.toggle('closed');
        
        // Add opening animation
        if (this.classList.contains('opened')) {
            createOpeningEffect(this);
        }
    });
    
    // Add hover effect
    box.addEventListener('mouseenter', function() {
        if (this.classList.contains('closed')) {
            this.style.transform = 'scale(1.05)';
        }
    });
    
    box.addEventListener('mouseleave', function() {
        if (this.classList.contains('closed')) {
            this.style.transform = 'scale(1)';
        }
    });
});

function createOpeningEffect(box) {
    // Create sparkles around the box
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createSparkleAroundBox(box);
        }, i * 50);
    }
    
    // Add sound effect (visual representation)
    box.style.boxShadow = '0 0 30px #ff4081, 0 0 60px #f50057';
    setTimeout(() => {
        box.style.boxShadow = '';
    }, 1000);
}

function createSparkleAroundBox(box) {
    const rect = box.getBoundingClientRect();
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
    sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
    sparkle.style.fontSize = (Math.random() * 15 + 10) + 'px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '1000';
    sparkle.style.animation = 'sparkleFloat 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Show gift message function
function showGiftMessage(giftName) {
    const messages = {
        'Flower Bouquet': 'A bouquet of flowers to match your beauty! 💐',
        'Promise Ring': 'A ring that represents our eternal love! 💍',
        'Cute Teddy': 'A teddy to hug when I\'m not around! 🧸',
        'Chocolate Box': 'Sweet as your love! 🍫'
    };
    
    // Remove existing message
    const existingMessage = document.querySelector('.gift-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create new message
    const message = document.createElement('div');
    message.className = 'gift-message';
    message.innerHTML = `
        <div class="message-content">
            <h3>💝 Special Gift! 💝</h3>
            <p>${messages[giftName]}</p>
            <p>Happy Valentine's Day, my love! 💖</p>
        </div>
    `;
    
    document.body.appendChild(message);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        message.style.opacity = '0';
        setTimeout(() => {
            message.remove();
        }, 500);
    }, 3000);
}

// Add CSS for gift message
const giftMessageStyle = document.createElement('style');
giftMessageStyle.textContent = `
    .gift-message {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #ff4081, #f50057);
        color: white;
        padding: 30px;
        border-radius: 20px;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: fadeInScale 0.5s ease;
        opacity: 1;
        transition: opacity 0.5s ease;
    }
    
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
    }
    
    .message-content h3 {
        font-size: 2rem;
        margin-bottom: 15px;
        font-family: 'Dancing Script', cursive;
    }
    
    .message-content p {
        font-size: 1.2rem;
        margin: 10px 0;
    }
`;
document.head.appendChild(giftMessageStyle);

// Photo frame hover effects
const frames = document.querySelectorAll('.frame');

frames.forEach((frame, index) => {
    frame.addEventListener('mouseenter', function() {
        const overlay = this.querySelector('.frame-overlay');
        overlay.style.opacity = '1';
        overlay.style.transform = 'rotateY(0deg)';
    });
    
    frame.addEventListener('mouseleave', function() {
        const overlay = this.querySelector('.frame-overlay');
        overlay.style.opacity = '0';
        overlay.style.transform = 'rotateY(180deg)';
    });
});

// Add sparkle effect on click anywhere
document.addEventListener('click', function(e) {
    createSparkle(e.clientX, e.clientY);
});

function createSparkle(x, y) {
    const sparkle = document.createElement('div');
    sparkle.innerHTML = '✨';
    sparkle.style.position = 'fixed';
    sparkle.style.left = x + 'px';
    sparkle.style.top = y + 'px';
    sparkle.style.fontSize = '24px';
    sparkle.style.pointerEvents = 'none';
    sparkle.style.zIndex = '999';
    sparkle.style.animation = 'sparkleAnimation 1s ease-out forwards';
    
    document.body.appendChild(sparkle);
    
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Add sparkle animation CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
    @keyframes sparkleAnimation {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.5) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(sparkleStyle);

// Add confetti effect on page load
window.addEventListener('load', function() {
    setTimeout(createConfetti, 1000);
});

function createConfetti() {
    const colors = ['#ff4081', '#f50057', '#c51162', '#ff80ab', '#ff4081'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.borderRadius = '50%';
            confetti.style.zIndex = '100';
            confetti.style.pointerEvents = 'none';
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, 5000);
        }, i * 100);
    }
}

// Add confetti animation CSS
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Add typing effect to kavithai
const kavithaiLines = document.querySelectorAll('.kavithai-content p');
let lineIndex = 0;

function typeKavithai() {
    if (lineIndex < kavithaiLines.length) {
        const line = kavithaiLines[lineIndex];
        const text = line.textContent;
        line.textContent = '';
        line.style.opacity = '1';
        
        let charIndex = 0;
        const typeInterval = setInterval(() => {
            if (charIndex < text.length) {
                line.textContent += text.charAt(charIndex);
                charIndex++;
            } else {
                clearInterval(typeInterval);
                lineIndex++;
                setTimeout(typeKavithai, 500);
            }
        }, 100);
    }
}

// Start typing effect when kavithai section is in view
const kavithaiSection = document.querySelector('.kavithai-section');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            setTimeout(typeKavithai, 1000);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(kavithaiSection);