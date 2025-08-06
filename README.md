# Helpdesk API Tests

Este projeto contém os testes automatizados da API Helpdesk (usuários e tickets), utilizando Cypress.

## Pré-requisitos

- Node.js instalado (v16 ou superior)
- npm instalado

## Clonando e rodando o projeto da API

````bash
# Clone o repositório da API (back-end)
- git clone https://github.com/usuario/helpdesk-api.git
- cd helpdesk-api

# Instale as dependências
- npm install

# Inicie o servidor local
- npm start

## Instalação

```bash
- npm install
````

## Executar os testes

```bash
- npx cypress open
```

Ou para rodar em modo headless:

```bash
- npx cypress run
```

## Estrutura dos testes

- `e2e/users/`: testes de criação, busca, atualização e exclusão de usuários
- `e2e/tickets/`: testes de criação, busca, atualização e exclusão de tickets
- `fixtures/`: dados de apoio para os testes
- `support/`: comandos customizados e setup global

Todos os testes incluem:

- Validação de status codes
- Validação de campos obrigatórios
- Validação de schemas (básico)
- Testes positivos e negativos

## Sugestões de Melhoria

### Melhorias na API

- **Validações mais específicas:** Atualmente, ao tentar criar um ticket sem título ou um usuário com e-mail duplicado, a API retorna apenas um `message` genérico. Seria interessante que ela especificasse melhor os campos com erro, ou utilizasse um schema padrão de erros.
- **Status code padronizado:** Em alguns testes de erro, a API retorna `400`, mas poderia retornar `422 - Unprocessable Entity` quando for uma falha de validação de campo.
- **Documentação da API:** Uma documentação Swagger/OpenAPI facilitaria o consumo e a validação dos endpoints por desenvolvedores e QAs.

### Melhorias nos testes

- **Cobertura de testes negativos maior:** Poderiam ser incluídos mais cenários de campos obrigatórios ausentes ou com tipos inválidos (ex: string em vez de number).
- **Uso de dados externos com `fixtures`:** Embora inline funcione bem para pequenos projetos, separar dados em arquivos JSON (`fixtures`) facilita a manutenção em projetos maiores.
- **Validação de schema de resposta:** Para garantir que a API esteja respondendo com o formato correto, seria interessante integrar validações com bibliotecas como `chai-json-schema`.
