<script setup>
import { computed } from 'vue'
import rooms from '@/assets/mockups/guest/home-services-rooms.png'
import activities from '@/assets/mockups/guest/detail-key-activities.png'
import menu from '@/assets/mockups/guest/menu-home.png'
import ordering from '@/assets/mockups/guest/services-ordering.png'
import gallery from '@/assets/mockups/guest/showcase-six.png'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, required: true },
})

// Each cut falls inside a full-height transparent gutter in the 1024px artwork.
const triptych = { height: 731, cuts: [0, 356, 668, 1024] }
const sheets = {
  [rooms]: triptych,
  [activities]: triptych,
  [menu]: { height: 921, cuts: [0, 512, 1024] },
  [ordering]: { height: 853, cuts: [0, 512, 1024] },
  [gallery]: { height: 418, cuts: [0, 171, 341, 512, 683, 853, 1024] },
}
const sheet = computed(() => sheets[props.src])
const strips = computed(() => {
  if (!sheet.value) return []
  const { cuts } = sheet.value
  return cuts.slice(1).map((end, i) => {
    const start = cuts[i]
    const width = end - start
    return {
      width: (width / 1024) * 100 + '%',
      objectPosition: (start / (1024 - width)) * 100 + '% center',
    }
  })
})
</script>

<template>
  <div
    v-if="sheet"
    data-motion="spread"
    role="img"
    :aria-label="alt"
    class="isolate flex w-full"
    :style="{
      aspectRatio: '1024 / ' + sheet.height,
      maxWidth: `min(100%, ${(720 * 1024) / sheet.height}px, ${(80 * 1024) / sheet.height}vh)`,
    }"
  >
    <img
      v-for="(strip, i) in strips"
      :key="i"
      :src="src"
      alt=""
      class="h-full min-w-0 object-cover"
      :style="strip"
    />
  </div>
  <img v-else data-motion="panel" :src="src" :alt="alt" />
</template>
