<script setup lang="ts">
const projects = [
  {
    title: 'Whole-Home HVAC Replacement',
    category: 'HVAC',
    desc: 'Replaced a 20-year-old central air system with a high-efficiency Carrier unit in a 3,200 sq ft home. Included duct sealing and smart thermostat integration.',
    tags: ['HVAC', 'Carrier', 'Smart Home'],
    metric: '40% energy savings',
    gradient: 'from-blue-500/20 to-transparent',
    accent: 'border-blue-500/30',
    badge: 'bg-blue-500/15 text-blue-300',
  },
  {
    title: 'Commercial Kitchen Plumbing Overhaul',
    category: 'Plumbing',
    desc: 'Full replumb of a restaurant kitchen — new grease traps, commercial dishwasher hookup, pot filler installation, and code compliance upgrades.',
    tags: ['Commercial', 'Plumbing', 'Code Compliance'],
    metric: 'Passed city inspection',
    gradient: 'from-cyan-500/20 to-transparent',
    accent: 'border-cyan-500/30',
    badge: 'bg-cyan-500/15 text-cyan-300',
  },
  {
    title: '200A Panel Upgrade + EV Charger',
    category: 'Electrical',
    desc: 'Upgraded an aging 100A fuse panel to a 200A breaker box and installed a Level 2 Tesla-compatible EV charger in the garage.',
    tags: ['Electrical', 'Panel Upgrade', 'EV'],
    metric: 'Zero downtime',
    gradient: 'from-yellow-500/20 to-transparent',
    accent: 'border-yellow-500/30',
    badge: 'bg-yellow-500/15 text-yellow-300',
  },
  {
    title: 'Multi-Unit Apartment Renovation',
    category: 'General',
    desc: '12-unit apartment turnover — fresh paint, patched drywall, replaced fixtures throughout, and installed new flooring in all units within a 3-week window.',
    tags: ['Multi-unit', 'Renovation', 'Fast Turnaround'],
    metric: '3 weeks, 12 units',
    gradient: 'from-brand-500/20 to-transparent',
    accent: 'border-brand-500/30',
    badge: 'bg-brand-500/15 text-brand-300',
  },
  {
    title: '2,000 sq ft Composite Deck Build',
    category: 'Carpentry',
    desc: 'Custom two-level composite deck with built-in bench seating, privacy lattice, and integrated LED lighting for a suburban home.',
    tags: ['Carpentry', 'Outdoor', 'Custom Build'],
    metric: '25-yr material warranty',
    gradient: 'from-amber-500/20 to-transparent',
    accent: 'border-amber-500/30',
    badge: 'bg-amber-500/15 text-amber-300',
  },
  {
    title: 'Emergency Roof Repair',
    category: 'Roofing',
    desc: 'Storm response — tarped and sealed a large section overnight, then completed full shingle replacement and flashing repair within 48 hours.',
    tags: ['Emergency', 'Roofing', '48hr Turnaround'],
    metric: 'Responded in 2 hours',
    gradient: 'from-red-500/20 to-transparent',
    accent: 'border-red-500/30',
    badge: 'bg-red-500/15 text-red-300',
  },
]
</script>

<template>
  <section id="projects" class="py-24 lg:py-32 bg-steel-950 relative overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
    <div class="absolute inset-0 bg-grid-steel bg-grid opacity-40" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-400" />
          <span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Featured Work</span>
        </div>
        <h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight">
          Recent Projects
        </h2>
        <p class="text-steel-400 text-lg max-w-2xl mx-auto">
          A sample of the work we've completed across residential and commercial clients.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="proj in projects"
          :key="proj.title"
          class="group relative bg-steel-900/60 border border-white/8 rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
        >
          <!-- Gradient top bar -->
          <div :class="`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${proj.gradient.replace('to-transparent', 'to-brand-500/10')}`" />

          <!-- Visual placeholder area -->
          <div :class="`h-40 bg-gradient-to-br ${proj.gradient} relative flex items-end p-4`">
            <div class="absolute inset-0 bg-grid-steel bg-grid opacity-30" />
            <span :class="`relative px-3 py-1 text-xs font-bold rounded-full border ${proj.badge} ${proj.accent}`">
              {{ proj.category }}
            </span>
          </div>

          <div class="p-5 space-y-3">
            <h3 class="font-bold text-white text-base leading-snug">{{ proj.title }}</h3>
            <p class="text-sm text-steel-400 leading-relaxed">{{ proj.desc }}</p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="tag in proj.tags"
                :key="tag"
                class="px-2 py-0.5 bg-white/5 rounded-md text-xs text-steel-500 font-medium"
              >{{ tag }}</span>
            </div>

            <!-- Metric highlight -->
            <div class="flex items-center gap-2 pt-1 border-t border-white/5">
              <svg class="w-4 h-4 text-brand-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm font-semibold text-brand-300">{{ proj.metric }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
