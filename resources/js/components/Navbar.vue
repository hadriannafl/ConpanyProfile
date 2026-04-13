<template>
  <nav
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      scrolled ? 'bg-white shadow-lg shadow-gray-100' : 'bg-transparent'
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <div class="flex items-center justify-between py-4">
        <!-- Logo -->
        <a href="#" class="flex items-center gap-3 group">
          <img
            :src="logoUrl"
            alt="TSNO Logo"
            class="h-10 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
            :class="scrolled ? '' : 'brightness-0 invert'"
          />
          <div>
            <div :class="['font-black text-sm leading-none transition-colors duration-300', scrolled ? 'text-gray-900' : 'text-white']">
              Tri Solusi Neo Optima
            </div>
            <div :class="['text-xs leading-none mt-0.5 transition-colors duration-300', scrolled ? 'text-teal-600' : 'text-teal-300']">
              Mitra Teknologi Terpercaya
            </div>
          </div>
        </a>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-1">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            @click.prevent="scrollTo(item.href)"
            :class="[
              'px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200',
              scrolled
                ? 'text-gray-600 hover:text-teal-600 hover:bg-teal-50'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            ]"
          >
            {{ item.label }}
          </a>

          <!-- Language Toggle -->
          <button
            @click="toggleLang"
            :class="[
              'ml-2 flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-bold transition-all duration-200 border-2',
              scrolled
                ? 'border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600 bg-white'
                : 'border-white/20 text-white/80 hover:border-white/50 hover:text-white'
            ]"
            :title="lang === 'en' ? 'Switch to Bahasa Indonesia' : 'Switch to English'"
          >
            <span class="text-base leading-none">{{ lang === 'en' ? '🇮🇩' : '🇬🇧' }}</span>
            <span class="text-xs">{{ lang === 'en' ? 'ID' : 'EN' }}</span>
          </button>

          <a
            href="#contact"
            @click.prevent="scrollTo('#contact')"
            class="ml-2 px-6 py-2.5 rounded-2xl bg-teal-600 text-white text-sm font-bold shadow-lg shadow-teal-500/30 hover:bg-teal-500 hover:scale-105 transition-all duration-200"
          >
            {{ t.nav.cta }}
          </a>
        </div>

        <!-- Mobile: Lang toggle + Hamburger -->
        <div class="md:hidden flex items-center gap-2">
          <button
            @click="toggleLang"
            :class="[
              'flex items-center gap-1 px-2.5 py-2 rounded-xl text-xs font-bold border-2 transition-all duration-200',
              scrolled ? 'border-slate-200 text-slate-600 bg-white' : 'border-white/20 text-white'
            ]"
          >
            <span>{{ lang === 'en' ? '🇮🇩' : '🇬🇧' }}</span>
            <span>{{ lang === 'en' ? 'ID' : 'EN' }}</span>
          </button>

          <button
            @click="mobileOpen = !mobileOpen"
            :class="['p-2.5 rounded-xl transition-colors duration-200', scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10']"
          >
            <svg v-if="!mobileOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
            <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileOpen" class="md:hidden bg-white rounded-3xl shadow-2xl shadow-gray-200 mb-4 overflow-hidden border border-gray-100">
          <div class="p-4 space-y-1">
            <a
              v-for="item in navItems"
              :key="item.href"
              :href="item.href"
              @click.prevent="scrollTo(item.href); mobileOpen = false"
              class="flex items-center px-4 py-3 text-gray-700 font-semibold rounded-2xl hover:bg-teal-50 hover:text-teal-600 transition-colors duration-200"
            >
              {{ item.label }}
            </a>
            <a
              href="#contact"
              @click.prevent="scrollTo('#contact'); mobileOpen = false"
              class="flex items-center justify-center mt-2 px-4 py-3.5 bg-teal-600 text-white font-bold rounded-2xl hover:bg-teal-500 transition-colors duration-200"
            >
              {{ t.nav.cta }}
            </a>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const logoUrl = '/image/tsno_logo.png';

const { lang, t, toggleLang } = useLanguage();

const scrolled = ref(false);
const mobileOpen = ref(false);

const navItems = computed(() => [
  { label: t.value.nav.home, href: '#hero' },
  { label: t.value.nav.about, href: '#about' },
  { label: t.value.nav.services, href: '#services' },
  { label: t.value.nav.portfolio, href: '#portfolio' },
  { label: t.value.nav.team, href: '#team' },
]);

const handleScroll = () => { scrolled.value = window.scrollY > 30; };
const scrollTo = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

onMounted(() => window.addEventListener('scroll', handleScroll));
onUnmounted(() => window.removeEventListener('scroll', handleScroll));
</script>
