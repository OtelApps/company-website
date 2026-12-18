<template>
  <div aria-hidden="true" data-motion="spread" class="isolate mt-8 flex w-fit -space-x-5">
    <div
      v-for="tone in [
        'bg-[#51595e] text-white/60',
        'bg-[#f5a623] text-[#383e42]',
        'bg-[#737f84] text-white/75',
      ]"
      :key="tone"
      :class="tone"
      class="relative aspect-[1.6] w-20 rounded-lg border border-white/40 shadow-sm sm:w-24"
    >
      <span class="absolute left-3 top-3 h-1 w-4 rounded-full bg-current"></span>
      <span class="material-symbols-outlined absolute right-2 bottom-2">contactless</span>
    </div>
  </div>
</template>
