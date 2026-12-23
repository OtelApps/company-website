<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const progress = ref(0)
let observer

function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight
  progress.value = distance > 0 ? Math.min(1, window.scrollY / distance) : 0
}

function backToTop() {
  // Cancel the current section step and its queued gesture before native scrolling.
  for (const tween of gsap.getTweensOf(window)) {
    if (tween.vars.scrollTo) tween.kill()
  }
  document.querySelector('header a')?.focus({ preventScroll: true })
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
}

onMounted(() => {
  observer = new ResizeObserver(updateProgress)
  observer.observe(document.body)
  window.addEventListener('scroll', updateProgress, { passive: true })
  window.addEventListener('resize', updateProgress)
  updateProgress()
})

onBeforeUnmount(() => {
  observer.disconnect()
  window.removeEventListener('scroll', updateProgress)
  window.removeEventListener('resize', updateProgress)
})
</script>

<template>
  <Transition name="reveal">
    <button
      v-if="progress > 0"
      type="button"
      class="back-to-top print:hidden"
      :aria-label="$t('common.backToTop')"
      :title="$t('common.backToTop')"
      @click="backToTop"
    >
      <svg viewBox="0 0 56 56" fill="none" stroke="currentColor" aria-hidden="true">
        <circle cx="28" cy="28" r="24" stroke-width="3" opacity=".22" />
        <circle
          cx="28"
          cy="28"
          r="24"
          stroke="#ffb12b"
          stroke-width="3"
          stroke-linecap="round"
          transform="rotate(-90 28 28)"
          pathLength="100"
          stroke-dasharray="100"
          :stroke-dashoffset="100 * (1 - progress)"
        />
        <path
          d="M28 38V18m-9 9 9-9 9 9"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  z-index: 40;
  right: max(clamp(12px, 2vw, 32px), env(safe-area-inset-right));
  bottom: calc(clamp(16px, 2vw, 32px) + env(safe-area-inset-bottom));
  width: clamp(48px, 5vw, 60px);
  aspect-ratio: 1;
  border: 2px solid white;
  border-radius: 50%;
  background: #172131;
  color: white;
  box-shadow:
    0 5px 16px #17213138,
    0 1px 3px #17213129;
  cursor: pointer;
  touch-action: manipulation;
}

.back-to-top:focus-visible {
  outline: 3px solid #9a4c00;
  outline-offset: 3px;
  box-shadow: 0 0 0 4px white;
}

.reveal-leave-active {
  pointer-events: none;
}

@media (hover: hover) {
  .back-to-top:hover {
    background: #ffb12b;
    color: #172131;
  }
  .back-to-top:hover circle:last-of-type {
    stroke: currentColor;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .back-to-top {
    transition:
      opacity 220ms,
      background-color 200ms,
      color 200ms,
      transform 300ms cubic-bezier(0.22, 1, 0.36, 1);
  }
  .back-to-top circle,
  .back-to-top path {
    transition:
      transform 200ms,
      stroke 200ms;
  }
  .reveal-enter-from,
  .reveal-leave-to {
    opacity: 0;
    transform: translateY(14px) scale(0.84);
  }
  @media (hover: hover) {
    .back-to-top:hover path {
      transform: translateY(-3px);
    }
  }
  .back-to-top:active {
    transform: scale(0.94);
  }
}
</style>
