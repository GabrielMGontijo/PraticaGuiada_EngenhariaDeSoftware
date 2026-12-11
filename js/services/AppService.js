// Camada de negócio: regras e operações do GymTrack.
export class AppService {
  constructor(repository) {
    this.repository = repository;
    this.data = repository.load();
  }

  persist() { this.repository.save(this.data); }
  getUsers() { return this.data.users; }
  getStudents() { return this.data.users.filter(user => user.role === 'aluno'); }
  getExercises() { return this.data.exercises; }
  getPresences() { return this.data.presences; }
  getAlertLimit() { return this.data.alerts.limit; }
  getStudent(id) { return this.data.users.find(user => user.id === id); }

  authenticate(role, cpf, credential) {
    const normalizedCpf = cpf.replace(/\D/g, '');
    const user = this.data.users.find(item => item.role === role && item.cpf === normalizedCpf);
    if (!user) return null;
    const valid = role === 'aluno' ? user.birth === credential : user.password === credential;
    return valid ? user : null;
  }

  lastPresence(studentId) {
    return this.data.presences
      .filter(item => item.studentId === studentId)
      .sort((a, b) => new Date(b.date) - new Date(a.date))[0]?.date;
  }

  daysSincePresence(studentId) {
    const last = this.lastPresence(studentId);
    return last ? Math.floor((Date.now() - new Date(last)) / 86400000) : 999;
  }

  hasPresenceToday(studentId) {
    return this.data.presences.some(item => item.studentId === studentId &&
      new Date(item.date).toDateString() === new Date().toDateString());
  }

  registerPresence(studentId) {
    if (this.hasPresenceToday(studentId)) return false;
    this.data.presences.push({ id: Date.now(), studentId, date: new Date().toISOString(), type: 'Check-in' });
    this.persist();
    return true;
  }

  saveExercise(exercise) {
    if (exercise.id) {
      this.data.exercises = this.data.exercises.map(item => item.id === exercise.id ? exercise : item);
    } else {
      this.data.exercises.push({ ...exercise, id: Date.now() });
    }
    this.persist();
  }

  deleteExercise(id) {
    this.data.exercises = this.data.exercises.filter(item => item.id !== id);
    this.persist();
  }

  getExercise(id) { return this.data.exercises.find(item => item.id === id); }

  setAlertLimit(limit) {
    this.data.alerts.limit = limit;
    this.persist();
  }
}
