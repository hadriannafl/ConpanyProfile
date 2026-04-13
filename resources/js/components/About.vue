<template>
  <section id="about" class="py-28 bg-slate-50 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
        <div>
          <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.about.tag }}</span>
          <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
            {{ t.about.headline1 }}<br/>
            <span class="text-teal-600">{{ t.about.headline2 }}</span><br/>
            {{ t.about.headline3 }}
          </h2>
        </div>
        <p class="text-slate-500 max-w-sm text-base leading-relaxed md:text-right">
          {{ t.about.sub }}
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-8 items-stretch mb-16">
        <!-- Identity card -->
        <div class="relative bg-slate-900 rounded-3xl p-10 overflow-hidden flex flex-col justify-between min-h-80">
          <div class="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20"
               style="background: radial-gradient(circle, #0d9488, transparent 70%); transform: translate(30%, -30%)"></div>
          <div class="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-10"
               style="background: radial-gradient(circle, #f43f5e, transparent 70%); transform: translate(-30%, 30%)"></div>

          <div class="relative">
            <div class="flex items-center gap-3 mb-8">
              <div class="w-14 h-14 rounded-2xl bg-white flex items-center justify-center shadow-xl shadow-teal-500/40 p-2">
                <img :src="logoUrl" alt="TSNO" class="w-full h-full object-contain"/>
              </div>
              <div>
                <div class="text-white font-black text-lg">PT Tri Solusi Neo Optima</div>
                <div class="text-teal-400 text-sm font-medium">{{ t.about.identity_sub }}</div>
              </div>
            </div>
            <p class="text-slate-300 text-lg leading-relaxed mb-8">{{ t.about.identity_desc }}</p>
          </div>

          <div class="relative">
            <p class="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">{{ t.about.certs_label }}</p>
            <div class="flex flex-wrap gap-2">
              <span v-for="cert in certs" :key="cert" class="px-3 py-1.5 rounded-lg bg-white/10 text-white/70 text-xs font-semibold border border-white/10">
                {{ cert }}
              </span>
            </div>
          </div>
        </div>

        <!-- Stats grid -->
        <div class="grid grid-cols-2 gap-4">
          <div class="rounded-3xl p-7 flex flex-col justify-between bg-teal-500">
            <div class="text-4xl mb-4">🏆</div>
            <div>
              <div class="text-4xl font-black text-white mb-1">80+</div>
              <div class="text-sm font-bold text-teal-100">{{ t.about.stat1_label }}</div>
              <div class="text-xs mt-1 text-teal-200">{{ t.about.stat1_sub }}</div>
            </div>
          </div>
          <div class="rounded-3xl p-7 flex flex-col justify-between bg-white border-2 border-slate-100">
            <div class="text-4xl mb-4">👥</div>
            <div>
              <div class="text-4xl font-black text-slate-900 mb-1">50+</div>
              <div class="text-sm font-bold text-slate-700">{{ t.about.stat2_label }}</div>
              <div class="text-xs mt-1 text-slate-400">{{ t.about.stat2_sub }}</div>
            </div>
          </div>
          <div class="rounded-3xl p-7 flex flex-col justify-between bg-white border-2 border-slate-100">
            <div class="text-4xl mb-4">⚡</div>
            <div>
              <div class="text-4xl font-black text-slate-900 mb-1">99.9%</div>
              <div class="text-sm font-bold text-slate-700">{{ t.about.stat3_label }}</div>
              <div class="text-xs mt-1 text-slate-400">{{ t.about.stat3_sub }}</div>
            </div>
          </div>
          <div class="rounded-3xl p-7 flex flex-col justify-between bg-rose-500">
            <div class="text-4xl mb-4">❤️</div>
            <div>
              <div class="text-4xl font-black text-white mb-1">97%</div>
              <div class="text-sm font-bold text-rose-100">{{ t.about.stat4_label }}</div>
              <div class="text-xs mt-1 text-rose-200">{{ t.about.stat4_sub }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Values -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div
          v-for="value in values"
          :key="value.title"
          class="group p-6 rounded-3xl bg-white border-2 border-slate-100 hover:border-teal-500 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-300 cursor-default"
        >
          <div :class="`w-12 h-12 rounded-2xl ${value.bg} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300`">
            {{ value.icon }}
          </div>
          <h3 class="font-black text-slate-800 mb-2">{{ value.title }}</h3>
          <p class="text-slate-500 text-sm leading-relaxed">{{ value.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();
const logoUrl = '/image/tsno_logo.png';

const certs = ['ISO 9001:2015', 'NPWP Aktif', 'SIUP', 'Kominfo', 'KADIN'];

const values = computed(() => [
  { icon: '🚀', title: t.value.about.v1_title, desc: t.value.about.v1_desc, bg: 'bg-teal-50' },
  { icon: '🎯', title: t.value.about.v2_title, desc: t.value.about.v2_desc, bg: 'bg-rose-50' },
  { icon: '🛡️', title: t.value.about.v3_title, desc: t.value.about.v3_desc, bg: 'bg-amber-50' },
  { icon: '🤝', title: t.value.about.v4_title, desc: t.value.about.v4_desc, bg: 'bg-indigo-50' },
]);
</script>
