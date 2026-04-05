<script setup lang="ts">
const stats = [
  { value: '2,400+', label: 'Jobs Completed', sub: 'Across residential & commercial' },
  { value: '15 yr', label: 'In Business', sub: 'Established 2009' },
  { value: '4.9 ★', label: 'Average Rating', sub: 'Based on 800+ reviews' },
  { value: '24/7', label: 'Emergency Line', sub: 'Always ready to respond' },
  { value: '100%', label: 'Licensed & Bonded', sub: 'Fully insured technicians' },
  { value: '$0', label: 'Hidden Fees', sub: 'Upfront, honest pricing' },
]
</script>

<template>
  <section class="py-20 bg-brand-500 relative overflow-hidden">
    <!-- Texture overlays -->
    <div class="absolute inset-0 bg-grid-steel bg-grid opacity-10" />
    <div class="absolute inset-0 bg-gradient-to-br from-brand-400/20 to-brand-700/20" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="font-display font-black text-4xl lg:text-5xl text-white uppercase tracking-tight">
          The Numbers Speak<br>For Themselves
        </h2>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-2xl overflow-hidden">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="bg-brand-500 hover:bg-brand-400 transition-colors duration-200 p-6 text-center group"
        >
          <div class="font-display font-black text-3xl lg:text-4xl text-white mb-1 group-hover:scale-105 transition-transform origin-bottom">
            {{ stat.value }}
          </div>
          <div class="text-sm font-bold text-brand-100 mb-0.5">{{ stat.label }}</div>
          <div class="text-xs text-brand-200/80">{{ stat.sub }}</div>
        </div>
      </div>
    </div>
  </section>
</template>
