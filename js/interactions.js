
const sparkles = document.querySelector('#sparkles');

let lastSparkle = 0;

document.addEventListener('mousemove', (event) => {
    const now = Date.now();

    if (now - lastSparkle < 60) return;

    lastSparkle = now;

    const sparkle = document.createElement('span');

    sparkle.classList.add('sparkle');
    sparkle.textContent = Math.random() > 0.5 ? '✧' : '·';

    sparkle.style.left = `${event.clientX}px`;
    sparkle.style.top = `${event.clientY}px`;

    sparkles.append(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 800);
});

// Плавное появление блоков

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.reveal').forEach((element) => {
    observer.observe(element);
});

// Украшения ёлки

document.querySelectorAll('.tree-ball').forEach((ball) => {
    ball.addEventListener('click', () => {
        const sparkle = document.createElement('span');

        sparkle.classList.add('floating-heart');
        sparkle.textContent = '✧';

        const rect = ball.getBoundingClientRect();

        sparkle.style.left = `${rect.left}px`;
        sparkle.style.top = `${rect.top}px`;

        document.body.append(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    });
});
