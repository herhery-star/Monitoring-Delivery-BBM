/**
 * Authentication Module
 * Mengatur visibilitas fitur khusus Supervisor (Input SO, Edit SO, Delete SO, Settings)
 */
export const Auth = {
  currentUser: {
    role: 'OPERATOR' // 'OPERATOR' | 'SUPERVISOR'
  },

  init() {
    this.updateUI();
  },

  isSupervisor() {
    return this.currentUser.role === 'SUPERVISOR';
  },

  toggleAuth() {
    if (this.isSupervisor()) {
      this.currentUser.role = 'OPERATOR';
      alert('Anda kembali ke Mode Operator.');
      this.updateUI();
    } else {
      const pin = prompt('Masukkan PIN Supervisor:');
      if (pin === '123456') {
        this.currentUser.role = 'SUPERVISOR';
        alert('Akses Supervisor Diberikan.');
        this.updateUI();
      } else if (pin !== null) {
        alert('PIN Salah!');
      }
    }
  },

  updateUI() {
    const supervisorElems = document.querySelectorAll('.supervisor-only');
    const authText = document.getElementById('authText');

    supervisorElems.forEach(el => {
      el.style.display = this.isSupervisor() ? 'flex' : 'none';
    });

    if (authText) {
      authText.innerText = this.isSupervisor() ? 'Supervisor' : 'PIN Auth';
    }
  }
};