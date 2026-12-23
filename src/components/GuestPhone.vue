<script setup>
defineProps({ screen: { type: String, required: true } })

const screens = import.meta.glob('../assets/mockups/guest/*.png', { eager: true, import: 'default' })
</script>

<template>
  <div class="guest-device">
    <img
      :src="screens[`../assets/mockups/guest/${screen}.png`]"
      :alt="$t(`guestScreens.${screen}`)"
      width="576"
      height="1190"
    />
  </div>
</template>

<style scoped>
.guest-device {
  container-type: inline-size;
  min-width: 0;
}

.guest-device img {
  width: 100%;
  height: auto;
  border: 2.6cqw solid #121217;
  border-radius: 14% / 7%;
  box-shadow:
    0 0 0 0.45cqw #9a999f,
    0 0 0 0.9cqw #25252a,
    0 3cqw 6cqw rgb(39 23 6 / 16%);
}
</style>
