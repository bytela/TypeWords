<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, shallowRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { getPhoneticsMessages } from '@/core/config/phonetics-messages'
import { getLocalPhoneticsVideoFile, phonemeGroups, phoneticsMediaOrigin, type Phoneme } from '@/core/config/phonetics'
import { shuffle } from '@/core/utils'

const { locale } = useI18n()
const { baseURL } = useRuntimeConfig().app
const copy = computed(() => getPhoneticsMessages(locale.value))
const showChinese = computed(() => ['zh', 'tw'].includes(locale.value))
const filters = ['all', 'vowels', 'consonants'] as const
const videoNumbers = [1, 2] as const
type VideoNumber = (typeof videoNumbers)[number]
const allPhonemes = phonemeGroups.flatMap(group => group.items)
const bySymbol = new Map(allPhonemes.map(phoneme => [phoneme.symbol, phoneme]))
const counts = {
  all: allPhonemes.length,
  vowels: phonemeGroups.filter(group => group.type === 'vowels').flatMap(group => group.items).length,
  consonants: phonemeGroups.filter(group => group.type === 'consonants').flatMap(group => group.items).length,
}

const filter = ref<(typeof filters)[number]>('all')
const spacious = ref(false)
const randomOrder = shallowRef<Phoneme[] | null>(null)
const selected = shallowRef<Phoneme | null>(null)
const detailDialog = ref<HTMLDialogElement>()
const detailVideo = ref<HTMLVideoElement>()
const selectedVideo = ref<VideoNumber>(1)
const videoError = ref(false)
const audioError = ref(false)
const playing = ref<string>()
let audio: HTMLAudioElement | undefined

const visibleGroups = computed(() => {
  if (randomOrder.value) {
    return [{ id: 'random-phonemes', title: copy.value.shuffle, description: '', items: randomOrder.value }]
  }

  return phonemeGroups
    .filter(group => filter.value === 'all' || group.type === filter.value)
    .map(group => {
      const [title, description] = copy.value.groups[group.id]
      return { id: group.id, title, description, items: group.items }
    })
})
const contrast = computed(() => selected.value && bySymbol.get(selected.value.contrast))
const videoUrl = computed(() => {
  const phoneme = selected.value
  if (!phoneme) return
  if (selectedVideo.value === 2) return `${baseURL.replace(/\/$/, '')}/videos/${getLocalPhoneticsVideoFile(phoneme)}`
  return `${phoneticsMediaOrigin}/video/phonetics/${phoneme.media}.mp4`
})

useSeoMeta({
  title: () => `${copy.value.title} - TypeWords`,
  description: () => copy.value.introduction,
})

function toggleRandom() {
  randomOrder.value = randomOrder.value ? null : shuffle(allPhonemes)
}

function stopAudio() {
  audio?.pause()
  audio = undefined
  playing.value = undefined
  audioError.value = false
}

async function playPhoneme({ symbol, media }: Phoneme) {
  stopAudio()
  detailVideo.value?.pause()
  const current = new Audio(`${phoneticsMediaOrigin}/sound/phonetics/${media}.mp3`)
  audio = current
  playing.value = symbol
  current.addEventListener(
    'ended',
    () => {
      if (audio === current) stopAudio()
    },
    { once: true }
  )

  try {
    await current.play()
  } catch {
    if (audio === current) {
      stopAudio()
      audioError.value = true
    }
  }
}

async function openDetails(phoneme: Phoneme) {
  stopAudio()
  selected.value = phoneme
  selectedVideo.value = 1
  videoError.value = false
  await nextTick()
  detailDialog.value?.showModal()
}

function selectVideo(videoNumber: VideoNumber) {
  if (selectedVideo.value === videoNumber) return
  detailVideo.value?.pause()
  selectedVideo.value = videoNumber
  videoError.value = false
}

function clearDetails() {
  detailVideo.value?.pause()
  selected.value = null
  stopAudio()
}

onBeforeUnmount(stopAudio)
</script>

