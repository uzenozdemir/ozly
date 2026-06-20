import { useState, useEffect, useRef } from "react";
import {
  WHATSAPP_URL,
  WhatsAppIcon,
  Nav,
  Footer,
} from "./shared";

/* ─────────────────────────────────────────────────────────────
   HERO — Sinematic
   ───────────────────────────────────────────────────────────── */

const HERO_IMG =
  "https://images.pexels.com/photos/3847582/pexels-photo-3847582.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2400";

function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden bg-ink text-cream"
    >
      {/* Background image */}
      <img
        src={HERO_IMG}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-55 animate-fade-in"
      />
      {/* Cinematic gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/40 to-ink/95" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(242,201,180,0.18),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_85%,rgba(168,184,156,0.15),transparent_55%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-28 lg:pt-32 pb-32 lg:pb-40 min-h-screen flex flex-col justify-end">
        {/* Top kicker */}
        <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-terracotta-light animate-slide-up">
          <span className="h-px w-12 bg-terracotta-light/70" />
OZLY · butik web tasarım atölyesi
        </div>

        {/* Hero title */}
        <h1
          className="mt-8 font-serif text-[3rem] sm:text-7xl lg:text-[9rem] leading-[0.88] tracking-[-0.03em] animate-slide-up"
          style={{ animationDelay: "0.15s" }}
        >
          İşletmenizin
          <br />
          dijital{" "}
          <em className="italic text-terracotta-light">vitrinini</em>
          <br />
          zahmetsizce kurun.
        </h1>

        <p
          className="mt-10 max-w-2xl text-lg sm:text-xl text-cream/75 leading-relaxed font-light animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          Sektörünüz ne olursa olsun, işletmenize{" "}
          <strong className="text-cream">prestij</strong> katan, mobil uyumlu
          ve siber güvenli web siteleri tasarlıyoruz. Tasarımı önce gösteriyor,
          tam içinize sindiğinde teslim ediyoruz.
        </p>

        {/* CTAs */}
        <div
          className="mt-12 flex flex-wrap items-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.45s" }}
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 bg-[#25D366] hover:bg-cream hover:text-ink text-white px-8 py-5 text-base font-medium transition-all rounded-full animate-pulse-glow"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp ile Sipariş Verin
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#paketler"
            className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-cream/80 border-b border-cream/30 pb-1 hover:text-terracotta-light hover:border-terracotta-light transition-colors"
          >
            Paketleri inceleyin
          </a>
        </div>

        {/* Floating glass badges */}
        <div
          className="mt-16 grid grid-cols-3 gap-3 sm:gap-5 max-w-3xl animate-slide-up"
          style={{ animationDelay: "0.6s" }}
        >
          <FloatBadge
            label="Yükleme Hızı"
            value="1.2 sn"
            icon="⚡"
            tone="terra"
          />
          <FloatBadge
            label="Garanti"
            value="%100"
            icon="✓"
            tone="sage"
          />
          <FloatBadge
            label="Teslimat"
            value="3 Gün"
            icon="◷"
            tone="gold"
          />
        </div>
      </div>

      {/* Bottom: sector marquee */}
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-cream/10 bg-ink/60 backdrop-blur py-4 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-marquee text-cream/55">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            [
              "İnşaat & Mimarlık",
              "Sanayi & Üretim",
              "Lojistik",
              "Butik & Mağaza",
              "Kafe & Restoran",
              "Hukuk & Danışmanlık",
              "Sağlık & Güzellik",
              "Premium Otomotiv",
              "Eğitim & Kurs",
            ].map((name, i) => (
              <span
                key={`${k}-${i}`}
                className="font-serif text-lg italic flex items-center gap-12 tracking-wide"
              >
                {name}
                <span className="text-terracotta-light">✦</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hidden lg:flex absolute bottom-24 right-10 z-10 flex-col items-center gap-3 text-cream/50 text-[10px] tracking-[0.4em]">
        <span>SCROLL</span>
        <span className="h-12 w-px bg-gradient-to-b from-terracotta-light to-transparent" />
      </div>
    </section>
  );
}

