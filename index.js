import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Home from '../views/Home.vue'
import Import from '../views/Import.vue'
import Calendar from '../views/Calendar.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/login', component: Login },
    { 
      path: '/', 
      component: Home, // Главная страница с меню
      children: [
        // Внутренние страницы (появляются справа от меню)
        { path: 'import', component: Import },
        { path: 'calendar', component: Calendar }
      ]
    }
  ]
})

export default router