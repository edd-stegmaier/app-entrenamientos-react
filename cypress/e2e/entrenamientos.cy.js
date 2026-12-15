describe('recorridos de entrenamientos', () => {
  it('E2E-01: explora el listado de entrenamientos', () => {
    cy.visit('/entrenamientos')

    cy.contains('h1', 'Entrenamientos para cada día').should('be.visible')
    cy.get('[data-cy="entrenamiento-card"]').should('have.length.at.least', 1)
    cy.get('[data-cy="entrenamiento-card"]').first().within(() => {
      cy.get('[data-cy="entrenamiento-titulo"]')
        .should('be.visible')
        .and('contain', 'Fuerza básica')
      cy.contains('Fuerza').should('be.visible')
      cy.contains('Duración: 30 min').should('be.visible')
      cy.get('[data-cy="ver-detalle"]').should('be.visible')
    })
  })

  it('E2E-02: abre una rutina y presenta su detalle', () => {
    cy.visit('/entrenamientos')
    cy.contains('[data-cy="entrenamiento-card"]', 'Fuerza básica')
      .find('[data-cy="ver-detalle"]')
      .click()

    cy.location('pathname').should('eq', '/entrenamientos/fuerza-basica')
    cy.get('[data-cy="detalle-entrenamiento-titulo"]')
      .should('be.visible')
      .and('contain', 'fuerza basica')
    cy.get('[data-cy="detalle-calorias"]')
      .should('be.visible')
      .and('contain', '220')
    cy.get('[data-cy="ejercicio-item"]').should('have.length', 3)
    cy.contains('[data-cy="ejercicio-item"]', 'Sentadillas')
      .should('contain', '12 repeticiones')
  })

  it('E2E-03: vuelve al catálogo desde otra rutina', () => {
    cy.visit('/entrenamientos')
    cy.contains('[data-cy="entrenamiento-card"]', 'Cardio por intervalos')
      .find('[data-cy="ver-detalle"]')
      .click()

    cy.location('pathname').should('eq', '/entrenamientos/cardio-intervalos')
    cy.get('[data-cy="volver-entrenamientos"]').click()

    cy.location('pathname').should('eq', '/entrenamientos')
    cy.contains('h1', 'Entrenamientos para cada día').should('be.visible')
    cy.contains('[data-cy="entrenamiento-card"]', 'Cardio por intervalos')
      .should('be.visible')
  })

  it('E2E-04: informa cuando el identificador no existe', () => {
    cy.visit('/entrenamientos/id-inexistente')

    cy.contains('[role="alert"]', 'No encontramos un entrenamiento con ese identificador.')
      .should('be.visible')
    cy.get('[data-cy="volver-entrenamientos"]')
      .should('be.visible')
      .and('have.attr', 'href', '/entrenamientos')
  })
})
