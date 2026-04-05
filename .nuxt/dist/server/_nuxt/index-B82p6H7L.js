import { defineComponent, mergeProps, useSSRContext, reactive, ref, unref } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderClass, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderComponent } from "vue/server-renderer";
import { _ as _export_sfc } from "../server.mjs";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/hookable/dist/index.mjs";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/unctx/dist/index.mjs";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/h3/dist/index.mjs";
import "vue-router";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/defu/dist/defu.mjs";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/ufo/dist/index.mjs";
import "@iconify/vue";
import "/home/jj/Projects/Websites/Mocks/Mock_002/node_modules/klona/dist/index.mjs";
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "HeroSection",
  __ssrInlineRender: true,
  setup(__props) {
    const badges = ["Licensed & Insured", "24/7 Emergency Service", "Free Estimates", "15+ Years Experience"];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "relative min-h-screen flex items-center overflow-hidden bg-steel-950" }, _attrs))}><div class="absolute inset-0"><div class="absolute inset-0 bg-grid-steel bg-grid opacity-100"></div><div class="absolute inset-0 bg-gradient-to-br from-steel-950 via-steel-950/95 to-steel-900"></div><div class="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none"></div><div class="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-brand-700/8 rounded-full blur-[100px] pointer-events-none"></div></div><div class="absolute top-0 right-0 w-1/3 h-full overflow-hidden pointer-events-none"><div class="absolute inset-0 bg-gradient-to-bl from-brand-500/5 to-transparent"></div><div class="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-brand-500/30 to-transparent"></div></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20"><div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"><div class="space-y-8"><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(badges, (badge) => {
        _push(`<span class="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs font-semibold text-brand-300 tracking-wide"><span class="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0"></span> ${ssrInterpolate(badge)}</span>`);
      });
      _push(`<!--]--></div><div class="space-y-2"><h1 class="font-display font-black uppercase leading-none tracking-tight"><span class="block text-6xl sm:text-7xl lg:text-8xl text-white">Expert</span><span class="block text-6xl sm:text-7xl lg:text-8xl"><span class="text-brand-400">Trades.</span></span><span class="block text-6xl sm:text-7xl lg:text-8xl text-white">Done Right.</span></h1></div><p class="text-lg text-steel-300 leading-relaxed max-w-lg"> From HVAC installation to electrical work, plumbing repairs to full handyman services — ProTrade brings licensed expertise and honest pricing to every job. </p><div class="flex flex-col sm:flex-row gap-4"><a href="#contact" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-2xl shadow-brand-500/30 hover:shadow-brand-400/40 hover:-translate-y-0.5"> Get a Free Quote <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"></path></svg></a><a href="#services" class="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold text-base rounded-xl transition-all duration-200"> View Services </a></div><div class="flex gap-8 pt-4 border-t border-white/10"><div><div class="font-display font-black text-3xl text-white">2,400<span class="text-brand-400">+</span></div><div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">Jobs Completed</div></div><div class="w-px bg-white/10"></div><div><div class="font-display font-black text-3xl text-white">4.9<span class="text-brand-400">★</span></div><div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">Avg. Rating</div></div><div class="w-px bg-white/10"></div><div><div class="font-display font-black text-3xl text-white">15<span class="text-brand-400">yr</span></div><div class="text-xs font-medium text-steel-400 uppercase tracking-widest mt-0.5">In Business</div></div></div></div><div class="relative lg:block"><div class="relative"><div class="absolute inset-0 rounded-3xl bg-brand-500/10 blur-2xl transform scale-105"></div><div class="relative bg-steel-900/60 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm"><div class="aspect-[4/3] bg-gradient-to-br from-steel-800 to-steel-900 relative overflow-hidden"><div class="absolute inset-0 flex items-center justify-center"><div class="relative w-64 h-64"><div class="absolute inset-8 bg-steel-700 rounded-2xl border border-steel-600 shadow-2xl flex items-center justify-center"><div class="text-center space-y-2"><svg class="w-16 h-16 text-brand-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"></path></svg><div class="text-xs font-bold text-steel-300 tracking-widest uppercase">HVAC Pro</div></div></div><div class="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-500/50 rounded-tl-lg"></div><div class="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-500/50 rounded-tr-lg"></div><div class="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-500/50 rounded-bl-lg"></div><div class="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-500/50 rounded-br-lg"></div></div></div><div class="absolute inset-0 bg-grid-steel bg-grid opacity-30"></div><div class="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-900/80 to-transparent"></div></div><div class="p-5 flex items-center justify-between"><div><div class="text-sm font-bold text-white">Available Now</div><div class="text-xs text-steel-400">Same-day appointments open</div></div><div class="flex items-center gap-2 px-4 py-2 bg-brand-500/15 border border-brand-500/25 rounded-full"><span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span><span class="text-xs font-bold text-brand-300">On Call 24/7</span></div></div></div><div class="absolute -bottom-4 -left-4 bg-steel-800 border border-white/10 rounded-2xl px-4 py-3 shadow-2xl"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-brand-500/20 rounded-xl flex items-center justify-center"><svg class="w-5 h-5 text-brand-400" fill="currentColor" viewBox="0 0 24 24"><path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z"></path></svg></div><div><div class="text-xs font-bold text-white">Trusted by 1,200+</div><div class="text-xs text-steel-400">homeowners &amp; businesses</div></div></div></div></div></div></div></div><div class="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent"></div></section>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/HeroSection.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ServicesSection",
  __ssrInlineRender: true,
  setup(__props) {
    const services = [
      {
        icon: "hvac",
        title: "HVAC Systems",
        desc: "Installation, repair, and maintenance of heating, ventilation, and air conditioning units. We service all major brands.",
        tags: ["Installation", "Repair", "Maintenance", "Emergency"],
        accent: "from-blue-500/20 to-blue-600/5",
        iconBg: "bg-blue-500/15 border-blue-500/20",
        iconColor: "text-blue-400"
      },
      {
        icon: "plumbing",
        title: "Plumbing",
        desc: "From leaky faucets to full pipe replacements. Water heater installs, drain clearing, and bathroom remodels.",
        tags: ["Pipe Repair", "Water Heaters", "Drain Clearing", "Remodel"],
        accent: "from-cyan-500/20 to-cyan-600/5",
        iconBg: "bg-cyan-500/15 border-cyan-500/20",
        iconColor: "text-cyan-400"
      },
      {
        icon: "electrical",
        title: "Electrical",
        desc: "Panel upgrades, outlet installation, ceiling fans, EV charger setup, and full home rewiring by certified electricians.",
        tags: ["Panel Upgrade", "Outlets", "EV Chargers", "Rewiring"],
        accent: "from-yellow-500/20 to-yellow-600/5",
        iconBg: "bg-yellow-500/15 border-yellow-500/20",
        iconColor: "text-yellow-400"
      },
      {
        icon: "carpentry",
        title: "Carpentry & Framing",
        desc: "Decks, fences, interior trim, door and window installation, drywall, and custom built-ins for any room.",
        tags: ["Decks", "Drywall", "Framing", "Trim Work"],
        accent: "from-amber-500/20 to-amber-600/5",
        iconBg: "bg-amber-500/15 border-amber-500/20",
        iconColor: "text-amber-400"
      },
      {
        icon: "roofing",
        title: "Roofing & Gutters",
        desc: "Shingle replacement, leak repair, flashing, and full gutter cleaning and installation services.",
        tags: ["Shingles", "Leak Repair", "Gutters", "Flashing"],
        accent: "from-red-500/20 to-red-600/5",
        iconBg: "bg-red-500/15 border-red-500/20",
        iconColor: "text-red-400"
      },
      {
        icon: "painting",
        title: "Painting & Finishing",
        desc: "Interior and exterior painting, staining, wallpaper removal, and surface prep for residential and commercial properties.",
        tags: ["Interior", "Exterior", "Staining", "Commercial"],
        accent: "from-purple-500/20 to-purple-600/5",
        iconBg: "bg-purple-500/15 border-purple-500/20",
        iconColor: "text-purple-400"
      }
    ];
    const icons = {
      hvac: "M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z",
      plumbing: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
      electrical: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
      carpentry: "M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z",
      roofing: "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25",
      painting: "M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "services",
        class: "py-24 lg:py-32 bg-steel-950 relative overflow-hidden"
      }, _attrs))}><div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent"></div><div class="absolute inset-0 bg-grid-steel bg-grid opacity-50"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16 space-y-4"><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span><span class="text-xs font-bold text-brand-300 uppercase tracking-widest">What We Do</span></div><h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight"> Trade Services<br><span class="text-brand-400">Built to Last</span></h2><p class="text-steel-400 text-lg max-w-2xl mx-auto"> Every service backed by licensed professionals, quality materials, and a satisfaction guarantee. </p></div><div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"><!--[-->`);
      ssrRenderList(services, (svc, i) => {
        _push(`<div class="group relative bg-steel-900/50 border border-white/8 rounded-2xl p-6 hover:border-white/15 transition-all duration-300 hover:-translate-y-1 overflow-hidden"><div class="${ssrRenderClass(`absolute inset-0 bg-gradient-to-br ${svc.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`)}"></div><div class="relative space-y-4"><div class="${ssrRenderClass(`w-12 h-12 rounded-xl border flex items-center justify-center ${svc.iconBg}`)}"><svg class="${ssrRenderClass(`w-6 h-6 ${svc.iconColor}`)}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round"${ssrRenderAttr("d", icons[svc.icon])}></path></svg></div><div><h3 class="text-lg font-bold text-white mb-1.5">${ssrInterpolate(svc.title)}</h3><p class="text-sm text-steel-400 leading-relaxed">${ssrInterpolate(svc.desc)}</p></div><div class="flex flex-wrap gap-1.5"><!--[-->`);
        ssrRenderList(svc.tags, (tag) => {
          _push(`<span class="px-2.5 py-0.5 bg-white/5 border border-white/8 rounded-full text-xs font-medium text-steel-400">${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div><button class="flex items-center gap-1.5 text-sm font-semibold text-steel-400 group-hover:text-brand-400 transition-colors cursor-pointer"> Learn more <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"></path></svg></button></div></div>`);
      });
      _push(`<!--]--></div><div class="mt-12 relative bg-gradient-to-r from-brand-500/10 via-brand-500/15 to-brand-500/10 border border-brand-500/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"><div><h3 class="text-xl font-bold text-white mb-1">Don&#39;t see what you need?</h3><p class="text-steel-400 text-sm">We handle most home and commercial trade work. Give us a call and we&#39;ll figure it out.</p></div><a href="#contact" class="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-400 text-white font-bold rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25"> Contact Us <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"></path></svg></a></div></div></section>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ServicesSection.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "StatsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const stats = [
      { value: "2,400+", label: "Jobs Completed", sub: "Across residential & commercial" },
      { value: "15 yr", label: "In Business", sub: "Established 2009" },
      { value: "4.9 ★", label: "Average Rating", sub: "Based on 800+ reviews" },
      { value: "24/7", label: "Emergency Line", sub: "Always ready to respond" },
      { value: "100%", label: "Licensed & Bonded", sub: "Fully insured technicians" },
      { value: "$0", label: "Hidden Fees", sub: "Upfront, honest pricing" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "py-20 bg-brand-500 relative overflow-hidden" }, _attrs))}><div class="absolute inset-0 bg-grid-steel bg-grid opacity-10"></div><div class="absolute inset-0 bg-gradient-to-br from-brand-400/20 to-brand-700/20"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-12"><h2 class="font-display font-black text-4xl lg:text-5xl text-white uppercase tracking-tight"> The Numbers Speak<br>For Themselves </h2></div><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-2xl overflow-hidden"><!--[-->`);
      ssrRenderList(stats, (stat) => {
        _push(`<div class="bg-brand-500 hover:bg-brand-400 transition-colors duration-200 p-6 text-center group"><div class="font-display font-black text-3xl lg:text-4xl text-white mb-1 group-hover:scale-105 transition-transform origin-bottom">${ssrInterpolate(stat.value)}</div><div class="text-sm font-bold text-brand-100 mb-0.5">${ssrInterpolate(stat.label)}</div><div class="text-xs text-brand-200/80">${ssrInterpolate(stat.sub)}</div></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/StatsSection.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "AboutSection",
  __ssrInlineRender: true,
  setup(__props) {
    const values = [
      {
        icon: "M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z",
        title: "Licensed & Certified",
        desc: "Every technician holds current state licenses, certifications, and undergoes background checks before joining our team."
      },
      {
        icon: "M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Transparent Pricing",
        desc: "We quote before we start. No surprise charges on your invoice — ever. If scope changes, we talk to you first."
      },
      {
        icon: "M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z",
        title: "Fast Response",
        desc: "Most calls are responded to within 2 hours. True emergencies — burst pipes, no heat in winter — get same-day service."
      },
      {
        icon: "M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 01-.982-3.172M9.497 14.25a7.454 7.454 0 00.981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 007.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 002.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 012.916.52 6.003 6.003 0 01-5.395 4.972m0 0a6.726 6.726 0 01-2.749 1.35m0 0a6.772 6.772 0 01-3.044 0",
        title: "Satisfaction Guarantee",
        desc: "If you're not happy, we come back and make it right — at no charge. That's our promise on every single job."
      }
    ];
    const certifications = [
      "EPA 608 Certified",
      "NATE Certified HVAC",
      "Master Electrician",
      "Master Plumber",
      "OSHA 30-Hour",
      "EPA Lead-Safe",
      "BBB Accredited A+"
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "about",
        class: "py-24 lg:py-32 bg-steel-900 relative overflow-hidden"
      }, _attrs))}><div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start"><div class="space-y-10"><div class="space-y-4"><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span><span class="text-xs font-bold text-brand-300 uppercase tracking-widest">About ProTrade</span></div><h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight leading-none"> Trade Work<br>Done <span class="text-brand-400">With Pride</span></h2></div><div class="space-y-5 text-steel-300 leading-relaxed"><p> ProTrade Solutions was founded in 2009 by Marcus Webb, a second-generation HVAC technician who grew tired of watching homeowners get overcharged by companies that didn&#39;t care about the work. </p><p> We built this company around one idea: do the job right, be honest about the price, and treat every home like it&#39;s your own. Fifteen years later, that&#39;s still how we operate — from routine maintenance calls to full commercial fit-outs. </p><p> Our team of 18 licensed technicians covers HVAC, plumbing, electrical, carpentry, and general handyman work across the metro area. We&#39;re on call 24/7 and proud to have a 4.9-star average across 800+ verified reviews. </p></div><div><div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-3">Certifications &amp; Accreditations</div><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(certifications, (cert) => {
        _push(`<span class="px-3 py-1.5 bg-steel-800 border border-steel-700 rounded-lg text-xs font-semibold text-steel-300">${ssrInterpolate(cert)}</span>`);
      });
      _push(`<!--]--></div></div></div><div class="grid sm:grid-cols-2 gap-4"><!--[-->`);
      ssrRenderList(values, (val) => {
        _push(`<div class="bg-steel-800/50 border border-white/8 rounded-2xl p-5 hover:border-brand-500/20 hover:bg-steel-800 transition-all duration-200 group"><div class="w-10 h-10 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors"><svg class="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round"${ssrRenderAttr("d", val.icon)}></path></svg></div><h3 class="font-bold text-white text-base mb-2">${ssrInterpolate(val.title)}</h3><p class="text-sm text-steel-400 leading-relaxed">${ssrInterpolate(val.desc)}</p></div>`);
      });
      _push(`<!--]--><div class="sm:col-span-2 bg-gradient-to-r from-brand-500/10 to-brand-600/5 border border-brand-500/20 rounded-2xl p-5 flex items-center gap-4"><div class="w-14 h-14 rounded-2xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center flex-shrink-0"><svg class="w-7 h-7 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"></path></svg></div><div><div class="font-bold text-white">Marcus Webb, Owner &amp; Master Tech</div><div class="text-sm text-steel-400 mt-0.5">&quot;I answer my own phone. If there&#39;s a problem, call me directly — that&#39;s what sets us apart.&quot;</div></div></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AboutSection.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "ProjectsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const projects = [
      {
        title: "Whole-Home HVAC Replacement",
        category: "HVAC",
        desc: "Replaced a 20-year-old central air system with a high-efficiency Carrier unit in a 3,200 sq ft home. Included duct sealing and smart thermostat integration.",
        tags: ["HVAC", "Carrier", "Smart Home"],
        metric: "40% energy savings",
        gradient: "from-blue-500/20 to-transparent",
        accent: "border-blue-500/30",
        badge: "bg-blue-500/15 text-blue-300"
      },
      {
        title: "Commercial Kitchen Plumbing Overhaul",
        category: "Plumbing",
        desc: "Full replumb of a restaurant kitchen — new grease traps, commercial dishwasher hookup, pot filler installation, and code compliance upgrades.",
        tags: ["Commercial", "Plumbing", "Code Compliance"],
        metric: "Passed city inspection",
        gradient: "from-cyan-500/20 to-transparent",
        accent: "border-cyan-500/30",
        badge: "bg-cyan-500/15 text-cyan-300"
      },
      {
        title: "200A Panel Upgrade + EV Charger",
        category: "Electrical",
        desc: "Upgraded an aging 100A fuse panel to a 200A breaker box and installed a Level 2 Tesla-compatible EV charger in the garage.",
        tags: ["Electrical", "Panel Upgrade", "EV"],
        metric: "Zero downtime",
        gradient: "from-yellow-500/20 to-transparent",
        accent: "border-yellow-500/30",
        badge: "bg-yellow-500/15 text-yellow-300"
      },
      {
        title: "Multi-Unit Apartment Renovation",
        category: "General",
        desc: "12-unit apartment turnover — fresh paint, patched drywall, replaced fixtures throughout, and installed new flooring in all units within a 3-week window.",
        tags: ["Multi-unit", "Renovation", "Fast Turnaround"],
        metric: "3 weeks, 12 units",
        gradient: "from-brand-500/20 to-transparent",
        accent: "border-brand-500/30",
        badge: "bg-brand-500/15 text-brand-300"
      },
      {
        title: "2,000 sq ft Composite Deck Build",
        category: "Carpentry",
        desc: "Custom two-level composite deck with built-in bench seating, privacy lattice, and integrated LED lighting for a suburban home.",
        tags: ["Carpentry", "Outdoor", "Custom Build"],
        metric: "25-yr material warranty",
        gradient: "from-amber-500/20 to-transparent",
        accent: "border-amber-500/30",
        badge: "bg-amber-500/15 text-amber-300"
      },
      {
        title: "Emergency Roof Repair",
        category: "Roofing",
        desc: "Storm response — tarped and sealed a large section overnight, then completed full shingle replacement and flashing repair within 48 hours.",
        tags: ["Emergency", "Roofing", "48hr Turnaround"],
        metric: "Responded in 2 hours",
        gradient: "from-red-500/20 to-transparent",
        accent: "border-red-500/30",
        badge: "bg-red-500/15 text-red-300"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "projects",
        class: "py-24 lg:py-32 bg-steel-950 relative overflow-hidden"
      }, _attrs))}><div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent"></div><div class="absolute inset-0 bg-grid-steel bg-grid opacity-40"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16 space-y-4"><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span><span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Featured Work</span></div><h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight"> Recent Projects </h2><p class="text-steel-400 text-lg max-w-2xl mx-auto"> A sample of the work we&#39;ve completed across residential and commercial clients. </p></div><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5"><!--[-->`);
      ssrRenderList(projects, (proj) => {
        _push(`<div class="group relative bg-steel-900/60 border border-white/8 rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300 hover:-translate-y-1"><div class="${ssrRenderClass(`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${proj.gradient.replace("to-transparent", "to-brand-500/10")}`)}"></div><div class="${ssrRenderClass(`h-40 bg-gradient-to-br ${proj.gradient} relative flex items-end p-4`)}"><div class="absolute inset-0 bg-grid-steel bg-grid opacity-30"></div><span class="${ssrRenderClass(`relative px-3 py-1 text-xs font-bold rounded-full border ${proj.badge} ${proj.accent}`)}">${ssrInterpolate(proj.category)}</span></div><div class="p-5 space-y-3"><h3 class="font-bold text-white text-base leading-snug">${ssrInterpolate(proj.title)}</h3><p class="text-sm text-steel-400 leading-relaxed">${ssrInterpolate(proj.desc)}</p><div class="flex flex-wrap gap-1.5"><!--[-->`);
        ssrRenderList(proj.tags, (tag) => {
          _push(`<span class="px-2 py-0.5 bg-white/5 rounded-md text-xs text-steel-500 font-medium">${ssrInterpolate(tag)}</span>`);
        });
        _push(`<!--]--></div><div class="flex items-center gap-2 pt-1 border-t border-white/5"><svg class="w-4 h-4 text-brand-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg><span class="text-sm font-semibold text-brand-300">${ssrInterpolate(proj.metric)}</span></div></div></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProjectsSection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TestimonialsSection",
  __ssrInlineRender: true,
  setup(__props) {
    const testimonials = [
      {
        name: "Sandra K.",
        role: "Homeowner, Riverside District",
        stars: 5,
        text: "Our furnace died on the coldest night of the year. ProTrade had a tech out within 90 minutes. He diagnosed the issue, had the part on his truck, and we had heat back before midnight. Absolutely phenomenal.",
        service: "Emergency HVAC Repair",
        highlight: true
      },
      {
        name: "Ray Dominguez",
        role: "Property Manager, 40 units",
        stars: 5,
        text: "I manage a 40-unit complex and use ProTrade for everything — plumbing, electrical, HVAC maintenance. They're the only contractor I trust to show up on time, do it right, and not nickel-and-dime me.",
        service: "Property Maintenance Contract",
        highlight: false
      },
      {
        name: "Tina & Bob Marsh",
        role: "Homeowners",
        stars: 5,
        text: "We got quotes from three companies for a panel upgrade and EV charger. ProTrade was the most upfront — no hidden costs, explained everything clearly. Work was clean and passed inspection first try.",
        service: "200A Panel Upgrade",
        highlight: false
      },
      {
        name: "Chef Daniel Ortiz",
        role: "Restaurant Owner",
        stars: 5,
        text: "When my commercial kitchen plumbing failed before a Saturday brunch service, I was panicking. ProTrade got there in under two hours, fixed the issue, and my team barely had to adjust. Incredible.",
        service: "Emergency Plumbing",
        highlight: false
      },
      {
        name: "Angela Prentiss",
        role: "Interior Designer",
        stars: 5,
        text: "I recommend ProTrade to every client I work with for their trades work. The quality matches the design work — clean, precise, and always on budget. Marcus runs a tight ship.",
        service: "Multiple Renovations",
        highlight: false
      },
      {
        name: "Greg & Pam Holloway",
        role: "Homeowners, New Build Punch-Out",
        stars: 5,
        text: "After our builder left a huge punchlist unfinished, ProTrade knocked it all out in two days. Every single item done right. Wish we'd used them from the start instead.",
        service: "Handyman / Punch-Out",
        highlight: false
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "testimonials",
        class: "py-24 lg:py-32 bg-steel-900 relative overflow-hidden"
      }, _attrs))}><div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div><div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-brand-500/5 rounded-full blur-[150px] pointer-events-none"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16 space-y-4"><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span><span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Customer Reviews</span></div><h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight"> Don&#39;t Take<br><span class="text-brand-400">Our Word For It</span></h2><div class="flex items-center justify-center gap-2 mt-4"><div class="flex"><!--[-->`);
      ssrRenderList(5, (i) => {
        _push(`<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24"><path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"></path></svg>`);
      });
      _push(`<!--]--></div><span class="font-bold text-white">4.9 out of 5</span><span class="text-steel-400">· 800+ verified reviews</span></div></div><div class="grid md:grid-cols-2 lg:grid-cols-3 gap-5"><!--[-->`);
      ssrRenderList(testimonials, (t, i) => {
        _push(`<div class="${ssrRenderClass([
          "relative bg-steel-800/40 border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-200 hover:border-white/15 hover:-translate-y-0.5",
          t.highlight ? "border-brand-500/30 bg-brand-500/5" : "border-white/8"
        ])}"><div class="flex gap-0.5"><!--[-->`);
        ssrRenderList(t.stars, (s) => {
          _push(`<svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24"><path d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"></path></svg>`);
        });
        _push(`<!--]--></div><p class="text-steel-300 text-sm leading-relaxed flex-1">&quot;${ssrInterpolate(t.text)}&quot;</p><div class="pt-3 border-t border-white/8 flex items-center justify-between"><div><div class="font-semibold text-white text-sm">${ssrInterpolate(t.name)}</div><div class="text-xs text-steel-500">${ssrInterpolate(t.role)}</div></div><span class="px-2.5 py-1 bg-brand-500/10 border border-brand-500/20 rounded-full text-xs font-medium text-brand-400">${ssrInterpolate(t.service)}</span></div></div>`);
      });
      _push(`<!--]--></div></div></section>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TestimonialsSection.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ContactSection",
  __ssrInlineRender: true,
  setup(__props) {
    const form = reactive({
      name: "",
      phone: "",
      email: "",
      service: "",
      urgency: "",
      message: ""
    });
    const services = [
      "HVAC Installation / Repair",
      "Plumbing",
      "Electrical",
      "Carpentry / Framing",
      "Roofing / Gutters",
      "Painting",
      "General Handyman",
      "Commercial Work",
      "Other / Not Sure"
    ];
    const urgency = [
      "Emergency — need help today",
      "Urgent — within 48 hours",
      "This week",
      "Flexible / Just getting quotes"
    ];
    const submitted = ref(false);
    const submitting = ref(false);
    const contactInfo = [
      {
        icon: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z",
        label: "Call / Text",
        value: "(555) 123-4567",
        sub: "Available 24/7 for emergencies"
      },
      {
        icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
        label: "Email",
        value: "hello@protradesolutions.com",
        sub: "We reply within 2 hours"
      },
      {
        icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
        label: "Service Area",
        value: "Metro & Surrounding Counties",
        sub: "Up to 40 miles from downtown"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "contact",
        class: "py-24 lg:py-32 bg-steel-950 relative overflow-hidden"
      }, _attrs))}><div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/20 to-transparent"></div><div class="absolute inset-0 bg-grid-steel bg-grid opacity-40"></div><div class="absolute bottom-0 right-0 w-[500px] h-[500px] bg-brand-500/8 rounded-full blur-[120px] pointer-events-none"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="text-center mb-16 space-y-4"><div class="inline-flex items-center gap-2 px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-full"><span class="w-1.5 h-1.5 rounded-full bg-brand-400"></span><span class="text-xs font-bold text-brand-300 uppercase tracking-widest">Get In Touch</span></div><h2 class="font-display font-black text-5xl lg:text-6xl text-white uppercase tracking-tight"> Request a<br><span class="text-brand-400">Free Quote</span></h2><p class="text-steel-400 text-lg max-w-xl mx-auto"> Fill out the form and we&#39;ll get back to you within 2 hours. Emergency? Call us directly. </p></div><div class="grid lg:grid-cols-5 gap-10 lg:gap-16"><div class="lg:col-span-2 space-y-6"><!--[-->`);
      ssrRenderList(contactInfo, (info) => {
        _push(`<div class="flex gap-4 p-5 bg-steel-900/50 border border-white/8 rounded-2xl hover:border-brand-500/20 transition-all group"><div class="w-11 h-11 bg-brand-500/10 border border-brand-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors"><svg class="w-5 h-5 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round"${ssrRenderAttr("d", info.icon)}></path></svg></div><div><div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-0.5">${ssrInterpolate(info.label)}</div><div class="font-semibold text-white">${ssrInterpolate(info.value)}</div><div class="text-xs text-steel-500 mt-0.5">${ssrInterpolate(info.sub)}</div></div></div>`);
      });
      _push(`<!--]--><div class="p-5 bg-steel-900/50 border border-white/8 rounded-2xl"><div class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-3">Hours</div><div class="space-y-2 text-sm"><div class="flex justify-between"><span class="text-steel-400">Mon – Fri</span><span class="font-semibold text-white">7am – 7pm</span></div><div class="flex justify-between"><span class="text-steel-400">Saturday</span><span class="font-semibold text-white">8am – 5pm</span></div><div class="flex justify-between"><span class="text-steel-400">Sunday</span><span class="font-semibold text-white">Emergency Only</span></div><div class="pt-2 border-t border-white/8 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span><span class="text-xs font-semibold text-green-400">Emergency line active 24/7</span></div></div></div></div><div class="lg:col-span-3"><div class="bg-steel-900/60 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">`);
      if (unref(submitted)) {
        _push(`<div class="text-center py-12 space-y-4"><div class="w-16 h-16 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto"><svg class="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5"></path></svg></div><h3 class="text-2xl font-bold text-white">We&#39;ll be in touch!</h3><p class="text-steel-400 max-w-sm mx-auto">Thanks for reaching out. Expect a call or email from us within 2 hours during business hours.</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!unref(submitted)) {
        _push(`<form class="space-y-5"><div class="grid sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Your Name *</label><input${ssrRenderAttr("value", unref(form).name)} required type="text" placeholder="John Smith" class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"></div><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Phone *</label><input${ssrRenderAttr("value", unref(form).phone)} required type="tel" placeholder="(555) 000-0000" class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"></div></div><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Email</label><input${ssrRenderAttr("value", unref(form).email)} type="email" placeholder="you@example.com" class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all"></div><div class="grid sm:grid-cols-2 gap-4"><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Service Needed</label><select class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/50 transition-all appearance-none cursor-pointer"><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(form).service) ? ssrLooseContain(unref(form).service, "") : ssrLooseEqual(unref(form).service, "")) ? " selected" : ""}>Select a service...</option><!--[-->`);
        ssrRenderList(services, (s) => {
          _push(`<option${ssrRenderAttr("value", s)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).service) ? ssrLooseContain(unref(form).service, s) : ssrLooseEqual(unref(form).service, s)) ? " selected" : ""}>${ssrInterpolate(s)}</option>`);
        });
        _push(`<!--]--></select></div><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Urgency</label><select class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-brand-500/50 transition-all appearance-none cursor-pointer"><option value="" disabled${ssrIncludeBooleanAttr(Array.isArray(unref(form).urgency) ? ssrLooseContain(unref(form).urgency, "") : ssrLooseEqual(unref(form).urgency, "")) ? " selected" : ""}>How urgent?</option><!--[-->`);
        ssrRenderList(urgency, (u) => {
          _push(`<option${ssrRenderAttr("value", u)}${ssrIncludeBooleanAttr(Array.isArray(unref(form).urgency) ? ssrLooseContain(unref(form).urgency, u) : ssrLooseEqual(unref(form).urgency, u)) ? " selected" : ""}>${ssrInterpolate(u)}</option>`);
        });
        _push(`<!--]--></select></div></div><div><label class="block text-xs font-bold text-steel-400 uppercase tracking-widest mb-1.5">Tell us about your project</label><textarea rows="4" placeholder="Briefly describe the issue or work needed — location in home, approximate age of equipment, any symptoms you&#39;ve noticed..." class="w-full px-4 py-3 bg-steel-800 border border-white/10 rounded-xl text-white placeholder-steel-600 text-sm focus:outline-none focus:border-brand-500/50 focus:bg-steel-800/80 transition-all resize-none">${ssrInterpolate(unref(form).message)}</textarea></div><button type="submit"${ssrIncludeBooleanAttr(unref(submitting)) ? " disabled" : ""} class="w-full py-4 bg-brand-500 hover:bg-brand-400 disabled:opacity-60 text-white font-bold text-base rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25 hover:shadow-brand-400/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer">`);
        if (unref(submitting)) {
          _push(`<span><svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg> Sending... </span>`);
        } else {
          _push(`<span class="flex items-center gap-2"> Request Free Quote <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"></path></svg></span>`);
        }
        _push(`</button><p class="text-center text-xs text-steel-600"> No spam, ever. We&#39;ll only contact you about your request. </p></form>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactSection.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_HeroSection = _sfc_main$7;
  const _component_ServicesSection = _sfc_main$6;
  const _component_StatsSection = _sfc_main$5;
  const _component_AboutSection = _sfc_main$4;
  const _component_ProjectsSection = _sfc_main$3;
  const _component_TestimonialsSection = _sfc_main$2;
  const _component_ContactSection = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(_attrs)}>`);
  _push(ssrRenderComponent(_component_HeroSection, null, null, _parent));
  _push(ssrRenderComponent(_component_ServicesSection, null, null, _parent));
  _push(ssrRenderComponent(_component_StatsSection, null, null, _parent));
  _push(ssrRenderComponent(_component_AboutSection, null, null, _parent));
  _push(ssrRenderComponent(_component_ProjectsSection, null, null, _parent));
  _push(ssrRenderComponent(_component_TestimonialsSection, null, null, _parent));
  _push(ssrRenderComponent(_component_ContactSection, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  index as default
};
//# sourceMappingURL=index-B82p6H7L.js.map
