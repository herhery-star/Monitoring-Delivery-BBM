/**
 * OCR Field Extractor
 * Mengonversi teks hasil scan menjadi JSON terstruktur (Mock/Tesseract integration)
 */
export const FieldExtractor = {
  // Simulasi mengekstrak data dari dokumen Surat Pengantar Pengiriman
  extractMockData() {
    return {
      noSo: "4027544909",
      noPolisi: "DD8104RH",
      noLo: "8103200256",
      driver: "KF120 YUNUS",
      produk: "BIOSOLAR B35",
      jumlah: "8.0",
      tanggal: "2024-01-01 / 02:59:38"
    };
  }
};