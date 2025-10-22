# 🚀 Cara Menjalankan Aplikasi (Bahasa Indonesia)

## ✅ Aplikasi Sudah Berjalan!

Aplikasi Flask untuk prediksi harga rumah sudah berjalan di komputer Anda.

## 🌐 Cara Membuka Aplikasi

1. **Buka browser** (Chrome, Firefox, Edge, dll)
2. **Ketik alamat ini** di address bar:
   ```
   http://localhost:5000
   ```
   atau
   ```
   http://127.0.0.1:5000
   ```

3. **Tekan Enter**

## 📝 Cara Menggunakan

### 1. Isi Form Input
Masukkan detail properti rumah:
- **Luas Area (m²)**: Contoh: 100
- **Jumlah Kamar**: Contoh: 3
- **Alamat/Lokasi**: Pilih dari dropdown
- **Fasilitas**: Centang yang tersedia
  - 🅿️ Parkir
  - 📦 Gudang
  - 🛗 Lift/Elevator

### 2. Klik "Predict Price"
Sistem akan memproses data dan menampilkan:
- Harga prediksi dalam USD
- Harga prediksi dalam mata uang lokal
- Metrik performa model (R², RMSE, MSE)

### 3. Buat Prediksi Baru
Klik tombol "🔄 Make Another Prediction" untuk input baru

## 🛑 Cara Menghentikan Aplikasi

Untuk menghentikan server Flask:
1. Kembali ke terminal/command prompt
2. Tekan `Ctrl + C`

## 🔄 Cara Menjalankan Ulang

### Opsi 1: Double-click (Paling Mudah)
- Klik 2x file `run.bat`

### Opsi 2: Manual via Command Line
1. Buka Command Prompt atau PowerShell
2. Masuk ke folder project:
   ```
   cd "C:\Users\Aldrich\Downloads\house prediction web"
   ```
3. Jalankan aplikasi:
   ```
   python app.py
   ```

## 📱 Tampilan Aplikasi

Anda akan melihat halaman web dengan:
- **Background gradien ungu** yang indah
- **Form input** dengan desain modern
- **Tombol prediksi** yang interaktif
- **Hasil prediksi** dengan animasi smooth

## ⚠️ Troubleshooting

### Problem: "Port 5000 sudah digunakan"
**Solusi**: 
1. Tutup aplikasi lain yang menggunakan port 5000
2. Atau edit `app.py` dan ganti port:
   ```python
   app.run(debug=True, host='0.0.0.0', port=5001)
   ```

### Problem: "Module not found"
**Solusi**: Install ulang dependencies:
```
pip install -r requirements.txt
```

### Problem: Browser tidak bisa membuka
**Solusi**:
1. Pastikan aplikasi sudah running (lihat di terminal)
2. Coba refresh halaman (F5)
3. Coba browser lain

## 💡 Tips

- Model akan otomatis ditraining saat pertama kali dijalankan (tunggu beberapa detik)
- Data training diambil dari file `housePrice.csv`
- Model yang sudah ditraining disimpan di `house_price_model.pkl`
- Tekan `Esc` di keyboard untuk reset form

## 📞 Butuh Bantuan?

Jika ada error atau masalah:
1. Cek terminal untuk pesan error
2. Pastikan semua file ada di folder yang sama
3. Pastikan Python sudah terinstall (versi 3.8+)

---

Selamat menggunakan aplikasi prediksi harga rumah! 🏠✨

