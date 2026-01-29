# Web Spinner Slot dengan Sistem Hadiah

Web spinner slot undian berhadiah dengan 4 jenis hadiah dan fitur pengaturan pemenang untuk hadiah spesial.

## 📋 Fitur

1. **4 Jenis Hadiah:**
   - Smartwatch (1 unit) - Random
   - Smartphone (1 unit) - Random
   - iPhone 16 (1 unit) - Bisa diatur pemenangnya
   - Yamaha Fazzio (1 unit) - Bisa diatur pemenangnya

2. **Pemenang Center di Slot:**
   - Pemenang akan selalu berada di tengah slot (center) saat animasi berhenti
   - Highlight hijau menandai posisi pemenang

3. **Panel Admin:**
   - Atur pemenang untuk iPhone 16 dan Yamaha Fazzio
   - Lihat dan hapus pemenang yang sudah diatur
   - Kelola hadiah dengan mudah

## 🗄️ Struktur Database

### Tabel `participants`
```sql
CREATE TABLE participants (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tabel `prizes`
```sql
CREATE TABLE prizes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type ENUM('smartwatch', 'smartphone', 'iphone16', 'fazzio') NOT NULL,
  quantity INT DEFAULT 1,
  is_special BOOLEAN DEFAULT FALSE,
  predefined_winner_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (predefined_winner_id) REFERENCES participants(id)
);
```

### Tabel `winners`
```sql
CREATE TABLE winners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  participant_id INT NOT NULL,
  prize_id INT NOT NULL,
  won_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (participant_id) REFERENCES participants(id),
  FOREIGN KEY (prize_id) REFERENCES prizes(id)
);
```

## 🚀 Instalasi

### 1. Setup Database
```bash
# Import database schema
mysql -u root -p nama_database < database.sql
```

### 2. Konfigurasi Environment
Buat file `.env.local` dengan isi:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=nama_database
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Jalankan Aplikasi
```bash
npm run dev
```

Buka browser: `http://localhost:3000`

## 📝 Cara Menggunakan

### Menambah Peserta
```sql
INSERT INTO participants (name) VALUES 
('Nama Peserta 1'),
('Nama Peserta 2'),
('Nama Peserta 3');
```

### Mengatur Pemenang iPhone 16 atau Yamaha Fazzio

**Cara 1: Melalui Panel Admin di Web**
1. Klik tombol "Tampilkan Panel Admin"
2. Pilih hadiah (iPhone 16 atau Yamaha Fazzio)
3. Pilih peserta yang akan menang
4. Klik "Atur Pemenang"

**Cara 2: Melalui SQL**
```sql
-- Cek ID peserta
SELECT id, name FROM participants;

-- Atur pemenang iPhone 16 (misal peserta ID 5)
UPDATE prizes 
SET predefined_winner_id = 5 
WHERE type = 'iphone16';

-- Atur pemenang Yamaha Fazzio (misal peserta ID 8)
UPDATE prizes 
SET predefined_winner_id = 8 
WHERE type = 'fazzio';
```

### Menghapus Pemenang yang Sudah Diatur
```sql
-- Hapus pemenang iPhone 16
UPDATE prizes 
SET predefined_winner_id = NULL 
WHERE type = 'iphone16';
```

### Cara Spin
1. Klik tombol "🎰 PUTAR"
2. Slot akan berputar selama 5 detik
3. Pemenang akan berhenti tepat di tengah (center) slot
4. Jika hadiah iPhone 16 atau Yamaha Fazzio sudah diatur pemenangnya, peserta tersebut yang akan menang
5. Hadiah lain (Smartwatch, Smartphone) akan random
6. Pemenang otomatis dicatat dan dihapus dari daftar peserta
7. Sistem otomatis pindah ke hadiah berikutnya

## 🎯 Urutan Hadiah

Sistem akan membagikan hadiah sesuai urutan:
1. Smartwatch
2. Smartphone
3. iPhone 16
4. Yamaha Fazzio

## 📱 Struktur Halaman

Aplikasi memiliki 2 halaman:

### 1. Halaman Utama (/) - Untuk Penonton
- **URL:** `http://localhost:3000/`
- Tampilan bersih tanpa panel admin
- TIDAK menampilkan informasi pemenang yang sudah diatur
- Hanya menampilkan hadiah saat ini dan daftar pemenang
- Cocok untuk ditampilkan ke publik/penonton

### 2. Halaman Admin (/admin) - Untuk Admin
- **URL:** `http://localhost:3000/admin`
- Panel admin lengkap untuk mengatur pemenang
- Menampilkan siapa yang sudah diatur sebagai pemenang
- Statistik lengkap (total hadiah, pemenang, peserta tersisa)
- Daftar lengkap peserta yang tersisa
- JANGAN tampilkan halaman ini ke penonton!

**Cara mengakses Admin Panel:**
- Klik link "Admin Panel" di bagian bawah halaman utama (teks kecil, tidak mencolok)
- Atau langsung akses: `http://localhost:3000/admin`

## 🔒 Keamanan

- Hanya iPhone 16 dan Yamaha Fazzio yang bisa diatur pemenangnya (is_special = TRUE)
- Smartwatch dan Smartphone selalu random
- Jika pemenang yang diatur tidak ada dalam daftar peserta, sistem akan memilih random

## 📊 Melihat History

```sql
-- Lihat semua pemenang
SELECT 
  w.id,
  p.name as pemenang,
  pr.name as hadiah,
  w.won_at as tanggal_menang
FROM winners w
JOIN participants p ON w.participant_id = p.id
JOIN prizes pr ON w.prize_id = pr.id
ORDER BY w.won_at DESC;
```

## 🎨 Tampilan

- **Slot Machine**: Lebar 400px, tinggi 5 item (60px per item)
- **Center Highlight**: Border hijau dengan background transparan
- **Current Prize**: Banner ungu gradient menampilkan hadiah yang sedang diundi
- **Winners List**: Card dengan gradient kuning dan badge hadiah
- **Admin Panel**: Panel kuning untuk pengaturan pemenang khusus

## 🛠️ Troubleshooting

### Peserta tidak muncul di slot
- Pastikan peserta belum menang (cek tabel winners)
- Pastikan database terkoneksi dengan benar

### Pemenang tidak center
- Sudah dipastikan menggunakan `CENTER_INDEX` untuk posisi pemenang
- Pemenang akan selalu berhenti di posisi tengah slot

### Hadiah tidak berganti otomatis
- Periksa apakah ada error di console
- Pastikan API `/api/prizes` dan `/api/winners` berfungsi

## 📦 Dependencies

- Next.js 14+
- React 18+
- mysql2
- Node.js 18+

## 📄 Lisensi

Bebas digunakan untuk keperluan pribadi dan komersial.

---

**Selamat mencoba! 🎉**