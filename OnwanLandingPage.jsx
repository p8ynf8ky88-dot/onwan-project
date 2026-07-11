import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  ShieldCheck,
  Clock,
  Users,
  Award,
  Home as HomeIcon,
  Wrench,
  Headset,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Menu,
  X,
  Instagram,
  Armchair,
  Layers,
  Blinds,
  Users2,
  Quote,
  Moon,
  Sun,
  ArrowUp,
} from "lucide-react";

/* ---------------------------------------------------------
   عنوان النظافة — Premium Landing Page (v3)
   Full review pass: real cleaning photography (Pexels, with
   automatic graceful fallback), on-page SEO tags + FAQ/
   LocalBusiness JSON-LD, lazy-loaded/sized images, richer
   accessibility (skip link, aria-*, focus-visible, heading
   order), service-areas section, FAQ accordion, sticky call
   + WhatsApp buttons, animated hero stat + full counters
   band, before/after slider, quick-request form, dark mode,
   loading screen, back-to-top — all on ONE shared theme.

   Known preview-environment limits (see chat reply):
   - No framer-motion import here → animations are built with
     CSS transitions/keyframes at equivalent timing/easing.
   - No localStorage/sessionStorage allowed in this artifact
     sandbox → dark mode uses React state; the exact
     localStorage persistence snippet is included as a comment
     for your real Next.js project.
   - No Next.js runtime here → next/image can't run; images use
     <img loading="lazy" decoding="async" width/height> and the
     next/image swap is shown in a comment.
--------------------------------------------------------- */

const WHATSAPP_NUMBER = "966504933043";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "مرحباً، أرغب في حجز موعد تنظيف مع عنوان النظافة"
)}`;
const PHONE_LINK = "tel:0504933043";

const AREAS = [
  "حي قباء",
  "حي العوالي",
  "حي الدفاع",
  "حي العزيزية",
  "حي شوران",
  "حي الفيصلية",
  "حي الملك فهد",
  "وجميع أحياء المدينة المنورة",
];

const FAQS = [
  { q: "كم تستغرق الخدمة؟", a: "تختلف المدة حسب حجم المكان ونوع الخدمة، فتنظيف الكنب أو السجاد يستغرق عادة من ساعة إلى ساعتين، بينما تنظيف المنزل الكامل قد يستغرق من 3 إلى 5 ساعات." },
  { q: "هل تستخدمون مواد آمنة؟", a: "نعم، نستخدم فقط مواد تنظيف معتمدة وآمنة على الأطفال والحيوانات الأليفة، ولا تؤثر على الأقمشة أو الأثاث." },
  { q: "هل يوجد ضمان على الخدمة؟", a: "نعم، نقدم ضمان جودة على جميع خدماتنا. إن لم تكن راضياً بالكامل عن النتيجة نعيد التنظيف دون أي تكلفة إضافية." },
  { q: "هل توفرون تنظيف كنب وسجاد وستائر؟", a: "نعم، نغطي تنظيف الكنب والسجاد والستائر والمجالس والمنازل بالكامل ضمن خدماتنا." },
];

/* ---------- Scroll reveal hook ---------- */
function useReveal(threshold = 0.2) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.unobserve(el);
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

/* variant: up | down | left | right | scale | fade */
function Reveal({ children, delay = 0, variant = "up", className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ---------- Subtle scroll parallax ---------- */
function useParallax(speed = 0.18) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = `translateY(${center * -speed}px) scale(1.12)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [speed]);
  return ref;
}

/* ---------- Animated counter ---------- */
function Counter({ value, suffix = "", decimals = 0, duration = 1600 }) {
  const [ref, visible] = useReveal(0.6);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start;
    let raf;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, value, duration]);
  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------- Image with graceful fallback (lazy + sized) ---------- */
