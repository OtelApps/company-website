<script setup>
import GuestPhone from './GuestPhone.vue'

defineProps({
  left: { type: String, required: true },
  center: { type: String, required: true },
  right: { type: String, required: true },
})
</script>

<template>
  <div
    data-motion="spread"
    class="relative isolate mx-auto aspect-square w-full max-w-[min(65svh,36rem)]"
  >
    <GuestPhone :screen="left" class="absolute left-[2%] top-[10%] w-[39%]" />
    <GuestPhone :screen="center" class="absolute left-[26%] top-[1%] z-10 w-[48%]" />
    <GuestPhone :screen="right" class="absolute right-[2%] top-[10%] w-[39%]" />
  </div>
</template>