function FloatBadge({
  label,
  value,
  icon,
  tone,
}: {
  label: string;
  value: string;
  icon: string;
  tone: "terra" | "sage" | "gold";
}) {
  const dot =
    tone === "terra"
      ? "bg-terracotta text-cream"
      : tone === "sage"
      ? "bg-sage-light text-ink"
      : "bg-cream text-ink";
  return (
    <div className="group relative bg-cream/[0.07] backdrop-blur-md border border-cream/15 px-4 py-4 sm:px-5 sm:py-5 rounded-2xl hover:bg-cream/[0.12] hover:-translate-y-1 transition-all duration-300 animate-float-soft">
      <div className="flex items-center gap-3">
        <span
          className={
            "shrink-0 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-base " +
            dot
          }
        >
          {icon}
        </span>
        <div>
          <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.3em] text-cream/55">
            {label}
          </div>
          <div className="font-serif text-lg sm:text-2xl text-cream mt-0.5">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STRIP — Trust strip right after hero
   ───────────────────────────────────────────────────────────── */

function TrustStrip() {
  const items = [
    "120+ Mutlu Müşteri",
    "★ 4.9 / 5 Müşteri Memnuniyeti",
    "8 Yıllık Tecrübe",
    "Türkiye'nin Her Şehrine Hizmet",
  ];
  return (
    <section className="bg-ink/95 text-cream/70 py-6 border-b border-cream/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center text-[11px] uppercase tracking-[0.25em]">
        {items.map((i) => (
          <div key={i} className="flex items-center justify-center gap-2">
            <span className="text-terracotta-light">◆</span>
            {i}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   WHY US — Dynamic luxury cards
   ───────────────────────────────────────────────────────────── */

function Icon3D({ kind }: { kind: "shield" | "bolt" | "diamond" }) {
  // Custom inline SVG "3D-ish" icons
  if (kind === "shield") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E89A78" />
            <stop offset="100%" stopColor="#C76A45" />
          </linearGradient>
        </defs>
        <path
          d="M32 4 L56 14 V30 C56 46 44 56 32 60 C20 56 8 46 8 30 V14 Z"
          fill="url(#g1)"
        />
        <path
          d="M32 8 L52 16 V30 C52 43 42 52 32 56 C22 52 12 43 12 30 V16 Z"
          fill="rgba(255,255,255,0.18)"
        />
        <path
          d="M22 32 L29 39 L43 25"
          stroke="#FBF6EC"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    );
  }
  if (kind === "bolt") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12">
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A8B89C" />
            <stop offset="100%" stopColor="#4B5A47" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="url(#g2)" />
        <circle cx="32" cy="32" r="24" fill="rgba(255,255,255,0.12)" />
        <path
          d="M34 12 L20 36 H30 L28 52 L44 28 H34 Z"
          fill="#FBF6EC"
        />
      </svg>
    );
  }
  // diamond
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12">
      <defs>
        <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F7EFDF" />
          <stop offset="50%" stopColor="#E89A78" />
          <stop offset="100%" stopColor="#C76A45" />
        </linearGradient>
      </defs>
      <path
        d="M32 6 L54 24 L32 60 L10 24 Z"
        fill="url(#g3)"
      />
      <path
        d="M32 6 L42 24 L32 60 L22 24 Z"
        fill="rgba(255,255,255,0.25)"
      />
      <path
        d="M10 24 H54"
        stroke="rgba(31,26,20,0.25)"
        strokeWidth="1"
      />
      <path
        d="M22 24 L32 60 L42 24"
        stroke="rgba(31,26,20,0.15)"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

function WhyUs() {
  const items = [
    {
      icon: "shield" as const,
      title: "Anahtar Teslim Güvenlik",
      text:
        "Domain, hosting, SSL ve güncellemeler — hepsi bizden. Tek bir teknik adım atmadan, tam donanımlı bir siteye sahip oluyorsunuz.",
      tag: "01 · Sıfır karmaşa",
    },
    {
      icon: "bolt" as const,
      title: "Üstün Hız & Performans",
      text:
        "1.2 saniyenin altında yüklenen, Google PageSpeed'de 95+ puan alan, saldırılara kapalı premium altyapılar üzerinde çalışıyoruz.",
      tag: "02 · Performans odaklı",
    },
    {
      icon: "diamond" as const,
      title: "Şeffaf, Premium Fiyatlandırma",
      text:
        "Gizli maliyet, sürpriz fatura, küçük yazılı maddeler yok. Net paket, net fiyat — yatırımınızın her kuruşu yerinde.",
      tag: "03 · Söz, sözdür",
    },
  ];

  return (
    <section
      id="neden"
      className="relative py-28 lg:py-40 bg-cream"
    >
      {/* Soft glows */}
      <div className="pointer-events-none absolute top-20 -left-20 h-80 w-80 rounded-full bg-terracotta-soft/30 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 -right-20 h-96 w-96 rounded-full bg-sage-light/25 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-16">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.4em] text-sage-dark">
              — Neden bizi seçmelisiniz?
            </div>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.02] tracking-tight">
              Sıfır stres,{" "}
              <em className="italic text-terracotta">net sonuç</em>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-lg text-ink-soft leading-relaxed">
              Web sitenizin olmasını isteyip de teknik karmaşadan korkanlar
              için kurulduk. Üç söz veriyoruz; üçünü de tutuyoruz.
            </p>
          </div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {items.map((it, i) => (
            <article
              key={i}
              className="group relative rounded-[28px] bg-cream-50 border border-cream-200 p-8 lg:p-10 overflow-hidden hover:-translate-y-2 hover:shadow-[0_30px_70px_-25px_rgba(31,26,20,0.3)] transition-all duration-500"
            >
              {/* Hover gradient sweep */}
              <div className="pointer-events-none absolute -inset-1 bg-gradient-to-tr from-terracotta-soft/0 via-terracotta-soft/40 to-sage-light/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl" />

              <div className="relative">
                {/* Tag */}
                <div className="text-[10px] uppercase tracking-[0.3em] text-terracotta">
                  {it.tag}
                </div>

                {/* Icon */}
                <div className="mt-6 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                  <Icon3D kind={it.icon} />
                </div>

                {/* Title */}
                <h3 className="mt-7 font-serif text-2xl lg:text-3xl text-ink leading-tight">
                  {it.title}
                </h3>

                {/* Underline */}
                <div className="mt-4 h-px w-10 bg-terracotta group-hover:w-24 transition-all duration-500" />

                <p className="mt-5 text-ink-soft leading-relaxed">
                  {it.text}
                </p>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-ink border-b border-ink/40 pb-1 group-hover:text-terracotta group-hover:border-terracotta transition-colors"
                >
                  Konuşalım →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   PACKAGES — Premium showcase
   ───────────────────────────────────────────────────────────── */

function Packages() {
  const tiers = [
    {
      paketNo: "01",
      name: "Başlangıç",
      tagline: "Hızlı ve etkili tanıtım",
      price: "9.900",
      blurb:
        "İşletmenizi internette güçlü bir şekilde temsil eden, hızlı yüklenen tek sayfa premium tanıtım siteniz.",
      features: [
        "Tek sayfa, modern tasarım",
        "Mobil ve tablet tam uyum",
        "WhatsApp yönlendirme butonu",
        "İlk yıl domain & hosting bizden",
      ],
      featured: false,
      detailHref: "#/paket/baslangic",
      demoHref: "#/demo/baslangic",
      badge: undefined,
    },
    {
      paketNo: "02",
      name: "Profesyonel",
      tagline: "Kurumsal hissi yaratan tasarım",
      price: "14.900",
      blurb:
        "Hizmetlerinizi ve markanızı çok yönlü anlatan, profesyonel hisli kurumsal web siteniz.",
      features: [
        "4–5 sayfa özel kurumsal tasarım",
        "Mobil & tablet kusursuz uyum",
        "Galeri ve gelişmiş iletişim formu",
        "İlk yıl domain & hosting bizden",
      ],
      featured: true,
      detailHref: "#/demo/profesyonel",
      demoHref: "#/demo/profesyonel",
      badge: "★ Prestij Seçimi",
    },
    {
      paketNo: "03",
      name: "Kurumsal Plus",
      tagline: "Premium dijital deneyim",
      price: "19.900",
      blurb:
        "Sınırsız sayfa, özel animasyonlar, premium portfolyo modülleri — markanıza yakışan zirve.",
      features: [
        "Sınırsız sayfa, %100 özel tasarım",
        "Dinamik animasyonlar & video",
        "Premium portfolyo modülleri",
        "İlk yıl domain, hosting & SSL",
      ],
      featured: false,
      detailHref: "#/paket/kurumsal",
      demoHref: "#/demo/kurumsal",
      badge: undefined,
    },
  ];

  return (
    <section
      id="paketler"
      className="relative py-28 lg:py-40 bg-cream-100/70"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="text-[11px] uppercase tracking-[0.4em] text-sage-dark">
            — Paketlerimiz
          </div>
          <h2 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.02] tracking-tight">
            Net fiyat,{" "}
            <em className="italic text-terracotta">prestijli seçenekler</em>.
          </h2>
          <p className="mt-6 text-lg text-ink-soft">
            Üç paket, üç farklı vizyon. Her birinde alan adı ve hosting ilk yıl
            bizden — siz sadece işinize odaklanın.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-7 items-stretch">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={
                "group relative rounded-[32px] p-8 lg:p-10 flex flex-col overflow-hidden transition-all duration-500 " +
                (t.featured
                  ? "bg-ink text-cream border border-terracotta/40 shadow-[0_40px_80px_-30px_rgba(31,26,20,0.5)] md:-translate-y-6 hover:-translate-y-8"
                  : "bg-cream-50 text-ink border border-cream-200 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgba(31,26,20,0.25)]")
              }
            >
              {/* Featured glow background */}
              {t.featured && (
                <>
                  <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-terracotta/25 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-sage/15 blur-3xl" />
                </>
              )}

              {t.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] bg-terracotta text-cream px-4 py-1.5 rounded-full whitespace-nowrap shadow-lg font-medium">
                  {t.badge}
                </span>
              )}

              <div className="relative">
                <div
                  className={
                    "text-[10px] uppercase tracking-[0.35em] " +
                    (t.featured ? "text-terracotta-light" : "text-sage-dark")
                  }
                >
                  Paket · {t.paketNo}
                </div>
                <h3 className="mt-2 font-serif text-3xl lg:text-4xl tracking-tight">
                  {t.name}
                </h3>
                <p
                  className={
                    "mt-1.5 text-sm " +
                    (t.featured ? "text-cream/65" : "text-ink-soft")
                  }
                >
                  {t.tagline}
                </p>
              </div>

              {/* Price */}
              <div className="relative mt-7 flex items-baseline gap-2">
                <span
                  className={
                    "font-serif text-6xl lg:text-7xl tracking-tight leading-none "
                  }
                >
                  {t.price}
                </span>
                <span
                  className={
                    "font-serif text-3xl " +
                    (t.featured ? "text-terracotta-light" : "text-terracotta")
                  }
                >
                  ₺
                </span>
              </div>
              <div
                className={
                  "text-[10px] uppercase tracking-[0.3em] mt-2 " +
                  (t.featured ? "text-cream/55" : "text-ink-soft")
                }
              >
                Tek seferlik · KDV dahil
              </div>

              <div
                className={
                  "relative my-7 h-px w-full " +
                  (t.featured ? "bg-cream/15" : "bg-cream-200")
                }
              />

              <p
                className={
                  "relative text-[15px] leading-relaxed mb-7 " +
                  (t.featured ? "text-cream/80" : "text-ink-soft")
                }
              >
                {t.blurb}
              </p>

              <ul className="relative space-y-3 text-sm flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span
                      className={
                        "mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] shrink-0 " +
                        (t.featured
                          ? "bg-terracotta/30 text-terracotta-light"
                          : "bg-sage-light/30 text-sage-dark")
                      }
                    >
                      ✓
                    </span>
                    <span
                      className={t.featured ? "text-cream/90" : "text-ink-soft"}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTAs */}
              <div className="relative mt-8 space-y-2.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={
                    "inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium transition-colors uppercase tracking-[0.2em] " +
                    (t.featured
                      ? "bg-terracotta text-cream hover:bg-cream hover:text-ink"
                      : "bg-ink text-cream hover:bg-terracotta")
                  }
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Sipariş Ver
                </a>
                <a
                  href={t.demoHref}
                  className={
                    "relative inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium overflow-hidden shimmer-pass transition-colors " +
                    (t.featured
                      ? "bg-cream text-ink hover:bg-terracotta hover:text-cream animate-glow-terra"
                      : "bg-cream-100 text-ink hover:bg-cream-200")
                  }
                >
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-pulse" />
                    Canlı Demoyu İncele →
                  </span>
                </a>
                {t.detailHref && t.detailHref !== t.demoHref && (
                  <a
                    href={t.detailHref}
                    className={
                      "inline-flex w-full items-center justify-center text-[11px] uppercase tracking-[0.3em] py-2 transition-colors " +
                      (t.featured
                        ? "text-cream/60 hover:text-cream"
                        : "text-ink-soft hover:text-terracotta")
                    }
                  >
                    Paket detayları →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-ink-soft">
          Hangi paket size uygun emin değil misiniz?{" "}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="text-terracotta hover:underline font-medium"
          >
            WhatsApp'tan yazın
          </a>
          , birlikte karar verelim.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   PORTFOLIO — Horizontal carousel showcasing demo screenshots
   Since we don't have screenshot images, we render miniature
   "site preview" cards that visually resemble each demo.
   ───────────────────────────────────────────────────────────── */

function PortfolioCarousel() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.82;
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative py-28 lg:py-40 bg-ink text-cream overflow-hidden">
      {/* Subtle gold glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-terracotta/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.4em] text-terracotta-light">
              — Başarı vitrini
            </div>
            <h2 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight">
              Tamamladığımız
              <br />
              <em className="italic text-terracotta-light">projelerden kesitler</em>.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3 flex flex-col justify-end">
            <p className="text-cream/70 leading-relaxed">
              Birkaç paket, birçok sektör — sonuç her zaman aynı:
              <em className="italic"> içinize sinen </em>
              bir dijital kimlik.
            </p>
          </div>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-[10px] uppercase tracking-[0.4em] text-cream/55">
            ← Yatay olarak kaydırın →
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="h-11 w-11 border border-cream/25 text-cream hover:bg-terracotta hover:border-terracotta transition-colors flex items-center justify-center rounded-full"
              aria-label="Önceki"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="h-11 w-11 border border-cream/25 text-cream hover:bg-terracotta hover:border-terracotta transition-colors flex items-center justify-center rounded-full"
              aria-label="Sonraki"
            >
              →
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollerRef}
          className="hide-scrollbar -mx-6 lg:-mx-10 px-6 lg:px-10 flex gap-5 lg:gap-7 overflow-x-auto snap-x snap-mandatory pb-4"
          style={{ scrollPaddingLeft: "1.5rem" }}
        >
          <PortfolioCard
            href="#/demo/kurumsal"
            tag="Kurumsal Plus · 19.900 ₺"
            client="APEX Performance & Luxury Motors"
            description="Premium oto galeri & özel garaj — dark mode, sinematik animasyonlar, etkileşimli proje galerisi."
            sector="OTOMOTİV · LÜKS"
            preview={<ApexPreview />}
          />
          <PortfolioCard
            href="#/demo/profesyonel"
            tag="Profesyonel · 14.900 ₺"
            client="MERAM Mimarlık Stüdyosu"
            description="Kurumsal mimarlık stüdyosu — asimetrik portfolyo grid, ekip sayfası ve gelişmiş teklif formu."
            sector="MİMARLIK · KURUMSAL"
            preview={<MeramPreview />}
          />
          <PortfolioCard
            href="#/demo/baslangic"
            tag="Başlangıç · 9.900 ₺"
            client="Atölye Norra"
            description="İç mimarlık stüdyosu — sıcak, butik ve insan odaklı tek sayfa tanıtım sitesi."
            sector="İÇ MİMARLIK · BUTİK"
            preview={<NorraPreview />}
          />
          <PortfolioCard
            href={WHATSAPP_URL}
            tag="Yakında"
            client="Sıradaki Hikâye Sizinki Olsun"
            description="Markanızın hikâyesini birlikte yazmak için sabırsızlanıyoruz. WhatsApp'tan başlayalım."
            sector="HER SEKTÖR"
            preview={<NextPreview />}
            external
          />
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({
  href,
  tag,
  client,
  description,
  sector,
  preview,
  external,
}: {
  href: string;
  tag: string;
  client: string;
  description: string;
  sector: string;
  preview: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="group snap-start shrink-0 w-[88%] sm:w-[78%] md:w-[58%] lg:w-[48%] bg-[#252119] border border-cream/10 rounded-[28px] overflow-hidden hover:border-terracotta/50 hover:-translate-y-1 transition-all duration-500"
    >
      {/* Preview window */}
      <div className="relative h-[300px] sm:h-[360px] lg:h-[400px] bg-ink overflow-hidden">
        {/* Browser chrome */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-ink/80 backdrop-blur border-b border-cream/10 px-4 py-2 flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 text-[10px] uppercase tracking-[0.2em] text-cream/40">
            {sector}
          </span>
        </div>

        <div className="absolute inset-0 pt-9 transition-transform duration-700 group-hover:scale-105">
          {preview}
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-ink/70 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <span className="inline-flex items-center gap-3 bg-terracotta text-cream px-7 py-4 rounded-full text-sm uppercase tracking-[0.25em] font-medium">
            {external ? "WhatsApp'tan başlayın" : "Demoyu İncele"} →
          </span>
        </div>
      </div>

      {/* Meta */}
      <div className="p-7 lg:p-8">
        <div className="text-[10px] uppercase tracking-[0.3em] text-terracotta-light">
          {tag}
        </div>
        <h3 className="mt-3 font-serif text-2xl lg:text-3xl text-cream leading-tight">
          {client}
        </h3>
        <p className="mt-3 text-sm text-cream/65 leading-relaxed">
          {description}
        </p>
      </div>
    </a>
  );
}

/* Mini visual previews — pure CSS/SVG, evoke each demo */

function ApexPreview() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#0E0D0B] via-[#181410] to-[#0A0908] overflow-hidden">
      {/* Nav */}
      <div className="absolute top-0 left-0 right-0 px-4 py-3 flex items-center justify-between text-[8px] tracking-[0.3em] text-[#C9A85C]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center border border-[#C9A85C] font-serif text-[7px]">
            A
          </span>
          <span>APEX</span>
        </div>
        <div className="flex gap-3 text-cream/40">
          <span>SHOWROOM</span>
          <span>GARAJ</span>
          <span>İLETİŞİM</span>
        </div>
      </div>

      {/* Radial gold */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(201,168,92,0.25),transparent_55%)]" />

      {/* Big hero text */}
      <div className="absolute bottom-6 left-5 right-5">
        <div className="text-[8px] tracking-[0.4em] text-[#C9A85C] mb-2">
          — BMW M · MERCEDES-AMG · AUDI RS
        </div>
        <div className="font-serif text-cream text-3xl sm:text-5xl leading-[0.9]">
          Mükemmelliği
        </div>
        <div className="font-serif italic text-[#C9A85C] text-3xl sm:text-5xl leading-[0.9]">
          sürüyoruz.
        </div>
        <div className="mt-3 inline-flex items-center gap-2 bg-[#C9A85C] text-[#0A0908] text-[8px] tracking-[0.3em] px-2.5 py-1.5">
          SHOWROOM'U KEŞFET →
        </div>
      </div>

      {/* Top-right counter */}
      <div className="absolute top-9 right-4 font-serif text-[#C9A85C]">
        <span className="text-2xl">01</span>
        <span className="text-[10px] mx-0.5">/</span>
        <span className="text-[10px]">05</span>
      </div>
    </div>
  );
}

