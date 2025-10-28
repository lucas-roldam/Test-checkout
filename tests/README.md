## Como rodar o Playwright
Primeiro certifique-se de ter rodado npm install com o Node na versão >= 16:
``` nvm use 16 && npm i ```

Após isso, é necessário instalar o Playwright
``` npx playwright install ```

Após instalado ele pode ser iniciado de 2 formas:

Gerador de códigos (Para gerar testes):
``` npx playwright codegen ```

Interface de testes (Lista os testes existentes que podem ser executados):
``` npx playwright test --ui ```

Existem mais formas de se utilizar o Plywright mas essas são as principais, pode ser adicionado ao Readme as demais conforme for necessário.

## Informações importantes sobre esse projeto
O projeto deve ser contruido mantendo um código claro e limpo, para auxiliar esse processo em algumas partes é utilizado uma extensão visual para comentários que pode auxiliar no entendimento de algumas partes do código, recomendo que tenham ela instalada:

Nome: Better Comments
ID: aaron-bond.better-comments
Link do Marketplace do VS: https://marketplace.visualstudio.com/items?itemName=aaron-bond.better-comments

## Sumário
test: Função principal para criar blocos de teste.
expect: Biblioteca de asserções para validar comportamentos no teste.
BrowserContext, Page: Tipos do Playwright que representam, respectivamente, o contexto do navegador (como se fosse um perfil) e a página aberta dentro desse contexto.