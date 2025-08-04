<!-- это была попытка в кастомный скроллбар, но они всегда слишком лагучие
так что я остановилась на нативном -->

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  scrollTop: { type: Number, required: true },
  scrollHeight: { type: Number, required: true },
  clientHeight: { type: Number, required: true }
})

const emit = defineEmits(['scrollTo'])

const thumbHeight = computed(() => {
  const ratio = props.clientHeight / props.scrollHeight
  return `${Math.max(ratio * 100, 10)}%`
})

const thumbPosition = computed(() => {
  const scrollable = props.scrollHeight - props.clientHeight
  return scrollable > 0
    ? `${(props.scrollTop / scrollable) * 100}%`
    : '0%'
})

const handleTrackClick = (e: MouseEvent) => {
  const track = e.currentTarget as HTMLElement
  const rect = track.getBoundingClientRect()
  const clickY = e.clientY - rect.top
  const clickRatio = clickY / rect.height
  const newPosition = clickRatio * (props.scrollHeight - props.clientHeight)
  emit('scrollTo', newPosition)
}

const handleThumbMouseDown = (e: MouseEvent) => {
  e.stopPropagation()
  const thumb = e.currentTarget as HTMLElement
  const track = thumb.parentElement as HTMLElement
  const startY = e.clientY
  const startPosition = props.scrollTop

  const handleMouseMove = (moveEvent: MouseEvent) => {
    const deltaY = moveEvent.clientY - startY
    const trackHeight = track.clientHeight
    const thumbHeightValue = thumb.clientHeight
    const scrollable = props.scrollHeight - props.clientHeight
    const deltaRatio = deltaY / (trackHeight - thumbHeightValue)
    const newPosition = startPosition + deltaRatio * scrollable
    emit('scrollTo', Math.max(0, Math.min(newPosition, scrollable)))
  }

  const handleMouseUp = () => {
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }

  document.addEventListener('mousemove', handleMouseMove)
  document.addEventListener('mouseup', handleMouseUp)
}
</script>

<template>
  <div
    class="scrollbar-track"
    @click="handleTrackClick"
    role="scrollbar"
    aria-valuenow="scrollTop"
    aria-valuemin="0"
    :aria-valuemax="scrollHeight - clientHeight"
  >
    <div
      class="scrollbar-thumb"
      :style="{
        height: thumbHeight,
        transform: `translateY(${thumbPosition})`
      }"
      @mousedown="handleThumbMouseDown"
    />
  </div>
</template>

<style scoped>
.scrollbar-track {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 11px;
  background: #939393;
  cursor: pointer;
}

.scrollbar-thumb {
  position: absolute;
  width: 100%;
  background: #1F1F1F;
  cursor: grab;
  transition: transform 0.1s ease;
  will-change: transform;
}

.scrollbar-thumb:active {
  cursor: grabbing;
}
</style>