function MeramPreview() {
  return (
    <div className="relative h-full w-full bg-[#EDE6D9] overflow-hidden">
      {/* Top nav */}
      <div className="absolute top-0 left-0 right-0 px-4 py-3 flex items-center justify-between bg-[#1C1B19] text-[#F0EAE0]">
        <div className="flex items-center gap-1.5">
          <span className="inline-flex h-4 w-4 items-center justify-center border border-[#F0EAE0] font-serif text-[7px]">
            M
          </span>
          <span className="text-[8px] tracking-[0.3em]">MERAM</span>
        </div>
        <div className="flex gap-3 text-[8px] tracking-[0.25em] text-[#F0EAE0]/70">
          <span>KURUMSAL</span>
          <span>PROJELERİMİZ</span>
          <span>İLETİŞİM</span>
        </div>
      </div>

      {/* Content */}
      <div className="absolute top-9 inset-x-0 bottom-0 p-5 grid grid-cols-12 gap-2">
        <div className="col-span-5 flex flex-col justify-center">
          <div className="text-[8px] tracking-[0.4em] text-[#7B5E3F]">
            — KURUMSAL · 01
          </div>
          <div className="mt-2 font-serif text-[#1C1B19] text-2xl leading-[0.95]">
            On beş yıl,
          </div>
          <div className="font-serif italic text-[#7B5E3F] text-xl leading-[0.95]">
            tek disiplin.
          </div>
          <div className="mt-3 text-[8px] text-[#3D352B] leading-tight">
            MERAM Mimarlık 2009'dan bu yana İstanbul'da konut, ticari ve otel
            projeleri tasarlıyor.
          </div>
        </div>

        {/* Asymmetric image grid (project tiles) */}
        <div className="col-span-7 grid grid-cols-3 grid-rows-3 gap-1.5">
          <div className="col-span-2 row-span-2 bg-gradient-to-br from-[#3a3024] to-[#15110C]" />
          <div className="bg-gradient-to-br from-[#5a4a3a] to-[#2a2418]" />
          <div className="bg-gradient-to-br from-[#7B5E3F] to-[#3a2e1f]" />
          <div className="col-span-2 bg-gradient-to-br from-[#2a2418] to-[#0F0C08]" />
          <div className="bg-gradient-to-br from-[#4a3a2a] to-[#1a140e]" />
        </div>
      </div>
    </div>
  );
}

