const strip = document.getElementById('film-strip');
const frames = document.querySelectorAll('.film-frame');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');

let currentFrame = 0;
const displayTime = 3000; // Nhịp độ "Nhanh vừa phải" (3s mỗi ảnh)
let autoSlideInterval;

function updateStrip() {
    frames.forEach(f => f.classList.remove('active'));
    frames[currentFrame].classList.add('active');
}

function nextFrame() {
    currentFrame = (currentFrame + 1) % frames.length;
    updateStrip();
}

function prevFrame() {
    currentFrame = (currentFrame - 1 + frames.length) % frames.length;
    updateStrip();
}

// Controls logic
function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(nextFrame, displayTime);
}

nextBtn.addEventListener('click', () => {
    nextFrame();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevFrame();
    resetAutoSlide();
});

// Touch Support (for Mobile)
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchStartX - touchEndX > 50) {
        nextFrame(); // Swipe left -> next
        resetAutoSlide();
    }
    if (touchEndX - touchStartX > 50) {
        prevFrame(); // Swipe right -> prev
        resetAutoSlide();
    }
}

// Fireworks & Embers (Existing)
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class FireworkParticle {
    constructor(x, y, color) {
        this.x = x; this.y = y; this.color = color;
        this.velocity = { x: (Math.random() - 0.5) * 8, y: (Math.random() - 0.5) * 8 };
        this.alpha = 1; this.friction = 0.95;
    }
    draw() {
        ctx.globalAlpha = this.alpha; ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.color; ctx.fill();
    }
    update() {
        this.velocity.x *= this.friction; this.velocity.y *= this.friction;
        this.x += this.velocity.x; this.y += this.velocity.y;
        this.alpha -= 0.01;
    }
}

function createFirework(x, y) {
    const colors = ['#FFFF00', '#DA251D', '#FFA500', '#FFFFFF'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 50; i++) particles.push(new FireworkParticle(x, y, color));
}

function animateFireworks() {
    requestAnimationFrame(animateFireworks);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, i) => {
        if (p.alpha > 0) { p.update(); p.draw(); }
        else { particles.splice(i, 1); }
    });
    if (Math.random() < 0.05) createFirework(Math.random() * canvas.width, Math.random() * canvas.height * 0.5);
}

function createEmbers() {
    const container = document.querySelector('.cinematic-container');
    for (let i = 0; i < 20; i++) {
        const ember = document.createElement('div');
        ember.className = 'ember';
        ember.style.cssText = `position:absolute;left:${Math.random()*100}%;bottom:-10%;width:3px;height:3px;background:var(--primary-gold);border-radius:50%;box-shadow:0 0 10px var(--primary-gold);z-index:150;pointer-events:none;`;
        ember.style.animation = `emberUp ${5+Math.random()*10}s linear infinite`;
        container.appendChild(ember);
    }
}

const style = document.createElement('style');
style.textContent = `@keyframes emberUp { 0%{transform:translateY(0);opacity:0} 20%{opacity:1} 100%{transform:translateY(-120vh) translateX(50px);opacity:0} }`;
document.head.appendChild(style);

const startBtn = document.getElementById('start-btn');
const welcomeOverlay = document.getElementById('welcome-overlay');
const bgMusic = document.getElementById('bg-music');

function startExperience() {
    // Phát nhạc
    bgMusic.play().catch(err => console.log("Autoplay blocked:", err));
    
    // Ẩn overlay
    welcomeOverlay.style.opacity = '0';
    setTimeout(() => {
        welcomeOverlay.style.display = 'none';
    }, 1000);

    // Khởi chạy các hiệu ứng
    frames[0].classList.add('active');
    autoSlideInterval = setInterval(nextFrame, displayTime);
    createEmbers();
    animateFireworks();
}

startBtn.addEventListener('click', startExperience);

// Xóa đoạn khởi chạy tự động cũ để tránh chạy trước khi nhấn nút
window.addEventListener('DOMContentLoaded', () => {
    // Không chạy gì cả cho đến khi nhấn nút
});
