import Guitar from "./components/Guitar"
import Header from "./components/Header"

// Importamos el hook que concentra toda la lógica del carrito
import { useCart } from './hooks/useCart'

/**
 * App
 * ---
 * Orquesta la aplicación:
 * - Obtiene estado/acciones desde useCart.
 * - Pasa props a Header y a cada tarjeta Guitar.
 */
function App() {
  // Desestructuramos TODO lo que nos da el hook
  const {
    Data,
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cleanCart,
    isEmpty,
    cartTotal
  } = useCart()

  return (
    <>
      {/* Header muestra el carrito y acciones relacionadas */}
      <Header
        cart={cart}
        removeFromCart={removeFromCart}
        increaseQuantity={increaseQuantity}
        decreaseQuantity={decreaseQuantity}
        cleanCart={cleanCart}
        isEmpty={isEmpty}
        cartTotal={cartTotal}
      />

      {/* Listado de guitarras del catálogo */}
      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {Data.map(guitar => (
            <Guitar
              key={guitar.id}
              guitar={guitar}
              addToCart={addToCart}
            />
          ))}
        </div>
      </main>

      {/* Pie de página simple */}
      <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
          <p className="text-white text-center fs-4 mt-4 m-md-0">
            GuitarLA - Todos los derechos Reservados
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
