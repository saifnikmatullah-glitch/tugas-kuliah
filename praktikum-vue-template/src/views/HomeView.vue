
<script setup>
import ProductCard from '../components/ProductCard.vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()

const products = [
  {
    id: 1,
    name: 'Laptop Asus',
    price: 7500000,
    image: 'https://placehold.co/400x250?text=Laptop'
  },
  {
    id: 2,
    name: 'Headphone',
    price: 350000,
    image: 'https://placehold.co/400x250?text=Headphone'
  },
  {
    id: 3,
    name: 'Mouse Wireless',
    price: 150000,
    image: 'https://placehold.co/400x250?text=Mouse'
  }
]

function buyProduct(product) {
  cartStore.addToCart(product)
  alert(product.name + ' berhasil ditambahkan!')
}
</script>

<template>
  <div class="container">
    <h1>Katalog Produk</h1>

    <p>Selamat datang di toko online kami!</p>

    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="buyProduct"
      />
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 30px;
}

.product-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin-top: 25px;
}
</style>
