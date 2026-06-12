import { ref, onUnmounted } from 'vue'
import WaveSurfer from 'wavesurfer.js'

export function useAudioPlayer() {
  /** @type {import('vue').Ref<WaveSurfer|null>} */
  const ws = ref(null)

  const isReady = ref(false)
  const isPlaying = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.8)
  const playbackRate = ref(1)

  const RATES = [0.75, 1, 1.25, 1.5, 2]

  /**
   * Initialise WaveSurfer and load the audio URL.
   * @param {HTMLElement} container
   * @param {string} url
   */
  function init(container, url) {
    ws.value = WaveSurfer.create({
      container,
      waveColor: '#d1d5db',
      progressColor: '#a61313',
      cursorColor: '#a61313',
      cursorWidth: 2,
      barWidth: 2,
      barGap: 1,
      barRadius: 2,
      height: 64,
      normalize: true,
      interact: true,
    })

    ws.value.on('ready', () => {
      isReady.value = true
      duration.value = ws.value.getDuration()
      ws.value.setVolume(volume.value)
    })

    ws.value.on('audioprocess', () => { currentTime.value = ws.value.getCurrentTime() })
    ws.value.on('timeupdate', () => { currentTime.value = ws.value.getCurrentTime() })
    ws.value.on('seek', () => { currentTime.value = ws.value.getCurrentTime() })
    ws.value.on('play', () => { isPlaying.value = true })
    ws.value.on('pause', () => { isPlaying.value = false })
    ws.value.on('finish', () => { isPlaying.value = false })

    ws.value.load(url)
  }

  function togglePlay() { ws.value?.playPause() }

  /** @param {number} seconds */
  function seekTo(seconds) {
    if (!ws.value || !isReady.value) return
    const pct = Math.max(0, Math.min(1, seconds / duration.value))
    ws.value.seekTo(pct)
    currentTime.value = seconds
  }

  function skipBy(delta) { seekTo(Math.max(0, currentTime.value + delta)) }

  function setVolume(v) {
    volume.value = v
    ws.value?.setVolume(v)
  }

  function setRate(rate) {
    playbackRate.value = rate
    ws.value?.setPlaybackRate(rate)
  }

  onUnmounted(() => {
    ws.value?.destroy()
    ws.value = null
  })

  return {
    isReady,
    isPlaying,
    currentTime,
    duration,
    volume,
    playbackRate,
    RATES,
    init,
    togglePlay,
    seekTo,
    skipBy,
    setVolume,
    setRate,
  }
}
