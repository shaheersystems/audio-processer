<script setup>
defineProps({
  file: { type: Object, required: true }
})

defineEmits(['remove'])

function formatSize(bytes) {
  if (bytes >= 1024 * 1024) return `${Math.round(bytes / (1024 * 1024))}mb`
  if (bytes >= 1024) return `${Math.round(bytes / 1024)}kb`
  return `${bytes}b`
}
</script>

<template>
  <div class="border border-[#e9e9e9] rounded-[4px] p-3 flex items-center justify-between w-full">
    <div class="flex items-center gap-2">
      <!-- File type icon -->
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="shrink-0">
        <path d="M5 3a1 1 0 0 1 1-1h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3z" fill="#f1f5f9" stroke="#e2e8f0" stroke-width="0.75"/>
        <path d="M14 2v5h5" stroke="#e2e8f0" stroke-width="0.75" fill="none"/>
        <rect x="5" y="15.5" width="14" height="5" fill="#64748b"/>
        <text x="12" y="19.5" font-family="Inter, sans-serif" font-size="4" font-weight="700" fill="white" text-anchor="middle">MP3</text>
      </svg>

      <div class="flex flex-col gap-1">
        <span class="text-base font-medium text-mid leading-none">{{ file.name }}</span>
        <span class="text-[13px] font-medium text-[#a3a6ae] leading-4">{{ formatSize(file.size) }}</span>
      </div>
    </div>

    <!-- Delete button -->
    <button
      type="button"
      aria-label="Remove file"
      class="size-8 flex items-center justify-center text-[#a3a6ae] hover:text-error transition-colors cursor-pointer"
      @click="$emit('remove')"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
        <line x1="10" y1="11" x2="10" y2="17"/>
        <line x1="14" y1="11" x2="14" y2="17"/>
      </svg>
    </button>
  </div>
</template>
