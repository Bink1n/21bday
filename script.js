/* ── CUSTOM CURSOR ── */
const cursor = document.querySelector('.cursor');
const cursorRing = document.querySelector('.cursor-ring');
let mx = -100, my = -100, rx = -100, ry = -100;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
});

(function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
})();

document.querySelectorAll('a, .photo-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '18px';
        cursor.style.height = '18px';
        cursorRing.style.width = '54px';
        cursorRing.style.height = '54px';
        cursorRing.style.opacity = '0.25';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        cursorRing.style.width = '36px';
        cursorRing.style.height = '36px';
        cursorRing.style.opacity = '0.45';
    });
});

/* ── FALLING PETALS ── */
const bg = document.getElementById('petalBg');
const colors = ['#ff7eb3', '#c96090', '#8b2252', '#ffadd0', '#6b4a8a'];

for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const s = 8 + Math.random() * 20;
    p.style.cssText = `
        width:${s}px; height:${s}px;
        left:${Math.random() * 100}%;
        top:${-10 - Math.random() * 30}%;
        background:${colors[i % colors.length]};
        animation-duration:${10 + Math.random() * 14}s;
        animation-delay:${Math.random() * 12}s;
    `;
    bg.appendChild(p);
}

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => io.observe(el));