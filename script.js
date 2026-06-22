
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slideCounter = document.getElementById('slideCounter');
const progressBar = document.getElementById('progressBar');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const slideList = document.getElementById('slideList');

let currentSlideIndex = 0;
let browserChartInstance = null;

slides.forEach((slide, idx) => {
    const titleEl = slide.querySelector('.slide-title') || slide.querySelector('h1');
    let titleText = titleEl ? titleEl.textContent.trim().replace(/<br>/g, ' ') : `Slide ${idx + 1}`;

    if (slide.classList.contains('theme-tp')) {
        titleText = `🛠️ [TP] ${titleText}`;
    }

    const li = document.createElement('li');
    li.className = `slide-item ${idx === 0 ? 'active' : ''}`;
    li.textContent = `${idx + 1}. ${titleText}`;
    li.addEventListener('click', () => {
        goToSlide(idx);
        sidebar.classList.remove('open');
    });
    slideList.appendChild(li);
});

const slideItems = document.querySelectorAll('.slide-item');

function updatePresentation() {
    slides.forEach((slide, idx) => {
        slide.classList.remove('active');
        slideItems[idx].classList.remove('active');
    });

    slides[currentSlideIndex].classList.add('active');
    slideItems[currentSlideIndex].classList.add('active');

    const activeItem = slideItems[currentSlideIndex];
    if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    slideCounter.textContent = `${currentSlideIndex + 1} / ${slides.length}`;
    const progressPercentage = ((currentSlideIndex + 1) / slides.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    prevBtn.disabled = currentSlideIndex === 0;
    nextBtn.disabled = currentSlideIndex === slides.length - 1;
    prevBtn.style.opacity = currentSlideIndex === 0 ? '0.5' : '1';
    nextBtn.style.opacity = currentSlideIndex === slides.length - 1 ? '0.5' : '1';

    if (currentSlideIndex === 6) {
        renderChart();
    }
}

function renderChart() {
    const ctx = document.getElementById('browserChart');
    if (!ctx) return;

    if (browserChartInstance) {
        browserChartInstance.destroy();
    }

    browserChartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Chrome', 'Safari', 'Edge', 'Firefox', 'Autres'],
            datasets: [{
                data: [65, 18, 5, 3, 9],
                backgroundColor: ['#3b82f6', '#0ea5e9', '#0284c7', '#f97316', '#64748b'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'right', labels: { font: { family: 'Inter', size: 12 } } }
            }
        }
    });
}

function goToSlide(index) {
    if (index >= 0 && index < slides.length) {
        currentSlideIndex = index;
        updatePresentation();
    }
}

function nextSlide() {
    if (currentSlideIndex < slides.length - 1) {
        currentSlideIndex++;
        updatePresentation();
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updatePresentation();
    }
}

nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
    } else if (e.key === 'ArrowLeft') {
        prevSlide();
    }
});

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
    }
});

updatePresentation();