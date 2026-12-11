# Registro de alterações — ChatGPT e Claude

Entradas novas no topo. Formato: data — quem — o que mudou — arquivos — pendências.


## 2026-12-11 (ChatGPT) — Refazer caderno de Contabilidade SEFAZ-CE

- Adicionado modo de prova com as 25 questões de Contabilidade do caderno TEC enviado pelo usuário; respostas e gabarito aparecem apenas após a entrega.
- Temporizador de 75 minutos como referência proporcional (3 min por questão, conforme prova FCC de 80 questões/4h); o caderno é ordenado por assunto, não corresponde à prova integral nem à ordem oficial.
- Histórico de tentativas, repetição completa ou só das erradas, e classificação de erros no registro existente. Progresso do caderno anterior e demais dados preservados.
- Arquivos: accounting-simulado.{html,css,js}, accounting-simulado-core.js, accounting-sefaz-ce-2026.js, contabilidade-exercicios.html, package.json e accounting-simulado.test.mjs.
- Verificado: build, 5 testes novos e fluxo visual de início, resposta, entrega, gabarito e repetição. Na suíte completa, 45 passaram; falha preexistente em review-blocks.test.mjs (espera 81 seções, base atual tem 209).

## 2026-12-10 (ChatGPT) — Acesso visível ao registro de erros

- Conferência da publicação 748682d (READY) encontrou o novo botão fora da área visível em telas intermediárias, devido ao menu centralizado existente.
- Ajuste limitado: Erros de estudo logo após Mapa de Provas e menu com rolagem horizontal a partir do início. Formulário e dados permanecem iguais; versões de cache atualizadas.
- Arquivos: study-errors.js, study-errors.css, study-sync.js e HTMLs carregadores. Publicação autorizada como parte da mesma melhoria.

## 2026-12-10 (ChatGPT) — Motivo do erro no pré-edital (pedido explícito do usuário)

- Implementado: quatro classificações (nunca estudei; já estudei, mas não domino; já dominava, mas esqueci; distração/interpretação), sem opção presumida. Erros anteriores seguem como Não informado até escolha explícita.
- Campo ao selecionar Errei em Contabilidade; botão Registrar erro no detalhe das questões do mapa e do Normativo; painel Erros de estudo para qualquer matéria, com registro por questão/assunto, filtros, edição e exportação JSON.
- Preservação: nova chave mapa-study-errors-v1, sincronizada por questão no perfil existente. Sem migração destrutiva, alterações em gabaritos ou gravação nos baralhos. Histórico, notas e resultados anteriores permanecem intactos.
- Arquivos: source-content/study-errors{-core.js,.js,.css}, study-sync{-core.js,.js}, lib/study-sync-core.mjs, HTMLs que carregam sincronização, normativo.js, package.json e study-errors.test.mjs.
- Verificado: build (398 arquivos privados); 40/41 testes passam. A única falha é anterior à mudança: review-blocks.test.mjs espera 81 seções, mas a base já tem 209. Novos testes, login e sincronização aprovados. Navegador isolado: quatro motivos, filtros, recarga, sentinelas de resultados/notas/revisões preservadas, formulário a 390px; zero erros de console no fluxo conferido.
- Publicação autorizada pelo pedido atual no site existente; conferir READY e interface após o envio. Base para reversão: 526c746; produção anterior dpl_AbcK1rSbSSkQySm2cL1XnDbhkyvW. Backup local da revisão anterior em auditoria/pre-edital-base-2026-12-10.bundle (fora do repositório). Registro não equivale a backup dos dados pessoais reais.

## 2026-11-30 (Claude) — Contabilidade: reversão de perda em ativo reavaliado (autorizado: "pode")

- `contab-rev-20261129-impairment` passou à versão 2: quadro, pegadinha e exemplo somados aos blocos existentes.
- Fonte: CPC 01 (R1), itens 119 e 120 (Resolução CVM 90, leitura parcial do PDF). Exemplo numérico didático.
- Arquivos: `study-knowledge.json`, `REGISTRO_ALTERACOES.md`. Planilha: linha em "Conteúdos estruturados".
- Pendência: os outros 3 esquemas de 29/11 continuam sem linha na planilha.

## 2026-11-29 (Claude) — Contabilidade: revisões do estudo por questões (autorizado: "pode publicar")

- 4 esquemas novos, sem alterar os existentes: imobilizado (com a imagem original do usuário), impairment, caixa/PECLD e título ao custo amortizado.
- Novo tipo de bloco `image` em `study-knowledge.js` (só arquivos de `assets/`); versões de cache atualizadas.
- Arquivos: `study-knowledge.json`, `study-knowledge.js`, `study-knowledge-ui.js` (v6), `dificuldades.html`, `assets/contab-imobilizado-gastos-ativo.webp`.
- Testes: build ok; 14 passando e 1 falhando (81 seções da apostila), falha que já existia antes.
- Pendências: lançar na planilha de controle; normas CPC citadas de memória (só o art. 187 da Lei 6.404 conferido no Planalto).

## 2026-11-28 (Claude) — Poder de polícia: fluxo do ciclo depois das correções (pedido do usuário)

- No layout `original-first`, o esquema do assunto passa a vir depois do bloco de correções.
- Arquivos: `dificuldades.js` (v118), `dificuldades.html`.

## 2026-11-28 (Claude) — Seletor de matéria na leitura de Tributário (autorizado)

- O seletor rápido mostrava "AFO e Direito Financeiro" em conteúdos de Tributário porque a lista excluía essa matéria. Agora inclui a matéria aberta.
- Arquivos: `dificuldades.js` (v117), `dificuldades.html`.

## 2026-11-28 (Claude) — Poder de polícia e Retroatividade: original no topo (aprovado)

- Novo `visualPlacement: original-first`: imagem original aberta no topo, complementos embaixo.
- Poder de polícia: correções logo abaixo da imagem; ajustadas as remissões "acima/abaixo".
- Retroatividade: complemento novo com arts. 106 e 112 do CTN (Planalto, leitura parcial da página); a tabela repetida da imagem foi para a transcrição.
- Arquivos: `difficulty-data.json`, `dificuldades.js` (v116), `dificuldades.html`.
- Correção: `scripts/build.mjs` sobrescrevia os blocos de Poder de polícia com a cópia da raiz; agora respeita `original-first`.
- Pendência: textos antigos apenas reorganizados, não reconferidos nas fontes. Entradas "imagem original" das mesmas matérias seguem recolhidas.

## 2026-11-28 (Claude) — Ciência de Dados e Direito: imagens originais dos esquemas (aprovado e publicado)

- Restauradas as 10 imagens que o commit f95a8dc tinha trocado por texto: 8 de Ciência de Dados, Poder de polícia (Direito Administrativo) e Retroatividade × interpretação favorável (Tributário). As duas de Direito aparecem em dois materiais cada.
- O texto que as substituía ficou recolhido como transcrição. IDs preservados.
- Arquivo: `source-content/difficulty-data.json`.
- Aprovado pelo usuário em 28/11. Pendência: conferir a tela após o deploy.

## 2026-11-28 — Claude (Auditoria: árvore da Guruja e imagens originais dos esquemas)

- Feito (aprovado pelo usuário): sumário de Auditoria virou árvore igual à da Guruja; devolvidas as 31 imagens originais que o commit f95a8dc (19/11) tinha trocado por texto (o texto fica recolhido em "Texto editável do quadro"); incluídas 4 anotações do Drive como imagem; anotações de Normas Profissionais e Auditoria Fiscal repartidas entre os subtópicos; aud-01 movido para Utilização do trabalho de outros profissionais (v. nova).
- Pendente: atualizar o assunto de destino do aud-01 na planilha "Conteúdos estruturados" (senão um novo import desfaz); marcações feitas pelo usuário em trechos movidos de aud-a-01 e aud-d-01 podem não acompanhar; só 9 dos PDFs de Auditoria estão no Drive, os demais recortes não foram comparados com o original; Ciência de Dados e Direito também perderam imagens no f95a8dc.
- Testes: build ok; 31 passando e 4 falhando, as mesmas falhas anteriores. Teste de tela local não realizado (permissão negada no ambiente).
- Arquivos: source-content/difficulty-data.json, dificuldades.js, dificuldades.html, study-knowledge-ui.js, study-knowledge.json, assets/audit-drive-*.webp.

## 2026-11-27 — Claude (Estatística: separatrizes, dispersão, médias, valor esperado)

- Feito: incluídos 5 esquemas novos da matéria Estatística (est-01 a est-05): tipos de variáveis; separatrizes e interpolação; médias e assimetria; dispersão e propriedades; valor esperado. Aprovados pelo usuário em 2026-11-27.
- Verificado: contas dos exemplos refeitas à mão. Validação do pacote pelo parser de conhecimento.
- Pendente: conferência em fonte oficial; regra de Sturges não confirmada; tabela de tipos de variáveis e assimetria vêm de comentários do TEC; fórmula e propriedades de valor esperado não conferidas em livro; conferência visual no site ainda não feita; sincronização com a planilha "Conteúdos estruturados" não feita.
- Testes: 27 passando e 8 falhando, as mesmas falhas da `main` (sync-client, sync, test.mjs e 5 checagens de build/visual).
- Arquivos: source-content/study-knowledge.json, docs/REGISTRO_ALTERACOES.md.

## 2026-11-26 — Claude (Direito Administrativo: dispensa, art. 75, X, XVII e XVIII)

- Feito: publicado o esquema incremental admin-04-dispensa-incisos-x-xvii-xviii (quadro, pegadinhas e frase de memorização), aprovado pelo usuário.
- Verificado: incisos conferidos na página da Lei 14.133 no Planalto, por ferramenta que resume a página.
- Pendente: nenhum flashcard criado.
- Arquivos: source-content/study-knowledge.json, docs/REGISTRO_ALTERACOES.md.

## 2026-11-24 — Claude (Economia: 3 esquemas gerais aprovados e publicados)

- Feito: publicados os esquemas gerais de Microeconomia, Macroeconomia e Finanças Públicas (econ-micro, econ-macro, econ-fin), aprovados pelo usuário. Conteúdo sintetizado a partir da planilha Economia TEC, sem referência aos exercícios.
- Verificado: JSON dos blocos validado por parser e pelo importador; build passando; visual no site ainda não conferido.
- Pendente: conferência com fonte primária dos três esquemas; resolução das questões Micro 12 e Macro 984548; conferência das questões de Finanças Públicas sinalizadas na planilha.
- Testes: 31 passando e 4 falhando, as mesmas falhas anteriores (81 seções, sync-client, sync e test.mjs).
- Arquivos: source-content/study-knowledge.json (importado com scripts/import-study-knowledge.mjs).

## 2026-11-24 — Claude (AFO: flashcards de recuperação nas 20 seções, versão 3/4)

- Feito: adicionados flashcards de recuperação ativa (pergunta e resposta curta, extraídas das regras já presentes em cada seção) nos 20 esquemas AFO. Seções 03 e 04 em versão 4; demais em versão 3. Total de 160 flashcards.
- Verificado: cada resposta foi tirada dos blocos da própria seção; nenhuma informação nova foi incluída. Seção 18: o exemplo em R$ está no esquema-fonte (correção de afirmação anterior).
- Pendente: remover duplicação entre callouts de regras e parágrafos repetidos nas seções 03 e 04 (não feito, para não perder texto); conferências legais já listadas na seção 00 continuam abertas.
- Testes: 11 passando e 1 falhando na suíte de conhecimento (mesma falha pré-existente de "81 seções conservam IDs"). Build passando.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-24 — Claude (AFO: revisão consolidada, seções 03 e 04, versão 3)

- Feito: na seção 03, incluída a natureza jurídica das leis (complementar para organização, ordinária para instituição) e a pegadinha do PPA quadrienal. Na seção 04, o cuidado de que a finalidade definida segue, em regra, por instrumento de cooperação, enquanto só a transferência especial dispensa convênio.
- Verificado: art. 166-A, I e § 5º, na EC 105/2019 (repasse direto sem convênio; 70% em capital).
- Pendente: base do prazo quadrienal (ADCT, art. 35, § 2º; CF, art. 165, § 1º) e a redação consolidada da CF.
- Testes: 31 passando e 4 falhando, as mesmas falhas anteriores.
- Arquivos: source-content/study-knowledge.json (versão 3 das seções 03 e 04, importadas com scripts/import-study-knowledge.mjs).

