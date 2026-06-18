# Playwright Automation Framework

Framework de automação de testes E2E desenvolvido com Playwright e TypeScript, utilizando o padrão Page Object Model (POM) para organização das interações com a interface e Factory Pattern para geração de massa de teste.

## Tecnologias

* Playwright
* TypeScript
* Faker.js
* Node.js

## Estrutura do Projeto

```text
project
│
├── tests/
│   ├── login.spec.ts
│   └── payment.spec.ts
│
├── pages/
│   ├── LoginPage.ts
│   ├── CheckoutPage.ts
│   └── PaymentPage.ts
│
├── factories/
│   ├── CheckoutFactory.ts
│   └── UserFactory.ts
│
├── fixtures/
│   └── login.json
│
├── playwright.config.ts
│
└── package.json
```

## Arquitetura

### Page Object Model (POM)

As Pages centralizam:

* Locators
* Ações da interface
* Navegação entre telas

Exemplo:

```typescript
await loginPage.login(
  loginData.user,
  loginData.password
);
```

### Factory Pattern

As Factories são responsáveis pela criação de dados de teste dinâmicos.

Exemplo:

```typescript
const customer = CheckoutFactory.create();
```

Retornando:

```typescript
{
  firstName: "John",
  lastName: "Doe",
  email: "john@email.com"
}
```

## Cenários Automatizados

### Login

* Login com sucesso
* Login com credenciais aleatórias
* Login com campos vazios
* Login com e-mail vazio
* Login com senha vazia
* Navegação para cadastro de usuário

### Checkout

* Preenchimento de formulário
* Validação de cadastro realizado com sucesso

### Payment

* Pagamento via Direct Bank Transfer
* Validação de mensagens de sucesso
* Fluxo completo de checkout

## Instalação

Clone o repositório:

```bash
git clone <repository-url>
```

Instale as dependências:

```bash
npm install
```

## Execução dos Testes

Executar todos os testes:

```bash
npx playwright test
```

Executar em modo headed:

```bash
npx playwright test --headed
```

Executar um arquivo específico:

```bash
npx playwright test tests/login.spec.ts
```

Executar utilizando a interface gráfica:

```bash
npx playwright test --ui
```

## Relatórios

Abrir o relatório HTML após a execução:

```bash
npx playwright show-report
```

## Boas Práticas Utilizadas

* Page Object Model (POM)
* Factory Pattern
* Separação de responsabilidades
* Reutilização de código
* Dados centralizados em fixtures
* Massa dinâmica utilizando Faker
* Assertions explícitas
* Estrutura escalável para novos cenários

## Autor

João Vitor Matos de Paula

QA Analyst | QA Automation Engineer
