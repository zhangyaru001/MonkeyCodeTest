<script setup>
import { onMounted } from 'vue'
import { useShipmentStore } from './stores/shipment'
import Navbar from './components/Navbar.vue'

const shipmentStore = useShipmentStore()

onMounted(() => {
  shipmentStore.loadFromLocalStorage()
  shipmentStore.initializeDemoData()
})
</script>

<template>
  <div class="app">
    <Navbar />
    
    <div class="app-content">
      <router-view />
    </div>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.app {
  min-height: 100vh;
}

.app-content {
  min-height: calc(100vh - 70px);
}

a {
  text-decoration: none;
}

button {
  font-family: inherit;
}
</style>
