import { useState, useEffect, useMemo } from 'react'
import { db } from '../data/db'
import type { Guitar, CartItem } from '../types'

/**
 * useCart
 * ------
 * Hook personalizado que concentra TODA la lógica del carrito:
 * - Estado del catálogo (Data) y del carrito (cart).
 * - Persistencia en localStorage.
 * - Acciones: agregar, quitar, aumentar, disminuir, vaciar.
 * - Estado derivado: si está vacío y el total a pagar.
 */
export const useCart = () => {
  // Lee el carrito almacenado en localStorage al iniciar la app
  // (Si no hay nada guardado, arranca con un arreglo vacío)
  const intialCart = (): CartItem[] => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
  }

  // Catálogo de guitarras (db importado). No cambia en tiempo de ejecución.
  const [Data] = useState(db)

  // Estado principal del carrito
  const [cart, setCart] = useState(intialCart)

  // Límites de cantidad por producto en el carrito
  const MAX_ITEMS = 10
  const MIN_ITEMS = 1

  // Persiste el carrito en localStorage cada vez que cambie
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  /**
   * addToCart
   * Agrega una guitarra al carrito. Si ya existe, incrementa su cantidad.
   */
  function addToCart(item: Guitar) {
    const itemIndex = cart.findIndex(g => g.id === item.id)

    if (itemIndex >= 0) {
      // Ya está en el carrito: incrementa cantidad (respetando el máximo)
      if (cart[itemIndex].quantity === MAX_ITEMS) return

      const updated = [...cart]
      updated[itemIndex] = {
        ...updated[itemIndex],
        quantity: updated[itemIndex].quantity + 1,
      }
      setCart(updated)
    } else {
      // No está: agrégalo con cantidad inicial = 1 (sin mutar el objeto original)
      const newItem: CartItem = { ...item, quantity: 1 }
      setCart([...cart, newItem])
    }
  }

  /**
   * removeFromCart
   * Elimina un producto del carrito por id.
   */
  function removeFromCart(id: Guitar['id']) {
    setCart(prev => prev.filter(g => g.id !== id))
  }

  /**
   * increaseQuantity
   * Aumenta en 1 la cantidad de un producto (hasta MAX_ITEMS).
   */
  function increaseQuantity(id: Guitar['id']) {
    const updated = cart.map(item =>
      item.id === id && item.quantity < MAX_ITEMS
        ? { ...item, quantity: item.quantity + 1 }
        : item
    )
    setCart(updated)
  }

  /**
   * decreaseQuantity
   * Disminuye en 1 la cantidad de un producto (hasta MIN_ITEMS).
   */
  function decreaseQuantity(id: Guitar['id']) {
    const updated = cart.map(item =>
      item.id === id && item.quantity > MIN_ITEMS
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    setCart(updated)
  }

  /**
   * cleanCart
   * Vacía completamente el carrito.
   */
  function cleanCart() {
    setCart([])
  }

  // ----- Estado derivado (computado) -----

  // ¿El carrito está vacío?
  const isEmpty = useMemo(() => cart.length === 0, [cart])

  // Total a pagar (suma de precio * cantidad)
  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.quantity * item.price, 0),
    [cart]
  )

  return {
    Data,
    cart,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cleanCart,
    isEmpty,
    cartTotal,
  }
}
