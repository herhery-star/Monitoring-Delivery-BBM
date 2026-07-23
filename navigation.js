/**
 * Navigation Router Controller
 */
import { Auth } from './auth.js';

export const Navigation = {
  routes: {
    'dashboard': 'dashboard.html',
    'ocr-scan': 'ocr-scan.html',
    'so-entry': 'so-entry.html',
    'history': 'history.html',
    'settings': 'settings.html'
  },

  async navigate(routeKey) {
    if (routeKey === 'so-entry' && !Auth.isSupervisor()) {
      alert('Akses Khusus Supervisor. Silakan login PIN terlebih dahulu.');
      return;
    }

    const viewPath = this.routes[routeKey] || 'dashboard.html';
    try {
      const response = await fetch(viewPath);
      const html = await response.text();
      document.getElementById('app-view').innerHTML = html;
      
      // Active state tab nav
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      
      if (window.lucide) {
        window.lucide.createIcons();
      }

      // Re-apply event handling & auth visibility rules
      Auth.updateUI();
      this.attachViewEvents(routeKey);
    } catch (err) {
      console.error("Gagal memuat view:", err);
    }
  },

  attachViewEvents(routeKey) {
    if (routeKey === 'ocr-scan') {
      const fileInput = document.getElementById('fileInput');
      if (fileInput) {
        fileInput.addEventListener('change', (e) => window.OCRController?.handleUpload(e));
      }
    }
  }
};