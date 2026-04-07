import './scss/main.scss';
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let positions = ['pos-1', 'pos-2', 'pos-3'];

function updateSlider() {
    const cards = document.querySelectorAll('.team-card');
    cards.forEach((card, index) => {
        card.classList.remove('pos-1', 'pos-2', 'pos-3');
        card.classList.add(positions[index]);
    });
}

nextBtn.addEventListener('click', () => {
    positions.unshift(positions.pop());
    updateSlider();
});

prevBtn.addEventListener('click', () => {
    positions.push(positions.shift());
    updateSlider();
});

const fbPrev = document.getElementById('fb-prev');
const fbNext = document.getElementById('fb-next');

let fbPositions = ['pos-active', 'pos-next', 'pos-prev'];

function updateComments() {
    const items = document.querySelectorAll('.comment-item');
    items.forEach((item, index) => {
        item.classList.remove('pos-active', 'pos-next', 'pos-prev');
        item.classList.add(fbPositions[index]);
    });
}

fbNext.addEventListener('click', () => {
    fbPositions.push(fbPositions.shift());
    updateComments();
});

fbPrev.addEventListener('click', () => {
    fbPositions.unshift(fbPositions.pop());
    updateComments();
});

document.addEventListener('DOMContentLoaded', () => {
    const getConsultation = document.querySelector('.getConsultation');
    const leaveRequest = document.querySelector('.leaveRequest');
    
    const openModal = (modalId) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    const closeAllModals = () => {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    };

    if (getConsultation) {
        getConsultation.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('modal-overlay');
        });
    }

    if (leaveRequest) {
        leaveRequest.addEventListener('click', (e) => {
            e.preventDefault();
            openModal('modal-apply');
        });
    }

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', closeAllModals);
    });

    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });
});