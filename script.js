// Particle System Implementation
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1.5;
        this.speedY = (Math.random() - 0.5) * 1.5;
        this.color = `rgba(0, 242, 255, ${Math.random() * 0.5})`;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > canvas.width) this.x = 0;
        else if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        else if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const count = Math.min(Math.floor(canvas.width * canvas.height / 10000), 100);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    requestAnimationFrame(animate);
}
animate();

// Fibonacci Simulation Logic
const fibInput = document.getElementById('fib-input');
const fibOutput = document.getElementById('fib-output');
const fibGenerate = document.getElementById('fib-generate');

function fibonacciTerms(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let seq = [0, 1];
    while (seq.length < n) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

fibGenerate.addEventListener('click', () => {
    const n = parseInt(fibInput.value);
    if (isNaN(n) || n <= 0) {
        fibOutput.textContent = "Please enter a positive integer.";
        return;
    }
    const sequence = fibonacciTerms(n);
    fibOutput.innerHTML = sequence.map((val, idx) =>
        `<span style="color: ${idx % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-indigo)'}">${val}</span>`
    ).join(', ');
});

// Profile Persistence Simulation
const userName = document.getElementById('user-name');
const userRole = document.getElementById('user-role');

const savedName = localStorage.getItem('portfolio-name');
const savedRole = localStorage.getItem('portfolio-role');

if (savedName) userName.innerText = savedName;
if (savedRole) userRole.innerText = savedRole;

userName.addEventListener('blur', () => localStorage.setItem('portfolio-name', userName.innerText));
userRole.addEventListener('blur', () => localStorage.setItem('portfolio-role', userRole.innerText));
