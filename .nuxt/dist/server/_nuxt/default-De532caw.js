import { defineComponent, ref, mergeProps, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderList, ssrInterpolate, ssrRenderAttr, ssrRenderComponent, ssrRenderSlot } from "vue/server-renderer";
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
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "AppNav",
  __ssrInlineRender: true,
  setup(__props) {
    const navLinks = [
      { label: "Services", href: "#services" },
      { label: "About", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Contact", href: "#contact" }
    ];
    const mobileOpen = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "fixed top-0 left-0 right-0 z-50 transition-all duration-300" }, _attrs))}><div class="absolute inset-0 bg-steel-950/90 backdrop-blur-md border-b border-white/5"></div><div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div class="flex items-center justify-between h-18 py-4"><a href="#" class="flex items-center gap-3 group"><div class="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:bg-brand-400 transition-colors"><svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"></path></svg></div><div class="leading-tight"><div class="font-display font-800 text-xl tracking-wide text-white">PROTRADE</div><div class="text-[10px] font-semibold tracking-[0.2em] text-brand-400 uppercase -mt-0.5">Solutions</div></div></a><nav class="hidden md:flex items-center gap-1"><!--[-->`);
      ssrRenderList(navLinks, (link) => {
        _push(`<button class="px-4 py-2 text-sm font-medium text-steel-300 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-150 cursor-pointer">${ssrInterpolate(link.label)}</button>`);
      });
      _push(`<!--]--></nav><div class="hidden md:flex items-center gap-3"><a href="tel:+15551234567" class="flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"></path></svg> (555) 123-4567 </a><button class="px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-white text-sm font-bold rounded-lg transition-all duration-150 shadow-lg shadow-brand-500/25 hover:shadow-brand-400/40 cursor-pointer"> Free Quote </button></div><button class="md:hidden p-2 rounded-lg text-steel-300 hover:text-white hover:bg-white/10 transition-all" aria-label="Toggle menu">`);
      if (!unref(mobileOpen)) {
        _push(`<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path></svg>`);
      } else {
        _push(`<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>`);
      }
      _push(`</button></div>`);
      if (unref(mobileOpen)) {
        _push(`<div class="md:hidden pb-4 border-t border-white/10 mt-2 pt-4 space-y-1"><!--[-->`);
        ssrRenderList(navLinks, (link) => {
          _push(`<button class="w-full text-left px-4 py-3 text-steel-300 hover:text-white hover:bg-white/5 rounded-lg transition-all text-sm font-medium cursor-pointer">${ssrInterpolate(link.label)}</button>`);
        });
        _push(`<!--]--><div class="pt-3 flex flex-col gap-2 px-4"><a href="tel:+15551234567" class="flex items-center gap-2 text-sm font-semibold text-brand-400"><svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"></path></svg> (555) 123-4567 </a><button class="w-full py-3 bg-brand-500 text-white text-sm font-bold rounded-lg cursor-pointer"> Get a Free Quote </button></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppNav.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AppFooter",
  __ssrInlineRender: true,
  setup(__props) {
    const links = {
      Services: ["HVAC Systems", "Plumbing", "Electrical", "Carpentry", "Roofing", "Painting"],
      Company: ["About Us", "Our Team", "Careers", "Blog", "Press"],
      Support: ["Get a Quote", "Emergency Line", "Service Area", "FAQs", "Financing"]
    };
    const socials = [
      {
        name: "Facebook",
        icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"
      },
      {
        name: "Instagram",
        icon: "M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01",
        extra: true
      },
      {
        name: "Google",
        icon: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      },
      {
        name: "NextDoor",
        icon: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "bg-steel-950 border-t border-white/8" }, _attrs))}><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"><div class="grid grid-cols-2 md:grid-cols-5 gap-10"><div class="col-span-2 space-y-5"><div class="flex items-center gap-3"><div class="w-10 h-10 bg-brand-500 rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z"></path></svg></div><div><div class="font-display font-800 text-xl tracking-wide text-white">PROTRADE</div><div class="text-[10px] font-semibold tracking-[0.2em] text-brand-400 uppercase -mt-0.5">Solutions</div></div></div><p class="text-steel-400 text-sm leading-relaxed max-w-xs"> Licensed, insured, and trusted by over 1,200 homeowners and businesses since 2009. We answer our phones. </p><div class="flex items-center gap-2 p-3 bg-brand-500/10 border border-brand-500/20 rounded-xl"><span class="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0"></span><div><div class="text-xs font-bold text-white">24/7 Emergency Line</div><a href="tel:+15551234567" class="text-brand-400 font-bold text-sm hover:text-brand-300 transition-colors">(555) 123-4567</a></div></div><div class="flex gap-2 pt-1"><!--[-->`);
      ssrRenderList(socials, (s) => {
        _push(`<a href="#"${ssrRenderAttr("aria-label", s.name)} class="w-9 h-9 bg-steel-800 hover:bg-brand-500/20 border border-white/8 hover:border-brand-500/30 rounded-lg flex items-center justify-center transition-all"><svg class="w-4 h-4 text-steel-400 hover:text-brand-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75"><path stroke-linecap="round" stroke-linejoin="round"${ssrRenderAttr("d", s.icon)}></path></svg></a>`);
      });
      _push(`<!--]--></div></div><!--[-->`);
      ssrRenderList(links, (items, heading) => {
        _push(`<div><h4 class="text-xs font-bold text-steel-500 uppercase tracking-widest mb-4">${ssrInterpolate(heading)}</h4><ul class="space-y-2.5"><!--[-->`);
        ssrRenderList(items, (item) => {
          _push(`<li><a href="#" class="text-sm text-steel-400 hover:text-white transition-colors">${ssrInterpolate(item)}</a></li>`);
        });
        _push(`<!--]--></ul></div>`);
      });
      _push(`<!--]--></div></div><div class="border-t border-white/6"><div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3"><p class="text-xs text-steel-600">© 2024 ProTrade Solutions LLC. All rights reserved.</p><div class="flex items-center gap-4"><a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">Privacy Policy</a><a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">Terms of Service</a><a href="#" class="text-xs text-steel-600 hover:text-steel-400 transition-colors">License #HV-20091034</a></div></div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppNav = _sfc_main$2;
  const _component_AppFooter = _sfc_main$1;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-steel-950 text-white" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_AppNav, null, null, _parent));
  _push(`<main>`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  _default as default
};
//# sourceMappingURL=default-De532caw.js.map
