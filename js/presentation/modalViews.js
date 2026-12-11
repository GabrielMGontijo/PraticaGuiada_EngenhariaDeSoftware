import { escapeHtml as esc } from '../utils/formatters.js';

export function exerciseModalView(exercise, id) {
  return `<h2>${id ? 'Editar exercício' : 'Novo exercício'}</h2><div class="field"><label>Nome</label><input id="eName" value="${esc(exercise.name)}"></div><div class="field"><label>Descrição</label><textarea id="eDesc">${esc(exercise.description)}</textarea></div><div class="field"><label>Instruções técnicas</label><textarea id="eInst">${esc(exercise.instructions)}</textarea></div><div class="field"><label>URL do vídeo (YouTube ou link)</label><input id="eVideo" value="${esc(exercise.video)}" placeholder="https://..."></div><div class="modalfoot"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveExercise(${id || 0})">Salvar</button></div>`;
}

export function alertModalView(limit) {
  return `<h2>Configurar alerta de assiduidade</h2><p class="sub">Número de dias sem check-in para sinalizar o aluno.</p><div class="field"><label>Limite em dias</label><input id="limit" type="number" min="1" max="90" value="${limit}"></div><div class="modalfoot"><button class="btn secondary" onclick="closeModal()">Cancelar</button><button class="btn" onclick="saveAlert()">Salvar</button></div>`;
}
