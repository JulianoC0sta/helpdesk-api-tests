//Cria um novo usuário com nome e email fornecidos
Cypress.Commands.add("criarUsuario", (nome, email) => {
  return cy.request({
    method: "POST",
    //Endpoint para criação de usuário
    url: "http://localhost:3000/users",
    body: {
      name: nome,
      email: email,
    },
  });
});

//Busca um usuário existente pelo seu ID
Cypress.Commands.add("buscarUsuario", (userId) => {
  return cy.request({
    method: "GET",
    //Endpoint para busca de usuário específico
    url: `http://localhost:3000/users/${userId}`,
  });
});

//Exclui um usuário pelo seu ID
Cypress.Commands.add("excluirUsuario", (userId) => {
  return cy.request({
    method: "DELETE",
    //Endpoint para exclusão de usuário
    url: `http://localhost:3000/users/${userId}`,
  });
});

//Busca um usuário que não existe, validando erro 404 (sem falhar o teste)
Cypress.Commands.add("buscarUsuarioInexistente", (userId) => {
  return cy.request({
    method: "GET",
    //Endpoint do usuário inválido
    url: `http://localhost:3000/users/${userId}`,
    //Não falha mesmo que status seja 404
    failOnStatusCode: false,
  });
});

//Cria um novo ticket vinculado a um usuário
Cypress.Commands.add("criarTicket", (userId, description) => {
  return cy.request({
    method: "POST",
    //Endpoint para criação de ticket
    url: "http://localhost:3000/tickets",
    body: {
      //ID do usuário vinculado ao ticket
      userId,
      //Descrição do problema informado
      description,
    },
  });
});
