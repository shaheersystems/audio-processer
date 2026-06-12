import { createRouter, createWebHistory } from 'vue-router'
import UploadView from '../views/UploadView.vue'
import TranscriptView from '../views/TranscriptView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: UploadView, name: 'upload' },
    { path: '/transcript/:id', component: TranscriptView, name: 'transcript' },
  ],
})