function NorraPreview() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-[#3a2e22] via-[#2B241D] to-[#1a140e] overflow-hidden">
      {/* Nav */}
      <div className="absolute top-0 left-0 right-0 px-4 py-3 flex items-center justify-between text-[8px] tracking-[0.25em] text-[#F4EFE6]">
        <span className="font-serif text-sm">
          atölye <span className="italic">norra</span>
        </span>
        <div className="flex gap-3 text-[#F4EFE6]/60">
          <span>HAKKIMIZDA</span>
          <span>HİZMETLER</span>
          <span>İLETİŞİM</span>
        </div>
      </div>

      {/* Image area placeholder with gradient layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(216,191,160,0.25),transparent_60%)]" />

      {/* Hero text */}
      <div className="absolute bottom-5 left-5 right-5">
        <div className="text-[8px] tracking-[0.3em] text-[#D8BFA0] mb-2 inline-flex items-center gap-2">
          <span className="h-px w-6 bg-[#D8BFA0]" />
          İÇ MİMARLIK · İSTANBUL
        </div>
        <div className="font-serif text-[#F4EFE6] text-2xl sm:text-4xl leading-[0.95]">
          Yaşadığınız mekânı,
        </div>
        <div className="font-serif italic text-[#D8BFA0] text-xl sm:text-3xl leading-[0.95]">
          hissedilen bir esere.
        </div>
        <div className="mt-3 inline-flex items-center gap-2 bg-[#F4EFE6] text-[#2B241D] text-[8px] tracking-[0.3em] px-2.5 py-1.5">
          PROJELERİMİZİ İNCELEYİN →
        </div>
      </div>
    </div>
  );
}

