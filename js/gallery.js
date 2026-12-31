
const photoCards = document.querySelectorAll('[data-photo]');

const photoModal = document.querySelector('#photoModal');
const modalImage = document.querySelector('#modalImage');
const modalTitle = document.querySelector('#modalTitle');
const modalDescription = document.querySelector('#modalDescription');

const closeModal = document.querySelector('#closeModal');
const previousPhoto = document.querySelector('#previousPhoto');
const nextPhoto = document.querySelector('#nextPhoto');

const photos = Array.from(photoCards).map((card) => {
    const photo = card.closest('.photo-card');

    return {
        src: photo.querySelector('img').src,
        title: photo.querySelector('h3').textContent,
        description: photo.querySelector('p').textContent
    };
});

let currentPhoto = 0;

function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;

    const photo = photos[currentPhoto];

    modalImage.src = photo.src;
    modalTitle.textContent = photo.title;
    modalDescription.textContent = photo.description;

    photoModal.classList.add('active');

    document.body.style.overflow = 'hidden';
}

function hidePhoto() {
    photoModal.classList.remove('active');

    document.body.style.overflow = '';
}

photoCards.forEach((card) => {
    card.addEventListener('click', () => {
        showPhoto(Number(card.dataset.photo));
    });
});

closeModal.addEventListener('click', hidePhoto);

previousPhoto.addEventListener('click', () => {
    showPhoto(currentPhoto - 1);
});

nextPhoto.addEventListener('click', () => {
    showPhoto(currentPhoto + 1);
});

photoModal.addEventListener('click', (event) => {
    if (event.target === photoModal) {
        hidePhoto();
    }
});

document.addEventListener('keydown', (event) => {
    if (!photoModal.classList.contains('active')) return;

    if (event.key === 'Escape') {
        hidePhoto();
    }

    if (event.key === 'ArrowRight') {
        showPhoto(currentPhoto + 1);
    }

    if (event.key === 'ArrowLeft') {
        showPhoto(currentPhoto - 1);
    }
});
