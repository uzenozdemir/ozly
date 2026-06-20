import {
  WHATSAPP_URL_BASLANGIC,
  WhatsAppIcon,
  Nav,
  Footer,
  FloatingWhatsApp,
} from "./shared";

/* Telefon mockup'ı — içinde küçük bir örnek site */
function PhoneMockup() {
  return (
    <div className="relative mx-auto" style={{ width: 290 }}>
      {/* Phone frame */}
      <div className="relative aspect-[9/19] w-[290px] rounded-[44px] bg-ink p-[10px] shadow-[0_40px_80px_-30px_rgba(42,38,34,0.45)] ring-1 ring-ink/20">
        {/* Side button */}
        <div className="absolute -right-[3px] top-[120px] h-14 w-[3px] rounded-r-md bg-ink-soft/70" />
        <div className="absolute -left-[3px] top-[100px] h-8 w-[3px] rounded-l-md bg-ink-soft/70" />
        <div className="absolute -left-[3px] top-[140px] h-14 w-[3px] rounded-l-md bg-ink-soft/70" />

        {/* Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[36px] bg-cream">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-20 -translate-x-1/2 h-5 w-24 rounded-full bg-ink" />

          {/* Status bar */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-2 text-[9px] text-ink">
            <span className="font-medium">9:41</span>
            <span className="flex items-center gap-1">
              <span>●●●</span>
              <span>📶</span>
              <span>🔋</span>
            </span>
          </div>

          {/* Mini site content */}
          <div className="mt-3 px-3">
            {/* Mini nav */}
            <div className="flex items-center justify-between rounded-xl bg-cream-50 px-2.5 py-1.5 border border-cream-200">
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-terracotta inline-flex items-center justify-center text-[7px] text-cream font-serif">
                  m
                </span>
                <span className="font-serif text-[9px] text-ink">maya çiçek</span>
              </div>
              <span className="text-[10px] text-ink-soft">☰</span>
            </div>

            {/* Hero card */}
            <div className="mt-2.5 relative rounded-2xl overflow-hidden h-[150px] bg-gradient-to-br from-terracotta-soft via-cream-100 to-sage-light/40 p-3">
              <div className="text-[8px] uppercase tracking-wider text-sage-dark">
                Hoş geldiniz
              </div>
              <div className="font-serif text-[15px] leading-tight text-ink mt-1">
                Her gün taze<br />
                <em className="italic text-terracotta">çiçekler</em>
              </div>
              <button className="absolute bottom-3 left-3 rounded-full bg-ink text-cream text-[8px] px-2.5 py-1 inline-flex items-center gap-1">
                Sipariş ver →
              </button>
              {/* Decorative flower dots */}
              <div className="absolute -top-2 -right-2 h-16 w-16 rounded-full bg-terracotta/30 blur-xl" />
              <div className="absolute bottom-2 right-2 text-[28px] opacity-70">🌸</div>
            </div>

            {/* Service tiles */}
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[
                { e: "💐", t: "Buket" },
                { e: "🎁", t: "Hediye" },
                { e: "🌿", t: "Saksı" },
                { e: "📍", t: "Yol Tarifi" },
              ].map((s) => (
                <div
                  key={s.t}
                  className="rounded-xl bg-cream-50 border border-cream-200 p-2 flex items-center gap-1.5"
                >
                  <span className="text-[12px]">{s.e}</span>
                  <span className="text-[8px] text-ink-soft">{s.t}</span>
                </div>
              ))}
            </div>

            {/* About */}
            <div className="mt-2 rounded-xl bg-cream-50 border border-cream-200 p-2.5">
              <div className="text-[8px] uppercase tracking-wider text-sage-dark">
                Hakkımızda
              </div>
              <div className="mt-0.5 space-y-0.5">
                <div className="h-1 w-full bg-cream-200 rounded-full" />
                <div className="h-1 w-[85%] bg-cream-200 rounded-full" />
                <div className="h-1 w-[70%] bg-cream-200 rounded-full" />
              </div>
            </div>

            {/* WhatsApp floating */}
            <div className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#25D366] text-white px-2 py-1.5 shadow-md">
              <WhatsAppIcon className="h-2.5 w-2.5" />
              <span className="text-[8px] font-medium">Yazın</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating reflection badge */}
      <div className="absolute -top-4 -right-6 bg-cream-50 rounded-2xl shadow-lg px-3 py-2 ring-1 ring-ink/5 rotate-[5deg]">
        <div className="text-[10px] text-ink-soft">Yükleme</div>
        <div className="font-serif text-sm text-ink">~1.2 sn</div>
      </div>

      <div className="absolute -bottom-4 -left-6 bg-ink text-cream rounded-2xl shadow-lg px-3 py-2 ring-1 ring-ink/20 rotate-[-4deg]">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px]">📱</span>
          <div>
            <div className="text-[9px] text-cream/70">Mobil uyum</div>
            <div className="font-serif text-sm">%100</div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
        <li className="text-ink font-medium">Başlangıç Paketi</li>
      </ol>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-terracotta-soft/60 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full bg-sage-light/40 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 pt-10 pb-16 lg:pt-14 lg:pb-20 relative">
        <Breadcrumb />

        <div className="mt-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sage/30 bg-cream-50 px-4 py-1.5 text-xs text-sage-dark">
              <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulse" />
              Paket 01 · Başlangıç
            </div>

            <h1 className="mt-6 font-serif text-[2.2rem] leading-[1.05] sm:text-5xl lg:text-[3.8rem] text-ink tracking-tight">
              Başlangıç Paketi: Dijitale en{" "}
              <em className="italic text-terracotta">hızlı</em> ve{" "}
              <span className="relative inline-block">
                şık
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 100 14"
                  fill="none"
                >
                  <path
                    d="M3 9 C 30 1, 70 1, 97 8"
                    stroke="#C76A45"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              adımınız.
            </h1>

            <p className="mt-7 text-lg text-ink-soft max-w-xl leading-relaxed">
              İşletmenizi internette temsil edecek, hızlı yüklenen ve mobil
              uyumlu tek sayfalık vitrin siteniz. Üstelik teknik hiçbir detayla
              uğraşmanıza gerek kalmadan,{" "}
              <strong className="text-ink">anahtar teslim</strong>.
            </p>

            {/* Price block */}
            <div className="mt-8 inline-flex items-baseline gap-3 rounded-3xl bg-cream-50 border border-cream-200 px-7 py-5 shadow-[0_15px_40px_-20px_rgba(42,38,34,0.25)]">
              <div>
                <div className="font-serif text-6xl sm:text-7xl text-ink leading-none">
                  9.900<span className="text-terracotta">₺</span>
                </div>
                <div className="mt-2 text-xs text-ink-soft">
                  Tek seferlik · KDV dahil · İlk yıl{" "}
                  <strong className="text-ink">alan adı (domain) ve hosting</strong>{" "}
                  fiyata dahil
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={WHATSAPP_URL_BASLANGIC}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-terracotta text-cream px-7 py-4 text-base font-medium shadow-[0_15px_35px_-12px_rgba(199,106,69,0.7)] hover:bg-ink transition-colors"
              >
                <WhatsAppIcon className="h-5 w-5" />
                WhatsApp'tan Sipariş Verin
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#/demo/baslangic"
                className="group inline-flex items-center gap-2 rounded-full bg-ink text-cream px-6 py-4 text-base hover:bg-cream-100 hover:text-ink transition-colors"
              >
                <span className="h-2 w-2 rounded-full bg-terracotta-light animate-pulse" />
                Canlı Önizlemeyi Görün
                <span className="transition-transform group-hover:translate-x-0.5">→</span>
              </a>
              <a
                href="#detaylar"
                className="inline-flex items-center gap-2 rounded-full bg-cream-100 text-ink px-6 py-4 text-base hover:bg-cream-200 transition-colors"
              >
                Paket içeriğini görün
              </a>
            </div>

            {/* Trust strip */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> 3 günde teslim
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> Sürpriz ücret yok
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-sage">✓</span> %100 mobil uyumlu
              </span>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="lg:col-span-5 flex justify-center pt-4 lg:pt-0">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsInside() {
  const items = [
    {
      icon: "📄",
      title: "Tek Sayfa Akıcı Tasarım",
      desc:
        "Hakkımızda, hizmetler ve iletişim bilgilerinizin tek sayfada, aşağı kaydırıldıkça şık bir şekilde göründüğü modern yapı.",
    },
    {
      icon: "📱",
      title: "Kusursuz Mobil Uyum",
      desc:
        "Müşterilerinizin %80'i telefondan girecek. Siteniz tüm ekranlarda — telefon, tablet, masaüstü — harika görünür.",
    },
    {
      icon: "💬",
      title: "WhatsApp ve İletişim Entegrasyonu",
      desc:
        "Müşterileriniz tek tıkla size WhatsApp'tan mesaj atabilir veya doğrudan telefonla arayabilir.",
    },
    {
      icon: "🎁",
      title: "Sıfır Ekstra Masraf",
      desc:
        "Sitenizin ismini (domain) ve barınmasını (hosting) ilk yıl biz hediye ediyoruz. Düşünmeniz gereken hiçbir şey yok.",
    },
  ];

  return (
    <section id="detaylar" className="relative py-24 lg:py-32 bg-cream-100/60">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Phone again on the left for desktop */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <PhoneMockup />
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
              — Bu pakette neler var?
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-ink leading-[1.1]">
              Sade, hızlı,{" "}
              <em className="italic text-terracotta">tamamlanmış</em>.
            </h2>
            <p className="mt-5 text-lg text-ink-soft max-w-xl">
              Her şey siz aklınızda kalmasın diye düşünüldü. Sayfa açıldığı an
              müşteriniz işinizi anlasın, sizinle anında iletişime geçsin.
            </p>

            <div className="mt-10 space-y-5">
              {items.map((it) => (
                <div
                  key={it.title}
                  className="group flex gap-5 rounded-3xl bg-cream-50 border border-cream-200 p-5 sm:p-6 hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-25px_rgba(42,38,34,0.25)] transition-all duration-300"
                >
                  <div className="shrink-0 h-12 w-12 sm:h-14 sm:w-14 rounded-2xl bg-terracotta-soft text-terracotta flex items-center justify-center text-2xl">
                    {it.icon}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ink leading-snug">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-ink-soft leading-relaxed text-[15px]">
                      {it.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IdealFor() {
  const tags = [
    "Yerel İşletmeler",
    "Yeni Girişimler",
    "Danışmanlar",
    "Serbest Çalışanlar",
    "Atölyeler",
    "Küçük Markalar",
  ];

  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <div className="rounded-[36px] bg-cream-50 border border-cream-200 p-8 sm:p-12 lg:p-16 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 rounded-full bg-sage-light/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-terracotta-soft/40 blur-3xl" />

          <div className="relative grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
                — Kimler için ideal?
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl text-ink leading-[1.15]">
                Hızlıca internette bulunabilir olmak isteyen{" "}
                <em className="italic text-terracotta">herkes</em> için.
              </h2>
              <p className="mt-5 text-lg text-ink-soft leading-relaxed">
                Hızlıca internette bulunabilir olmak isteyen yerel işletmeler,
                yeni kurulan girişimler, danışmanlar ve portfolyosunu
                sergilemek isteyen serbest çalışanlar için en uygun ve
                ekonomik çözümdür.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 rounded-full bg-cream border border-cream-200 px-4 py-1.5 text-sm text-ink"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-ink text-cream p-7 shadow-[0_30px_60px_-25px_rgba(42,38,34,0.45)]">
                <div className="text-xs uppercase tracking-wider text-cream/60">
                  Bir bakışta paket
                </div>
                <div className="mt-1 font-serif text-3xl">Başlangıç</div>
                <div className="mt-1 font-serif text-4xl text-terracotta-light">
                  9.900 ₺
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    "Tek sayfa modern tasarım",
                    "Mobil & tablet uyumlu",
                    "WhatsApp & arama butonu",
                    "Domain + hosting 1. yıl bizden",
                    "3 günde yayına alma",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-terracotta/30 text-terracotta-light text-[10px]">
                        ✓
                      </span>
                      <span className="text-cream/90">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={WHATSAPP_URL_BASLANGIC}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white py-3.5 font-medium hover:bg-cream hover:text-ink transition-colors"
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

function MiniSteps() {
  const steps = [
    { n: "01", t: "Bize Yazın", d: "WhatsApp'tan işinizi anlatın." },
    { n: "02", t: "Tasarım", d: "Size özel taslağı onayınıza sunalım." },
    { n: "03", t: "Yayın", d: "3 gün içinde sitenizi yayına alalım." },
  ];
  return (
    <section className="relative py-20 bg-cream-100/60">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-sage-dark">
            — Sürecimiz
          </p>
          <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-ink">
            Üç adım. <em className="italic text-terracotta">3 gün</em>.
          </h3>
        </div>
        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          {steps.map((s) => (
            <div
              key={s.n}
              className="rounded-3xl bg-cream-50 border border-cream-200 p-6 text-center"
            >
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta text-cream font-serif">
                {s.n}
              </div>
              <h4 className="mt-4 font-serif text-xl text-ink">{s.t}</h4>
              <p className="mt-1.5 text-sm text-ink-soft">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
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
          Sitenizi{" "}
          <em className="italic text-terracotta">3 gün</em> içinde teslim
          edelim.
        </h2>
        <p className="mt-6 text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
          Tek yapmanız gereken bir mesaj yazmak. Gerisini biz hallediyoruz —
          domain, hosting, tasarım, kurulum. Üç gün sonra sitenizin yayında
          olduğunu görüyorsunuz.
        </p>

        <a
          href={WHATSAPP_URL_BASLANGIC}
          target="_blank"
          rel="noreferrer"
          className="mt-10 group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#25D366] text-white px-10 py-5 sm:px-14 sm:py-6 text-lg sm:text-xl font-medium shadow-[0_25px_50px_-15px_rgba(37,211,102,0.6)] hover:bg-ink transition-colors"
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
          WhatsApp ile Hemen Başlayalım
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </a>

        <p className="mt-6 text-sm text-ink-soft">
          Ortalama cevap süremiz <strong className="text-ink">15 dakika</strong>.
          Hafta içi 09:00–19:00 arası anında dönüş yapıyoruz.
        </p>

        {/* Other packages */}
        <div className="mt-16 pt-12 border-t border-cream-200">
          <p className="text-sm text-ink-soft mb-5">
            Daha fazla içerik mi arıyorsunuz?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#/demo/profesyonel"
              className="inline-flex items-center gap-2 rounded-full bg-cream-50 border border-cream-200 px-5 py-3 text-sm text-ink hover:bg-cream-100 transition-colors"
            >
              Profesyonel Paket — 14.900 ₺ →
            </a>
            <a
              href="#/paket/kurumsal"
              className="inline-flex items-center gap-2 rounded-full bg-cream-50 border border-cream-200 px-5 py-3 text-sm text-ink hover:bg-cream-100 transition-colors"
            >
              Kurumsal Plus — 19.900 ₺ →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PaketBaslangic() {
  return (
    <>
      <Nav variant="detail" />
      <main>
        <Hero />
        <WhatsInside />
        <IdealFor />
        <MiniSteps />
        <ClosingCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
