import { escapeHtml as esc, formatDate as dateFmt } from '../utils/formatters.js';

export function professorView(service, current, tab) {
  const students = service.getStudents();
  const recent = service.getPresences().slice().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const student = id => service.getStudent(id);
  return `<div class="dashhead"><div><h1>Área do professor</h1><div class="sub">Olá, ${esc(current.name)}. Gerencie alunos, exercícios e assiduidade.</div></div><span class="tag">Professor</span></div><div class="tabs">${[['inicio','Visão geral'],['alunos','Alunos'],['exercicios','Exercícios'],['relatorios','Relatório de assiduidade']].map(([key,label]) => `<button class="${tab === key ? 'active' : ''}" onclick="nav('${key}')">${label}</button>`).join('')}</div>${tab === 'inicio' ? professorHome(service, students, recent, student) : tab === 'alunos' ? professorStudents(service, students) : tab === 'exercicios' ? professorExercises(service) : professorReports(service, students)}`;
}

function professorHome(service, students, recent, student) {
  const alertCount = students.filter(item => service.daysSincePresence(item.id) >= service.getAlertLimit()).length;
  return `<div class="statrow"><div class="stat"><b>${students.length}</b><span>Alunos cadastrados</span></div><div class="stat"><b>${service.getExercises().length}</b><span>Exercícios</span></div><div class="stat"><b>${alertCount}</b><span>Alunos em alerta</span></div></div><div class="grid"><section class="card"><h3>Atalhos</h3><div class="list"><div class="item"><div><strong>Cadastrar exercício</strong><small>Adicione instruções e vídeo demonstrativo.</small></div><button class="btn small" onclick="exerciseModal()">Adicionar</button></div><div class="item"><div><strong>Configurar alerta</strong><small>Defina o limite de dias úteis sem presença.</small></div><button class="btn small secondary" onclick="alertModal()">Configurar</button></div></div></section><section class="card"><h3>Últimos check-ins</h3>${recent.length ? `<div class="list">${recent.map(item => `<div class="item"><div><strong>${esc(student(item.studentId)?.name || 'Aluno')}</strong><small>${dateFmt(item.date)}</small></div><span class="tag ok">Presente</span></div>`).join('')}</div>` : '<div class="empty">Ainda não há check-ins.</div>'}</section></div>`;
}

function professorStudents(service, students) {
  return `<div class="card"><div class="dashhead"><div><h3>Alunos cadastrados</h3><div class="sub">Acompanhe o último registro de cada aluno.</div></div></div><div class="list">${students.map(item => { const days = service.daysSincePresence(item.id); const last = service.lastPresence(item.id); return `<div class="item"><div><strong>${esc(item.name)}</strong><small>Matrícula #${item.id} · Último check-in: ${last ? dateFmt(last) : 'Nunca'}</small></div><span class="tag ${days >= service.getAlertLimit() ? 'warn' : 'ok'}">${days >= service.getAlertLimit() ? 'Atenção' : 'Regular'}</span></div>`; }).join('')}</div></div>`;
}

function professorExercises(service) {
  const exercises = service.getExercises();
  return `<div class="card"><div class="dashhead"><div><h3>Exercícios de treino</h3><div class="sub">Cadastre e edite exercícios e seus vídeos.</div></div><button class="btn" onclick="exerciseModal()">+ Novo exercício</button></div>${exercises.length ? `<div class="list">${exercises.map(item => `<div class="item"><div><strong>${esc(item.name)}</strong><small>${esc(item.description)}</small></div><div class="actions"><button class="btn small secondary" onclick="exerciseModal(${item.id})">Editar</button><button class="btn small danger" onclick="deleteExercise(${item.id})">Excluir</button></div></div>`).join('')}</div>` : '<div class="empty">Nenhum exercício cadastrado.</div>'}</div>`;
}

function professorReports(service, students) {
  const limit = service.getAlertLimit();
  const regular = students.filter(item => service.daysSincePresence(item.id) < limit).length;
  const alert = students.length - regular;
  return `<div class="grid"><section class="card"><h3>Configuração de alerta de assiduidade</h3><p>Alerta quando o aluno fica ${limit} dias sem registrar presença.</p><button class="btn secondary" onclick="alertModal()">Alterar limite</button></section><section class="card"><h3>Resumo</h3><div class="statrow"><div class="stat"><b>${regular}</b><span>Regulares</span></div><div class="stat"><b>${alert}</b><span>Em alerta</span></div></div></section></div><section class="card" style="margin-top:16px"><h3>Relatório por aluno</h3><div class="tablewrap"><table><thead><tr><th>Aluno</th><th>Última presença</th><th>Dias sem presença</th><th>Status</th></tr></thead><tbody>${students.map(item => { const days = service.daysSincePresence(item.id); const last = service.lastPresence(item.id); return `<tr><td>${esc(item.name)}</td><td>${last ? dateFmt(last) : 'Sem registro'}</td><td>${days}</td><td><span class="tag ${days >= limit ? 'warn' : 'ok'}">${days >= limit ? 'Alerta' : 'Regular'}</span></td></tr>`; }).join('')}</tbody></table></div></section>`;
}

export function studentView(service, current) {
  const mine = service.getPresences().filter(item => item.studentId === current.id).sort((a, b) => new Date(b.date) - new Date(a.date));
  const last = mine[0];
  const exercises = service.getExercises();
  const alreadyCheckedIn = service.hasPresenceToday(current.id);
  return `<div class="dashhead"><div><h1>Treino do dia</h1><div class="sub">Olá, ${esc(current.name)}. Acompanhe seu treino e registre sua presença.</div></div><span class="tag">Aluno</span></div><div class="grid"><section class="card"><h3>Gym<span style="color:var(--lime)">Track</span></h3><p>Seu acompanhamento de treino e assiduidade em um só lugar.</p><div class="notice">${last ? 'Último check-in: ' + dateFmt(last.date) : 'Você ainda não possui check-ins registrados.'}</div><button class="btn wide" onclick="checkin()" ${alreadyCheckedIn ? 'disabled' : ''}>${alreadyCheckedIn ? 'Presença registrada hoje' : 'Registrar check-in'}</button></section><section class="card"><h3>Seu histórico</h3>${mine.length ? `<div class="list">${mine.slice(0, 6).map(item => `<div class="item"><div><strong>Check-in realizado</strong><small>${dateFmt(item.date)}</small></div><span class="tag ok">Presente</span></div>`).join('')}</div>` : '<div class="empty">Seu histórico aparecerá aqui.</div>'}</section></div><section class="card" style="margin-top:16px"><h3>Exercícios disponíveis</h3>${exercises.length ? `<div class="grid">${exercises.map(item => `<div class="card exercise"><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><p>${esc(item.instructions)}</p>${videoEmbed(item.video)}</div>`).join('')}</div>` : '<div class="empty">O professor ainda não cadastrou exercícios.</div>'}</section>`;
}

function videoEmbed(url) {
  let id = '';
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) id = parsed.pathname.slice(1);
    else if (parsed.hostname.includes('youtube.com')) id = parsed.searchParams.get('v') || parsed.pathname.split('/').pop();
  } catch (error) { /* link externo */ }
  return id ? `<iframe class="video" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Vídeo do exercício" allowfullscreen loading="lazy"></iframe>` : `<a href="${esc(url)}" target="_blank" rel="noopener">Abrir vídeo demonstrativo</a>`;
}
