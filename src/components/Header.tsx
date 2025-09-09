import type { CartItem, Guitar } from '../types'

/**
 * HeaderProps
 * -----------
 * Recibe todo ya calculado desde App/useCart:
 * - `cart`: contenido del carrito.
 * - `removeFromCart`, `increaseQuantity`, `decreaseQuantity`, `cleanCart`: acciones.
 * - `isEmpty`: bandera para saber si mostrar "vacío" o la tabla.
 * - `cartTotal`: total a pagar ya calculado.
 */
type HeaderProps = {
  cart: CartItem[]
  removeFromCart: (id: Guitar['id']) => void
  increaseQuantity: (id: Guitar['id']) => void
  decreaseQuantity: (id: Guitar['id']) => void
  cleanCart: () => void
  isEmpty: boolean
  cartTotal: number
}

/**
 * Header
 * ------
 * Muestra el logo y el módulo del carrito:
 * - Si está vacío, un mensaje.
 * - Si no, una tabla con items y botones de +, -, eliminar y vaciar.
 */
export default function Header({
  cart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  cleanCart,
  isEmpty,
  cartTotal
}: HeaderProps) {
  return (
    <header className="py-5 header">
      <div className="container-xl">
        <div className="row justify-content-center justify-content-md-between">
          {/* Logo */}
          <div className="col-8 col-md-3">
            <a href="/">
              <img className="img-fluid" src="/img/logo.svg" alt="imagen logo" />
            </a>
          </div>

          {/* Carrito */}
          <nav className="col-md-6 mt-5 d-flex align-items-start justify-content-end">
            <div className="carrito">
              <img className="img-fluid" src="/img/carrito.png" alt="imagen carrito" />

              <div id="carrito" className="bg-white p-3">
                {isEmpty ? (
                  // Estado vacío
                  <p className="text-center">El carrito está vacío</p>
                ) : (
                  // Tabla con items del carrito
                  <>
                    <table className="w-100 table">
                      <thead>
                        <tr>
                          <th>Imagen</th>
                          <th>Nombre</th>
                          <th>Precio</th>
                          <th>Cantidad</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {cart.map(guitar => (
                          <tr key={guitar.id}>
                            <td>
                              {/* OJO con la ruta: /img para Vite */}
                              <img
                                className="img-fluid"
                                src={`/img/${guitar.image}.jpg`}
                                alt="imagen guitarra"
                              />
                            </td>
                            <td>{guitar.name}</td>
                            <td className="fw-bold">${guitar.price}</td>

                            {/* Controles de cantidad */}
                            <td className="flex align-items-start gap-4">
                              <button
                                type="button"
                                className="btn btn-dark"
                                onClick={() => decreaseQuantity(guitar.id)}
                              >
                                -
                              </button>

                              {guitar.quantity}

                              <button
                                type="button"
                                className="btn btn-dark"
                                onClick={() => increaseQuantity(guitar.id)}
                              >
                                +
                              </button>
                            </td>

                            {/* Quitar producto del carrito */}
                            <td>
                              <button
                                className="btn btn-danger"
                                type="button"
                                onClick={() => removeFromCart(guitar.id)}
                              >
                                X
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    {/* Total calculado (viene desde el hook) */}
                    <p className="text-end">
                      Total pagar: <span className="fw-bold">${cartTotal}</span>
                    </p>
                  </>
                )}

                {/* Vaciar carrito completo */}
                <button
                  className="btn btn-dark w-100 mt-3 p-2"
                  onClick={cleanCart}
                >
                  Vaciar Carrito
                </button>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
