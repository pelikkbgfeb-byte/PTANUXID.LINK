// =================================================================
// 1. DIGITAL CLOCK REAL-TIME AUTOMATIS
// =================================================================
function updateClock() {
    const clockElement = document.getElementById("liveClock");
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // Format 12 jam
    minutes = minutes < 10 ? '0' + minutes : minutes;
    
    clockElement.innerText = `${hours}:${minutes} ${ampm}`;
}
setInterval(updateClock, 1000);
updateClock();


// =================================================================
// 2. ANIMASI TEKS PROFILE BIO TYPEWRITER
// =================================================================
const bioTextElement = document.querySelector(".profile-bio");
const phrases = [
    "Premium AI Utilities & SaaS Ecosystem. ⚡",
    "Top-Up Game & Aplikasi Termurah Verified. 🎮",
    "Solusi Kerjaan Kantor Tanpa Lembur. 💼"
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
        charIndex--;
        bioTextElement.textContent = currentPhrase.substring(0, charIndex);
    } else {
        charIndex++;
        bioTextElement.textContent = currentPhrase.substring(0, charIndex);
    }

    let speed = isDeleting ? 20 : 50;
    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 2500; // Diam kebaca 2.5 detik
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
    }
    setTimeout(typeEffect, speed);
}
setTimeout(typeEffect, 500);


// =================================================================
// 3. AUTOMATIS ROTASI TESTIMONI PELANGGAN (CAROUSEL SLIDER)
// =================================================================
const testimonials = [
    { text: '"Gokil ScanText AI-nya cepet banget, ngebantu kerjaan kantor gua parah!"', user: "- @budi_korporat" },
    { text: '"Gak ragu beli produk editin premium di ANUXSTORE, respon adminnya secepat kilat!"', user: "- @andika_olshop" },
    { text: '"QRIS jualan gua jadi estetik parah semenjak di-custom di sini. Laris manis!"', user: "- @ci_meymey" }
];
let testiIndex = 0;
function rotateTestimonial() {
    testiIndex = (testiIndex + 1) % testimonials.length;
    document.getElementById("testiContent").innerText = testimonials[testiIndex].text;
    document.getElementById("testiUser").innerText = testimonials[testiIndex].user;
}
setInterval(rotateTestimonial, 4000); // Ganti ulasan otomatis tiap 4 detik


// =================================================================
// 4. BUTTON SHARE LINK HUB FUNCTION
// =================================================================
document.getElementById("btnShareHub").addEventListener("click", () => {
    const currentUrl = window.location.href;
    navigator.clipboard.writeText(currentUrl).then(() => {
        alert("Link Portal ANUXSTORE berhasil disalin! Tinggal bagikan ke temen lu cukk 🚀");
    }).catch(() => {
        alert("Gagal menyalin link secara otomatis.");
    });
});
