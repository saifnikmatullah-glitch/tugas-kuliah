
<script setup>
import { useCartStore } from './stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div>
    <nav class="navbar">
      <h2>Toko Online</h2>

      <div>
        <RouterLink to="/">Beranda</RouterLink>

        <RouterLink to="/cart">
          Keranjang ({{ cartStore.totalItems }})
        </RouterLink>
      </div>
    </nav>

    <RouterView />
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f8fafc;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 30px;
  background: #1e293b;
  color: white;
}

.navbar a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
}

.navbar a.router-link-active {
  color: #38bdf8;
}
</style>
