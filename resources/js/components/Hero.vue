<template>
  <section id="hero" class="relative min-h-screen flex items-center overflow-hidden bg-slate-900">

    <!-- Background -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
      <div class="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-20"
           style="background: radial-gradient(circle, #0d9488, transparent 70%); transform: translate(30%, -30%)"></div>
      <div class="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-15"
           style="background: radial-gradient(circle, #f43f5e, transparent 70%); transform: translate(-30%, 30%)"></div>
      <div class="absolute top-1/2 left-1/3 w-[400px] h-[400px] rounded-full opacity-10"
           style="background: radial-gradient(circle, #f59e0b, transparent 70%); transform: translate(-50%, -50%)"></div>
      <div class="absolute inset-0 noise-bg opacity-10"></div>
    </div>

    <div class="relative max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20">
      <div class="grid lg:grid-cols-5 gap-12 items-center">

        <!-- Left content -->
        <div class="lg:col-span-3">
          <div class="inline-flex items-center gap-3 mb-10">
            <div class="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-bold uppercase tracking-widest">
              <span class="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"></span>
              {{ t.hero.badge }}
            </div>
          </div>

          <h1 class="text-5xl lg:text-7xl font-black text-white leading-[1.05] mb-8">
            <span>{{ t.hero.headline1 }}</span>
            <span class="block">
              <span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #2dd4bf, #34d399);">{{ t.hero.headline2 }}</span>
            </span>
            <span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #fb7185, #f97316);">{{ t.hero.headline3 }}</span>
          </h1>

          <p class="text-slate-400 text-lg leading-relaxed mb-10 max-w-lg">
            <span class="font-bold text-white">PT Tri Solusi Neo Optima</span>
            {{ t.hero.description }}
          </p>

          <div class="flex flex-wrap gap-4 mb-14">
            <a href="#contact" @click.prevent="scrollTo('#contact')"
               class="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-teal-500 text-white font-bold text-sm hover:bg-teal-400 transition-all duration-200 shadow-2xl shadow-teal-500/30">
              {{ t.hero.cta_primary }}
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
            <a href="#portfolio" @click.prevent="scrollTo('#portfolio')"
               class="flex items-center gap-2 px-8 py-4 rounded-2xl border border-white/20 text-white font-bold text-sm hover:border-white/40 hover:bg-white/5 transition-all duration-200 backdrop-blur-sm">
              {{ t.hero.cta_secondary }}
            </a>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-8">
            <div>
              <div class="flex items-end gap-1 mb-1">
                <span class="text-4xl font-black text-white">80</span>
                <span class="text-teal-400 font-bold text-xl mb-1">+</span>
              </div>
              <div class="text-slate-500 text-xs font-medium uppercase tracking-wider">{{ t.hero.stat1_label }}</div>
            </div>
            <div>
              <div class="flex items-end gap-1 mb-1">
                <span class="text-4xl font-black text-white">6</span>
                <span class="text-teal-400 font-bold text-xl mb-1">{{ lang === 'en' ? 'Yrs' : 'Thn' }}</span>
              </div>
              <div class="text-slate-500 text-xs font-medium uppercase tracking-wider">{{ t.hero.stat2_label }}</div>
            </div>
            <div>
              <div class="flex items-end gap-1 mb-1">
                <span class="text-4xl font-black text-white">97</span>
                <span class="text-teal-400 font-bold text-xl mb-1">%</span>
              </div>
              <div class="text-slate-500 text-xs font-medium uppercase tracking-wider">{{ t.hero.stat3_label }}</div>
            </div>
          </div>
        </div>

        <!-- Right visual cards -->
        <div class="hidden lg:block lg:col-span-2">
          <div class="relative space-y-4">

            <!-- Card 1 - Company ID -->
            <div class="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 hover:border-teal-500/30 transition-colors duration-300">
              <div class="flex items-center justify-between mb-5">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-teal-500/30 p-1.5">
                    <img :src="logoUrl" alt="TSNO" class="w-full h-full object-contain"/>
                  </div>
                  <div>
                    <div class="text-white font-bold text-sm">PT Tri Solusi Neo Optima</div>
                    <div class="text-slate-400 text-xs">Jakarta, Indonesia · Est. 2018</div>
                  </div>
                </div>
                <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span class="text-emerald-400 text-xs font-bold">{{ t.hero.card_active }}</span>
                </div>
              </div>
              <div class="grid grid-cols-3 gap-3">
                <div v-for="(chip, idx) in t.hero.chips" :key="chip" :class="`p-3 rounded-2xl ${chipStyles[idx].bg} text-center`">
                  <span class="text-xl block mb-1">{{ chipIcons[idx] }}</span>
                  <span :class="`text-xs font-semibold ${chipStyles[idx].text}`">{{ chip }}</span>
                </div>
              </div>
            </div>

            <!-- Card 2 - Live stats -->
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-gradient-to-br from-teal-500 to-cyan-500 rounded-3xl p-5 shadow-2xl shadow-teal-500/30">
                <div class="text-teal-100 text-xs font-bold uppercase tracking-wider mb-2">{{ t.hero.card_projects }}</div>
                <div class="text-white text-4xl font-black">12</div>
                <div class="text-teal-200 text-xs mt-1">{{ t.hero.card_projects_sub }}</div>
              </div>
              <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5">
                <div class="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">{{ t.hero.card_uptime }}</div>
                <div class="text-white text-4xl font-black">99.9<span class="text-lg text-slate-400">%</span></div>
                <div class="text-emerald-400 text-xs mt-1">{{ t.hero.card_uptime_sub }}</div>
              </div>
            </div>

            <!-- Card 3 - Latest project -->
            <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-5 flex items-center gap-4">
              <div class="w-12 h-12 rounded-2xl bg-rose-500/20 border border-rose-500/20 flex items-center justify-center text-2xl flex-shrink-0">🏛️</div>
              <div class="flex-1 min-w-0">
                <div class="text-white text-sm font-bold truncate">{{ t.hero.card_latest }}</div>
                <div class="text-slate-400 text-xs">{{ t.hero.card_latest_sub }}</div>
                <div class="mt-2 w-full bg-white/10 rounded-full h-1.5">
                  <div class="h-1.5 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400" style="width: 100%"></div>
                </div>
              </div>
              <div class="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <svg class="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
      <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
      </svg>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage.js';

const { lang, t } = useLanguage();
const logoUrl = '/image/tsno_logo.png';

const chipIcons = ['🖥️', '📱', '☁️', '🔒', '📊', '🤝'];
const chipStyles = [
  { bg: 'bg-teal-500/10', text: 'text-teal-300' },
  { bg: 'bg-rose-500/10', text: 'text-rose-300' },
  { bg: 'bg-amber-500/10', text: 'text-amber-300' },
  { bg: 'bg-indigo-500/10', text: 'text-indigo-300' },
  { bg: 'bg-emerald-500/10', text: 'text-emerald-300' },
  { bg: 'bg-cyan-500/10', text: 'text-cyan-300' },
];

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};
</script>

<style scoped>
.noise-bg {
  background-color: transparent;
  background-image: repeating-linear-gradient(
    45deg,
    rgba(255,255,255,0.02) 0px,
    rgba(255,255,255,0.02) 1px,
    transparent 1px,
    transparent 8px
  );
}
</style>