<template>
  <main class="phonetics-page" aria-labelledby="phonetics-title">
    <header class="page-heading">
      <h1 id="phonetics-title">{{ copy.title }}</h1>
      <p>{{ copy.introduction }}</p>
    </header>

    <div class="phonetics-toolbar">
      <div v-if="!randomOrder" class="button-group" role="group" :aria-label="copy.filter">
        <button
          v-for="type in filters"
          :key="type"
          type="button"
          :aria-pressed="filter === type"
          @click="filter = type"
        >
          {{ copy[type] }} <span class="count">{{ counts[type] }}</span>
        </button>
      </div>
      <div class="display-controls">
        <div class="button-group" role="group" :aria-label="copy.display">
          <button type="button" :aria-pressed="!spacious" @click="spacious = false">{{ copy.compact }}</button>
          <button type="button" :aria-pressed="spacious" @click="spacious = true">{{ copy.spacious }}</button>
        </div>
        <button class="action-button" type="button" :aria-pressed="!!randomOrder" @click="toggleRandom">
          <IconFluentArrowShuffle16Regular aria-hidden="true" />
          {{ randomOrder ? copy.exitShuffle : copy.shuffle }}
        </button>
      </div>
    </div>

    <p v-if="randomOrder" class="mode-note" role="status">{{ copy.shuffled }}</p>
    <nav v-else class="group-links" :aria-label="copy.categories">
      <a v-for="group in visibleGroups" :key="group.id" :href="`#${group.id}`">{{ group.title }}</a>
    </nav>
    <p v-if="audioError && !selected" class="media-error" role="status">{{ copy.audioError }}</p>

    <section
      v-for="group in visibleGroups"
      :id="group.id"
      :key="group.id"
      class="phoneme-group"
      :aria-labelledby="`${group.id}-title`"
    >
      <h2 :id="`${group.id}-title`">
        {{ group.title }} <span class="count">{{ group.items.length }}</span>
      </h2>
      <p v-if="spacious && group.description" class="group-description">{{ group.description }}</p>
      <ul class="phoneme-grid" :class="{ spacious }">
        <li
          v-for="phoneme in group.items"
          :key="phoneme.symbol"
          class="phoneme-card"
          :class="{ playing: playing === phoneme.symbol }"
        >
          <button
            type="button"
            class="phoneme-play"
            :aria-label="copy.play(phoneme.symbol)"
            @click="playPhoneme(phoneme)"
          >
            <span class="ipa">/{{ phoneme.symbol }}/</span>
            <span v-if="spacious" class="card-example" lang="en">{{ phoneme.examples[0][0] }}</span>
            <IconBxVolumeFull class="speaker-icon" aria-hidden="true" />
          </button>
          <button
            type="button"
            class="phoneme-details"
            :aria-label="copy.openDetails(phoneme.symbol)"
            aria-haspopup="dialog"
            @click="openDetails(phoneme)"
          >
            {{ copy.details }}
          </button>
        </li>
      </ul>
    </section>

    <dialog
      ref="detailDialog"
      class="phoneme-dialog"
      aria-labelledby="phoneme-dialog-title"
      @click.self="detailDialog?.close()"
      @close="clearDetails"
    >
      <div v-if="selected" class="detail-panel">
        <header class="detail-heading">
          <div class="detail-title">
            <h2 id="phoneme-dialog-title" class="ipa">/{{ selected.symbol }}/</h2>
            <button class="action-button" type="button" @click="playPhoneme(selected)">
              <IconBxVolumeFull aria-hidden="true" />
              {{ copy.play(selected.symbol) }}
            </button>
          </div>
          <button class="close-button" type="button" :aria-label="copy.close" autofocus @click="detailDialog?.close()">
            <IconFluentDismiss20Regular aria-hidden="true" />
          </button>
        </header>
        <p v-if="audioError" class="media-error" role="status">{{ copy.audioError }}</p>

        <div class="detail-content">
          <section>
            <div class="video-heading">
              <h3>{{ copy.video }}</h3>
              <div class="button-group" role="group" :aria-label="copy.video">
                <button
                  v-for="videoNumber in videoNumbers"
                  :key="videoNumber"
                  type="button"
                  :aria-pressed="selectedVideo === videoNumber"
                  @click="selectVideo(videoNumber)"
                >
                  {{ copy.videoOption(videoNumber) }}
                </button>
              </div>
            </div>
            <video
              :key="videoUrl"
              ref="detailVideo"
              class="phoneme-video"
              :src="videoUrl"
              :aria-label="copy.videoLabel(selected.symbol)"
              controls
              playsinline
              preload="metadata"
              @play="stopAudio"
              @error="videoError = true"
            ></video>
            <p v-if="videoError" class="media-error" role="status">
              {{ selectedVideo === 1 ? copy.videoError : copy.localVideoError }}
              <a v-if="selectedVideo === 1" :href="videoUrl" target="_blank" rel="noopener noreferrer">
                {{ copy.openVideo }}
              </a>
            </p>
          </section>
          <div class="detail-notes">
            <section>
              <h3>{{ copy.tip }}</h3>
              <p :lang="showChinese ? 'zh-Hans' : 'en'">{{ showChinese ? selected.tipZh : selected.tipEn }}</p>
              <div v-if="contrast" class="compare">
                <span>{{ copy.compare }}</span>
                <button
                  class="action-button"
                  type="button"
                  :aria-label="copy.play(contrast.symbol)"
                  @click="playPhoneme(contrast)"
                >
                  <IconBxVolumeFull aria-hidden="true" />
                  <span class="ipa">/{{ contrast.symbol }}/</span>
                </button>
              </div>
            </section>
            <section>
              <h3>{{ copy.examples }}</h3>
              <ul class="example-list">
                <li v-for="[word, ipa, meaning] in selected.examples" :key="word">
                  <strong lang="en">{{ word }}</strong>
                  <span class="ipa">/{{ ipa }}/</span>
                  <span v-if="showChinese" lang="zh-Hans">{{ meaning }}</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </dialog>
  </main>
