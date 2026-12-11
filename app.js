/* Ponto de entrada: conecta a camada de apresentação aos serviços e repositórios. */
import { StorageRepository } from './js/repositories/StorageRepository.js';
import { AppService } from './js/services/AppService.js';
import { AppController } from './js/presentation/AppController.js';

const repository = new StorageRepository();
const service = new AppService(repository);
const controller = new AppController(service);

// A interface usa handlers inline nos templates; esta fachada os disponibiliza.
window.login = () => controller.login();
window.logout = () => controller.logout();
window.nav = tab => controller.navigate(tab);
window.checkin = () => controller.checkin();
window.exerciseModal = id => controller.openExerciseModal(id);
window.saveExercise = id => controller.saveExercise(id);
window.deleteExercise = id => controller.deleteExercise(id);
window.alertModal = () => controller.openAlertModal();
window.saveAlert = () => controller.saveAlert();
window.closeModal = () => controller.modal.close();

document.addEventListener('change', event => {
  if (event.target.id === 'role') controller.handleRoleChange(event.target.value);
});

controller.render();

// Máscara de data brasileira no campo de nascimento (DD/MM/AAAA).
document.addEventListener('input', event => {
  if (event.target.id !== 'birth') return;
  const digits = event.target.value.replace(/\D/g, '').slice(0, 8);
  event.target.value = digits.length > 4
    ? `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`
    : digits.length > 2
      ? `${digits.slice(0, 2)}/${digits.slice(2)}`
      : digits;
});
