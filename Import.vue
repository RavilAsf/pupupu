<script setup>
import { read, utils } from 'xlsx'
import { useMyStore } from '../router/store'

const store = useMyStore()

const onFile = async (e) => {
  // 1. Читаем файл
  const file = e.target.files[0]
  const buf = await file.arrayBuffer()
  const wb = read(buf)
  
  // 2. Превращаем в JSON (raw:false чтобы даты были строками!)
  const rows = utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { raw: false })
  
  // 3. Сохраняем в мозг
  store.saveData(rows)
  alert('Загружено строк: ' + rows.length)
}
</script>

<template>
  <h2>Загрузка Excel</h2>
  <input type="file" @change="onFile" />
  
  <!-- Для проверки выведем, что загрузили -->
  <pre>{{ store.machines }}</pre>
</template>