## 2026-11-24 — Claude (AFO e Direito Financeiro: quadros e fluxogramas, versão 2)

- Feito: cada um dos 20 esquemas de AFO recebeu quadros comparativos e fluxogramas, montados só com o conteúdo já presente em cada esquema. Versão 2 dos registros afo-00 a afo-19. Os 217 registros existentes foram preservados.
- Limite: os quadros não substituem a conferência jurídica; as pendências de legislação continuam marcadas em cada seção.
- Testes: 31 passando e 4 falhando, as mesmas falhas anteriores à mudança (81 seções, sync-client, sync e test.mjs).
- Arquivos: source-content/study-knowledge.json (importado com scripts/import-study-knowledge.mjs).

## 2026-11-24 — Claude (AFO e Direito Financeiro: 20 esquemas publicados)

- Feito: incluídos 20 esquemas na base de conteúdos estruturados, na matéria "AFO e Direito Financeiro": a verificação de legislação (24/11/2026) e as 19 seções da apostila de AFO. Cada esquema traz regras, pegadinhas e cuidados em cartões, mais o texto de estudo em parágrafos.
- Os rótulos de questões do TEC e os rodapés do PDF foram retirados; os exemplos foram reescritos como exemplos gerais.
- Pendências de conferência marcadas em cada seção afetada: art. 166-A (70%), art. 73 e art. 43 e art. 37 da Lei 4.320, LC 224/2025 sobre o art. 14 da LRF, percentuais de pessoal (54% e faixas), art. 31 da LRF e Resolução de dívida, prazos da ARO (arts. 38), arts. 26 a 28 da LRF e MROSC.
- Limite conhecido: os quadros comparativos e fluxogramas exigidos pelo padrão não foram feitos; as tabelas do PDF viraram texto corrido. Os esquemas continuam abertos a revisão para ganhar quadros.
- Arquivos: source-content/study-knowledge.json (importado com scripts/import-study-knowledge.mjs).
- Testes: npm test com 8 falhas que já existiam antes desta alteração (mesmos resultados no estado anterior); npm run build ok.
- Pendências: conferir o site após o deploy (o site pede senha); conferir os itens legais marcados; a planilha "Conteúdos estruturados" ainda não recebeu essas linhas.

## 2026-11-23 — Claude (Base de cálculo e arbitramento: Lei Kandir × LC 214 no Apostila)

- Feito: nova seção "16-A" no Apostila de Tributário, logo após o quadro Kandir × LC 214 × LC 227. Traz o comparativo de base de cálculo (art. 15 e § 2º da Kandir; art. 12, § 4º da LC 214), o arbitramento (art. 18 × art. 13) e a tabela "o que memorizar", a partir do resumo enviado pelo usuário.
- Marcado como NÃO conferido: os artigos da LC 87 (13, 15, 16, 18) e da LC 214 (12, 13). A conferência no texto oficial não foi feita (acesso ao Planalto negado nesta sessão).
- Arquivos: source-content/apostila-data.json, docs/REGISTRO_ALTERACOES.md.
- Pendências: conferir os artigos no Planalto; decidir se a seção vai para cartão de esquema; publicação aguardando autorização.

## 2026-11-23 — Claude (Anotações de revisão no Apostila de Tributário)

- Feito: cada tópico da apostila ganhou um botão "?" que abre a caixa "O que eu tenho que revisar neste tópico". O texto fica salvo neste navegador (localStorage, chave mapa-tributario-revisao-v1). O botão fica amarelo quando há anotação.
- Feito: a linha "Combustíveis (monofasia)" do quadro Kandir × LC 214 × LC 227 agora compara as três colunas (Kandir, LC 214, LC 227), sem a lista longa.
- Arquivos: source-content/apostila.js, source-content/apostila.css, source-content/apostila.html (versão v=118), source-content/apostila-data.json.
- Pendências: anotações ficam só no navegador onde foram escritas; não sincronizam entre aparelhos. Conferir visualmente após o deploy (site pede senha).

## 2026-11-23 — Claude (Lei Kandir: combustíveis no quadro comparativo)

- Feito: no quadro "Lei Kandir × LC 214 × LC 227" (seção 15) entrou a linha "Combustíveis (monofasia)" com a lista de combustíveis monofásicos da LC 192/2022, art. 2º, e a diferença em relação à monofasia do IS e ao regime do IBS/CBS. Abaixo, uma tabela curta por combustível e um callout "quem tem monofasia". A lista longa anterior saiu do quadro.
- Arquivos: source-content/apostila-data.json.
- Pendências: revisão jurídica da linha de combustíveis antes de aprovar; publicação aguardando autorização.

## 2026-11-23 — Claude (Assuntos relacionados: todos os links, com a palavra de origem, e voltar à posição)

- Ajuste pedido: mostrar todos os relacionados (não só 3), indicando por qual palavra vieram.
- Feito: cada link mostra "· por: palavras". Ao abrir um relacionado aparece "← Voltar para [assunto de origem]", que restaura o assunto e a posição de rolagem. O botão só aparece no assunto aberto pelo link.
- Arquivos: source-content/study-knowledge-ui.js.

## 2026-11-23 — Claude ("Assuntos relacionados" nos esquemas, como na Apostila de Tributário)

- Feito: `source-content/study-knowledge-ui.js` mostra até 3 "Assuntos relacionados" ao final de um assunto, com esquemas da mesma matéria que compartilham palavras do título (score ≥ 2), em outro assunto. Clicar abre o assunto relacionado.
- Limite: só usa esquemas aprovados. Os cartões (rascunho) só mostrarão links depois da aprovação.
- Arquivos: source-content/study-knowledge-ui.js.

## 2026-11-23 — Claude (Direito Administrativo: poderes e poder de polícia em quadro e fluxo)

- Feito: `admin-12-…-cartoes` (poderes) passa a ter um quadro lado a lado (hierárquico, disciplinar, regulamentar e de polícia, com quem cada um alcança); `admin-13-…-cartoes` (poder de polícia) passa a ter um fluxograma das quatro etapas. Dados dos esquemas aprovados.
- Já estavam em quadro, sem alteração: admin-09 (princípios) e admin-10 (elementos).
- Continuam rascunho.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Direito Administrativo: quadros comparativos de Terceiro setor e agências)

- Pedido: quadros comparativos entre tipos (como nos quadros do Drive). Referência: quadros "Terceiro setor: OS, OSCIP e OSC" e "Agência reguladora × agência executiva".
- Feito: cartões rascunho `admin-15-…-cartoes` (OS × OSCIP em 2 quadros, OSC em 1 quadro, memorização e pegadinha) e `admin-14-…-cartoes` (AR × AE, memorização e pegadinha). Conteúdo a partir dos quadros do Drive; o restante do texto foi para "Ver explicação detalhada".
- Ainda não feito: os demais 35 cartões ainda não seguem o padrão de quadros comparativos.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Direito Administrativo: cartões com quadros no topo; texto no detalhe)

- Pedido: refazer no formato combinado (quadros comparativos e fluxogramas, pouco texto corrido).
- Feito: nos 36 rascunhos (33 cartões e 4 do Drive) os quadros e fluxogramas passam para o topo; parágrafos e explicações ficam em "Ver explicação detalhada". Só os destaques "Regra essencial"/"Pegadinha" continuam no topo. admin-29 recebeu um quadro com o conteúdo já existente (estoque de segurança × ponto de pedido), sem novos dados.
- Ainda rascunho. Não aprovado.
- Pendências: revisão jurídica dos 4 do Drive; ajustar quadros que ficarem longos demais.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Direito Administrativo: 33 cartões voltam a rascunho)

- Motivo: o usuário conferiu o site e os cartões não seguem o formato combinado (quadros comparativos, fluxogramas e pouco texto corrido). Os cartões só reorganizaram o texto dos esquemas.
- Feito: os 33 `…-cartoes` voltaram para `draft`. Nenhum conteúdo alterado.
- Pendência: refazer em quadros comparativos e fluxogramas, com a explicação detalhada recolhida, antes de qualquer nova aprovação.

## 2026-11-23 — Claude (Direito Administrativo: 33 cartões aprovados para o site)

- Autorização do usuário: aprovar os cartões.
- Feito: 33 cartões `…-cartoes` (8 de licitações e 25 de admin-09 a admin-33) mudaram para `approved`. O conteúdo é o mesmo dos esquemas já aprovados da planilha; só a forma mudou.
- Não aprovados: os 4 rascunhos do Drive (poderes, atos, hierárquico, polícia). Não foram conferidos com a legislação atual e pedem revisão jurídica (Tema 532 do STF, CTN art. 78).
- Atenção: os esquemas originais continuam aprovados ao lado dos cartões, então o site mostra os dois. Não alterei os originais.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Direito Administrativo: 25 rascunhos em formato de cartão, admin-09 a admin-33)

- Pedido: continuar o formato cartão nos demais tópicos de Direito Administrativo.
- Feito: 25 rascunhos `…-cartoes` (status `draft`), a partir dos esquemas aprovados da planilha de admin-09 a admin-33. Mesma regra dos licitações: topo com 1º parágrafo e callouts "Regra essencial"/"Pegadinha"; resto em "Ver explicação detalhada". Conteúdo mantido.
- Não feito: admin-34 ("Questões pontuais: eventos") não é um tópico de matéria e ficou de fora; os esquemas `admin-rasc-*` continuam como estão.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Licitações: 8 rascunhos em formato de cartão)

- Pedido: Direito Administrativo no formato cartão da apostila de Tributário (topo curto, explicação detalhada ao clicar).
- Feito: 8 rascunhos (`draft`) `admin-01-…-cartoes` a `admin-08-…-cartoes`, a partir dos esquemas aprovados da planilha. Topo: 1º parágrafo e callouts "Regra essencial" e "Pegadinha". Restante em `detail` ("Ver explicação detalhada"). Conteúdo mantido; nada apagado.
- Não feito: os 8 esquemas `admin-rasc-*` (rascunhos por questão, já aprovados no status) não foram reorganizados. Aprovação e merge dependem de autorização.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Direito Administrativo: quadros do Drive como rascunhos de esquema)

- Pedido: esquema de Direito Administrativo em cartões curtos, com explicação detalhada ao clicar, como na apostila de Tributário.
- Feito: 4 rascunhos (status `draft`, não publicados) em `source-content/study-knowledge.json`, extraídos dos quadros do Drive (Poderes, Atos administrativos, Poder hierárquico, Poder de polícia): admin-12 (Poderes; hierárquico), admin-10 (atos), admin-13 (polícia). Blocos: tabela curta, callout "Para lembrar" e bloco `detail` com a explicação completa.
- Não conferido com a legislação atual; Tema 532 do STF e a redação de CTN art. 78 precisam de conferência antes de aprovar.
- Pendências: conferência jurídica; aprovação (status `approved`) só com autorização; restante das matérias de Direito Administrativo; exercícios enviados pelo usuário.
- Arquivos: source-content/study-knowledge.json.

## 2026-11-23 — Claude (Dificuldades por matéria: autofiltro de conteúdos na Biblioteca de todas as matérias)

- Pedido do usuário: o filtro por conteúdo só aparecia no "Todo o conteúdo da matéria" e faltava em Direito Administrativo e nas demais matérias da Biblioteca.
- Feito: `uniformLibraryHTML` passa a mostrar o painel "Filtrar conteúdos" com os tópicos de `libraryTopics` de cada matéria, usando o mesmo estado (`state.contentFilter`) do filtro existente.
- Não feito: esquema de Direito Administrativo (apostila dentro de Dificuldades) e conferência visual no site.
- Arquivos: source-content/dificuldades.js.
- Pendências: conferência visual após deploy; decidir merge no main.

## 2026-11-22 — Claude (Apostila de Tributário: conferência do quadro Kandir × LC 214 × LC 227 com o art. 174)

- Conferido no Planalto: art. 174 da LC 227 (dispositivos da LC 214 alterados, incluídos e revogados, até o art. 493-A) e arts. 175 a 182 (vigência e efeitos). Quadro da seção 15 reescrito com esses dados e 4 linhas novas (campo de incidência, split payment, plataformas, base de cálculo).
- Não conferido: conteúdo novo de cada dispositivo do art. 174 (lido só como lista); arts. 183 a 185 da LC 227; coluna "Antes" da última linha do ITCMD.
- Arquivos: source-content/apostila-data.json, apostila.js, apostila.html.

