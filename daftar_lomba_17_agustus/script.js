document.addEventListener('DOMContentLoaded', function() {

    // Fitur Musik Latar
    const music = document.getElementById('bg-music');
    const musicToggleBtn = document.getElementById('music-toggle');
    const musicIcon = musicToggleBtn.querySelector('i');

    let isPlaying = true; // Musik otomatis diputar

    musicToggleBtn.addEventListener('click', () => {
        if (isPlaying) {
            music.pause();
            musicIcon.classList.remove('fa-volume-up');
            musicIcon.classList.add('fa-volume-mute');
        } else {
            music.play();
            musicIcon.classList.remove('fa-volume-mute');
            musicIcon.classList.add('fa-volume-up');
        }
        isPlaying = !isPlaying;
    });

    // Fitur Animasi saat Scroll (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Mengaktifkan saat 20% elemen terlihat
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Hentikan pengamatan setelah animasi dipicu
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('[data-animation]');
    animatedElements.forEach(el => {
        // Tentukan animasi berdasarkan atribut data
        const animationType = el.getAttribute('data-animation');
        el.style.animationName = animationType;

        // Amati elemen tersebut
        observer.observe(el);
    });

    // --- FITUR MODAL LOMBA (BARU) ---

    // Ambil elemen modal
    const lombaCards = document.querySelectorAll('.lomba-card');
    const modal = document.getElementById('lomba-modal');
    const closeBtn = document.querySelector('.close-btn');

    // Ambil elemen di dalam modal
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalDate = document.getElementById('modal-date');
    const modalPeserta = document.getElementById('modal-peserta-lomba');
    const modalInfo = document.getElementById('modal-info-tambahan');

    // Tambahkan event listener untuk setiap kartu lomba
    lombaCards.forEach(card => {
        card.addEventListener('click', () => {
            // Ambil data dari atribut data-* kartu yang diklik
            const title = card.getAttribute('data-lomba');
            const deskripsi = card.getAttribute('data-deskripsi');
            const tanggal = card.getAttribute('data-tanggal');
            const peserta = card.getAttribute('data-peserta-lomba');
            const infoTambahan = card.getAttribute('data-info-tambahan');

            // Isi konten modal dengan data yang diambil
            modalTitle.textContent = title;
            modalDescription.textContent = deskripsi;
            modalDate.textContent = tanggal;
            modalPeserta.textContent = peserta;
            modalInfo.textContent = infoTambahan;

            // Tampilkan modal
            modal.style.display = 'block';
        });
    });

    // Tutup modal saat tombol 'x' diklik
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    // Tutup modal saat mengklik di luar area modal
    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    });

});