<template>
  <main>
    <section>
      <div class="max-w-screen-2xl mx-auto page-gutter py-8 sm:py-12 lg:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Section - Text Content -->
          <div class="space-y-6">
            <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight">{{ $t('smallHotels.hero.title') }}</h1>
            <p class="text-base sm:text-lg text-gray-700 leading-relaxed">
              {{ $t('smallHotels.hero.desc') }}
            </p>
            <router-link
              to="/Contact#contact-form"
              class="inline-block text-center w-12/12 sm:w-auto mx-auto sm:mx-0 bg-white text-black border border-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold cursor-pointer"
            >
              {{ $t('smallHotels.hero.button') }}
            </router-link>
          </div>

          <!-- Right Section - Placeholder -->
          <HotelScreens data-motion-direction="collapse" left="cleaning" center="stay" right="supplies" />
        </div>
      </div>
    </section>

    <Advantages
      :title="$t('smallHotels.advantages.title')"
      :subtitle="$t('smallHotels.advantages.subtitle')"
      :features="smallHotelsAdvantages"
      background-color="bg-[#f4f4f4]"
    />

    <!-- Key Functions Section -->
    <section class="bg-[#f7f7f5] py-10 sm:py-12">
      <div class="max-w-screen-2xl mx-auto page-gutter">
        <header class="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <h2 class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl xl:text-5xl">
            {{ $t('smallHotels.keyFunctions.title') }}
          </h2>
        </header>
        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr">
          <FeatureCard
            v-for="(item, index) in keyFunctions"
            :key="index"
            :id="`small-hotel-feature-${index}`"
            :icon="item.icon"
            :title="item.title.replace(/:\s*$/, '')"
            :description="$t(`smallHotels.keyFunctions.f${index + 1}.summary`)"
            :detail="item.description"
          />
        </div>
      </div>
    </section>

    <HowItWorks
      :title="$t('smallHotels.howItWorks.title')"
      :subtitle="$t('smallHotels.howItWorks.subtitle')"
      :steps="smallHotelsWork"
      :screens="['profile', 'services', 'room']"
    />
  </main>
</template>

<script>
import FeatureCard from '@/components/FeatureCard.vue'
import Advantages from '@/components/Advantages.vue'
import HowItWorks from '@/components/HowItWorks.vue'
import HotelScreens from '@/components/HotelScreens.vue'
import Benefits from '@/components/Benefits.vue'

export default {
  name: 'SmallHotels',
  components: {
    FeatureCard,
    HotelScreens,
    Advantages,
    HowItWorks,
    Benefits,
  },
  computed: {
    smallHotelsAdvantages() {
      return [
        {
          title: this.$t('smallHotels.advantages.f1.title'),
          description: this.$t('smallHotels.advantages.f1.desc'),
          icon: 'clock_arrow_down',
        },
        {
          title: this.$t('smallHotels.advantages.f2.title'),
          description: this.$t('smallHotels.advantages.f2.desc'),
          icon: 'desktop_windows',
        },
        {
          title: this.$t('smallHotels.advantages.f3.title'),
          description: this.$t('smallHotels.advantages.f3.desc'),
          icon: 'chart_data',
        },
        {
          title: this.$t('smallHotels.advantages.f4.title'),
          description: this.$t('smallHotels.advantages.f4.desc'),
          icon: 'mood',
        },
        {
          title: this.$t('smallHotels.advantages.f5.title'),
          description: this.$t('smallHotels.advantages.f5.desc'),
          icon: 'bolt',
        },
        {
          title: this.$t('smallHotels.advantages.f6.title'),
          description: this.$t('smallHotels.advantages.f6.desc'),
          icon: 'settings_applications',
        },
      ]
    },
    keyFunctions() {
      return [
        {
          title: this.$t('smallHotels.keyFunctions.f1.title'),
          description: this.$t('smallHotels.keyFunctions.f1.desc'),
          icon: 'cloud_done',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f2.title'),
          description: this.$t('smallHotels.keyFunctions.f2.desc'),
          icon: 'date_range',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f3.title'),
          description: this.$t('smallHotels.keyFunctions.f3.desc'),
          icon: 'network_intel_node',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f4.title'),
          description: this.$t('smallHotels.keyFunctions.f4.desc'),
          icon: 'ar_on_you',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f5.title'),
          description: this.$t('smallHotels.keyFunctions.f5.desc'),
          icon: 'price_change',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f6.title'),
          description: this.$t('smallHotels.keyFunctions.f6.desc'),
          icon: 'health_and_safety',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f7.title'),
          description: this.$t('smallHotels.keyFunctions.f7.desc'),
          icon: 'manage_accounts',
        },
        {
          title: this.$t('smallHotels.keyFunctions.f8.title'),
          description: this.$t('smallHotels.keyFunctions.f8.desc'),
          icon: 'analytics',
        },
      ]
    },
    smallHotelsWork() {
      return [
        {
          title: this.$t('smallHotels.howItWorks.step1.title'),
          description: this.$t('smallHotels.howItWorks.step1.desc'),
        },
        {
          title: this.$t('smallHotels.howItWorks.step2.title'),
          description: this.$t('smallHotels.howItWorks.step2.desc'),
        },
        {
          title: this.$t('smallHotels.howItWorks.step3.title'),
          description: this.$t('smallHotels.howItWorks.step3.desc'),
        },
      ]
    },
  },
}
</script>
