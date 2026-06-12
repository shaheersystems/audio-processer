<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps({
  audioUrl: { type: String, required: true },
  fileName: { type: String, default: '' },
  isReady: { type: Boolean, default: false },
  isPlaying: { type: Boolean, default: false },
  currentTime: { type: Number, default: 0 },
  duration: { type: Number, default: 0 },
  volume: { type: Number, default: 0.8 },
  playbackRate: { type: Number, default: 1 },
  rates: { type: Array, default: () => [0.75, 1, 1.25, 1.5, 2] },
})

const emit = defineEmits(['ready', 'toggle-play', 'skip', 'set-volume', 'set-rate', 'seek'])

const waveformRef = ref(null)
onMounted(() => emit('ready', waveformRef.value))

function formatTime(secs) {
  if (!secs || isNaN(secs)) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}
</script>

<template>
  <div class="px-3 sm:px-6 py-3 shrink-0">
    <!-- File info row -->
    <div class="flex items-center justify-between mb-2">
      <span class="text-sm text-mid font-medium truncate mr-4">{{ fileName || 'Audio file' }}</span>
      <span class="text-sm text-faint tabular-nums shrink-0">
        {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
      </span>
    </div>

    <!-- Waveform -->
    <div ref="waveformRef" class="w-full min-h-16 rounded overflow-hidden cursor-pointer" />

    <!-- Time markers: hide quarter marks on mobile -->
    <div class="flex justify-between mt-1 mb-2 sm:mb-3">
      <span class="text-[10px] text-faint tabular-nums">0:00</span>
      <span v-if="duration > 60" class="hidden sm:block text-[10px] text-faint tabular-nums">
        {{ formatTime(duration * 0.25) }}
      </span>
      <span v-if="duration > 60" class="text-[10px] text-faint tabular-nums">
        {{ formatTime(duration * 0.5) }}
      </span>
      <span v-if="duration > 60" class="hidden sm:block text-[10px] text-faint tabular-nums">
        {{ formatTime(duration * 0.75) }}
      </span>
      <span class="text-[10px] text-faint tabular-nums">{{ formatTime(duration) }}</span>
    </div>

    <!-- Controls row -->
    <div class="flex items-center gap-2 sm:gap-4">
      <!-- Skip back -->
      <button
        type="button"
        class="size-8 border rounded border-[var(--border-subtle)] flex items-center justify-center text-mid hover:text-dark transition-colors cursor-pointer shrink-0"
        @click="emit('skip', -10)"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.0833 11.6667L7.25 7.00004L13.0833 2.33337V11.6667Z" stroke="#6B7280" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M6.58333 11.6667L0.75 7.00004L6.58333 2.33337V11.6667Z" stroke="#6B7280" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <!-- Play / Pause -->
      <button
        type="button"
        class="size-9 rounded-full bg-primary flex items-center justify-center text-white hover:bg-primary/90 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
        :disabled="!isReady"
        @click="emit('toggle-play')"
      >
        <svg v-if="!isPlaying" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5,3 19,12 5,21"/>
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" rx="1"/>
          <rect x="14" y="4" width="4" height="16" rx="1"/>
        </svg>
      </button>

      <!-- Skip forward -->
      <button
        type="button"
        class="size-8 border rounded border-[var(--border-subtle)] flex items-center justify-center text-mid hover:text-dark transition-colors cursor-pointer shrink-0"
        @click="emit('skip', 10)"
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0.916504 2.33337L6.74984 7.00004L0.916504 11.6667V2.33337Z" stroke="#6B7280" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M7.25 2.33337L13.0833 7.00004L7.25 11.6667V2.33337Z" stroke="#6B7280" stroke-width="1.16667" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>

      <!-- Time — hidden on mobile (shown in file info row instead) -->
      <span class="hidden sm:block text-sm text-faint tabular-nums">
        {{ formatTime(currentTime) }} / {{ formatTime(duration) }}
      </span>

      <div class="flex-1" />

      <!-- Volume — hidden on mobile -->
      <div class="hidden md:flex items-center gap-2">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="text-mid shrink-0">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path v-if="volume > 0.5" d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
        </svg>
        <input
          type="range" min="0" max="1" step="0.05"
          :value="volume"
          class="w-20 accent-primary cursor-pointer"
          @input="emit('set-volume', parseFloat($event.target.value))"
        />
      </div>

      <!-- Speed options -->
      <div class="flex items-center gap-0.5 sm:gap-1 border border-[var(--border-subtle)] py-1 px-1.5 sm:px-2 rounded bg-gray-100">
        <button
          v-for="rate in rates"
          :key="rate"
          type="button"
          class="text-[10px] sm:text-xs py-0.5 sm:py-1 px-1 sm:px-2 rounded transition-colors cursor-pointer"
          :class="playbackRate === rate
            ? 'border border-[var(--border-subtle)] bg-white text-dark font-medium'
            : 'text-faint hover:text-mid'"
          @click="emit('set-rate', rate)"
        >
          {{ rate }}×
        </button>
      </div>
    </div>
  </div>
</template>
