<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import TranscriptEntry from './TranscriptEntry.vue'
import { SPEAKER_META } from '../data/transcript.js'

const props = defineProps({
  entries: { type: Array, default: () => [] },
  currentTime: { type: Number, default: 0 },
  isLoading: { type: Boolean, default: false },
})

const emit = defineEmits(['seek', 'update-entries'])

const searchQuery = ref('')
const isEditing = ref(false)

// Working copy of entries while editing, so Cancel can discard changes.
const drafts = ref([])

function startEditing() {
  drafts.value = props.entries.map(e => ({ ...e }))
  isEditing.value = true
}

function cancelEditing() {
  drafts.value = []
  isEditing.value = false
}

function saveEditing() {
  emit('update-entries', drafts.value.map(e => ({ ...e })))
  drafts.value = []
  isEditing.value = false
}

function updateEntryText({ id, text }) {
  const draft = drafts.value.find(e => e.id === id)
  if (draft) draft.text = text
}

// Set of active speaker filters; empty = show all
const activeSpeakers = ref(new Set())

// Unique speakers derived from entries, preserving order of first appearance
const speakers = computed(() => {
  const seen = []
  for (const e of props.entries) {
    if (!seen.includes(e.speaker)) seen.push(e.speaker)
  }
  return seen
})

function toggleSpeaker(speaker) {
  const next = new Set(activeSpeakers.value)
  next.has(speaker) ? next.delete(speaker) : next.add(speaker)
  activeSpeakers.value = next
}

const filteredEntries = computed(() => {
  // While editing, render the working drafts so edits are reflected live.
  let result = isEditing.value ? drafts.value : props.entries

  if (activeSpeakers.value.size > 0) {
    result = result.filter(e => activeSpeakers.value.has(e.speaker))
  }

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    result = result.filter(e =>
      e.text.toLowerCase().includes(q) ||
      e.speaker.toLowerCase().includes(q)
    )
  }

  return result
})

const activeEntryId = computed(() => {
  const e = props.entries.find(
    e => props.currentTime >= e.startTime && props.currentTime <= e.endTime
  )
  return e?.id ?? null
})

// Auto-scroll active entry into view
const listRef = ref(null)
watch(activeEntryId, async (id) => {
  if (!id) return
  await nextTick()
  const el = listRef.value?.querySelector(`[data-entry-id="${id}"]`)
  el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
})

// Color classes per speaker state (active vs idle)
function speakerClasses(speaker, active) {
  const color = SPEAKER_META[speaker]?.color ?? 'slate'
  if (active) {
    return {
      primary: 'bg-primary text-white border-primary',
      teal:    'bg-teal-600 text-white border-teal-600',
      slate:   'bg-slate-500 text-white border-slate-500',
    }[color]
  }
  return {
    primary: 'text-primary border-primary/40 hover:bg-primary/8',
    teal:    'text-teal-700 border-teal-300 hover:bg-teal-50',
    slate:   'text-slate-600 border-slate-300 hover:bg-slate-50',
  }[color]
}
</script>

