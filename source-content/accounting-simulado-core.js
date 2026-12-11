export const SEFAZ_CE_SECONDS_PER_QUESTION=180;

export function createExamAttempt(questionIds,now=Date.now(),secondsPerQuestion=SEFAZ_CE_SECONDS_PER_QUESTION){
 const ids=[...questionIds];
 if(!ids.length||new Set(ids).size!==ids.length)throw new Error('A tentativa precisa ter questões únicas.');
 if(!Number.isFinite(now)||!Number.isFinite(secondsPerQuestion)||secondsPerQuestion<=0)throw new Error('Tempo de prova inválido.');
 return {id:`${now}-${Math.random().toString(36).slice(2,10)}`,questionIds:ids,answers:{},startedAt:now,deadline:now+ids.length*secondsPerQuestion*1000,secondsPerQuestion};
}

export function answerExamQuestion(attempt,questionId,choice){
 if(!attempt.questionIds.includes(questionId))throw new Error('A questão não pertence a esta tentativa.');
 if(!/^[A-E]$/.test(choice))throw new Error('Alternativa inválida.');
 return {...attempt,answers:{...attempt.answers,[questionId]:choice}};
}

export function gradeExamAttempt(attempt,questions,submittedAt=Date.now()){
 const byId=new Map(questions.map(q=>[q.id,q]));
 const correctIds=[],wrongIds=[],unansweredIds=[];
 for(const id of attempt.questionIds){
  const question=byId.get(id);
  if(!question)throw new Error(`Questão ausente no caderno: ${id}`);
  const answer=attempt.answers[id];
  if(!answer)unansweredIds.push(id);
  if(answer&&answer===question.answer)correctIds.push(id);else wrongIds.push(id);
 }
 const elapsedSeconds=Math.min(Math.max(0,Math.ceil((submittedAt-attempt.startedAt)/1000)),Math.ceil((attempt.deadline-attempt.startedAt)/1000));
 return {attemptId:attempt.id,score:correctIds.length,total:attempt.questionIds.length,correctIds,wrongIds,unansweredIds,elapsedSeconds,submittedAt};
}

export function createRetryAttempt(attempt,questions,now=Date.now()){
 const result=gradeExamAttempt(attempt,questions,now);
 if(!result.wrongIds.length)throw new Error('Não há questões erradas para refazer.');
 return createExamAttempt(result.wrongIds,now,attempt.secondsPerQuestion||SEFAZ_CE_SECONDS_PER_QUESTION);
}
