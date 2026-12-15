# WebCom QA

![Cypress](https://github.com/elderjppb/webcom-qa/actions/workflows/ci.yml/badge.svg)

Projeto de testes do site WebCom (https://automationexercise.com) para o projeto final do módulo de Teste
de Software para Sistemas Web (UNIPÊ), prof. Rafael Ramos. Tem os documentos, os casos manuais executados no
TestLink, os testes automatizados com Cypress, a pipeline no GitHub Actions e o teste de performance no JMeter.

## Equipe

| Nome | RGM |
|---|---|
| Elder de Oliveira Tavares | 47896841 |
| José Armendes Moura Filho | 48350028 |
| José Marcos da Silva | 47840391 |
| Nathyane de Oliveira Amancio | 48352462 |

## Uso de IA

O projeto teve apoio do Claude na revisão. O que pedimos a ele e o que ficou com a equipe está em
[docs/uso-de-ia.md](docs/uso-de-ia.md).

## Documentos

1. [Plano de Testes](docs/1%20-%20Plano%20de%20Testes.pdf)
2. [Casos de Teste](docs/2%20-%20Casos%20de%20Teste.pdf)
3. [Relatório do TestLink](docs/3%20-%20Relatorio%20TestLink.pdf) (execução dos 16 casos, com os prints anexados)
4. [Relatório de Execução e Defeitos](docs/4%20-%20Relatorio%20de%20Execucao%20e%20Defeitos.pdf)
5. [Parecer](docs/5%20-%20Parecer.pdf)

Resultado: dos 16 casos manuais, 12 passaram e 4 falharam. Encontramos 3 bugs (1 de severidade alta) e 1 melhoria,
e o parecer ficou como Reprovado. Os 15 testes automatizados passam.

## Estrutura do repositório

```text
webcom-qa/
├── .github/
│   └── workflows/
│       └── ci.yml               pipeline do GitHub Actions (roda o Cypress a cada push)
├── cypress/
│   ├── e2e/                     testes end-to-end, um arquivo por requisito
│   │   ├── registro.cy.js       REQ01: CT01 e CT02
│   │   ├── pesquisa.cy.js       REQ02: CT05 e CT06
│   │   ├── carrinho.cy.js       REQ03: CT09 e CT10
│   │   ├── checkout.cy.js       REQ04: CT13 e CT14
│   │   └── api/                 testes de API
│   │       ├── produtos.cy.js   API01 a API04
│   │       └── usuarios.cy.js   API05 a API07
│   └── support/
│       ├── e2e.js               carrega os comandos customizados
│       ├── commands.js          comandos customizados (login e criar conta pela API)
│       ├── dados.js             gera um usuário novo a cada execução
│       └── pages/               page objects (cadastro, produtos, produto, carrinho, checkout)
├── docs/
│   ├── 1 - Plano de Testes.pdf ... 5 - Parecer.pdf
│   └── evidencias/
│       ├── manuais/             prints da execução dos 16 casos manuais
│       ├── cypress/             prints dos testes automatizados (um por teste e2e)
│       └── jmeter/              prints do dashboard do teste de performance
├── performance/
│   └── webcom-performance.jmx   script do JMeter
├── cypress.config.js            URL do site
├── package.json                 dependências e o script npm test
└── package-lock.json
```

## Testes automatizados

Os testes usam os mesmos IDs dos casos manuais.

| Teste | Requisito | O que verifica | Spec |
|---|---|---|---|
| CT01 | REQ01 Registro | Cadastro com dados válidos e usuário logado no fim | `registro.cy.js` |
| CT02 | REQ01 Registro | E-mail já cadastrado: aviso e formulário que não abre | `registro.cy.js` |
| CT05 | REQ02 Pesquisa | Pesquisa por "top": nome e preço de cada produto da lista | `pesquisa.cy.js` |
| CT06 | REQ02 Pesquisa | Detalhes do Blue Top (categoria, preço, estoque, marca) | `pesquisa.cy.js` |
| CT09 | REQ03 Carrinho | 1 unidade do Blue Top no carrinho, com preço e total | `carrinho.cy.js` |
| CT10 | REQ03 Carrinho | 4 unidades do Men Tshirt e total de Rs. 1600 | `carrinho.cy.js` |
| CT13 | REQ04 Compra | Compra completa com endereço, revisão e confirmação | `checkout.cy.js` |
| CT14 | REQ04 Compra | Sem login, o checkout pede login e leva à página de login | `checkout.cy.js` |
| API01 a API04 | API | Lista de produtos, método não suportado, pesquisa e parâmetro faltando | `api/produtos.cy.js` |
| API05 a API07 | API | Criar, consultar, validar login e excluir conta; login inválido e sem e-mail | `api/usuarios.cy.js` |

Cada teste e2e tira pelo menos um print no ponto que prova o resultado esperado. Os prints da última execução local estão em
[docs/evidencias/cypress](docs/evidencias/cypress).

## Como rodar

Precisa do Node.js 22 ou mais novo.

```bash
npm install
npm test
```

Para abrir a interface do Cypress: `npx cypress open`.

## Pipeline (GitHub Actions)

O arquivo [.github/workflows/ci.yml](.github/workflows/ci.yml) é o da aula. Ele roda a cada push e pull request
e também pode ser disparado à mão na aba Actions. Instala as dependências, roda os 15 testes no Electron e publica
os prints no artefato `cypress-evidencias`, guardado por 7 dias. O resultado fica na aba
[Actions](https://github.com/elderjppb/webcom-qa/actions).

## Evidências

- Execução manual: [docs/evidencias/manuais](docs/evidencias/manuais). Os 16 casos foram executados à mão no
  Chrome, e CT01, CT05, CT09 e CT13 também no Edge.
- Testes automatizados: [docs/evidencias/cypress](docs/evidencias/cypress) e os artefatos de cada execução no
  Actions.
- Teste de performance: [docs/evidencias/jmeter](docs/evidencias/jmeter).

## Teste de performance

Feito no JMeter. São 2000 requisições (50 usuários, 10 vezes cada, 4 requisições: 3 páginas e 1 da API). Para
rodar sem abrir a interface:

```bash
jmeter -n -t performance/webcom-performance.jmx -l performance/resultado.jtl -e -o performance/dashboard
```

O resultado está no relatório de execução, seção 5.