/*
  Production note: in a real Next.js app, replace this with:
  <Image src={src} alt={alt} width={width} height={height} className="..." />
  next/image isn't available in this browser-only preview.
*/
function SmartImage({ src, alt = "", className = "", fallbackIcon: FallbackIcon = Sparkles, width = 800, height = 600 }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden ${className}`}
        style={{ background: "linear-gradient(135deg, var(--primary), #123a72)" }}
      >
        <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-brand-secondary/25 blur-2xl" />
        <FallbackIcon className="w-10 h-10 text-white/70" strokeWidth={1.5} />
      </div>
    );
  }
  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

/* ---------- On-page SEO: title, meta tags, JSON-LD ---------- */
/*
  Production note: prefer Next.js `metadata` export / generateMetadata
  in app/layout.tsx (see metadata.ts) instead of this runtime effect —
  this hook exists so the preview demonstrates the same tags live.
*/
function useSEO() {
  useEffect(() => {
    document.title = "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة";

    const setMeta = (attr, key, content) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const description =
      "عنوان النظافة تقدّم خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة، بفريق مدرب ومواد آمنة وضمان جودة. احجز الآن عبر واتساب.";

    setMeta("name", "description", description);
    setMeta("property", "og:title", "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة");
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:locale", "ar_SA");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", "عنوان النظافة | تنظيف منازل وكنب وسجاد بالمدينة المنورة");
    setMeta("name", "twitter:description", description);

    const injectJSONLD = (id, data) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("script");
        el.type = "application/ld+json";
        el.id = id;
        document.head.appendChild(el);
      }
      el.textContent = JSON.stringify(data);
    };

    injectJSONLD("ld-localbusiness", {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: "عنوان النظافة",
      telephone: "+966504933043",
      priceRange: "$$",
      address: { "@type": "PostalAddress", addressLocality: "المدينة المنورة", addressCountry: "SA" },
      areaServed: "المدينة المنورة",
      aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "127" },
    });

    injectJSONLD("ld-faq", {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }, []);
}

/* ---------- Brand style sheet — single theme, light + dark ---------- */
function BrandStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800;900&display=swap');

      :root{
        --primary:#0B2345;
        --primary-light:#15366b;
        --secondary:#10B8D4;
        --bg:#FAFBFC;
        --surface:#FFFFFF;
        --ink:#0B2345;
        --muted:#5B6B82;
        --accent:#EAF9FC;
      }
      .dark{
        --bg:#081426;
        --surface:#0F2038;
        --ink:#F3F6FA;
        --muted:#9FB0C6;
        --accent:rgba(16,184,212,0.10);
      }

      * { font-family:'Cairo', sans-serif; }
      body { margin:0; }

      .bg-brand-primary{ background-color:var(--primary); }
      .bg-brand-secondary{ background-color:var(--secondary); }
      .bg-brand-bg{ background-color:var(--bg); }
      .bg-brand-accent{ background-color:var(--accent); }
      .bg-surface{ background-color:var(--surface); }
      .text-brand-primary{ color:var(--ink); }
      .text-brand-secondary{ color:var(--secondary); }
      .text-brand-muted{ color:var(--muted); }
      .border-brand-accent{ border-color:var(--accent); }

      .gradient-hero{ background: radial-gradient(ellipse 80% 60% at 30% 0%, var(--accent) 0%, var(--bg) 55%); }
      .gradient-cta{ background: linear-gradient(135deg, var(--primary) 0%, #123a72 50%, var(--secondary) 140%); }
      .gradient-orb{ background: radial-gradient(circle at 50% 50%, rgba(16,184,212,0.35) 0%, rgba(16,184,212,0.08) 45%, transparent 70%); }

      .card-shadow{ box-shadow: 0 10px 40px -12px rgba(11,35,69,0.10), 0 2px 8px -2px rgba(11,35,69,0.06); }
      .card-shadow-lg{ box-shadow: 0 30px 80px -20px rgba(11,35,69,0.22), 0 8px 24px -8px rgba(11,35,69,0.08); }

      .glass{
        background: rgba(255,255,255,0.7);
        backdrop-filter: blur(18px) saturate(160%);
        -webkit-backdrop-filter: blur(18px) saturate(160%);
        border: 1px solid rgba(255,255,255,0.6);
      }
      .dark .glass{ background: rgba(15,32,56,0.7); border-color: rgba(255,255,255,0.08); }
      .glass-dark{
        background: rgba(11,35,69,0.55);
        backdrop-filter: blur(18px) saturate(160%);
        -webkit-backdrop-filter: blur(18px) saturate(160%);
        border: 1px solid rgba(255,255,255,0.14);
      }

      .reveal{ opacity:0; transition: opacity .85s ease-out, transform .85s cubic-bezier(.22,1,.36,1); will-change: transform, opacity; }
      .reveal-up{ transform: translateY(34px); }
      .reveal-down{ transform: translateY(-34px); }
      .reveal-left{ transform: translateX(-34px); }
      .reveal-right{ transform: translateX(34px); }
      .reveal-scale{ transform: scale(.94); }
      .reveal-fade{ transform: none; }
      .reveal-visible{ opacity:1 !important; transform: translateY(0) translateX(0) scale(1) !important; }

      @keyframes floatY { 0%,100%{ transform: translateY(0px);} 50%{ transform: translateY(-14px);} }
      .float{ animation: floatY 6s ease-in-out infinite; }
      .float-delay{ animation-delay: 1.2s; }
      .float-delay-2{ animation-delay: 2.4s; }

      @keyframes pulseGlow { 0%,100%{ opacity:.55; transform: scale(1);} 50%{ opacity:.9; transform: scale(1.08);} }
      .pulse-glow{ animation: pulseGlow 5s ease-in-out infinite; }

      @keyframes pulseRing { 0%{ box-shadow: 0 0 0 0 rgba(16,184,212,.55);} 100%{ box-shadow: 0 0 0 16px rgba(16,184,212,0);} }
      .pulse-ring{ animation: pulseRing 2.2s ease-out infinite; }

      @keyframes shine { 0%{ transform: translateX(-120%) skewX(-12deg);} 100%{ transform: translateX(220%) skewX(-12deg);} }
      .shine-sweep{ position:relative; overflow:hidden; }
      .shine-sweep::after{
        content:''; position:absolute; top:0; right:-40%; width:40%; height:100%;
        background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);
        transform: translateX(-120%) skewX(-12deg);
      }
      .shine-sweep:hover::after{ animation: shine 1.1s ease; }

      @keyframes lineGrow { from{ transform: scaleX(0);} to{ transform: scaleX(1);} }
      .line-grow{ transform-origin: right; animation: lineGrow 1.4s cubic-bezier(.22,1,.36,1) forwards; }

      @keyframes fadeInUp2 { from{ opacity:0; transform: translateY(16px);} to{ opacity:1; transform: translateY(0);} }
      .testimonial-anim{ animation: fadeInUp2 .6s cubic-bezier(.22,1,.36,1); }

      .hover-lift{ transition: transform .45s cubic-bezier(.22,1,.36,1), box-shadow .45s ease; }
      .hover-lift:hover{ transform: translateY(-8px); box-shadow: 0 30px 70px -20px rgba(11,35,69,0.20); }

      .img-zoom{ overflow:hidden; }
      .img-zoom img{ transition: transform .8s cubic-bezier(.22,1,.36,1); }
      .img-zoom:hover img{ transform: scale(1.08); }

      .btn-primary{ background: var(--primary); color:#fff; transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, background .35s ease; }
      .btn-primary:hover{ transform: translateY(-3px); box-shadow: 0 16px 32px -10px rgba(11,35,69,0.35); background: var(--primary-light); }

      .btn-whatsapp{ background: linear-gradient(135deg, #12c7a5, #10B8D4); color:#fff; transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease; }
      .btn-whatsapp:hover{ transform: translateY(-3px); box-shadow: 0 18px 36px -10px rgba(16,184,212,0.45); }

      .btn-outline{ border:1.5px solid var(--primary); color: var(--ink); background: transparent; transition: all .35s cubic-bezier(.22,1,.36,1); }
      .btn-outline:hover{ background: var(--primary); color:#fff; transform: translateY(-3px); }
      .dark .btn-outline{ border-color:#fff; }
      .dark .btn-outline:hover{ background:#fff; color:var(--primary); }

      .service-card{ transition: transform .5s cubic-bezier(.22,1,.36,1), box-shadow .5s ease, border-color .5s ease; }
      .service-card:hover{ transform: translateY(-8px); box-shadow: 0 30px 70px -20px rgba(11,35,69,0.22); border-color: var(--secondary); }

      .nav-link{ position:relative; }
      .nav-link::after{ content:''; position:absolute; right:0; bottom:-4px; width:0%; height:2px; background: var(--secondary); transition: width .35s ease; }
      .nav-link:hover::after{ width:100%; }

      .star-fill{ color:#F5B33D; fill:#F5B33D; }

      input, select{ color: var(--ink); }
      input::placeholder{ color: var(--muted); opacity:.7; }

      a:focus-visible, button:focus-visible, input:focus-visible, select:focus-visible, [tabindex]:focus-visible{
        outline: 2px solid var(--secondary);
        outline-offset: 3px;
        border-radius: 6px;
      }

      html{ scroll-behavior:smooth; }
    `}</style>
  );
}

