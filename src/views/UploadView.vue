<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AppHeader from '../components/AppHeader.vue'
import NumericInput from '../components/NumericInput.vue'
import DropZone from '../components/DropZone.vue'
import SelectedFile from '../components/SelectedFile.vue'

const router = useRouter()
const speakers = ref(3)
const selectedFile = ref(null)

// TODO: replace with real API call — POST /api/transcripts { file, speakers }
// and navigate to /transcript/:returnedId
function generateTranscription() {
  router.push('/transcript/demo-1')
}
</script>

<template>
  <div class="flex flex-col min-h-screen bg-page">
    <AppHeader />

    <main class="flex-1 flex items-center justify-center px-4 sm:px-8">
      <div class="w-full max-w-[576px]">
        <div class="flex flex-col items-center pb-12">
          <h1 class="text-2xl font-medium text-dark text-center leading-9">
            Welcome to Assistant
          </h1>
          <p class="mt-3 text-sm text-muted text-center tracking-[-0.015em]">
            Upload any audio recording
          </p>
        </div>

        <div class="bg-surface rounded p-4 space-y-4 flex flex-col gap-4">
          <NumericInput
            v-model="speakers"
            label="Number of Speakers"
            :required="true"
          />

          <!-- No file selected: show drop zone -->
          <DropZone
            v-if="!selectedFile"
            @file-selected="selectedFile = $event"
          />

          <!-- File selected: show file row + generate button -->
          <template v-else>
            <SelectedFile
              :file="selectedFile"
              @remove="selectedFile = null"
            />

            <button
              type="button"
              class="bg-primary h-10 rounded-[4px] flex items-center gap-[6px] px-3 py-[6px] self-center hover:bg-primary/90 transition-colors cursor-pointer"
              @click="generateTranscription"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.91669 10.6345V17.9617H1.91669V10.6345H2.91669Z" fill="white"/>
                <path d="M19.4034 11.5503V17.9614H18.4034V11.5503H19.4034Z" fill="white"/>
                <path d="M7.03827 8.34448V20.2517H6.03827V8.34448H7.03827Z" fill="white"/>
                <path d="M15.2819 9.26074V20.252H14.2819V9.26074H15.2819Z" fill="white"/>
                <path d="M11.1601 6.05493V22.5413H10.1601V6.05493H11.1601Z" fill="white"/>
                <path d="M19.2087 0.5L19.2136 0.722656C19.3241 2.92988 21.0707 4.67589 23.278 4.78613L23.4997 4.79199V5.79199C21.1884 5.79216 19.3275 7.5804 19.2136 9.86133L19.2087 10.083H18.2087C18.2085 7.69726 16.3025 5.79199 13.9167 5.79199V4.79199L14.1393 4.78613C16.4201 4.67188 18.2087 2.8112 18.2087 0.5H19.2087ZM18.7077 2.75781C18.1858 3.8719 17.2886 4.76907 16.1745 5.29102C17.2885 5.81276 18.1856 6.71046 18.7077 7.82422C19.2296 6.71058 20.1273 5.81291 21.2409 5.29102C20.1271 4.76892 19.2294 3.87178 18.7077 2.75781Z" fill="white"/>
                </svg>
              <span class="text-sm font-medium text-white leading-5">Generate Transcription</span>
            </button>
          </template>
        </div>
      </div>
    </main>
  </div>
</template>
