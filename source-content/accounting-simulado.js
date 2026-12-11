import {QUESTIONS,FCC_DURATION_SECONDS,FCC_SECONDS_PER_QUESTION} from './accounting-sefaz-ce-2026.js?v=1';
import {createExamAttempt,answerExamQuestion,gradeExamAttempt,createRetryAttempt} from './accounting-simulado-core.js?v=1';
import {ERROR_STORE,ERROR_REASONS,errorId,saveError} from './study-errors-core.js?v=1';

const STORE='mapa-contab-sefaz-ce-simulados-v1';
const RESULTS='mapa-contab-results-v1';
const root=document.querySelector('#simulator');
const byId=new Map(QUESTIONS.map(q=>[q.id,q]));
let state=read(STORE,{active:null,history:[]});
let timerHandle;

function read(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||'null');return value&&typeof value==='object'&&!Array.isArray(value)?value:fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function formatTime(seconds){const safe=Math.max(0,seconds|0);return `${String(Math.floor(safe/60)).padStart(2,'0')}:${String(safe%60).padStart(2,'0')}`}
function elapsedLabel(seconds){const min=Math.floor(seconds/60),sec=seconds%60;return `${min} min ${String(sec).padStart(2,'0')} s`}
function startedIds(){return state.active?.questionIds||[]}
function answeredCount(){return startedIds().filter(id=>state.active.answers[id]).length}
function persist(){if(!write(STORE,state))root.querySelector('[data-status]')?.replaceChildren(document.createTextNode('Não foi possível salvar o progresso neste navegador.'))}

function historyHTML(){
 if(!state.history.length)return '';
 const rows=state.history.slice().reverse().slice(0,8).map(item=>`<li><strong>${item.score}/${item.total}</strong> · ${escapeHTML(item.mode)} · ${elapsedLabel(item.elapsedSeconds)} · ${new Date(item.submittedAt).toLocaleDateString('pt-BR')}</li>`).join('');
 return `<section class="simulado-history"><h2>Suas últimas tentativas</h2><ol>${rows}</ol></section>`;
}

function renderStart(){
 clearInterval(timerHandle);
 const active=state.active;
 root.innerHTML=`<section class="simulado-card simulado-intro"><p class="simulado-kicker">Caderno TEC · FCC · SEFAZ-CE 2026</p><h2>${active?'Você tem um simulado em andamento':'Refaça o caderno até chegar a 100%'}</h2><p>Este caderno reúne <strong>25 questões de Contabilidade</strong>, ordenadas por assunto. O gabarito só aparece depois que você entrega.</p><div class="simulado-facts"><span><strong>75 min</strong><small>para 25 questões</small></span><span><strong>3 min</strong><small>por questão</small></span><span><strong>A–E</strong><small>uma alternativa</small></span></div><p class="simulado-note">O edital prevê 4 horas para cada prova objetiva de 80 questões. Aqui, o relógio aplica 3 minutos por questão (25 × 3 = 75 minutos), como referência proporcional; este caderno TEC é organizado por assunto, não é a prova integral nem mantém a ordem oficial.</p><p class="simulado-note">Ao finalizar, você verá o resultado, poderá registrar o motivo de cada erro e refazer a prova inteira ou só as erradas. Questões erradas também entram em “Erros de estudo”.</p><div class="simulado-actions">${active?`<button class="simulado-primary" data-action="continue">Continuar tentativa (${answeredCount()}/${active.questionIds.length} respondidas)</button><button class="simulado-secondary" data-action="finish-active">Entregar tentativa em andamento</button>`:`<button class="simulado-primary" data-action="start-full">Iniciar prova completa · 75 min</button>`}</div><p class="simulado-status" data-status role="status"></p></section>${historyHTML()}`;
 root.querySelector('[data-action="start-full"]')?.addEventListener('click',()=>start(QUESTIONS.map(q=>q.id)));
 root.querySelector('[data-action="continue"]')?.addEventListener('click',renderActive);
 root.querySelector('[data-action="finish-active"]')?.addEventListener('click',()=>finish(Date.now()));
}

function start(ids,secondsPerQuestion=FCC_SECONDS_PER_QUESTION){
 state.active={...createExamAttempt(ids,Date.now(),secondsPerQuestion),currentIndex:0,mode:ids.length===QUESTIONS.length?'Caderno completo':'Refazer as erradas'};
 persist();renderActive();
}

