import { useState, useEffect } from "react";
import { WhatsAppIcon } from "./shared";

const WHATSAPP_KURUMSAL =
  "https://wa.me/905550000000?text=Merhaba%2C%20Kurumsal%20Plus%20Paketi%20(19.900%E2%82%BA)%20i%C3%A7in%20sipari%C5%9F%20vermek%20istiyorum.";

/* ─────────────────────────────────────────────────────────────
   1) AGENCY STICKY PREVIEW BAR
   ───────────────────────────────────────────────────────────── */

function PreviewBar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-ink text-cream/80 text-[11px]">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta-light animate-pulse" />
            <span>
              <strong className="text-cream">Canlı Önizleme</strong> ·
              Kurumsal Plus Paketi (19.900 ₺) ile yapılmış premium bir kurumsal
              site izliyorsunuz
            </span>
          </div>
          <a
            href="#/paket/kurumsal"
            className="hidden sm:inline-flex items-center gap-1.5 text-cream/80 hover:text-cream"
          >
            ← Pakete dön
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 backdrop-blur-md bg-cream/85 border-b border-cream-200/70">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
          <a href="#/" className="flex items-center gap-2.5 shrink-0">
            <span
              aria-hidden
              className="relative inline-flex h-6 w-6 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-terracotta/40" />
              <span className="absolute h-2.5 w-2.5 rounded-full bg-terracotta shadow-[0_0_12px_rgba(199,106,69,0.55)]" />
            </span>
            <span className="font-sans font-semibold text-[1.35rem] tracking-[0.18em] text-ink leading-none">
              OZLY
            </span>
          </a>

          <div className="hidden md:flex items-center gap-5">
            <a
              href="#/#paketler"
              className="text-sm text-ink-soft hover:text-terracotta transition-colors"
            >
              ← Paketlerimize Dön
            </a>
            <a
              href={WHATSAPP_KURUMSAL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-2.5 text-sm font-medium hover:bg-terracotta transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp ile Sipariş Ver
            </a>
          </div>

          <button
            aria-label="Menü"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden h-10 w-10 rounded-full bg-cream-100 flex items-center justify-center"
          >
            <span>{open ? "✕" : "☰"}</span>
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-cream-200 bg-cream-50 px-6 py-4 flex flex-col gap-4">
            <a
              href="#/#paketler"
              onClick={() => setOpen(false)}
              className="text-ink-soft hover:text-terracotta text-sm"
            >
              ← Paketlerimize Dön
            </a>
            <a
              href={WHATSAPP_KURUMSAL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink text-cream px-5 py-2.5 text-sm text-center inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp ile Sipariş Ver
            </a>
          </div>
        )}
      </header>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   2) APEX DEMO SITE — Premium dark, gold/metallic accents
   Palette:
     #0A0A0B  obsidian black
     #131316  carbon
     #1E1E22  carbon light
     #2A2A30  graphite
     #C9A85C  champagne gold
     #E8DCB8  pale gold
     #B8BCC4  steel
     #F4F4F2  paper
   ───────────────────────────────────────────────────────────── */

const A = {
  hero: "https://images.pexels.com/photos/94272/sports-car-pkw-auto-vehicle-94272.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2400",
  bmwBlack: "https://images.pexels.com/photos/29580174/pexels-photo-29580174.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  bmwHighway: "https://images.pexels.com/photos/29253370/pexels-photo-29253370.png?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  mercedesAmg: "https://images.pexels.com/photos/11770453/pexels-photo-11770453.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  mercedesGreen: "https://images.pexels.com/photos/9793494/pexels-photo-9793494.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  amgWagon: "https://images.pexels.com/photos/11770454/pexels-photo-11770454.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  audiWheel: "https://images.pexels.com/photos/29132800/pexels-photo-29132800.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  audiBlack: "https://images.pexels.com/photos/10313689/pexels-photo-10313689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  bmwInterior: "https://images.pexels.com/photos/5348870/pexels-photo-5348870.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  workshop: "https://images.pexels.com/photos/33814734/pexels-photo-33814734.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  cockpit: "https://images.pexels.com/photos/31414136/pexels-photo-31414136.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
  sportCars: "https://images.pexels.com/photos/14487419/pexels-photo-14487419.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1800",
};

/* Hexagonal "A" logo for Apex */
function ApexLogo({ small = false }: { small?: boolean }) {
  const size = small ? 28 : 36;
  return (
    <a href="#apex-top" className="flex items-center gap-3 group">
      <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
        <path
          d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z"
          stroke="#C9A85C"
          strokeWidth="1.5"
          fill="#0A0A0B"
        />
        <path
          d="M20 9 L29 27 H24 L22 22 H18 L16 27 H11 Z M19 19 H21 L20 16 Z"
          fill="#C9A85C"
        />
      </svg>
      <div>
        <div className="font-serif tracking-[0.35em] text-[#F4F4F2] text-sm leading-none">
          APEX
        </div>
        <div className="text-[8px] tracking-[0.4em] text-[#C9A85C]/80 mt-1">
          PERFORMANCE · LUXURY
        </div>
      </div>
    </a>
  );
}

