import { store } from './store/store.js'

import { fetchProducts } from './store/productSlice.js'

import {
  increment,
  decrement,
  reset,
  increaseByAmount,
} from './store/counterSlice.js'

import { logIn, logout } from './store/userSlice.js'

// 🟢 STEP 1: Import your fresh wishlist reducer
import { removeWishlistItem, clearWishlist } from './store/wishlistSlice.js'

import { clearCart } from './store/cartSlice.js'

import { handleAddToCart } from './handlers/handleAddToCart.js'

import { handleWishlist } from './handlers/handleWishlist.js'

// 🟢 NEW IMPORT FOR SPRINT 1 REFACOR:
import { renderProducts } from './render/renderProducts.js'

// 🟢 NEW IMPORT FOR SPRINT 3 REFACOR:
import { renderCart } from './render/renderCart.js'

// 🟢 NEW IMPORT FOR SPRINT 3 (WISHLIST) REFACOR:
import { renderWishlist } from './render/renderWishlist.js'

import { renderUser } from './render/renderUser.js'

import { renderCounter } from './render/renderCounter.js'

import { renderReduxState } from './render/renderReduxState'

import { filterProducts } from './utils/filterProducts.js'

import { registerEventListeners } from './events/registerEventListeners.js'

import { populateCategories } from './helpers/populateCategories.js'

/* ===============================
   DOM ELEMENTS
================================= */

const countValue = document.getElementById('count-value')

const incrementBtn = document.getElementById('increment-btn')
const decrementBtn = document.getElementById('decrement-btn')
const resetBtn = document.getElementById('reset-btn')

const amountInput = document.getElementById('amount-input')
const increaseBtn = document.getElementById('increase-btn')

const usernameInput = document.getElementById('username-input')
const loginBtn = document.getElementById('login-btn')
const logoutBtn = document.getElementById('logout-btn')

const userName = document.getElementById('user-name')
const loginStatus = document.getElementById('login-status')

const cartCount = document.getElementById('cart-count')
const cartTotal = document.getElementById('cart-total')
const addLaptopBtn = document.getElementById('add-laptop-btn')
const addMouseBtn = document.getElementById('add-mouse-btn')
const clearCartBtn = document.getElementById('clear-cart-btn')

const emptyCartMessage = document.getElementById('empty-cart-message')

const cartItems = document.getElementById('cart-items')

const loadingMessage = document.getElementById('loading-message')

const errorMessage = document.getElementById('error-message')

const wishlistItems = document.getElementById('wishlist-items')

const emptyWishlistMessage = document.getElementById('empty-wishlist-message')

const productList = document.getElementById('product-list')

const reduxState = document.getElementById('redux-state')

// FEATURE 6 — TARGET THE LOADING SPINNER
const spinner = document.getElementById('loading-spinner')

// FEATURE 7 — TARGET THE SEARCH INPUT
const searchInput = document.getElementById('search-input')

// FEATURE 8 — CATEGORY FILTER SELECT Cache Element
const categoryFilter = document.getElementById('category-filter')

// FEATURE 9 — SORT PRODUCTS SELECT Cache Element
const sortProducts = document.getElementById('sort-products')

/* ===============================
   RENDER FUNCTION
================================= */

