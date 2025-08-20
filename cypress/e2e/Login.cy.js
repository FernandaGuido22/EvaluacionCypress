import  LoginRegistro from '../support/Pages/LoginRegistro'
import Principal from '../support/Pages/PaginaPrincipal'
import Registro from '../support/Pages/Registro'


describe('Pruebas de login', () => {
  beforeEach(() => {
    cy.visit('/')
  })
    it('Loginexitoso', () => {
    
    
    Principal.clickLoginRegistro()
    LoginRegistro.RellenarCamposLogin()
    Principal.comprobarExisteBotonLogout()


    
  })


  it('Login error usuario inexistente', () => {
    
    Principal.clickLoginRegistro()
    LoginRegistro.RellenarCamposLoginUsuarioInexistente()
    LoginRegistro.ComprobarMensajeEmailNoExistente()
  
    
 })

})  
