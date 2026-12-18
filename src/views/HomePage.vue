<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const activeButton = ref('f&b')
const home = ref(null)
let stopMotion

onMounted(async () => {
  const motion = await import('./homeMotion.js').catch((error) => {
    console.warn('Home page animations unavailable', error)
  })
  if (motion && home.value) stopMotion = motion.startHomeMotion(home.value)
})

onBeforeUnmount(() => stopMotion?.())
</script>

<template>
  <main ref="home" class="max-w-screen-2xl mx-auto page-gutter py-8 sm:py-12 lg:py-16">
    <section>
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Left Section - Text Content -->
        <div class="@container space-y-4 sm:space-y-6 lg:space-y-8 min-w-0">
          <h1
            class="max-w-full text-balance font-bold text-gray-900 leading-[1.08] tracking-[-0.04em] dark:text-white"
          >
            {{ $t('homepage.section1.title') }}
          </h1>

          <p class="text-base sm:text-lg text-gray-700 dark:text-white leading-relaxed sm:hidden">
            {{ $t('homepage.section1.desc1') }}
          </p>

          <p class="text-base sm:text-lg text-gray-700 dark:text-white leading-relaxed sm:hidden">
            {{ $t('homepage.section1.desc2') }}
          </p>

          <p class="hidden sm:block text-pretty text-base sm:text-lg text-gray-700 dark:text-white leading-relaxed">
            {{ $t('homepage.section1.desc') }}
          </p>

          <router-link
            to="/Contact#contact-form"
            class="group inline-flex items-center justify-center gap-5 w-full sm:w-auto bg-gray-900 text-white px-7 py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-gray-800"
          >
            {{ $t('homepage.section1.button') }}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              class="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            >
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
          </router-link>
        </div>

        <div class="phone-stage pointer-events-none relative aspect-square mx-auto">
          <div class="phone-stack absolute inset-0 z-10">
            <div class="side-screen left-[9%]" aria-hidden="true"></div>
            <div class="side-screen right-[9%] bg-right" aria-hidden="true"></div>
            <img
              src="../assets/mockups/guest/dashboard.png"
              class="guest-phone"
              width="530"
              height="1024"
              alt="OtelApps"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      class="revenue relative grid lg:grid-cols-2 items-center gap-8 lg:gap-12 mt-4 sm:mt-8 lg:mt-24 pt-6 pb-12 sm:py-12 lg:py-20"
    >
      <div class="relative text-white order-last lg:order-none">
        <h2
          class="text-balance text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight mb-5"
        >
          {{ $t('homepage.section2.title') }}
        </h2>
        <p class="text-base sm:text-lg leading-relaxed text-gray-200 max-w-xl">
          {{ $t('homepage.section2.desc') }}
        </p>
      </div>
      <div class="relative w-full max-w-2xl mx-auto aspect-[4/3]" aria-hidden="true">
        <div class="phone-dock absolute w-[62%] -left-[14%] top-[8%] aspect-square">
          <img src="../assets/mockups/guest/dashboard.png" class="guest-phone" alt="" />
        </div>
        <img
          src="../assets/home/analytics.png"
          class="revenue-chart absolute right-0 w-3/4 z-20"
          width="1824"
          height="1824"
          alt=""
        />
      </div>
    </section>

    <section>
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-16 sm:py-20 lg:py-24">
        <div class="service-pair flex aspect-[1024/853] order-2 lg:order-1" aria-hidden="true">
          <div v-for="n in 2" :key="n" class="w-1/2 overflow-hidden">
            <img
              src="../assets/mockups/guest/services-ordering.png"
              loading="lazy"
              class="w-[200%] max-w-none"
              :class="{ '-ml-[100%]': n === 2 }"
              alt=""
            />
          </div>
        </div>

        <!-- Right Section - Text Content -->
        <div class="order-1 lg:order-2 space-y-6 sm:space-y-8">
          <h2
            class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight dark:text-white"
          >
            {{ $t('homepage.section3.title') }}
          </h2>

          <!-- Buttons -->
          <div class="flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6">
            <button
              @click="activeButton = 'f&b'"
              :aria-pressed="activeButton === 'f&b'"
              :class="[
                'flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-colors cursor-pointer',
                activeButton === 'f&b'
                  ? 'bg-[#ffa500] text-gray-900 border border-[#ffa500]'
                  : 'border border-gray-900 text-gray-900 bg-white hover:bg-gray-50',
              ]"
            >
              <span class="material-symbols-outlined" aria-hidden="true">order_approve</span>
              {{ $t('homepage.section3.button1.title') }}
            </button>

            <button
              @click="activeButton = 'requests'"
              :aria-pressed="activeButton === 'requests'"
              :class="[
                'flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-colors cursor-pointer',
                activeButton === 'requests'
                  ? 'bg-[#ffa500] text-gray-900 border border-[#ffa500]'
                  : 'border border-gray-900 text-gray-900 bg-white hover:bg-gray-50',
              ]"
            >
              <span class="material-symbols-outlined" aria-hidden="true">rule</span>
              {{ $t('homepage.section3.button2.title') }}
            </button>

            <button
              @click="activeButton = 'reservations'"
              :aria-pressed="activeButton === 'reservations'"
              :class="[
                'flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold transition-colors cursor-pointer',
                activeButton === 'reservations'
                  ? 'bg-[#ffa500] text-gray-900 border border-[#ffa500]'
                  : 'border border-gray-900 text-gray-900 bg-white hover:bg-gray-50',
              ]"
            >
              <span class="material-symbols-outlined" aria-hidden="true">event</span>
              {{ $t('homepage.section3.button3.title') }}
            </button>
          </div>

          <!-- Dynamic Content based on active button -->
          <div v-if="activeButton === 'f&b'" class="space-y-4 sm:space-y-6">
            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white dark:bg-gray-900 rounded-full"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button1.items[0]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button1.desc[0]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white dark:bg-gray-900 rounded-full"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button1.items[1]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button1.desc[1]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white dark:bg-gray-900 rounded-full"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button1.items[2]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button1.desc[2]') }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="activeButton === 'requests'" class="space-y-4 sm:space-y-6">
            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button2.items[0]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button2.desc[0]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button2.items[1]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button2.desc[1]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button2.items[2]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button2.desc[2]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button2.items[3]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button2.desc[3]') }}
                </p>
              </div>
            </div>
          </div>

          <div v-if="activeButton === 'reservations'" class="space-y-4 sm:space-y-6">
            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button3.items[0]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button3.desc[0]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button3.items[1]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button3.desc[1]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button3.items[2]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button3.desc[2]') }}
                </p>
              </div>
            </div>

            <div class="flex items-start space-x-3">
              <div
                class="h-6 w-6 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center flex-shrink-0 mt-1"
              >
                <div class="h-2 w-2 bg-white rounded-full dark:bg-gray-900"></div>
              </div>
              <div>
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section3.button3.items[3]') }}</h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 dark:text-white">
                  {{ $t('homepage.section3.button3.desc[3]') }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Staff operations section -->
    <section class="py-16 sm:py-20 lg:py-24">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Left: Text -->
        <div class="staff-copy">
          <h2
            class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight dark:text-white"
          >
            {{ $t('homepage.section4.title') }}
          </h2>

          <div class="mt-8 sm:mt-12 grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
            <!-- Feature 1 -->
            <div class="flex items-start space-x-4">
              <div
                class="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900 flex-shrink-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  class="h-4 w-4 sm:h-5 sm:w-5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 16V8a2 2 0 0 0-1.105-1.789l-7-3.5a2 2 0 0 0-1.79 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.105 1.789l7 3.5a2 2 0 0 0 1.79 0l7-3.5A2 2 0 0 0 21 16Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3.27 6.96 12 11l8.73-4.04M12 22V11"
                  />
                </svg>
              </div>
              <div class="min-w-0">
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {{ $t('homepage.section4.items[0]') }}
                </h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 dark:text-white">
                  {{ $t('homepage.section4.desc[0]') }}
                </p>
              </div>
            </div>

            <!-- Feature 2 -->
            <div class="flex items-start space-x-4">
              <div
                class="h-8 w-8 sm:h-10 sm:w-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900 flex-shrink-0"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  class="h-4 w-4 sm:h-5 sm:w-5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 16V8a2 2 0 0 0-1.105-1.789l-7-3.5a2 2 0 0 0-1.79 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.105 1.789l7 3.5a2 2 0 0 0 1.79 0l7-3.5A2 2 0 0 0 21 16Z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3.27 6.96 12 11l8.73-4.04M12 22V11"
                  />
                </svg>
              </div>
              <div class="min-w-0">
                <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                  {{ $t('homepage.section4.items[1]') }}
                </h3>
                <p class="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 dark:text-white">
                  {{ $t('homepage.section4.desc[1]') }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="staff-fan relative aspect-[1024/752] mt-8 lg:mt-0" aria-hidden="true">
          <!-- Menu, requests, rooms and cleaning from the six-screen gallery. -->
          <div
            v-for="n in [5, 2, 4, 6]"
            :key="n"
            class="gallery-screen absolute"
            :style="{ backgroundPositionX: (n - 1) * 20 + '%' }"
          ></div>
          <div class="staff-center absolute w-[35.5%] left-[32.25%] top-[3.5%] aspect-[530/1024]">
            <img src="../assets/mockups/guest/dashboard.png" class="relative z-10 w-full" alt="" />
          </div>
        </div>
      </div>
    </section>
    <!-- Feedback section: left image, right text -->
    <section class="py-16 sm:py-20 lg:py-24">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <div class="feedback-pair relative aspect-[1024/921] order-2 lg:order-1" aria-hidden="true">
          <div class="feedback-menu w-1/2 overflow-hidden">
            <img
              src="../assets/mockups/guest/menu-home.png"
              loading="lazy"
              class="w-[200%] max-w-none"
              alt=""
            />
          </div>
          <img
            src="../assets/mockups/guest/dashboard.png"
            class="feedback-phone absolute w-[47.5%] top-[-0.8%] left-[46%]"
            alt=""
          />
        </div>

        <!-- Right: Text -->
        <div class="feedback-copy order-1 lg:order-2">
          <h2
            class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight dark:text-white"
          >
            {{ $t('homepage.section5.title') }}
          </h2>
          <p class="text-base sm:text-lg text-gray-700 leading-relaxed mt-4 sm:mt-6 dark:text-white">
            {{ $t('homepage.section5.desc') }}
          </p>
        </div>
      </div>
    </section>
    <!-- Branded guest experience: left text, right image -->
    <section class="py-16 sm:py-20 lg:py-24">
      <div class="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Left: Text -->
        <div>
          <h2
            class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight dark:text-white"
          >
            {{ $t('homepage.section6.title') }}
          </h2>
          <p class="text-base sm:text-lg text-gray-700 leading-relaxed mt-4 sm:mt-6 dark:text-white">
            {{ $t('homepage.section6.desc') }}
          </p>

          <div class="mt-8 sm:mt-12 grid sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            <div>
              <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section6.items[0]') }}</h3>
              <p class="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 dark:text-white">
                {{ $t('homepage.section6.idesc[0]') }}
              </p>
            </div>

            <div>
              <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">{{ $t('homepage.section6.items[1]') }}</h3>
              <p class="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2 dark:text-white">
                {{ $t('homepage.section6.idesc[1]') }}
              </p>
            </div>

            <div class="sm:col-span-2">
              <h3 class="text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
                {{ $t('homepage.section6.items[2]') }}
              </h3>
              <p class="text-sm sm:text-base sm:max-w-xs text-gray-600 mt-1 sm:mt-2 dark:text-white">
                {{ $t('homepage.section6.idesc[2]') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right: Image -->
        <div class="screen-gallery flex mt-8 lg:mt-0" aria-hidden="true">
          <div
            v-for="n in 6"
            :key="n"
            class="gallery-screen w-1/6"
            :style="{ backgroundPositionX: (n - 1) * 20 + '%' }"
          ></div>
        </div>
      </div>
    </section>
    <section class="py-16 sm:py-20 lg:py-24">
      <div class="max-w-screen-2xl mx-auto">
        <div class="lg:text-center max-w-5xl mx-auto space-y-4 sm:space-y-8">
          <h2 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
            {{ $t('homepage.section7.title') }}
          </h2>

          <p class="text-base sm:text-lg text-gray-700 dark:text-white leading-relaxed sm:hidden">
            {{ $t('homepage.section7.desc1') }}
          </p>

          <p class="text-base sm:text-lg text-gray-700 dark:text-white leading-relaxed sm:hidden">
            {{ $t('homepage.section7.desc2') }}
          </p>

          <p class="hidden sm:block text-base sm:text-lg text-gray-700 leading-relaxed dark:text-white">
            {{ $t('homepage.section7.desc') }}
          </p>
        </div>

        <div class="mt-12 sm:mt-16 grid gap-8 sm:gap-12 md:grid-cols-3">
          <!-- Feature 1 -->
          <div class="text-center">
            <div
              class="mx-auto h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                class="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 16V8a2 2 0 0 0-1.105-1.789l-7-3.5a2 2 0 0 0-1.79 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.105 1.789l7 3.5a2 2 0 0 0 1.79 0l7-3.5A2 2 0 0 0 21 16Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3.27 6.96 12 11l8.73-4.04M12 22V11"
                />
              </svg>
            </div>
            <h3 class="mt-4 sm:mt-6 text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              {{ $t('homepage.section7.items[0]') }}
            </h3>
            <p class="mt-2 text-sm sm:text-base text-gray-600 dark:text-white">
              {{ $t('homepage.section7.idesc[0]') }}
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="text-center">
            <div
              class="mx-auto h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                class="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 16V8a2 2 0 0 0-1.105-1.789l-7-3.5a2 2 0 0 0-1.79 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.105 1.789l7 3.5a2 2 0 0 0 1.79 0l7-3.5A2 2 0 0 0 21 16Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3.27 6.96 12 11l8.73-4.04M12 22V11"
                />
              </svg>
            </div>
            <h3 class="mt-4 sm:mt-6 text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              {{ $t('homepage.section7.items[1]') }}
            </h3>
            <p class="mt-2 text-sm sm:text-base text-gray-600 dark:text-white">
              {{ $t('homepage.section7.idesc[1]') }}
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="text-center">
            <div
              class="mx-auto h-10 w-10 sm:h-12 sm:w-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-900"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                class="h-5 w-5 sm:h-6 sm:w-6"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M21 16V8a2 2 0 0 0-1.105-1.789l-7-3.5a2 2 0 0 0-1.79 0l-7 3.5A2 2 0 0 0 3 8v8a2 2 0 0 0 1.105 1.789l7 3.5a2 2 0 0 0 1.79 0l7-3.5A2 2 0 0 0 21 16Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3.27 6.96 12 11l8.73-4.04M12 22V11"
                />
              </svg>
            </div>
            <h3 class="mt-4 sm:mt-6 text-base sm:text-lg font-semibold text-gray-900 dark:text-white">
              {{ $t('homepage.section7.items[2]') }}
            </h3>
            <p class="mt-2 text-sm sm:text-base text-gray-600 dark:text-white">
              {{ $t('homepage.section7.idesc[2]') }}
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
h1 {
  font-size: clamp(1.5rem, 9.15cqw, 4.25rem);
}

h1:lang(de),
h1:lang(sk) {
  font-size: clamp(1.5rem, 7.4cqw, 3.75rem);
}

h1:lang(pl) {
  font-size: clamp(1.5rem, 6.35cqw, 3.25rem);
}

.phone-stage {
  width: min(100%, max(26rem, 68svh), 40rem);
}

.phone-stage::before {
  content: '';
  position: absolute;
  inset: -12%;
  background: radial-gradient(closest-side, #f2c48566, #f8dfc347 60%, transparent);
}

.guest-phone {
  position: absolute;
  width: 56%;
  left: 22%;
  top: -4%;
  filter: drop-shadow(0 1.25rem 1.5rem rgb(39 23 6 / 20%));
}

/* The two outside phones occupy the first and last 356px of this 1024px sheet. */
.side-screen {
  position: absolute;
  top: 3%;
  width: 42%;
  aspect-ratio: 356 / 731;
  background-image: url('../assets/mockups/guest/detail-key-activities.png');
  background-size: auto 100%;
  filter: drop-shadow(0 0.75rem 1rem rgb(39 23 6 / 14%));
}

.revenue::before {
  content: '';
  position: absolute;
  pointer-events: none;
  inset: 0 calc(50% - 50vw);
  background: radial-gradient(ellipse at 75% 45%, #403329, transparent 55%), #19181a;
}

.gallery-screen {
  aspect-ratio: 1024 / 2508;
  background-image: url('../assets/mockups/guest/showcase-six.png');
  background-size: 600% auto;
}

.service-pair > div,
.staff-fan > .gallery-screen,
.staff-center img,
.feedback-pair > * {
  filter: drop-shadow(0 0.75rem 1rem rgb(39 23 6 / 12%));
}

.staff-fan .gallery-screen {
  width: 29%;
  transform-origin: 50% 80%;
}

.staff-fan > :nth-child(1) {
  left: 15%;
  top: 18%;
  transform: rotate(-16deg);
}

.staff-fan > :nth-child(2) {
  left: 26%;
  top: 1%;
  transform: rotate(-6deg);
}

.staff-fan > :nth-child(3) {
  right: 26%;
  top: 1%;
  transform: rotate(6deg);
}

.staff-fan > :nth-child(4) {
  right: 15%;
  top: 9%;
  transform: rotate(16deg);
}
</style>