function currentQuestion(){return byId.get(state.active.questionIds[state.active.currentIndex])}
function remaining(){return Math.max(0,Math.ceil((state.active.deadline-Date.now())/1000))}

function renderActive(){
 clearInterval(timerHandle);
 if(!state.active){renderStart();return}
 if(remaining()===0){finish(state.active.deadline);return}
 const attempt=state.active,q=currentQuestion(),position=attempt.currentIndex+1;
 const answers=attempt.questionIds.map((id,index)=>`<button type="button" class="simulado-question-number ${index===attempt.currentIndex?'is-current':''} ${attempt.answers[id]?'is-answered':''}" data-jump="${index}" aria-label="Questão ${index+1}${attempt.answers[id]?', respondida':', sem resposta'}">${index+1}</button>`).join('');
 root.innerHTML=`<section class="simulado-exam"><header class="simulado-exam-head"><div><p class="simulado-kicker">${escapeHTML(attempt.mode)} · ${attempt.questionIds.length} questões</p><h2>Questão ${position} de ${attempt.questionIds.length}</h2></div><div class="simulado-clock" role="timer" aria-live="off"><small>Tempo restante</small><strong data-clock>${formatTime(remaining())}</strong></div></header><nav class="simulado-question-map" aria-label="Ir para uma questão">${answers}</nav><p class="simulado-answer-count" data-answer-count>${answeredCount()} de ${attempt.questionIds.length} respondidas</p><article class="simulado-question"><p class="simulado-question-topic">${escapeHTML(q.title)}</p><div class="simulado-stem">${escapeHTML(q.stem)}</div><fieldset><legend>Escolha uma alternativa</legend>${q.choices.map(c=>`<label class="simulado-choice"><input type="radio" name="answer-${q.id}" value="${c.key}" ${attempt.answers[q.id]===c.key?'checked':''}><span><strong>${c.key})</strong> ${escapeHTML(c.text)}</span></label>`).join('')}</fieldset></article><div class="simulado-exam-actions"><button type="button" class="simulado-secondary" data-action="previous" ${position===1?'disabled':''}>← Anterior</button><button type="button" class="simulado-secondary" data-action="next" ${position===attempt.questionIds.length?'disabled':''}>Próxima →</button><button type="button" class="simulado-submit" data-action="submit">Entregar prova</button></div><p class="simulado-status" data-status role="status"></p></section>`;
 root.querySelectorAll('input[type="radio"]').forEach(input=>input.addEventListener('change',()=>{
  state.active=answerExamQuestion(state.active,q.id,input.value);persist();
  root.querySelector('[data-answer-count]').textContent=`${answeredCount()} de ${state.active.questionIds.length} respondidas`;
  root.querySelector(`[data-jump="${state.active.currentIndex}"]`)?.classList.add('is-answered');
 }));
 root.querySelectorAll('[data-jump]').forEach(button=>button.addEventListener('click',()=>move(Number(button.dataset.jump))));
 root.querySelector('[data-action="previous"]')?.addEventListener('click',()=>move(state.active.currentIndex-1));
 root.querySelector('[data-action="next"]')?.addEventListener('click',()=>move(state.active.currentIndex+1));
 root.querySelector('[data-action="submit"]')?.addEventListener('click',()=>{
  const unanswered=state.active.questionIds.length-answeredCount();
  if(unanswered&&!window.confirm(`Há ${unanswered} questão(ões) sem resposta. Ao entregar, elas contarão como erradas. Quer entregar mesmo assim?`))return;
  finish(Date.now());
 });
 timerHandle=setInterval(()=>{
  const seconds=remaining();
  const clock=root.querySelector('[data-clock]');if(clock){clock.textContent=formatTime(seconds);clock.classList.toggle('is-low',seconds<=300)}
  if(seconds===0)finish(state.active.deadline);
 },1000);
}

function move(index){if(index<0||index>=state.active.questionIds.length)return;state.active.currentIndex=index;persist();renderActive()}

function saveErrorClassification(question,reason){
 const records=read(ERROR_STORE,{}),id=errorId(question.id,'Contabilidade'),previous=records[id];
 const chosen=reason|| (Object.hasOwn(ERROR_REASONS,previous?.reason)?previous.reason:'');
 const updated=saveError(records,{question:question.id,subject:'Contabilidade',topic:question.title,reason:chosen});
 if(!write(ERROR_STORE,updated))root.querySelector('[data-status]')?.replaceChildren(document.createTextNode('A classificação não pôde ser salva neste navegador.'));
}

