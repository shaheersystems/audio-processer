<script setup>
import { computed } from 'vue'
import { SPEAKER_META } from '../data/transcript.js'

const props = defineProps({
  entry: { type: Object, required: true },
  isActive: { type: Boolean, default: false },
  isEditing: { type: Boolean, default: false },
})

const emit = defineEmits(['seek', 'update'])

function onTextInput(e) {
  emit('update', { id: props.entry.id, text: e.target.value })
}

const speakerColor = computed(() => SPEAKER_META[props.entry.speaker]?.color ?? 'slate')

// Split text into segments: normal or highlighted
const textSegments = computed(() => {
  if (!props.entry.highlights?.length) {
    return [{ text: props.entry.text, highlight: false }]
  }
  const pattern = new RegExp(`(${props.entry.highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi')
  return props.entry.text.split(pattern).map(part => ({
    text: part,
    highlight: props.entry.highlights.some(h => h.toLowerCase() === part.toLowerCase()),
  }))
})

function formatTime(secs) {
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}
</script>

<template>
  <div
    class="px-4 py-3 transition-colors"
    :class="[
      isEditing ? 'cursor-default' : 'cursor-pointer',
      isActive
        ? 'bg-primary/5 border-l-2 border-primary'
        : 'border-l-2 border-transparent hover:bg-[var(--border-subtle)]/20',
    ]"
    @click="!isEditing && emit('seek', entry.startTime)"
  >
    <!-- Speaker + timestamp -->
    <div class="flex items-center gap-3 mb-2">
      <span
        class="text-[11px] font-semibold tracking-wide px-2 py-0.5 rounded-sm uppercase"
        :class="{
          'bg-primary/10 text-primary': speakerColor === 'primary',
          'bg-teal-50 text-teal-700': speakerColor === 'teal',
          'bg-slate-100 text-slate-600': speakerColor === 'slate',
        }"
      >
        {{ entry.speaker }}
      </span>
      <button
        type="button"
        class="text-[13px] text-faint hover:text-primary transition-colors tabular-nums cursor-pointer"
        @click.stop="emit('seek', entry.startTime)"
      >
        {{ formatTime(entry.startTime) }} → {{ formatTime(entry.endTime) }}
      </button>
    </div>

    <!-- Transcript text -->
    <textarea
      v-if="isEditing"
      :value="entry.text"
      rows="2"
      class="w-full text-[15px] text-dark leading-relaxed bg-input border border-[var(--border-subtle)] rounded-[4px] px-3 py-2 resize-y focus:outline-none focus:border-primary/40 transition-colors"
      @input="onTextInput"
      @click.stop
    />
    <p v-else class="text-[15px] text-dark leading-relaxed">
      <template v-for="(seg, i) in textSegments" :key="i">
        <span
          v-if="seg.highlight"
          class="text-primary underline underline-offset-2 decoration-primary"
        >{{ seg.text }}</span>
        <span v-else>{{ seg.text }}</span>
      </template>
    </p>
  </div>
</template>
