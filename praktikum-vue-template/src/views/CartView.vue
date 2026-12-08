
<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="container">
    <h1>Keranjang Belanja</h1>

    <div v-if="cartStore.items.length === 0">
      <p>Keranjang masih kosong.</p>
    </div>

    <div v-else>
      <div
        v-for="item in cartStore.items"
        :key="item.id"
        class="cart-item"
      >
        <div>
          <h3>{{ item.name }}</h3>

          <p>
            Harga: Rp {{ item.price.toLocaleString('id-ID') }}
          </p>

          <p>Jumlah: {{ item.quantity }}</p>

          <p>
            Subtotal:
            Rp {{ (item.price * item.quantity).toLocaleString('id-ID') }}
          </p>
        </div>

        <button @click="cartStore.removeFromCart(item.id)">
          Hapus
        </button>
      </div>

      <h2>
        Total Barang: {{ cartStore.totalItems }}
      </h2>

      <h2>
        Total Harga:
        Rp {{ cartStore.totalPrice.toLocaleString('id-ID') }}
      </h2>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 30px;
}

.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #ddd;
  padding: 15px 0;
}

button {
  background: #dc2626;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
