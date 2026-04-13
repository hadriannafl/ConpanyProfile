<template>
  <footer class="bg-slate-900 overflow-hidden">
    <div class="h-1 bg-gradient-to-r from-teal-500 via-rose-500 to-amber-500"></div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">

        <!-- Brand (2 cols) -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-12 h-12 rounded-2xl bg-white flex items-center justify-center p-1.5 flex-shrink-0">
              <img :src="logoUrl" alt="TSNO" class="w-full h-full object-contain"/>
            </div>
            <div>
              <div class="text-white font-black">Tri Solusi Neo Optima</div>
              <div class="text-slate-500 text-xs">PT. Solusi Digital Terpercaya</div>
            </div>
          </div>

          <p class="text-slate-400 text-sm leading-relaxed mb-4 max-w-xs">{{ t.footer.tagline }}</p>
          <p class="text-slate-600 text-xs mb-6">{{ t.footer.nib_label }}<br/>NIB: 0123456789</p>

          <div class="space-y-2 mb-6">
            <div class="flex items-start gap-2 text-slate-400 text-xs">
              <span class="mt-0.5">📍</span>
              <span>{{ t.footer.address }}</span>
            </div>
            <div class="flex items-center gap-2 text-slate-400 text-xs">
              <span>✉️</span>
              <span>info@trisolusineoptima.co.id</span>
            </div>
          </div>

          <div class="flex gap-2">
            <a v-for="social in socials" :key="social.label" href="#" :title="social.label"
               :class="`w-10 h-10 rounded-2xl flex items-center justify-center text-slate-400 text-sm font-bold transition-all duration-200 ${social.hover}`">
              {{ social.icon }}
            </a>
          </div>
        </div>

        <!-- Link columns -->
        <div v-for="colKey in ['services', 'company', 'support']" :key="colKey" class="lg:col-span-1">
          <h4 class="text-white font-black text-sm mb-5 uppercase tracking-wider">{{ t.footer.links[colKey].title }}</h4>
          <ul class="space-y-3">
            <li v-for="link in t.footer.links[colKey].items" :key="link">
              <a href="#" class="text-slate-400 text-sm hover:text-teal-400 transition-colors duration-200 flex items-center gap-1.5 group">
                <span class="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-teal-400 transition-colors duration-200 flex-shrink-0"></span>
                {{ link }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Newsletter -->
      <div class="mb-10 p-6 lg:p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col lg:flex-row items-center gap-6">
        <div class="flex-1">
          <h4 class="text-white font-black mb-1">{{ t.footer.newsletter_title }}</h4>
          <p class="text-slate-400 text-sm">{{ t.footer.newsletter_sub }}</p>
        </div>
        <div class="flex gap-3 w-full lg:w-auto">
          <input v-model="email" type="email" :placeholder="t.footer.subscribe_ph"
            class="flex-1 lg:w-64 px-4 py-3 rounded-2xl bg-white/5 border-2 border-white/10 text-white placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors duration-200 text-sm"/>
          <button @click="subscribe"
            class="px-6 py-3 rounded-2xl bg-teal-500 text-white text-sm font-bold hover:bg-teal-400 transition-colors duration-200 whitespace-nowrap">
            {{ t.footer.subscribe }}
          </button>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="flex gap-1">
            <div class="w-2 h-2 rounded-full bg-teal-500"></div>
            <div class="w-2 h-2 rounded-full bg-rose-500"></div>
            <div class="w-2 h-2 rounded-full bg-amber-500"></div>
          </div>
          <p class="text-slate-500 text-sm">{{ copyright }}</p>
        </div>
        <div class="flex flex-wrap gap-6">
          <a v-for="link in t.footer.legal" :key="link" href="#"
             class="text-slate-500 hover:text-slate-300 text-xs font-medium transition-colors duration-200">
            {{ link }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();
const logoUrl = '/image/tsno_logo.png';
const email = ref('');

const copyright = computed(() =>
  t.value.footer.copyright.replace('{year}', new Date().getFullYear())
);

const socials = [
  { icon: '𝕏', label: 'Twitter/X', hover: 'bg-white/5 hover:bg-slate-700 hover:text-white' },
  { icon: 'in', label: 'LinkedIn', hover: 'bg-white/5 hover:bg-blue-700 hover:text-white' },
  { icon: 'ig', label: 'Instagram', hover: 'bg-white/5 hover:bg-rose-500 hover:text-white' },
  { icon: 'yt', label: 'YouTube', hover: 'bg-white/5 hover:bg-red-600 hover:text-white' },
];

const subscribe = () => {
  if (email.value) {
    const msg = t.value.footer.subscribe_msg.replace('{email}', email.value);
    alert(msg);
    email.value = '';
  }
};
</script>