/* ---------- Loading screen ---------- */
function LoadingScreen({ show }) {
  return (
    <div
      aria-hidden={!show}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-brand-bg transition-opacity duration-700 ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="w-14 h-14 rounded-2xl bg-brand-primary flex items-center justify-center animate-pulse">
          <Sparkles className="w-7 h-7 text-white" />
        </div>
        <div className="w-8 h-8 rounded-full border-2 border-brand-accent animate-spin" style={{ borderTopColor: "var(--secondary)" }} />
      </div>
    </div>
  );
}

/* ---------- Nav ---------- */
function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: "خدماتنا" },
    { href: "#why-us", label: "لماذا نحن" },
    { href: "#faq", label: "الأسئلة الشائعة" },
    { href: "#testimonials", label: "آراء العملاء" },
  ];

  return (
    <header
      dir="rtl"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? "glass card-shadow py-3" : "bg-transparent py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-brand-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg md:text-xl font-extrabold text-brand-primary">عنوان النظافة</span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nav-link text-sm font-semibold text-brand-primary/80 hover:text-brand-primary">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
            className="w-11 h-11 rounded-full bg-brand-primary/5 flex items-center justify-center hover:bg-brand-accent transition-colors"
          >
            {dark ? <Sun className="w-5 h-5 text-brand-primary" /> : <Moon className="w-5 h-5 text-brand-primary" />}
          </button>
          <a href={PHONE_LINK} aria-label="اتصل الآن" className="btn-outline rounded-full px-5 py-2.5 text-sm font-bold flex items-center gap-2">
            <Phone className="w-4 h-4" /> اتصل الآن
          </a>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="احجز عبر واتساب" className="btn-whatsapp rounded-full px-5 py-2.5 text-sm font-bold flex items-center gap-2 card-shadow">
            <MessageCircle className="w-4 h-4" /> احجز عبر واتساب
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setDark(!dark)}
            aria-label={dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الداكن"}
            className="w-11 h-11 rounded-full bg-brand-primary/5 flex items-center justify-center"
          >
            {dark ? <Sun className="w-5 h-5 text-brand-primary" /> : <Moon className="w-5 h-5 text-brand-primary" />}
          </button>
          <button onClick={() => setOpen(!open)} aria-label="القائمة" aria-expanded={open} className="w-11 h-11 rounded-full bg-brand-primary/5 flex items-center justify-center">
            {open ? <X className="w-5 h-5 text-brand-primary" /> : <Menu className="w-5 h-5 text-brand-primary" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass card-shadow mt-3 mx-4 rounded-3xl p-5 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-semibold text-brand-primary">
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <a href={PHONE_LINK} aria-label="اتصل الآن" className="btn-outline rounded-full px-5 py-3 text-sm font-bold flex-1 text-center">اتصل الآن</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="احجز عبر واتساب" className="btn-whatsapp rounded-full px-5 py-3 text-sm font-bold flex-1 text-center">واتساب</a>
          </div>
        </div>
      )}
    </header>
  );
}

