
const intro = document.querySelector('#intro');
const envelope = document.querySelector('#envelope');
const openEnvelope = document.querySelector('#openEnvelope');
const website = document.querySelector('#website');

const tree = document.querySelector('#tree');
const lightsButton = document.querySelector('#lightsButton');

const giftBox = document.querySelector('#giftBox');
const giftHint = document.querySelector('#giftHint');
const secretMessage = document.querySelector('#secretMessage');

openEnvelope.addEventListener('click', () => {
    envelope.classList.add('open');

    openEnvelope.disabled = true;

    setTimeout(() => {
        intro.classList.add('hidden');
        document.body.classList.add('opened');
    }, 1200);
});

lightsButton.addEventListener('click', () => {
    tree.classList.toggle('lights-on');

    const lightsEnabled = tree.classList.contains('lights-on');

    lightsButton.textContent = lightsEnabled
        ? '✨ Выключить гирлянду'
        : '✨ Включить гирлянду';
});

giftBox.addEventListener('click', () => {
    if (giftBox.classList.contains('open')) return;

    giftBox.classList.add('open');

    giftHint.textContent = 'Твой маленький сюрприз 🤍';

    setTimeout(() => {
        secretMessage.classList.add('show');
        createHearts();
    }, 800);
});

function createHearts() {
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const heart = document.createElement('span');

            heart.classList.add('floating-heart');
            heart.textContent = '♡';

            heart.style.left = `${Math.random() * 100}%`;
            heart.style.top = `${60 + Math.random() * 30}%`;
            heart.style.fontSize = `${15 + Math.random() * 20}px`;

            document.body.append(heart);

            setTimeout(() => {
                heart.remove();
            }, 2000);
        }, i * 100);
    }
}

document.querySelector('#toMemories').addEventListener('click', () => {
    document.querySelector('#memories').scrollIntoView({
        behavior: 'smooth'
    });
});
