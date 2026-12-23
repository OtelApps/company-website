<script setup>
import GuestPhone from './GuestPhone.vue'

defineProps({ screens: { type: Array, required: true } })
</script>

<template>
  <div
    data-motion="spread"
    class="isolate flex w-full min-w-0 items-center gap-[5%] px-[4%] py-[6%]"
    :class="screens.length === 2 ? 'max-w-[min(83vh,46rem)]' : 'max-w-[min(128vh,70rem)]'"
  >
    <GuestPhone v-for="screen in screens" :key="screen" :screen="screen" class="flex-1" />
  </div>
</template>