/* ---------- Trust bar (hero) ---------- */
function TrustBar() {
  return (
    <Reveal delay={300} className="mt-12 w-full">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="glass rounded-2xl px-4 py-4 text-center card-shadow">
          <Star className="w-5 h-5 text-brand-secondary mx-auto mb-2" strokeWidth={1.8} />
          <div className="text-sm md:text-base font-extrabold text-brand-primary"><Counter value={4.9} decimals={1} /> / 5</div>
          <div className="text-[11px] md:text-xs text-brand-muted font-semibold mt-0.5">تقييم العملاء</div>
        </div>
        <div className="glass rounded-2xl px-4 py-4 text-center card-shadow">
          <Award className="w-5 h-5 text-brand-secondary mx-auto mb-2" strokeWidth={1.8} />
          <div className="text-sm md:text-base font-extrabold text-brand-primary"><Counter value={2500} suffix="+" /></div>
          <div className="text-[11px] md:text-xs text-brand-muted font-semibold mt-0.5">خدمة ناجحة</div>
        </div>
        <div className="glass rounded-2xl px-4 py-4 text-center card-shadow">
          <MapPin className="w-5 h-5 text-brand-secondary mx-auto mb-2" strokeWidth={1.8} />
          <div className="text-sm md:text-base font-extrabold text-brand-primary"><Counter value={100} suffix="%" /></div>
          <div className="text-[11px] md:text-xs text-brand-muted font-semibold mt-0.5">تغطية أحياء المدينة</div>
        </div>
        <div className="glass rounded-2xl px-4 py-4 text-center card-shadow">
          <ShieldCheck className="w-5 h-5 text-brand-secondary mx-auto mb-2" strokeWidth={1.8} />
          <div className="text-sm md:text-base font-extrabold text-brand-primary">مضمونة</div>
          <div className="text-[11px] md:text-xs text-brand-muted font-semibold mt-0.5">جودة الخدمة</div>
        </div>
      </div>
    </Reveal>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const imgRef = useParallax(0.22);
  return (
    <section dir="rtl" className="gradient-hero relative overflow-hidden min-h-screen flex items-center pt-32 pb-16 md:pt-24">
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full gradient-orb pulse-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 w-full relative">
        <div className="flex flex-col lg:flex-row items-center gap-14 lg:gap-12">
          <div style={{ flexBasis: "44%" }} className="w-full">
            <Reveal variant="right">
              <div className="flex flex-wrap items-center gap-3 mb-7">
                <div className="inline-flex items-center gap-2 bg-brand-accent border border-brand-accent rounded-full px-4 py-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-secondary" />
                  <span className="text-xs font-bold text-brand-primary">خدمات تنظيف معتمدة داخل المدينة المنورة</span>
                </div>
                <div className="inline-flex items-center gap-2 bg-surface border border-emerald-200 rounded-full px-3.5 py-2 card-shadow">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-600">متاح اليوم</span>
                </div>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-brand-primary leading-[1.08] mb-7">
                نظافة احترافية
                <br />
                <span className="text-brand-secondary">تبدأ من هنا</span>
              </h1>

              <p className="text-brand-muted text-lg md:text-xl leading-relaxed max-w-lg mb-10">
                خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة، بأيدٍ مدربة ومواد آمنة على أسرتك وأثاثك.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="احجز عبر واتساب" className="btn-whatsapp rounded-full px-9 py-5 text-base font-bold flex items-center gap-2 card-shadow-lg">
                  <MessageCircle className="w-5 h-5" /> احجز عبر واتساب
                </a>
                <a href={PHONE_LINK} aria-label="اتصل الآن" className="btn-outline rounded-full px-9 py-5 text-base font-bold flex items-center gap-2">
                  <Phone className="w-5 h-5" /> اتصل الآن
                </a>
              </div>
            </Reveal>

            <TrustBar />
          </div>

          <div style={{ flexBasis: "56%" }} className="w-full">
            <Reveal variant="scale" delay={150} className="relative">
              <div className="relative h-[440px] sm:h-[500px] md:h-[580px] lg:h-[640px] rounded-3xl overflow-hidden card-shadow-lg">
                <div ref={imgRef} className="absolute -inset-y-12 inset-x-0">
                  <SmartImage
                    src="https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?auto=compress&cs=tinysrgb&w=1400"
                    alt="فريق عنوان النظافة أثناء تنظيف صالة معيشة فاخرة في المدينة المنورة"
                    className="w-full h-full"
                    fallbackIcon={Sparkles}
                    width={1400}
                    height={1600}
                  />
                </div>
                <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(11,35,69,.45), transparent 45%)" }} />

                <div className="absolute top-6 right-6 glass card-shadow rounded-2xl px-4 py-3 flex items-center gap-2.5 float">
                  <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center">
                    <Clock className="w-4 h-4 text-brand-secondary" />
                  </div>
                  <span className="text-xs font-bold text-brand-primary whitespace-nowrap">خدمة سريعة</span>
                </div>

                <div className="absolute top-1/2 -translate-y-1/2 left-5 glass card-shadow rounded-2xl px-4 py-3 flex items-center gap-2.5 float float-delay">
                  <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4 text-brand-secondary" />
                  </div>
                  <span className="text-xs font-bold text-brand-primary whitespace-nowrap">مواد تنظيف آمنة</span>
                </div>

                <div className="absolute bottom-24 right-8 glass card-shadow rounded-2xl px-4 py-3 flex items-center gap-2.5 float float-delay-2">
                  <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center">
                    <Users className="w-4 h-4 text-brand-secondary" />
                  </div>
                  <span className="text-xs font-bold text-brand-primary whitespace-nowrap">فريق محترف</span>
                </div>

                <div className="absolute bottom-6 left-6 glass card-shadow rounded-2xl px-4 py-3 flex items-center gap-2.5 float">
                  <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center">
                    <Award className="w-4 h-4 text-brand-secondary" />
                  </div>
                  <span className="text-xs font-bold text-brand-primary whitespace-nowrap">أكثر من 2500 خدمة ناجحة</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Services ---------- */
const SERVICES = [
  { icon: Armchair, title: "تنظيف الكنب", desc: "تنظيف عميق يزيل البقع والروائح ويعيد للكنب نعومته الأصلية.", img: "https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1000" },
  { icon: Layers, title: "تنظيف السجاد", desc: "غسيل وتعقيم احترافي بأحدث الأجهزة وتجفيف سريع.", img: "https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=1000" },
  { icon: Blinds, title: "تنظيف الستائر", desc: "تنظيف دون فكها، بمواد لا تؤثر على الألوان أو القماش.", img: "https://images.pexels.com/photos/6197122/pexels-photo-6197122.jpeg?auto=compress&cs=tinysrgb&w=1000" },
  { icon: HomeIcon, title: "تنظيف المنازل", desc: "تنظيف شامل لكل أركان المنزل بمعايير فندقية دقيقة.", img: "https://images.pexels.com/photos/6197119/pexels-photo-6197119.jpeg?auto=compress&cs=tinysrgb&w=1000" },
  { icon: Users2, title: "تنظيف المجالس", desc: "عناية خاصة بمجالس الضيافة تليق باستقبال ضيوفك.", img: "https://images.pexels.com/photos/6196529/pexels-photo-6196529.jpeg?auto=compress&cs=tinysrgb&w=1000" },
];

function Services() {
  return (
    <section id="services" dir="rtl" className="py-28 md:py-36 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal className="max-w-xl mx-auto text-center mb-20">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">خدماتنا</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4 mb-5">كل ما يحتاجه منزلك من نظافة</h2>
          <p className="text-brand-muted text-lg leading-relaxed">خمس خدمات متخصصة، ينفذها فريق مدرب بأدوات ومواد عالية الجودة.</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 100}>
                <div className="service-card h-full bg-surface border border-brand-accent rounded-3xl overflow-hidden card-shadow">
                  <div className="img-zoom relative h-48">
                    <SmartImage src={s.img} alt={s.title} className="w-full h-full" fallbackIcon={Icon} width={700} height={560} />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(0deg, rgba(11,35,69,.55), transparent 55%)" }} />
                    <div className="absolute bottom-3 right-3 w-11 h-11 rounded-2xl glass-dark flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" strokeWidth={1.7} />
                    </div>
                  </div>
                  <div className="p-7">
                    <h3 className="text-lg font-extrabold text-brand-primary mb-2.5">{s.title}</h3>
                    <p className="text-sm text-brand-muted leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Stats band ---------- */
const STATS = [
  { value: 2500, suffix: "+", label: "خدمة ناجحة" },
  { value: 4.9, suffix: "", decimals: 1, label: "تقييم العملاء" },
  { value: 100, suffix: "%", label: "رضا العملاء" },
  { value: 7, suffix: "+", label: "سنوات خبرة" },
];

function Stats() {
  return (
    <section dir="rtl" className="py-20 md:py-28 bg-brand-primary">
      <div className="max-w-6xl mx-auto px-5 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 100} variant="scale">
            <div className="text-4xl md:text-5xl font-extrabold text-white mb-2">
              <Counter value={s.value} suffix={s.suffix} decimals={s.decimals || 0} />
            </div>
            <p className="text-white/60 text-sm font-semibold">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Why Us — Apple-style bento grid ---------- */
const WHY = [
  { icon: Clock, title: "التزام بالمواعيد", desc: "نصل في الوقت المحدد دون تأخير." },
  { icon: Wrench, title: "معدات احترافية", desc: "أجهزة تنظيف حديثة عالية الكفاءة." },
  { icon: Users, title: "فريق مدرب", desc: "عمالة مدربة على أعلى معايير الجودة." },
  { icon: Award, title: "نتائج عالية الجودة", desc: "نتائج ملموسة تفوق التوقعات." },
  { icon: Headset, title: "خدمة عملاء ممتازة", desc: "تواصل سريع وحل فوري لأي استفسار." },
  { icon: MapPin, title: "تغطية جميع الأحياء", desc: "نصل إلى جميع أحياء المدينة المنورة." },
];

function WhyUs() {
  return (
    <section id="why-us" dir="rtl" className="py-28 md:py-36 bg-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal className="max-w-xl mx-auto text-center mb-20">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">لماذا نحن</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">ثقة تُبنى بالتفاصيل</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            const big = i === 0;
            return (
              <Reveal key={w.title} delay={i * 90} className={big ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}>
                <div className={`hover-lift bg-brand-accent/40 rounded-3xl p-8 md:p-10 h-full flex flex-col ${big ? "justify-center items-center text-center lg:p-12" : ""}`}>
                  <div className="w-16 h-16 rounded-3xl bg-surface flex items-center justify-center card-shadow mb-6">
                    <Icon className="w-8 h-8 text-brand-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-extrabold text-brand-primary mb-2">{w.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed max-w-[240px]">{w.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Alternating detail showcase ---------- */
const DETAILS = [
  { title: "دقة في كل زاوية", desc: "نولي كل ركن من منزلك نفس القدر من الاهتمام، من أصعب البقع إلى أدق التفاصيل المخفية.", img: "https://images.pexels.com/photos/6195125/pexels-photo-6195125.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { title: "مواد آمنة ومعتمدة", desc: "نستخدم مواد تنظيف معتمدة وآمنة على أطفالك وحيواناتك الأليفة، دون التأثير على أثاثك.", img: "https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  { title: "فريق يحترم خصوصية منزلك", desc: "فريق مدرب بزي موحد يتعامل مع منزلك بمهنية واحترافية تامة من البداية للنهاية.", img: "https://images.pexels.com/photos/4108716/pexels-photo-4108716.jpeg?auto=compress&cs=tinysrgb&w=1200" },
];

function DetailSection() {
  return (
    <section dir="rtl" className="py-28 md:py-36 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal className="max-w-xl mx-auto text-center mb-20">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">جودة تُلمس</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">نعتني بكل تفاصيل منزلك</h2>
        </Reveal>

        <div className="flex flex-col gap-20 md:gap-28">
          {DETAILS.map((d, i) => (
            <Reveal key={d.title} variant={i % 2 ? "left" : "right"}>
              <div className={`flex flex-col ${i % 2 ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 md:gap-16`}>
                <div className="w-full md:w-1/2">
                  <div className="img-zoom rounded-3xl card-shadow-lg h-72 md:h-96">
                    <SmartImage src={d.img} alt={d.title} className="w-full h-full" width={900} height={700} />
                  </div>
                </div>
                <div className="w-full md:w-1/2">
                  <h3 className="text-2xl md:text-4xl font-extrabold text-brand-primary mb-5 leading-snug">{d.title}</h3>
                  <p className="text-brand-muted text-lg leading-relaxed max-w-md">{d.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Before / after slider ---------- */
function BeforeAfterSlider({ before, after, beforeAlt, afterAlt }) {
  const [pos, setPos] = useState(50);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPos((x / rect.width) * 100);
  };

  useEffect(() => {
    const move = (e) => {
      if (!dragging.current) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      updateFromClientX(clientX);
    };
    const up = () => { dragging.current = false; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", move);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", up);
    };
  }, []);

  const start = (e) => {
    dragging.current = true;
    updateFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
  };

  const handleKey = (e) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 5));
  };

  return (
    <div
      ref={containerRef}
      onMouseDown={start}
      onTouchStart={start}
      className="relative h-80 md:h-[440px] rounded-3xl overflow-hidden card-shadow-lg select-none"
      style={{ cursor: "ew-resize" }}
    >
      {afterErr ? (
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, var(--primary), #123a72)" }} />
      ) : (
        <img src={after} alt={afterAlt} width={1200} height={800} loading="lazy" decoding="async" onError={() => setAfterErr(true)} className="absolute inset-0 w-full h-full object-cover" />
      )}

      {beforeErr ? (
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,#33465e,#0B2345)", clipPath: `inset(0 ${100 - pos}% 0 0)` }} />
      ) : (
        <img
          src={before}
          alt={beforeAlt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          onError={() => setBeforeErr(true)}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
      )}

      <div className="absolute inset-y-0 pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="w-0.5 h-full bg-white/80" style={{ transform: "translateX(-50%)" }} />
      </div>

      <div
        role="slider"
        tabIndex={0}
        aria-label="مقارنة الكنب قبل وبعد التنظيف"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
        onKeyDown={handleKey}
        className="absolute top-1/2 w-11 h-11 rounded-full bg-white flex items-center justify-center card-shadow-lg"
        style={{ left: `${pos}%`, transform: "translate(-50%, -50%)", cursor: "ew-resize" }}
      >
        <ChevronLeft className="w-3.5 h-3.5 text-brand-primary" style={{ marginInlineEnd: -4 }} />
        <ChevronRight className="w-3.5 h-3.5 text-brand-primary" style={{ marginInlineStart: -4 }} />
      </div>

      <span className="absolute top-4 right-4 glass-dark text-white text-xs font-bold px-3 py-1.5 rounded-full">بعد</span>
      <span className="absolute top-4 left-4 glass-dark text-white text-xs font-bold px-3 py-1.5 rounded-full">قبل</span>
    </div>
  );
}

function BeforeAfter() {
  return (
    <section dir="rtl" className="py-28 md:py-36 bg-surface overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 md:px-10">
        <Reveal className="text-center mb-14">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">النتيجة تتحدث</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4 mb-4">شاهد الفرق بنفسك</h2>
          <p className="text-brand-muted text-lg">اسحب المؤشر لمقارنة الكنب قبل وبعد التنظيف الاحترافي.</p>
        </Reveal>
        <Reveal variant="scale">
          <BeforeAfterSlider
            before="https://images.pexels.com/photos/6196244/pexels-photo-6196244.jpeg?auto=compress&cs=tinysrgb&w=1200"
            after="https://images.pexels.com/photos/4239146/pexels-photo-4239146.jpeg?auto=compress&cs=tinysrgb&w=1200"
            beforeAlt="الكنب قبل التنظيف"
            afterAlt="الكنب بعد التنظيف الاحترافي"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */
const STEPS = [
  { icon: MessageCircle, title: "تواصل معنا", desc: "راسلنا عبر واتساب أو اتصل مباشرة." },
  { icon: Clock, title: "حدد الموعد", desc: "اختر الوقت الأنسب لك بكل مرونة." },
  { icon: Users, title: "يصل فريقنا", desc: "فريق مدرب يصل بالأدوات الكاملة." },
  { icon: Sparkles, title: "استمتع بالنظافة", desc: "نتائج نظيفة تدوم لفترة أطول." },
];

function HowItWorks() {
  return (
    <section id="how" dir="rtl" className="py-28 md:py-36 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <Reveal className="max-w-xl mx-auto text-center mb-20">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">كيف نعمل</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">أربع خطوات إلى منزل نظيف</h2>
        </Reveal>

        <div className="relative grid md:grid-cols-4 gap-10 md:gap-6">
          <div className="hidden md:block absolute top-8 right-0 left-0 h-px bg-brand-accent">
            <div className="line-grow h-full bg-brand-secondary" />
          </div>

          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 140} className="relative text-center">
                <div className="relative z-10 w-16 h-16 mx-auto rounded-2xl bg-brand-primary flex items-center justify-center card-shadow mb-6">
                  <Icon className="w-7 h-7 text-white" strokeWidth={1.7} />
                  <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-brand-secondary text-white text-[11px] font-extrabold flex items-center justify-center">{i + 1}</span>
                </div>
                <h3 className="font-extrabold text-brand-primary mb-2">{s.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed max-w-[220px] mx-auto">{s.desc}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Quick request form ---------- */
function QuickRequestForm() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", area: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "الاسم مطلوب";
    if (!/^0?5\d{8}$/.test(form.phone.trim())) nextErrors.phone = "أدخل رقم جوال سعودي صحيح";
    if (!form.service) nextErrors.service = "اختر نوع الخدمة";
    if (!form.area) nextErrors.area = "اختر الحي";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const text = `مرحباً، أرغب في حجز خدمة:\nالاسم: ${form.name}\nالجوال: ${form.phone}\nالخدمة: ${form.service}\nالحي: ${form.area}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noreferrer");
    setSent(true);
  };

  return (
    <section dir="rtl" className="py-28 md:py-36 bg-surface">
      <div className="max-w-2xl mx-auto px-5 md:px-10">
        <Reveal className="text-center mb-14">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">احجز الآن</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4 mb-4">اطلب خدمتك خلال دقيقة</h2>
          <p className="text-brand-muted text-lg">عبّي البيانات ونرسلها مباشرة لفريقنا عبر واتساب.</p>
        </Reveal>

        <Reveal>
          <div className="bg-brand-bg rounded-3xl p-7 md:p-10 card-shadow-lg space-y-5">
            <div>
              <label htmlFor="qf-name" className="block text-sm font-bold text-brand-primary mb-2">الاسم</label>
              <input
                id="qf-name"
                type="text"
                value={form.name}
                onChange={update("name")}
                placeholder="اسمك الكامل"
                aria-invalid={!!errors.name}
                className="w-full rounded-2xl border border-brand-accent bg-surface px-4 py-3.5 outline-none focus:border-brand-secondary transition-colors"
              />
              {errors.name && <p role="alert" className="text-red-500 text-xs mt-1.5">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="qf-phone" className="block text-sm font-bold text-brand-primary mb-2">رقم الجوال</label>
              <input
                id="qf-phone"
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                placeholder="05XXXXXXXX"
                aria-invalid={!!errors.phone}
                className="w-full rounded-2xl border border-brand-accent bg-surface px-4 py-3.5 outline-none focus:border-brand-secondary transition-colors"
              />
              {errors.phone && <p role="alert" className="text-red-500 text-xs mt-1.5">{errors.phone}</p>}
            </div>

            <div>
              <label htmlFor="qf-service" className="block text-sm font-bold text-brand-primary mb-2">نوع الخدمة</label>
              <select
                id="qf-service"
                value={form.service}
                onChange={update("service")}
                aria-invalid={!!errors.service}
                className="w-full rounded-2xl border border-brand-accent bg-surface px-4 py-3.5 outline-none focus:border-brand-secondary transition-colors"
              >
                <option value="">اختر الخدمة</option>
                {SERVICES.map((s) => (
                  <option key={s.title} value={s.title}>{s.title}</option>
                ))}
              </select>
              {errors.service && <p role="alert" className="text-red-500 text-xs mt-1.5">{errors.service}</p>}
            </div>

            <div>
              <label htmlFor="qf-area" className="block text-sm font-bold text-brand-primary mb-2">الحي</label>
              <select
                id="qf-area"
                value={form.area}
                onChange={update("area")}
                aria-invalid={!!errors.area}
                className="w-full rounded-2xl border border-brand-accent bg-surface px-4 py-3.5 outline-none focus:border-brand-secondary transition-colors"
              >
                <option value="">اختر الحي</option>
                {AREAS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
              {errors.area && <p role="alert" className="text-red-500 text-xs mt-1.5">{errors.area}</p>}
            </div>

            <button
              onClick={handleSubmit}
              aria-label="إرسال الطلب عبر واتساب"
              className="btn-whatsapp w-full rounded-2xl py-4 text-base font-extrabold flex items-center justify-center gap-2 card-shadow"
            >
              <MessageCircle className="w-5 h-5" /> إرسال الطلب عبر واتساب
            </button>

            {sent && <p role="status" className="text-emerald-600 text-sm font-semibold text-center">تم تجهيز طلبك، أكمل الإرسال داخل واتساب.</p>}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Testimonials ---------- */
const TESTIMONIALS = [
  { name: "أم عبدالله", role: "حي العوالي", text: "فريق دقيق بالمواعيد والنتيجة فاقت التوقعات، الكنب رجع لونه الأصلي.", photo: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200" },
  { name: "سعود المطيري", role: "حي الفيصلية", text: "تنظيف السجاد كان احترافي جداً، تعامل راقٍ من أول اتصال.", photo: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200" },
  { name: "نورة السالم", role: "حي قباء", text: "أفضل خدمة تنظيف منازل جربتها، الفريق مرتب ومحترم.", photo: "https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=200" },
  { name: "خالد العتيبي", role: "حي العزيزية", text: "ستائري رجعت جديدة تماماً، وسعر مناسب مقابل الجودة.", photo: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200" },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const next = () => setIndex((i) => (i + 1) % total);
  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const t = TESTIMONIALS[index];

  return (
    <section id="testimonials" dir="rtl" className="py-28 md:py-36 bg-brand-accent/40">
      <div className="max-w-4xl mx-auto px-5 md:px-10">
        <Reveal className="text-center mb-16">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">آراء العملاء</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">ثقة عملائنا شهادتنا</h2>
        </Reveal>

        <Reveal>
          <div className="glass card-shadow-lg rounded-[32px] p-9 md:p-14 text-center relative">
            <Quote className="w-14 h-14 mx-auto mb-2 text-brand-secondary/25" strokeWidth={1.2} />

            <div key={index} className="testimonial-anim">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 star-fill" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-brand-primary leading-relaxed font-semibold mb-9">{t.text}</p>
              <div className="flex items-center justify-center gap-3">
                <SmartImage src={t.photo} alt={t.name} className="w-12 h-12 rounded-full" fallbackIcon={Users} width={100} height={100} />
                <div className="text-right">
                  <p className="text-brand-primary font-extrabold">{t.name}</p>
                  <p className="text-brand-muted text-xs">{t.role}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 mt-10">
              <button onClick={prev} aria-label="الشهادة السابقة" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center card-shadow hover:-translate-y-0.5 transition-transform">
                <ChevronRight className="w-5 h-5 text-brand-primary" />
              </button>
              <div className="flex gap-2">
                {TESTIMONIALS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    aria-label={`عرض شهادة رقم ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-brand-secondary" : "w-1.5 bg-brand-primary/20"}`}
                  />
                ))}
              </div>
              <button onClick={next} aria-label="الشهادة التالية" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center card-shadow hover:-translate-y-0.5 transition-transform">
                <ChevronLeft className="w-5 h-5 text-brand-primary" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- FAQ (accordion + schema via useSEO) ---------- */
function FAQItem({ q, a, isOpen, onToggle, idx }) {
  return (
    <div className="border-b border-brand-accent last:border-0">
      <h3 className="m-0">
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${idx}`}
          id={`faq-button-${idx}`}
          className="w-full flex items-center justify-between gap-4 py-6 text-right"
        >
          <span className="text-base md:text-lg font-extrabold text-brand-primary">{q}</span>
          <ChevronDown className={`w-5 h-5 text-brand-secondary shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
        </button>
      </h3>
      <div id={`faq-panel-${idx}`} role="region" aria-labelledby={`faq-button-${idx}`} className="grid transition-all duration-300 ease-out" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
        <div className="overflow-hidden">
          <p className="text-brand-muted leading-relaxed pb-6">{a}</p>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" dir="rtl" className="py-28 md:py-36 bg-brand-bg">
      <div className="max-w-3xl mx-auto px-5 md:px-10">
        <Reveal className="text-center mb-14">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">الأسئلة الشائعة</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">كل ما تحتاج معرفته</h2>
        </Reveal>
        <Reveal>
          <div className="bg-surface rounded-3xl px-6 md:px-10 card-shadow">
            {FAQS.map((f, i) => (
              <FAQItem key={f.q} q={f.q} a={f.a} idx={i} isOpen={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Service areas ---------- */
function ServiceAreas() {
  return (
    <section dir="rtl" className="py-28 md:py-36 bg-brand-accent/40">
      <div className="max-w-5xl mx-auto px-5 md:px-10">
        <Reveal className="text-center mb-14">
          <span className="text-brand-secondary text-sm font-extrabold tracking-wide">مناطق الخدمة</span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary mt-4">نصل إليك أينما كنت</h2>
        </Reveal>
        <div className="flex flex-wrap justify-center gap-3">
          {AREAS.map((a, i) => (
            <Reveal key={a} delay={i * 60} variant="scale">
              <span className="inline-flex items-center gap-2 bg-surface rounded-full px-5 py-3 card-shadow text-sm font-bold text-brand-primary">
                <MapPin className="w-4 h-4 text-brand-secondary" />
                {a}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA ---------- */
function CTA() {
  return (
    <section dir="rtl" className="relative py-32 md:py-44 gradient-cta overflow-hidden">
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-white/10 blur-3xl pulse-glow" />
      <div className="absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-white/10 blur-3xl pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand-secondary/20 blur-3xl pulse-glow" />

      <div className="max-w-3xl mx-auto px-5 md:px-10 text-center relative">
        <Reveal variant="scale">
          <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">جاهزون لخدمتكم</h2>
          <p className="text-white/75 text-lg md:text-xl mb-3 max-w-xl mx-auto leading-relaxed">
            احجز الآن واستمتع بمنزل نظيف بمعايير احترافية، فريقنا على بُعد رسالة واحدة.
          </p>
          <p className="text-brand-secondary font-bold mb-10">احجز خلال أقل من دقيقة عبر واتساب.</p>
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="احجز عبر واتساب الآن" className="btn-whatsapp inline-flex items-center gap-3 rounded-full px-11 py-6 text-lg font-extrabold card-shadow-lg">
            <MessageCircle className="w-6 h-6" /> احجز عبر واتساب الآن
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function WhatsAppSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.33 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.11.1-1.79-.11-.41-.13-.94-.3-1.62-.6-2.85-1.23-4.71-4.1-4.85-4.29-.14-.19-1.16-1.54-1.16-2.94s.73-2.08.99-2.36c.26-.28.56-.35.75-.35h.53c.17 0 .4-.06.62.48.24.58.81 2 .88 2.14.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.36-.42.49-.14.14-.28.29-.12.57.16.28.72 1.19 1.55 1.93 1.06.95 1.96 1.24 2.24 1.38.28.14.44.12.6-.07.16-.19.68-.79.87-1.06.19-.28.37-.23.62-.14.26.09 1.63.77 1.91.91.28.14.47.21.53.33.07.12.07.68-.17 1.36Z" />
    </svg>
  );
}
function TikTokSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 5.82c-.9-.98-1.4-2.25-1.4-3.62h-3.15v13.6a2.6 2.6 0 1 1-2.6-2.6c.26 0 .5.03.74.09V9.98a5.75 5.75 0 0 0-.74-.05 5.85 5.85 0 1 0 5.85 5.85V8.6a8.9 8.9 0 0 0 4.9 1.47V6.9c-.86 0-2.6-.3-3.6-1.08Z" />
    </svg>
  );
}
function SnapchatSvg(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.3c2.9 0 4.9 2.2 4.98 5.06.04 1.1-.02 2 .07 2.62.07.5.32.6.7.6.5 0 1.02-.28 1.35-.28.45 0 .87.28.87.72 0 .55-.68.9-1.35 1.13-.3.1-.5.28-.42.62.2.85 1.13 1.6 2.35 1.98.24.08.4.2.37.44-.06.5-1 .8-1.55.9-.2.04-.3.14-.34.32-.05.24-.1.5-.5.57-.35.06-.83-.02-1.28-.02-.63 0-1 .2-1.62.68-.68.53-1.4 1.13-2.63 1.13s-1.94-.6-2.63-1.13c-.62-.48-1-.68-1.62-.68-.45 0-.93.08-1.28.02-.4-.07-.45-.33-.5-.57-.04-.18-.14-.28-.34-.32-.55-.1-1.5-.4-1.55-.9-.02-.24.13-.36.37-.44 1.22-.38 2.15-1.13 2.35-1.98.08-.34-.12-.52-.42-.62-.67-.23-1.35-.58-1.35-1.13 0-.44.42-.72.87-.72.33 0 .85.28 1.35.28.38 0 .63-.1.7-.6.09-.62.03-1.52.07-2.62C7.1 4.5 9.1 2.3 12 2.3Z" />
    </svg>
  );
}

function Footer() {
  const socials = [
    { Icon: WhatsAppSvg, href: WHATSAPP_LINK, label: "تابعنا على واتساب" },
    { Icon: TikTokSvg, href: "https://www.tiktok.com/@Onwan_clean", label: "تابعنا على تيك توك" },
    { Icon: SnapchatSvg, href: "https://www.snapchat.com/add/Onwan_clean", label: "تابعنا على سناب شات" },
    { Icon: Instagram, href: "https://www.instagram.com/Onwan_clean", label: "تابعنا على انستقرام" },
  ];

  return (
    <footer dir="rtl" className="bg-brand-primary pt-24 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-brand-secondary" />
              </div>
              <span className="text-xl font-extrabold text-white">عنوان النظافة</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              خدمات تنظيف احترافية للمنازل والكنب والسجاد والستائر داخل المدينة المنورة.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5">خدماتنا</h4>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-white/60 hover:text-brand-secondary transition-colors text-sm">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5">تواصل معنا</h4>
            <a href={PHONE_LINK} aria-label="اتصل بنا على 0504933043" className="flex items-center gap-2.5 text-white/70 hover:text-brand-secondary transition-colors mb-3 text-sm">
              <Phone className="w-4 h-4" /> 0504933043
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" aria-label="راسلنا عبر واتساب" className="flex items-center gap-2.5 text-white/70 hover:text-brand-secondary transition-colors mb-3 text-sm">
              <MessageCircle className="w-4 h-4" /> احجز عبر واتساب
            </a>
            <a href="mailto:info@onwan-clean.sa" className="flex items-center gap-2.5 text-white/60 hover:text-brand-secondary transition-colors mb-3 text-sm">
              info@onwan-clean.sa
            </a>
            <p className="flex items-center gap-2.5 text-white/60 text-sm mb-1">
              <MapPin className="w-4 h-4" /> المدينة المنورة، السعودية
            </p>
            <p className="flex items-center gap-2.5 text-white/50 text-xs">
              <Clock className="w-3.5 h-3.5" /> يومياً 8 صباحاً – 11 مساءً
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-5">تابعنا</h4>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-secondary transition-colors">
                  <Icon className="w-5 h-5 text-white" />
                </a>
              ))}
            </div>
            <p className="text-white/50 text-xs mt-4">@Onwan_clean</p>
          </div>
        </div>

        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">© {new Date().getFullYear()} عنوان النظافة. جميع الحقوق محفوظة.</p>
