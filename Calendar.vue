<script setup>
import { reactive, watch } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import { useMyStore } from '../router/store'

const store = useMyStore()

// Настройки календаря
const options = reactive({
  plugins: [dayGridPlugin],
  initialView: 'dayGridMonth',
  locale: 'ru',
  eventDisplay: 'block', // Чтобы были полоски
  events: []             // Сюда попадут данные
})

// Следим за "Мозгом": как только там появятся данные -> обновляем календарь
watch(() => store.calendarEvents, (newEvents) => {
  options.events = newEvents
}, { immediate: true })

</script>

<template>
  <h2>Календарь ТО</h2>
  <FullCalendar :options="options" />
</template>

<style>
/* Цвет текста в полосках */
.fc-event { color: white !important; cursor: pointer; }
</style>