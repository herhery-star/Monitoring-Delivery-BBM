/**
 * Storage Adapter - Penanganan abstraksi penyimpanan data
 * Menyiapkan fondasi untuk integrasi Google Apps Script (GAS) di masa mendatang.
 */

const STORAGE_KEYS = {
  SO_DATA: 'spbu_so_database',
  LO_DATA: 'spbu_lo_database'
};

export const StorageAdapter = {
  // Inisialisasi default mock data jika LocalStorage masih kosong
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.SO_DATA)) {
      const defaultSO = [
        {
          noSo: "4027544909",
          tanggal: "2024-01-01",
          items: [
            { produk: "BIOSOLAR B35", volumeTarget: 16.0, volumeTerkirim: 8.0 }
          ]
        }
      ];
      localStorage.setItem(STORAGE_KEYS.SO_DATA, JSON.stringify(defaultSO));
    }

    if (!localStorage.getItem(STORAGE_KEYS.LO_DATA)) {
      const defaultLO = [
        {
          noSo: "4027544909",
          noLo: "8103200256",
          noPolisi: "DD8104RH",
          driver: "KF120 YUNUS",
          produk: "BIOSOLAR B35",
          jumlah: 8.0,
          tanggal: "2024-01-01 02:59:38",
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(STORAGE_KEYS.LO_DATA, JSON.stringify(defaultLO));
    }
  },

  getSalesOrders() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.SO_DATA) || '[]');
  },

  getDeliveries() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LO_DATA) || '[]');
  },

  async saveData(type, payload) {
    // Abstraksi Penuh: Nantinya diposisikan permintaan fetch() ke Google Apps Script (GAS)
    console.log(`[StorageAdapter] Saving ${type} data:`, payload);

    if (type === 'SO') {
      const current = this.getSalesOrders();
      current.push(payload);
      localStorage.setItem(STORAGE_KEYS.SO_DATA, JSON.stringify(current));
    } else if (type === 'LO') {
      const current = this.getDeliveries();
      current.push(payload);
      localStorage.setItem(STORAGE_KEYS.LO_DATA, JSON.stringify(current));
    }

    return { success: true, timestamp: new Date().toISOString() };
  }
};