# Testes Automatizados - Projeto Checkout

Este repositório contém os testes automatizados desenvolvidos com [Playwright](https://playwright.dev/) para o fluxo de checkout da nossa aplicação.

## Antes de começar

### Configurar produtos para os testes

Os testes utilizam um arquivo onde voce pode configurar seus produtos locais para rodar nos testes, o arquivo é [`/tests/data/productsData.ts`](./data/productsData.ts).

Neste arquivo voce pode informar ao Playwright os IDs de cada produto que ele deve utilizar em cada teste, como não temos um ambiente padrão local é necessario esse tipo de configuração para que todos consigam utilizar os testas corretamente.

Não é necessário configurar corretamente todos os IDs de todos os testes neste arquivo, apenas os testes que voce irá utilizar.

## Como executar os testes

Para utilizar os testes e visualizar a interface gráfica do Playwright, execute o seguinte comando:

```bash
npm run test-ui
```

Esse comando irá abrir a interface interativa do Playwright, permitindo executar os testes manualmente, inspecionar resultados, depurar falhas e muito mais.

## Informações sobre erros e exceções

Todos os códigos de erro e exceções tratados nos testes estão documentados no arquivo [`Error_Codes.md`](./Error_Codes.md).

Esse arquivo contém a descrição detalhada de cada erro possível identificado durante os testes automatizados, auxiliando no diagnóstico e resolução de falhas.

---

Caso tenha dúvidas ou queira contribuir com melhorias nos testes, fique à vontade para abrir uma *task* ou entrar em contato com os responsáveis pelos testes de Playwright.

