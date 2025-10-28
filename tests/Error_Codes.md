# 📘 Catálogo de Códigos de Erro — Testes Automatizados

Este documento contém a lista de códigos de erro definidos nos testes automatizados, junto com suas descrições, causas prováveis e instruções de resolução.

---

## 🔹 [E001] Os campos de endereço não estão visíveis ou o produto configurado não possui endereço configurado.

### 📝 Descrição
Esse erro é lançado quando o campo de **CEP** (`#zipcode-field`) **não está visível durante o fluxo de checkout**.  
A função `fillAddress`, localizada no arquivo `checkoutHelper.ts`, interpreta essa situação como ausência de campos de endereço, assumindo que o produto do teste **não requer endereço no checkout**.

### ⚠️ Causa Provável
- O campo de CEP **não está presente** ou **não está visível** na interface.
- O produto configurado **não exige preenchimento de endereço no checkout**.

### 🛠️ Como Resolver
1. **Verifique a configuração do produto de teste**:
   - Confirme se a opção de **endereço obrigatório no checkout** está ativada.

2. **Verifique o seletor do campo de CEP**:
   - Certifique-se de que o ID `#zipcode-field` está correto e o campo está visível no momento em que `fillAddress` é executado.

3. **Atualize o código, se necessário**:
   - Ajuste o seletor no teste ou na função `fillAddress` conforme o DOM atual da aplicação.

### 📂 Referências
- **Função**: `fillAddress`  
- **Arquivo**: `checkoutHelper.ts`

---

## 🔹 [E002] Campos de cartão de crédito não visíveis ou método de pagamento indisponível

### 📝 Descrição  
Esse erro ocorre quando o Playwright não identifica como visíveis os campos necessários para efetuar um pagamento com cartão de crédito, como o botão de seleção do método ou o input do número do cartão.

### ⚠️ Causa Provável  
- O produto usado no teste não possui o método de cartão de crédito disponível no checkout  
- Problemas na renderização ou carregamento dos elementos no ambiente sendo testado

### 🛠️ Como Resolver  
1. Verifique se o produto usado no teste é o correto  
2. Confirme se esse produto possui o método de cartão de crédito disponível no checkout  
3. Certifique-se de que os elementos do método de cartão estão realmente sendo exibidos na tela durante o teste  
4. Caso o produto e o método estejam corretos, investigar possíveis falhas de renderização ou seletores incorretos no script do Playwright

### 📂 Referências  
- **Função**: `fillOneCreditCard`  
- **Arquivo**: `./helpers/checkoutHelper.ts line 156`

---

## 🔹 [E003] O campo de parcelas do cartão não está presente no checkout desse produto.

### 📝 Descrição
O erro é ativado quando o teste realizado necessita utilizar o select de parcelas do cartão mas esse campo não está visivel.

### ⚠️ Causa Provável
- O produto testado não permite parcelas no cartão.
- O produto permite parcelas no cartão mas ocorreu um bug e o select não foi renderizado.
- O seletor do select de parcelas no cartão foi alterado.

### 🛠️ Como Resolver
1. Verifique nas ofertas do produto se a oferta atual permite parcelamento no cartão.
2. Caso o produto permita parcelamento, acesse o checkout manualmente e verifique se o campo de parcelas está presente.
3. Se o campo estiver presente verifique se seu seletor está correto.

### 📂 Referências
- **Seletor**: `selectCardInstallments`
- **Arquivo**: `./helpers/checkoutHelper.ts line 109`

---

## 🔹 [E004] O método de pagamento selecionado ainda não foi configurado no Playwright.

### 📝 Descrição
Cenário para quando um teste é criado e chama o preenchimento de um método de pagamento que ainda não foi configurado.

### ⚠️ Causa Provável
- A função selectPaymentMethod foi chamada e passado como parametro um método de pagamento ao qual ela não possui um case. 

### 🛠️ Como Resolver
1. Identifique a chamada da função que está passando o parametro.
2. Verifique se o parametro passado está correto ou se é um método de pagamento que não existe no switch case da função selectPaymentMethod.
3. Ajuste o nome do parametro que é passado ou crie um case para o método de pagamento utilizado.

### 📂 Referências
- **Função**: `selectPaymentMethod`
- **Arquivo**: `./helpers/chekcoutHelper.ts`

---

## 🔹 [E005] O campo de dois cartões de crédito não está visivel ou o produto configurado não possui metodo de dois cartões de crédito disponivel.

### 📝 Descrição
O erro ocorre quando o teste em execução utiliza com oforma de pagamento dois cartões, mas a opção de dois cartões não esta disponivel no checkout.

### ⚠️ Causa Provável
- O produto configurado não possui nos métodos de pagamento a opção dois cartões.
- O campo de dois cartões não esta sendo exibido corretamente.
- O seletor do campo de dois cartões foi alterado.

### 🛠️ Como Resolver
1. Verificar se a oferta atual possui dois cartões nos métodos de pagamento.
2. Caso o produto possua dois cartões na oferta, acessar o checkout manualmente e verificar se a opção é exibida corretamente.
3. Caso a opção esteja sendo exibida verificar se o seletor da opção não foi alterado ou removido.

### 📂 Referências
- **Seletor**: `buttonTwoCreditCardsMethod`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E006] O produto não possui um order bump disponivel.

### 📝 Descrição
O teste executado necessita realizar a compra com um order bump, mas o produto utilizado no teste não possui nenhum order bump.

### ⚠️ Causa Provável
- A URL do produto com order bump foi configurado errado no arquivo productsData.ts
- O order bump foi configurado corretamente mas não é exibido no checkout.
- O seletor de order bump foi alterado.