## 2026-11-22 — Claude (Apostila de Tributário: quadros Kandir × LC 214 × LC 227 e IPVA/ITCMD)

- Volume Comparativo: novas seções 15 (Lei Kandir × LC 214 × LC 227) e 16 (IPVA e ITCMD, antes × EC 132/137 × LC 227), em roxo (conteúdo acrescentado).
- Conferido no texto do Planalto (LC 227): art. 167 (única alteração direta da Kandir), arts. 104–131, 132–145, 146–164 e 182; LC 227 não menciona IPVA.
- Não conferido: alterações da LC 227 à LC 214 (art. 174) ponto a ponto; colunas LC 214, EC 132/137 e "Antes" repetem a apostila.
- Arquivos: source-content/apostila-data.json, apostila.js, apostila.html. Gerador: /tmp/ap/gen6.py.

## 2026-11-22 — Claude (cores: Literalidade x acrescentado nos volumes LC 214, LC 227, EC 132 e Kandir)
- Pedido do usuário: nos volumes separados, o que vem dos resumos do Literalidade fica em preto e o que eu acrescentei fica em outra cor.
- Feito: campos `origin`/`rowOrigins` no `apostila-data.json` (linhas de tabela e avisos "Atenção"); `review-blocks.js` e `review-blocks.css` passam a pintar de roxo (classe `origem-add`) o que não estava nos resumos; legenda "Cores: o que veio do Literalidade" no início de cada um dos quatro volumes.
- Método e limite: classificação por intervalo de artigos e temas do índice dos resumos do Drive (EC 132 Bloco 1; LC 214 Blocos 2, 3, 4 e Imposto Seletivo; CGIBS e PAF do IBS; ICMS Blocos 2, 3-a e 3-b). Não conferi frase por frase se o resumo trouxe cada detalhe do artigo. Na dúvida, marcado como acrescentado. Avisos "Atenção" que escrevi: roxos. A seção original 3.1 do comparativo não foi classificada.
- Roxo (acrescentado), entre outros: LC 214 arts. 84 em diante (exceto IS arts. 409–435), IS arts. 436–438 e 475–476; LC 227 arts. 103 a 131 e 170 a 172; Kandir arts. 24-A, 31 e 31-A; EC 132 arts. 6º a 23 e várias linhas do art. 1º, 2º, 3º, 4º e 5º sem tema nos resumos.
- Arquivos: source-content/apostila-data.json, review-blocks.js, review-blocks.css, apostila.js (?v), apostila.html, dificuldades.js/.html.

## 2026-11-22 — Claude (Apostila de Tributário: volume só da EC 132)

- Pedido: fazer com a EC 132 o mesmo que com a LC 214 e a LC 227 (só o que é novo).
- Volume novo "EC 132/2023: só o que é novo" (13 seções), a partir de `ec132-cobertura.md`: art. 1º (CF: IBS, CBS, IS, Comitê Gestor, repartição), art. 2º (ADCT e transição), arts. 3º a 5º, arts. 6º a 9º (cesta básica, regimes diferenciados) e arts. 10 a 23 (serviços financeiros, fundo de compensação, revogações, vigência), mais os pontos de atenção da leitura.
- Fora, por terem volumes próprios: art. 155 (ITCMD e IPVA), art. 156, §1º, III (IPTU) e arts. 16 e 17 da emenda (ITCMD).
- Leitura automática do Planalto, não verbatim e não conferida com o texto oficial; aviso no topo do volume.
- Arquivos: apostila-data.json, apostila.js, apostila.html (cache v114).
- Pendências: conferência visual no site e conferência do resumo com o Planalto.

## 2026-11-22 — Claude (Apostila de Tributário: volumes só da LC 214 e só da LC 227)

- Pedido: uma parte só da LC 214 (o que não existia antes e não está no comparativo com a Kandir) e outra só da LC 227 (só tópicos novos, sem o que ela alterou da LC 214).
- LC 214/2025: volume novo "LC 214/2025: só o que é novo", com alíquotas padrão e de referência, split payment, pagamento indevido e ressarcimento, apuração assistida, cadastro único e documento fiscal eletrônico, regimes aduaneiros especiais, ZPE e bens de capital, cashback e cesta básica, regimes diferenciados, regimes específicos, regimes da CBS, administração do IBS/CBS, Imposto Seletivo, ZFM e ALC, compras públicas e compensação de benefícios de ICMS, turista, PNCT e CGIBS provisório. Fora: local, base, crédito, importação e exportação, sujeitos, transição de alíquotas e combustíveis (já em outros volumes).
- LC 227/2026: volume novo "LC 227/2026: só o que é novo", com CGIBS (arts. 1º a 53), processo administrativo do IBS (54 a 101), distribuição da arrecadação (104 a 131) e arts. 170 a 172. Fora: o que alterou na LC 214, ITCMD, ITBI e saldos e estoques do ICMS (volumes próprios).
- Fonte: resumos por artigo em `complemento-lc214.md`, `complemento-lc214-arts-342-544.md` e `lc227-cobertura.md` (leitura automática do Planalto, não verbatim, com marcas "conferir"). Não foram conferidos com o texto oficial nesta etapa; cada volume traz aviso no topo. Notas internas ("ler na próxima passada", "cartão N") foram retiradas.
- Nenhuma seção ou bloco original foi alterado. Arquivos: apostila-data.json, apostila.js, apostila.html (cache v113).
- Pendências: conferência visual no site; conferir o resumo por artigo com o DOU; a seção da Cesta Básica Nacional e algumas linhas dos regimes diferenciados trazem "conferir" ou texto truncado na origem.

## 2026-11-22 — Claude (Apostila de Tributário: volumes só da Lei Kandir e só dos convênios)

- Pedido: separar a parte só dos convênios e a parte só da Lei Kandir.
- Dois volumes novos no menu: "Lei Kandir (LC 87/1996)" e "Convênios de ICMS". Em `apostila.js` foram incluídos na lista e a seção 3.1 (Kandir alterada) foi para o primeiro; 3.2 (LC 192) e 12 a 12.6 foram para o segundo.
- Conteúdo novo: resumo da LC 87 por artigo (21 blocos, arts. 1º a 36) e das LC 24/1975, LC 160/2017 e LC 192/2022 por artigo, tirados da Parte II de `apostila-revisao-rapida.md`. É leitura automática das páginas do Planalto, não texto verbatim; a nota "Como usar" avisa para conferir no DOU. Referências internas a "cartão" foram removidas.
- Nenhuma seção ou bloco original foi alterado; só o campo `volume` de 3.1, 3.2 e 12 a 12.6.
- Pendências: conferência visual no site; os resumos por artigo não foram conferidos com o texto oficial nesta etapa.
- Arquivos: apostila-data.json, apostila.js, apostila.html.

## 2026-11-22 — Claude (Apostila de Tributário: volumes corrigidos, cartão de RMIT e revisão rápida)

- Problema: o menu da apostila (Lei Kandir × Reforma, LC 236, LC 227, IPVA, ITCMD, RMIT, Lei Ordinária × LC, Ações) separava os assuntos por posição no arquivo. Depois que seções foram inseridas, os assuntos caíram nos volumes errados (ex.: 2.11 e convênios em RMIT, 3.2 e 3.4.2 em IPVA/ITCMD, 6.2 em LC 236) e a RMIT não tinha cartão próprio.
- Feito: cada seção passa a ter o volume gravado em `apostila-data.json` (IPVA 3.3 a 3.3.3; ITCMD 3.5 a 3.5.4; LC 227 3.6 a 3.6.4, 4.3, 4.4 e 6.2; LC 236 6.3 a 6.8 e o mapa do CTN; RMIT: cartão novo, 2.11 e 11 a 11.9; o restante em Lei Kandir × Reforma). `apostila.js` não usa mais a posição.
- Revisão rápida: 74 seções e materiais complementares ganharam, no topo, o cartão "Revisão rápida" (quadro Base nacional / Estadual e callouts Atenção, Decorar, Revisar), tirado da Parte I do arquivo `apostila-revisao-rapida.md` (os mesmos documentos do projeto). Nenhum bloco original foi alterado; a ordem das seções foi mantida.
- RMIT: seção nova `rmit-regra-matriz` (teoria geral, fora do material da apostila, não conferida com doutrina). A tabela "Onde cada critério aparece" é só remissão para navegar.
- Não feito: a Parte II (cobertura artigo a artigo, com marcas "conferir") não entrou no site. Os cartões repetem a redação da revisão rápida, sem nova conferência com a legislação oficial.
- Arquivos: source-content/apostila-data.json, apostila.js, apostila.html (cache v111; dados v20261122).
- Pendências: conferência visual no site; `review-blocks.test.mjs` já falhava antes (conta 81 seções; há 91).

## 2026-11-22 — Claude (Direito Tributário Normativo: lote CF/CTN, competência, responsabilidade e repartição)

- Conferidas 26 questões no guia `lote-cf-ctn-competencia-responsabilidade`; total 484 conferências e 119 guias. Nenhum gabarito foi alterado.
- Fontes: CF e CTN no texto compilado do Planalto (consulta por WebFetch, sem PDF); LC 116 no PDF oficial. Todas `with-caveat`.
- Ficaram de fora, com o motivo: 3846943 (o gabarito D contraria o art. 128, cuja redação coincide com a alternativa B), 3846281 (item I sobre inventariante herdeiro não consta do art. 134), 3863215 e 3863192 (sem base unívoca), 3976046 (art. 154), 3764380 (teste do repositório), 2022742, 3228248, 2163751, 2231509 e 3764354 (já pendentes), e as de planejamento tributário e conceito doutrinário.
- Pendentes: 19 questões.
- Arquivos: reviewed-bindings.json, normativo-visuals.js, normativo.test.mjs.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote jurisprudência de impostos estaduais e municipais)

- Conferidas 14 questões (218242, 3541955, 3639034, 2022748, 2022756, 660173, 3679705, 263617, 3380414, 3116076, 840015, 3541972, 3127410, 3127636) no guia `lote-jurisprudencia-impostos-estaduais-municipais`; total 458 conferências e 118 guias. Nenhum gabarito foi alterado.
- Fontes: teses e súmulas do STF e do STJ em páginas do STF, do Senado e de sites jurídicos, sem os acórdãos; texto legal no compilado do Planalto. Todas `with-caveat`.
- Ficaram de fora: 2022742 (templos, itens I e III não confirmados), 3228248 (ICMS-ST e art. 166 do CTN) e 2163751 (IPVA templos, já pendente).
- Pendentes: 45 questões.
- Arquivos: reviewed-bindings.json, normativo-visuals.js, normativo.test.mjs.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote lançamento, garantias e dívida ativa)

- Conferidas 9 questões (3846262, 3845758, 3906966, 2021332, 3976057, 3863202, 3079708, 3884027, 2049500) no guia `lote-ctn-lancamento-credito`; total 444 conferências e 117 guias. Nenhum gabarito foi alterado.
- Fontes: CTN no texto compilado do Planalto (sem PDF); ADPF 357 e Tema 990 do STF por páginas do Senado, do STF e de sites jurídicos. Todas `with-caveat`.
- Ficaram de fora: 3863215 (prazo de "cinco anos mais um ano" sem base no CTN) e 3863192 (alternativas B e C parecem compatíveis com os arts. 149, IV, e 138).
- Pendentes: 59 questões; PDFs da CF e do CTN não enviados.
- Arquivos: reviewed-bindings.json, normativo-visuals.js, normativo.test.mjs.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote extinção do crédito, CTN)

- Conferidas 12 questões (2235907, 1896388, 3863209, 3906968, 3846934, 3023560, 2163762, 3846937, 3845741, 3846959, 3976051, 3846962) no guia `lote-ctn-extincao`; total 435 conferências e 116 guias. Nenhum gabarito foi alterado.
- Fonte: CTN no texto compilado do Planalto (consulta por WebFetch, sem PDF), então todas ficaram `with-caveat`.
- A 3976046 (moratória e denúncia espontânea) ficou de fora: a leitura do art. 154 não sustenta a alternativa A de forma unívoca.
- Pendentes: 68 questões; PDFs da CF e do CTN não enviados.
- Arquivos: reviewed-bindings.json, normativo-visuals.js, normativo.test.mjs.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote ICMS CF/LC 87)

