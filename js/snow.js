
const snowContainer = document.querySelector('#snow');

function createSnowflake() {
    const snowflake = document.createElement('span');

    snowflake.classList.add('snowflake');

    if (Math.random() > 0.7) {
        snowflake.classList.add('fast');
    }

    snowflake.textContent = Math.random() > 0.5 ? '❄' : '✧';

    snowflake.style.left = `${Math.random() * 100}%`;

    snowflake.style.fontSize = `${Math.random() * 12 + 7}px`;

    snowflake.style.animationDuration = `${Math.random() * 6 + 5}s`;

    snowflake.style.setProperty(
        '--drift',
        `${Math.random() * 180 - 90}px`
    );

    snowContainer.append(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 11000);
}

setInterval(createSnowflake, 180);
