<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
import i18n from './i18n'

const view = ref(null)
const route = useRoute()

// The initial route and the homepage both have path "/" until the router resolves the view.
watch(
  [view, () => route.matched, () => i18n.global.locale],
  async ([root], _, onCleanup) => {
    if (!root?.querySelector('main')) return

    let current = true
    let stop
    onCleanup(() => {
      current = false
      stop?.()
    })
    const motion = await import('./views/pageMotion.js').catch((error) => {
      console.warn('Page animations unavailable', error)
    })
    if (current && motion) stop = motion.startPageMotion(root)
  },
  { flush: 'post' },
)
</script>

<template>
  <div class="min-h-screen bg-white">
    <Header />

    <div ref="view" class="overflow-x-hidden">
      <RouterView />
    </div>

    <Footer />
    <BackToTop />
  </div>
</template>
