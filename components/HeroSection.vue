<script setup lang="ts">
const badges = ['Licensed & Insured', '24/7 Emergency Service', 'Free Estimates', '15+ Years Experience']
</script>

<template>
  <section class="relative min-h-screen flex items-center overflow-hidden bg-steel-950">
    <!-- Background layers -->
    <div class="absolute inset-0">
      <!-- Grid pattern -->
      <div class="absolute inset-0 bg-grid-steel bg-grid opacity-100" />
      <!-- Gradient overlays -->
      <div class="absolute inset-0 bg-gradient-to-br from-steel-950 via-steel-950/95 to-steel-900" />
      <!-- Orange glow -->
      <div class="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div class="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-700/8 rounded-full blur-[100px] pointer-events-none" />
    </div>

    <!-- Diagonal accent bar -->
    <div class="absolute top-0 right-0 w-1/3 h-full overflow-hidden pointer-events-none">
      <div class="absolute inset-0 bg-gradient-to-bl from-brand-500/5 to-transparent" />
      <div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-brand-500/30 to-transparent" />
    </div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <!-- Left content -->
        <div class="space-y-8">
          <!-- Badge strip -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="badge in badges"
              :key="badge"
              class="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs font-semibold text-brand-300 tracking-wide"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
              {{ badge }}
            </span>
          </div>

          <!-- Headline -->
          <div class="space-y-2">
            <h1 class="font-display font-black uppercase leading-none tracking-tight">
              <span class="block text-6xl sm:text-7xl lg:text-8xl text-white">Expert</span>
              <span class="block text-6xl sm:text-7xl lg:text-8xl">
                <span class="text-brand-400">Trades.</span>
              </span>
              <span class="block text-6xl sm:text-7xl lg:text-8xl text-white">Done Right.</span>
            </h1>
          </div>

          <p class="text-lg text-steel-300 leading-relaxed max-w-lg">
            From HVAC installation to electrical work, plumbing repairs to full handyman services — ProTrade brings licensed expertise and honest pricing to every job.
          </p>

          <!-- CTA row -->
          <div class="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-2xl shadow-brand-500/30 hover:shadow-brand-400/40 hover:-translate-y-0.5"
            >
              Get a Free Quote
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
            <a
              href="#services"
              class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-base rounded-xl transition-all duration-200"
            >
              View Services
            </a>
          </div>

          <!-- Quick trust stats -->
          <div class="flex gap-8 pt-4 border-t border-white/10">
            <div>
              <div class="font-display font-black text-3xl text-white">2,400<span class="text-brand-400">+</span></div>
              <div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">Jobs Completed</div>
            </div>
            <div class="w-px bg-white/10" />
            <div>
              <div class="font-display font-black text-3xl text-white">4.9<span class="text-brand-400">★</span></div>
              <div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">Avg. Rating</div>
            </div>
            <div class="w-px bg-white/10" />
            <div>
              <div class="font-display font-black text-3xl text-white">15<span class="text-brand-400">yr</span></div>
              <div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">In Business</div>
            </div>
          </div>
        </div>

        <!-- Right visual panel -->
        <div class="relative lg:block">
          <div class="relative">
            <!-- Outer glow ring -->
            <div class="absolute inset-0 rounded-3xl bg-brand-500/10 blur-2xl transform scale-105" />

            <!-- Main card -->
            <div class="relative bg-steel-900/60 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
              <!-- "Photo" placeholder with overlay text -->
              <div class="aspect-[4/3] bg-gradient-to-br from-steel-800 to-steel-900 relative overflow-hidden">
                <!-- Decorative HVAC visual made from CSS -->
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="relative w-64 h-64">
                    <!-- Central unit -->
                    <div class="absolute inset-8 bg-steel-700 rounded-2xl border border-steel-600 shadow-2xl flex items-center justify-center">
                      <div class="text-center space-y-2">
                        <svg class="w-16 h-16 text-brand-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                        </svg>
                        <div class="text-xs font-bold text-steel-300 tracking-widest uppercase">HVAC Pro</div>
                      </div>
                    </div>
                    <!-- Corner decorations -->
                    <div class="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-500/50 rounded-tl-lg" />
                    <div class="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-500/50 rounded-tr-lg" />
                    <div class="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-500/50 rounded-bl-lg" />
                    <div class="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-500/50 rounded-br-lg" />
                  </div>
                </div>
                <!-- Subtle grid overlay -->
                <div class="absolute inset-0 bg-grid-steel bg-grid opacity-30" />
                <div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-900/80 to-transparent" />
              </div>

              <!-- Card bottom info strip -->
              <div class="p-5 flex items-center justify-between">
                <div>
                  <div class="text-sm font-bold text-white">Available Now</div>
                  <div class="text-xs text-steel-400">Same-day appointments open</div>
                </div>
                <div class="flex items-center gap-2 px-4 py-2 bg-brand-500/15 border border-brand-500/25 rounded-full">
                  <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span class="text-xs font-bold text-brand-300">On Call 24/7</span>
                </div>
              </div>
            </div>

            <!-- Floating badge -->
            <div class="absolute -bottom-4 -left-4 bg-steel-800 border border-white/10 rounded-2xl px-4 py-3 shadow-2xl">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-brand-500/20 rounded-xl flex items-center justify-center">
                  <svg class="w-5 h-5 text-brand-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                  </svg>
                </div>
                <div>
                  <div class="text-xs font-bold text-white">Trusted by 1,200+</div>
                  <div class="text-xs text-steel-400">homeowners & businesses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom wave -->
    <div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent" />
  </section>
</template>
