<script setup lang="ts">
const links = {
  Services: ['HVAC Systems', 'Plumbing', 'Electrical', 'Carpentry', 'Roofing', 'Painting'],
  Company: ['About Us', 'Our Team', 'Careers', 'Blog', 'Press'],
  Support: ['Get a Quote', 'Emergency Line', 'Service Area', 'FAQs', 'Financing'],
}

const socials = [
  {
    name: 'Facebook',
    icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z',
  },
  {
    name: 'Instagram',
    icon: 'M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01',
    extra: true,
  },
  {
    name: 'Google',
    icon: 'M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z',
  },
  {
    name: 'NextDoor',
    icon: 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
  },
]
</script>

<template>
  <footer class="bg-steel-950 border-t border-white/8">
    <!-- Main footer -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div class="grid grid-cols-2 md:grid-cols-5 gap-10">
        <!-- Brand column -->
        <div class="col-span-2 space-y-5">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center">
              <svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
              </svg>
            </div>
            <div>
              <div class="font-display font-800 text-xl tracking-wide text-white">PROTRADE</div>
              <div class="text-[10px] font-semibold tracking-[0.2em] text-brand-400 uppercase -mt-0.5">Solutions</div>
            </div>
          </div>
          <p class="text-steel-400 text-sm leading-relaxed max-w-xs">
            Licensed, insured, and trusted by over 1,200 homeowners and businesses since 2009. We answer our phones.
          </p>
          <!-- Emergency CTA -->
          <div class="flex items-center gap-2 p-3 bg-brand-500/10 border border-brand-500/20 rounded-xl">
            <span class="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
            <div>
              <div class="text-xs font-bold text-white">24/7 Emergency Line</div>
              <a href="tel:+15551234567" class="text-brand-400 font-bold text-sm hover:text-brand-300 transition-colors">(555) 123-4567</a>
            </div>
          </div>
          <!-- Socials -->
          <div class="flex gap-2 pt-1">
            <a
              v-for="s in socials"
              :key="s.name"
              href="#"
              :aria-label="s.name"
              class="w-9 h-9 bg-steel-800 hover:bg-brand-500/20 border border-white/8 hover:border-brand-500/30 rounded-lg flex items-center justify-center transition-all"
            >
              <svg class="w-4 h-4 text-steel-400 hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75">
                <path stroke-linecap="round" stroke-linejoin="round" :d="s.icon" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Link columns -->
        <div v-for="(items, heading) in links" :key="heading">
          <h4 class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-4">{{ heading }}</h4>
          <ul class="space-y-2.5">
            <li v-for="item in items" :key="item">
              <a href="#" class="text-sm text-steel-400 hover:text-white transition-colors">{{ item }}</a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-white/6">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p class="text-xs text-steel-600">© 2024 ProTrade Solutions LLC. All rights reserved.</p>
        <div class="flex items-center gap-4">
          <a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">Privacy Policy</a>
          <a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">Terms of Service</a>
          <a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">License #HV-20091034</a>
        </div>
      </div>
    </div>
  </footer>
</template>
