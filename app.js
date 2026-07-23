/**
 * Application Entrypoint
 */
import { StorageAdapter } from './save.js';
import { Auth } from './auth.js';
import { Navigation } from './navigation.js';

window.Navigation = Navigation;
window.Auth = Auth;

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inisialisasi Storage & Context
  StorageAdapter.init();

  // 2. Inisialisasi Auth State
  Auth.init();

  // 3. Render View Default (Dashboard)
  Navigation.navigate('dashboard');
});