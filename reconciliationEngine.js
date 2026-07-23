/**
 * Reconciliation Engine - Inti Bisnis Aplikasi Monitoring
 * Menghitung kecocokan volume pengiriman BBM berdasarkan Nomor SO.
 */
import { StorageAdapter } from './save.js';

export const ReconciliationEngine = {
  /**
   * Menghitung status rekonsiliasi seluruh SO yang terdaftar
   */
  calculateStatus() {
    const orders = StorageAdapter.getSalesOrders();
    const deliveries = StorageAdapter.getDeliveries();

    return orders.map(order => {
      let totalTarget = 0;
      let totalTerkirim = 0;

      order.items.forEach(item => {
        totalTarget += Number(item.volumeTarget || 0);

        // Filter pengiriman LO berdasarkan No SO dan Jenis Produk
        const itemDeliveries = deliveries.filter(
          d => d.noSo === order.noSo && d.produk.toLowerCase() === item.produk.toLowerCase()
        );

        const sumDelivered = itemDeliveries.reduce((acc, curr) => acc + Number(curr.jumlah || 0), 0);
        item.volumeTerkirim = sumDelivered;
        totalTerkirim += sumDelivered;
      });

      const sisaVolume = totalTarget - totalTerkirim;
      let status = "Belum Ada Pengiriman";

      if (totalTerkirim > 0 && totalTerkirim < totalTarget) {
        status = "Partial";
      } else if (totalTerkirim === totalTarget) {
        status = "Complete";
      } else if (totalTerkirim > totalTarget) {
        status = "Over Delivery";
      }

      return {
        noSo: order.noSo,
        tanggal: order.tanggal,
        items: order.items,
        totalTarget,
        totalTerkirim,
        sisaVolume,
        status
      };
    });
  }
};