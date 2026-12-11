export const STORAGE_KEY = 'gymtrack_mvp_v1';

export const initialData = {
  users: [
    { id: 1, role: 'professor', name: 'Marina Costa', cpf: '12345678900', password: '1234' },
    { id: 2, role: 'aluno', name: 'Ana Souza', cpf: '11122233344', birth: '2002-04-18' },
    { id: 3, role: 'aluno', name: 'Lucas Lima', cpf: '55566677788', birth: '2001-09-02' },
    { id: 4, role: 'aluno', name: 'Pedro Alves', cpf: '99988877766', birth: '2003-01-12' }
  ],
  exercises: [
    { id: 1, name: 'Supino reto', description: 'Exercício para peitoral.', instructions: 'Mantenha os pés apoiados e controle a descida.', video: 'https://www.youtube.com/watch?v=rT7DgCr-3pg', professorId: 1 },
    { id: 2, name: 'Agachamento livre', description: 'Fortalecimento de membros inferiores.', instructions: 'Mantenha a coluna neutra e os joelhos alinhados.', video: 'https://www.youtube.com/watch?v=ultWZbUMPL8', professorId: 1 }
  ],
  presences: [
    { id: 1, studentId: 2, date: new Date(Date.now() - 86400000).toISOString(), type: 'Check-in' },
    { id: 2, studentId: 3, date: new Date(Date.now() - 3 * 86400000).toISOString(), type: 'Check-in' }
  ],
  alerts: { limit: 3, status: 'Ativo' }
};
