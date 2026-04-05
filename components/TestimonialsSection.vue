<script setup lang="ts">
const testimonials = [
  {
    name: 'Sandra K.',
    role: 'Homeowner, Riverside District',
    stars: 5,
    text: 'Our furnace died on the coldest night of the year. ProTrade had a tech out within 90 minutes. He diagnosed the issue, had the part on his truck, and we had heat back before midnight. Absolutely phenomenal.',
    service: 'Emergency HVAC Repair',
    highlight: true,
  },
  {
    name: 'Ray Dominguez',
    role: 'Property Manager, 40 units',
    stars: 5,
    text: "I manage a 40-unit complex and use ProTrade for everything — plumbing, electrical, HVAC maintenance. They're the only contractor I trust to show up on time, do it right, and not nickel-and-dime me.",
    service: 'Property Maintenance Contract',
    highlight: false,
  },
  {
    name: 'Tina & Bob Marsh',
    role: 'Homeowners',
    stars: 5,
    text: 'We got quotes from three companies for a panel upgrade and EV charger. ProTrade was the most upfront — no hidden costs, explained everything clearly. Work was clean and passed inspection first try.',
    service: '200A Panel Upgrade',
    highlight: false,
  },
  {
    name: 'Chef Daniel Ortiz',
    role: 'Restaurant Owner',
    stars: 5,
    text: 'When my commercial kitchen plumbing failed before a Saturday brunch service, I was panicking. ProTrade got there in under two hours, fixed the issue, and my team barely had to adjust. Incredible.',
    service: 'Emergency Plumbing',
    highlight: false,
  },
  {
    name: 'Angela Prentiss',
    role: 'Interior Designer',
    stars: 5,
    text: 'I recommend ProTrade to every client I work with for their trades work. The quality matches the design work — clean, precise, and always on budget. Marcus runs a tight ship.',
    service: 'Multiple Renovations',
    highlight: false,
  },
  {
    name: 'Greg & Pam Holloway',
    role: 'Homeowners, New Build Punch-Out',
    stars: 5,
    text: "After our builder left a huge punchlist unfinished, ProTrade knocked it all out in two days. Every single item done right. Wish we'd used them from the start instead.",
    service: 'Handyman / Punch-Out',
    highlight: false,
  },
]
</script>

<template>
  <section id="testimonials" class="py-24 lg:py-32 bg-steel-900 relative overflow-hidden">
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

    <!-- Background glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-500/5 rounded-full blur-[150px] pointer-events-none" />

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Header -->
      <div class="text-center mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full">
          <span class="w-1.5 h-1.5 rounded-full bg-brand-400" />
          <span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Customer Reviews</span>
        </div>
        <h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight">
          Don't Take<br><span class="text-brand-400">Our Word For It</span>
        </h2>
        <div class="flex items-center justify-center gap-2 mt-4">
          <div class="flex">
            <svg v-for="i in 5" :key="i" class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
            </svg>
          </div>
          <span class="font-bold text-white">4.9 out of 5</span>
          <span class="text-steel-400">· 800+ verified reviews</span>
        </div>
      </div>

      <!-- Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        <div
          v-for="(t, i) in testimonials"
          :key="t.name"
          :class="[
            'relative bg-steel-800/40 border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5',
            t.highlight ? 'border-brand-500/30 bg-brand-500/5' : 'border-white/8'
          ]"
        >
          <!-- Stars -->
          <div class="flex gap-0.5">
            <svg v-for="s in t.stars" :key="s" class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" />
            </svg>
          </div>

          <!-- Quote text -->
          <p class="text-steel-300 text-sm leading-relaxed flex-1">"{{ t.text }}"</p>

          <!-- Footer -->
          <div class="pt-3 border-t border-white/8 flex items-center justify-between">
            <div>
              <div class="font-semibold text-white text-sm">{{ t.name }}</div>
              <div class="text-xs text-steel-500">{{ t.role }}</div>
            </div>
            <span class="px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs font-medium text-brand-400">
              {{ t.service }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
