/**
 * Guitar
 * ------
 * Representa un producto del catálogo.
 */
export type Guitar = {
  id: number
  name: string
  image: string
  description: string
  price: number
}

/**
 * CartItem
 * --------
 * Un elemento del carrito: hereda de Guitar y agrega la cantidad.
 */
export interface CartItem extends Guitar {
  quantity: number
}


//export type CartItem = Pick<Guitar, 'id' | 'name' | 'price'> &{
//    quantity: number;
//} 

//export type CartItem = Omit<Guitar, 'image' | 'description'> & {
//    quantity: number;
//}