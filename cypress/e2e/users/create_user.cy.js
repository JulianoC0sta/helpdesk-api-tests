describe("Criação, leitura e exclusão de Usuário", () => {
  let userId;
  const nome = `Juliano Teste ${Date.now()}`;
  const email = `juliano+${Date.now()}@example.com`;

  it("Deve criar um novo usuário com sucesso", () => {
    cy.criarUsuario(nome, email).then((response) => {
      // Valida que o usuário foi criado com sucesso
      expect(response.status).to.eq(201);
      // Verifica se o ID foi retornado
      expect(response.body).to.have.property("id");
      // Confirma que o nome está correto
      expect(response.body).to.have.property("name", nome);
      // Confirma que o email está correto
      expect(response.body).to.have.property("email", email);
      // Salva o ID para uso nos próximos testes
      userId = response.body.id;
    });
  });

  it("Deve buscar o usuário criado pelo ID", () => {
    cy.buscarUsuario(userId).then((response) => {
      // Valida que o usuário foi encontrado
      expect(response.status).to.eq(200);
      // Confirma que o ID bate com o criado
      expect(response.body).to.have.property("id", userId);
      // Valida o nome do usuário
      expect(response.body).to.have.property("name", nome);
      // Valida o email do usuário
      expect(response.body).to.have.property("email", email);
    });
  });

  it("Deve excluir o usuário criado", () => {
    cy.excluirUsuario(userId).then((response) => {
      // Valida sucesso na exclusão
      expect(response.status).to.eq(200);
      // Mensagem esperada no body
      expect(response.body).to.have.property(
        "message",
        "User deleted successfully."
      );
    });
  });

  it("Deve retornar 404 ao buscar o usuário após exclusão", () => {
    cy.buscarUsuarioInexistente(userId).then((response) => {
      expect(response.status).to.eq(404);
    });
  });
});
