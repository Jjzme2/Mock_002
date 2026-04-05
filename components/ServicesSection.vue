<script setup lang="ts">
const services = [
  {
    icon: 'hvac',
    title: 'HVAC Systems',
    desc: 'Installation, repair, and maintenance of heating, ventilation, and air conditioning units. We service all major brands.',
    tags: ['Installation', 'Repair', 'Maintenance', 'Emergency'],
    accent: 'from-blue-500/20 to-blue-600/5',
    iconBg: 'bg-blue-500/15 border-blue-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: 'plumbing',
    title: 'Plumbing',
    desc: 'From leaky faucets to full pipe replacements. Water heater installs, drain clearing, and bathroom remodels.',
    tags: ['Pipe Repair', 'Water Heaters', 'Drain Clearing', 'Remodel'],
    accent: 'from-cyan-500/20 to-cyan-600/5',
    iconBg: 'bg-cyan-500/15 border-cyan-500/20',
    iconColor: 'text-cyan-400',
  },
  {
    icon: 'electrical',
    title: 'Electrical',
    desc: 'Panel upgrades, outlet installation, ceiling fans, EV charger setup, and full home rewiring by certified electricians.',
    tags: ['Panel Upgrade', 'Outlets', 'EV Chargers', 'Rewiring'],
    accent: 'from-yellow-500/20 to-yellow-600/5',
    iconBg: 'bg-yellow-500/15 border-yellow-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon: 'carpentry',
    title: 'Carpentry & Framing',
    desc: 'Decks, fences, interior trim, door and window installation, drywall, and custom built-ins for any room.',
    tags: ['Decks', 'Drywall', 'Framing', 'Trim Work'],
    accent: 'from-amber-500/20 to-amber-600/5',
    iconBg: 'bg-amber-500/15 border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: 'roofing',
    title: 'Roofing & Gutters',
    desc: 'Shingle replacement, leak repair, flashing, and full gutter cleaning and installation services.',
    tags: ['Shingles', 'Leak Repair', 'Gutters', 'Flashing'],
    accent: 'from-red-500/20 to-red-600/5',
    iconBg: 'bg-red-500/15 border-red-500/20',
    iconColor: 'text-red-400',
  },
  {
    icon: 'painting',
    title: 'Painting & Finishing',
    desc: 'Interior and exterior painting, staining, wallpaper removal, and surface prep for residential and commercial properties.',
    tags: ['Interior', 'Exterior', 'Staining', 'Commercial'],
    accent: 'from-purple-500/20 to-purple-600/5',
    iconBg: 'bg-purple-500/15 border-purple-500/20',
    iconColor: 'text-purple-400',
  },
]

// SVG paths for each service icon
const icons: Record<string, string> = {
  hvac: 'M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z',
  plumbing: 'M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3',
  electrical: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
  carpentry: 'M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z',
  roofing: 'M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25',
  painting: 'M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42',
}
</script>

<template>
  <section id="services" class="py-24 lg:py-32 bg-steel-950 relative overflow-hidden">
    <!-- Background accent -->
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent" />
    <div class="absolute inset-0 bg-grid-steel bg-grid opacity-50" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section header -->
      <div class="text-center mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-400" />
          <span class="text-xs font-bold text-brand-300 uppercase tracking-widest">What We Do</span>
        </div>
        <h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight">
          Trade Services<br>
          <span class="text-brand-400">Built to Last</span>
        </h2>
        <p class="text-steel-400 text-lg max-w-2xl mx-auto">
          Every service backed by licensed professionals, quality materials, and a satisfaction guarantee.
        </p>
      </div>

      <!-- Services grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(svc, i) in services"
          :key="svc.title"
          class="group relative bg-steel-900/50 border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
        >
          <!-- Card gradient glow -->
          <div :class="`absolute inset-0 bg-gradient-to-br ${svc.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`" />

          <div class="relative space-y-4">
            <!-- Icon -->
            <div :class="`w-12 h-12 rounded-xl border flex items-center justify-center ${svc.iconBg}`">
              <svg :class="`w-6 h-6 ${svc.iconColor}`" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" :d="icons[svc.icon]" />
              </svg>
            </div>

            <!-- Title + desc -->
            <div>
              <h3 class="text-lg font-bold text-white mb-1.5">{{ svc.title }}</h3>
              <p class="text-sm text-steel-400 leading-relaxed">{{ svc.desc }}</p>
            </div>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in svc.tags"
                :key="tag"
                class="px-2.5 py-0.5 bg-white/5 border border-white/8 rounded-full text-xs font-medium text-steel-400"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Learn more -->
            <button class="flex items-center gap-1.5 text-sm font-semibold text-steel-400 group-hover:text-brand-400 transition-colors cursor-pointer">
              Learn more
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Bottom CTA banner -->
      <div class="mt-12 relative bg-gradient-to-r from-brand-500/10 via-brand-500/15 to-brand-500/10 border border-brand-500/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 class="text-xl font-bold text-white mb-1">Don't see what you need?</h3>
          <p class="text-steel-400 text-sm">We handle most home and commercial trade work. Give us a call and we'll figure it out.</p>
        </div>
        <a
          href="#contact"
          class="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-400 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25"
        >
          Contact Us
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>
