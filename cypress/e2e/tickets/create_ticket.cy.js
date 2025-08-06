describe("Criação, leitura e exclusão de Ticket", () => {
  let userId;
  let ticketId;

  before(() => {
    //Cria usuário para ser vinculado ao ticket nos testes
    cy.criarUsuario(
      "Juliano Costa Ticket",
      `juliano+${Date.now()}@email.com`
    ).then((res) => {
      //Valida que o usuário foi criado com sucesso
      expect(res.status, "Status esperado ao criar usuário").to.eq(201);
      userId = res.body.id;
    });
  });

  it("Deve criar um novo ticket com sucesso", () => {
    //Cria um ticket com descrição e vincula ao userId criado
    cy.criarTicket(userId, "Internet fora do ar").then((res) => {
      //Verifica se o status foi 201 (Created)
      expect(res.status, "POST ticket deve retornar 201").to.eq(201);
      //Verifica se a resposta tem o ID do ticket
      expect(res.body).to.have.property("id");

      //Salva o ID para uso nos próximos testes
      ticketId = res.body.id;
    });
  });

  it("Deve buscar o ticket criado", () => {
    //Faz GET para buscar o ticket pelo ID salvo
    cy.request(`/tickets/${ticketId}`).then((res) => {
      //Valida se o ticket foi encontrado com sucesso
      expect(res.status).to.eq(200);

      //Valida se o ticket está vinculado ao userId criado
      expect(res.body.userId).to.eq(userId);
    });
  });

  it("Deve excluir o ticket criado", () => {
    //Faz DELETE no ticket criado
    cy.request({
      method: "DELETE",
      url: `/tickets/${ticketId}`,
    }).then((res) => {
      //Valida que a exclusão retornou status 200
      expect(res.status).to.eq(200);
    });
  });

  after(() => {
    //Limpa o ambiente removendo o usuário criado
    if (userId) {
      cy.request("DELETE", `/users/${userId}`);
    }
  });
});
