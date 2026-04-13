<template>
  <section id="contact" class="py-28 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 lg:px-8">

      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="inline-block text-teal-600 text-sm font-black uppercase tracking-widest mb-3">{{ t.contact.tag }}</span>
        <h2 class="text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-5">
          {{ t.contact.headline1 }}<br/>
          <span class="text-teal-600">{{ t.contact.headline2 }}</span> {{ t.contact.headline3 }}
        </h2>
        <p class="text-slate-500 text-lg">{{ t.contact.sub }}</p>
      </div>

      <div class="grid lg:grid-cols-5 gap-8">

        <!-- Info (2 cols) -->
        <div class="lg:col-span-2 space-y-4">
          <div
            v-for="(info, idx) in contactInfoItems"
            :key="idx"
            :class="`flex items-center gap-4 p-5 rounded-2xl border-2 ${info.border} ${info.bg} transition-colors duration-200`"
          >
            <div :class="`w-12 h-12 rounded-2xl ${info.iconBg} flex items-center justify-center text-xl flex-shrink-0`">
              {{ info.icon }}
            </div>
            <div>
              <div :class="`text-xs font-bold uppercase tracking-wider mb-1 ${info.labelColor}`">{{ info.label }}</div>
              <div class="text-slate-800 font-bold text-sm">{{ info.value }}</div>
            </div>
          </div>

          <div class="p-6 rounded-2xl bg-slate-900 border-2 border-slate-900">
            <p class="text-slate-400 text-xs font-bold uppercase tracking-wider mb-4">{{ t.contact.cert_label }}</p>
            <div class="space-y-2">
              <div v-for="cert in certs" :key="cert" class="flex items-center gap-2">
                <svg class="w-4 h-4 text-teal-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                <span class="text-slate-300 text-sm font-medium">{{ cert }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Form (3 cols) -->
        <div class="lg:col-span-3">
          <div class="bg-slate-50 rounded-3xl p-8 border-2 border-slate-100">
            <h3 class="text-2xl font-black text-slate-900 mb-6">{{ t.contact.form_title }}</h3>

            <form @submit.prevent="submitForm" class="space-y-4">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.name }} *</label>
                  <input v-model="form.name" type="text" :placeholder="t.contact.name_ph"
                    class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 text-sm font-medium" required/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.position }}</label>
                  <input v-model="form.position" type="text" :placeholder="t.contact.position_ph"
                    class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 text-sm font-medium"/>
                </div>
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.email }} *</label>
                  <input v-model="form.email" type="email" :placeholder="t.contact.email_ph"
                    class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 text-sm font-medium" required/>
                </div>
                <div>
                  <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.phone }}</label>
                  <input v-model="form.phone" type="tel" :placeholder="t.contact.phone_ph"
                    class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 text-sm font-medium"/>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.company }}</label>
                <input v-model="form.company" type="text" :placeholder="t.contact.company_ph"
                  class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 text-sm font-medium"/>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">{{ t.contact.service_label }}</label>
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="s in t.contact.services"
                    :key="s"
                    type="button"
                    @click="form.service = form.service === s ? '' : s"
                    :class="[
                      'px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200',
                      form.service === s
                        ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
                        : 'bg-white border-2 border-slate-200 text-slate-600 hover:border-teal-500 hover:text-teal-600'
                    ]"
                  >{{ s }}</button>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">{{ t.contact.message }} *</label>
                <textarea v-model="form.message" rows="4" :placeholder="t.contact.message_ph"
                  class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-white focus:outline-none focus:border-teal-500 transition-colors duration-200 text-slate-800 placeholder-slate-400 resize-none text-sm font-medium" required></textarea>
              </div>

              <button type="submit" :disabled="isSubmitting"
                class="w-full py-4 rounded-2xl bg-teal-600 text-white font-black text-sm tracking-wide hover:bg-teal-500 transition-colors duration-200 shadow-2xl shadow-teal-500/20 disabled:opacity-60 disabled:cursor-not-allowed">
                <span v-if="!isSubmitting" class="flex items-center justify-center gap-2">
                  {{ t.contact.submit }}
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                  </svg>
                </span>
                <span v-else class="flex items-center justify-center gap-2">
                  <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ t.contact.sending }}
                </span>
              </button>

              <Transition enter-active-class="transition-all duration-300" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100">
                <div v-if="submitted" class="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
                  <div class="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                    </svg>
                  </div>
                  <p class="text-emerald-700 text-sm font-bold">{{ t.contact.success }}</p>
                </div>
              </Transition>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage.js';

const { t } = useLanguage();

const isSubmitting = ref(false);
const submitted = ref(false);
const form = reactive({ name: '', position: '', email: '', phone: '', company: '', service: '', message: '' });

const contactInfoItems = computed(() => [
  { icon: '📍', label: t.value.contact.info.address_label, value: t.value.contact.info.address_val, bg: 'bg-teal-50', border: 'border-teal-100', iconBg: 'bg-teal-100', labelColor: 'text-teal-600' },
  { icon: '📞', label: t.value.contact.info.phone_label, value: t.value.contact.info.phone_val, bg: 'bg-white', border: 'border-slate-100', iconBg: 'bg-slate-100', labelColor: 'text-slate-500' },
  { icon: '✉️', label: t.value.contact.info.email_label, value: t.value.contact.info.email_val, bg: 'bg-white', border: 'border-slate-100', iconBg: 'bg-slate-100', labelColor: 'text-slate-500' },
  { icon: '⏰', label: t.value.contact.info.hours_label, value: t.value.contact.info.hours_val, bg: 'bg-white', border: 'border-slate-100', iconBg: 'bg-slate-100', labelColor: 'text-slate-500' },
]);

const certs = ['NPWP Terdaftar & Aktif', 'SIUP Aktif', 'ISO 9001:2015', 'Vendor Kominfo', 'Anggota KADIN'];

const submitForm = async () => {
  isSubmitting.value = true;
  await new Promise(r => setTimeout(r, 1500));
  isSubmitting.value = false;
  submitted.value = true;
  Object.keys(form).forEach(k => form[k] = '');
  setTimeout(() => submitted.value = false, 6000);
};
</script>
