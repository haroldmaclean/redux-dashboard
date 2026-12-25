import { addWishlistItem, removeWishlistItem } from '../store/wishlistSlice.js'

export function handleWishlist({ event, store }) {
  // Ignore clicks that are not wishlist buttons
  if (!event.target.classList.contains('wishlist-btn')) {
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

  const alreadyExists = state.wishlist.items.find((item) => {
    return item.id === productId
  })

  if (alreadyExists) {
    store.dispatch(removeWishlistItem(productId))
  } else {
    store.dispatch(addWishlistItem(product))
  }
}
