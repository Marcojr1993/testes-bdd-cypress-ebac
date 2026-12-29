# Exercício Módulo 22 - BDD com Cypress e Cucumber

Exercício do curso de Engenharia de Qualidade de Software da EBAC.

Automação do fluxo de login da EBAC-SHOP usando BDD com Cypress,
Gherkin e Cucumber. Os cenários ficam em
`cypress/e2e/login/login.feature` e os passos em
`cypress/support/step_definitions/login.steps.js`.

Cenários cobertos:
- Login com sucesso
- Login com e-mail inválido
- Login com senha inválida
- Login com campos vazios

Para rodar:

```
npm install
npm test
```

Para abrir a interface do Cypress:

```
npm run cypress:open
```

Também dá pra rodar só os cenários de falha usando a tag:

```
npx cypress run --env tags=@falha
```
