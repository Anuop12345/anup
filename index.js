// Show the card when button is clicked
document.getElementById("openBtn").addEventListener("click", () => {
    const card = document.getElementById("card");
    card.style.display = "block";
    card.scrollIntoView({ behavior: "smooth" });
});

// Play/pause music
document.getElementById("musicBtn").addEventListener("click", () => {
    const music = document.getElementById("bgMusic");

    if (music.paused) {
        music.play();
        document.getElementById("musicBtn").textContent = "Pause Music ⏸️";
    } else {
        music.pause();
        document.getElementById("musicBtn").textContent = "Play Music 🎵";
    }
});

// Randomize heart positions, size, delay, and speed
const hearts = document.querySelectorAll(".heart-animation");

hearts.forEach((heart) => {
    const randomLeft = Math.floor(Math.random() * 100); // %
    const randomDelay = Math.random() * 5; // seconds
    const randomSize = 10 + Math.random() * 20; // px
    const randomDuration = 5 + Math.random() * 5; // seconds

    heart.style.left = `${randomLeft}%`;
    heart.style.width = `${randomSize}px`;
    heart.style.height = `${randomSize}px`;
    heart.style.animationDuration = `${randomDuration}s`;
    heart.style.animationDelay = `${randomDelay}s`;
});
