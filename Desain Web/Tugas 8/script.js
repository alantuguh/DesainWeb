// Menunggu hingga seluruh konten halaman dimuat
document.addEventListener('DOMContentLoaded', () => {

    // Ambil elemen yang dibutuhkan
    const themeSwitch = document.getElementById('theme-switch');
    const body = document.body;
    
    // Definisikan kunci untuk localStorage
    const temaKey = 'tema-mode';

    // --- 1. Fungsi untuk Menerapkan Tema ---
    // Fungsi ini akan dipanggil saat toggle diklik DAN saat halaman dimuat
    function terapkanTema(tema) {
        if (tema === 'dark') {
            body.classList.add('dark-mode');
            themeSwitch.checked = true; // Set toggle ke posisi "on"
        } else {
            body.classList.remove('dark-mode');
            themeSwitch.checked = false; // Set toggle ke posisi "off"
        }
    }

    // --- 2. Event Listener untuk Toggle ---
    // Saat toggle di-klik, ubah tema dan simpan pilihan
    themeSwitch.addEventListener('change', (event) => {
        if (event.target.checked) {
            // Jika dicentang (dark mode)
            localStorage.setItem(temaKey, 'dark');
            terapkanTema('dark');
        } else {
            // Jika tidak dicentang (light mode)
            localStorage.setItem(temaKey, 'light');
            terapkanTema('light');
        }
    });

    // --- 3. Cek Tema Saat Halaman Dimuat (Persistence) ---
    // Ambil tema yang tersimpan di localStorage
    const temaTersimpan = localStorage.getItem(temaKey);

    // Jika ada tema yang tersimpan, terapkan
    if (temaTersimpan) {
        terapkanTema(temaTersimpan);
    } else {
        // Jika tidak ada, gunakan light mode sebagai default
        terapkanTema('light');
    }

});