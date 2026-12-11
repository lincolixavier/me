---
title: "Agente em produção: autonomia não é falta de controle"
date: 2026-12-11
description: "Permissão fora do modelo, evals rodando a cada mudança e limite de custo dentro do runtime. O que separa um agente de demo de um agente que aguenta produção."
tags: ["ai", "engineering", "architecture"]
slug: agente-em-producao-autonomia-nao-e-falta-de-controle
---

Passamos boa parte dos últimos meses discutindo como fazer agente escrever código, executar tarefa, usar ferramenta e tomar decisão. Agora tá começando outra conversa, que talvez seja mais importante que todas as outras: como manter esse agente sob controle quando ele tá em produção?

O Gartner soltou uma previsão que vale prestar atenção: mais de 40% dos projetos de IA agêntica vão ser cancelados até o fim de 2027. Os motivos são custo subindo, valor de negócio que ninguém consegue mostrar e controle de risco fraco.

Repara que não é uma previsão sobre modelo ruim. É sobre o que acontece quando a gente tenta transformar experimento em sistema de verdade.

E faz todo sentido.

Fazer um agente funcionar numa demo é uma coisa. Colocar ele dentro de um produto, mexendo em dado, ferramenta e recurso real, é outra completamente diferente.

## O problema começa quando o agente ganha acesso

Pensa num agente que ajuda o time de suporte.

No começo ele só responde pergunta. Depois ganha acesso à base de conhecimento. Aí passa a consultar pedido, atualizar cadastro de cliente, gerar reembolso e mandar mensagem.

Cada passo parece uma evolução natural.

Mas tem uma diferença grande entre um agente que sugere uma ação e um agente que executa ela.

Se ele entender errado um pedido, o estrago deixa de ser só uma resposta errada. Pode ser uma alteração no banco, uma operação financeira, um dado sensível indo pra pessoa errada ou uma sequência de ações que ninguém previu.

O problema não é a inteligência do modelo. É o sistema que deixa essa inteligência virar ação.

É aqui que entra uma ideia que devia estar na mesa desde o primeiro dia: *governance-by-design*.

Em vez de colocar controle depois que o agente já tá rodando, a arquitetura já nasce dizendo o que ele pode fazer, como pode fazer e em que condição.

## Permissão granular não é detalhe de implementação

Uma das decisões mais importantes é tratar o agente como alguém que precisa de permissão explícita pra tudo.

Não faz sentido dar acesso a todas as ferramentas da aplicação e confiar que o prompt vai segurar o comportamento.

Prompt é importante, mas prompt não é barreira de segurança.

Você pode escrever no prompt que ele nunca deve apagar registro. Isso não quer dizer que ele deva ter em mãos uma ferramenta capaz de apagar qualquer registro.

A autorização tem que morar fora do modelo.

Na prática fica assim:

- O agente de suporte consulta pedido, mas não mexe em dado de pagamento.
- O agente de cobrança gera a cobrança, mas não confirma transferência.
- O agente de desenvolvimento abre pull request, mas não faz deploy em produção sem aprovação.
- O agente de análise vê dado agregado, mas não dado pessoal que ele não precisa.

Esse tipo de restrição diminui o estrago de erro e também de ataque com prompt injection.

A ideia é simples: mesmo que o agente tente fazer o que não devia, a infraestrutura nega.

Isso passa por autenticação, autorização, escopo de acesso, validação de argumento e política aplicada na hora em que a ferramenta é chamada.

Não basta dizer no system prompt o que o agente pode fazer. Tem que garantir isso no código.

## Eval tem que fazer parte do ciclo de desenvolvimento

Outro problema é como a gente costuma avaliar agente.

Em muito projeto a avaliação ainda é bem manual. Alguém testa umas conversas, olha o resultado e decide que tá funcionando.

Pra protótipo isso serve. Pra um sistema que vai receber milhares de interações e executar ação de verdade, não.

Agente é especialmente chato de testar porque o mesmo objetivo pode ser alcançado por caminhos diferentes. Uma mudancinha no prompt, no modelo ou nas ferramentas e o comportamento muda inteiro.

Por isso eval tem que ser contínua.

Eu vejo isso como uma extensão natural do que a gente já faz com teste de software.

Antes de subir uma mudança, você precisa saber se o agente continua resolvendo o que deveria, se respeita as permissões e se não começou a fazer alguma coisa que antes não fazia.

Algumas perguntas que esse processo devia responder:

- Ele completa a tarefa dentro do critério definido?
- Ele escolhe a ferramenta certa?
- Os argumentos que ele manda pras ferramentas são válidos?
- Ele respeita as permissões que tem?
- Ele percebe quando precisa chamar um humano?
- Ele continua se comportando quando recebe instrução maliciosa?
- O custo e o número de chamadas ficam dentro do aceitável?

Vale também manter um conjunto de casos reais, anonimizados quando precisar, com os problemas que apareceram em produção.

Isso vira uma espécie de teste de regressão de comportamento.

Mudou o modelo, o prompt, as ferramentas ou o fluxo? Roda tudo de novo.

Não dá pra provar que o agente nunca vai errar. Mas dá pra parar de depender só da esperança de que ele continua funcionando como antes.

## O custo não tá só na chamada do modelo

Tem outra coisa que passa batido nos primeiros experimentos: o custo de um agente é bem menos previsível que o de uma chamada isolada pra um LLM.

O agente chama o modelo, chama uma ferramenta, analisa o resultado, chama outro modelo, repete uma operação e segue assim até achar que terminou.

Coloca vários agentes, orquestração e ferramenta externa no meio e a conta fica ainda mais difícil de prever.

Uma tarefa que parecia barata em desenvolvimento pode ficar cara em escala.

Então limitar consumo não é problema só do time de infra.

O próprio runtime do agente precisa controlar:

- Número máximo de iterações.
- Limite de chamadas de ferramenta.
- Orçamento de tokens por execução.
- Timeout por tarefa.
- Limite de custo por usuário ou por workflow.
- Condição clara de parada.

E o número que importa é o custo por tarefa concluída, não o custo por chamada.

Um agente que gasta pouco por chamada mas precisa de cinco tentativas pra resolver uma coisa simples pode sair mais caro que outro que gasta mais tokens e resolve de primeira.

No fim, o que conta é quanto custa entregar um resultado confiável.

E isso você acompanha em produção, não estima no planejamento e esquece.

---

[extremeloop.club](https://extremeloop.club): comunidade sobre engenharia de software
