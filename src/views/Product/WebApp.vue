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

          <div class="flex items-center justify-center min-w-0">
            <GuestPhone
              data-motion="device"
              screen="stay"
              class="w-[min(75%,36vh,21rem)]"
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

        <div data-motion="gallery" class="grid grid-cols-2 lg:grid-cols-4 gap-x-[5%] gap-y-10 max-w-6xl mx-auto">
          <figure
            v-for="screen in ['home', 'services', 'dining', 'room']"
            :key="screen"
            class="flex min-w-0 flex-col items-center"
          >
            <GuestPhone :screen="screen" class="w-full max-w-60" aria-hidden="true" />
            <figcaption class="mt-5 text-sm sm:text-base font-semibold text-gray-900 text-center">
              {{ $t(`guestScreens.${screen}`) }}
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
      :screens="['cleaning', 'supplies', 'nearby']"
      :title="$t('webApp.section3.title')"
      :description="$t('webApp.section3.desc')"
      :features="webAppFeatures"
    />

    <HowItWorks
      :title="$t('webApp.section4.title')"
      :subtitle="$t('webApp.section4.subtitle')"
      :steps="webAppWork"
      :screens="['settings', 'wellness', 'massage']"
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
import GuestPhone from '@/components/GuestPhone.vue'

export default {
  name: 'WebApp',
  components: {
    GuestPhone,
    Advantages,
    Features,
    HowItWorks,
    Benefits,
  },
  computed: {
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
