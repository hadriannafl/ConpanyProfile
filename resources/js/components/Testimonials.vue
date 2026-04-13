<template>
  <section id="testimonials" class="py-28 bg-slate-50 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.testimonials.tag }}</span>
          <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
            {{ t.testimonials.headline1 }}<br/>
            {{ t.testimonials.headline2 }} <span class="text-rose-500">{{ t.testimonials.headline3 }}</span>
          </h2>
        </div>
        <div class="flex gap-8">
          <div v-for="(s, idx) in ratingStats" :key="idx" class="text-center">
            <div class="text-4xl font-black text-slate-900">{{ s.value }}</div>
            <div class="text-slate-500 text-xs font-semibold mt-1">{{ t.testimonials.rating_label[idx] }}</div>
          </div>
        </div>
      </div>

      <!-- Featured testimonial -->
      <div class="mb-5 relative rounded-3xl overflow-hidden bg-teal-600 p-10 lg:p-14">
        <div class="absolute top-0 right-0 w-80 h-80 rounded-full bg-white/5 -translate-y-16 translate-x-16"></div>
        <div class="absolute bottom-0 left-0 w-56 h-56 rounded-full bg-black/10 translate-y-16 -translate-x-16"></div>
        <div class="relative max-w-3xl">
          <svg class="w-12 h-12 text-teal-300/50 mb-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <p class="text-white text-xl lg:text-2xl leading-relaxed font-medium mb-8">
            {{ t.testimonials.featured_text }}
          </p>
          <div class="flex flex-col sm:flex-row sm:items-center gap-4">
            <div class="flex items-center gap-4">
              <div class="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white font-black text-xl">B</div>
              <div>
                <div class="text-white font-black text-lg">{{ t.testimonials.featured_name }}</div>
                <div class="text-teal-200 text-sm">{{ t.testimonials.featured_role }}</div>
              </div>
            </div>
            <div class="sm:ml-auto flex gap-1">
              <svg v-for="i in 5" :key="i" class="w-5 h-5 text-amber-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
        <div
          v-for="(item, idx) in testimonialItems"
          :key="item.name"
          class="bg-white rounded-3xl p-7 border-2 border-slate-100 hover:border-teal-500 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/10 hover:-translate-y-1"
        >
          <div class="flex gap-1 mb-5">
            <svg v-for="i in 5" :key="i" class="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
          </div>
          <p class="text-slate-600 text-sm leading-relaxed mb-6">"{{ item.text }}"</p>
          <div class="flex items-center gap-3 pt-5 border-t-2 border-slate-50">
            <div :class="`w-11 h-11 rounded-2xl bg-gradient-to-br ${gradients[idx]} flex items-center justify-center text-white font-black text-lg shadow-lg`">
              {{ item.name[0] }}
            </div>
            <div>
              <div class="font-black text-slate-800 text-sm">{{ item.name }}</div>
              <div class="text-slate-400 text-xs">{{ item.role }} · {{ item.company }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Client logos -->
      <div class="border-t-2 border-slate-200 pt-14">
        <p class="text-center text-slate-400 text-sm font-semibold uppercase tracking-widest mb-10">{{ t.testimonials.clients_label }}</p>
        <div class="flex flex-wrap justify-center items-center gap-6">
          <div
            v-for="brand in brands"
            :key="brand.name"
            class="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-white border-2 border-slate-100 hover:border-teal-500 hover:shadow-lg transition-all duration-300 cursor-default group"
          >
            <div :class="`w-8 h-8 rounded-xl bg-gradient-to-br ${brand.color} flex items-center justify-center text-white text-xs font-black`">{{ brand.abbr }}</div>
            <span class="text-slate-600 font-bold text-sm group-hover:text-teal-600 transition-colors duration-200">{{ brand.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();

const ratingStats = [{ value: '4.8★' }, { value: '97%' }, { value: '80+' }];

const gradients = [
  'from-teal-400 to-teal-600',
  'from-indigo-400 to-indigo-600',
  'from-amber-400 to-orange-600',
  'from-rose-400 to-rose-600',
  'from-emerald-400 to-emerald-600',
];

const testimonialItems = computed(() => t.value.testimonials.items);

const brands = [
  { name: 'Pemda Kabupaten', abbr: 'PK', color: 'from-blue-500 to-blue-700' },
  { name: 'BUMN Energi', abbr: 'BE', color: 'from-emerald-500 to-emerald-700' },
  { name: 'Bank Daerah', abbr: 'BD', color: 'from-teal-500 to-teal-700' },
  { name: 'RS Pemerintah', abbr: 'RS', color: 'from-rose-500 to-rose-700' },
  { name: 'Kementerian', abbr: 'KM', color: 'from-amber-500 to-amber-700' },
  { name: 'Swasta Nasional', abbr: 'SN', color: 'from-indigo-500 to-indigo-700' },
];
</script>