- Conferidas 7 questões de ICMS (3079701, 2163521, 1736954, 1768957, 1005280, 877340, 1037346) e registradas no guia `lote-icms-cf-lc87`; total 423 conferências e 115 guias. Nenhum gabarito foi alterado.
- Fontes: LC 87 e LC 116 nos PDFs oficiais; CF/1988 no texto compilado do Planalto (consulta por WebFetch, sem PDF), então todas as conferências baseadas na CF e a de DIFAL (STF, ADI 7066 e Tema 1.266, por notícias do tribunal) ficaram `with-caveat`.
- A 3764380 ficou fora: a alternativa A (ICMS com função arrecadatória e extrafiscal) também é defensável e o teste do repositório a mantém sem conferência.
- Pendentes: 80 questões; PDFs da CF e do CTN não enviados.
- Arquivos: reviewed-bindings.json, normativo-visuals.js, normativo.test.mjs.

## 2026-11-22 — Claude (Direito Tributário Normativo: ISS, local da prestação e alíquota, 15 conferências com PDF oficial)
- Conferidas as 15 questões restantes da LC 116/2003 (arts. 3º a 5º, 7º e 8º-A) com o PDF oficial do Planalto; a 881729 também usa o CTN, art. 175, parágrafo único, no texto compilado do Planalto (PDF do CTN não enviado). Total: 416 registros; novo guia `lote-iss-local-aliquota` (114 guias). Nenhum gabarito foi alterado.
- Ressalvas (`with-caveat`): 3113663 (o subitem 17.25 entrou pela LC 157/2016) e 881729 (CTN só no texto compilado).
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (401→416; guias 113→114).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 87 questões sem conferência (ICMS, ITCMD, CTN, repartição constitucional, IPVA, IPTU, ITBI, planejamento tributário e jurisprudência), que dependem de CF e CTN oficiais; conferência visual exige senha.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote LC 123/2006, 89 conferências com PDF oficial)
- Conferidas as 89 questões da LC 123/2006 (arts. 1º a 3º-B, 4º a 11, 12 a 41, 42 a 49-A, 56, 61-A, 64, 70 e 73) com o PDF oficial do Planalto impresso em 22/11/2026. Total: 401 registros; dois guias novos, `lote-lc123-enquadramento-tributos` e `lote-lc123-mercados-sociedades` (113 guias). Nenhum gabarito foi alterado.
- Ressalvas (`with-caveat`): 566045 (alternativa A escreve "pessoa fiduciária"), 2924816 (alternativa E inverte o art. 20, §1º no texto da base), 881725 (alternativa C acrescenta "individual"), 660072 (caput do art. 33 reescrito pela LC 227/2026), 498356 (retenção da contribuição patronal está na Lei 8.212, art. 31), 410371 e 410670 (arts. 42 a 45 com remissão à Lei 14.133/2021).
- Temporalidade: o texto conferido já traz LC 155/2016, 167/2019, 182/2021, 214/2025 e 227/2026; provas anteriores seguem redações antigas (prazo de 2 dias úteis do art. 43, §1º, e limite de R$ 3,6 milhões), mas a regra decisiva de cada registro vale nos dois textos.
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (312→401; guias 111→113).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 102 questões sem conferência (restante da LC 116, ICMS, ITCMD, repartição constitucional, IPVA, IPTU, ITBI e outras que exigem CF e CTN oficiais); conferência visual exige senha.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote CGSN 140/2018, 18 conferências com texto oficial)
- Conferidas as 18 questões da Resolução CGSN 140/2018 (receita bruta, MEI, fiscalização, exclusão, parcelamento) com o PDF do DOU. Total: 312 registros; novo guia `lote-cgsn140` (111 guias).
- Ressalvas (`with-caveat`): 3340762 (LC 123, art. 3º, §4º, não cruzada), 2866330 (art. 4º), 2590866 (prazo de cinco anos da retificação do PGDAS-D não localizado), 2163366 e 879923 (enunciado cita 140/2017).
- Teste alterado: a verificação "candidatos DT > conferidos" virou "candidatos DT > 0", porque os conferidos agora incluem questões fora do cruzamento DT (LC 116, LC 105, CGSN). Nenhum candidato foi promovido por essa mudança.
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (294→312; guias 110→111).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 191 questões sem conferência (LC 123, restante da LC 116, ICMS, ITCMD etc.); conferência visual exige senha.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote LC 105, 17 conferências com PDF oficial)
- Conferidas as 17 questões de sigilo bancário (LC 105/2001) com o PDF oficial do Planalto. Total: 294 registros; novo guia `lote-sigilo-lc105` (110 guias).
- Ressalvas (`with-caveat`): 3364642 (responsabilidade civil por vazamento não está na LC 105) e 3114145 (a alternativa D não reproduz o art. 11). O texto atual inclui o art. 1º, §3º, VIII (LC 224/2025).
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (277→294; guias 109→110).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 209 questões sem conferência (LC 123, CGSN 140/2018, restante da LC 116, ICMS, ITCMD etc.); conferência visual exige senha.

## 2026-11-22 — Claude (Direito Tributário Normativo: lote LC 116, 22 conferências com PDF oficial)
- Conferidas as 22 questões de Fato Gerador e Hipóteses de Não Incidência (arts. 1º e 2º da LC 116) com o PDF oficial da LC 116 e da LC 87 (Planalto, impressos em 22/11/2026). Total: 277 registros; novo guia `lote-iss-lc116` (109 guias).
- Ressalvas (`with-caveat`): 693070, 760219, 677593, 396979, 283942, 300321, 263630 e 3976043. Pontos: texto atual da lista anexa (alterada pelas LC 157/2016 e 218/2025), meios processuais, SV 31 e jurisprudência de incorporação não reconferidos; item 9.01 não cita ICMS de modo expresso (300321).
- Fonte: só a LC 116 e a LC 87 oficiais; resumos do Literalidade não foram usados como fonte oficial.
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (255→277; guias 108→109).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 226 questões sem conferência (LC 123, CGSN 140/2018, LC 105, LC 116 arts. 3º a 8º-A, ICMS, ITCMD etc.), que dependem de PDFs oficiais; conferência visual exige senha.

## 2026-11-22 — Claude (Dificuldades por matéria: área Tributário retirada do site)
- Pedido do usuário: a área Tributário de Dificuldades por matéria não deve existir; o que tiver correspondência deve ir para Tributário Normativo ou Apostila de Tributário; o que não tiver correspondência sai do site.
- Feito: a matéria "Tributário" deixou de aparecer na lista de matérias de Dificuldades (`librarySubjects` em `source-content/dificuldades.js`). Os arquivos no Drive não foram alterados nem excluídos.
- Não feito: a transferência dos 6 arquivos gravados para o Tributário Normativo ou para a Apostila (imunidade das entidades beneficentes, retroatividade benigna, comparativo de leis e mandado de segurança). Os 4 arquivos com possível correspondência ficam ocultos e precisam de vínculo manual.
- Arquivos: `source-content/dificuldades.js`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: vínculo dos 4 arquivos; conferência visual no site (exige senha).

