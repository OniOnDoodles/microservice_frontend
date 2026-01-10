# Frontend Microservice
## Prasyarat
- Node.js (versi 16 atau lebih baru direkomendasikan)
- npm

## Cara Instalasi & Menjalankan

1.  **Instalasi dependensi:**
    ```bash
    npm install
    ```

2.  **Menjalankan mode pengembangan (Development):**
    ```bash
    npm run dev
    ```
    Aplikasi akan berjalan di `http://localhost:5173` (port default Vite).

3.  **Build untuk produksi:**
    ```bash
    npm run build
    ```
    Hasil build akan tersedia di folder `dist/`.

4.  **Preview hasil build:**
    ```bash
    npm run preview
    ```

## Struktur Proyek Singkat
- `src/pages/`: Berisi halaman utama aplikasi (`BooksPage`, `InventoryPage`).
- `src/components/`: Komponen UI yang dapat digunakan kembali.
