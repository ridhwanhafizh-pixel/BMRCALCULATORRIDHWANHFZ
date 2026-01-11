// script.js - Kalkulator BMR
// Kelompok: [Nama Kelompok]
// Anggota: [Anggota 1, Anggota 2, Anggota 3]

// Inisialisasi saat dokumen dimuat
document.addEventListener('DOMContentLoaded', function() {
    console.log("Kalkulator BMR telah dimuat!");
    
    // Inisialisasi komponen
    initGenderSelector();
    initCalculateButton();
    initInputListeners();
    
    // Hitung BMR awal dengan nilai default
    calculateBMR();
});

// Fungsi untuk inisialisasi gender selector
function initGenderSelector() {
    const genderOptions = document.querySelectorAll('.gender-option');
    const genderInput = document.getElementById('gender');
    
    genderOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Hapus kelas active dari semua opsi
            genderOptions.forEach(opt => opt.classList.remove('active'));
            
            // Tambahkan kelas active ke opsi yang dipilih
            this.classList.add('active');
            
            // Update nilai input hidden
            genderInput.value = this.dataset.value;
            
            // Hitung ulang BMR
            calculateBMR();
            
            console.log(`Jenis kelamin dipilih: ${this.dataset.value}`);
        });
    });
}

// Fungsi untuk inisialisasi tombol hitung
function initCalculateButton() {
    const calculateBtn = document.getElementById('calculate-btn');
    calculateBtn.addEventListener('click', calculateBMR);
}

// Fungsi untuk inisialisasi listener input
function initInputListeners() {
    // Ambil semua input number
    const numberInputs = document.querySelectorAll('input[type="number"]');
    const activitySelect = document.getElementById('activity');
    
    // Tambahkan event listener untuk setiap input
    numberInputs.forEach(input => {
        input.addEventListener('input', function() {
            // Validasi input
            validateNumberInput(this);
            // Hitung ulang BMR
            calculateBMR();
        });
    });
    
    // Tambahkan event listener untuk select aktivitas
    activitySelect.addEventListener('change', calculateBMR);
}

// Fungsi validasi input number
function validateNumberInput(input) {
    const min = parseInt(input.min) || 0;
    const max = parseInt(input.max) || Infinity;
    const value = parseInt(input.value) || min;
    
    if (value < min) {
        input.value = min;
    } else if (value > max) {
        input.value = max;
    }
}

// Fungsi utama untuk menghitung BMR
function calculateBMR() {
    console.log("Menghitung BMR...");
    
    try {
        // Ambil nilai dari input
        const gender = document.getElementById('gender').value;
        const age = parseInt(document.getElementById('age').value);
        const weight = parseFloat(document.getElementById('weight').value);
        const height = parseFloat(document.getElementById('height').value);
        const activity = parseFloat(document.getElementById('activity').value);
        
        // Validasi input
        if (!isValidInput(age, weight, height)) {
            showError("Mohon isi data dengan benar!");
            return;
        }
        
        // Hitung BMR berdasarkan rumus Mifflin-St Jeor
        let bmr;
        if (gender === 'male') {
            // Rumus untuk pria
            bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
        } else {
            // Rumus untuk wanita
            bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
        }
        
        // Hitung kebutuhan kalori harian
        const dailyCalories = bmr * activity;
        
        // Tampilkan hasil dengan animasi
        displayResults(bmr, dailyCalories);
        
        // Log untuk debugging
        console.log({
            gender,
            age,
            weight,
            height,
            activity,
            bmr: bmr.toFixed(2),
            dailyCalories: dailyCalories.toFixed(2)
        });
        
    } catch (error) {
        console.error("Error dalam perhitungan BMR:", error);
        showError("Terjadi kesalahan dalam perhitungan. Mohon cek input Anda.");
    }
}

// Fungsi validasi input
function isValidInput(age, weight, height) {
    if (isNaN(age) || age < 15 || age > 100) {
        return false;
    }
    if (isNaN(weight) || weight < 30 || weight > 200) {
        return false;
    }
    if (isNaN(height) || height < 100 || height > 250) {
        return false;
    }
    return true;
}

// Fungsi untuk menampilkan hasil dengan animasi
function displayResults(bmr, dailyCalories) {
    const bmrElement = document.getElementById('bmr-result');
    const caloriesElement = document.getElementById('calorie-result');
    
    // Format angka dengan pemisah ribuan
    const formatNumber = (num) => {
        return Math.round(num).toLocaleString('id-ID');
    };
    
    // Animasi untuk BMR
    animateCounter(bmrElement, 0, bmr, 1000);
    
    // Animasi untuk kalori harian (dengan delay kecil)
    setTimeout(() => {
        animateCounter(caloriesElement, 0, dailyCalories, 1000);
    }, 300);
}

// Fungsi animasi counter
function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    const startValue = parseFloat(start);
    const endValue = parseFloat(end);
    
    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        // Gunakan easing function untuk animasi yang lebih smooth
        const easedProgress = easeOutCubic(progress);
        const currentValue = startValue + (endValue - startValue) * easedProgress;
        
        // Format dan update nilai
        element.textContent = Math.round(currentValue).toLocaleString('id-ID');
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Easing function untuk animasi yang lebih smooth
function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
}

// Fungsi untuk menampilkan error (opsional)
function showError(message) {
    // Anda bisa menambahkan modal error atau toast notification di sini
    console.error("Error:", message);
    alert(message);
}

// Fungsi untuk reset form (opsional, bisa ditambahkan tombol reset)
function resetForm() {
    // Reset semua input ke nilai default
    document.getElementById('age').value = 25;
    document.getElementById('weight').value = 70;
    document.getElementById('height').value = 170;
    document.getElementById('activity').selectedIndex = 0;
    
    // Reset gender selector
    const genderOptions = document.querySelectorAll('.gender-option');
    genderOptions.forEach(option => {
        option.classList.remove('active');
        if (option.dataset.value === 'male') {
            option.classList.add('active');
        }
    });
    document.getElementById('gender').value = 'male';
    
    // Hitung ulang
    calculateBMR();
    
    console.log("Form telah direset!");
}

// Fungsi untuk export hasil (opsional)
function exportResults() {
    const bmr = document.getElementById('bmr-result').textContent;
    const calories = document.getElementById('calorie-result').textContent;
    
    const resultText = `
Hasil Perhitungan BMR:
=======================
BMR Anda: ${bmr} kalori/hari
Kalori Harian: ${calories} kalori/hari

Data Input:
- Jenis Kelamin: ${document.getElementById('gender').value === 'male' ? 'Laki-laki' : 'Perempuan'}
- Usia: ${document.getElementById('age').value} tahun
- Berat Badan: ${document.getElementById('weight').value} kg
- Tinggi Badan: ${document.getElementById('height').value} cm
- Tingkat Aktivitas: ${document.getElementById('activity').options[document.getElementById('activity').selectedIndex].text}

Dihitung pada: ${new Date().toLocaleString('id-ID')}
    `;
    
    // Buat blob dan download
    const blob = new Blob([resultText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hasil-bmr-${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}