## 2026-11-22 — Claude (Direito Tributário Normativo: quatro conferências com fonte oficial, publicadas em 255ab69)
- Conferidos nesta rodada: 677586 (CTN, art. 210, caput e parágrafo único, no Planalto), 609604 (CF, art. 150, IV, por fonte secundária, e Tema 214 do STF, RE 582.461: multa moratória de 20% não é confiscatória), 3976056 (CTN, art. 4º, I, no Planalto; CF, art. 154, I, em reproduções do texto) e 3822142 (CTN, arts. 6º e 7º, no Planalto; CF, art. 156-A, em reprodução). Total: 255 registros.
- Não promovidos: 2163751 (a imunidade de templos sobre o IPVA dos veículos apoia-se em doutrina; o STF confirmou a imunidade ampla no RE 325.822, sem decisão específica sobre IPVA verificada; a citação do Tema 342 no registro original está errada, pois o tema trata de ICMS em aquisições de entidades filantrópicas), 2231509 e 3764354 (bloqueados pela regra de fonte doutrinária).
- Ressalvas: as alternativas dos quatro registros não foram reconferidas contra o enunciado, porque o enunciado não está na planilha e exige login no TEC. CF, art. 155 e CF, art. 150 (caput) não foram reconferidos no texto oficial.
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js` (camada `bindings255`), `normativo.test.mjs` (contagem de 251 para 255).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15.
- Pendências: 3 questões em conferência (2163751, 2231509, 3764354); conferência do enunciado no TEC. Publicado: commit 255ab69 em `origin/main`, deploy de produção READY, com autorização do usuário.

## 2026-11-22 — Claude (Direito Tributário Normativo: cinco conferências individuais com fonte verificada)
- Registros conferidos: 3113680 (SV 52, texto no Volume 2 do material, p. 36), 2324328 (Temas 385, 437, 685 e 1140 no portal do STF), 3684862 (tese do RHC 163.334 no portal do STF), 1234918 (CTN, art. 97, V, no Planalto) e 3401182 (CTN, art. 118, I e II, no Planalto e no Volume 4, p. 9). Total: 251 registros.
- Não promovidos nesta etapa: 2231509 e 3764354 (sem fonte doutrinária, conforme a regra já registrada), e 609604, 677586, 3976056, 3822142 e 2163751, que ficam pendentes até confronto com fonte oficial. Ressalvas de cada registro estão em `temporalStatus`.
- Vínculos: os cinco IDs foram ligados aos esquemas existentes (lote-conceito, lote-imunidades, lote-sancoes-politicas, lote-fraude-fiscal). Nenhum esquema novo.
- Arquivos: `data-sources/tributario-normativo/reviewed-bindings.json`, `source-content/normativo-visuals.js`, `normativo.test.mjs` (contagem de 246 para 251).
- Testes: `npm run build` ok; `normativo.test.mjs` 15/15. Na suíte completa, as mesmas 4 falhas já existiam antes desta mudança (apostila: 81 seções; sync; sync-client; test.mjs).
- Pendências: 7 questões em conferência; o texto integral dos acórdãos não foi lido; a conferência visual do site após o deploy não foi feita; o stash `reviewed-bindings` (258 registros, com os 7 não promovidos) permanece como referência e não foi aplicado. `scripts/record-normativo-review.mjs` ainda contém as entradas não promovidas e não deve ser rodado sem revisão.

## 2026-11-22 — Claude (Apostila de Tributário: convênios de ICMS, o que só existe na LC 214 e o que só existe na EC 132, em relação à Lei Kandir)
- Seção 12 (novo): LC 24/1975, LC 160/2017 e LC 192/2022 comparadas por ato, quórum, efeito e condição, com o que cada uma regula e uma ordem de decisão para prova. Seção 13 (novo): o que só existe na LC 214 em relação à Lei Kandir (LC 87/1996). Seção 14 (novo): o que só existe na EC 132 em relação à Lei Kandir.
- Fontes: textos da pasta "Tributário e Reforma" no Drive (LC 24/160, LC 192, LC 87, EC 132, LC 214). Os artigos citados foram conferidos no texto arquivado; a jurisprudência e as questões de prova das anotações não foram usadas como fonte normativa.
- Arquivos: `source-content/apostila-data.json` (versão 2026-11-22).
- Testes: `npm run build` ok; `npm test` com as mesmas 4 falhas pré-existentes.
- Pendências: EC 137/2025 não está incluída na seção 14; conferir a visualização no site após o deploy.

## 2026-11-22 — Claude (Português: link do treino de questões no Dificuldades)
- Pedido do usuário: colocar o link do treino de Português na parte de Dificuldades por matéria. Ao selecionar Português, aparece o cartão "Treino de Português · 20 questões" acima dos materiais.
- Link: página privada do Claude (artefato), visível só ao dono da conta. Quem não for o dono não consegue abrir.
- Arquivos: `source-content/dificuldades.js`, `source-content/dificuldades.html` (import v=114).
- Testes: `npm test` com as mesmas 7 falhas já existentes antes da mudança; nenhuma nova.
- Pendente: conferir no site após o deploy.

## 2026-11-21 — Claude (Contabilidade: cartões repetidos mantidos, teste ajustado)
- Decisão do usuário: manter as três listas (mínima, roteiro e completo). Os cartões repetidos são cópias sincronizadas pelo mesmo `data-curated-id`.
- `accounting-exercises.test.mjs`: o teste passou a verificar a sincronização das cópias, em vez de IDs únicos. 7 de 7 aprovados.
- Pendências: nenhuma nesta mudança.

## 2026-11-21 — Claude (etapas 8 a 10: LTE no Tributário, conferência antes de publicar e painel por matéria)
- Etapa 8: Apostila de Tributário conferida como separada de Direito Tributário Normativo (dados, código e navegação). Achado: assuntos "LTE e Convênios" não apareciam na aba Tributário de Dificuldades, porque o grupo não estava na lista exibida. Corrigido em `source-content/dificuldades.js` (grupo exibido adicionado ao lado de Direito Tributário Normativo).
- Etapa 9: novo `scripts/check-cobertura.mjs` (`npm run check:cobertura`). Lê `study-knowledge.json`, mostra o painel por matéria (aprovados, rascunhos, blocos, ⚠ pendentes) e aponta erros de publicação (campos obrigatórios, id duplicado, mais de 100 blocos, sem blocos). Sem gravar arquivos.
- Etapa 10: a conferência antes de publicar é o mesmo script. Resultado atual: 0 erros; 159 avisos de aprovados sem flashcards e 37 registros com ⚠ pendente (Direito Administrativo, rascunhos admin-rasc).
- Arquivos: `source-content/dificuldades.js`, `scripts/check-cobertura.mjs`, `package.json`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: `npm run build` ok; `npm test` com as mesmas 4 falhas pré-existentes.
- Pendente: a correção da aba LTE ainda não foi conferida no site (só depois de publicar). Branch `claude/etapas-8-10`, sem push e sem publicação. Etapas 4 a 7 e 11 a 13 dependem de material do usuário.

## 2026-11-21 — Claude (Administrativo: correção da questão 2235648 no esquema 23)
- A explicação da alternativa D dizia que a culpa no prejuízo ao erário seria admitida com dano comprovado. Reescrita: a Lei 14.230/2021 exige dolo para o ato do art. 10 e suprimiu a modalidade culposa (rascunho versão 3).
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: `npm run build` ok; `npm test` com as mesmas 4 falhas pré-existentes.
- Pendente: 3975683 (alternativa E sem citar o artigo), por falta do enunciado completo; enunciados truncados e precedentes do esquema 23 a conferir no TEC e na jurisprudência.
- Publicado conforme autorização do usuário; conferir no site após o deploy.

## 2026-11-21 — Claude (Contabilidade: regras para 11 das 19 questões sem regra)
- Quatro regras novas (R10 a R15) na Teoria das questões de Contabilidade Básica, escritas a partir das explicações já registradas no repositório (`accounting-solutions-01.js`), para 11 questões: 2013231, 2064755, 3662027, 3662029, 2163640, 2771977, 3240910, 2775131, 3584435, 3883229 e 2231001.
- Ficam pendentes 8 questões sem explicação no repositório (2223559, 2949362, 3093142, 3114168, 3149114, 3154666, 3365979, 3975976). Os enunciados estão só no TEC, que pede login.
- Arquivos: `source-content/accounting-question-data.js`, `source-content/accounting-study.js` (import v=3), `source-content/dificuldades.js` (import v=114).

## 2026-11-21 — Claude (Contabilidade: teoria de mais 7 assuntos)
- Sete assuntos ganharam teoria da matéria, pesquisada de novo em fontes oficiais e secundárias citadas em cada ponto (rascunho em `docs/contabilidade/rascunho-teoria-7.md`): conta-f-02 (CPC 06 R2), conta-f-06 (CPC 24), conta-f-05 (CPC 16 R1), conta-f-03 (CPC 05 R1), conta-c-07 (CPC 33 R1), conta-b-01 (Disponibilidades), conta-c-01 (Fornecedores).
- Pendências visíveis no texto: lançamentos do arrendatário; conflito sobre UEPS no CPC 16; regras de verbas rescisórias; prazo de equivalentes de caixa; diferença entre fornecedores e contas a pagar.
- Arquivos: `source-content/accounting-theory-data.js`, `source-content/accounting-study.js` (import v=2), `source-content/dificuldades.js` (import v=113), `docs/contabilidade/rascunho-teoria-7.md`.
- Pendências: conferir os itens das pendências no texto oficial; regras da Teoria das questões para as 8 questões sem explicação no repositório (2223559, 2949362, 3093142, 3114168, 3149114, 3154666, 3365979, 3975976); 20 questões tributárias de LC 116.

## 2026-11-21 — Claude (Contabilidade: teoria da matéria para 10 assuntos)
- Dez assuntos de Contabilidade ganharam teoria da matéria, transcrita do rascunho aprovado (`docs/contabilidade/rascunho-teoria-18.md`), com a fonte citada em cada ponto: conta-a-06, conta-b-02, conta-b-03, conta-b-06, conta-c-02, conta-c-03, conta-c-04, conta-d-08, conta-e-02, conta-e-08.
- Quando o assunto não tem teoria própria, a página usa esse texto. Notas de conflito seguem visíveis (duplicatas descontadas; CPC 36 conferido só pelo sumário).
- Não publicados nesta entrega: Disponibilidades (conta-b-01) e Fornecedores (conta-c-01), sem pesquisa; CPC 06, 24, 16, 05 e 33 (conta-f-02, conta-f-03, conta-f-05, conta-f-06, conta-c-07), cujos textos não estão no rascunho aprovado e precisam de nova pesquisa.
- Arquivos: `source-content/accounting-theory-data.js`, `source-content/accounting-study.js`, `source-content/dificuldades.js` (import v=112).
- Pendências: teoria de Disponibilidades e Fornecedores; teoria dos 5 assuntos acima; regras da Teoria das questões para as 19 questões sem regra; 20 questões tributárias de LC 116.

## 2026-11-21 — Claude (Contabilidade: 19 questões de Contabilidade Geral ligadas ao assunto)
- 601 questões do inventário de Contabilidade estão ligadas a um assunto (eram 582). As 19 novas estão em Contabilidade Básica (`conta-a-01`) e aparecem na coluna de exercícios.
- Essas 19 ainda não têm regra aprovada na Teoria das questões; a seção mostra a lista delas com essa observação, sem regra inventada.
- Ficaram de fora 20 questões de Legislação Tributária (LC 116), que seguem pendentes como já registrado para Tributário.
- Arquivos: `source-content/accounting-question-data.js`, `source-content/accounting-study.js`, `source-content/dificuldades.js`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: regras da Teoria das questões para as 19; teoria da matéria para os 18 assuntos sem texto; 20 questões tributárias de LC 116.
## 2026-11-21 — Claude (Administrativo: revisão do esquema 30, início)
- Revisadas as 35 questões do esquema 30 contra enunciado e explicações. Corrigida a questão 3259100: a explicação agora diz que capacidade financeira, gerencial e técnica é da governança, não da governabilidade (rascunho versão 3).
- Pendente (enunciado truncado, conferir no TEC): 3872457, 2639432, 1071484, 3271428, 3800185, 3023452, 3357984, 3366772, 3441978, 758732, 3259100 (texto "Certo" colado no enunciado). Divergência de gabarito mantida: 3289707.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: `npm run build` ok; `npm test` com as mesmas 4 falhas pré-existentes.
- Não publicado: branch `claude/revisao-esquema-30`, aguardando autorização.

## 2026-11-21 — Claude (Administrativo: assuntos próprios para os esquemas e rascunhos)
- Direito Administrativo ganhou um assunto por esquema aprovado (34 assuntos, com o título do esquema). Esquemas e rascunhos passam a aparecer dentro do assunto correspondente, e não mais só no painel do índice.
- `scripts/build.mjs` gera o catálogo `Direito Administrativo` a partir de `source-content/study-knowledge.json`; `source-content/dificuldades.js` inclui a matéria na lista de catálogos (sem repetir área).
- Arquivos: `scripts/build.mjs`, `source-content/dificuldades.js`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: `npm run build` ok; `npm test` com as mesmas 5 falhas pré-existentes (30 pass).
- Publicado: merge `5553940` no `main`, deploy `dpl_EJvdj54dYib8B6bze81xArqd5Gjk` READY. Conferido no site: os 34 assuntos aparecem na lista de Direito Administrativo; cada um abre com o esquema e o rascunho dentro (71 blocos, todos no assunto de mesmo título). O painel do índice deixou de repetir esses blocos.
- Pendências: o assunto não tem arquivos do Drive; a leitura vem só dos esquemas. Testes após o merge: 31 pass, 4 fail (no `main` antes da mudança eram 27 pass, 8 fail; as 4 restantes já falhavam).

## 2026-11-21 — Claude (Custos: nova matéria em Dificuldades por matéria)
- Matéria "Custos" criada em `source-content/difficulty-data.json` com 8 estudos: custos de produção (CPP, CPA, CPV), absorção × variável, margem de contribuição, ponto de equilíbrio, GAO, métodos de custeio e unidades de medida, proporcionalidade e taxa-padrão.
- Conteúdo extraído dos 8 PDFs enviados. Fórmulas e quadros seguem as anotações; não conferidos contra fonte oficial.
- Pendente: "Métodos de custeio e unidades de medida" tem só os nomes; falta a definição de cada um.
- Não publicado: commit local, aguardando autorização para push.

## 2026-11-21 — Claude (Contabilidade: teoria, exercícios TEC para checar e teoria das questões por assunto)
- Em cada assunto de "Dificuldades por matéria", a teoria da matéria fica à esquerda e a coluna "Exercícios TEC para checar" à direita, com Feito e Resultado (acertei/errei) ligados ao mesmo progresso da página de exercícios.
- A "Teoria das questões" passou a usar as regras aprovadas em `contabilidade-teoria-questoes/*.json` (39 assuntos, 582 questões TEC); antes ficava vazia.
- Arquivos: `source-content/accounting-study.js`, `source-content/accounting-study.css`, `source-content/accounting-question-data.js` (novo, gerado a partir do JSON), `source-content/dificuldades.js`, `source-content/dificuldades.html`, `docs/REGISTRO_ALTERACOES.md`.
- Testes: as mesmas 5 falhas de antes da mudança; `npm run build` concluído.
- Pendências: conferência visual no site não feita (a extensão do navegador falhou ao capturar a tela); branch `claude/contabilidade-teoria-exercicios` não mesclada no `main` até essa conferência.
## 2026-11-21 — Claude (Administrativo: rascunhos das questões publicados nos esquemas)
- Publicados como `approved` os rascunhos por questão de Direito Administrativo (esquemas 01 a 33; 434 questões, com o 3562950 dentro do bloco do 3561311). Esquema 34 não entra: os dois IDs não são de Direito Administrativo (3975639 é Constituição de Goiás, excluída pelo usuário).
- Cada esquema aparece no índice da matéria, em "Esquemas incrementais aprovados", como registros de tipo "rascunho" (37 partes, pois cada registro tem até 99 blocos). Título: "Explicações por alternativa — Esquema NN (não conferido)".
- Não ligados às questões do Dificuldades. Os trechos com ⚠ estão marcados como "Conferir" e não foram conferidos no TEC nem na lei.
- Divergências conhecidas com o gabarito do PDF: 3289707 (teoria da agência) e os demais da lista da planilha. Esquemas 29 a 33 tratam de temas que podem não ser de Direito Administrativo.
- Testes: `npm test` com as mesmas 5 falhas pré-existentes. `npm run build` concluído.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferência dos ⚠ no TEC e na lei; atualizar a aba "Conteúdos estruturados" da planilha com as linhas dos rascunhos (ainda não feito); decidir se os esquemas 29 a 33 ficam no Administrativo.

## 2026-11-21 — Claude (Administrativo: prescrição do admin-24 conferida e republicada)
- admin-24: conferida a prescrição da improbidade no art. 23 da Lei 8.429/1992 (8 anos; prescrição intercorrente de 4 anos no § 5º). Aviso de pendência trocado por nota de conferência. Versão 2.
- Testes: `npm test` com as mesmas 5 falhas pré-existentes. `npm run build` concluído.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferência dos demais artigos citados nos esquemas; coluna "Comparativo necessário" da aba Esquemas; conferência visual dos demais cards.

## 2026-11-21 — Claude (Administrativo: 34 esquemas publicados no Mapa)
- Publicados como `approved` os 34 esquemas de Direito Administrativo (admin-01 a admin-34), importados da aba "Conteúdos estruturados" com `scripts/import-study-knowledge.mjs` (34 IDs aprovados; 123 registros preservados).
- admin-34: removido o trecho de Constituição de Goiás; ID renomeado para `admin-34-adm-questoes-pontuais-eventos`. Conteúdo restrito à definição de congresso.
- Conferido na web: PPP com valor mínimo de R$ 10 milhões (art. 2º, § 4º, I, Lei 11.079); sanções do art. 12 da Lei 8.429 após a Lei 14.230/2021 (14, 12 e 4 anos); habilitação antecipada no art. 17, § 1º, da Lei 14.133 (ato motivado e previsão no edital).
- Testes: `npm test` com as mesmas 5 falhas do commit anterior (pacotes `@vercel/blob` e `iron-session` ausentes; duas asserções antigas de contagem e versão). Nenhuma falha nova. `npm run build` concluído.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferência dos demais artigos citados (Lei 14.133, Lei 13.303, Lei 12.846, Lei 12.527, LGPD, CC e outros); prescrição da improbidade (admin-24); coluna "Comparativo necessário" da aba Esquemas; conferência visual no site após o deploy.

## 2026-11-21 — Claude (Apostila de Tributário: datas de conferência removidas)
- Removidas duas datas de conferência ("24/10/2026") da seção 11.5 e da lista de fontes da seção 9, por não terem comprovação nesta sessão.
- O § 3º do art. 3º da LC 214, citado como acrescido pela LC 227/2026, foi confirmado na Câmara.
- Não confirmado: art. 31-A da Kandir (redução de ICMS de 10% a 40% em 2029 a 2032), citado em vários pontos. Conferir o texto consolidado antes de publicar.
- Arquivos: `source-content/apostila-data.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: art. 31-A da Kandir; PEC 22/2026 (seção 3.8); separador do trecho STJ/REsp (seção 9); RCM e frete (lição de mercadorias).

## 2026-11-20 — Claude (Apostila de Tributário: conferência final da 3.7, 3.8 e pendências)
- Conferido na web: seção 3.7 (LC 232/2026, Copa Feminina 2027: isenção de ISS concedida pelos Municípios e DF, limitada às pessoas jurídicas com incentivo federal, prazo ligado ao incentivo da União); seção 3.8 (ADCT, art. 126, III, "a": alíquota do IPI zero a partir de 2027, ressalva da ZFM).
- Pendente de atenção: PEC 22/2026 propõe nova redação ao art. 126 do ADCT; conferir o andamento antes de publicar a 3.8.
- Não localizado na busca: art. 31-A da Lei Kandir (a busca retornou outras leis); art. 3º, § 3º, da LC 214 (a busca não trouxe o texto). Ambos seguem sem conferência.
- Observação: a data "texto oficial conferido em 24/10/2026", na seção 11.5, não tem comprovação nesta sessão; conferir ou remover.
- Arquivos: `docs/REGISTRO_ALTERACOES.md`.
- Não publicado: commit local, aguardando autorização para push.
- Pendências: art. 31-A da Kandir; art. 3º, § 3º, da LC 214; seção 3.7 (texto da lei a ser conferido em detalhe); seção 11.5 (data de conferência); RCM e frete na lição de mercadorias.

## 2026-11-20 — Claude (Apostila de Tributário: lotes A a G, verificação final)
- Revisão da apostila de Tributário em sete lotes: A (2.1, 2.2, 2.6 a 2.8), B (2.9 a 2.11), C (2.13, 3.1, 3.3, 3.4), D (3.5 a 3.8), E (4.1 a 4.4), F (5, 6.1 a 6.9), G (7, 8, 9 e URLs da seção 9, 11.1 a 11.9).
- Resumos "Antes, Agora, Não confundir, Cuidado com o antigo" acrescentados aos pontos do foco. Textos existentes mantidos.
- Correções: detalhe inventado removido da 6.3; URLs com espaços da seção 9 corrigidas; referência STJ/REsp da seção 9 separada em texto (separador inferido, conferir).
- Conferidos por busca na web: LC 160/2017, arts. 108 e 109 da LC 214, arts. 67 e 76 da LC 214, art. 2º da LC 192 (via LC 227), EC 137/2025, LC 227 (IS na base do ICMS).
- Verificação final: JSON de apostila-data.json válido; árvore de trabalho sem alterações pendentes.
- Arquivos: `source-content/apostila-data.json`, `docs/REGISTRO_ALTERACOES.md`.
- Não publicado: commits locais (lotes A a G), aguardando autorização para push.
- Pendências: conferir na lei seção 3.7 (LC 232/2026 e Copa 2027), 3.8 (ADCT art. 126, III, ressalva ZFM), art. 31-A da Kandir, art. 3º § 3º da LC 214, art. 170 e demais citações dos resumos; conferir o separador do trecho STJ/REsp da seção 9; RCM e frete na lição de mercadorias (sem definição do usuário).

## 2026-11-20 — Claude (Apostila de Tributário: convênios conferidos na LC 160/2017)
- Resumo de convênios ICMS atualizado com o texto da LC 160/2017 (arts. 1º e 2º, quórum da convalidação, benefícios novos com unanimidade, redução de 20% ao ano a partir do 12º ano e revogação pela LC 214/2025, art. 543, com efeitos em 2033).
- Conferência feita por busca na web (Câmara e Planalto). Anexos enviados não contêm as leis tributárias do foco; ver lista de pendências.
- Arquivos: `source-content/apostila-data.json`.
- Não publicado: commit local, aguardando autorização para push.
- Pendências: LC 192/2022 (art. 2º), LC 214 arts. 108 e 109 e revogação do art. 543 ainda não conferidos no texto oficial; os PDFs de origem da apostila não estão anexados.

## 2026-11-20 — Claude (Apostila de Tributário: antes, agora, não confundir — lote 2)
- Resumo "Antes, Agora, Não confundir, Cuidado com o antigo" acrescentado a: seção 11 (contribuinte e responsável), convênios ICMS (LC 24/1975 e LC 160/2017), 2.12 (benefícios e combustíveis) e 3.2 (LC 192/2022).
- Arquivos: `source-content/apostila-data.json`.
- Não publicado: commit local, aguardando autorização para push.
- Pendências: conferir nas fontes oficiais os textos sobre LC 160/2017 (convalidação e revogação) e LC 192/2022; depois, lote das demais seções do foco.

## 2026-11-20 — Claude (Apostila de Tributário: antes, agora, não confundir — lote 1)
- Seções 2.3, 2.4 e 2.5 (crédito na aquisição, nota fiscal e local da operação) ganharam o resumo "Antes, Agora, Não confundir, Cuidado com o antigo" no início. O texto existente foi mantido.
- Arquivos: `source-content/apostila-data.json`.
- Não publicado: commit local, aguardando autorização para push.
- Pendências: aplicar o mesmo formato à seção 11 (contribuinte e responsável), às leis de convênios (LC 24/1975 e LC 160/2017), à LC 192/2022 e às demais seções do foco. Conferir o art. 108 e 109 da LC 214 nas fontes oficiais antes de publicar.

## 2026-11-20 — Claude (Tributário: Dificuldades por matéria só com direito normativo)
- Na aba Dificuldades por matéria, a matéria Tributário passa a mostrar apenas o grupo "Direito Tributário Normativo" (apostilas DT do Literalidade, principalmente o CTN). Os grupos IPVA, ITCMD, ITBI, ISSQN, Reforma, LC 227, RMIT, Comparativo e LTE e Convênios saem dessa aba.
- Arquivos: `source-content/dificuldades.js`.
- Não publicado: commit local, aguardando autorização para push.
- Pendências: revisar a apostila de Tributário com foco em não confundir (Kandir, reforma, LC 236, LC 227, EC 132, LC 214, LC 24/1975, LC 160/2017, LC 192/2022).

## 2026-11-20 — Claude (Contabilidade: teoria, lote 3 — LC 116, CPC 02, CPC 46, goodwill e outros)
- Onze lições novas em `accounting-curated.js`: LC 116 (fato gerador, sujeito passivo e local, alíquota e base), CPC 02 (conversão), CPC 46 (valor justo), goodwill, IRPJ e CSLL, partidas dobradas, plano de contas, conceito e objeto, e princípios contábeis.
- Não coberto nesta rodada: "Operações com Mercadorias (RCM, frete)", porque não tenho a definição de RCM como termo da prova. Preciso que você diga o que é RCM antes de eu escrever essa lição.
- Lições escritas sem conferência das fontes oficiais: LC 116 (artigos citados), CPC 46 e tributos sobre o lucro (valores e faixas).
- Não publicado: commit local, aguardando autorização para push.

## 2026-11-20 — Claude (Contabilidade: teoria, lote 2 — passivos, PL, CPC 12 e consolidação)
- Onze lições novas em `accounting-curated.js`: empréstimos e fornecedores, duplicatas, PCLD, receitas e despesas antecipadas, folha (CPC 33), capital social, reservas de capital, ajuste de avaliação patrimonial, reserva de reavaliação, CPC 12 e CPC 36.
- Cobre lacunas de passivos (empréstimos 17, duplicatas 3, PCLD 2, antecipadas 2, folha 2), PL (capital 5, reservas de capital 1, AVP 1, reavaliação 1), CPC 12 (18) e CPC 36 (4).
- Não publicado: commit local, aguardando autorização para push.
- Pendências: lotes seguintes (LC 116, goodwill complementar, mercadorias com RCM e frete, CPC 46, IRPJ e CSLL, conversão do CPC 02 e demais lacunas).

## 2026-11-20 — Claude (Contabilidade: teoria, lote 1 — demonstrações)
- Sete lições novas em `accounting-curated.js`: DRE em cascata, destinação do lucro, balanço patrimonial, DRA, DLPA, CPC 26 (conjunto completo) e notas explicativas.
- Cobre lacunas de DRE e destinação (24 questões), balanço (18), DRA (12), DLPA (1), CPC 26 (9) e notas (4).
- Não publicado: commit local, aguardando autorização para push.
- Pendências: lotes seguintes (passivos, PL, CPC 12, consolidação, LC 116 e demais lacunas).

## 2026-11-20 — Claude (Contabilidade: roteiro com Feito/Resultado e filtro por prova)
- Roteiro enxuto: cada linha ganhou "Feito" e "Resultado" (Acertei/Errei) para a questão principal e para o complemento, como na Lista mínima. Marcar em um lugar atualiza o cartão correspondente na página de exercícios.
- Página de exercícios: novo filtro "Prova" (226 provas, mapeamento de 621 questões em `accounting-exam-map.js`). Ao escolher uma prova, mostra "nesta prova: X de Y feitas".
- Teoria ainda não ampliada: cobertura dos 621 exercícios depende de confirmar escopo (LC 116).
- Arquivos: `source-content/accounting-curated.js`, `source-content/accounting-exercises-page.js`, `source-content/contabilidade-exercicios.html`, `source-content/accounting-exam-map.js` (novo).
- Pendências: testar no navegador depois do deploy (marcação duplicada roteiro/cartão e contagem por prova); decidir se LC 116 entra na teoria.

## 2026-11-20 — Claude (Contabilidade: explicações das 70 questões TEC, etapa 2)
- Acrescentada explicação curta para cada uma das 70 questões de referência, dentro de "Revelar gabarito do caderno". Texto marcado como escrito por Claude, não pelo professor.
- Cálculos refeitos por Claude; a maioria bate com o gabarito do caderno.
- Pendências de conferência por ID: 3567083 e 3567073 estão sem as tabelas de balanço no texto (não recalculadas). 3683447: item I parece correto, em divergência com o gabarito B. 3257507 e 3816106: gabarito duvidoso. 3231477: enunciado incompleto. Confiança média em 3401258, 2395571, 1790371, 3228153, 3381834, 3228140 e 2792283 (premissas fiscais ou de classificação).
- Arquivos: `source-content/accounting-tec-explicacoes.js` (novo), `source-content/accounting-tec-refs.js` (importa explicações e mostra no cartão).
- Etapa 3 feita: 70 linhas incluídas na aba Questões da planilha (A604:Q673), status `draft`, observação "(Claude)" com gabarito e data. Assuntos cortados em 60 caracteres na origem (28 casos), mantidos como estão para bater com o site.

## 2026-11-20 — Claude (Contabilidade: teoria CPC 47 e 70 questões TEC nas três seções)
- Acrescentada lição "CPC 47 — receita de contrato com cliente" na Teoria das questões, escrita em linguagem própria (único assunto da lista sem lição).
- As 70 questões TEC de referência passaram a aparecer como links (#ID) nas três seções: Lista mínima, Roteiro enxuto e Teoria das questões.
- Unificadas as versões dos módulos (`accounting-tec-refs.js?v=2`, `accounting-curated.js?v=8`, `accounting-exercises-page.js?v=5`).
- Arquivos: `source-content/accounting-curated.js`, `source-content/accounting-tec-refs.js` (função `tecRefsLinksHTML`), `source-content/accounting-exercises-page.js`, `source-content/contabilidade-exercicios.html`.
- Pendências: etapa 2 (explicações curtas para as 70, em lotes, marcadas como de Claude); etapa 3 (conferência no site e linhas na aba Questões da planilha, ainda não feitas).

## 2026-11-20 — Claude (Contabilidade: resultado por questão TEC na página de exercícios)
- Usuário pediu marcar, em cada exercício TEC de Contabilidade, se fez a questão e se acertou. Acrescentado o campo "Resultado: Acertei / Errei" ao lado de "Feito", com contador de respondidas e acertos no topo.
- O clique em "Ver origem no TEC" continua abrindo a questão no TEC (escolha do usuário). Não foi incluído PDF do caderno.
- Marcações guardadas só neste navegador (`localStorage`, chave `mapa-contab-results-v1`), como o checkbox "Feito".
- Arquivos: `source-content/accounting-curated.js` (import v=7 em `accounting-exercises-page.js`), `source-content/accounting-exercises-page.js`, `source-content/contabilidade-exercicios.html` (script v=3).
- Conferência dos gabaritos de 3 questões divergentes (Q63 ID 3601421 = D; Q64 ID 2792283 = B; Q85 ID 3816434 = A) pelos comentários do TEC: o gabarito do caderno confere nas três.
- Pendências: marcações não sincronizam entre aparelhos.

## 2026-11-20 — Claude (Auditoria: quatro esquemas novos e complemento do risco)
- Usuário aprovou a proposta do consolidado de Auditoria (conteúdos 001 a 010). Publicados `aud-08` (testes de controle × detalhes), `aud-09` (AUM), `aud-10` (tamanho da amostra, materialidade e TIED) e `aud-11` (eventos subsequentes X/Y/Z), versão 1.
- `aud-07` (riscos de auditoria) recebeu o complemento de risco de amostragem × não amostragem e a memória; versão 2. A tabela de riscos já publicada foi mantida.
- Bloco 06 (revisão relâmpago) não foi publicado como esquema.
- Conferência legal não concluída: NBC TA 530 (5, A1, A18 a A22), NBC TA 560 (5(e), 6, 10, 14 a 17), NBC TA 320 (materialidade). Pendência registrada no campo `source` de cada esquema.
- Planilha: não alterada nesta etapa; os quatro novos ainda não têm linha em "Conteúdos estruturados".
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.

## 2026-11-20 — Claude (fórmulas: descontos reorganizados no quadro de comparação)
- Quadro "Descontos — por dentro × por fora": bases separadas (racional, taxa i, base A; comercial, taxa d, base N), aviso para não misturar i e d, exemplo com N = 1.100 (por dentro: A = 1.000 e D = 100; por fora: D = 110 e A = 990) e a relação D_c = D_r · (1 + i · n) com a condição d = i.
- Símbolo "D𝚌" trocado por "Dc" nos textos (4 ocorrências).
- Conferido: 1.100 / 1,10 = 1.000; 1.100 · 0,10 · 1 = 110; 110 / 100 = 1,1 = 1 + 0,10 · 1.
- Arquivos: `source-content/formulas.js` (v=99 em `formulas.html`), `source-content/formula-data.json`.
- Pendências: nenhuma.

## 2026-11-20 — Claude (fórmulas: bloco de capitalização contínua reorganizado)
- Bloco "Capitalização contínua" da comparação de fórmulas: título, variáveis em linha própria, colunas renomeadas para "Efetiva → instantânea" e "Instantânea → efetiva", exemplo (10% ⇒ δ ≈ 9,531% ⇒ 10%) e alerta de que δ não é taxa efetiva.
- Conferido: ln(1,10) ≈ 0,09531 e e^0,09531 − 1 ≈ 0,10.
- Arquivos: `source-content/formulas.js`, `source-content/formulas.html` (formulas.js v=97).
- Pendências: nenhuma.

## 2026-11-20 — Claude (site mais leve: JSONs de leitura com cache do navegador)
- Medição: `data.json` tinha 11 MB sem compressão (1,5 MB comprimido), quase tudo banco de questões, e era baixado inteiro a cada abertura da página principal. `difficulty-data.json` (1,4 MB) era baixado de novo pela busca global.
- Causa: as leituras usavam `cache: 'no-store'`, que proíbe o navegador de guardar qualquer cópia.
- Mudança: removido `cache: 'no-store'` nas leituras de `data.json`, `difficulty-data.json`, `study-knowledge.json`, `formula-data.json` e `apostila-data.json`. O navegador agora guarda a cópia e só revalida com o servidor (resposta 304 quando nada mudou). A API de sincronização continua sem cache.
- Versões de script atualizadas: `app.v44.js` (v=95), `dificuldades.js` (v=110), `study-global-search.js` (v=95), `formulas.js` (v=96), `study-knowledge-ui.js` (v=4), `apostila.js` (v=110).
- Causa real: o site passa por `api/gateway.mjs`, que enviava `no-store` também para arquivos estáticos. Mudança: arquivos estáticos autorizados recebem `private, max-age=0, must-revalidate` e `ETag`; o navegador guarda a cópia e revalida (304 sem corpo quando nada mudou). Páginas HTML continuam sem cache, porque levam o token de sessão. Login é verificado a cada pedido.
- Teste automático do gateway (`test.mjs`) não pôde rodar aqui, porque as dependências (`iron-session`) não estão instaladas e o npm está bloqueado. Conferido no navegador após o deploy.
- Não mexido: o banco de questões (9,3 MB dentro de `data.json`) continua em um único arquivo. Separar por matéria seria a próxima melhoria, mas exige refatorar `app.v44.js`.
- Arquivos não usados por nenhuma página (`app.js`, `app.v33.js`, `app.v36.js`) continuam publicados. Podem ser removidos em outra mudança.
- Pendências: medir no navegador depois do deploy (tamanho transferido da segunda abertura).

## 2026-11-20 — Claude (sumários de oito matérias cadastrados)
- Usuário enviou o arquivo "Sumários das 8 matérias". Cadastrados em `subjectCatalogs` de `difficulty-data.json` os sumários de Direito Administrativo (5 assuntos), Direito Civil e Processual Civil (4; Processo Civil pendente de indexação), Direito Empresarial (3) e Tributário (5, com subitens em Direito Tributário).
- Penal e Processual Penal, Estatística, Português e Raciocínio Lógico: estrutura sugerida no arquivo, confirmada pelo usuário em 2026-11-20 e cadastrada no mesmo commit.
- Os assuntos não têm vínculo com as pastas de material; aparecem como lista, sem link para arquivos.
- Arquivos: `source-content/difficulty-data.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: indexar Processo Civil; vincular os assuntos aos materiais quando houver.

## 2026-11-20 — Claude (Direito Civil publicado: 4 comparativos aprovados pelo usuário)
- Usuário autorizou publicar os 4 conteúdos de Direito Civil do arquivo consolidado (`civ-01` a `civ-04`) "como estão". Importados em `study-knowledge.json` com status approved e versão 1. Sem registro existente alterado.
- Conferência legal não concluída: item 1 (art. 189 e 207–211 CC; imprescritibilidade das declaratórias e das constitutivas sem prazo é posição doutrinária); item 2 (prazo de lesão e estado de perigo pelo art. 179 CC); item 3 (Tema 809 do STF, inclusive a parte temporal); item 4 (arts. 1.783-A CC e 6º da Lei 13.146/2015 conferidos de memória, não contra o texto oficial). Cada item traz a pendência no campo `source`.
- Matéria gravada como "Direito Civil e Processual Civil" (nome da biblioteca); com "Direito Civil" os esquemas não apareciam.
- Itens 1, 3 e 4 não tiveram inclusão individual confirmada pelo usuário; a publicação foi autorizada assim mesmo.
- Planilha: linhas 60 a 63 de "Conteúdos estruturados" criadas como `approved`, com o JSON completo dos blocos, a partir do arquivo consolidado (autorizado pelo usuário em 2026-11-20).
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferência legal acima; IDs TEC não informados (nenhuma questão vinculada); conferir no site a matéria Direito Civil após o deploy.

## 2026-11-20 — Claude (Direito Empresarial e Auditoria publicados; esquemas aparecem na biblioteca)
- Usuário aprovou os 3 conteúdos de Direito Empresarial (`dir-emp-preferencia-creditos`, `dir-emp-investidor-anjo`, `dir-emp-efeitos-falencia`) e os 7 de Auditoria (`aud-01` a `aud-07`). Importados em `study-knowledge.json` pelo script de importação (commits 8ef7707 e f08c981). Sem registro existente alterado.
- Conferência legal: art. 6º (I a III), art. 83 e art. 84 da Lei 11.101/2005 e art. 61-A da LC 123/2006 conferidos contra o texto legal. Não conferidos: CTN art. 186, art. 151, limite de resgate pelo valor corrigido, voto consultivo do investidor-anjo; e todos os 7 conteúdos de Auditoria (NBC TA 620/200, Guia EFD, ECD, NF-e chave natural, LC 105 art. 4º, NBC TP 01). Cada pendência está marcada no próprio bloco como aviso.
- Interface: matérias sem material no Drive (Direito Empresarial, Auditoria) mostravam "Sem materiais enviados" na biblioteca de Dificuldades. `study-knowledge-ui.js` agora lista os esquemas aprovados dessas matérias no lugar do aviso. Cache de `study-knowledge-ui.js` atualizado para v=3 em `dificuldades.html`.
- Planilha: linhas 50 a 59 de "Conteúdos estruturados" como `approved`. A coluna "Blocos JSON" guarda só a referência ao repositório; o texto completo está em `study-knowledge.json`.
- Arquivos: `source-content/study-knowledge.json`, `source-content/study-knowledge-ui.js`, `source-content/dificuldades.html`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferência legal acima; verificar no site (aba Dificuldades, matéria Direito Empresarial e Auditoria) se os esquemas aparecem depois do deploy.

## 2026-11-19 — Claude (Contabilidade: rascunhos aprovados, CPC 47 e CPC 08 no índice, Contabilidade Básica conferida)
- Rascunhos `contab-teoria-arlp`, `contab-teoria-fornecedores` e `contab-teoria-lei-6404` com status `approved` a pedido do usuário. Origens atualizadas com o que foi conferido (Lei 6.404, CPC 12 e CPC 16 — desconto e abatimento deduzidos do custo de aquisição).
- Novo registro `contab-teoria-cpc47-receita` (conta-a-06): definição, cinco etapas do CPC 47, tabela de adiantamento de cliente e pegadinha. Base: exercício do quadro Lançamentos contábeis e o CPC 47.
- Índice `contab-20` (CPC 08 — Prêmio na emissão de debêntures) criado em `difficulty-data.json`. Resumos dos assuntos conta-b-02, conta-c-01 e conta-d-08 atualizados de rascunho para aprovado.
- Teoria das questões de Contabilidade Básica (`contabilidade-basica.json`): regras R1 a R9 conferidas contra os gabaritos e comentários das questões ligadas, sem consulta externa. Nada foi alterado nas regras.
- Sequência de exercícios: os 601 IDs da rota têm regra ligada. A pendência anterior de 21 etapas era erro de método (checagem só na lista mínima).
- Arquivos: `source-content/study-knowledge.json`, `source-content/difficulty-data.json`, `source-content/contabilidade-teoria-questoes/contabilidade-basica.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferir no site (deploy do commit) as teorias de ARLP, Fornecedores, Lei 6.404 e CPC 47; CPC 08 segue sem exercícios cadastrados.

## 2026-11-19 — Claude (Contabilidade: conferência factual dos 3 rascunhos de teoria — branch `claude/teoria-tres-assuntos`)
- Lei 6.404 (`contab-teoria-lei-6404`): art. 176 corrigido para a lista atual (balanço, DLPA, DRE, DFC e DVA se companhia aberta); art. 183 ganhou o inciso VIII (AVP de operações de longo prazo, 2007); art. 184 ganhou a ressalva de paridade cambial (II) e o AVP do passivo não circulante (III, 2009); pegadinha reescrita. Art. 178, 179 e 186 conferidos.
- ARLP (`contab-teoria-arlp`): critério reescrito como "após o término do exercício social seguinte", no lugar de "após 12 meses".
- Fornecedores (`contab-teoria-fornecedores`): conferido contra CPC 12 itens 9 e 10 e prática do AVP de fornecedores; sem alteração. Pendente: a linha "desconto incondicional" não foi conferida em fonte primária (CPC 16).
- Status continua `draft`; nada foi publicado.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: aprovação do usuário para publicar; conferir o desconto incondicional no CPC 16; art. 176 §4 (notas explicativas) não foi confirmado.

## 2026-11-19 — Claude (Contabilidade: lista mínima na página de exercícios e as 3 pendentes resolvidas)
- Página de exercícios: novo filtro "Lista mínima · 201 questões" e quadro com as questões por assunto (`accounting-minimal-list.js`, `accounting-curated.js`, `accounting-exercises-page.js` v=2, `contabilidade-exercicios.html`). Cartões TEC ganham `data-minimal`.
- 1936754, 3539089 e 3975996: gabarito oficial conferido no comentário do professor no TEC (sem responder as questões). Viraram resoluções em `accounting-solutions-08.js` (D, E, D), com a ressalva técnica de 1936754 e 3539089 registrada; `accounting-issues.js` ficou vazio; IDs incluídos no roteiro (`accounting-study-route.js`). Banco: 601 de 601 com resolução.
- Teoria das questões v2 de MEP, DVA e CPC 28 para trocar "pendente" pelo gabarito oficial; reimportado. Teste `accounting-exercises.test.mjs` atualizado (601 e lista mínima).
- Pendências: nenhuma destas questões; a lista mínima depende do catálogo de regras atual.

## 2026-11-19 — Claude (Contabilidade: Teoria das questões aprovada e publicada)
- Usuário aprovou os 40 quadros. Status `approved` nos arquivos, no export e na planilha; importados em `source-content/study-knowledge.json` (67 registros: 40 de Contabilidade, 26 de Macroeconomia e o de debêntures). Branch `claude/teoria-das-questoes` unida ao `main` com aprovação do usuário.
- Pendências: lista mínima ainda não integrada à página de exercícios (aguarda decisão); 3 questões pendentes aguardam gabarito oficial do TEC.

## 2026-11-19 — Claude (Contabilidade: Teoria das questões e lista mínima — branch `claude/teoria-das-questoes`)
- 40 quadros de "Teoria das questões" (status draft) em `source-content/contabilidade-teoria-questoes/`, um por assunto do TEC agrupado no assunto do site (`conta-*`). Cobrem as 601 questões, cada uma em exatamente um quadro, com 291 regras; cada regra lista as questões que a cobram. O que já estava na teoria da matéria não foi repetido.
- `study-knowledge-ui.js` (v=2): registros com `updateType` `teoria-das-questoes` entram na aba "Teoria das questões" do assunto de Contabilidade e não aparecem no painel geral da matéria.
- Lista mínima (`docs/contabilidade/lista-minima.json`): 201 questões cobrem todas as 291 regras (otimização exata, HiGHS). O mínimo absoluto é 200; a lista evita as questões pendentes, anuladas ou com divergência de gabarito. A minimalidade vale em relação ao catálogo de regras: regras mapeadas a uma só questão (116) forçam 115 questões.
- Arquivos: os citados acima, `source-content/dificuldades.html`, `source-content/contabilidade-teoria-questoes/conteudos-estruturados-export.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: aprovação do conteúdo pelo usuário; merge da branch; integrar a lista mínima à página de exercícios (mudança de código, a decidir).

## 2026-11-19 — Claude (Contabilidade: conferência das 3 pendentes no TEC)
- 1936754, 3539089 e 3975996 abertas no TEC (conta do usuário, sem responder): enunciado e alternativas idênticos aos do PDF; nenhuma marcada como anulada. Nota acrescentada em `accounting-issues.js`. O gabarito oficial do TEC não foi visto, porque só aparece após responder.
- As três continuam como pendentes com ressalva até decisão do usuário. Arquivos: `source-content/accounting-issues.js`, `docs/REGISTRO_ALTERACOES.md`.

## 2026-11-19 — Claude (Macroeconomia: fechamento das conversões)
- Gráficos de inclinação das curvas IS e LM convertidos em SVG (`inclinacao-is-lm-graficos.svg`), conferidos visualmente contra a imagem original, assim como os SVG de IS-LM e de excesso de moeda.
- Conferência no site publicado (deploy de `8aee46e`, READY): `study-knowledge.json` responde com 27 registros, 26 de Macroeconomia; `macro-meta-selic` está na versão 2, sem o exemplo de 10,75%. Na página de Macroeconomia, o painel de esquemas aprovados mostra os 26 itens, com tabelas e avisos renderizados.
- Ícones de instrumentos de política monetária não convertidos: são ilustrativos e não trazem informação além do texto.
- Arquivos: `source-content/assets/inclinacao-is-lm-graficos.svg`, `source-content/macroeconomia-editavel/` (SVG e pendências de `inclinacao-reta` e `instrumentos-politica-monetaria`), `docs/REGISTRO_ALTERACOES.md`.
- Pendências de Macroeconomia que dependem do usuário: TCR (material original), alternativa D da meta Selic (número da questão no TEC). Os SVG não aparecem nos esquemas publicados, porque o importador não aceita imagem.

## 2026-11-19 — Claude (Macroeconomia: 26 esquemas aprovados e correção da Selic)
- Esquemas de Macroeconomia (26, status `approved`) importados em `source-content/study-knowledge.json` via `scripts/import-study-knowledge.mjs`, a partir da aba Conteúdos estruturados. O sumário `macro-conceitos-basicos` foi retirado por não ser esquema. Contabilidade preservada.
- Correção em `macro-meta-selic` (versão 2): o exemplo numérico de 10,75% a.a. foi retirado do fluxograma, porque a taxa muda a cada reunião e a Selic vigente era 14,25% desde 17/06/2026 (fonte: Agência Brasil). A regra de 45 dias foi mantida.
- Taxa de câmbio real: a fórmula de níveis de preço (E = e·P*/P, usada pelo Banco Central) foi mantida. A versão com inflações não foi alterada e continua como observação no esquema.
- Branch `claude/renderizar-blocos-svg` unida ao `main` com o SVG aceito no bloco `image`. Os testes seguem com 3 falhas anteriores, não relacionadas.
- Arquivos: `source-content/macroeconomia-editavel/meta-selic-blocos.json`, `source-content/macroeconomia-editavel/conteudos-estruturados-export.json`, `source-content/study-knowledge.json`, `dificuldades.js`, `source-content/assets/is-lm-graficos.svg`, `source-content/assets/excesso-moeda-graficos.svg`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: TCR (conferência na fonte original, se o material for enviado); gráficos de inclinação IS/LM e ícones de instrumentos de política monetária não convertidos; publicação no site ainda não conferida visualmente; análise da alternativa D fica para a resolução da questão no TEC.

