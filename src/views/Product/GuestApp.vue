<script setup>
import GuestScreenArtwork from '@/components/GuestScreenArtwork.vue'
import HotelScreens from '@/components/HotelScreens.vue'
import FeatureCard from '@/components/FeatureCard.vue'

const featureGroups = [
  {
    title: 'stay',
    items: [
      ['hotelDirectory', 'apartment'],
      ['digitalStay', 'vpn_key'],
      ['tripPlanner', 'map'],
    ],
  },
  {
    title: 'orders',
    items: [
      ['mobileOrdering', 'room_service'],
      ['restaurantReservations', 'table_restaurant'],
      ['spaBooking', 'spa'],
    ],
  },
  {
    title: 'operations',
    items: [
      ['taskManager', 'task'],
      ['instantFeedback', 'rate_review'],
      ['analyticsInsights', 'analytics'],
    ],
  },
]

</script>

<template>
  <main>
    <!-- Hero -->
    <section class="max-w-screen-2xl mx-auto page-gutter py-8 sm:py-12 lg:py-16">
      <div class="grid items-center gap-8 lg:grid-cols-[1fr_min(40%,65svh,36rem)] lg:gap-12">
        <div class="min-w-0 max-w-4xl space-y-6">
          <h1 class="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight">
            {{ $t('guestApp.hero.title') }}
          </h1>
          <p class="text-base sm:text-lg text-gray-700 leading-relaxed">
            {{ $t('guestApp.hero.desc') }}
          </p>
          <router-link
            to="/Contact#contact-form"
            class="inline-block text-center w-full sm:w-auto mx-auto sm:mx-0 bg-white text-black border border-black px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold cursor-pointer"
          >
            {{ $t('guestApp.hero.button') }}
          </router-link>
        </div>
        <HotelScreens data-motion="panel" left="wellness" center="home" right="stay" />
      </div>
    </section>

    <!-- Features -->
    <section class="guest-features bg-[#f7f7f5] py-10 sm:py-12" aria-labelledby="guest-features-title">
      <div class="mx-auto max-w-screen-2xl page-gutter">
        <header class="mx-auto mb-8 max-w-3xl text-center lg:mb-10">
          <h2
            id="guest-features-title"
            class="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl xl:text-5xl"
          >
            {{ $t('guestApp.features.title') }}
          </h2>
          <p class="mt-3 text-base text-gray-600 sm:text-lg">{{ $t('guestApp.features.desc') }}</p>
        </header>

        <div class="mx-auto grid max-w-2xl gap-7 lg:max-w-none lg:grid-cols-3 lg:gap-5 xl:gap-6">
          <div v-for="group in featureGroups" :key="group.title" class="flex min-w-0 flex-col">
            <h3 class="mb-3 flex items-center gap-3 text-lg font-bold text-gray-900">
              <span class="h-5 w-1 rounded-full bg-[#f5a623]" aria-hidden="true"></span>
              {{ $t(`guestApp.features.${group.title}`) }}
            </h3>
            <div class="grid flex-1 gap-3 lg:auto-rows-fr">
              <FeatureCard
                v-for="[key, icon] in group.items"
                :key="key"
                :id="`feature-${key}`"
                :icon="icon"
                :title="$t(`guestApp.features.${key}Title`)"
                :description="$t(`guestApp.features.${key}Desc`)"
                :detail="$t(`guestApp.features.${key}Example`)"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Access Methods -->
    <section class="max-w-screen-2xl mx-auto page-gutter py-12 sm:py-12 lg:py-32">
      <header class="sm:text-center mb-12">
        <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          {{ $t('guestApp.accessMethods.title') }}
        </h2>
        <p class="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto">
          {{ $t('guestApp.accessMethods.desc') }}
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Web App -->
        <article
          class="bg-white p-8 rounded-lg shadow-sm hover:shadow-md hover:bg-[#f9fafb] transition-shadow text-center"
        >
          <div
            class="w-16 h-16 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-6"
          >
          <span class="material-symbols-outlined text-white">desktop_windows</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4">{{ $t('guestApp.accessMethods.webAppTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">
            {{ $t('guestApp.accessMethods.webAppDesc') }}
          </p>
        </article>

        <!-- Native iOS & Android App -->
        <article
          class="bg-white p-8 rounded-lg shadow-sm hover:shadow-md hover:bg-[#f9fafb] transition-shadow text-center"
        >
          <div
            class="w-16 h-16 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-6"
          >
          <span class="material-symbols-outlined text-white">mobile_2</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4">{{ $t('guestApp.accessMethods.nativeAppTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">
            {{ $t('guestApp.accessMethods.nativeAppDesc') }}
          </p>
        </article>

        <!-- Embedded Integration -->
        <article
          class="bg-white p-8 rounded-lg shadow-sm hover:shadow-md hover:bg-[#f9fafb] transition-shadow text-center"
        >
          <div
            class="w-16 h-16 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-6"
          >
          <span class="material-symbols-outlined text-white">integration_instructions</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4">{{ $t('guestApp.accessMethods.embeddedTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">
            {{ $t('guestApp.accessMethods.embeddedDesc') }}
          </p>
        </article>

        <!-- Hotel Web App -->
        <article
          class="bg-white p-8 rounded-lg shadow-sm hover:shadow-md hover:bg-[#f9fafb] transition-shadow text-center"
        >
          <div
            class="w-16 h-16 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-6"
          >
          <span class="material-symbols-outlined text-white">desktop_cloud</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-4">{{ $t('guestApp.accessMethods.hotelWebAppTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">
            {{ $t('guestApp.accessMethods.hotelWebAppDesc') }}
          </p>
        </article>
      </div>
    </section>

    <!-- Why Choose -->
    <section class="py-12 bg-[#f4f4f4]">
      <div class="max-w-screen-2xl mx-auto page-gutter py-8 sm:py-12 lg:py-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Section - Text Content -->
          <section class="space-y-8">
            <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight not-sm:text-center">
              {{ $t('guestApp.whyChoose.title') }}
            </h2>
            <p class="text-base sm:text-lg text-gray-700 leading-relaxed not-sm:text-center">
              {{ $t('guestApp.whyChoose.desc') }}
            </p>

            <!-- Benefits List -->
            <ul class="space-y-6">
              <!-- Boost Efficiency -->
              <li class="flex items-start space-x-4">
                <div
                  class="w-6 h-6 bg-[#f5a623] rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                >
                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <section>
                  <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.whyChoose.efficiencyTitle') }}</h3>
                  <p class="text-sm sm:text-base text-gray-600">
                    {{ $t('guestApp.whyChoose.efficiencyDesc') }}
                  </p>
                </section>
              </li>

              <!-- Embrace Digitization -->
              <li class="flex items-start space-x-4">
                <div
                  class="w-6 h-6 bg-[#f5a623] rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                >
                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <section>
                  <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.whyChoose.digitizationTitle') }}</h3>
                  <p class="text-sm sm:text-base text-gray-600">
                    {{ $t('guestApp.whyChoose.digitizationDesc') }}
                  </p>
                </section>
              </li>

              <!-- Enhance Guest Experience -->
              <li class="flex items-start space-x-4">
                <div
                  class="w-6 h-6 bg-[#f5a623] rounded-full flex items-center justify-center flex-shrink-0 mt-1"
                >
                  <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fill-rule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <section>
                  <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    {{ $t('guestApp.whyChoose.experienceTitle') }}
                  </h3>
                  <p class="text-sm sm:text-base text-gray-600">
                    {{ $t('guestApp.whyChoose.experienceDesc') }}
                  </p>
                </section>
              </li>
            </ul>
          </section>

          <!-- Right Section - Image -->
          <figure class="flex items-center justify-center">
            <GuestScreenArtwork :screens="['nearby', 'services', 'supplies']" />
          </figure>
        </div>
      </div>
    </section>

    <!-- Explore More -->
    <section class="max-w-screen-2xl mx-auto page-gutter py-12 sm:py-12 lg:py-32">
      <header class="sm:text-center mb-12">
        <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 not-sm:mr-4">
          {{ $t('guestApp.exploreMore.title') }}
        </h2>
        <p class="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto">
          {{ $t('guestApp.exploreMore.desc') }}
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Integrations -->
        <article
          class="bg-[#f9fafb] p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div
            class="w-12 h-12 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-4"
          >
          <span class="material-symbols-outlined text-white">integration_instructions</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.exploreMore.integrationsTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">{{ $t('guestApp.exploreMore.integrationsDesc') }}</p>
        </article>

        <!-- Case Studies -->
        <article
          class="bg-[#f9fafb] p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div
            class="w-12 h-12 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-4"
          >
          <span class="material-symbols-outlined text-white">award_star</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.resources.caseStudiesTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">{{ $t('guestApp.resources.caseStudiesDesc') }}</p>
        </article>

        <!-- Blog & Resources -->
        <article
          class="bg-[#f9fafb] p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div
            class="w-12 h-12 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-4"
          >
          <span class="material-symbols-outlined text-white">news</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.resources.blogTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">{{ $t('guestApp.resources.blogDesc') }}</p>
        </article>

        <!-- Support Center -->
        <article
          class="bg-[#f9fafb] p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow text-center"
        >
          <div
            class="w-12 h-12 bg-[#f5a623] rounded-lg flex items-center justify-center mx-auto mb-4"
          >
          <span class="material-symbols-outlined text-white">call</span>
          </div>
          <h3 class="text-base sm:text-lg font-semibold text-gray-900 mb-2">{{ $t('guestApp.resources.supportTitle') }}</h3>
          <p class="text-sm sm:text-base text-gray-600">{{ $t('guestApp.resources.supportDesc') }}</p>
        </article>
      </div>
    </section>
  </main>
</template>
