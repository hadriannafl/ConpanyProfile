<template>
  <section id="services" class="py-28 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="max-w-2xl mb-20">
        <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.services.tag }}</span>
        <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-6">
          {{ t.services.headline1 }}<br/>
          <span class="text-rose-500">{{ t.services.headline2 }}</span>
        </h2>
        <p class="text-slate-500 text-lg leading-relaxed">{{ t.services.sub }}</p>
      </div>

      <!-- Services list -->
      <div class="space-y-4">
        <div
          v-for="(service, idx) in services"
          :key="idx"
          class="group relative flex flex-col md:flex-row md:items-center gap-6 p-7 rounded-3xl border-2 border-slate-100 hover:border-teal-500 bg-white hover:bg-slate-50 transition-all duration-300 cursor-default"
          @mouseenter="activeService = idx"
          @mouseleave="activeService = null"
        >
          <div class="flex-shrink-0">
            <div :class="[
              'w-16 h-16 rounded-2xl flex items-center justify-center font-black text-xl transition-all duration-300',
              activeService === idx ? `${service.activeBg} text-white shadow-lg ${service.shadow}` : 'bg-slate-100 text-slate-400'
            ]">
              {{ String(idx + 1).padStart(2, '0') }}
            </div>
          </div>

          <div :class="[
            'flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300',
            activeService === idx ? service.iconBg : 'bg-slate-50'
          ]">
            {{ service.icon }}
          </div>

          <div class="flex-1 min-w-0">
            <h3 class="text-xl font-black text-slate-900 mb-2">{{ service.title }}</h3>
            <p class="text-slate-500 text-sm leading-relaxed">{{ service.desc }}</p>
          </div>

          <div class="flex flex-wrap gap-2 md:w-72">
            <span
              v-for="tag in service.tags"
              :key="tag"
              :class="[
                'px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-300',
                activeService === idx ? `${service.tagBg} ${service.tagText}` : 'bg-slate-100 text-slate-500'
              ]"
            >{{ tag }}</span>
          </div>

          <div :class="[
            'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300',
            activeService === idx ? 'bg-teal-500 text-white' : 'bg-slate-100 text-slate-400'
          ]">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- CTA strip -->
      <div class="mt-12 p-8 rounded-3xl bg-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p class="text-white font-black text-2xl mb-1">{{ t.services.cta_text }}</p>
          <p class="text-slate-400 text-sm">{{ t.services.cta_sub }}</p>
        </div>
        <a href="#contact" @click.prevent="scrollTo('#contact')"
           class="flex-shrink-0 px-8 py-4 rounded-2xl bg-teal-500 text-white font-bold hover:bg-teal-400 transition-colors duration-200 shadow-lg shadow-teal-500/20">
          {{ t.services.cta_btn }}
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();
const activeService = ref(null);

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const styles = [
  { activeBg: 'bg-teal-500', shadow: 'shadow-teal-500/30', iconBg: 'bg-teal-50', tagBg: 'bg-teal-50', tagText: 'text-teal-700' },
  { activeBg: 'bg-indigo-500', shadow: 'shadow-indigo-500/30', iconBg: 'bg-indigo-50', tagBg: 'bg-indigo-50', tagText: 'text-indigo-700' },
  { activeBg: 'bg-rose-500', shadow: 'shadow-rose-500/30', iconBg: 'bg-rose-50', tagBg: 'bg-rose-50', tagText: 'text-rose-700' },
  { activeBg: 'bg-amber-500', shadow: 'shadow-amber-500/30', iconBg: 'bg-amber-50', tagBg: 'bg-amber-50', tagText: 'text-amber-700' },
  { activeBg: 'bg-slate-700', shadow: 'shadow-slate-500/30', iconBg: 'bg-slate-100', tagBg: 'bg-slate-100', tagText: 'text-slate-700' },
  { activeBg: 'bg-emerald-500', shadow: 'shadow-emerald-500/30', iconBg: 'bg-emerald-50', tagBg: 'bg-emerald-50', tagText: 'text-emerald-700' },
];
const icons = ['🖥️', '💻', '📱', '☁️', '🔒', '🤝'];

const services = computed(() =>
  t.value.services.items.map((item, idx) => ({
    ...item,
    icon: icons[idx],
    ...styles[idx],
  }))
);
</script>