## 2026-11-18 — Claude (ignorar arquivo gerado pelo build)
- `source-content/normativo-data.json` é gerado por `scripts/build.mjs` (via `import-normativo.mjs`) e o `vercel.json` roda `npm run build` no deploy; por isso foi adicionado ao `.gitignore` e não é mais versionado. Build local conferido.
- Conferência das imagens WebP no site publicado: as 106 imagens distintas respondem com status 200 e `image/webp`; `macroeconomia-is-lm-1.webp` renderiza legível. Não foram abertas visualmente todas as 106, só o status e o tipo de cada uma.
- Arquivos: `.gitignore`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: nenhuma de imagem; conferir o restante do conteúdo de Macroeconomia quando houver mudança de texto.

## 2026-11-18 — Claude (registro de decisão; alterações já estavam em produção)
- Decisão do usuário: manter as duas mudanças de 2026-11-15 já publicadas no `main` (remoção dos 75 PDFs/PNGs duplicados da raiz em `762ae03` e conversão das 70 imagens para WebP em `e0405ae`). A entrada abaixo, de 2026-11-15, descreve a situação antes dessa decisão e não deve ser lida como pendente.
- Conferência visual no site publicado: `assets/poder-policia-original.webp` e `assets/constitucional-competencias-1.webp` respondem com `image/webp` (status 200); o esquema de Poder de Polícia renderiza com texto legível. Não foram conferidas as 108 referências uma a uma nem a matéria de Macroeconomia.
- Build local gerou `source-content/normativo-data.json`, que não está rastreado e não foi commitado; decidir se deve ser ignorado no `.gitignore`.
- Arquivos: `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferir as demais imagens e a matéria de Macroeconomia; decidir sobre `normativo-data.json`; as 3 falhas de teste continuam por dependências ausentes neste ambiente.

## 2026-11-15 — Claude (branch claude/imagens-webp, aguardando aprovação)
- 70 imagens PNG/JPEG de `source-content/assets/` convertidas para WebP sem perda (lossless): 15,8 MB -> 10,1 MB. Originais removidos.
- Referências atualizadas em `difficulty-data.json` (raiz e `source-content/`); filtro de páginas em `dificuldades.js` (raiz e `source-content/`) agora aceita `.png` e `.webp`.
- Conferido: todas as 235 referências `assets/...` apontam para arquivos existentes; testes iguais antes e depois (27 passam, 7 já falhavam).
- Pendências: conferir visualmente no site depois do deploy (esquemas de AFO, Constitucional e Macroeconomia; imagens originais de Retroatividade e Poder de polícia). Opção de ir além: WebP com perda (qualidade 90) reduziria para ~5,7 MB, com leve perda de nitidez nos textos.

## 2026-11-15 — Claude (branch claude/limpeza-raiz, aguardando aprovação)
- Removidos da raiz 75 PDFs/PNGs duplicados (idênticos byte a byte a `source-content/assets/`, 14 MB); criado `.gitignore`.
- Nada muda no site: só `source-content/` é publicado. Testes iguais antes e depois (27 passam, 7 falham; 3 por falta de `iron-session`/`@vercel/blob` no ambiente do Claude, 4 não verificados).
- Arquivos: 75 PDFs/PNGs da raiz (removidos), `.gitignore`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: duplicatas de código na raiz (`app.v44.js`, `index.html`, `dificuldades.*`, `difficulty-data.json` divergem de `source-content/`; o build lê o `difficulty-data.json` da raiz) exigem decisão antes de mexer.

## 2026-11-15 — Claude
- Criado este registro e acrescentadas as regras de coordenação ao `AGENTS.md`.
- Arquivos: `AGENTS.md`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: nenhuma. Sem mudança no site.

## 2026-11-27 — Claude (branch claude/contabilidade-revisao-2026-11, aprovado pelo usuário)
- Adicionados 10 esquemas de Contabilidade em `source-content/study-knowledge.json` com status `approved` após aprovação do usuário: balancete de verificação; balanço patrimonial e contas sintéticas/analíticas; teorias das contas; técnicas de avaliação (CPC 46); base de comparação do valor justo por norma; AVP (quando aplicar e mantra); reversão do AVP; cartão-presente e cartão de crédito (CPC 47); mudança de política ou erro (CPC 23, terreno e marca).
- Build ok. Testes: 31 passam e 4 falham, iguais à base da `main` antes da mudança.
- Arquivos: `source-content/study-knowledge.json`, `docs/REGISTRO_ALTERACOES.md`.
- Pendências: conferir numeração dos itens dos CPCs 46, 12, 47, 04 (item 75) e 28 na fonte oficial; conferir a teoria das contas com o material do curso; esquema do comentário do Samuel B não incluído (texto não recebido).
