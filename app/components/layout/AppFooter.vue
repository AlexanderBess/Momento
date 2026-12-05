<script setup lang="ts">
import { AtSign, MapPin, Phone, Send } from '@lucide/vue'
import { brand } from '~/config/brand'
import { worlds } from '~/config/homeWorlds'
import { aboutLink, cartLink, legalLinks } from '~/config/navigation'

const { contacts, legal } = brand
const year = new Date().getFullYear()
const availableWorlds = worlds.filter(({ service }) => service.availability === 'available')
const socialLinks = brand.socials.filter(({ network, url }) => url && ['telegram', 'vk', 'max'].includes(network))
const phoneHref = contacts.phone ? `tel:${contacts.phone.replace(/[^\d+]/g, '')}` : null
const commonHandle = socialLinks[0]?.handle
const sameHandle = Boolean(commonHandle && socialLinks.every(({ handle }) => handle === commonHandle))
const legalLine = [legal.companyName, legal.inn && `ИНН ${legal.inn}`, legal.ogrn && `ОГРН ${legal.ogrn}`].filter(Boolean).join(' · ')
const { openContact } = useContactPanel()
const { openDrawer } = useSelection()
</script>

<template>
  <footer class="signature-footer">
    <div class="container-page">
      <div class="signature-footer__grid">
        <div class="signature-footer__brand">
          <AppLogo footer />
          <p class="signature-footer__philosophy">{{ brand.tagline }}</p>
          <p class="signature-footer__location"><MapPin aria-hidden="true" /> {{ brand.region }}</p>
        </div>
        <nav class="signature-footer__column" aria-label="Направления">
          <h2>Направления</h2>
          <ul>
            <li v-for="{ service } in availableWorlds" :key="service.slug">
              <NuxtLink :to="service.href">{{ service.title }}</NuxtLink>
            </li>
          </ul>
        </nav>
        <nav class="signature-footer__column" aria-label="Студия">
          <h2>{{ brand.name }}</h2>
          <ul>
            <li><NuxtLink :to="aboutLink.to">{{ aboutLink.label }}</NuxtLink></li>
            <li><button type="button" aria-haspopup="dialog" @click="openContact()">Контакты</button></li>
            <li><button type="button" aria-haspopup="dialog" @click="openDrawer">{{ cartLink.label }}</button></li>
          </ul>
        </nav>
        <section class="signature-footer__contacts signature-footer__column" aria-labelledby="footer-contacts">
          <h2 id="footer-contacts">На связи</h2>
          <address>
            <a v-if="phoneHref" :href="phoneHref"><Phone aria-hidden="true" /> {{ contacts.phone }}</a>
            <a v-if="contacts.email" :href="`mailto:${contacts.email}`">{{ contacts.email }}</a>
            <span v-if="sameHandle" class="signature-footer__handle"><AtSign aria-hidden="true" /> {{ commonHandle }}</span>
            <span v-if="contacts.city">{{ contacts.city }}</span>
            <span v-if="contacts.workingHours">{{ contacts.workingHours }}</span>
          </address>
          <ul class="signature-footer__socials">
            <li v-for="social in socialLinks" :key="social.network">
              <a :href="social.url!" target="_blank" rel="noopener noreferrer">
                <Send v-if="social.network === 'telegram'" class="size-3.5" aria-hidden="true" />
                <span v-if="social.network === 'vk'" aria-hidden="true" class="text-xs font-bold">VK</span>
                {{ social.label }}
              </a>
            </li>
          </ul>
        </section>
      </div>
      <div class="signature-footer__legal">
        <p>© {{ brand.name }} {{ year }}<template v-if="legalLine"> · {{ legalLine }}</template></p>
        <NuxtLink v-for="link in legalLinks" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.signature-footer {
  background: var(--signature-plum);
  color: var(--signature-ivory);
  --color-focus: var(--signature-gold);
  font-size: .9rem;
}
.signature-footer__grid {
  display: grid; grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 1.65rem .9rem; padding-block: clamp(2.25rem, 4.2vw, 4.25rem);
}
.signature-footer__brand, .signature-footer__contacts { grid-column: 1 / -1; }
.signature-footer__philosophy {
  margin: .9rem 0; font: italic 400 1.05rem/1.5 var(--font-serif); color: #e8dce6;
}
.signature-footer__location, .signature-footer address a, .signature-footer__handle {
  display: flex; align-items: center; gap: .6rem;
}
.signature-footer__location svg, .signature-footer address svg {
  width: 1.05rem; height: 1.05rem; color: var(--signature-gold);
}
.signature-footer h2 {
  color: var(--signature-gold);
  font: 500 clamp(1.1rem, 1.5vw, 1.4rem)/1.35 var(--font-serif); margin-bottom: .35rem;
}
.signature-footer address { display: grid; font-style: normal; gap: .1rem; }
.signature-footer__handle { min-height: 32px; }
.signature-footer li :is(a,button), .signature-footer address a, .signature-footer__legal a {
  display: inline-flex; align-items: center; min-height: 44px;
}
.signature-footer :is(a,button):hover { text-decoration: underline; text-underline-offset: .25em; }
.signature-footer__socials { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: .6rem; }
.signature-footer__socials a {
  justify-content: center; gap: .4rem; border: 1px solid #a893a4;
  border-radius: 2rem; padding: .25rem .8rem; font-size: .75rem;
}
.signature-footer__legal {
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center;
  border-top: 1px solid #786877; gap: .15rem 2rem;
  padding-block: 1rem; font-size: .77rem; color: #e8dce6;
}
@media (min-width: 1024px) {
  .signature-footer__grid { grid-template-columns: 1.3fr .86fr .77fr 1fr; gap: 0; }
  .signature-footer__brand, .signature-footer__contacts { grid-column: auto; }
  .signature-footer__column {
    border-left: 1px solid #786877; padding-inline: clamp(1.25rem, 2.5vw, 2.75rem) .75rem;
  }
}
</style>
