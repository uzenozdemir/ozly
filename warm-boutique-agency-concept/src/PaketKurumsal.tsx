import {
  WhatsAppIcon,
  Nav,
  Footer,
  FloatingWhatsApp,
} from "./shared";

const WHATSAPP_KURUMSAL =
  "https://wa.me/905550000000?text=Merhaba%2C%20Kurumsal%20Plus%20Paketi%20(19.900%E2%82%BA)%20i%C3%A7in%20sipari%C5%9F%20vermek%20istiyorum.";

/* ─────────────────────────────────────────────────────────────
   Luxury dark-themed mini-site (shown inside iMac + iPad mockups)
   ───────────────────────────────────────────────────────────── */

function LuxuryMiniSite({ scale = 1 }: { scale?: number }) {
  return (
    <div
      className="absolute inset-0 bg-[#0E0D0C] text-[#EDE4D2] overflow-hidden"
      style={{ fontSize: 10 * scale }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-3 pt-2.5 pb-2 border-b border-[#EDE4D2]/8">
        <div className="flex items-center gap-1.5">
          <span
            className="border border-[#C9A97A] text-[#C9A97A] flex items-center justify-center font-serif"
            style={{ width: 12 * scale, height: 12 * scale, fontSize: 7 * scale }}
          >
            M
          </span>
          <span
            className="font-serif tracking-[0.3em] text-[#EDE4D2]"
            style={{ fontSize: 6 * scale }}
          >
            MAISON
          </span>
        </div>
        <div
          className="hidden sm:flex items-center gap-2 text-[#EDE4D2]/60 tracking-[0.2em]"
          style={{ fontSize: 5 * scale }}
        >
          <span>ATELIER</span>
          <span>KOLEKSİYON</span>
          <span>HİKAYE</span>
          <span>BUTİKLER</span>
        </div>
        <span
          className="border border-[#C9A97A]/50 text-[#C9A97A] px-1.5 py-0.5 tracking-[0.2em]"
          style={{ fontSize: 5 * scale }}
        >
          GİRİŞ
        </span>
      </div>

      {/* Hero */}
      <div className="relative px-4 pt-6 pb-5">
        <div
          className="tracking-[0.4em] text-[#C9A97A]"
          style={{ fontSize: 5 * scale }}
        >
          — EST. 1962 · PARIS
        </div>
        <div
          className="font-serif mt-2 leading-[0.95] text-[#EDE4D2]"
          style={{ fontSize: 22 * scale }}
        >
          La{" "}
          <em className="italic text-[#C9A97A]">Collection</em>
          <br />
          d'Hiver
        </div>
        <div
          className="mt-2 text-[#EDE4D2]/60 max-w-[180px] leading-snug"
          style={{ fontSize: 6 * scale }}
        >
          Üç kıtada el yapımı parçalardan oluşan kış koleksiyonumuz şimdi yayında.
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span
            className="bg-[#C9A97A] text-[#0E0D0C] px-2 py-1 tracking-[0.25em]"
            style={{ fontSize: 5 * scale }}
          >
            KEŞFET →
          </span>
          <span
            className="text-[#EDE4D2]/70 tracking-[0.2em] border-b border-[#EDE4D2]/30"
            style={{ fontSize: 5 * scale }}
          >
            HİKAYEMİZ
          </span>
        </div>

        {/* Floating decoration */}
        <div
          className="absolute right-3 top-4 w-16 h-16 rounded-full bg-gradient-to-br from-[#C9A97A]/40 to-transparent blur-xl"
        />
      </div>

      {/* Image strip - faux product cards */}
      <div className="px-3 grid grid-cols-3 gap-1.5">
        {[
          "from-[#3a3024] to-[#15110C]",
          "from-[#4a3a2a] to-[#1a140e]",
          "from-[#2a2418] to-[#0E0D0C]",
        ].map((g, i) => (
          <div
            key={i}
            className={"aspect-[3/4] bg-gradient-to-br " + g + " relative overflow-hidden"}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0D0C]/90 to-transparent" />
            <div
              className="absolute bottom-1 left-1 right-1 text-[#EDE4D2]"
              style={{ fontSize: 5 * scale }}
            >
              <div className="tracking-[0.2em] text-[#C9A97A]">N° {i + 1}</div>
              <div className="font-serif leading-tight">
                Manteau<br />Vintage
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div
        className="mt-4 mx-3 border-t border-[#EDE4D2]/10 pt-3 grid grid-cols-3 gap-2 text-[#EDE4D2]"
      >
        {[
          ["62", "yıl"],
          ["18", "atölye"],
          ["4", "kıta"],
        ].map(([n, l]) => (
          <div key={l as string}>
            <div className="font-serif" style={{ fontSize: 14 * scale }}>
              {n}
            </div>
            <div
              className="text-[#C9A97A] tracking-[0.2em] mt-0.5"
              style={{ fontSize: 4.5 * scale }}
            >
              {l}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* iMac with stand */
function IMacMockup() {
  return (
    <div className="relative w-full max-w-[560px] mx-auto">
      {/* Screen frame */}
      <div className="relative aspect-[16/10] bg-[#1a1a1a] rounded-[12px] p-2 shadow-[0_30px_70px_-30px_rgba(42,38,34,0.45)] ring-1 ring-ink/20">
        <div className="relative w-full h-full rounded-[6px] overflow-hidden bg-[#0E0D0C]">
          <LuxuryMiniSite scale={1} />
        </div>
        {/* Camera dot */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#3a3a3a]" />
      </div>
      {/* Chin with logo dot */}
      <div className="relative mx-auto h-5 w-full bg-[#1a1a1a] rounded-b-[12px] flex items-center justify-center">
        <span className="h-1.5 w-1.5 rounded-full bg-terracotta/70" />
      </div>
      {/* Stand neck */}
      <div className="mx-auto h-6 w-16 bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a]" />
      {/* Stand base */}
      <div className="mx-auto h-2 w-44 bg-[#1a1a1a] rounded-full shadow-md" />
    </div>
  );
}

/* iPad lying in front of iMac */
function IPadMockup() {
  return (
    <div className="relative w-[210px] sm:w-[240px]">
      <div className="relative aspect-[4/3] bg-[#1a1a1a] rounded-[16px] p-1.5 shadow-[0_25px_50px_-15px_rgba(42,38,34,0.5)] ring-1 ring-ink/15">
        <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#0E0D0C]">
          <LuxuryMiniSite scale={0.7} />
        </div>
        {/* Camera */}
        <div className="absolute top-1/2 -translate-y-1/2 left-1 h-1 w-1 rounded-full bg-[#3a3a3a]" />
      </div>
    </div>
  );
}

function DeviceComposition() {
  return (
    <div className="relative w-full pt-4">
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -top-10 -right-10 h-72 w-72 rounded-full bg-terracotta-soft/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-72 w-72 rounded-full bg-sage-light/30 blur-3xl" />

      {/* Soft shadow stage */}
      <div className="relative">
        <IMacMockup />

        {/* iPad in front, offset */}
        <div className="absolute -bottom-8 sm:-bottom-10 left-1/2 -translate-x-[78%] sm:-translate-x-[90%] rotate-[-6deg]">
          <IPadMockup />
        </div>

        {/* Floating badge 1 — Dinamik Animasyonlar */}
        <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-8 bg-cream-50 rounded-2xl shadow-lg ring-1 ring-ink/5 px-4 py-3 flex items-center gap-3 rotate-[-5deg]">
          <span className="h-9 w-9 rounded-full bg-terracotta-soft text-terracotta flex items-center justify-center text-base">
            ✦
          </span>
          <div className="text-xs">
            <div className="text-ink-soft">Premium</div>
            <div className="font-medium text-ink">Dinamik Animasyonlar</div>
          </div>
        </div>

        {/* Floating badge 2 — Özel Tasarım %100 */}
        <div className="absolute top-6 -right-2 sm:-right-6 bg-ink text-cream rounded-2xl shadow-xl ring-1 ring-ink/30 px-4 py-3 flex items-center gap-3 rotate-[5deg]">
          <span className="h-9 w-9 rounded-full bg-sage/30 text-[#A8DDA8] flex items-center justify-center text-base">
            ✓
          </span>
          <div className="text-xs">
            <div className="text-cream/60">Özel Tasarım</div>
            <div className="font-serif text-base">%100</div>
          </div>
        </div>

        {/* Floating badge 3 — Tüm cihazlar */}
        <div className="absolute -bottom-6 right-2 sm:-bottom-4 sm:right-4 bg-cream-50 rounded-2xl shadow-lg ring-1 ring-ink/5 px-3.5 py-2.5 flex items-center gap-2.5 rotate-[3deg]">
          <span className="text-base">📱💻</span>
          <div className="text-[11px]">
            <div className="text-ink-soft">Tüm cihazlarda</div>
            <div className="font-medium text-ink">Kusursuz görünüm</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   Sections
   ───────────────────────────────────────────────────────────── */

function Breadcrumb() {
  return (
    <nav className="text-sm text-ink-soft" aria-label="breadcrumb">
      <ol className="flex items-center gap-2 flex-wrap">
        <li>
          <a href="#/" className="hover:text-terracotta">
            Anasayfa
          </a>
        </li>
        <li className="text-ink-soft/50">/</li>
        <li>
          <a href="#/#paketler" className="hover:text-terracotta">
            Paketler
          </a>
        </li>
        <li className="text-ink-soft/50">/</li>
        <li className="text-ink font-medium">Kurumsal Plus</li>
      </ol>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft luxury glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-terracotta-soft/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full bg-sage-light/30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-20 lg:pt-14 lg:pb-28 relative">
        <Breadcrumb />

        <div className="mt-8 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-terracotta/30 bg-terracotta-soft/40 px-4 py-1.5 text-xs text-terracotta">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
              Paket 03 · Kurumsal Plus
            </div>

            <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.02] sm:text-5xl lg:text-[4.2rem] text-ink tracking-tight">
              Kurumsal Plus:{" "}
              <span className="block mt-2">
                Sınırları aşan{" "}
                <span className="relative inline-block">
                  <em className="italic text-terracotta">premium</em>
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 160 14"
                    fill="none"
                  >
                    <path
                      d="M3 9 C 40 1, 120 1, 157 8"
                      stroke="#C76A45"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                dijital deneyim.
              </span>
            </h1>

            <p className="mt-7 text-lg text-ink-soft max-w-xl leading-relaxed">
              Markanızı bir adım öne çıkaran, özel animasyonlu, kapsamlı ve{" "}
              <strong className="text-ink">premium hissi</strong> veren web
              siteniz. Sektörünüzde zirveyi hedefleyen, prestijli ve çok
              sayfalı kusursuz bir dijital kimlik.
            </p>

            {/* Price box */}
            <div className="mt-8 inline-flex flex-col rounded-[28px] bg-cream-50 border border-cream-200 px-8 py-6 shadow-[0_20px_50px_-25px_rgba(42,38,34,0.3)]">
              <div className="font-serif text-6xl sm:text-7xl text-ink leading-none">
                19.900<span className="text-terracotta">₺</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-soft">
                <span>Tek seferlik</span>
                <span className="text-terracotta">•</span>
                <span>KDV dahil</span>
                <span className="text-terracotta">•</span>
                <span>
                  İlk yıl{" "}
                  <strong className="text-ink">alan adı &amp; hosting</strong>{" "}
                  fiyata dahil
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_KURUMSAL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-terracotta text-cream px-7 py-4 text-base font-medium shadow-[0_15px_35px_-12px_rgba(199,106,69,0.7)] hover:bg-ink transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp'tan Sipariş Verin
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#/demo/kurumsal"
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink text-cream px-7 py-4 text-base font-medium hover:bg-cream-100 hover:text-ink transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-terracotta-light animate-pulse" />
                Canlı Önizlemeyi Görün
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
            </div>

            <a
              href="#detaylar"
              className="mt-6 inline-flex items-center gap-2 text-sm text-ink-soft hover:text-terracotta transition-colors"
            >
              Paket içeriğini görün ↓
            </a>

            {/* Trust strip */}
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> Sınırsız sayfa
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> Özel renk paleti
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> Premium animasyonlar
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> 14–21 günde teslim
              </span>
            </div>
          </div>

          {/* RIGHT: Device mockup composition */}
          <div className="lg:col-span-5">
            <DeviceComposition />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsInside() {
  const items = [
    {
      icon: "∞",
      title: "Sınırsız Kapasiteli Kurumsal Tasarım",
      desc:
        "Tüm hizmetlerinizi, vizyonunuzu, ekibinizi ve referanslarınızı eksiksiz anlatan, size özel hazırlanmış sayfalar. Sayfa sayısı sınırı yok.",
      tone: "terracotta",
    },
    {
      icon: "✦",
      title: "Dinamik Animasyonlar & Lüks Hissiyat",
      desc:
        "Ziyaretçiyi büyüleyen kaydırma efektleri, video arka planlar, yumuşak geçişler ve markanıza özel mikro-etkileşimler.",
      tone: "ink",
    },
    {
      icon: "▦",
      title: "Kapsamlı Portfolyo & Medya",
      desc:
        "Projelerinizi veya ürünlerinizi en üst kalitede sergileyeceğiniz gelişmiş galeri modülleri, video destekli vitrin alanları.",
      tone: "sage",
    },
    {
      icon: "🛡",
      title: "1 Yıllık Alan Adı, Hosting & SSL",
      desc:
        "Tüm premium güvenlik ve altyapı ihtiyaçlarınız ilk yıl bizden. Hızlı, güvenli ve kesintisiz çalışan kurumsal altyapı.",
      tone: "cream",
    },
  ];

  return (
    <section id="detaylar" className="relative py-24 lg:py-32 bg-cream-100/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
            — Bu pakette neler var?
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.05]">
            Premium bir dijital{" "}
            <em className="italic text-terracotta">kimlik</em> için her şey.
          </h2>
          <p className="mt-5 text-lg text-ink-soft">
            Kurumsal Plus, sadece bir web sitesi değil; markanızın internetteki
            tüm anlamını üst düzeye taşıyan bir yatırımdır.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((it, i) => (
            <div
              key={i}
              className="group relative rounded-[28px] bg-cream-50 border border-cream-200 p-8 lg:p-10 hover:-translate-y-1 hover:shadow-[0_25px_55px_-25px_rgba(42,38,34,0.25)] transition-all duration-300 overflow-hidden"
            >
              {/* Subtle corner number */}
              <div className="absolute top-6 right-7 font-serif text-2xl text-ink-soft/25">
                0{i + 1}
              </div>

              <div
                className={
                  "inline-flex h-16 w-16 items-center justify-center rounded-2xl mb-7 font-serif text-3xl " +
                  (it.tone === "terracotta"
                    ? "bg-terracotta-soft text-terracotta"
                    : it.tone === "sage"
                    ? "bg-sage-light/40 text-sage-dark"
                    : it.tone === "ink"
                    ? "bg-ink text-cream"
                    : "bg-cream-200 text-ink")
                }
              >
                {it.icon}
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl text-ink leading-tight">
                {it.title}
              </h3>
              <p className="mt-4 text-ink-soft leading-relaxed">{it.desc}</p>

              <div className="mt-7 pt-5 border-t border-cream-200 flex items-center justify-between text-sm">
                <span className="text-sage-dark inline-flex items-center gap-2">
                  <span className="text-sage">✓</span> Pakete dahil
                </span>
                <a
                  href={WHATSAPP_KURUMSAL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-terracotta opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Konuşalım →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IdealFor() {
  const tags = [
    "Kurumsal Markalar",
    "Mimarlık & Tasarım Stüdyoları",
    "Otel & Restoran Zincirleri",
    "Holding & Şirketler Topluluğu",
    "Premium Hizmet Sağlayıcılar",
    "Üst Düzey Profesyoneller",
  ];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="rounded-[40px] bg-ink text-cream p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-20 -right-20 h-80 w-80 rounded-full bg-terracotta/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-sage/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm uppercase tracking-[0.2em] text-terracotta-light">
                — Kimler için ideal?
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.1]">
                Sektörünüzde{" "}
                <em className="italic text-terracotta-light">zirveyi</em>{" "}
                hedefleyenler için.
              </h2>
              <p className="mt-6 text-lg text-cream/70 leading-relaxed">
                Kurumsal Plus, dijital varlığını bir vitrin olmaktan çıkarıp
                gerçek bir <em className="italic">marka deneyimine</em>
                dönüştürmek isteyen şirketler için kurulmuştur. Prestij, hız ve
                detay — üç şartınız varsa, doğru paketteyiz.
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 px-4 py-2 text-sm text-cream/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta-light" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Mini summary card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-cream-50 text-ink p-7 shadow-[0_30px_60px_-25px_rgba(0,0,0,0.5)]">
                <div className="text-xs uppercase tracking-wider text-sage-dark">
                  Bir bakışta paket
                </div>
                <div className="mt-1 font-serif text-3xl">Kurumsal Plus</div>
                <div className="mt-1 font-serif text-4xl text-terracotta">
                  19.900 ₺
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "Sınırsız sayfa, özel tasarım",
                    "Dinamik animasyonlar & video",
                    "Premium portfolyo modülleri",
                    "Özel renk paleti & tipografi",
                    "Domain + hosting + SSL 1. yıl",
                    "14–21 günde teslim",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-terracotta-soft text-terracotta text-[10px]">
                        ✓
                      </span>
                      <span className="text-ink-soft">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_KURUMSAL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white py-3.5 font-medium hover:bg-ink hover:text-cream transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Sipariş Ver
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  const rows = [
    ["Sayfa sayısı", "1", "4–5", "Sınırsız"],
    ["Özel tasarım", "Şablon esaslı", "Yarı özel", "%100 özel"],
    ["Animasyon & geçiş", "Temel", "Standart", "Premium"],
    ["Portfolyo / galeri", "—", "Standart", "Gelişmiş + video"],
    ["Özel renk paleti", "—", "Sınırlı", "Tam özel"],
    ["Teslim süresi", "5–7 gün", "10–14 gün", "14–21 gün"],
    ["Domain + Hosting", "1 yıl", "1 yıl", "1 yıl + SSL"],
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-cream-100/60">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
            — Paketlerin karşılaştırması
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-ink leading-[1.05]">
            Kurumsal Plus,{" "}
            <em className="italic text-terracotta">neyi farklı</em> yapar?
          </h2>
        </div>

        <div className="mt-12 rounded-3xl bg-cream-50 border border-cream-200 overflow-hidden">
          <div className="grid grid-cols-4 text-sm">
            {/* Header */}
            <div className="p-5 sm:p-6 border-b border-cream-200" />
            <div className="p-5 sm:p-6 border-b border-l border-cream-200 text-center">
              <div className="text-xs uppercase tracking-wider text-ink-soft">
                Paket 01
              </div>
              <div className="font-serif text-lg text-ink mt-1">Başlangıç</div>
            </div>
            <div className="p-5 sm:p-6 border-b border-l border-cream-200 text-center">
              <div className="text-xs uppercase tracking-wider text-ink-soft">
                Paket 02
              </div>
              <div className="font-serif text-lg text-ink mt-1">Profesyonel</div>
            </div>
            <div className="p-5 sm:p-6 border-b border-l border-cream-200 text-center bg-ink text-cream">
              <div className="text-xs uppercase tracking-wider text-terracotta-light">
                Paket 03
              </div>
              <div className="font-serif text-lg mt-1">Kurumsal Plus</div>
            </div>

            {rows.map((r, i) => (
              <FragmentRow
                key={i}
                cells={r}
                last={i === rows.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FragmentRow({ cells, last }: { cells: string[]; last: boolean }) {
  const border = last ? "" : "border-b border-cream-200";
  return (
    <>
      <div className={"p-5 sm:p-6 text-ink font-medium " + border}>
        {cells[0]}
      </div>
      <div
        className={
          "p-5 sm:p-6 border-l text-center text-ink-soft border-cream-200 " +
          border
        }
      >
        {cells[1]}
      </div>
      <div
        className={
          "p-5 sm:p-6 border-l text-center text-ink-soft border-cream-200 " +
          border
        }
      >
        {cells[2]}
      </div>
      <div
        className={
          "p-5 sm:p-6 border-l border-cream-200 text-center bg-ink/95 text-cream font-medium " +
          border
        }
      >
        {cells[3]}
      </div>
    </>
  );
}

function ClosingCTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="pointer-events-none absolute -top-10 right-0 h-80 w-80 rounded-full bg-terracotta-soft/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-10 h-80 w-80 rounded-full bg-sage-light/40 blur-3xl" />

      <div className="max-w-4xl mx-auto px-6 text-center relative">
        <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
          — Hazır mısınız?
        </p>
        <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl text-ink leading-[1.05]">
          Markanıza yakışan{" "}
          <em className="italic text-terracotta">premium</em> bir başlangıç.
        </h2>
        <p className="mt-6 text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
          WhatsApp'tan tek mesajla başlayalım. Atanan proje yöneticiniz 24
          saat içinde sizinle iletişime geçsin, vizyonunuzu birlikte
          tasarlayalım.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={WHATSAPP_KURUMSAL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#25D366] text-white px-10 py-5 sm:px-12 sm:py-6 text-lg font-medium shadow-[0_25px_50px_-15px_rgba(37,211,102,0.6)] hover:bg-ink transition-colors"
          >
            <WhatsAppIcon className="h-6 w-6" />
            WhatsApp ile Sipariş Verin
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#/demo/kurumsal"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-cream-100 text-ink px-8 py-5 sm:py-6 text-lg hover:bg-cream-200 transition-colors"
          >
            Canlı Önizlemeyi Görün
          </a>
        </div>

        <p className="mt-6 text-sm text-ink-soft">
          Ortalama cevap süremiz{" "}
          <strong className="text-ink">15 dakika</strong>. Sözleşme öncesi
          fikir paylaşımı tamamen ücretsiz.
        </p>

        {/* Other packages */}
        <div className="mt-16 pt-12 border-t border-cream-200">
          <p className="text-sm text-ink-soft mb-5">
            Diğer paketlerimizi de keşfedin
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#/paket/baslangic"
              className="inline-flex items-center gap-2 rounded-full bg-cream-50 border border-cream-200 px-5 py-3 text-sm text-ink hover:bg-cream-100 transition-colors"
            >
              Başlangıç Paketi — 9.900 ₺ →
            </a>
            <a
              href="#/#paketler"
              className="inline-flex items-center gap-2 rounded-full bg-cream-50 border border-cream-200 px-5 py-3 text-sm text-ink hover:bg-cream-100 transition-colors"
            >
              Profesyonel Paket — 14.900 ₺ →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaketKurumsal() {
  return (
    <>
      <Nav variant="detail" />
      <main>
        <Hero />
        <WhatsInside />
        <IdealFor />
        <Comparison />
        <ClosingCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