### 🛠️ Como Resolver
1. Verificar se a URL configurada está correta.
2. Verificar se o order bump está sendo exibido corretamente no checkout.

### 📂 Referências
- **Função**: `addOrderBump`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E007] O produto não possui nenhuma opção de ingresso disponível no pré-checkout.

### 📝 Descrição
O teste realizado precisa de um produto do tipo evento com lotes corretamente configurados, caso não tenha nenhuma opção de ingressos no pre checkout esse erro ocorrerá.

### ⚠️ Causa Provável
- Falta da flag feature_tickets para o seu usuário.
- O produto não possui nenhum ingresso válido disponível.
- A opção de selecionar a quantidade de ingressos não está sendo exibida no pre-checkout.

### 🛠️ Como Resolver
1. Verificar no banco de a flag feature_tickets está ativada em seu usuário.
2. Verificar se o produto possui ingressos configurados corretamente.
3. Verificar manualmente se o pré-checkout é aberto e se a opção de selecionar a quantidade de ingressos é exibida.

### 📂 Referências
- **Função**: `fillEventPreCheckout`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E008] O produto não possui opção de cupom.

### 📝 Descrição
O erro ocorre quando o teste realizado precisa aplicar um cupom na compra, mas a opção de adicionar cupom não está presente.

### ⚠️ Causa Provável
- O produto configurado não permite aplicar cupons na compra.
- O seletor do elemento de cupons foi alterado.

### 🛠️ Como Resolver
1. Verificar nas configurações do produto se ele permite utilizar cupons de desconto.
2. Verificar se o seletor do campo de cupom não foi alterado.

### 📂 Referências
- **Função**: `addCoupon`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E009] O cupom "${couponName}" não foi aplicado corretamente ou não está visível na tela.

### 📝 Descrição
Breve explicação do que representa o erro.

### ⚠️ Causa Provável
- O valor do produto é muito baixo para aplicar cupom.
- O cupom configurado não existe ou não é valido para o produto.

### 🛠️ Como Resolver
1. Verificar o valor do produto, caso o cupom faça o produto ficar com um valor abaixo de 10 reais ele considera o cupom invalido, crie uma nova oferta com um valor maior.
2. Verificar se o cupom no arquivo billingData.ts existe e é valido para o produto configurado.

### 📂 Referências
- **Função**: `addCoupon`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E010] O botão de boleto não está visível ou o método está indisponível.

### 📝 Descrição
O erro ocorre quando o teste realizado utiliza o método de pagamento boleto, mas o produto configurado não possui esse método.

### ⚠️ Causa Provável
- o produto configurado no teste não possui boleto como metodo de pagamento disponivel.
- O botão de método de pagamento boleto não esta sendo exibido.

### 🛠️ Como Resolver
1. Verificar se a oferta atual do produto possui boleto como uma forma de pagamento.
2. Verificar manualmente se a forma de pagamento boleto é exibida no checkout do produto configurado.

### 📂 Referências
- **Função**: `selectPaymentMethod`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E011] O botão de Pix não está visível ou o método está indisponível.

### 📝 Descrição
O erro ocorre quando o teste realizado utiliza o método de pagamento pix, mas o produto configurado não possui esse método.

### ⚠️ Causa Provável
- o produto configurado no teste não possui pix como metodo de pagamento disponivel.
- O botão de método de pagamento pix não esta sendo exibido.

### 🛠️ Como Resolver
1. Verificar se a oferta atual do produto possui pix como uma forma de pagamento.
2. Verificar manualmente se a forma de pagamento pix é exibida no checkout do produto configurado.

### 📂 Referências
- **Função**: `selectPaymentMethod`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E012] O botão de PayPal não está visível ou o método está indisponível.

### 📝 Descrição
O erro ocorre quando o teste realizado utiliza o método de pagamento paypal, mas o produto configurado não possui esse método.

### ⚠️ Causa Provável
- o produto configurado no teste não possui paypal como metodo de pagamento disponivel.
- O botão de método de pagamento paypal não esta sendo exibido.

### 🛠️ Como Resolver
1. Verificar se a oferta atual do produto possui paypal como uma forma de pagamento.
2. Verificar manualmente se a forma de pagamento paypal é exibida no checkout do produto configurado.

### 📂 Referências
- **Função**: `selectPaymentMethod`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

## 🔹 [E013] Falha ao tentar finalizar a compra. Verifique se o botão "Comprar agora" está visível e se a venda foi concluída corretamente.

### 📝 Descrição
O erro ocorre quando a venda não é finalizada corretamente.

### ⚠️ Causa Provável
- Botão de comprar agora não foi encontrado 
- ID da venda ao finalizar com sucesso não foi encontrado

### 🛠️ Como Resolver
1. Verificar se os dois elementos estão sendo exibidos corretamente
2. Verificar se seus seletores estão corretos

### 📂 Referências
- **Função**: `buyProduct`
- **Arquivo**: `./helpers/checkoutHelper.ts`

---

<!-- Modelo para novos erros -->

## 🔹 [EXXX] Título resumido do erro aqui

### 📝 Descrição
Breve explicação do que representa o erro.

### ⚠️ Causa Provável
- Possível causa 1  
- Possível causa 2

### 🛠️ Como Resolver
1. Passo 1
2. Passo 2
3. ...

### 📂 Referências
- **Função**: `nomeDaFuncaoSeAplicavel`
- **Arquivo**: `caminho/relativo/para/arquivo.ts`

---

