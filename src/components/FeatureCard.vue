<script setup>
import { ref } from 'vue'

defineProps({
  id: { type: String, required: true },
  icon: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  detail: { type: String, required: true },
})

const expanded = ref(false)

function toggle(card) {
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    // Start at the current title position, including when a click reverses the transition.
    const current = card.querySelector('.feature-copy [aria-hidden="false"]')
    const next = card.querySelector('.feature-copy [aria-hidden="true"]')
    next.getAnimations().forEach((animation) => animation.cancel())
    const offset = current.getBoundingClientRect().top - next.getBoundingClientRect().top
    next.animate([{ transform: `translateY(${offset}px)` }, { transform: 'none' }], {
      delay: 70,
      fill: 'backwards',
      duration: 260,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    })
  }
  expanded.value = !expanded.value
}
</script>

<template>
  <button
    type="button"
    class="feature"
    :aria-label="title"
    :aria-describedby="`${id}-${expanded ? 'detail' : 'description'}`"
    :aria-expanded="expanded"
    @click="toggle($event.currentTarget)"
  >
    <span class="feature-icon material-symbols-outlined" aria-hidden="true">{{ icon }}</span>
    <span class="feature-copy">
      <span v-for="(text, part) in { description, detail }" :key="part" :aria-hidden="expanded !== (part === 'detail')">
        <strong class="block text-base leading-tight xl:text-lg">{{ title }}</strong>
        <span :id="`${id}-${part}`" class="feature-text">{{ text }}</span>
      </span>
    </span>
    <span class="feature-toggle" aria-hidden="true"></span>
  </button>
</template>

<style scoped>
.feature {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(10px, 1vw, 16px);
  padding: 0.75rem clamp(14px, 1.25vw, 22px);
  text-align: left;
  cursor: pointer;
  border-radius: 16px;
  color: #111827;
  background: white;
  border: 1px solid #e6e5e1;
  box-shadow: 0 2px 4px #11182706;
}

.feature:focus-visible {
  outline: 3px solid #9a4c00;
  outline-offset: 3px;
}

.feature-icon,
.feature-toggle {
  display: grid;
  place-items: center;
  height: 24px;
  aspect-ratio: 1;
  border-radius: 50%;
  color: #536071;
}

.feature-icon {
  height: clamp(36px, 3vw, 46px);
  background: #fff1d9;
  color: #904600;
  border-radius: 12px;
}

.feature-toggle::before,
.feature-toggle::after {
  content: '';
  grid-area: 1 / 1;
  width: 13px;
  height: 2px;
  border-radius: 2px;
  background: currentColor;
}

.feature[aria-expanded='false'] .feature-toggle::after {
  transform: rotate(90deg);
}

.feature-copy {
  display: grid;
  align-items: center;
  overflow-wrap: anywhere;
}

.feature-text {
  display: block;
  margin-top: 5px;
  font-size: 0.9375rem;
  line-height: 1.4;
  color: #536071;
  text-wrap: pretty;
}

/* Both texts size the same cell so toggling never moves the next card. */
.feature-copy > span {
  grid-area: 1 / 1;
}

.feature-copy [aria-hidden='true'] strong {
  visibility: hidden;
}

.feature-copy [aria-hidden='true'] .feature-text {
  opacity: 0;
  visibility: hidden;
}

.feature[aria-expanded='true'],
.feature:focus-visible {
  border-color: #ef9c16;
  background: #fff8eb;
  box-shadow: 0 6px 18px #80450014;
}

.feature[aria-expanded='true'] .feature-icon,
.feature:focus-visible .feature-icon {
  background: #ffb12b;
  color: #172131;
}

@media (hover: hover) {
  .feature:hover {
    background: #172131;
    border-color: #172131;
    color: white;
    box-shadow: 0 12px 24px -8px #11182755;
  }

  .feature:hover :is(.feature-icon, .feature-toggle) {
    background: #ffb12b;
    color: #172131;
  }

  .feature:hover .feature-text {
    color: #edf0f5;
  }
}

@media (min-width: 64rem) {
  .feature {
    min-height: 7.125rem;
  }
}

@media (min-width: 64rem) and (max-width: 79.99rem) {
  .feature-text {
    font-size: 0.875rem;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .feature,
  .feature-icon,
  .feature-toggle,
  .feature-toggle::after {
    transition:
      color 180ms,
      background-color 180ms,
      border-color 180ms,
      box-shadow 180ms,
      transform 180ms;
  }

  .feature-text {
    transition:
      color 180ms,
      opacity 210ms ease-out 100ms,
      transform 230ms ease-out 100ms;
  }

  .feature-copy [aria-hidden='true'] .feature-text {
    transform: translateY(6px);
    transition:
      opacity 100ms ease-out,
      transform 100ms ease-in,
      visibility 0s 100ms;
  }

  @media (hover: hover) {
    .feature:hover .feature-icon {
      transform: scale(1.1) rotate(-6deg);
    }
  }
}
</style>
