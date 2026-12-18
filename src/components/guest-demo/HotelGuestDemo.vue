<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import i18n from '@/i18n'
import phoneTemplate from './guest-screen.html?raw'
import extendedFont from './demo-dm-ext.woff2?inline'
import latinFont from './demo-dm.woff2?inline'
import iconFont from './demo-icons.woff2?inline'
import './fonts.css'

const choices = [
  ['chat', 62861],
  ['order', 62774],
  ['massage', 62243],
  ['clean', 61841],
  ['trip', 62084],
]
const guidedPanels = ['cart', 'review', 'result', 'plan']

const phoneDocument = phoneTemplate
  .replace('__DEMO_ART_ORIGIN__', window.location.origin)
  .replace('__DEMO_EXT_FONT__', extendedFont)
  .replace('__DEMO_FONT__', latinFont)
  .replace('__DEMO_ICON_FONT__', iconFont)

const phone = ref(null)
const stage = ref(null)
const ready = ref(false)
const active = ref('')
const panel = ref('')
const enlarged = ref(false)
const version = ref(0)
const size = ref(0.75)
const hint = computed(() => {
  if (guidedPanels.includes(panel.value)) return `homepage.guestDemo.${panel.value}`
  if (active.value) return `homepage.guestDemo.scenarios.${active.value}.tip`
  return 'homepage.guestDemo.disclaimer'
})

function resizePhone() {
  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  const compact = matchMedia('(max-width: 729px)').matches
  const normal = compact
    ? Math.min(width * 0.84, 350, Math.max(250, ((height - 242) * 412) / 866))
    : Math.min(
        width * 0.368,
        405,
        Math.max(229, ((height - (height < 690 ? 135 : 166)) * 412) / 866),
      )
  const larger = Math.min(width - 28, compact ? 428 : Math.min(475, width * 0.41))
  size.value = (enlarged.value ? larger : normal) / 412
}

function receiveState(event) {
  if (event.origin !== 'null' || event.source !== phone.value?.contentWindow) return
  const { type, scene, panel: currentPanel } = event.data ?? {}
  if (type === 'otelapps-demo:ready') ready.value = true
  if (type === 'otelapps-demo:state') {
    active.value = choices.some(([id]) => id === scene) ? scene : ''
    panel.value = guidedPanels.includes(currentPanel) ? currentPanel : ''
  }
}

function choose(scene) {
  phone.value.contentWindow.postMessage({ type: 'otelapps-demo:choose', scene }, '*')
  showPhone()
}

function showPhone(resizing = false) {
  const box = stage.value.getBoundingClientRect()
  const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
  const visibleTop = Math.max(0, headerBottom)
  if (resizing || box.bottom > innerHeight || box.top < visibleTop) {
    stage.value.scrollIntoView({
      block: box.height > innerHeight - visibleTop - 20 ? 'start' : 'center',
      behavior: 'instant',
    })
  }
}

function reset() {
  ready.value = false
  panel.value = ''
  active.value = ''
  version.value++
}

async function toggleSize() {
  enlarged.value = !enlarged.value
  resizePhone()
  await nextTick()
  showPhone(true)
}

onMounted(() => {
  resizePhone()
  window.addEventListener('resize', resizePhone)
  window.addEventListener('message', receiveState)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', resizePhone)
  window.removeEventListener('message', receiveState)
})
</script>

