<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMyStore } from '../router/store'

const router = useRouter()
const store = useMyStore()

// Данные формы
const login = ref('')
const pass = ref('')
const answer = ref('')

// Капча (просто числа)
const x = Math.floor(Math.random()*10)
const y = Math.floor(Math.random()*10)
const c = 2
const p = 3
// Правильный ответ: x + y - c * p
const correct = x + y - c * p

const tryLogin = () => {
  if (Number(answer.value) !== correct) {
    alert('Неверный ответ!')
    return
  }
  if (login.value === 'admin' && pass.value === 'admin') {
    store.isAuth = true // Пишем в мозг, что вошли
    router.push('/')    // Идем на главную
  } else {
    alert('Неверный пароль')
  }
}
</script>

<template>
  <div style="padding: 50px;">
    <h2>Вход</h2>
    <input v-model="login" placeholder="Логин" /><br>
    <input v-model="pass" type="password" placeholder="Пароль" /><br>
    
    <p>Реши: {{ x }} + {{ y }} - {{ c }} * {{ p }}</p>
    <input v-model="answer" placeholder="Ответ" /><br><br>
    
    <button @click="tryLogin">Войти</button>
  </div>
</template>