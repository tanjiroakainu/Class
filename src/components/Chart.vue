<template>
  <div class="chart-container">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-gray-700">{{ title }}</h3>
      <p v-if="subtitle" class="text-sm text-gray-500">{{ subtitle }}</p>
    </div>
    <div class="chart-wrapper" :style="{ height: height + 'px' }">
      <div class="chart-bars flex items-end justify-between gap-2 h-full">
        <div
          v-for="(item, index) in data"
          :key="index"
          class="chart-bar-wrapper flex flex-col items-center flex-1"
        >
          <div class="chart-bar-container relative w-full h-full flex items-end">
            <div
              class="chart-bar rounded-t transition-all duration-500 w-full"
              :class="item.trend === 'up' ? 'bg-green-500' : item.trend === 'down' ? 'bg-red-500' : 'bg-primary-700'"
              :style="{ height: calculateHeight(item.value) + '%' }"
            >
              <div class="chart-value absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap">
                {{ item.value }}
              </div>
            </div>
          </div>
          <div class="chart-label mt-2 text-xs text-gray-600 text-center break-words">
            {{ item.label }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface ChartDataItem {
  label: string
  value: number
  trend?: 'up' | 'down' | 'neutral'
}

interface Props {
  title: string
  subtitle?: string
  data: ChartDataItem[]
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  height: 200
})

const maxValue = computed(() => {
  return Math.max(...props.data.map(item => item.value), 1)
})

const calculateHeight = (value: number) => {
  if (maxValue.value === 0) return 0
  return (value / maxValue.value) * 100
}
</script>

<style scoped>
.chart-container {
  @apply bg-white rounded-lg p-6 shadow-md;
}

.chart-wrapper {
  @apply relative;
}

.chart-bars {
  @apply pb-8;
}

.chart-bar {
  @apply relative min-h-[4px];
}

.chart-bar:hover {
  @apply opacity-80;
}
</style>
