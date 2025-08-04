<script setup lang="ts">
import data from '@/assets/test.json'
import type { StatsData } from '@/entitites/types.ts'
import StatsTable from '@/components/StatsTable.vue'
const statsData = data as StatsData;

</script>

<template>
  <StatsTable :stats-data="statsData" />
</template>

<style scoped>
</style>
