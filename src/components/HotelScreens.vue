<script setup>
import dashboard from '@/assets/mockups/guest/dashboard.png'
import gallery from '@/assets/mockups/guest/showcase-six.png'

defineProps({
  left: { type: Number, required: true },
  right: { type: Number, required: true },
  alt: { type: String, required: true },
})
</script>

<template>
  <div
    data-motion="spread"
    class="relative isolate mx-auto aspect-square w-full max-w-[min(65svh,36rem)]"
  >
    <img
      :src="gallery"
      :style="{ objectPosition: (left - 1) * 20 + '% center' }"
      class="companion left-0"
      alt=""
    />
    <img :src="dashboard" :alt="alt" class="absolute left-[24%] w-[52%] drop-shadow-xl" />
    <img
      :src="gallery"
      :style="{ objectPosition: (right - 1) * 20 + '% center' }"
      class="companion right-0"
      alt=""
    />
  </div>
</template>

<style scoped>
/* One of the six phone screens in the shared 1024 × 418 gallery. */
.companion {
  position: absolute;
  top: 6%;
  width: 36%;
  aspect-ratio: 1024 / 2508;
  object-fit: cover;
  z-index: -1;
}
</style>
