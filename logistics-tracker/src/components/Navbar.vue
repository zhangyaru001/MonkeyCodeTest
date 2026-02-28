<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const navItems = [
  { path: '/list', name: '运单列表', icon: '📋' },
  { path: '/create', name: '创建运单', icon: '➕' }
]

const isActive = (path) => {
  return route.path === path
}
</script>

<template>
  <nav class="navbar">
    <div class="nav-container">
      <div class="nav-brand">
        <router-link to="/" class="brand-link">
          <span class="brand-icon">🚚</span>
          <span class="brand-text">物流追踪</span>
        </router-link>
      </div>
      
      <div class="nav-menu">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-text">{{ item.name }}</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 70px;
}

.nav-brand {
  display: flex;
  align-items: center;
}

.brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: inherit;
}

.brand-icon {
  font-size: 28px;
}

.brand-text {
  font-size: 1.5em;
  font-weight: 700;
  color: #333;
}

.nav-menu {
  display: flex;
  gap: 8px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 8px;
  text-decoration: none;
  color: #666;
  font-weight: 500;
  transition: all 0.3s;
  background: #f8f9fa;
}

.nav-item:hover {
  background: #e9ecef;
  color: #333;
}

.nav-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.nav-icon {
  font-size: 1.2em;
}

.nav-text {
  font-size: 1em;
}

@media (max-width: 768px) {
  .nav-container {
    height: auto;
    padding: 16px;
    flex-direction: column;
    gap: 16px;
  }
  
  .nav-menu {
    width: 100%;
    justify-content: center;
  }
  
  .nav-item {
    padding: 12px 16px;
    font-size: 0.9em;
  }
  
  .brand-text {
    font-size: 1.3em;
  }
}
</style>
