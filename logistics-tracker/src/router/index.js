import { createRouter, createWebHistory } from 'vue-router'
import CreateShipment from '../views/CreateShipment.vue'
import ShipmentList from '../views/ShipmentList.vue'

const routes = [
  {
    path: '/',
    redirect: '/list'
  },
  {
    path: '/list',
    name: 'ShipmentList',
    component: ShipmentList,
    meta: {
      title: '运单列表'
    }
  },
  {
    path: '/create',
    name: 'CreateShipment',
    component: CreateShipment,
    meta: {
      title: '创建运单'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || '物流状态追踪系统'
  next()
})

export default router
