Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignora todos los errores uncaught de la app
  return false;
});


import Principal from '../support/Pages/PaginaPrincipal'
import LoginRegistro from '../support/Pages/LoginRegistro'
import Productos from '../support/Pages/Productos'
import Checkout from '../support/Pages/Checkout';

describe('Pruebas de Compras', () => {

  beforeEach(() => {
    cy.visit('/')
  })

  it('Compra exitosa', () => {
    Principal.clickLoginRegistro()
    LoginRegistro.RellenarCamposLogin()
    Principal.clickBotonProductos()
    Productos.accederCategoriaMenJeans()
    Productos.agregarPrimerProductoListaYCheckout()
    Checkout.verificarCheckout()
    Checkout.confirmarProceedCheckout()
    Checkout.completarCardInfo()
    Checkout.realizarCompra()


  })

})