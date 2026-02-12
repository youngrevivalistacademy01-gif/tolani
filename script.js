// Intersection Observer for Scroll Reveals
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.3 });

document.querySelectorAll('.memory').forEach(el => observer.observe(el));

// Music Toggle Logic
function toggleMusic() {
    const music = document.getElementById('bg-music');
    if (music.paused) {
        music.play();
        document.querySelector('.music-control').innerText = "🎵 Playing Story...";
    } else {
        music.pause();
        document.querySelector('.music-control').innerText = "🎵 Click for Music";
    }
}

// The "No" button escape logic (adds a bit of fun)
const noBtn = document.getElementById('no-btn');
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * (window.innerWidth - noBtn.clientWidth);
    const y = Math.random() * (window.innerHeight - noBtn.clientHeight);
    noBtn.style.position = 'absolute';
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
});

// Celebration
function celebrate() {
    alert("I KNEW YOU'D SAY YES! ❤️ Can't wait for our Valentine's date!");
    // You could trigger confetti here
}