</template>

<style scoped lang="scss">
.phonetics-page {
  --phonetics-accent: #17675d;
  --phonetics-tint: #e0f1ed;
  box-sizing: border-box;
  max-width: 72rem;
  margin-inline: auto;
  padding: 3.75rem clamp(0.85rem, 4vw, 3.25rem) 3rem;
  color: var(--color-reverse-black);
}

html.dark .phonetics-page {
  --phonetics-accent: #9fded0;
  --phonetics-tint: #233e39;
}

.page-heading h1 {
  margin: 0 0 0.45rem;
  font-size: clamp(1.8rem, 4vw, 2.65rem);
  line-height: 1.2;
}

.page-heading p,
.group-description {
  margin: 0;
  color: var(--color-main-text);
  line-height: 1.55;
}

.phonetics-toolbar,
.display-controls,
.group-links,
.detail-heading,
.detail-title,
.video-heading,
.compare {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.phonetics-toolbar {
  justify-content: space-between;
  margin-block: 1.4rem 0.85rem;
}

.phonetics-page button {
  font: inherit;
  color: inherit;
  cursor: pointer;
}

.phonetics-page :is(button, a):focus-visible {
  outline: 2px solid var(--phonetics-accent);
  outline-offset: 2px;
}

.button-group {
  display: flex;
  padding: 0.2rem;
  gap: 0.15rem;
  border: 1px solid var(--color-line);
  border-radius: 0.65rem;
  background: var(--color-card-bg);
}

.button-group button,
.action-button,
.close-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.48rem 0.68rem;
  border: 1px solid transparent;
  border-radius: 0.45rem;
  background: transparent;
}

.action-button,
.close-button {
  background: var(--color-card-bg);
  border-color: var(--color-line);
}

.button-group button:hover,
.action-button:hover,
.close-button:hover {
  background: var(--color-third);
}

.phonetics-page button[aria-pressed='true'],
.playing .phoneme-play {
  background: var(--phonetics-tint);
  color: var(--phonetics-accent);
}

.group-links a {
  padding: 0.25rem 0.55rem;
  border: 1px solid var(--color-fourth);
  border-radius: 0.35rem;
  color: var(--color-main-text);
  font-size: 0.875rem;
}

.group-links a:hover {
  border-color: var(--phonetics-accent);
  color: var(--phonetics-accent);
}

