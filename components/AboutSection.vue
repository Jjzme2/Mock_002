<script setup lang="ts">
const values = [
  {
    icon: 'M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z',
    title: 'Licensed & Certified',
    desc: 'Every technician holds current state licenses, certifications, and undergoes background checks before joining our team.',
  },
  {
    icon: 'M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Transparent Pricing',
    desc: 'We quote before we start. No surprise charges on your invoice — ever. If scope changes, we talk to you first.',
  },
  {
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    title: 'Fast Response',
    desc: 'Most calls are responded to within 2 hours. True emergencies — burst pipes, no heat in winter — get same-day service.',
  },
  {
    icon: 'M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0',
    title: 'Satisfaction Guarantee',
    desc: "If you're not happy, we come back and make it right — at no charge. That's our promise on every single job.",
  },
]

const certifications = [
  'EPA 608 Certified', 'NATE Certified HVAC', 'Master Electrician', 'Master Plumber',
  'OSHA 30-Hour', 'EPA Lead-Safe', 'BBB Accredited A+'
]
</script>

<template>
  <section id="about" class="py-24 lg:py-32 bg-steel-900 relative overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

        <!-- Left: copy -->
        <div class="space-y-10">
          <div class="space-y-4">
            <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full">
              <span class="w-1.5 h-1.5 rounded-full bg-brand-400" />
              <span class="text-xs font-bold text-brand-300 uppercase tracking-widest">About ProTrade</span>
            </div>
            <h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight leading-none">
              Trade Work<br>Done <span class="text-brand-400">With Pride</span>
            </h2>
          </div>

          <div class="space-y-5 text-steel-300 leading-relaxed">
            <p>
              ProTrade Solutions was founded in 2009 by Marcus Webb, a second-generation HVAC technician who grew tired of watching homeowners get overcharged by companies that didn't care about the work.
            </p>
            <p>
              We built this company around one idea: do the job right, be honest about the price, and treat every home like it's your own. Fifteen years later, that's still how we operate — from routine maintenance calls to full commercial fit-outs.
            </p>
            <p>
              Our team of 18 licensed technicians covers HVAC, plumbing, electrical, carpentry, and general handyman work across the metro area. We're on call 24/7 and proud to have a 4.9-star average across 800+ verified reviews.
            </p>
          </div>

          <!-- Certifications -->
          <div>
            <div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-3">Certifications & Accreditations</div>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="cert in certifications"
                :key="cert"
                class="px-3 py-1.5 bg-steel-800 border border-steel-700 rounded-lg text-xs font-semibold text-steel-300"
              >
                {{ cert }}
              </span>
            </div>
          </div>
        </div>

        <!-- Right: values grid -->
        <div class="grid sm:grid-cols-2 gap-4">
          <div
            v-for="val in values"
            :key="val.title"
            class="bg-steel-800/50 border border-white/8 rounded-2xl p-5 hover:border-brand-500/20 hover:bg-steel-800 transition-all duration-200 group"
          >
            <div class="w-10 h-10 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
              <svg class="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" :d="val.icon" />
              </svg>
            </div>
            <h3 class="font-bold text-white text-base mb-2">{{ val.title }}</h3>
            <p class="text-sm text-steel-400 leading-relaxed">{{ val.desc }}</p>
          </div>

          <!-- Owner card -->
          <div class="sm:col-span-2 bg-gradient-to-r from-brand-500/10 to-brand-600/5 border border-brand-500/20 rounded-2xl p-5 flex items-center gap-4">
            <div class="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0">
              <svg class="w-7 h-7 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <div>
              <div class="font-bold text-white">Marcus Webb, Owner & Master Tech</div>
              <div class="text-sm text-steel-400 mt-0.5">"I answer my own phone. If there's a problem, call me directly — that's what sets us apart."</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