/* Sub-grain texture overlay for the entire demo */
function CarbonTexture() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.04] mix-blend-overlay"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 3px), repeating-linear-gradient(-45deg, #fff 0 1px, transparent 1px 3px)",
      }}
    />
  );
}

function ApexNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { href: "#apex-showroom", label: "Showroom" },
    { href: "#apex-garaj", label: "Performans Garajı" },
    { href: "#apex-projeler", label: "Projelerimiz" },
    { href: "#apex-hizmetler", label: "Hizmetler" },
    { href: "#apex-iletisim", label: "İletişim" },
  ];

  return (
    <nav
      className={
        "absolute top-0 left-0 right-0 z-30 transition-all duration-500 " +
        (scrolled
          ? "bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[#C9A85C]/15"
          : "bg-transparent")
      }
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-5 flex items-center justify-between gap-6">
        <ApexLogo small={scrolled} />

        <ul className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.3em] text-[#F4F4F2]/80">
          {items.map((i) => (
            <li key={i.href}>
              <a
                href={i.href}
                className="relative hover:text-[#C9A85C] transition-colors py-2 group"
              >
                {i.label}
                <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#C9A85C] origin-left scale-x-0 group-hover:scale-x-100 transition-transform" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#apex-iletisim"
          className="hidden lg:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] bg-[#C9A85C] text-[#0A0A0B] px-5 py-3 hover:bg-[#E8DCB8] transition-colors font-medium"
        >
          Randevu Al
        </a>
      </div>
    </nav>
  );
}

/* ── HERO ── */
function ApexHero() {
  return (
    <section
      id="apex-top"
      className="relative min-h-screen h-[100vh] overflow-hidden bg-[#0A0A0B]"
    >
      <img
        src={A.hero}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105"
      />
      {/* Cinematic gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-[#0A0A0B]/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/85 via-transparent to-transparent" />
      {/* Spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(201,168,92,0.18),transparent_55%)]" />

      <ApexNav />

      {/* Side label */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[10px] uppercase tracking-[0.5em] text-[#F4F4F2]/40 items-center gap-3">
        <span>EST. 2008</span>
        <span className="h-px w-10 bg-[#C9A85C]/40" />
        <span>İSTANBUL · MASLAK</span>
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end pb-20 lg:pb-32">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-5xl">
            {/* Mini tag */}
            <div className="inline-flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              <span className="h-px w-12 bg-[#C9A85C]" />
              <span>BMW M · MERCEDES-AMG · AUDI RS</span>
            </div>

            {/* DYNAMIC TITLE — letters slide in */}
            <h1
              className="mt-8 font-serif text-[3.5rem] sm:text-8xl lg:text-[10.5rem] text-[#F4F4F2] leading-[0.88] tracking-[-0.04em]"
              style={{ letterSpacing: "-0.04em" }}
            >
              <span className="block animate-[slideUp_1s_ease-out_0.1s_both]">
                Mükemmelliği
              </span>
              <span className="block italic text-[#C9A85C] animate-[slideUp_1s_ease-out_0.3s_both]">
                sürüyoruz.
              </span>
            </h1>

            <p className="mt-10 text-lg sm:text-xl text-[#F4F4F2]/75 max-w-2xl leading-relaxed font-light tracking-wide">
              Sınırları zorlayan mühendislik ve kusursuz estetik. Üst segment
              spor otomobiller için özel modifiye, performans optimizasyonu ve
              hava süspansiyon sistemleri.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-5">
              <a
                href="#apex-showroom"
                className="group inline-flex items-center gap-3 bg-[#C9A85C] text-[#0A0A0B] px-9 py-5 text-sm uppercase tracking-[0.3em] font-semibold hover:bg-[#E8DCB8] transition-all hover:gap-5"
              >
                Showroom'u Keşfet
                <span>→</span>
              </a>
              <a
                href="#apex-projeler"
                className="inline-flex items-center gap-2 text-[#F4F4F2] text-sm uppercase tracking-[0.3em] border-b border-[#F4F4F2]/30 pb-1 hover:text-[#C9A85C] hover:border-[#C9A85C] transition-colors"
              >
                Projelerimizi inceleyin
              </a>
            </div>
          </div>
        </div>

        {/* Bottom strip: live stats */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#C9A85C]/15 bg-[#0A0A0B]/50 backdrop-blur">
          <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-[#F4F4F2]">
            {[
              ["680+", "Modifiye Proje"],
              ["17", "Yıllık Tecrübe"],
              ["54", "Ülkeden Müşteri"],
              ["%100", "Garantili İşçilik"],
            ].map(([n, l]) => (
              <div key={l} className="flex items-baseline gap-3">
                <div className="font-serif text-3xl sm:text-4xl text-[#C9A85C]">
                  {n}
                </div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-[#F4F4F2]/60">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-32 right-10 hidden lg:flex flex-col items-center gap-3 text-[#F4F4F2]/40 text-[10px] tracking-[0.4em]">
        <span>SCROLL</span>
        <span className="h-12 w-px bg-gradient-to-b from-[#C9A85C] to-transparent" />
      </div>
    </section>
  );
}

/* ── SHOWROOM (intro section) ── */
function ApexShowroom() {
  const features = [
    { n: "01", t: "EU SPEC ARAÇLAR", d: "Sadece orijinal Avrupa modelleri" },
    { n: "02", t: "ÖZEL SİPARİŞ", d: "Konfigüratör destekli tedarik" },
    { n: "03", t: "GLOBAL GARANTİ", d: "Uluslararası servis ağı" },
  ];

  return (
    <section
      id="apex-showroom"
      className="relative py-28 lg:py-36 bg-[#0F0F11] text-[#F4F4F2]"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              — Showroom · 01
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              On yedi yıl,
              <br />
              <em className="italic text-[#C9A85C]">tek bir</em>
              <br />
              tutku.
            </h2>
            <p className="mt-8 text-lg text-[#F4F4F2]/65 leading-relaxed">
              2008'de Maslak'ta küçük bir atölye olarak başladık. Bugün
              Türkiye'nin en saygın üst segment otomobil merkezi olarak BMW M,
              Mercedes-AMG ve Audi RS müşterilerine hizmet veriyoruz.
            </p>

            <div className="mt-10 space-y-px bg-[#C9A85C]/15">
              {features.map((f) => (
                <div
                  key={f.n}
                  className="group flex items-center gap-6 bg-[#0F0F11] px-1 py-5 hover:bg-[#1E1E22] transition-colors"
                >
                  <div className="font-serif text-[#C9A85C] text-sm w-10 tracking-widest">
                    {f.n}
                  </div>
                  <div className="flex-1">
                    <div className="text-[12px] uppercase tracking-[0.3em] text-[#F4F4F2]">
                      {f.t}
                    </div>
                    <div className="text-sm text-[#F4F4F2]/55 mt-1">{f.d}</div>
                  </div>
                  <div className="text-[#C9A85C] opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: dramatic single image with overlay info */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={A.bmwInterior}
                alt="Cockpit"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0A0B]/85 via-transparent to-[#0A0A0B]/40" />

              {/* corner badge */}
              <div className="absolute top-6 left-6 inline-flex items-center gap-2 bg-[#0A0A0B]/80 backdrop-blur border border-[#C9A85C]/30 px-3 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A85C] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                  CANLI YAYIN · WORKSHOP CAM 03
                </span>
              </div>

              {/* bottom data overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <div className="font-serif text-3xl sm:text-4xl">
                  Mühendislik <em className="italic text-[#C9A85C]">sanattır</em>.
                </div>
                <div className="mt-3 text-sm text-[#F4F4F2]/70 max-w-md">
                  Her detay, her dikiş, her parça — kaliteyi hisseden ellerde
                  şekillenir.
                </div>
                <div className="mt-5 grid grid-cols-3 gap-6 max-w-md">
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                      Saat
                    </div>
                    <div className="font-serif text-xl mt-1">2.400+</div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                      Parça
                    </div>
                    <div className="font-serif text-xl mt-1">12.000+</div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                      Marka
                    </div>
                    <div className="font-serif text-xl mt-1">3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── SERVICES (asymmetric) ── */
function ApexServices() {
  const services = [
    {
      n: "01",
      t: "VIP Araç Tedariği",
      d: "Avrupa pazarından özel sipariş, sıfır kilometre veya seçilmiş kullanılmış BMW M, Mercedes-AMG ve Audi RS modelleri.",
      img: A.mercedesAmg,
      tag: "TEDARİK",
      span: "lg:col-span-7 lg:row-span-2",
      height: "lg:h-full",
    },
    {
      n: "02",
      t: "Performans & Motor Optimizasyonu",
      d: "Stage 1, 2, 3 ECU yazılım optimizasyonu. Atölyemize özel dyno cell ile +250 HP'ye kadar güç artışı.",
      img: A.bmwHighway,
      tag: "PERFORMANS",
      span: "lg:col-span-5",
      height: "",
    },
    {
      n: "03",
      t: "Özel Air Suspension",
      d: "Hava süspansiyon kurulumu ve özel air-lift kit entegrasyonu. Tek tuşla yükseklik ayarı.",
      img: A.audiBlack,
      tag: "ŞASİ",
      span: "lg:col-span-5",
      height: "",
    },
    {
      n: "04",
      t: "Premium Estetik & Kaplama",
      d: "PPF paint protection film, satin/matte wrap, seramik kaplama ve özel karbon-fiber parça uygulaması.",
      img: A.audiWheel,
      tag: "ESTETİK",
      span: "lg:col-span-12",
      height: "",
    },
  ];

  return (
    <section
      id="apex-hizmetler"
      className="relative py-28 lg:py-36 bg-[#0A0A0B] text-[#F4F4F2]"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              — Hizmetler · 02
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Dört disiplin,
              <br />
              <em className="italic text-[#C9A85C]">tek çatı altında</em>.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <p className="text-lg text-[#F4F4F2]/65 leading-relaxed">
              Hayalinizdeki aracı bulmaktan, onu kendi vizyonunuza
              dönüştürmeye kadar tüm süreç — tek bir ekip, tek bir vaat.
              Yapılan iş ne olursa olsun, sonuç her zaman aynı: kusursuzluk.
            </p>
          </div>
        </div>

        {/* Asymmetric grid */}
        <div className="grid lg:grid-cols-12 gap-3 lg:auto-rows-[280px]">
          {services.map((s) => (
            <article
              key={s.n}
              className={
                "group relative overflow-hidden bg-[#131316] border border-[#C9A85C]/10 hover:border-[#C9A85C]/40 transition-all duration-500 " +
                s.span +
                " " +
                s.height
              }
            >
              <img
                src={s.img}
                alt={s.t}
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-65 group-hover:scale-105 transition-all duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/60 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/60 via-transparent to-transparent" />

              {/* Top-left tag */}
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                <span className="h-px w-6 bg-[#C9A85C]" />
                {s.tag}
              </div>
              {/* Top-right number */}
              <div className="absolute top-5 right-5 font-serif text-2xl text-[#C9A85C]/70">
                {s.n}
              </div>

              {/* Bottom content */}
              <div className="absolute inset-0 p-7 lg:p-10 flex flex-col justify-end">
                <h3 className="font-serif text-2xl lg:text-4xl leading-[1.05] max-w-md">
                  {s.t}
                </h3>
                <p className="mt-4 text-sm text-[#F4F4F2]/70 leading-relaxed max-w-lg">
                  {s.d}
                </p>
                <div className="mt-6 inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-[#C9A85C] opacity-70 group-hover:opacity-100 transition-opacity">
                  <span className="h-px w-8 bg-[#C9A85C]" />
                  Detayları keşfet →
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PROJECTS SLIDER ── */
function ApexProjects() {
  const projects = [
    {
      img: A.bmwBlack,
      brand: "BMW",
      model: "M3 Competition · F80",
      mods: ["Stage 2 ECU", "KW V3 Coilover", "M Performance Pack"],
      year: "2024",
      power: "620 HP",
      color: "Frozen Black",
    },
    {
      img: A.mercedesAmg,
      brand: "Mercedes-AMG",
      model: "C 63 S · W205",
      mods: ["Stage 3 Tune", "Air-Lift Performance", "Vossen HF-5"],
      year: "2024",
      power: "710 HP",
      color: "Obsidian Black",
    },
    {
      img: A.audiBlack,
      brand: "Audi",
      model: "RS6 Avant · C8",
      mods: ["APR ECU+TCU", "Akrapovic Evolution", "Ohlins Road & Track"],
      year: "2025",
      power: "780 HP",
      color: "Mythos Black",
    },
    {
      img: A.bmwHighway,
      brand: "BMW",
      model: "M5 CS · F90",
      mods: ["Pure Turbos Race", "KW Clubsport", "Carbon Bonnet"],
      year: "2025",
      power: "830 HP",
      color: "Frozen Brilliant",
    },
    {
      img: A.amgWagon,
      brand: "Mercedes-AMG",
      model: "E 63 S Estate",
      mods: ["Bagged Setup", "ADV.1 ADV5.0", "Brabus Aero Kit"],
      year: "2024",
      power: "690 HP",
      color: "Magnetite Black",
    },
  ];

  const [active, setActive] = useState(0);

  return (
    <section
      id="apex-projeler"
      className="relative py-28 lg:py-36 bg-[#0F0F11] text-[#F4F4F2] overflow-hidden"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 mb-12">
          <div className="lg:col-span-7">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              — Portfolyo · 03
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Atölyemizden{" "}
              <em className="italic text-[#C9A85C]">çıkan eserler</em>.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-3 flex flex-col justify-end">
            <p className="text-[#F4F4F2]/65 leading-relaxed">
              Her proje, bir mühendislik hikâyesi. Bir kaç tanesi aşağıda —
              tamamı için bizi atölyemizde ziyaret edin.
            </p>
          </div>
        </div>

        {/* Slider */}
        <div className="relative">
          <div className="relative aspect-[16/9] lg:aspect-[16/8] overflow-hidden bg-[#0A0A0B]">
            {projects.map((p, i) => (
              <div
                key={i}
                className={
                  "absolute inset-0 transition-all duration-1000 " +
                  (i === active
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-105 pointer-events-none")
                }
              >
                <img
                  src={p.img}
                  alt={p.model}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/95 via-[#0A0A0B]/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 to-transparent" />

                {/* Project meta — left side */}
                <div className="absolute inset-0 p-8 sm:p-12 lg:p-16 flex flex-col justify-end max-w-2xl">
                  <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
                    {p.brand} · {p.year}
                  </div>
                  <h3 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.02]">
                    {p.model}
                  </h3>

                  {/* spec strip */}
                  <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C9A85C]/20 pt-6 max-w-md">
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                        Güç
                      </div>
                      <div className="font-serif text-xl mt-1">{p.power}</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                        Renk
                      </div>
                      <div className="font-serif text-base mt-1">{p.color}</div>
                    </div>
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.3em] text-[#C9A85C]">
                        Yıl
                      </div>
                      <div className="font-serif text-xl mt-1">{p.year}</div>
                    </div>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.mods.map((m) => (
                      <li
                        key={m}
                        className="text-[10px] uppercase tracking-[0.25em] border border-[#C9A85C]/30 text-[#F4F4F2] px-3 py-1.5"
                      >
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}

            {/* Top right — project counter */}
            <div className="absolute top-6 right-6 sm:top-10 sm:right-10 font-serif text-[#F4F4F2]/60 z-10">
              <span className="text-3xl sm:text-4xl text-[#C9A85C]">
                {String(active + 1).padStart(2, "0")}
              </span>
              <span className="text-sm mx-1">/</span>
              <span className="text-sm">
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>

            {/* Bottom right — nav arrows */}
            <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 flex gap-2 z-10">
              <button
                onClick={() =>
                  setActive((a) => (a - 1 + projects.length) % projects.length)
                }
                className="h-12 w-12 border border-[#C9A85C]/40 text-[#F4F4F2] flex items-center justify-center hover:bg-[#C9A85C] hover:text-[#0A0A0B] transition-colors"
                aria-label="Önceki"
              >
                ←
              </button>
              <button
                onClick={() => setActive((a) => (a + 1) % projects.length)}
                className="h-12 w-12 border border-[#C9A85C]/40 text-[#F4F4F2] flex items-center justify-center hover:bg-[#C9A85C] hover:text-[#0A0A0B] transition-colors"
                aria-label="Sonraki"
              >
                →
              </button>
            </div>
          </div>

          {/* Thumbnail strip */}
          <div className="mt-4 grid grid-cols-5 gap-3">
            {projects.map((p, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={
                  "group relative aspect-[16/9] overflow-hidden transition-all duration-300 " +
                  (i === active
                    ? "ring-2 ring-[#C9A85C] opacity-100"
                    : "opacity-50 hover:opacity-90")
                }
              >
                <img
                  src={p.img}
                  alt={p.model}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/80 to-transparent" />
                <div className="absolute bottom-1.5 left-2 right-2 text-left">
                  <div className="text-[8px] uppercase tracking-[0.25em] text-[#C9A85C]">
                    {p.brand}
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#F4F4F2] truncate">
                    {p.model}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── PERFORMANCE / VIDEO BANNER ── */
function ApexBanner() {
  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden bg-[#0A0A0B] text-[#F4F4F2]">
      <img
        src={A.bmwHighway}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/80 via-[#0A0A0B]/20 to-[#0A0A0B]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,168,92,0.18),transparent_60%)]" />

      {/* Faux play button */}
      <button className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <span className="relative inline-flex h-24 w-24 lg:h-32 lg:w-32 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-[#C9A85C]/40 group-hover:scale-125 transition-transform duration-500" />
          <span className="absolute inset-3 rounded-full border border-[#C9A85C]/60 animate-ping opacity-50" />
          <span className="relative h-16 w-16 lg:h-20 lg:w-20 rounded-full bg-[#C9A85C] text-[#0A0A0B] flex items-center justify-center text-2xl font-bold pl-2">
            ▶
          </span>
        </span>
      </button>

      <div className="relative z-10 h-full flex flex-col justify-between">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 w-full pt-32">
          <div className="text-[10px] uppercase tracking-[0.5em] text-[#C9A85C]">
            — Tanıtım filmi · 2.4K UHD
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 w-full pb-16 lg:pb-24">
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-[9rem] leading-[0.88] tracking-tighter text-center max-w-5xl mx-auto">
            Saf güç,{" "}
            <em className="italic text-[#C9A85C]">keskin çizgiler</em>.
          </h2>
          <p className="mt-8 text-center text-[#F4F4F2]/65 max-w-2xl mx-auto leading-relaxed">
            Aerodinamik bir tasarım yalnızca güzel değildir; her milimetresi,
            asfaltla kurulan ilişkinin dilini konuşur.
          </p>

          {/* Performance scale */}
          <div className="mt-12 max-w-3xl mx-auto">
            <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-[#F4F4F2]/60 mb-3">
              <span>0 — STANDART</span>
              <span className="text-[#C9A85C]">+62% PERFORMANS ARTIŞI</span>
              <span>MAX — APEX SPEC</span>
            </div>
            <div className="relative h-1 bg-[#1E1E22]">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C9A85C] to-[#E8DCB8]"
                style={{ width: "62%" }}
              />
              <div className="absolute top-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[#C9A85C] ring-4 ring-[#C9A85C]/20" style={{ left: "62%" }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── PROCESS ── */
function ApexProcess() {
  const steps = [
    { n: "01", t: "Konsültasyon", d: "Atölyemizde bire bir görüşme, hedef analizi ve tasarım brief." },
    { n: "02", t: "Mühendislik", d: "Özel proje dosyası, CAD modelleme ve parça tedarik planlaması." },
    { n: "03", t: "Atölye Çalışması", d: "Sertifikalı teknisyenlerimiz ile özel atölyemizde uygulama." },
    { n: "04", t: "Test & Teslim", d: "Dyno cell testleri, yol denemeleri ve detaylı teslim raporu." },
  ];

  return (
    <section
      id="apex-garaj"
      className="relative py-28 lg:py-36 bg-[#0A0A0B] text-[#F4F4F2]"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              — Performans Garajı · 04
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Dört adımda,{" "}
              <em className="italic text-[#C9A85C]">tam dönüşüm</em>.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-3">
            <p className="text-lg text-[#F4F4F2]/65 leading-relaxed">
              Her proje, atanan bir Performans Şefi tarafından yönetilir.
              Süreç boyunca haftalık ilerleme raporları paylaşılır ve
              tasarımın her aşaması sizinle onaylanır.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#C9A85C]/15">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group bg-[#0A0A0B] p-8 lg:p-10 hover:bg-[#131316] transition-colors relative overflow-hidden"
            >
              <div className="font-serif text-7xl text-[#C9A85C]/15 group-hover:text-[#C9A85C]/30 transition-colors">
                {s.n}
              </div>
              <div className="mt-5 h-px w-10 bg-[#C9A85C]" />
              <h3 className="mt-6 font-serif text-2xl">{s.t}</h3>
              <p className="mt-3 text-sm text-[#F4F4F2]/65 leading-relaxed">
                {s.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── PRESS / RACING TEAM AFFILIATIONS ── */
function ApexPress() {
  const items = ["KW SUSPENSION", "AKRAPOVIC", "BBS MOTORSPORT", "BREMBO GT", "AP RACING", "MICHELIN PILOT SPORT"];
  return (
    <section className="relative py-16 bg-[#131316] border-y border-[#C9A85C]/15">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10">
        <div className="text-[10px] uppercase tracking-[0.5em] text-[#C9A85C] text-center">
          — Resmi yetkili partner & tedarikçiler
        </div>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {items.map((p) => (
            <div
              key={p}
              className="text-center text-[10px] tracking-[0.3em] text-[#F4F4F2]/40 font-serif"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER + CONTACT ── */
function ApexContact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="apex-iletisim"
      className="relative bg-[#0A0A0B] text-[#F4F4F2]"
    >
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-28 lg:py-36">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left */}
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
              — İletişim · 05
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] tracking-tight">
              Aracınızı{" "}
              <em className="italic text-[#C9A85C]">atölyemize</em> getirin.
            </h2>
            <p className="mt-7 text-[#F4F4F2]/65 leading-relaxed max-w-md">
              Randevu formunu doldurun; atanan Performans Şefi 24 saat içinde
              sizinle iletişime geçecek ve özel atölye ziyareti planlayacaktır.
            </p>

            <div className="mt-12 space-y-7">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                  Atölye Adresi
                </div>
                <div className="mt-2 font-serif text-lg leading-relaxed">
                  Büyükdere Cad. No: 199<br />
                  Maslak / Sarıyer · İstanbul
                </div>
              </div>
              <div className="pt-5 border-t border-[#C9A85C]/15 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                    Telefon
                  </div>
                  <div className="mt-1 font-serif">+90 212 000 00 00</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                    E-posta
                  </div>
                  <div className="mt-1 font-serif">studio@apexmotors.co</div>
                </div>
              </div>
              <div className="pt-5 border-t border-[#C9A85C]/15">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
                  Ziyaret Saatleri
                </div>
                <div className="mt-2 text-sm text-[#F4F4F2]/70 space-y-1">
                  <div className="flex justify-between max-w-xs">
                    <span>Pazartesi – Cuma</span>
                    <span className="text-[#F4F4F2]">09:00 – 19:00</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Cumartesi</span>
                    <span className="text-[#F4F4F2]">10:00 – 17:00</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Pazar</span>
                    <span className="text-[#F4F4F2]/40">Randevulu</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-12 flex items-center gap-3">
              {["Instagram", "YouTube", "TikTok", "Behance"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[10px] uppercase tracking-[0.25em] border border-[#C9A85C]/30 px-4 py-2 hover:bg-[#C9A85C] hover:text-[#0A0A0B] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Appointment form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-[#131316] border border-[#C9A85C]/15 p-8 sm:p-12"
            >
              {sent ? (
                <div className="text-center py-16">
                  <div className="mx-auto h-16 w-16 border border-[#C9A85C] text-[#C9A85C] flex items-center justify-center text-2xl">
                    ✓
                  </div>
                  <h3 className="mt-6 font-serif text-3xl">
                    Randevunuz alındı.
                  </h3>
                  <p className="mt-3 text-[#F4F4F2]/65 max-w-md mx-auto">
                    Atanan Performans Şefi 24 saat içinde sizinle iletişime
                    geçecektir. Apex'i seçtiğiniz için teşekkürler.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-[10px] uppercase tracking-[0.4em] text-[#C9A85C]">
                    — Atölye randevusu
                  </div>
                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl">
                    Projenizi konuşalım
                  </h3>
                  <p className="mt-2 text-sm text-[#F4F4F2]/55">
                    Doldurduğunuz tüm bilgiler %100 gizli kalır.
                  </p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-5">
                    <AField label="Ad Soyad" placeholder="İsminizi yazın" />
                    <AField label="Telefon" placeholder="+90 555 000 00 00" type="tel" />
                  </div>

                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    <AField label="E-posta" placeholder="ornek@mail.com" type="email" />
                    <ASelect
                      label="İlgilendiğiniz Marka"
                      options={["BMW M", "Mercedes-AMG", "Audi RS", "Diğer"]}
                    />
                  </div>

                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    <ASelect
                      label="Hizmet Tipi"
                      options={[
                        "VIP Araç Tedariği",
                        "Performans Optimizasyonu",
                        "Air Suspension",
                        "Estetik & Kaplama",
                        "Komple Proje",
                      ]}
                    />
                    <ASelect
                      label="Bütçe Aralığı"
                      options={[
                        "100K – 250K ₺",
                        "250K – 500K ₺",
                        "500K – 1M ₺",
                        "1M ₺+",
                      ]}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-[#C9A85C] mb-2">
                      Aracınız / Projeniz hakkında
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Mevcut araç, hedefleriniz, beklediğiniz performans seviyesi…"
                      className="w-full bg-[#0A0A0B] border border-[#C9A85C]/15 px-4 py-3 text-[#F4F4F2] placeholder:text-[#F4F4F2]/30 focus:outline-none focus:border-[#C9A85C] resize-none"
                    />
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#C9A85C]/15">
                    <label className="flex items-start gap-3 text-xs text-[#F4F4F2]/55 leading-relaxed cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-0.5 accent-[#C9A85C]"
                      />
                      <span>
                        KVKK aydınlatma metnini okudum ve kişisel verilerimin
                        işlenmesini kabul ediyorum.
                      </span>
                    </label>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 bg-[#C9A85C] text-[#0A0A0B] px-9 py-4 text-[11px] uppercase tracking-[0.3em] font-semibold hover:bg-[#E8DCB8] transition-colors whitespace-nowrap"
                    >
                      Randevu Talep Et
                      <span>→</span>
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Map */}
      <ApexMap />
    </section>
  );
}

function AField({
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
      <label className="block text-[10px] uppercase tracking-[0.3em] text-[#C9A85C] mb-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-[#0A0A0B] border border-[#C9A85C]/15 px-4 py-3 text-[#F4F4F2] placeholder:text-[#F4F4F2]/30 focus:outline-none focus:border-[#C9A85C]"
      />
    </div>
  );
}

function ASelect({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-[#C9A85C] mb-2">
        {label}
      </label>
      <select
        className="w-full bg-[#0A0A0B] border border-[#C9A85C]/15 px-4 py-3 text-[#F4F4F2] focus:outline-none focus:border-[#C9A85C] appearance-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23C9A85C'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
          backgroundSize: "1rem",
        }}
      >
        <option value="">Seçiniz</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#0A0A0B]">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

/* Premium dark map */
function ApexMap() {
  return (
    <div className="relative h-[420px] lg:h-[480px] bg-[#0A0A0B] overflow-hidden border-t border-[#C9A85C]/15">
      <svg
        viewBox="0 0 1600 480"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="apexgrid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#C9A85C"
              strokeOpacity="0.05"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="1600" height="480" fill="#0A0A0B" />
        <rect width="1600" height="480" fill="url(#apexgrid)" />

        {/* Major roads — Büyükdere boulevard */}
        <path
          d="M0 220 Q 400 200, 800 240 T 1600 215"
          stroke="#C9A85C"
          strokeOpacity="0.35"
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M0 320 Q 500 300, 900 340 T 1600 315"
          stroke="#C9A85C"
          strokeOpacity="0.2"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M0 120 Q 600 100, 1100 140 T 1600 115"
          stroke="#C9A85C"
          strokeOpacity="0.15"
          strokeWidth="2"
          fill="none"
        />
        <path d="M420 0 Q 460 200, 440 480" stroke="#C9A85C" strokeOpacity="0.2" strokeWidth="2" fill="none" />
        <path d="M780 0 Q 810 200, 790 480" stroke="#C9A85C" strokeOpacity="0.25" strokeWidth="2.5" fill="none" />
        <path d="M1120 0 Q 1150 200, 1130 480" stroke="#C9A85C" strokeOpacity="0.2" strokeWidth="2" fill="none" />

        {/* Building blocks - skyscraper feel */}
        {[
          [120, 250, 80, 60],
          [220, 260, 50, 40],
          [500, 250, 90, 65],
          [600, 270, 60, 45],
          [880, 250, 100, 70],
          [1000, 270, 70, 50],
          [1220, 245, 90, 65],
          [120, 350, 60, 45],
          [220, 360, 80, 55],
          [500, 350, 70, 50],
          [880, 355, 80, 55],
          [1000, 365, 60, 45],
          [1220, 350, 70, 50],
          [320, 160, 70, 50],
          [700, 150, 80, 55],
          [1050, 170, 70, 50],
        ].map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={x as number}
            y={y as number}
            width={w as number}
            height={h as number}
            fill="#C9A85C"
            fillOpacity="0.04"
            stroke="#C9A85C"
            strokeOpacity="0.1"
          />
        ))}
      </svg>

      {/* Pin — luxury gold */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
        <div className="relative">
          <span className="absolute -inset-5 rounded-full bg-[#C9A85C]/30 animate-ping" />
          <span className="absolute -inset-2 rounded-full bg-[#C9A85C]/20" />
          <svg width="48" height="48" viewBox="0 0 40 40" fill="none" className="relative drop-shadow-2xl">
            <path
              d="M20 2 L36 11 L36 29 L20 38 L4 29 L4 11 Z"
              fill="#C9A85C"
              stroke="#0A0A0B"
              strokeWidth="1"
            />
            <path
              d="M20 9 L29 27 H24 L22 22 H18 L16 27 H11 Z M19 19 H21 L20 16 Z"
              fill="#0A0A0B"
            />
          </svg>
        </div>
        <div className="mt-3 bg-[#0A0A0B] border border-[#C9A85C]/25 px-4 py-2.5 text-[#F4F4F2] whitespace-nowrap">
          <div className="font-serif text-sm">APEX Performance & Luxury</div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C] mt-0.5">
            Büyükdere Cad. No: 199 · Maslak
          </div>
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-1.5 pointer-events-none">
        <button className="h-9 w-9 bg-[#C9A85C] text-[#0A0A0B] font-serif text-lg flex items-center justify-center">
          +
        </button>
        <button className="h-9 w-9 bg-[#C9A85C] text-[#0A0A0B] font-serif text-lg flex items-center justify-center">
          –
        </button>
      </div>

      {/* Top labels */}
      <div className="absolute top-6 left-6 flex items-center gap-3">
        <div className="bg-[#C9A85C]/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[#0A0A0B] font-semibold">
          MASLAK · İSTANBUL
        </div>
        <div className="bg-[#0A0A0B]/80 backdrop-blur border border-[#C9A85C]/20 px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
          DARK MAP
        </div>
      </div>
    </div>
  );
}

function ApexFooter() {
  const cols = [
    {
      title: "Showroom",
      links: ["BMW M Serisi", "Mercedes-AMG", "Audi RS Serisi", "Stok Araçlar", "Özel Sipariş"],
    },
    {
      title: "Atölye",
      links: ["Performans Optimizasyonu", "Air Suspension", "Estetik & Kaplama", "Servis", "Garanti"],
    },
    {
      title: "Kurumsal",
      links: ["Hakkımızda", "Ekip", "Basın & Medya", "Partnerler", "Kariyer"],
    },
  ];

  return (
    <footer className="bg-[#08080A] text-[#F4F4F2]/55 border-t border-[#C9A85C]/15">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-20 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <ApexLogo />
          <p className="mt-8 text-sm leading-relaxed max-w-sm text-[#F4F4F2]/55">
            2008'den bu yana Türkiye'nin saygın üst segment otomobil merkezi.
            BMW M, Mercedes-AMG ve Audi RS için VIP araç tedariği, performans
            optimizasyonu ve özel atölye hizmetleri.
          </p>

          <div className="mt-9">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C] mb-3">
              Özel etkinlik ve lansmanlar
            </div>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 bg-[#131316] border border-[#C9A85C]/15 px-4 py-3 text-sm text-[#F4F4F2] placeholder:text-[#F4F4F2]/30 focus:outline-none focus:border-[#C9A85C]"
              />
              <button
                type="submit"
                className="bg-[#C9A85C] text-[#0A0A0B] px-5 text-sm tracking-[0.2em] hover:bg-[#E8DCB8] transition-colors"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title} className="lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
              {c.title}
            </div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-[#C9A85C] transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-2">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#C9A85C]">
            İletişim
          </div>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>studio@apexmotors.co</li>
            <li>+90 212 000 00 00</li>
            <li>+90 555 000 00 00</li>
            <li>Maslak / İstanbul</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#C9A85C]/10">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.3em] text-[#F4F4F2]/40">
          <div>
            © {new Date().getFullYear()} APEX Performance & Luxury Motors · Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#C9A85C]">Gizlilik</a>
            <a href="#" className="hover:text-[#C9A85C]">KVKK</a>
            <a href="#" className="hover:text-[#C9A85C]">Çerez</a>
            <a href="#" className="hover:text-[#C9A85C]">Sözleşmeler</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */

export default function DemoKurumsal() {
  // Inject keyframes for hero text animation (Tailwind doesn't ship slideUp)
  useEffect(() => {
    if (typeof document === "undefined") return;
    const id = "apex-keyframes";
    if (document.getElementById(id)) return;
    const s = document.createElement("style");
    s.id = id;
    s.textContent = `
      @keyframes slideUp {
        from { opacity: 0; transform: translateY(40px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `;
    document.head.appendChild(s);
  }, []);

  return (
    <>
      <PreviewBar />
      <CarbonTexture />
      <div className="font-sans relative">
        <ApexHero />
        <ApexShowroom />
        <ApexServices />
        <ApexProjects />
        <ApexBanner />
        <ApexProcess />
        <ApexPress />
        <ApexContact />
        <ApexFooter />
      </div>
    </>
  );
}
