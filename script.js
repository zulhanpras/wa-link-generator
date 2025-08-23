// Otomatis ganti mode light/night berdasarkan jam
window.addEventListener('load', () => {
    const hour = new Date().getHours();
    if(hour >= 18 || hour < 6) {
        document.body.classList.add('dark-mode');
        updateModeIcon();
    }
});

// Fungsi toggle mode manual
function toggleMode() {
    document.body.classList.toggle('dark-mode');
    updateModeIcon();
}

// Update ikon tombol 🌙 / ☀️
function updateModeIcon() {
    const btn = document.querySelector('.mode-switch');
    if(document.body.classList.contains('dark-mode')) {
        btn.textContent = '☀️';
    } else {
        btn.textContent = '🌙';
    }
}

// Fungsi buka WA
function ubahAppAbsent() {
    let nomor = document.getElementById('nomor').value.trim();
    let pesan = encodeURIComponent(document.getElementById('pesan').value.trim());

    if(nomor.startsWith('08')) {
        let nomorWA = '62' + nomor.substring(1);
        let link = `https://api.whatsapp.com/send/?phone=${nomorWA}&type=phone_number&app_absent=1`;
        if(pesan) link += `&text=${pesan}`;

        window.open(link, '_blank');
    } else {
        alert('Nomor harus dimulai dengan 08');
    }
}
