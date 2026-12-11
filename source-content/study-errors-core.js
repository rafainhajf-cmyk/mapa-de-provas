export const ERROR_STORE='mapa-study-errors-v1';
export const ERROR_REASONS={
 'never-studied':'Nunca estudei',
 'not-mastered':'Já estudei, mas não domino',
 forgot:'Já dominava, mas esqueci',
 attention:'Distração ou interpretação'
};
export function errorId(question,subject=''){
 const value=String(question||'').trim();
 const tec=/^(?:https:\/\/(?:www\.)?tecconcursos\.com\.br\/questoes\/|TEC[- :]*|tec:)?(\d+)(?:[/?#].*)?$/i.exec(value);
 return tec?'tec:'+tec[1]:String(subject).trim()+':'+value;
}
export function saveError(records,input,date=new Date().toISOString()){
 const question=String(input.question||'').trim(),subject=String(input.subject||'').trim(),topic=String(input.topic||'').trim(),reason=String(input.reason||'');
 if(!question||!subject||!topic)throw Error('Informe a questão, a matéria e o assunto.');
 if(reason&&!Object.hasOwn(ERROR_REASONS,reason))throw Error('Escolha um motivo válido.');
 const id=errorId(question,subject),old=records[id]||{};
 return {...records,[id]:{...old,id,question,subject,topic,reason,notes:String(input.notes??old.notes??''),createdAt:old.createdAt||date,updatedAt:date}};
}
export function errorSummary(records){
 const counts=Object.fromEntries([...Object.keys(ERROR_REASONS),'unclassified'].map(k=>[k,0]));
 for(const record of Object.values(records))counts[Object.hasOwn(ERROR_REASONS,record?.reason)?record.reason:'unclassified']++;
 return counts;
}