<template>
  <section
    id="vyzkouset-aplikaci"
    class="demo"
    aria-labelledby="experience-title"
    :style="{ '--scene': size }"
  >
    <div class="ambient" aria-hidden="true"></div>
    <div class="columns">
      <div class="intro">
        <h2 id="experience-title">
          {{ $t('homepage.guestDemo.title') }}
          <span>{{ $t('homepage.guestDemo.accent') }}</span>
        </h2>
        <p class="lead" :class="{ 'show-tip': active }">
          {{ $t('homepage.guestDemo.lead') }}
        </p>
        <div class="choices" role="group" :aria-label="$t('homepage.guestDemo.scenarioGroup')">
          <button
            v-for="[id, icon] in choices"
            :key="id"
            type="button"
            :disabled="!ready"
            class="choice"
            :data-scene="id"
            :aria-pressed="active === id"
            @click="choose(id)"
          >
            <i class="glyph" aria-hidden="true">{{ String.fromCodePoint(icon) }}</i>
            <span class="label">{{ $t(`homepage.guestDemo.scenarios.${id}.label`) }}</span>
            <span class="short">{{ $t(`homepage.guestDemo.scenarios.${id}.short`) }}</span>
            <i class="arrow" aria-hidden="true">&#61747;</i>
          </button>
        </div>
        <p class="hint" :class="{ active }">
          <i aria-hidden="true">&#62361;</i><span role="status">{{ $t(hint) }}</span>
        </p>
        <p v-if="i18n.global.locale !== 'cs'" class="demo-language">
          {{ $t('homepage.guestDemo.language') }}
        </p>
      </div>
      <div class="stage">
        <div class="halo" aria-hidden="true">
          <div class="orbital"></div>
          <div class="gem a"></div>
          <div class="gem b"></div>
          <div class="gem c"></div>
        </div>
        <div ref="stage" class="phone-space">
          <div class="phone">
            <b aria-hidden="true"></b>
            <iframe
              :key="version"
              ref="phone"
              :title="$t('homepage.guestDemo.phone')"
              :srcdoc="phoneDocument"
              loading="lazy"
              sandbox="allow-scripts allow-forms"
            />
          </div>
        </div>
        <div class="tools">
          <button class="reset" type="button" :disabled="!ready" @click="reset">
            <i aria-hidden="true">&#62744;</i> {{ $t('homepage.guestDemo.reset') }}
          </button>
          <button class="expand" type="button" @click="toggleSize">
            <i aria-hidden="true">{{ String.fromCodePoint(enlarged ? 62090 : 62177) }}</i>
            {{ $t(enlarged ? 'homepage.guestDemo.shrink' : 'homepage.guestDemo.enlarge') }}
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.demo {
  --ink: #1b1832;
  --violet: #673cc6;
  --muted: #59576c;
  --w: 1150px;
  position: relative;
  isolation: isolate;
  overflow: clip;
  margin-inline: calc(50% - 50vw);
  scroll-margin-top: 70px;
  line-height: 1.3;
  font-family: 'DM Sans', system-ui, sans-serif;
  color: var(--ink);
  font-synthesis: none;
  -webkit-font-smoothing: antialiased;
}
* {
  box-sizing: border-box;
}
h2,
p {
  margin: 0;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  appearance: none;
  background: none;
  border: 0;
  cursor: pointer;
  color: inherit;
  padding: 0;
  touch-action: manipulation;
}
button:focus-visible,
iframe:focus-visible {
  outline: 3px solid #8055e4;
  outline-offset: 3px;
}
button:disabled {
  cursor: wait;
}
i {
  font: normal 21px/1 Ionicons;
  display: inline-flex;
  justify-content: center;
  align-items: center;
}
.columns {
  width: min(86%, var(--w));
  margin: auto;
  display: grid;
  grid-template-columns: minmax(0, 48fr) minmax(0, 52fr);
  align-items: center;
  padding: 68px 0;
  gap: 5%;
}
.intro {
  max-width: 535px;
}
h2 {
  font-size: clamp(45px, 4.75vw, 72px);
  letter-spacing: -0.063em;
  font-weight: 750;
  line-height: 1.04;
}
h2 span {
  color: var(--violet);
  display: block;
  background: linear-gradient(102deg, #5431ae, #8052d7 70%, #9460cf);
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
.lead {
  color: var(--muted);
  max-width: 425px;
  font-size: clamp(16px, 1.28vw, 19px);
  line-height: 1.55;
  margin-top: 21px;
  letter-spacing: -0.018em;
  text-wrap: pretty;
}
.choices {
  max-width: 445px;
  margin-top: 27px;
  display: grid;
  gap: 9px;
}
.choice {
  --tone: #6b3dc6;
  --tile: #eee7ff;
  display: flex;
  text-align: left;
  width: 100%;
  gap: 16px;
  border-radius: 18px;
  padding: 11px 19px 11px 12px;
  min-height: 66px;
  background: #ffffffde;
  border: 1px solid #e7e5ef;
  box-shadow:
    0 3px 8px #34216004,
    0 1px 2px #34216006;
  transition:
    border-color 0.25s,
    transform 0.25s,
    box-shadow 0.25s,
    background 0.25s;
}
.choice .glyph {
  height: 43px;
  width: 43px;
  display: grid;
  place-items: center;
  background: var(--tile);
  color: var(--tone);
  border-radius: 13px;
  flex: none;
  font-size: 23px;
}
.choice .label {
  flex: 1;
  font-weight: 650;
  letter-spacing: -0.018em;
  font-size: 17px;
}
.short {
  display: none;
}
.choice .arrow {
  color: #7e798f;
  font-size: 20px;
  transition: transform 0.25s;
}
.choice[data-scene='order'] {
  --tile: #fff0dd;
  --tone: #bc600e;
}
.choice[data-scene='massage'] {
  --tile: #fce7f1;
  --tone: #b24177;
}
.choice[data-scene='clean'] {
  --tile: #e0f5ef;
  --tone: #147e69;
}
.choice[data-scene='trip'] {
  --tile: #e5efff;
  --tone: #3266b7;
}
.choice[aria-pressed='true'] {
  background: #f7f3ff;
  border-color: #9e7af1;
  color: #4f2baa;
  box-shadow: 0 6px 17px #5e38c412;
}
.choice[aria-pressed='true'] .arrow {
  transform: translateX(3px);
  color: var(--violet);
}
@media (hover: hover) {
  .choice:hover {
    border-color: #b9a3e9;
    box-shadow: 0 6px 17px #5e38c40d;
    transform: translateX(4px);
  }
  .choice:hover .arrow {
    transform: translateX(4px);
    color: var(--violet);
  }
}
.hint {
  font-size: 14px;
  color: #656175;
  line-height: 1.45;
  max-width: 445px;
  margin-top: 19px;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  min-height: 41px;
}
.hint i {
  font-size: 18px;
  margin-top: 1px;
  color: var(--violet);
}
.demo-language {
  color: var(--muted);
  font-size: 13px;
  margin-top: 8px;
}
.stage {
  display: grid;
  place-items: center;
  position: relative;
  min-width: 0;
  isolation: isolate;
}
.ambient {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: -2;
  background:
    radial-gradient(ellipse 36% 65% at 78% 50%, #ddd4ff9c, transparent 100%),
    radial-gradient(ellipse 45% 40% at 97% 100%, #fff0e3aa, transparent 92%),
    linear-gradient(105deg, #fff 29%, #fcfbff 68%, #f9f7ff);
}
.halo {
  width: clamp(630px, 62vw, 970px);
  aspect-ratio: 1;
  position: absolute;
  z-index: -1;
  pointer-events: none;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background:
    radial-gradient(closest-side at 39% 57%, #bbaaffaa, #cbbeff3d 73%, transparent),
    radial-gradient(closest-side at 70% 65%, #ffbe9d8c, transparent),
    radial-gradient(closest-side at 60% 35%, #c3ddffaf, transparent);
}
.halo::before,
.halo::after,
.orbital {
  content: '';
  position: absolute;
  border-radius: 50%;
  inset: 10%;
  border: 1px solid #fff9;
  box-shadow: 0 1px 2px #6742a906;
}
.halo::after {
  inset: 18%;
  background: linear-gradient(133deg, #ffffff38, #ffffff02);
}
.orbital {
  inset: 2%;
  border-color: #9474db1c;
}
.gem {
  position: absolute;
  aspect-ratio: 1;
  border-radius: 50%;
  box-shadow:
    inset 0 0 0 1px #ffffff9c,
    inset -4px -7px 12px #5235d130,
    0 10px 25px #61329920;
  background:
    radial-gradient(circle at 28% 24%, white 2%, #fff8 11%, transparent 32%),
    linear-gradient(147deg, #e0d4ff 15%, #a78ceb 53%, #dab6fb 78%, #f7ecff);
}
.gem.a {
  width: 6.4%;
  top: 23%;
  right: 14%;
}
.gem.b {
  width: 4.3%;
  bottom: 24%;
  left: 13%;
  background:
    radial-gradient(circle at 28% 24%, white 2%, #fff8 11%, transparent 32%),
    linear-gradient(140deg, #fff0d1 5%, #f9ae62 59%, #fddeae);
  box-shadow:
    inset 0 0 0 1px #fff9,
    0 10px 24px #e7904a36;
}
.gem.c {
  width: 1.9%;
  bottom: 13%;
  right: 23%;
  background: linear-gradient(145deg, #ffffff, #cbb6ff);
}
.phone-space {
  width: calc(412px * var(--scene));
  height: calc(866px * var(--scene));
  position: relative;
}
.phone {
  width: 412px;
  height: 866px;
  position: absolute;
  inset: 0;
  transform: scale(var(--scene));
  transform-origin: top left;
  padding: 11px;
  border-radius: 65px;
  background: linear-gradient(
    115deg,
    #21212a,
    #a9a7ad 8%,
    #484452 16%,
    #dad8dd 43%,
    #302d37 72%,
    #86838e 90%,
    #22202a
  );
  box-shadow:
    inset 0 0 1px 1.5px #1c1c25,
    0 0 0 0.8px #211f2d,
    0 42px 70px -31px #32205270,
    0 11px 24px -12px #14102770;
}
.phone::before {
  content: '';
  position: absolute;
  inset: 3px;
  background: #0d0c11;
  border-radius: 62px;
  box-shadow: 0 0 1px 1px #f4f1fc6e;
}
.phone::after {
  content: '';
  position: absolute;
  height: 4px;
  width: 132px;
  background: #1b1725;
  bottom: 18px;
  left: 140px;
  border-radius: 6px;
  pointer-events: none;
}
.phone b {
  position: absolute;
  height: 63px;
  width: 4px;
  background: linear-gradient(#403f46, #9c99a1 6%, #46444f 90%, #22212a);
  left: -3px;
  top: 241px;
  border-radius: 3px 0 0 3px;
  box-shadow: 0 -79px #5c5963;
}
.phone b::after {
  content: '';
  position: absolute;
  top: -4px;
  left: 414px;
  height: 97px;
  width: 4px;
  border-radius: 0 3px 3px 0;
  background: inherit;
}
iframe {
  display: block;
  position: relative;
  width: 390px;
  height: 844px;
  border: 0;
  background: #f5f0ff;
  border-radius: 54px;
  overflow: hidden;
}
@media (min-width: 730px) and (max-height: 840px) {
  .columns {
    padding: 46px 0;
  }
  h2 {
    font-size: clamp(44px, min(4.8vw, 7.4vh), 63px);
  }
  .lead {
    margin-top: 15px;
    font-size: 16px;
  }
  .choices {
    margin-top: 19px;
    gap: 7px;
  }
  .choice {
    padding: 8px 16px 8px 10px;
    min-height: 55px;
  }
  .choice .glyph {
    width: 39px;
    height: 39px;
    font-size: 21px;
  }
  .hint {
    margin-top: 15px;
  }
}
@media (min-width: 730px) and (max-width: 1030px) {
  .columns {
    width: 90%;
    gap: 4%;
  }
  .choice .label {
    font-size: 16px;
  }
}
@media (min-width: 730px) and (max-width: 930px), (min-width: 730px) and (max-height: 690px) {
  .columns {
    padding: 30px 0;
  }
  h2 {
    font-size: clamp(36px, 5vw, 48px);
  }
  .lead {
    font-size: 15px;
    margin-top: 12px;
    line-height: 1.45;
  }
  .choices {
    margin-top: 18px;
    gap: 7px;
  }
  .choice {
    min-height: 49px;
    padding: 7px 12px 7px 8px;
    border-radius: 14px;
    gap: 10px;
  }
  .choice .glyph {
    width: 34px;
    height: 34px;
    font-size: 18px;
    border-radius: 10px;
  }
  .choice .label {
    font-size: 15px;
  }
  .hint {
    font-size: 13px;
    margin-top: 13px;
  }
  .halo {
    width: 65vw;
  }
}
@media (max-width: 729px) {
  .columns {
    width: 100%;
    grid-template-columns: 1fr;
    padding: 46px 0 30px;
    align-content: start;
    gap: 12px;
    min-height: 0;
  }
  .intro {
    margin: auto;
    text-align: center;
    max-width: 560px;
    width: 100%;
  }
  h2 {
    font-size: clamp(30px, 7vw, 43px);
    line-height: 1.08;
    padding: 0 10px;
  }
  h2 span {
    display: inline;
  }
  .lead {
    margin: 10px auto 0;
    padding: 0 18px;
    font-size: 15px;
    line-height: 1.4;
  }
  .choices {
    display: flex;
    justify-content: space-evenly;
    align-items: stretch;
    gap: 2px;
    margin: 11px auto 0;
    padding: 0 5px;
  }
  .choice {
    flex-direction: column;
    gap: 5px;
    background: none;
    min-height: 0;
    box-shadow: none;
    flex: 1;
    padding: 4px 1px;
    border-color: transparent;
    border-radius: 13px;
  }
  .choice .label,
  .choice .arrow {
    display: none;
  }
  .choice .short {
    font-size: clamp(11px, 3.1vw, 14px);
    font-weight: 650;
    display: block;
  }
  .choice .glyph {
    height: 39px;
    width: 39px;
    font-size: 21px;
  }
  .hint:not(.active) {
    font-size: 12px;
    padding-inline: 12px;
    margin: 8px auto 0;
    min-height: 0;
    justify-content: center;
  }
  .intro {
    display: flex;
    flex-direction: column;
  }
  .lead.show-tip {
    display: none;
  }
  .hint.active {
    display: block;
    font-size: 14px;
    padding: 0 16px;
    margin: 10px auto 0;
    min-height: 0;
    line-height: 1.4;
  }
  .choices {
    order: 1;
    width: 100%;
  }
  .hint i {
    display: none;
  }
  .hint.active span {
    display: block;
    text-wrap: pretty;
  }
  .stage {
    padding: 2px 0;
  }
  .halo {
    width: min(128vw, 740px);
  }
  .ambient {
    background:
      radial-gradient(ellipse 88% 57% at 53% 68%, #ded3ff 0%, transparent 97%),
      linear-gradient(140deg, #fff 30%, #ffefe7 100%);
  }
}
@media (max-width: 450px) {
  h2 span {
    display: block;
  }
  .lead {
    font-size: 14px;
    max-width: 350px;
  }
  .columns {
    padding-top: 36px;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .phone-space {
    animation: arrive 0.7s cubic-bezier(0.2, 0.82, 0.2, 1) both;
  }
  .intro {
    animation: arrive 0.5s ease-out both;
  }
  .gem.a {
    animation: float 8s ease-in-out infinite alternate;
  }
  .gem.b {
    animation: float 6s ease-in-out infinite alternate-reverse;
  }
}
@keyframes arrive {
  from {
    opacity: 0;
    translate: 0 11px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
@keyframes float {
  to {
    translate: 0 -11px;
  }
}

.tools {
  display: flex;
  justify-content: center;
  gap: 20px;
  align-items: center;
  position: relative;
  margin-top: 16px;
}
.tools button {
  min-height: 40px;
  display: flex;
  justify-content: center;
  gap: 7px;
  font-size: 14px;
  font-weight: 650;
  color: #4f4867;
}
.tools button:hover {
  color: var(--violet);
}
.tools i {
  font-size: 18px;
}
.phone-space {
  scroll-margin-block: 98px 12px;
}
.stage {
  align-content: center;
}
@media (max-width: 850px) {
  .tools {
    margin-top: 10px;
    gap: 15px;
  }
  .tools button {
    font-size: 13px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .choice,
  .arrow {
    transition: none;
  }
}
</style>
