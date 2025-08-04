<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue'
import type { Game } from '@/entitites/types.ts'

defineProps<{ games: Game[] }>()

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

// проверяем, нужен ли сдвиг для заголовка (еще можно было scrollbar-gutter)
const checkIfPaddingNeeded = () => {
  if (!tableBodyRef.value) return

  const header = document.querySelector('.games-header')
  if (!header) return

  needsPadding.value = header.clientWidth > tableBodyRef.value.clientWidth
}

// инициализация
onMounted(() => {
  calculateScrollbarWidth()
  checkIfPaddingNeeded()
  window.addEventListener('resize', checkIfPaddingNeeded)
})

// очистка
onUnmounted(() => {
  window.removeEventListener('resize', checkIfPaddingNeeded)
})

// функция для разбиения строки матча
const splitMatch = (match: string) => {
  const scoreMatch = match.match(/(\d+:\d+)/)

  if (!scoreMatch)
    return {
      homeTeam: match,
      score: '',
      awayTeam: '',
    }

  const score = scoreMatch[0]
  const scoreIndex = match.indexOf(score)

  return {
    homeTeam: match.slice(0, scoreIndex).trim(),
    score: score,
    awayTeam: match.slice(scoreIndex + score.length).trim(),
  }
}
</script>

<template>
  <div class="table-container">
    <table class="games-table">
      <thead class="games-header" :class="{ 'shift-padding': needsPadding }">
        <tr>
          <th>Матч</th>
          <th>Г</th>
          <th>О</th>
          <th>+/-</th>
          <th>Штр</th>
          <th>БВ</th>
          <th>Вбр</th>
          <th>ВП/И</th>
          <th>П</th>
        </tr>
      </thead>
      <tbody ref="tableBodyRef" class="games-body">
        <tr v-for="game in games" :key="game.match">
          <td>
            <div class="match-info">
              <span class="team home">{{ splitMatch(game.match).homeTeam }}</span>
              <span class="score">{{ splitMatch(game.match).score }}</span>
              <span class="team away">{{ splitMatch(game.match).awayTeam }}</span>
            </div>
          </td>
          <td>{{ game.G }}</td>
          <td>{{ game.P }}</td>
          <td>{{ game.PM }}</td>
          <td>{{ game.PIM }}</td>
          <td>{{ game.PP }}</td>
          <td>{{ game.FO }}</td>
          <td>{{ game.ice_time }}</td>
          <td>{{ game.SOG }}</td>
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

.games-table {
  min-width: 800px;
  width: 100%;
  border-collapse: collapse;
  background-color: white;
  font-size: 20px;
}

.games-header,
.games-body {
  display: block;
}

.games-header {
  background-color: #00f8fe;
}

.games-header tr {
  background-color: #00f8fe;
}

.games-header tr th {
  padding: 15px 15px;
}

.games-body {
  overflow-y: auto;
  overflow-x: hidden;
  max-height: 208px;
  margin-right: 40px;
  margin-bottom: 16px;
  margin-top: 16px;
}

.games-body tr td:first-child {
  padding: 8px 10px;
}

.games-body tr td:last-child {
  border-right: none;
}

.games-body tr td {
  border-right: #00f8fe 2px solid;
}

/* здесь минимальные значения как раз как в фигме */
.games-header tr,
.games-body tr {
  display: grid;
  grid-template-columns:
    minmax(317px, 1.5fr)
    minmax(132px, 0.5fr)
    minmax(132px, 0.5fr)
    minmax(136px, 0.7fr)
    minmax(149px, 0.7fr)
    minmax(140px, 0.7fr)
    minmax(144px, 0.7fr)
    minmax(162px, 0.8fr)
    minmax(116px, 0.7fr);
}

.shift-padding {
  padding-right: v-bind(scrollbarWidth + 40 + 'px');
}

th, td {
  padding: 8px 15px;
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

/* стили для разделения матча */
.match-info {
  display: grid;
  grid-template-columns: 2fr 1fr 2fr;
  align-items: center;
  gap: 8px;
}

.team.home {
  text-align: left;
}

.team.away {
  text-align: right;
}

/* стилизация скроллбара */
.table-container::-webkit-scrollbar,
.games-body::-webkit-scrollbar {
  height: 11px;
  width: 11px;
}

.table-container::-webkit-scrollbar-track,
.games-body::-webkit-scrollbar-track {
  background: #939393;
}

.table-container::-webkit-scrollbar-thumb,
.games-body::-webkit-scrollbar-thumb {
  background: #1f1f1f;
  min-height: 30px;
  cursor: grab;
}

.table-container::-webkit-scrollbar-thumb:hover,
.games-body::-webkit-scrollbar-thumb:hover {
  background: #000;
}
</style>
