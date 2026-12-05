<script setup lang="ts">
const principles = [
  { id: 'create', title: 'Создаём.', text: 'Особенное рождается из личного.', alt: 'Эскизы замка в раскрытом блокноте, карандаш и письмо с печатью' },
  { id: 'experience', title: 'Проживаем.', text: 'Настоящие эмоции.', alt: 'В руках — напечатанные семейные фотографии' },
  { id: 'preserve', title: 'Сохраняем.', text: 'Воспоминания, которые остаются.', alt: 'Фотокнига в зелёной обложке, лента и отпечатки' },
]
</script>

<template>
  <section id="philosophy" class="philosophy" aria-labelledby="philosophy-title">
    <div class="home-container" data-editorial-reveal>
      <div class="philosophy__intro">
        <p class="philosophy__kicker">The Art of Moments</p>
        <h2 id="philosophy-title">У каждого момента <em>своя история.</em></h2>
      </div>
      <div class="philosophy__principles">
        <article v-for="principle in principles" :key="principle.id" class="philosophy__principle" :class="`philosophy__principle--${principle.id}`">
          <div class="philosophy__words">
            <h3>{{ principle.title }}</h3>
            <p>{{ principle.text }}</p>
          </div>
          <img
            class="philosophy__object"
            :src="`/images/pages/home/philosophy/${principle.id}.webp`"
            :alt="principle.alt"
            width="1448"
            height="1086"
            loading="lazy"
            decoding="async"
          />
        </article>
      </div>
      <div class="philosophy__end">
        <div class="philosophy__ornament" aria-hidden="true"><BrandMark /></div>
        <p>Искусство создавать особенные моменты.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.philosophy {
  padding-block: clamp(2.75rem, 5.25vw, 5.5rem) clamp(2.8rem, 4.7vw, 5rem);
  background: radial-gradient(ellipse at 24% 56%, rgb(216 183 125 / 10%), transparent 47%),
    radial-gradient(ellipse at 75% 61%, rgb(199 169 175 / 9%), transparent 48%);
}
.philosophy__intro, .philosophy__end { text-align: center; }
.philosophy__kicker, .philosophy__ornament {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: .85rem;
}
.philosophy__kicker {
  color: var(--home-lavender);
  font: 600 .74rem / 1.5 var(--font-sans);
  text-transform: uppercase;
  letter-spacing: .21em;
}
.philosophy__kicker::before, .philosophy__kicker::after,
.philosophy__ornament::before, .philosophy__ornament::after {
  content: '';
  width: clamp(1.4rem, 4vw, 4rem);
  border-top: 1px solid var(--home-gold);
}
.philosophy h2 {
  margin: .65rem auto 0;
  font: 400 clamp(2.05rem, 4.9vw, 4.45rem) / 1.04 var(--font-serif);
  letter-spacing: -.052em;
}
.philosophy h2 em { display: block; color: var(--home-lavender); }
.philosophy__principles {
  display: grid;
  grid-template-columns: 3fr 4fr 3fr;
  align-items: start;
  margin-block: clamp(1.6rem, 2.8vw, 2.7rem) 1rem;
}
.philosophy__principle { min-width: 0; }
.philosophy__words { width: fit-content; margin: 0 auto; }
.philosophy__words h3 {
  font: 400 clamp(1.65rem, 3.05vw, 3.05rem) / 1.08 var(--font-serif);
  letter-spacing: -.038em;
}
.philosophy__words p {
  max-width: 23ch;
  margin-top: .45rem;
  color: var(--home-muted);
  font-size: clamp(.95rem, 1.22vw, 1.13rem);
  line-height: 1.45;
}
.philosophy__object {
  width: 100%;
  height: auto;
  filter: drop-shadow(0 .65rem .65rem rgb(96 67 50 / 12%));
}
.philosophy__principle:not(.philosophy__principle--experience) .philosophy__object { margin-top: .65rem; }
.philosophy__principle--experience {
  display: flex;
  flex-direction: column-reverse;
  text-align: center;
}
.philosophy__principle--experience .philosophy__words h3 { color: var(--home-lavender); font-style: italic; }
.philosophy__principle--experience .philosophy__object {
  mask-image: linear-gradient(to top, transparent, #000 16%);
}
.philosophy__end { margin-top: clamp(1.25rem, 2vw, 2.1rem); }
.philosophy__ornament { color: var(--home-gold); }
.philosophy__ornament svg { width: 1.05rem; height: 1.05rem; }
.philosophy__end p {
  margin-top: .65rem;
  font: italic 400 clamp(1.075rem, 1.6vw, 1.45rem) / 1.35 var(--font-serif);
}
@media (max-width: 47.99rem) {
  .philosophy__principles { display: grid; grid-template-columns: 1fr; gap: clamp(.8rem, 3vw, 1.6rem); }
  .philosophy__principle {
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    align-items: center;
    gap: .65rem;
  }
  .philosophy__object { order: -1; }
  .philosophy__words { width: auto; margin: 0; }
  .philosophy__words h3 { font-size: clamp(1.4rem, 5.6vw, 2.25rem); }
  .philosophy__words p { font-size: clamp(.9rem, 3.4vw, 1.05rem); }
  .philosophy__principle:not(.philosophy__principle--experience) .philosophy__object { margin: 0; }
  .philosophy__principle--experience { grid-template-columns: 1fr 1.05fr; text-align: right; }
  .philosophy__principle--experience .philosophy__object { order: 1; }
}
</style>
