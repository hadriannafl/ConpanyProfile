<template>
  <section id="team" class="py-28 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
        <div>
          <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.team.tag }}</span>
          <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight">
            {{ t.team.headline1 }}<br/>
            {{ t.team.headline2 }} <span class="text-teal-600">{{ t.team.headline3 }}</span>
          </h2>
        </div>
        <p class="text-slate-500 max-w-sm leading-relaxed">{{ t.team.sub }}</p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
        <div
          v-for="(member, idx) in members"
          :key="member.name"
          class="group relative rounded-3xl overflow-hidden border-2 border-slate-100 hover:border-teal-500 transition-all duration-300 hover:shadow-2xl hover:shadow-teal-500/10 hover:-translate-y-1"
        >
          <div :class="`h-32 bg-gradient-to-br ${member.gradient} relative overflow-hidden flex items-end p-5`">
            <div class="absolute top-0 right-0 w-24 h-24 rounded-full bg-white/10 -translate-y-6 translate-x-6"></div>
            <div class="text-5xl">{{ member.emoji }}</div>
            <div class="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-sm">
              <div class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
              <span class="text-white text-xs font-bold">{{ t.team.status }}</span>
            </div>
          </div>

          <div class="p-5 bg-white">
            <h3 class="font-black text-slate-900 text-lg mb-0.5">{{ member.name }}</h3>
            <p :class="`text-sm font-bold mb-3 ${member.accentColor}`">{{ member.role }}</p>
            <p class="text-slate-500 text-xs leading-relaxed mb-4">{{ member.bio }}</p>

            <div class="flex flex-wrap gap-1.5 mb-4">
              <span
                v-for="skill in member.skills"
                :key="skill"
                :class="`px-2.5 py-1 rounded-lg text-xs font-semibold ${member.skillBg} ${member.skillText}`"
              >{{ skill }}</span>
            </div>

            <div class="flex gap-2 pt-4 border-t border-slate-100">
              <a href="#" class="flex-1 flex items-center justify-center py-2 rounded-xl bg-slate-100 hover:bg-teal-50 hover:text-teal-600 text-slate-500 text-xs font-bold transition-colors duration-200 gap-1.5">
                <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
                {{ t.team.linkedin }}
              </a>
              <a href="mailto:" class="flex-1 flex items-center justify-center py-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-500 text-slate-500 text-xs font-bold transition-colors duration-200 gap-1.5">
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                {{ t.team.email_label }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Join banner -->
      <div class="relative rounded-3xl overflow-hidden bg-slate-900 p-10 lg:p-14">
        <div class="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10"
             style="background: radial-gradient(circle, #0d9488, transparent 70%); transform: translate(30%, -30%)"></div>
        <div class="relative flex flex-col lg:flex-row items-center gap-8">
          <div class="flex-1">
            <div class="text-5xl mb-5">🚀</div>
            <h3 class="text-white font-black text-3xl mb-3">{{ t.team.join_title }}</h3>
            <p class="text-slate-400 max-w-lg leading-relaxed">{{ t.team.join_sub }}</p>
          </div>
          <div class="flex flex-col gap-3 w-full lg:w-auto">
            <a href="mailto:karir@trisolusineoptima.co.id"
               class="px-8 py-4 rounded-2xl bg-teal-500 text-white font-bold text-center hover:bg-teal-400 transition-colors duration-200 shadow-lg shadow-teal-500/20">
              {{ t.team.join_btn }}
            </a>
            <a href="mailto:karir@trisolusineoptima.co.id"
               class="px-8 py-4 rounded-2xl border-2 border-white/20 text-white font-bold text-center hover:border-white/40 hover:bg-white/5 transition-all duration-200">
              {{ t.team.join_btn2 }}
            </a>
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

const memberStyles = [
  { emoji: '👨‍💼', gradient: 'from-teal-400 to-cyan-600', accentColor: 'text-teal-600', skillBg: 'bg-teal-50', skillText: 'text-teal-700' },
  { emoji: '👩‍💻', gradient: 'from-rose-400 to-pink-600', accentColor: 'text-rose-500', skillBg: 'bg-rose-50', skillText: 'text-rose-700' },
  { emoji: '👨‍💻', gradient: 'from-indigo-400 to-violet-600', accentColor: 'text-indigo-600', skillBg: 'bg-indigo-50', skillText: 'text-indigo-700' },
  { emoji: '👩‍🎯', gradient: 'from-amber-400 to-orange-600', accentColor: 'text-amber-600', skillBg: 'bg-amber-50', skillText: 'text-amber-700' },
];

const members = computed(() =>
  t.value.team.members.map((m, idx) => ({ ...m, ...memberStyles[idx] }))
);
</script>
