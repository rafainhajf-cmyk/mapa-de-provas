import test from 'node:test';
import assert from 'node:assert/strict';
import {createExamAttempt,answerExamQuestion,gradeExamAttempt,createRetryAttempt} from './source-content/accounting-simulado-core.js';

const questions=[
 {id:'tec-1',answer:'B'},
 {id:'tec-2',answer:'D'},
 {id:'tec-3',answer:'A'}
];

test('a tentativa fica com tempo proporcional ao número de questões',()=>{
 const attempt=createExamAttempt(questions.map(q=>q.id),1000);
 assert.equal(attempt.startedAt,1000);
 assert.equal(attempt.deadline,1000+3*180_000);
 assert.deepEqual(attempt.answers,{});
});

test('a correção conta certas, erradas e sem resposta sem revelar gabarito antes de entregar',()=>{
 let attempt=createExamAttempt(questions.map(q=>q.id),1000);
 attempt=answerExamQuestion(attempt,'tec-1','B');
 attempt=answerExamQuestion(attempt,'tec-2','A');
 const result=gradeExamAttempt(attempt,questions,2000);
 assert.deepEqual({score:result.score,total:result.total,correctIds:result.correctIds,wrongIds:result.wrongIds,unansweredIds:result.unansweredIds},
  {score:1,total:3,correctIds:['tec-1'],wrongIds:['tec-2','tec-3'],unansweredIds:['tec-3']});
 assert.equal(result.elapsedSeconds,1);
});

test('o refazer das erradas inicia uma tentativa separada com três minutos por questão',()=>{
 let attempt=createExamAttempt(questions.map(q=>q.id),0);
 attempt=answerExamQuestion(attempt,'tec-1','B');
 attempt=answerExamQuestion(attempt,'tec-2','A');
 const retry=createRetryAttempt(attempt,questions,5000);
 assert.deepEqual(retry.questionIds,['tec-2','tec-3']);
 assert.equal(retry.deadline,5000+2*180_000);
 assert.notEqual(retry.id,attempt.id);
});

test('não aceita resposta fora da tentativa ou alternativa inexistente',()=>{
 const attempt=createExamAttempt(['tec-1'],1000);
 assert.throws(()=>answerExamQuestion(attempt,'tec-9','A'),/não pertence/i);
 assert.throws(()=>answerExamQuestion(attempt,'tec-1','F'),/alternativa/i);
});

import {QUESTIONS,FCC_DURATION_SECONDS,FCC_SECONDS_PER_QUESTION} from './source-content/accounting-sefaz-ce-2026.js';

test('o caderno TEC tem 25 questões completas, IDs únicos, cinco alternativas e gabarito fechado',()=>{
 assert.equal(QUESTIONS.length,25);
 assert.equal(FCC_DURATION_SECONDS,75*60);
 assert.equal(FCC_SECONDS_PER_QUESTION,3*60);
 assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,25);
 for(const q of QUESTIONS){
  assert.ok(q.stem.length>50,`enunciado curto na questão ${q.order}`);
  assert.deepEqual(q.choices.map(c=>c.key),['A','B','C','D','E']);
  assert.ok(q.choices.every(c=>c.text.length>0),`alternativa vazia na questão ${q.order}`);
  assert.ok(q.choices.some(c=>c.key===q.answer),`gabarito inválido na questão ${q.order}`);
 }
});
