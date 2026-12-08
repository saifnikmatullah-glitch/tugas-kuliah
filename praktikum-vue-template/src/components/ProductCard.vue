
<script setup>
defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-to-cart'])
</script>

<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name">

    <h3>{{ product.name }}</h3>

    <p>
      Rp {{ product.price.toLocaleString('id-ID') }}
    </p>

    <button @click="emit('add-to-cart', product)">
      Tambah ke Keranjang
    </button>
  </div>
</template>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
}

.product-card img {
  width: 100%;
  height: 170px;
  object-fit: cover;
  border-radius: 8px;
}

.product-card button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
