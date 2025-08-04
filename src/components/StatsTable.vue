<!-- ПРЕДИСЛОВИЕ:
"пф. да тут просто табличка!" - подумала я, когда увидела задание.
а вчера я написала "весь день я боролась с отступом у скроллбара. я проиграла". ха!
мораль басни: не переоценивайте свои силы :)
спасибо за причину напрячь мозги)

все методы и стили связанные с кастомным скроллом были чистым страданием, но интересным опытом.
в итоге я все-таки добилась правильного расположения нативного скроллбара!! слава статьям на habr'е
-->

<script lang="ts" setup>
import { ref } from 'vue'
import RecentGamesTable from '@/components/RecentGamesTable.vue'
import HistoryTable from '@/components/HIstoryTable.vue'
import type { StatsData } from '@/entitites/types.ts'

const activeTab = ref<'games' | 'seasons'>('games')
defineProps<{ statsData: StatsData }>()
</script>

<template>
  <div class="stats-container">
    <div class="tabs">
      <button
        :class="{ active: activeTab === 'games' }"
        class="tab-button games"
        @click="activeTab = 'games'"
      >
        Последние игры
      </button>
      <button
        :class="{ active: activeTab === 'seasons' }"
        class="tab-button seasons"
        @click="activeTab = 'seasons'"
      >
        История
      </button>
    </div>

    <div class="table-wrapper">
      <!-- таблица последних игр -->
      <div v-if="activeTab === 'games'" class="games-container">
        <RecentGamesTable :games="statsData.recent_games" />
      </div>
      <!-- таблица сезонов (истории) -->
      <div v-else class="seasons-container">
        <HistoryTable :seasons="statsData.seasonStats" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats-container {
  width: 100%;
  overflow: hidden;
}

.tabs {
  display: flex;
  flex-direction: row;
  align-items: end;
}

.tab-button {
  border-radius: 10px 10px 0 0;
  flex-shrink: 0;
  color: #fff;
  text-align: center;
  font-family: 'Rubik', sans-serif;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.96px;
  opacity: 0.5;
  padding: 11px 0 11px;
  transition: all 0.3s ease;
}

.games {
  width: 364px;
}

.seasons {
  width: 277px;
}

.active {
  opacity: 1;
  background: #3a3a3a;
  padding: 18px 0 18px;
}

.games-container,
.seasons-container {
  background: white;
  overflow: hidden;
}

@media (max-width: 768px) {

  .tab-button {
    width: 50%;
    font-size: 20px;
    padding: 10px 0;
  }
}
</style>
