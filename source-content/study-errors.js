import {ERROR_STORE,ERROR_REASONS,errorId,saveError,errorSummary} from './study-errors-core.js?v=1';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=key=>{try{const value=JSON.parse(localStorage.getItem(key)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{}}catch{return {}}};
const options='<option value="">Não informado</option>'+Object.entries(ERROR_REASONS).map(([key,label])=>`<option value="${key}">${label}</option>`).join('');
const css=document.createElement('link');css.rel='stylesheet';css.href='./study-errors.css?v=2';document.head.append(css);
const panel=document.createElement('dialog');panel.className='study-errors';panel.id='studyErrors';panel.setAttribute('aria-labelledby','errorTitle');
panel.innerHTML=`<header><h2 id="errorTitle">Erros de estudo</h2><button type="button" data-error-close aria-label="Fechar erros de estudo">Fechar</button></header><p>Registre o que aconteceu para separar o que falta estudar do que precisa de reforço ou revisão. A classificação pode ser alterada depois.</p><form id="studyErrorForm"><input name="id" type="hidden"><div class="error-fields"><label>Matéria<input name="subject" required maxlength="160" placeholder="Ex.: Macroeconomia"></label><label>Assunto<input name="topic" required maxlength="250" placeholder="Ex.: Balanço de Pagamentos"></label></div><label>Questão (número do TEC, link ou identificação)<input name="question" required maxlength="300" placeholder="Ex.: 2558417 ou Simulado 3 — questão 12"></label><label>Por que errei?<select name="reason" aria-label="Por que errei?">${options}</select></label><label>Observação (opcional)<textarea name="notes" rows="2" maxlength="3000"></textarea></label><div class="error-actions"><button type="submit" class="error-primary">Salvar erro</button><button type="button" data-error-new>Novo registro</button></div><p id="errorStatus" role="status" aria-live="polite"></p></form><section aria-label="Resumo dos motivos"><h3>Seus erros por motivo</h3><div id="errorSummary"></div></section><div class="error-fields"><label>Filtrar por motivo<select id="errorReasonFilter"><option value="all">Todos os motivos</option>${options}</select></label><label>Filtrar por matéria<select id="errorSubjectFilter"><option value="">Todas as matérias</option></select></label></div><div class="error-actions"><button type="button" data-error-export>Exportar erros (.json)</button></div><div id="errorRecords"></div>`;
document.body.append(panel);
const form=panel.querySelector('form'),field=name=>form.elements.namedItem(name),status=panel.querySelector('#errorStatus');
const nav=document.querySelector('.main-header-navigation nav')||document.querySelector('header nav')||document.querySelector('header')||document.body;
const trigger=document.createElement('button');trigger.type='button';trigger.className='main-header-button study-errors-open';trigger.textContent='Erros de estudo';nav.insertBefore(trigger,nav.children[1]||null);
function records(){
 const out={...read(ERROR_STORE)};
 // Erros anteriores continuam sem motivo até uma escolha explícita; nenhuma migração é gravada.
 for(const [question,result]of Object.entries(read('mapa-contab-results-v1'))){if(result!=='errei')continue;const id=errorId(question,'Contabilidade');if(!out[id])out[id]={id,question,subject:'Contabilidade',topic:'Assunto não informado',reason:'',notes:''};}
 return out;
}
function render(){
 const all=Object.values(records()).filter(r=>r&&typeof r==='object'&&r.id),reason=panel.querySelector('#errorReasonFilter').value;
 const subjectSelect=panel.querySelector('#errorSubjectFilter'),subject=subjectSelect.value;
 subjectSelect.innerHTML='<option value="">Todas as matérias</option>'+[...new Set(all.map(r=>r.subject))].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(s=>`<option value="${esc(s)}">${esc(s)}</option>`).join('');subjectSelect.value=subject;
 const counts=errorSummary(Object.fromEntries(all.map(r=>[r.id,r])));
 panel.querySelector('#errorSummary').innerHTML=[...Object.entries(ERROR_REASONS),['unclassified','Não informado']].map(([key,label])=>`<span><strong>${counts[key]}</strong> ${label}</span>`).join('');
 const filtered=all.filter(r=>(reason==='all'||r.reason===reason)&&(!subject||r.subject===subject)).sort((a,b)=>String(b.updatedAt||'').localeCompare(String(a.updatedAt||'')));
 panel.querySelector('#errorRecords').innerHTML=filtered.length?filtered.map(r=>`<article><h4>${esc(r.subject)} · ${esc(r.topic)}</h4><p>Questão: ${esc(r.question)}</p><p><strong>${esc(ERROR_REASONS[r.reason]||'Não informado')}</strong></p>${r.notes?`<p>${esc(r.notes)}</p>`:''}<button type="button" data-error-edit="${esc(r.id)}">Alterar classificação</button></article>`).join(''):'<p>Nenhum erro registrado para este filtro.</p>';
}
function open(record={}){form.reset();for(const name of ['id','question','subject','topic','reason','notes'])field(name).value=record[name]||'';status.textContent='';render();if(!panel.open)panel.showModal();field(record.question?'reason':'subject').focus();}
trigger.addEventListener('click',()=>open());
panel.querySelector('[data-error-close]').onclick=()=>panel.close();
panel.querySelector('[data-error-new]').onclick=()=>open();
panel.querySelector('#errorReasonFilter').onchange=render;panel.querySelector('#errorSubjectFilter').onchange=render;
form.addEventListener('submit',event=>{event.preventDefault();try{const input=Object.fromEntries(new FormData(form)),next=saveError(read(ERROR_STORE),input);localStorage.setItem(ERROR_STORE,JSON.stringify(next));field('id').value=input.id||errorId(input.question,input.subject);status.textContent='Erro salvo neste navegador. Use o perfil ☁ para sincronizar com seus aparelhos.';render();refreshInline();}catch(error){status.textContent='Não foi possível salvar: '+error.message;}});
panel.addEventListener('click',event=>{const edit=event.target.closest('[data-error-edit]');if(edit)open(records()[edit.dataset.errorEdit]);});
panel.querySelector('[data-error-export]').onclick=()=>{const blob=new Blob([JSON.stringify({format:'mapa-study-errors-v1',exportedAt:new Date().toISOString(),records:records()},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='mapa-erros-de-estudo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
function context(select){
 const question=select.dataset.resultId;
 const article=select.closest('article')||document.getElementById('tec-'+question.replace(/^TEC-/i,''));
 const source=article?.querySelector('.exercise-source');
 const lines=source?[...source.childNodes].reduce((rows,node)=>{if(node.nodeName==='BR')rows.push('');else rows[rows.length-1]+=node.textContent;return rows;},['']).map(s=>s.trim()).filter(Boolean):[];
 const topic=lines.length>2?lines[1]:lines[0]||select.closest('[data-accounting-topic]')?.querySelector('h4')?.textContent?.trim()||'Assunto não informado';
 return {question,subject:'Contabilidade',topic};
}
function refreshInline(){
 const saved=read(ERROR_STORE);
 for(const select of document.querySelectorAll('select[data-result-id]')){
  let label=select.parentElement.nextElementSibling;
  if(!label?.classList.contains('error-inline'))label=null;
  if(!label){label=document.createElement('label');label.className='error-inline';label.append('Por que errei? ');const reason=document.createElement('select');reason.setAttribute('aria-label','Motivo do erro da questão '+select.dataset.resultId);reason.innerHTML=options;label.append(reason);const note=document.createElement('span');note.className='error-inline-status';note.setAttribute('role','status');label.append(note);select.parentElement.after(label);reason.addEventListener('change',()=>{const input=context(select);try{const previous=read(ERROR_STORE),id=errorId(input.question,input.subject);localStorage.setItem(ERROR_STORE,JSON.stringify(saveError(previous,{...input,reason:reason.value,notes:previous[id]?.notes||''})));note.textContent='Motivo salvo';refreshInline();if(panel.open)render();}catch(e){note.textContent='Não foi possível salvar: '+e.message;reason.value=read(ERROR_STORE)[errorId(input.question,input.subject)]?.reason||'';}});}
  label.hidden=select.value!=='errei';label.querySelector('select').value=saved[errorId(select.dataset.resultId,'Contabilidade')]?.reason||'';
 }
 const detail=document.querySelector('#detail[open] .detail-inner');
 if(detail&&!detail.querySelector('[data-error-question]')){const link=[...detail.querySelectorAll('a[href]')].find(a=>/tecconcursos\.com\.br\/questoes\/\d+/.test(a.href));if(link){const button=document.createElement('button');button.type='button';button.textContent='Registrar erro nesta questão';button.dataset.errorQuestion=link.href;button.dataset.errorSubject=detail.querySelector('.badge')?.textContent||'';button.dataset.errorTopic=detail.querySelector('h2')?.innerText?.split('\n').at(-1)?.trim()||'';detail.append(button);}}
}
document.addEventListener('change',event=>{if(event.target.matches?.('select[data-result-id]'))queueMicrotask(refreshInline);});
document.addEventListener('click',event=>{const button=event.target.closest('[data-error-question]');if(!button)return;const input={question:button.dataset.errorQuestion,subject:button.dataset.errorSubject||'',topic:button.dataset.errorTopic||''};open(records()[errorId(input.question,input.subject)]||input);});
let scheduled=false;
new MutationObserver(changes=>{if(changes.every(change=>panel.contains(change.target)))return;if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;refreshInline();});}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
window.addEventListener('storage',event=>{if([ERROR_STORE,'mapa-contab-results-v1'].includes(event.key)){if(panel.open)render();refreshInline();}});
document.addEventListener('study-sync-applied',()=>{if(panel.open)render();refreshInline();});
refreshInline();
