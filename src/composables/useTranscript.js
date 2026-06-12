import { ref, computed } from 'vue'
import { getDummyTranscript, getInitialChatMessages } from '../data/transcript.js'

/**
 * Manages transcript data for a given session.
 * Swap the load function body to call your API: GET /api/transcripts/:id
 */
export function useTranscript(id) {
  const entries = ref([])
  const isLoading = ref(false)
  const error = ref(null)

  async function load() {
    isLoading.value = true
    try {
      // TODO: replace with: const res = await fetch(`/api/transcripts/${id}`)
      //       entries.value = await res.json()
      await new Promise(r => setTimeout(r, 0)) // microtask tick
      entries.value = getDummyTranscript()
    } catch (err) {
      error.value = err
    } finally {
      isLoading.value = false
    }
  }

  function getActiveEntry(currentTime) {
    return entries.value.find(
      e => currentTime >= e.startTime && currentTime <= e.endTime
    ) ?? null
  }

  return { entries, isLoading, error, load, getActiveEntry }
}

/**
 * Manages AI chat messages for a session.
 * Swap sendMessage body to POST to your AI endpoint.
 */
export function useAIChat() {
  const messages = ref(getInitialChatMessages())
  const isSending = ref(false)

  async function sendMessage(text) {
    if (!text.trim()) return

    messages.value.push({ id: Date.now(), role: 'user', text })
    isSending.value = true

    try {
      // TODO: replace with real API call
      // const res = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: text }) })
      // const data = await res.json()
      await new Promise(r => setTimeout(r, 800))
      messages.value.push({
        id: Date.now() + 1,
        role: 'assistant',
        text: getMockResponse(text),
      })
    } finally {
      isSending.value = false
    }
  }

  return { messages, isSending, sendMessage }
}

function getMockResponse(input) {
  const lower = input.toLowerCase()
  if (lower.includes('shear') || lower.includes('wind'))
    return 'Wind shear was reported at 0:25 by ATC (SPEAKER3) and acknowledged at 0:28. The crew armed windshear escape maneuver procedures before initiating a go-around at 0:34.'
  if (lower.includes('go around') || lower.includes('toga'))
    return 'Go-around was initiated at 0:34 (TOGA call). ATC acknowledged at 0:37 and issued climb instructions. The crew read back at 0:40.'
  if (lower.includes('speaker') || lower.includes('crew'))
    return 'SPEAKER1 is the flight crew, SPEAKER2 appears to be the co-pilot or flight engineer, and SPEAKER3 is ATC.'
  return 'I found relevant segments in the transcript. The key communications occur between 0:25 and 0:40 involving wind shear advisories and the go-around procedure.'
}
