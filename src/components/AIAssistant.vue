<script setup>
import { ref, nextTick, watch } from 'vue'

const props = defineProps({
  messages: { type: Array, default: () => [] },
  isSending: { type: Boolean, default: false },
})

const emit = defineEmits(['send'])

const inputText = ref('')
const messagesRef = ref(null)

function handleSend() {
  const text = inputText.value.trim()
  if (!text || props.isSending) return
  emit('send', text)
  inputText.value = ''
}

function handleKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault()
    handleSend()
  }
}

watch(
  () => props.messages.length,
  async () => {
    await nextTick()
    if (messagesRef.value) {
      messagesRef.value.scrollTop = messagesRef.value.scrollHeight
    }
  }
)
</script>

<template>
  <div class="flex flex-col h-full min-h-0">
    <!-- Header -->
    <div class="px-4 py-3 border-b border-[var(--border-subtle)] shrink-0">
      <span class="text-[11px] font-semibold tracking-widest text-faint uppercase">
        AI Assistant
      </span>
    </div>

    <!-- Messages -->
    <div ref="messagesRef" class="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="text-sm leading-relaxed"
        :class="msg.role === 'assistant' ? 'self-start' : 'self-end'"
      >
        <div
          class="px-3 py-2.5 rounded-[6px] max-w-[80%] sm:max-w-[220px]"
          :class="msg.role === 'assistant'
            ? 'bg-primary/8 text-dark'
            : 'bg-primary text-white'"
        >
          {{ msg.text }}
        </div>
      </div>

      <!-- Typing indicator -->
      <div v-if="isSending" class="self-start px-3 py-2.5 bg-primary/8 rounded-[6px]">
        <div class="flex gap-1 items-center h-4">
          <span class="size-1.5 rounded-full bg-faint animate-bounce" style="animation-delay:0ms" />
          <span class="size-1.5 rounded-full bg-faint animate-bounce" style="animation-delay:150ms" />
          <span class="size-1.5 rounded-full bg-faint animate-bounce" style="animation-delay:300ms" />
        </div>
      </div>
    </div>

    <!-- Input -->
    <div class="shrink-0 px-3 py-3 border-t border-[var(--border-subtle)]">
      <div class="flex items-center gap-2 bg-input border border-[var(--border-subtle)] rounded-[6px] px-3 h-10">
        <input
          v-model="inputText"
          type="text"
          placeholder="Ask anything…"
          class="flex-1 text-sm bg-transparent text-dark placeholder:text-faint focus:outline-none"
          :disabled="isSending"
          @keydown="handleKeydown"
        />
        <button
          type="button"
          class="size-7 rounded-[4px] bg-primary flex items-center justify-center text-white shrink-0 cursor-pointer hover:bg-primary/90 transition-colors disabled:opacity-50"
          :disabled="!inputText.trim() || isSending"
          @click="handleSend"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
