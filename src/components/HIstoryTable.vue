<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import type { SeasonStats } from '@/entitites/types.ts'

defineProps<{ seasons: SeasonStats[] }>()

const tableBodyRef = ref<HTMLTableSectionElement>()
const scrollbarWidth = ref(0)
const needsPadding = ref(false)

// вычисляем ширину скроллбара
const calculateScrollbarWidth = () => {
  const outer = document.createElement('div')
  outer.style.visibility = 'hidden'
  outer.style.overflow = 'scroll'
  document.body.appendChild(outer)

  const inner = document.createElement('div')
  outer.appendChild(inner)

  scrollbarWidth.value = outer.offsetWidth - inner.offsetWidth
  document.body.removeChild(outer)
}

// проверяем, нужен ли сдвиг для заголовка
const checkIfPaddingNeeded = () => {
  if (!tableBodyRef.value) return

  const header = document.querySelector('.history-header')
  if (!header) return

  needsPadding.value = header.clientWidth > tableBodyRef.value.clientWidth
}

// инициализация
onMounted(() => {
  calculateScrollbarWidth()
  checkIfPaddingNeeded()

  // перепроверяем при изменении размеров окна
  window.addEventListener('resize', checkIfPaddingNeeded)
})

// очистка
onUnmounted(() => {
  window.removeEventListener('resize', checkIfPaddingNeeded)
})
</script>

<template>
  <div class="table-container">
    <table class="history-table">
      <thead class="history-header" :class="{ 'shift-padding': needsPadding }">
      <tr>
        <th>Сезон</th>
        <th>Команда</th>
        <th>И</th>
        <th>Г</th>
        <th>П</th>
        <th>О</th>
        <th>+/-</th>
        <th>Штр</th>
        <th>ВП/И</th>
      </tr>
      </thead>
      <tbody ref="tableBodyRef" class="history-body">
      <tr v-for="season in seasons" :key="season.season">
        <td>{{ season.season }}</td>
        <td>{{ season.team }}</td>
        <td>{{ season.GP }}</td>
        <td>{{ season.G }}</td>
        <td>{{ season.A }}</td>
        <td>{{ season.P }}</td>
        <td>{{ season.PM }}</td>
        <td>{{ season.PIM }}</td>
        <td>{{ season.ice_time }}</td>
      </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>

.table-container {
  overflow-x: auto;
  max-width: 100%;
}

.history-table {
  min-width: 800px;
  width: 100%;
  border-collapse: collapse;
  background-color: white;
  overflow: auto;
  font-size: 20px;
}

.history-header,
.history-body {
  display: block;
}

.history-header {
  background-color: #00f8fe;
}

.history-header tr {
  background-color: #00f8fe;
}

.history-header tr th {
  padding: 15px 15px;
}

.history-body {
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 208px;
  margin-right: 40px;
  margin-top: 16px;
  margin-bottom: 16px;
}

.history-header tr,
.history-body tr {
  display: grid;
  grid-template-columns:
    minmax(100px, 1fr)
    minmax(150px, 1fr)
    minmax(50px, 0.7fr)
    minmax(50px, 0.7fr)
    minmax(50px, 0.7fr)
    minmax(50px, 0.7fr)
    minmax(50px, 0.7fr)
    minmax(50px, 0.7fr)
    minmax(80px, 1fr);
}

.shift-padding {
  padding-right: v-bind(scrollbarWidth + 40 + 'px');
}

th, td {
  padding: 7px 15px;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

th {
  font-weight: 400;
}

tr {
  background-color: #ffffff;
  color: #1f1f1f;
}

.table-container::-webkit-scrollbar,
.history-body::-webkit-scrollbar {
  width: 11px;
  height: 11px;
}

.table-container::-webkit-scrollbar-track,
.history-body::-webkit-scrollbar-track {
  background: #939393;
}

.table-container::-webkit-scrollbar-thumb,
.history-body::-webkit-scrollbar-thumb {
  background: #1F1F1F;
  min-height: 30px;
  cursor: grab;
}

.table-container::-webkit-scrollbar-thumb:hover,
.history-body::-webkit-scrollbar-thumb:hover {
  background: #000;
}

</style>
