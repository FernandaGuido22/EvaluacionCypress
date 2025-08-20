const el = require('./elementos').ELEMENTS

class Checkout {

     verificarCheckout() {
          cy.get(el.mensajeVerificacionCart).should('contain', 'Review Your Order')
          cy.get(el.botonPlaceOrder).should('be.visible')
          cy.fixture('credenciales').then((credenciales) => {
                cy.get(el.usuarioLogueado).should('contain', credenciales.usuario)
          })
     }

     confirmarProceedCheckout() {
          cy.get(el.mensajeCheckout).type('Esto es el mensaje de Checkout')
          cy.get(el.botonPlaceOrder).click()
     }

     completarCardInfo() {
          cy.fixture('tarjeta').then((tarjeta) => {
               cy.get(el.textoNameCard).type(tarjeta.nombre)
               cy.get(el.textoCardNumber).type(tarjeta.numero)
               cy.get(el.textoCVC).type(tarjeta.cvc)
               cy.get(el.textoExpiryMonth).type(tarjeta.expiry_month)
               cy.get(el.textoExpiryYear).type(tarjeta.expiry_year)
          })
     }

     realizarCompra() {
          cy.get(el.botonPagar).click()
          cy.get(el.mensajeExitoCompra).should('contain', 'Order Placed!')
     }


}

export default new Checkout()