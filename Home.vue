<template>
    <div style="display: flex; height: 100vh;">
      <!-- Меню слева -->
      <div style="width: 200px; background: #eee; padding: 20px;">
        <h3>Меню</h3>
        <p><router-link to="/import">Импорт ТА</router-link></p>
        <p><router-link to="/calendar">Календарь</router-link></p>
      </div>
      
      <!-- Контент справа -->
      <div style="flex: 1; padding: 20px;">
        <RouterView />
      </div>
    </div>
  </template>