function NextPreview() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-cream via-cream-100 to-cream-200 overflow-hidden flex items-center justify-center">
      <div className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-terracotta-soft/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-sage-light/40 blur-3xl" />

      <div className="relative text-center px-6">
        <div className="text-[10px] tracking-[0.4em] text-terracotta">
          — SIRADAKİ HİKÂYE
        </div>
        <div className="mt-3 font-serif text-ink text-3xl sm:text-4xl leading-tight">
          Sizinki <em className="italic text-terracotta">olabilir</em>.
        </div>
        <div className="mt-5 inline-flex items-center gap-2 bg-ink text-cream text-[10px] tracking-[0.3em] uppercase px-4 py-2.5 rounded-full">
          <WhatsAppIcon className="h-3 w-3 text-[#25D366]" />
          WhatsApp'tan yazın
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   HOW WE WORK — Compact 3-step
   ───────────────────────────────────────────────────────────── */

function HowWeWork() {
  const steps = [
    {
      n: "01",
      t: "Bize Yazın",
      d: "WhatsApp üzerinden işinizi ve isteklerinizi 5 dakikada anlatın.",
    },
    {
      n: "02",
      t: "Tasarım Aşaması",
      d: "Size özel ilk taslağı 3 iş gününde hazırlayıp onayınıza sunalım.",
    },
    {
      n: "03",
      t: "Yayına Alma",
      d: "Onayınızla birlikte sitenizi dünyaya açalım. Domain, hosting hepsi bizden.",
    },
  ];

  return (
    <section id="nasil" className="relative py-28 lg:py-40 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="text-[11px] uppercase tracking-[0.4em] text-sage-dark">
            — Basit çalışma süreci
          </div>
          <h2 className="mt-5 font-serif text-5xl sm:text-6xl lg:text-7xl text-ink leading-[1.02] tracking-tight">
            Üç adım.{" "}
            <em className="italic text-terracotta">Bu kadar</em>.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-cream-200">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group bg-cream-50 p-10 lg:p-12 hover:bg-cream-100 transition-colors relative overflow-hidden"
            >
              <div className="font-serif text-[9rem] leading-none text-terracotta-soft/40 group-hover:text-terracotta-soft transition-colors absolute -bottom-12 right-4 pointer-events-none">
                {s.n}
              </div>
              <div className="relative">
                <div className="text-[10px] uppercase tracking-[0.3em] text-terracotta">
                  Adım {s.n}
                </div>
                <h3 className="mt-3 font-serif text-3xl text-ink">{s.t}</h3>
                <div className="mt-4 h-px w-10 bg-terracotta" />
                <p className="mt-5 text-ink-soft leading-relaxed max-w-xs">
                  {s.d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   CONTACT — Premium dark anthracite block
   ───────────────────────────────────────────────────────────── */

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section
      id="iletisim"
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-10"
    >
      <div className="relative max-w-7xl mx-auto rounded-[40px] bg-ink text-cream overflow-hidden shadow-[0_40px_100px_-30px_rgba(31,26,20,0.5)]">
        {/* Glows */}
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-terracotta/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />

        <div className="relative grid lg:grid-cols-12 gap-12 lg:gap-16 p-8 sm:p-12 lg:p-20">
          {/* Left */}
          <div className="lg:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.4em] text-terracotta-light">
              — İletişim
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              İlk{" "}
              <em className="italic text-terracotta-light">adımı</em>{" "}
              birlikte atalım.
            </h2>
            <p className="mt-7 text-cream/70 leading-relaxed max-w-md">
              WhatsApp en hızlı yol. Yazın, ortalama{" "}
              <strong className="text-cream">15 dakika</strong> içinde size geri
              dönüş yapalım.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-9 group flex items-center justify-between gap-5 rounded-3xl bg-[#1A1611] hover:bg-[#25D366] transition-colors p-5 sm:p-6 text-cream border border-cream/10 hover:border-[#25D366]"
            >
              <div className="flex items-center gap-4">
                <span className="h-14 w-14 rounded-2xl bg-[#25D366] group-hover:bg-cream group-hover:text-[#25D366] flex items-center justify-center text-cream transition-colors">
                  <WhatsAppIcon className="h-7 w-7" />
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-cream/55">
                    En hızlı yol
                  </div>
                  <div className="font-serif text-xl">
                    WhatsApp'tan yazın
                  </div>
                  <div className="text-sm text-cream/65 mt-0.5">
                    Ortalama cevap süresi 15 dk
                  </div>
                </div>
              </div>
              <span className="text-2xl group-hover:translate-x-1 transition-transform">→</span>
            </a>

            <div className="mt-8 space-y-4">
              <a
                href="tel:+905550000000"
                className="flex items-center gap-4 group"
              >
                <span className="h-11 w-11 rounded-full border border-cream/15 group-hover:bg-terracotta group-hover:border-terracotta flex items-center justify-center transition-colors">
                  ☎
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-cream/55">
                    Telefon
                  </div>
                  <div className="font-serif text-base">+90 555 000 00 00</div>
                </div>
              </a>
              <a
                href="mailto:merhaba@ozly.com"
                className="flex items-center gap-4 group"
              >
                <span className="h-11 w-11 rounded-full border border-cream/15 group-hover:bg-terracotta group-hover:border-terracotta flex items-center justify-center transition-colors">
                  ✉
                </span>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-cream/55">
                    E-posta
                  </div>
                  <div className="font-serif text-base">merhaba@ozly.com</div>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-[#1A1611] border border-cream/10 p-8 sm:p-10 rounded-3xl"
            >
              {sent ? (
                <div className="text-center py-16">
                  <div className="mx-auto h-16 w-16 rounded-full bg-sage/20 text-sage-light flex items-center justify-center text-2xl">
                    ✓
                  </div>
                  <h3 className="mt-6 font-serif text-3xl">Mesajınız ulaştı.</h3>
                  <p className="mt-3 text-cream/65 max-w-md mx-auto">
                    En kısa sürede size geri dönüş yapacağız. Daha hızlı yol
                    için WhatsApp'tan yazabilirsiniz.
                  </p>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-6 py-3 text-sm font-medium hover:bg-cream hover:text-ink transition-colors animate-pulse-glow"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp'tan yazın
                  </a>
                </div>
              ) : (
                <>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-terracotta-light">
                    — Kısa form, hızlı dönüş
                  </div>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                    Bize biraz işinizden bahsedin
                  </h3>
                  <p className="mt-2 text-sm text-cream/55">
                    Birkaç alan yeterli. Size en uygun çözümü birlikte bulalım.
                  </p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-5">
                    <DarkField label="İsim" placeholder="Adınız soyadınız" />
                    <DarkField
                      label="İşletme Adı"
                      placeholder="Markanız / şirketiniz"
                    />
                  </div>
                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    <DarkField
                      label="Telefon"
                      placeholder="0555 000 00 00"
                      type="tel"
                    />
                    <DarkSelect
                      label="İlgilendiğiniz Paket"
                      options={[
                        "Başlangıç (9.900 ₺)",
                        "Profesyonel (14.900 ₺)",
                        "Kurumsal Plus (19.900 ₺)",
                        "Emin değilim, danışmak istiyorum",
                      ]}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-terracotta-light mb-2">
                      Projeniz (opsiyonel)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Mesela: Mimarlık ofisimiz için kurumsal bir site istiyoruz…"
                      className="w-full rounded-2xl bg-[#0F0D0A] border border-cream/10 px-4 py-3 text-cream placeholder:text-cream/30 focus:outline-none focus:border-terracotta resize-none"
                    />
                  </div>

                  <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-cream/45">
                      Bilgileriniz güvende. Üçüncü kişilerle paylaşmıyoruz.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-terracotta text-cream px-9 py-4 text-sm font-medium uppercase tracking-[0.25em] hover:bg-cream hover:text-ink transition-colors animate-glow-terra"
                    >
                      Gönder →
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function DarkField({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-terracotta-light mb-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-2xl bg-[#0F0D0A] border border-cream/10 px-4 py-3 text-cream placeholder:text-cream/30 focus:outline-none focus:border-terracotta"
      />
    </div>
  );
}

function DarkSelect({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-terracotta-light mb-2">
        {label}
      </label>
      <select
        defaultValue=""
        className="w-full rounded-2xl bg-[#0F0D0A] border border-cream/10 px-4 py-3 text-cream focus:outline-none focus:border-terracotta appearance-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23E89A78'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
          backgroundSize: "1rem",
        }}
      >
        <option value="" disabled className="bg-[#0F0D0A]">
          Seçiniz
        </option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0F0D0A]">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Floating WhatsApp — pulse-glow
   ───────────────────────────────────────────────────────────── */

function FloatingWhatsApp() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className={
        "fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] text-white px-5 py-3.5 transition-all duration-500 animate-pulse-glow hover:scale-110 hover:bg-ink " +
        (show
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6 pointer-events-none")
      }
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline font-medium text-sm">
        Hemen Yazın
      </span>
    </a>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <>
      <Nav variant="home" />
      <main>
        <Hero />
        <TrustStrip />
        <WhyUs />
        <Packages />
        <PortfolioCarousel />
        <HowWeWork />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