function render() {
  const state = store.getState()

  const searchTerm = searchInput.value.toLowerCase()

  const selectedCategory = categoryFilter.value

  // 🟢 FIX 1: Define sortBy by grabbing the value from your DOM cache element
  const sortBy = sortProducts.value

  //FEATURE 8 — BUILD CATEGORY LIST (PROFESSIONAL OPTIMIZED)
  populateCategories({
    products: state.products.products,
    categoryFilter,
    selectedCategory,
  })

  // Counter
  renderCounter({
    counter: state.counter,
    countValue,
  })
  /*countValue.textContent = state.counter.value*/

  renderUser({
    user: state.user,
    userName,
    loginStatus,
    loginBtn,
    logoutBtn,
  })

  // 🟢 REPLACED CART RENDERING LOGIC WITH NEW DELEGATED MODULE CALL
  renderCart({
    cart: state.cart,
    cartCount,
    cartTotal,
    cartItems,
    emptyCartMessage,
  })

  // 🟢 REPLACED WISHLIST RENDERING LOGIC WITH NEW DELEGATED MODULE CALL
  renderWishlist({
    wishlist: state.wishlist,
    wishlistItems,
    emptyWishlistMessage,
  })

  // FEATURE 6 — LOADING SPINNER STATE TOGGLE
  if (spinner) {
    spinner.style.display = state.products.loading ? 'block' : 'none'
  }

  // PRODUCTS
  loadingMessage.textContent = state.products.loading ? 'loading...' : ''

  errorMessage.textContent = state.products.error || ''
  // PRODUCTS LIST
  productList.innerHTML = ''

  // Replaced Refactored filterProducts
  const sortedProducts = filterProducts(
    state.products.products || [], // 🟢 FIX 2: Add '|| []' fallback safety guard so it won't crash while loading
    searchTerm,
    selectedCategory,
    sortBy,
  )

  if (sortedProducts.length === 0) {
    productList.innerHTML = `
    <li class="no-products">
      🔍 No products found.
    </li>
  `
    return
  }

  // =================================================================
  // ✂️ MOVED OUT PART: The old sortedProducts.forEach loop was removed from here!
  // 🟢 NEW IMPLEMENTATION: We delegate product rendering to our new module
  // =================================================================
  renderProducts(sortedProducts, productList, state.wishlist.items)

  //   Redux State Viewer
  renderReduxState({
    state,
    reduxState,
  })

  /*reduxState.textContent = JSON.stringify(state, null, 2)*/
}

/* ===============================
   SUBSCRIBE
================================= */

store.subscribe(render)

/* ===============================
   INITIAL RENDER
================================= */

render()

// Test our first async thunk
store.dispatch(fetchProducts())

/* ===============================
   COUNTER EVENTS
================================= */

registerEventListeners({
  render,
  searchInput,
  sortProducts,
  categoryFilter,
})

incrementBtn.addEventListener('click', () => {
  store.dispatch(increment())
})

decrementBtn.addEventListener('click', () => {
  store.dispatch(decrement())
})

resetBtn.addEventListener('click', () => {
  store.dispatch(reset())
})

increaseBtn.addEventListener('click', () => {
  const value = amountInput.value.trim()

  if (value === '') {
    alert('Please enter a number.')
    return
  }

  const amount = Number(value)

  if (Number.isNaN(amount)) {
    alert('Please enter a valid number.')
  }

  if (amount <= 0) {
    alert('Please enter a number greater than zero.')
    return
  }

  store.dispatch(increaseByAmount(amount))

  amountInput.value = ''
})

/* ===============================
   USER EVENTS
================================= */

loginBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim()

  if (name) {
    store.dispatch(logIn(name))

    usernameInput.value = ''
  }
})

logoutBtn.addEventListener('click', () => {
  store.dispatch(logout())
})

/* ===============================
   CART EVENTS
================================= */

addLaptopBtn.addEventListener('click', () => {
  store.dispatch(
    addItem({
      id: 1,
      name: 'Laptop',
      price: 999.99,
    }),
  )
})

addMouseBtn.addEventListener('click', () => {
  store.dispatch(
    addItem({
      id: 2,
      name: 'Mouse',
      price: 49.99,
    }),
  )
})

clearCartBtn.addEventListener('click', () => {
  store.dispatch(clearCart())
})

// 🟢 UPDATED PRODUCT LIST LISTENER (WITH WISHLIST TOGGLE)
productList.addEventListener('click', (event) => {
  handleWishlist({
    event,
    store,
  })

  handleAddToCart({
    event,
    store,
  })
})

/* ===============================================================
   WISHLIST PANEL REMOVE EVENT DELEGATION 
================================================================= */
wishlistItems.addEventListener('click', (event) => {
  if (event.target.classList.contains('remove-wishlist-btn')) {
    const productId = Number(event.target.dataset.id)
    store.dispatch(removeWishlistItem(productId))
  }
})
