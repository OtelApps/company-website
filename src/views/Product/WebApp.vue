<template>
  <main>
    <!-- Hero -->
    <section>
      <div class="max-w-screen-2xl mx-auto page-gutter py-8 sm:py-12 lg:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-6">
            <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {{ $t('webApp.section1.title') }}
            </h1>
            <p class="text-base sm:text-lg text-gray-700 leading-relaxed">
              {{ $t('webApp.section1.desc') }}
            </p>
            <router-link
              to="/Contact#contact-form"
              class="inline-block text-center w-full sm:w-auto bg-white text-black border border-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold cursor-pointer"
            >
              {{ $t('webApp.section1.button') }}
            </router-link>
          </div>

          <div class="flex items-center justify-center lg:justify-end min-w-0 overflow-hidden">
            <img
              data-motion="device"
              :src="image1"
              :alt="$t('webApp.preview.screens.0')"
              class="w-auto max-w-[min(100%,400px)] sm:max-w-[440px] max-h-[min(80vh,720px)] h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- App preview -->
    <section class="py-16 bg-[#f4f4f4]">
      <div class="@container max-w-screen-2xl mx-auto page-gutter">
        <header class="text-center mb-12">
          <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {{ $t('webApp.preview.title') }}
          </h2>
          <p class="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto">
            {{ $t('webApp.preview.subtitle') }}
          </p>
        </header>

        <div data-motion="gallery" class="grid grid-cols-1 justify-items-center gap-y-10 sm:grid-cols-[auto_auto] sm:justify-center sm:justify-items-start sm:gap-x-[6cqw] sm:gap-y-16">
          <figure
            v-for="screen in previewScreens"
            :key="screen.label"
            class="flex w-full min-w-0 flex-col items-center sm:w-auto"
          >
            <svg
              :viewBox="screen.viewBox"
              role="img"
              :aria-label="screen.label"
              class="h-auto max-h-[min(70vh,32rem)] w-full sm:h-[min(36cqw,60vh,32rem)] sm:w-auto"
            >
              <image :href="screen.src" />
            </svg>
            <figcaption class="mt-4 flex w-0 min-w-full justify-center text-sm sm:text-base font-semibold text-gray-900 text-center">
              {{ screen.label }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <Advantages
      :title="$t('webApp.section2.title')"
      :subtitle="$t('webApp.section2.subtitle')"
      :features="webAppAdvantages"
      background-color="bg-white"
    />

    <Features
      :image-src="image2"
      :image-alt="$t('webApp.section3.title')"
      :title="$t('webApp.section3.title')"
      :description="$t('webApp.section3.desc')"
      :features="webAppFeatures"
    />

    <HowItWorks
      :title="$t('webApp.section4.title')"
      :subtitle="$t('webApp.section4.subtitle')"
      :steps="webAppWork"
      :image="image3"
      :image-alt="$t('webApp.section4.title')"
      background-color="bg-[#f4f4f4]"
    />

    <Benefits
      :title="$t('webApp.section5.title')"
      :items="webAppBenefits"
      :rows="2"
      :columns="3"
    />
  </main>
</template>

<script>
import Advantages from '@/components/Advantages.vue'
import Features from '@/components/Features.vue'
import HowItWorks from '@/components/HowItWorks.vue'
import Benefits from '@/components/Benefits.vue'
import image1 from '@/assets/mockups/guest/dashboard.png'
import image2 from '@/assets/mockups/guest/home-services-rooms.png'
import image3 from '@/assets/mockups/guest/services-ordering.png'
import image4 from '@/assets/mockups/guest/detail-key-activities.png'

export default {
  name: 'WebApp',
  components: {
    Advantages,
    Features,
    HowItWorks,
    Benefits,
  },
  data() {
    return {
      image1,
      image2,
      image3,
      image4,
    }
  },
  computed: {
    previewScreens() {
      // Visible artwork bounds in each PNG, excluding its transparent margins.
      return [
        { src: image1, label: this.$t('webApp.preview.screens.0'), viewBox: '46 56 438 914' },
        { src: image2, label: this.$t('webApp.preview.screens.1'), viewBox: '25 44 974 659' },
        { src: image3, label: this.$t('webApp.preview.screens.2'), viewBox: '121 49 769 762' },
        { src: image4, label: this.$t('webApp.preview.screens.3'), viewBox: '25 44 974 659' },
      ]
    },
    webAppAdvantages() {
      return [
        {
          title: this.$t('webApp.section2.items.0'),
          description: this.$t('webApp.section2.desc.0'),
          icon: 'download',
        },
        {
          title: this.$t('webApp.section2.items.1'),
          description: this.$t('webApp.section2.desc.1'),
          icon: 'link',
        },
        {
          title: this.$t('webApp.section2.items.2'),
          description: this.$t('webApp.section2.desc.2'),
          icon: 'devices',
        },
      ]
    },
    webAppFeatures() {
      return [
        {
          title: this.$t('webApp.section3.items.0'),
          description: this.$t('webApp.section3.idesc.0'),
          icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
          title: this.$t('webApp.section3.items.1'),
          description: this.$t('webApp.section3.idesc.1'),
          icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
          title: this.$t('webApp.section3.items.2'),
          description: this.$t('webApp.section3.idesc.2'),
          icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
          title: this.$t('webApp.section3.items.3'),
          description: this.$t('webApp.section3.idesc.3'),
          icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
        {
          title: this.$t('webApp.section3.items.4'),
          description: this.$t('webApp.section3.idesc.4'),
          icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
        },
      ]
    },
    webAppWork() {
      return [
        {
          title: this.$t('webApp.section4.items.0'),
          description: this.$t('webApp.section4.desc.0'),
        },
        {
          title: this.$t('webApp.section4.items.1'),
          description: this.$t('webApp.section4.desc.1'),
        },
        {
          title: this.$t('webApp.section4.items.2'),
          description: this.$t('webApp.section4.desc.2'),
        },
        {
          title: this.$t('webApp.section4.items.3'),
          description: this.$t('webApp.section4.desc.3'),
        },
      ]
    },
    webAppBenefits() {
      return [
        {
          title: this.$t('webApp.section5.items.0'),
          description: this.$t('webApp.section5.desc.0'),
          icon: 'mood',
        },
        {
          title: this.$t('webApp.section5.items.1'),
          description: this.$t('webApp.section5.desc.1'),
          icon: 'speed',
        },
        {
          title: this.$t('webApp.section5.items.2'),
          description: this.$t('webApp.section5.desc.2'),
          icon: 'savings',
        },
        {
          title: this.$t('webApp.section5.items.3'),
          description: this.$t('webApp.section5.desc.3'),
          icon: 'trending_up',
        },
        {
          title: this.$t('webApp.section5.items.4'),
          description: this.$t('webApp.section5.desc.4'),
          icon: 'palette',
        },
        {
          title: this.$t('webApp.section5.items.5'),
          description: this.$t('webApp.section5.desc.5'),
          icon: 'update',
        },
      ]
    },
  },
}
</script>
