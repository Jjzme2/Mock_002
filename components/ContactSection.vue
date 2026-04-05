<script setup lang="ts">
const form = reactive({
  name: '',
  phone: '',
  email: '',
  service: '',
  urgency: '',
  message: '',
})

const services = [
  'HVAC Installation / Repair',
  'Plumbing',
  'Electrical',
  'Carpentry / Framing',
  'Roofing / Gutters',
  'Painting',
  'General Handyman',
  'Commercial Work',
  'Other / Not Sure',
]

const urgency = [
  'Emergency — need help today',
  'Urgent — within 48 hours',
  'This week',
  'Flexible / Just getting quotes',
]

const submitted = ref(false)
const submitting = ref(false)

function handleSubmit() {
  submitting.value = true
  setTimeout(() => {
    submitted.value = true
    submitting.value = false
  }, 1200)
}

const contactInfo = [
  {
    icon: 'M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z',
    label: 'Call / Text',
    value: '(555) 123-4567',
    sub: 'Available 24/7 for emergencies',
  },
  {
    icon: 'M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75',
    label: 'Email',
    value: 'hello@protradesolutions.com',
    sub: 'We reply within 2 hours',
  },
  {
    icon: 'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z',
    label: 'Service Area',
    value: 'Metro & Surrounding Counties',
    sub: 'Up to 40 miles from downtown',
  },
]
</script>

<template>
  <section id="contact" class="py-24 lg:py-32 bg-steel-950 relative overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />
    <div class="absolute inset-0 bg-grid-steel bg-grid opacity-40" />
    <!-- Glow -->
    <div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-500/8 rounded-full blur-[120px] pointer-events-none" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-400" />
          <span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Get In Touch</span>
        </div>
        <h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight">
          Request a<br><span class="text-brand-400">Free Quote</span>
        </h2>
        <p class="text-steel-400 text-lg max-w-xl mx-auto">
          Fill out the form and we'll get back to you within 2 hours. Emergency? Call us directly.
        </p>
      </div>

      <div class="grid lg:grid-cols-5 gap-10 lg:gap-16">
        <!-- Contact sidebar -->
        <div class="lg:col-span-2 space-y-6">
          <div
            v-for="info in contactInfo"
            :key="info.label"
            class="flex gap-4 p-5 bg-steel-900/50 border border-white/8 rounded-2xl hover:border-brand-500/20 transition-all group"
          >
            <div class="w-11 h-11 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
              <svg class="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" :d="info.icon" />
              </svg>
            </div>
            <div>
              <div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-0.5">{{ info.label }}</div>
              <div class="font-semibold text-white">{{ info.value }}</div>
              <div class="text-xs text-steel-500 mt-0.5">{{ info.sub }}</div>
            </div>
          </div>

          <!-- Hours -->
          <div class="p-5 bg-steel-900/50 border border-white/8 rounded-2xl">
            <div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-3">Hours</div>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-steel-400">Mon – Fri</span>
                <span class="font-semibold text-white">7am – 7pm</span>
              </div>
              <div class="flex justify-between">
                <span class="text-steel-400">Saturday</span>
                <span class="font-semibold text-white">8am – 5pm</span>
              </div>
              <div class="flex justify-between">
                <span class="text-steel-400">Sunday</span>
                <span class="font-semibold text-white">Emergency Only</span>
              </div>
              <div class="pt-2 border-t border-white/8 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span class="text-xs font-semibold text-green-400">Emergency line active 24/7</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Form -->
        <div class="lg:col-span-3">
          <div class="bg-steel-900/60 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">
            <Transition
              enter-active-class="transition-all duration-500 ease-out"
              enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100"
            >
              <div v-if="submitted" class="text-center py-12 space-y-4">
                <div class="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto">
                  <svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </div>
                <h3 class="text-2xl font-bold text-white">We'll be in touch!</h3>
                <p class="text-steel-400 max-w-sm mx-auto">Thanks for reaching out. Expect a call or email from us within 2 hours during business hours.</p>
              </div>
            </Transition>

            <form v-if="!submitted" @submit.prevent="handleSubmit" class="space-y-5">
              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Your Name *</label>
                  <input
                    v-model="form.name"
                    required
                    type="text"
                    placeholder="John Smith"
                    class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"
                  />
                </div>
                <div>
                  <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Phone *</label>
                  <input
                    v-model="form.phone"
                    required
                    type="tel"
                    placeholder="(555) 000-0000"
                    class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"
                  />
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"
                />
              </div>

              <div class="grid sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Service Needed</label>
                  <select
                    v-model="form.service"
                    class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a service...</option>
                    <option v-for="s in services" :key="s" :value="s">{{ s }}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Urgency</label>
                  <select
                    v-model="form.urgency"
                    class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/50 transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>How urgent?</option>
                    <option v-for="u in urgency" :key="u" :value="u">{{ u }}</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Tell us about your project</label>
                <textarea
                  v-model="form.message"
                  rows="4"
                  placeholder="Briefly describe the issue or work needed — location in home, approximate age of equipment, any symptoms you've noticed..."
                  class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                :disabled="submitting"
                class="w-full py-4 bg-brand-500 hover:bg-brand-400 disabled:opacity-60 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25 hover:shadow-brand-400/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span v-if="submitting">
                  <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Sending...
                </span>
                <span v-else class="flex items-center gap-2">
                  Request Free Quote
                  <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </button>

              <p class="text-center text-xs text-steel-600">
                No spam, ever. We'll only contact you about your request.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
