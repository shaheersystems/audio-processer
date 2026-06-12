<script setup>
import { ref } from 'vue'

const emit = defineEmits(['file-selected'])

const fileInput = ref(null)
const isDragOver = ref(false)

const ACCEPTED_FORMATS = '.mp3,.wav,.m4a,.flac,.ogg,.mp4,.aac'

function openFilePicker() {
  fileInput.value?.click()
}

function handleFileChange(event) {
  const file = event.target.files?.[0]
  if (file) emit('file-selected', file)
}

function handleDrop(event) {
  isDragOver.value = false
  const file = event.dataTransfer.files?.[0]
  if (file) emit('file-selected', file)
}
</script>

<template>
  <div
    class="flex flex-col items-center gap-4 bg-input border-2 border-dashed rounded-[6px] p-8 sm:p-[50px] transition-colors"
    :class="isDragOver
      ? 'border-primary bg-primary/5'
      : 'border-[var(--border-subtle)]'"
    @dragover.prevent="isDragOver = true"
    @dragleave.prevent="isDragOver = false"
    @drop.prevent="handleDrop"
  >
    <div class="size-14 rounded-full bg-primary flex items-center justify-center shrink-0">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="size-6"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        <polyline points="16 8 12 4 8 8" />
        <line x1="12" y1="4" x2="12" y2="16" />
      </svg>
    </div>

    <div class="flex flex-col items-center gap-1">
      <p class="text-sm font-medium text-dark text-center tracking-[-0.015em]">
        Upload audio file to start
      </p>
      <p class="text-sm text-muted text-center tracking-[-0.015em]">
        Drag and drop, or
        <button
          type="button"
          class="text-primary font-medium underline cursor-pointer"
          @click="openFilePicker"
        >
          browse files
        </button>
      </p>
    </div>

    <p class="text-xs text-muted text-center">
      Supported formats: MP3, WAV, M4A, FLAC, OGG, MP4, AAC
    </p>

    <input
      ref="fileInput"
      type="file"
      :accept="ACCEPTED_FORMATS"
      class="hidden"
      @change="handleFileChange"
    />
  </div>
</template>
