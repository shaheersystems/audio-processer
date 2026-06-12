<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Splitpanes, Pane } from 'splitpanes'
import 'splitpanes/dist/splitpanes.css'

import AudioPlayer from '../components/AudioPlayer.vue'
import TranscriptPanel from '../components/TranscriptPanel.vue'
import AIAssistant from '../components/AIAssistant.vue'
import AppHeader from '../components/AppHeader.vue'
import { useAudioPlayer } from '../composables/useAudioPlayer.js'
import { useTranscript, useAIChat } from '../composables/useTranscript.js'

// Local test audio — swap for an API-supplied URL when integrating backend
import audioSrc from '../assets/example.mp3'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const audioUrl = audioSrc

const audio = useAudioPlayer()
const {
  isReady: audioReady,
  isPlaying: audioPlaying,
  currentTime: audioCurrentTime,
  duration: audioDuration,
  volume: audioVolume,
  playbackRate: audioRate,
  RATES: audioRates,
  togglePlay,
  skipBy,
  setVolume,
  setRate,
  seekTo,
} = audio

const { entries, isLoading, load } = useTranscript(id)
const { messages, isSending, sendMessage } = useAIChat()

// Mobile tab: 'transcript' | 'chat'
const mobileTab = ref('transcript')

onMounted(async () => {
  await load()
})

function onPlayerReady(waveformEl) {
  audio.init(waveformEl, audioUrl)
}

// Persist edited transcript segments back into state.
// TODO: also PUT to your API here, e.g. PUT /api/transcripts/:id
function onUpdateEntries(updated) {
  entries.value = updated
}
</script>

<template>
  <div class="flex flex-col h-screen bg-page overflow-hidden">
    <!-- Header -->
    <AppHeader>
      <template #right>
        <div class="w-full flex justify-end">
          <button
            type="button"
            class="h-[34px] px-3 sm:px-4 text-sm text-primary border border-primary rounded-[4px] hover:bg-primary/5 transition-colors cursor-pointer flex items-center gap-2"
            @click="router.push('/')"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>
              <polyline points="16 8 12 4 8 8"/>
              <line x1="12" y1="4" x2="12" y2="16"/>
            </svg>
            <span class="hidden sm:inline">Upload New Audio</span>
          </button>
        </div>
      </template>
    </AppHeader>

    <!-- Content area -->
    <div class="flex-1 min-h-0 flex flex-col gap-2 p-2 overflow-hidden">

      <!-- Audio Player card -->
      <div class="shrink-0 bg-surface rounded-lg border border-[var(--border-subtle)] overflow-hidden">
        <AudioPlayer
          :audio-url="audioUrl"
          file-name="SV612-ruh2jed.mp3"
          :is-ready="audioReady"
          :is-playing="audioPlaying"
          :current-time="audioCurrentTime"
          :duration="audioDuration"
          :volume="audioVolume"
          :playback-rate="audioRate"
          :rates="audioRates"
          @ready="onPlayerReady"
          @toggle-play="togglePlay()"
          @skip="skipBy($event)"
          @set-volume="setVolume($event)"
          @set-rate="setRate($event)"
        />
      </div>

      <!-- Mobile tab bar -->
      <div class="flex md:hidden shrink-0 bg-surface rounded-lg border border-[var(--border-subtle)] overflow-hidden">
        <button
          type="button"
          class="flex-1 h-9 text-sm font-medium transition-colors cursor-pointer"
          :class="mobileTab === 'transcript'
            ? 'text-primary border-b-2 border-primary bg-primary/5'
            : 'text-faint hover:text-mid'"
          @click="mobileTab = 'transcript'"
        >
          Transcript
        </button>
        <button
          type="button"
          class="flex-1 h-9 text-sm font-medium transition-colors cursor-pointer"
          :class="mobileTab === 'chat'
            ? 'text-primary border-b-2 border-primary bg-primary/5'
            : 'text-faint hover:text-mid'"
          @click="mobileTab = 'chat'"
        >
          AI Assistant
        </button>
      </div>

      <!-- Mobile: single panel -->
      <div class="flex-1 min-h-0 md:hidden bg-surface rounded-lg border border-[var(--border-subtle)] overflow-hidden flex flex-col">
        <TranscriptPanel
          v-if="mobileTab === 'transcript'"
          :entries="entries"
          :current-time="audioCurrentTime"
          :is-loading="isLoading"
          @seek="seekTo($event)"
          @update-entries="onUpdateEntries"
        />
        <AIAssistant
          v-else
          :messages="messages"
          :is-sending="isSending"
          @send="sendMessage"
        />
      </div>

      <!-- Desktop: resizable splitpanes -->
      <div class="flex-1 min-h-0 hidden md:block">
        <Splitpanes class="h-full" :dbl-click-splitter="false">

          <!-- Left pane: AI Assistant -->
          <Pane :size="22" :min-size="14">
            <div class="h-full pl-0 pr-1">
              <div class="h-full bg-surface rounded-lg border border-[var(--border-subtle)] overflow-hidden flex flex-col">
                <AIAssistant
                  :messages="messages"
                  :is-sending="isSending"
                  @send="sendMessage"
                />
              </div>
            </div>
          </Pane>

          <!-- Right pane: Transcript -->
          <Pane :size="78" :min-size="30">
            <div class="h-full pl-1 pr-0">
              <div class="h-full bg-surface rounded-lg border border-[var(--border-subtle)] overflow-hidden flex flex-col">
                <TranscriptPanel
                  :entries="entries"
                  :current-time="audioCurrentTime"
                  :is-loading="isLoading"
                  @seek="seekTo($event)"
                  @update-entries="onUpdateEntries"
                />
              </div>
            </div>
          </Pane>

        </Splitpanes>
      </div>

    </div>
  </div>
</template>
