import { addItem } from '../store/cartSlice.js'

export function handleAddToCart({ event, store }) {
  // Ignore clicks that are not Add To Cart buttons
  if (!event.target.classList.contains('add-product-btn')) {
    return
  }

  const productId = Number(event.target.dataset.id)

  const state = store.getState()

  const product = state.products.products.find((product) => {
    return product.id === productId
  })

  if (!product) {
    return
  }

  store.dispatch(
    addItem({
      id: product.id,
      name: product.title,
      price: product.price,
    }),
  )
}
