<script setup>
const props = defineProps({
  modelValue: { type: Number, default: 1 },
  label: { type: String, required: true },
  required: { type: Boolean, default: false },
  min: { type: Number, default: 1 },
  max: { type: Number, default: 99 }
})

const emit = defineEmits(['update:modelValue'])

function decrement() {
  if (props.modelValue > props.min) emit('update:modelValue', props.modelValue - 1)
}

function increment() {
  if (props.modelValue < props.max) emit('update:modelValue', props.modelValue + 1)
}
</script>

<template>
  <div class="flex flex-col gap-3">
    <div class="flex items-center gap-1 text-base leading-none">
      <span class="text-mid font-normal">{{ label }}</span>
      <span v-if="required" class="text-error">*</span>
    </div>
    <div class="flex items-center gap-4 h-10 bg-input border-2 border-dashed border-[var(--border-subtle)] rounded-[6px] px-[18px]">
      <span class="flex-1 text-sm text-faint">{{ modelValue }}</span>
      <button
        type="button"
        aria-label="Decrease"
        class="size-[22px] flex items-center justify-center text-mid hover:text-dark transition-colors cursor-pointer"
        @click="decrement"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
      <div class="w-px h-5 bg-[rgba(18,112,160,0.2)]" />
      <button
        type="button"
        aria-label="Increase"
        class="size-[22px] flex items-center justify-center text-mid hover:text-dark transition-colors cursor-pointer"
        @click="increment"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </div>
  </div>
</template>