function finish(submittedAt){
 if(!state.active)return;
 clearInterval(timerHandle);
 const active=state.active,result=gradeExamAttempt(active,QUESTIONS,submittedAt);
 const full={...result,mode:active.mode,questionIds:[...active.questionIds],answers:{...active.answers}};
 state.history.push(full);state.active=null;persist();
 const oldResults=read(RESULTS,{});
 for(const id of full.questionIds)oldResults[`TEC-${id}`]=full.correctIds.includes(id)?'acertei':'errei';
 write(RESULTS,oldResults);
 for(const id of full.wrongIds){const q=byId.get(id);if(q)saveErrorClassification(q,'');}
 renderResult(full);
}

function renderResult(result){
 const percentage=Math.round(result.score/result.total*100),perfect=percentage===100;
 const missed=result.wrongIds.map(id=>{
  const q=byId.get(id),chosen=result.answers[id]||'Sem resposta';
  const record=read(ERROR_STORE,{})[errorId(q.id,'Contabilidade')];
  const reasons=Object.entries(ERROR_REASONS).map(([key,label])=>`<option value="${key}" ${record?.reason===key?'selected':''}>${escapeHTML(label)}</option>`).join('');
  return `<article class="simulado-review"><div><p class="simulado-question-topic">Questão ${q.order} · ${escapeHTML(q.title)}</p><p>Sua resposta: <strong>${chosen}</strong> · Gabarito do caderno: <strong>${q.answer}</strong></p><p class="simulado-review-choice">${escapeHTML(q.choices.find(c=>c.key===q.answer)?.text||'')}</p><a href="${escapeHTML(q.sourceUrl)}" target="_blank" rel="noopener">Abrir questão e resolução no TEC ↗</a></div><label>Motivo do erro<select data-reason="${q.id}"><option value="">Não informado</option>${reasons}</select></label></article>`;
 }).join('');
 root.innerHTML=`<section class="simulado-result"><p class="simulado-kicker">${escapeHTML(result.mode)} · finalizada</p><h2>${perfect?'Você acertou 100%!':'Resultado do simulado'}</h2><div class="simulado-score"><strong>${result.score}<span>/${result.total}</span></strong><span>${percentage}% de acerto</span></div><p>Tempo utilizado: <strong>${elapsedLabel(result.elapsedSeconds)}</strong>${result.unansweredIds.length?` · Sem resposta: <strong>${result.unansweredIds.length}</strong>`:''}</p>${perfect?'<p class="simulado-perfect">Caderno completo: todas as respostas corretas dentro do tempo registrado.</p>':`<p>${result.wrongIds.length} questão(ões) errada(s). Marque o motivo se quiser; sem escolha, fica “Não informado”.</p>`}<div class="simulado-result-actions"><button type="button" class="simulado-primary" data-action="retry-full">Refazer prova completa · 75 min</button>${result.wrongIds.length?`<button type="button" class="simulado-secondary" data-action="retry-wrong">Refazer só as ${result.wrongIds.length} erradas · ${formatTime(result.wrongIds.length*FCC_SECONDS_PER_QUESTION)}</button>`:''}<a class="simulado-secondary-link" href="contabilidade-exercicios.html">Voltar aos exercícios de Contabilidade</a></div>${missed?`<section class="simulado-review-list"><h3>Revisão das erradas</h3>${missed}</section>`:'<p>Não há questões para revisar. Você pode iniciar outra tentativa quando quiser.</p>'}<p class="simulado-note">O gabarito exibido vem do campo “Gabarito” deste caderno TEC; não foi revisado de forma independente. A classificação do erro fica ligada à questão e pode ser alterada em “Erros de estudo”.</p></section>${historyHTML()}`;
 root.querySelector('[data-action="retry-full"]')?.addEventListener('click',()=>start(QUESTIONS.map(q=>q.id)));
 root.querySelector('[data-action="retry-wrong"]')?.addEventListener('click',()=>start(result.wrongIds));
 root.querySelectorAll('[data-reason]').forEach(select=>select.addEventListener('change',()=>saveErrorClassification(byId.get(select.dataset.reason),select.value)));
}

window.addEventListener('storage',event=>{if(event.key===STORE){state=read(STORE,{active:null,history:[]});if(!state.active)renderStart()}});
renderStart();