<template>
  <div class="flex flex-col h-full min-h-0">
    <!-- Row 1: Search + actions -->
    <div class="flex items-center gap-3 px-4 py-3 border-b border-[var(--border-subtle)] shrink-0">
      <div class="relative flex-1 max-w-xs">
        <svg
          class="absolute left-3 top-1/2 -translate-y-1/2 text-faint"
          width="14" height="14" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8"/>
          <line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search transcript…"
          class="w-full pl-9 pr-3 h-8 text-sm bg-input border border-[var(--border-subtle)] rounded-[4px] text-dark placeholder:text-faint focus:outline-none focus:border-primary/40 transition-colors"
        />
      </div>

      <div class="flex items-center gap-2 ml-auto">
        <!-- View mode -->
        <template v-if="!isEditing">
          <button
            type="button"
            class="h-[34px] px-3 text-sm text-mid border border-[var(--border-subtle)] rounded-[4px] hover:bg-[var(--border-subtle)]/30 transition-colors cursor-pointer flex items-center gap-1.5"
            @click="startEditing"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
            </svg>
            <span class="hidden sm:inline">Edit Transcript</span>
          </button>
          <button type="button" class="h-[34px] px-3 text-sm text-white bg-primary border border-primary rounded-[4px] hover:bg-primary/90 transition-colors cursor-pointer flex items-center gap-1.5">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            <span class="hidden sm:inline">Download</span>
          </button>
        </template>

        <!-- Edit mode -->
        <template v-else>
          <button
            type="button"
            class="h-[34px] px-3 text-sm text-mid border border-[var(--border-subtle)] rounded-[4px] hover:bg-[var(--border-subtle)]/30 transition-colors cursor-pointer flex items-center gap-1.5"
            @click="cancelEditing"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            <span class="hidden sm:inline">Cancel</span>
          </button>
          <button
            type="button"
            class="h-[34px] px-3 text-sm text-white bg-primary border border-primary rounded-[4px] hover:bg-primary/90 transition-colors cursor-pointer flex items-center gap-1.5"
            @click="saveEditing"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <span class="hidden sm:inline">Save</span>
          </button>
        </template>
      </div>
    </div>

    <!-- Row 2: Speaker filters -->
    <div class="flex items-center gap-2 px-4 py-2 border-b border-[var(--border-subtle)] shrink-0 overflow-x-auto">
      <div class="flex items-center gap-2 flex-nowrap min-w-0">
        <button
          v-for="speaker in speakers"
          :key="speaker"
          type="button"
          class="h-[26px] px-2.5 text-[11px] font-semibold tracking-wide uppercase border rounded-sm transition-colors cursor-pointer shrink-0"
          :class="speakerClasses(speaker, activeSpeakers.has(speaker))"
          @click="toggleSpeaker(speaker)"
        >
          {{ speaker }}
        </button>
      </div>

      <div class="ml-auto flex items-center shrink-0 pl-2">
        <button
          type="button"
          class="text-[12px] text-primary transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.5 10.8333H11.375" stroke="#A61313" stroke-width="1.08333" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M8.87028 1.9619C9.08591 1.74626 9.37837 1.62512 9.68332 1.62512C9.98827 1.62512 10.2807 1.74626 10.4964 1.9619C10.712 2.17753 10.8331 2.46999 10.8331 2.77494C10.8331 3.07989 10.712 3.37235 10.4964 3.58798L3.99095 10.0939C3.86208 10.2228 3.70279 10.3171 3.52782 10.368L1.97216 10.8219C1.92555 10.8355 1.87614 10.8363 1.82911 10.8243C1.78207 10.8122 1.73914 10.7878 1.70481 10.7534C1.67048 10.7191 1.64601 10.6762 1.63396 10.6292C1.62191 10.5821 1.62273 10.5327 1.63632 10.4861L2.09024 8.93044C2.14127 8.75566 2.23554 8.59657 2.36432 8.46785L8.87028 1.9619Z" stroke="#A61313" stroke-width="1.08333" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <span class="hidden sm:inline">Edit Speakers</span>
        </button>
      </div>
    </div>

    <!-- Entries list -->
    <div ref="listRef" class="flex-1 overflow-y-auto">
      <div v-if="isLoading" class="flex items-center justify-center h-32 text-sm text-muted">
        Loading transcript…
      </div>

      <div v-else-if="filteredEntries.length === 0" class="flex items-center justify-center h-32 text-sm text-muted">
        No entries found.
      </div>

      <template v-else>
        <TranscriptEntry
          v-for="entry in filteredEntries"
          :key="entry.id"
          :data-entry-id="entry.id"
          :entry="entry"
          :is-active="entry.id === activeEntryId"
          :is-editing="isEditing"
          @seek="emit('seek', $event)"
          @update="updateEntryText"
        />
      </template>
    </div>
  </div>
</template>