.mode-note,
.media-error {
  margin: 0.65rem 0;
  font-size: 0.9rem;
}

.media-error a {
  color: var(--phonetics-accent);
  text-decoration: underline;
}

.phoneme-group {
  margin-top: 1.5rem;
  scroll-margin-top: 6.5rem;
}

.phoneme-group h2 {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
}

.count,
.card-example {
  color: var(--color-main-text);
  font-size: 0.8rem;
}

.phoneme-grid,
.example-list {
  padding: 0;
  list-style: none;
}

.phoneme-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 9rem), 1fr));
  gap: 0.6rem;
  margin: 0.55rem 0 0;
}

.phoneme-grid.spacious {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 13.5rem), 1fr));
  gap: 0.8rem;
}

.phoneme-card {
  display: flex;
  align-items: stretch;
  min-width: 0;
  border: 1px solid var(--color-line);
  border-radius: 0.6rem;
  background: var(--color-card-bg);
}

.phoneme-card button {
  border: 0;
  background: transparent;
}

.phoneme-card button:hover {
  color: var(--phonetics-accent);
  background: var(--phonetics-tint);
}

.phoneme-play {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex: 1;
  min-width: 0;
  min-height: 3.05rem;
  padding: 0.45rem 0.55rem;
  border-radius: 0.55rem 0 0 0.55rem;
  text-align: start;
}

.spacious .phoneme-play {
  min-height: 4rem;
  padding-inline: 0.7rem;
}

.phoneme-play .ipa {
  font-size: 1.25rem;
}

.ipa {
  font-family: 'Segoe UI', 'DejaVu Sans', sans-serif;
  font-weight: 600;
  white-space: nowrap;
}

.speaker-icon {
  flex-shrink: 0;
  margin-inline-start: auto;
  font-size: 1rem;
  color: var(--phonetics-accent);
}

.phonetics-page .phoneme-details {
  padding: 0.35rem 0.5rem;
  border-inline-start: 1px solid var(--color-line);
  border-radius: 0 0.55rem 0.55rem 0;
  font-size: 0.8rem;
  color: var(--color-main-text);
}

.phoneme-dialog {
  box-sizing: border-box;
  width: min(51rem, calc(100% - 1.5rem));
  max-height: calc(100dvh - 1.5rem);
  padding: 0;
  border: 1px solid var(--color-line);
  border-radius: 0.95rem;
  background: var(--color-card-bg);
  color: var(--color-reverse-black);
  overscroll-behavior: contain;
}

.phoneme-dialog::backdrop {
  background: rgb(18 24 31 / 62%);
}

.detail-panel {
  padding: clamp(0.85rem, 3vw, 1.5rem);
}

.detail-heading {
  justify-content: space-between;
  margin-bottom: 1rem;
}

.detail-heading h2 {
  margin: 0 0.3rem 0 0;
  font-size: 2.15rem;
}

.close-button {
  min-width: 2.5rem;
  min-height: 2.5rem;
}

.detail-content {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 1.5rem;
}

.detail-content h3 {
  margin: 0 0 0.6rem;
  font-size: 1rem;
}

.video-heading {
  justify-content: space-between;
  margin-bottom: 0.6rem;
}

.video-heading h3 {
  margin: 0;
}

.phoneme-video {
  display: block;
  width: 100%;
  max-height: 55dvh;
  aspect-ratio: 16 / 9;
  border-radius: 0.55rem;
  background: #111;
}

.detail-notes {
  display: grid;
  align-content: start;
  gap: 1.15rem;
}

.detail-notes p {
  margin: 0;
  line-height: 1.55;
}

.compare {
  margin-top: 0.65rem;
  color: var(--color-main-text);
  font-size: 0.875rem;
}

.example-list {
  margin: 0;
}

.example-list li {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.25rem 0.65rem;
  padding-block: 0.45rem;
  border-top: 1px solid var(--color-line);
}

.example-list span {
  color: var(--color-main-text);
  font-size: 0.875rem;
}

@media (max-width: 640px) {
  .detail-content {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .phoneme-grid.spacious {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 10rem), 1fr));
  }
}
</style>
