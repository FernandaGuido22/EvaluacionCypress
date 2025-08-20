const el = require('./elementos').ELEMENTS
 
class Registro {
 
    CompletarFormularioRegistro() {
        cy.get(el.campoPassword).type ('credenciales.password')
        cy.get(el.campoFirstName).type('Juan')
        cy.get(el.campoLastName).type('Perez')
        cy.get(el.campoAdress).type('Calle Falsa 123')
        cy.get(el.campoCountry).select('United States')
        cy.get(el.campoState).type('California')
        cy.get(el.campoCity).type('Los Angeles')
        cy.get(el.campoZipCode).type('90001')
        cy.get(el.campoMobileNumber).type('1234567890')
        cy.get(el.botonCreateAccount).click()
    }  
    ComprobarRegistroExitoso() {
        cy.get(el.mensajeRegistroexitoso).should('contain', 'Account Created!')
       }
}
 
export default new Registro()
