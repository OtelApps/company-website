<script setup>
import { toRows, toSections, toStrings } from './legalMessages'
</script>

<template>
  <div class="relative bg-white font-sans antialiased">
    <div class="absolute top-0 left-0 w-full h-[320px] md:h-[380px] bg-[#383e42] z-0"></div>

    <main class="relative z-10 max-w-screen-2xl mx-auto page-gutter">
      <header class="mx-px px-6 sm:px-10 lg:px-14 pt-12 lg:pt-24 pb-10 md:pb-14 text-white">
        <div class="max-w-4xl">
          <h1 class="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            {{ $t('legal.cookies.title') }}
          </h1>
          <p class="text-lg md:text-xl text-gray-200 leading-relaxed">
            {{ $t('legal.cookies.subtitle') }}
          </p>
          <p class="text-sm text-gray-300 mt-6">
            {{ $t('legal.updated') }}: {{ $t('legal.cookies.date') }}
          </p>
        </div>
      </header>

      <article
        class="bg-white rounded-3xl shadow-2xl border-1 border-[#383E42] p-6 sm:p-10 lg:p-14 mb-12"
      >
        <span
          aria-hidden="true"
          data-motion="reading"
          style="transform: scaleX(0)"
          class="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-[3px] origin-left bg-[#f5a623] motion-reduce:hidden print:hidden"
        ></span>
        <p class="text-base text-gray-700 leading-relaxed">{{ $t('legal.cookies.intro') }}</p>

        <section class="mt-8">
          <h2 class="text-base font-bold text-[#383E42] mb-4">
            {{ $t('legal.cookies.table.title') }}
          </h2>

          <div class="overflow-x-auto border-1 border-[#383E42] rounded-xl">
            <table class="w-full min-w-[640px] text-left text-sm">
              <thead class="bg-[#383e42] text-white">
                <tr>
                  <th
                    v-for="(header, hIndex) in toStrings($tm('legal.cookies.table.headers'))"
                    :key="hIndex"
                    scope="col"
                    class="px-4 py-3 font-semibold"
                  >
                    {{ $rt(header) }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(row, rIndex) in toRows($tm('legal.cookies.table.rows'))"
                  :key="rIndex"
                  class="border-t border-gray-300"
                >
                  <td
                    v-for="(cell, cIndex) in row"
                    :key="cIndex"
                    class="px-4 py-3 align-top text-gray-700"
                    :class="{ 'font-semibold text-[#383E42] whitespace-nowrap': cIndex === 0 }"
                  >
                    {{ $rt(cell) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section
          v-for="(section, index) in toSections($tm('legal.cookies.sections'))"
          :key="index"
          :id="index === 0 ? 'nastaveni-cookies' : undefined"
          class="mt-10 scroll-mt-24"
        >
          <h2 class="text-xl md:text-2xl font-bold text-[#383E42] mb-4">
            {{ $rt(section.title) }}
          </h2>
          <p
            v-for="(paragraph, pIndex) in section.paragraphs"
            :key="pIndex"
            class="text-base text-gray-700 leading-relaxed mb-3"
          >
            {{ $rt(paragraph) }}
          </p>
        </section>

        <footer class="mt-12 pt-8 border-t border-gray-300">
          <h2 class="text-sm font-bold text-[#383E42] uppercase tracking-wide mb-3">
            {{ $t('legal.related') }}
          </h2>
          <router-link to="/Legal/GDPR" class="text-base text-[#383E42] underline font-semibold">
            {{ $t('legal.gdpr.title') }}
          </router-link>
        </footer>
      </article>
    </main>
  </div>
</template>
