import { loginView } from './loginView.js';
import { professorView, studentView } from './dashboardViews.js';
import { exerciseModalView, alertModalView } from './modalViews.js';
import { ModalController } from './ModalController.js';

export class AppController {
  constructor(service) {
    this.service = service;
    this.currentUser = null;
    this.activeTab = 'inicio';
    this.modal = new ModalController();
  }

  render() {
    document.getElementById('topActions').innerHTML = this.currentUser ? '<button class="logout" onclick="logout()">Sair</button>' : '';
    const root = document.getElementById('app');
    if (!this.currentUser) root.innerHTML = loginView();
    else root.innerHTML = this.currentUser.role === 'professor'
      ? professorView(this.service, this.currentUser, this.activeTab)
      : studentView(this.service, this.currentUser);
  }

  handleRoleChange(role) {
    document.getElementById('birthField').style.display = role === 'aluno' ? 'block' : 'none';
    document.getElementById('passField').style.display = role === 'professor' ? 'block' : 'none';
  }

  parseBrazilianDate(value) {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value);
    if (!match) return null;
    const [, day, month, year] = match;
    const date = new Date(Number(year), Number(month) - 1, Number(day));
    if (date.getFullYear() !== Number(year) || date.getMonth() !== Number(month) - 1 || date.getDate() !== Number(day)) return null;
    return `${year}-${month}-${day}`;
  }

  login() {
    const role = document.getElementById('role').value;
    const cpf = document.getElementById('cpf').value;
    const birthText = role === 'aluno' ? document.getElementById('birth').value.trim() : '';
    const credential = role === 'aluno' ? this.parseBrazilianDate(birthText) : document.getElementById('password').value;
    if (role === 'aluno' && !credential) {
      document.getElementById('loginError').textContent = 'Informe uma data válida no formato DD/MM/AAAA.';
      return;
    }
    const user = this.service.authenticate(role, cpf, credential);
    if (!user) {
      document.getElementById('loginError').textContent = 'Dados não encontrados. Confira as informações de demonstração.';
      return;
    }
    this.currentUser = user;
    this.activeTab = 'inicio';
    this.render();
  }

  logout() { this.currentUser = null; this.render(); }
  navigate(tab) { this.activeTab = tab; this.render(); }

  checkin() {
    if (this.service.registerPresence(this.currentUser.id)) this.render();
  }

  openExerciseModal(id) {
    const exercise = this.service.getExercise(id) || { name: '', description: '', instructions: '', video: '' };
    this.modal.show(exerciseModalView(exercise, id));
  }

  saveExercise(id) {
    const name = document.getElementById('eName').value.trim();
    if (!name) { alert('Informe o nome do exercício.'); return; }
    this.service.saveExercise({
      id: id || undefined,
      name,
      description: document.getElementById('eDesc').value.trim(),
      instructions: document.getElementById('eInst').value.trim(),
      video: document.getElementById('eVideo').value.trim(),
      professorId: this.currentUser.id
    });
    this.modal.close();
    this.render();
  }

  deleteExercise(id) {
    if (confirm('Deseja excluir este exercício?')) {
      this.service.deleteExercise(id);
      this.render();
    }
  }

  openAlertModal() { this.modal.show(alertModalView(this.service.getAlertLimit())); }

  saveAlert() {
    const limit = Number(document.getElementById('limit').value);
    if (!Number.isInteger(limit) || limit < 1 || limit > 90) {
      alert('Informe um número entre 1 e 90.');
      return;
    }
    this.service.setAlertLimit(limit);
    this.modal.close();
    this.render();
  }
}
