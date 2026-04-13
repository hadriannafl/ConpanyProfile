<template>
  <section id="portfolio" class="py-28 bg-slate-50 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <div>
          <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.portfolio.tag }}</span>
          <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
            {{ t.portfolio.headline1 }}<br/>
            <span class="text-teal-600">{{ t.portfolio.headline2 }}</span><br/>
            {{ t.portfolio.headline3 }}
          </h2>
        </div>

        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in t.portfolio.tabs"
            :key="tab"
            @click="activeTab = tab"
            :class="[
              'px-5 py-2.5 rounded-2xl text-sm font-bold transition-all duration-200',
              activeTab === tab
                ? 'bg-slate-900 text-white shadow-lg'
                : 'bg-white text-slate-500 hover:text-slate-800 border-2 border-slate-100 hover:border-slate-200'
            ]"
          >{{ tab }}</button>
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(project, idx) in filteredProjects"
          :key="project.title"
          class="group relative rounded-3xl overflow-hidden cursor-pointer"
        >
          <div :class="`relative aspect-[4/3] bg-gradient-to-br ${gradients[idx % gradients.length]} overflow-hidden`">
            <div class="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-8 translate-x-8"></div>
            <div class="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-black/10 translate-y-6 -translate-x-6"></div>
            <div class="absolute inset-0 p-7 flex flex-col justify-between">
              <div class="flex items-start justify-between">
                <span class="px-3 py-1.5 rounded-xl bg-white/20 text-white text-xs font-bold backdrop-blur-sm">
                  {{ project.category }}
                </span>
                <span class="px-3 py-1.5 rounded-xl bg-black/20 text-white/80 text-xs font-medium backdrop-blur-sm">
                  {{ project.client }}
                </span>
              </div>
              <div class="text-6xl text-center">{{ emojis[idx % emojis.length] }}</div>
            </div>
            <div class="absolute inset-0 bg-slate-900/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-center items-center p-7 text-center">
              <div class="text-4xl mb-4">{{ emojis[idx % emojis.length] }}</div>
              <h3 class="text-white font-black text-xl mb-3">{{ project.title }}</h3>
              <p class="text-slate-300 text-sm leading-relaxed mb-5">{{ project.desc }}</p>
              <div class="flex flex-wrap justify-center gap-2 mb-5">
                <span v-for="tech in project.tech" :key="tech" class="px-3 py-1 rounded-xl bg-white/10 text-white/80 text-xs font-medium">{{ tech }}</span>
              </div>
              <button class="px-5 py-2.5 rounded-2xl bg-teal-500 text-white text-sm font-bold hover:bg-teal-400 transition-colors duration-200">
                {{ t.portfolio.view_detail }}
              </button>
            </div>
          </div>
          <div class="bg-white px-5 py-4 flex items-center justify-between">
            <div>
              <h3 class="font-black text-slate-800 text-sm">{{ project.title }}</h3>
              <p class="text-slate-400 text-xs">{{ project.category }} · {{ project.client }}</p>
            </div>
            <div class="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-teal-500 transition-colors duration-300">
              <svg class="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-12">
        <a href="#contact" @click.prevent="scrollTo('#contact')"
           class="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-teal-600 transition-colors duration-300 group">
          {{ t.portfolio.cta }}
          <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();
const activeTab = ref(t.value.portfolio.tabs[0]);

const gradients = [
  'from-indigo-500 to-blue-700',
  'from-teal-500 to-emerald-700',
  'from-rose-500 to-pink-700',
  'from-amber-500 to-orange-700',
  'from-violet-500 to-purple-700',
  'from-cyan-500 to-blue-700',
];
const emojis = ['🏛️', '🏭', '🏦', '📋', '🏥', '🚚'];
const techs = [
  ['Laravel', 'Vue.js', 'PostgreSQL'],
  ['Vue.js', 'Node.js', 'MySQL'],
  ['Flutter', 'Firebase', 'AES'],
  ['React', 'Django', 'Redis'],
  ['Laravel', 'React', 'HL7 FHIR'],
  ['Next.js', 'Laravel API', 'Maps API'],
];

const filteredProjects = computed(() => {
  const all = t.value.portfolio.tabs[0];
  const items = t.value.portfolio.items.map((item, idx) => ({
    ...item,
    tech: techs[idx],
  }));
  if (activeTab.value === all) return items;
  return items.filter(p => p.category === activeTab.value);
});

// Reset tab on language change
computed(() => {
  activeTab.value = t.value.portfolio.tabs[0];
});

const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};
</script>
