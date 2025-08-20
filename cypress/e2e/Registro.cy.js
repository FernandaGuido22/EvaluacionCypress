import  LoginRegistro from '../support/Pages/LoginRegistro'
import Principal from '../support/Pages/PaginaPrincipal'
import Registro from '../support/Pages/Registro'


describe('Pruebas de registro', () => {
  beforeEach(() => {
    cy.visit('/')
  })
    it('Registroexitoso', () => {
    
    cy.visit('/')
    Principal.clickLoginRegistro()
    LoginRegistro.RellenarFormularioRegistroUsuario()
    Registro.CompletarFormularioRegistro()
    Registro.ComprobarRegistroExitoso()
  })

  it('Registro error usuario existente', () => {
    cy.visit('/')
    Principal.clickLoginRegistro()
    LoginRegistro.RellenarFormularioRegistroUsuarioExistente()
    LoginRegistro.ComprobarMensajeEmailExistente()

    
    })
})


