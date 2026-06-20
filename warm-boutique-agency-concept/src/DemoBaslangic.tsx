import { useState } from "react";
import { WHATSAPP_URL, WhatsAppIcon } from "./shared";

/* ─────────────────────────────────────────────────────────────
   1) AGENCY PREVIEW BAR — sticky at the top
   ───────────────────────────────────────────────────────────── */

function PreviewBar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#/#neden", label: "Neden Biz?" },
    { href: "#/#paketler", label: "Paketler" },
    { href: "#/#nasil", label: "Nasıl Çalışıyoruz" },
    { href: "#/#iletisim", label: "İletişim" },
  ];

  return (
    <>
      {/* Tiny preview ribbon */}
      <div className="bg-ink text-cream/80 text-[11px]">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-terracotta-light animate-pulse" />
            <span>
              <strong className="text-cream">Canlı Önizleme</strong> · Başlangıç
              Paketi (9.900 ₺) ile yapılmış örnek bir site izliyorsunuz
            </span>
          </div>
          <a
            href="#/paket/baslangic"
            className="hidden sm:inline-flex items-center gap-1.5 text-cream/80 hover:text-cream"
          >
            ← Pakete dön
          </a>
        </div>
      </div>

      {/* Main sticky agency bar */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-cream/85 border-b border-cream-200/70">
        <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
          <a href="#/" className="flex items-center gap-2.5 group shrink-0">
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

          <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-terracotta transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-2.5 text-sm font-medium hover:bg-terracotta transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp ile Yazın
          </a>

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
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ink-soft hover:text-terracotta"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-full bg-ink text-cream px-5 py-2.5 text-sm text-center inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp ile Yazın
            </a>
            <a
              href="#/paket/baslangic"
              onClick={() => setOpen(false)}
              className="text-center text-xs text-ink-soft pt-2 border-t border-cream-200"
            >
              ← Pakete dön
            </a>
          </div>
        )}
      </header>
    </>
  );
}

/* ─────────────────────────────────────────────────────────────
   2) DEMO CUSTOMER SITE — "Atölye Norra" Interior Design Studio
   Independent visual language: warm stone, deep brown, soft ivory
   ───────────────────────────────────────────────────────────── */

const DEMO_IMG = {
  hero: "https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=2000",
  about:
    "https://images.pexels.com/photos/5998138/pexels-photo-5998138.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  p1: "https://images.pexels.com/photos/8089172/pexels-photo-8089172.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  p2: "https://images.pexels.com/photos/7214166/pexels-photo-7214166.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  p3: "https://images.pexels.com/photos/7546648/pexels-photo-7546648.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  bed: "https://images.pexels.com/photos/8251596/pexels-photo-8251596.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  warmBed:
    "https://images.pexels.com/photos/34938223/pexels-photo-34938223.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};

/* Tiny in-page nav for the demo site only */
function DemoTopNav() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-30 px-6 lg:px-10 py-5 flex items-center justify-between text-[#F4EFE6]">
      <a href="#demo-top" className="font-serif text-xl tracking-wide">
        atölye <span className="italic">norra</span>
      </a>
      <ul className="hidden md:flex items-center gap-7 text-sm text-[#F4EFE6]/80">
        <li><a href="#demo-hakkimizda" className="hover:text-[#D8BFA0] transition-colors">Hakkımızda</a></li>
        <li><a href="#demo-hizmetler" className="hover:text-[#D8BFA0] transition-colors">Hizmetler</a></li>
        <li><a href="#demo-projeler" className="hover:text-[#D8BFA0] transition-colors">Projeler</a></li>
        <li><a href="#demo-iletisim" className="hover:text-[#D8BFA0] transition-colors">İletişim</a></li>
      </ul>
      <a
        href="#demo-iletisim"
        className="hidden md:inline-flex items-center text-sm rounded-full border border-[#F4EFE6]/40 px-4 py-2 hover:bg-[#F4EFE6] hover:text-[#2B241D] transition-colors"
      >
        Görüşelim
      </a>
    </nav>
  );
}

function DemoHero() {
  return (
    <section id="demo-top" className="relative h-[88vh] min-h-[600px] overflow-hidden bg-[#2B241D]">
      <img
        src={DEMO_IMG.hero}
        alt="Modern interior design"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2B241D]/70 via-[#2B241D]/30 to-[#2B241D]/80" />

      <DemoTopNav />

      <div className="relative z-10 h-full flex items-end pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#D8BFA0]">
              <span className="h-px w-8 bg-[#D8BFA0]" />
              İç Mimarlık & Tasarım Stüdyosu · İstanbul
            </div>

            <h1 className="mt-6 font-serif text-5xl sm:text-6xl lg:text-7xl text-[#F4EFE6] leading-[1.02] tracking-tight">
              Yaşadığınız mekânı,{" "}
              <em className="italic text-[#D8BFA0]">hissedilen bir esere</em>{" "}
              dönüştürürüz.
            </h1>

            <p className="mt-7 text-lg text-[#F4EFE6]/80 max-w-xl leading-relaxed">
              Sade çizgiler, sıcak dokular, ışığın doğru kullanımı. Atölye
              Norra, evinizi ve iş yerinizi sizin hikâyenizi anlatan bir
              mekâna çevirir.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#demo-projeler"
                className="inline-flex items-center gap-2 rounded-full bg-[#F4EFE6] text-[#2B241D] px-7 py-4 text-sm font-medium hover:bg-[#D8BFA0] transition-colors"
              >
                Projelerimizi İnceleyin
                <span>→</span>
              </a>
              <a
                href="#demo-iletisim"
                className="inline-flex items-center gap-2 text-[#F4EFE6] text-sm hover:text-[#D8BFA0] transition-colors"
              >
                Bizimle iletişime geçin →
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#F4EFE6]/60 text-xs flex flex-col items-center gap-2">
        <span className="tracking-[0.3em]">KAYDIRIN</span>
        <span className="h-8 w-px bg-[#F4EFE6]/40 animate-pulse" />
      </div>
    </section>
  );
}

function DemoAbout() {
  return (
    <section
      id="demo-hakkimizda"
      className="relative py-24 lg:py-32 bg-[#F4EFE6]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <div className="relative">
            <div className="relative rounded-sm overflow-hidden aspect-[4/5]">
              <img
                src={DEMO_IMG.about}
                alt="Tasarım süreci"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Quote tag */}
            <div className="absolute -right-4 -bottom-6 sm:-right-8 sm:-bottom-8 bg-[#2B241D] text-[#F4EFE6] p-5 sm:p-7 max-w-[260px] shadow-2xl">
              <div className="font-serif text-3xl text-[#D8BFA0] leading-none">
                "
              </div>
              <p className="mt-1 text-sm leading-relaxed">
                Az ama doğru. Sade ama özenli. Her metrekareye anlam katarız.
              </p>
              <div className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/60">
                — Stüdyo manifestomuz
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#9A8B78]">
            — Hakkımızda
          </div>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-[#2B241D] leading-[1.1]">
            Mekânın diline{" "}
            <em className="italic text-[#A66B3D]">sadakat</em> ile başlarız.
          </h2>
          <p className="mt-6 text-lg text-[#5A4D40] leading-relaxed">
            Atölye Norra, 2017'den bu yana İstanbul'da konut ve seçili ticari
            projeler tasarlayan butik bir iç mimarlık stüdyosudur. İnandığımız
            tek bir şey var: <em className="italic">iyi tasarım, gösteriş değil,
            yaşam kalitesidir.</em>
          </p>
          <p className="mt-4 text-base text-[#5A4D40]/90 leading-relaxed">
            Her projeye dinleyerek başlarız. Sizin günlük rutinlerinizi, ışık
            tercihlerinizi, en sevdiğiniz okuma köşesini anlarız — ve mekânı
            buna göre kurarız. Sonuç: kendinizi içinde gerçekten huzurlu
            hissettiğiniz bir ev.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <div>
              <div className="font-serif text-3xl text-[#2B241D]">120+</div>
              <div className="text-xs text-[#9A8B78] mt-1">Tamamlanmış proje</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[#2B241D]">8</div>
              <div className="text-xs text-[#9A8B78] mt-1">Yıllık deneyim</div>
            </div>
            <div>
              <div className="font-serif text-3xl text-[#2B241D]">3</div>
              <div className="text-xs text-[#9A8B78] mt-1">Tasarım ödülü</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoServices() {
  const services = [
    {
      n: "01",
      title: "Tasarım",
      desc:
        "Konsept geliştirme, 3D görselleştirme ve teknik çizimlerle mekânınızı baştan kurgularız.",
    },
    {
      n: "02",
      title: "Danışmanlık",
      desc:
        "Renk, malzeme ve mobilya seçimlerinde size yol gösterir; bütçenizi en verimli şekilde değerlendiririz.",
    },
    {
      n: "03",
      title: "Uygulama",
      desc:
        "Anlaştığımız tasarımı sahaya çıkarır; ustalarımızla anahtar teslim hayata geçiririz.",
    },
  ];

  return (
    <section
      id="demo-hizmetler"
      className="relative py-24 lg:py-32 bg-[#EBE3D4]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#9A8B78]">
              — Hizmetlerimiz
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-[#2B241D] leading-[1.1]">
              Üç aşama, <em className="italic text-[#A66B3D]">bir bütün</em>.
            </h2>
          </div>
          <p className="text-[#5A4D40] max-w-md">
            İster sadece konsept tasarımı, ister anahtar teslim uygulama —
            ihtiyacınıza göre yanınızdayız.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-[#9A8B78]/30">
          {services.map((s) => (
            <div
              key={s.n}
              className="group bg-[#EBE3D4] p-10 lg:p-12 hover:bg-[#F4EFE6] transition-colors"
            >
              <div className="font-serif text-sm text-[#A66B3D] tracking-wider">
                {s.n}
              </div>
              <h3 className="mt-4 font-serif text-3xl text-[#2B241D]">
                {s.title}
              </h3>
              <div className="mt-5 h-px w-12 bg-[#A66B3D]" />
              <p className="mt-5 text-[#5A4D40] leading-relaxed">{s.desc}</p>
              <a
                href="#demo-iletisim"
                className="mt-8 inline-flex items-center gap-2 text-sm text-[#2B241D] group-hover:text-[#A66B3D] transition-colors"
              >
                Detay <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoProjects() {
  const projects = [
    {
      img: DEMO_IMG.p1,
      title: "Beyoğlu Apartman Dairesi",
      tag: "Konut · 145 m²",
      year: "2025",
      span: "md:col-span-2 md:row-span-2",
    },
    { img: DEMO_IMG.bed, title: "Çukurcuma Loft", tag: "Konut · 80 m²", year: "2024" },
    { img: DEMO_IMG.p2, title: "Etiler Penthouse", tag: "Konut · 220 m²", year: "2024" },
    { img: DEMO_IMG.warmBed, title: "Cihangir Stüdyo", tag: "Konut · 55 m²", year: "2024" },
    { img: DEMO_IMG.p3, title: "Karaköy Ofis", tag: "Ticari · 90 m²", year: "2023" },
  ];

  return (
    <section
      id="demo-projeler"
      className="relative py-24 lg:py-32 bg-[#F4EFE6]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <div className="text-[11px] uppercase tracking-[0.3em] text-[#9A8B78]">
              — Seçili projeler
            </div>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-[#2B241D] leading-[1.1]">
              Tamamladığımız{" "}
              <em className="italic text-[#A66B3D]">son işler</em>.
            </h2>
          </div>
          <a
            href="#demo-iletisim"
            className="inline-flex items-center gap-2 text-sm text-[#2B241D] hover:text-[#A66B3D] transition-colors self-start"
          >
            Tüm portfolyo →
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className={
                "group relative overflow-hidden cursor-pointer " +
                (p.span || "")
              }
            >
              <img
                src={p.img}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B241D]/85 via-[#2B241D]/10 to-transparent" />
              <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-end text-[#F4EFE6]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F4EFE6]/70">
                  {p.tag} · {p.year}
                </span>
                <h3 className="font-serif text-lg md:text-2xl leading-tight mt-1">
                  {p.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoContact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="demo-iletisim"
      className="relative py-24 lg:py-32 bg-[#2B241D] text-[#F4EFE6]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="text-[11px] uppercase tracking-[0.3em] text-[#D8BFA0]">
            — İletişim
          </div>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.05]">
            Bir kahve içip{" "}
            <em className="italic text-[#D8BFA0]">mekânınızı konuşalım</em>.
          </h2>
          <p className="mt-6 text-[#F4EFE6]/70 leading-relaxed max-w-md">
            Yeni bir projeye başlıyor, evinizi yeniliyor ya da iş yeriniz için
            ilham arıyorsanız — kahve bizden.
          </p>

          {/* Contact details */}
          <div className="mt-10 space-y-5">
            <div className="flex items-start gap-4">
              <span className="mt-0.5 h-10 w-10 rounded-full border border-[#F4EFE6]/20 flex items-center justify-center text-[#D8BFA0]">
                ◉
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D8BFA0]">
                  Stüdyo
                </div>
                <div className="font-serif text-lg">
                  Cihangir Cad. No: 24/3<br />
                  Beyoğlu / İstanbul
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 h-10 w-10 rounded-full border border-[#F4EFE6]/20 flex items-center justify-center text-[#D8BFA0]">
                ☎
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D8BFA0]">
                  Telefon
                </div>
                <div className="font-serif text-lg">+90 212 000 00 00</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="mt-0.5 h-10 w-10 rounded-full border border-[#F4EFE6]/20 flex items-center justify-center text-[#D8BFA0]">
                ✉
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-[#D8BFA0]">
                  E-posta
                </div>
                <div className="font-serif text-lg">merhaba@atolyenorra.co</div>
              </div>
            </div>
          </div>

          {/* WhatsApp quick contact */}
          <a
            href="https://wa.me/902120000000"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#25D366] text-white px-6 py-3.5 font-medium hover:bg-[#F4EFE6] hover:text-[#2B241D] transition-colors"
          >
            <WhatsAppIcon className="h-5 w-5" />
            WhatsApp'tan hızlı iletişim
          </a>
        </div>

        {/* Right: Form + Map */}
        <div className="lg:col-span-7 space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-[#3A3127] p-7 sm:p-9 rounded-sm border border-[#F4EFE6]/10"
          >
            {sent ? (
              <div className="text-center py-8">
                <div className="mx-auto h-14 w-14 rounded-full bg-[#D8BFA0]/20 text-[#D8BFA0] flex items-center justify-center text-2xl">
                  ✓
                </div>
                <h3 className="mt-5 font-serif text-2xl">Teşekkürler!</h3>
                <p className="mt-2 text-[#F4EFE6]/70">
                  Mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-serif text-2xl">Bize yazın</h3>
                <p className="mt-1 text-sm text-[#F4EFE6]/60">
                  Projenizden kısaca bahsedin, biz size dönelim.
                </p>

                <div className="mt-6 grid sm:grid-cols-2 gap-4">
                  <DemoField label="İsim" placeholder="Adınız soyadınız" />
                  <DemoField label="Telefon" placeholder="0555 000 00 00" type="tel" />
                </div>
                <div className="mt-4">
                  <DemoField label="E-posta" placeholder="ornek@mail.com" type="email" />
                </div>
                <div className="mt-4">
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-[#D8BFA0] mb-2">
                    Projenizden bahsedin
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Mesela: 110 m² dairemi yeniliyorum, sade ve sıcak bir his arıyorum…"
                    className="w-full rounded-sm bg-[#2B241D] border border-[#F4EFE6]/15 px-4 py-3 text-[#F4EFE6] placeholder:text-[#F4EFE6]/30 focus:outline-none focus:border-[#D8BFA0] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F4EFE6] text-[#2B241D] px-7 py-3.5 font-medium hover:bg-[#D8BFA0] transition-colors"
                >
                  Mesajı Gönder →
                </button>
              </>
            )}
          </form>

          {/* Faux map */}
          <div className="relative aspect-[16/7] rounded-sm overflow-hidden border border-[#F4EFE6]/10 bg-[#3A3127]">
            <svg
              viewBox="0 0 800 350"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid slice"
            >
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#F4EFE6" strokeOpacity="0.06" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="350" fill="url(#grid)" />
              {/* Streets */}
              <path d="M0 120 Q 200 100, 400 130 T 800 110" stroke="#D8BFA0" strokeOpacity="0.25" strokeWidth="3" fill="none" />
              <path d="M0 220 Q 250 200, 500 240 T 800 215" stroke="#D8BFA0" strokeOpacity="0.18" strokeWidth="2" fill="none" />
              <path d="M180 0 Q 200 150, 230 350" stroke="#D8BFA0" strokeOpacity="0.18" strokeWidth="2" fill="none" />
              <path d="M520 0 Q 540 150, 510 350" stroke="#D8BFA0" strokeOpacity="0.2" strokeWidth="2" fill="none" />
              {/* Blocks */}
              <rect x="240" y="140" width="120" height="60" fill="#F4EFE6" fillOpacity="0.04" />
              <rect x="380" y="160" width="90" height="50" fill="#F4EFE6" fillOpacity="0.04" />
              <rect x="100" y="200" width="70" height="40" fill="#F4EFE6" fillOpacity="0.04" />
              <rect x="560" y="130" width="100" height="55" fill="#F4EFE6" fillOpacity="0.04" />
            </svg>

            {/* Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="relative">
                <span className="absolute -inset-3 rounded-full bg-[#A66B3D]/40 animate-ping" />
                <span className="relative h-9 w-9 rounded-full bg-[#A66B3D] text-[#F4EFE6] flex items-center justify-center text-base shadow-lg ring-4 ring-[#2B241D]">
                  ◉
                </span>
              </div>
              <div className="mt-2 bg-[#2B241D]/90 backdrop-blur px-3 py-1.5 rounded-sm text-[11px] text-[#F4EFE6] border border-[#F4EFE6]/10 whitespace-nowrap">
                Atölye Norra · Cihangir
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoField({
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
      <label className="block text-[11px] uppercase tracking-[0.2em] text-[#D8BFA0] mb-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-sm bg-[#2B241D] border border-[#F4EFE6]/15 px-4 py-3 text-[#F4EFE6] placeholder:text-[#F4EFE6]/30 focus:outline-none focus:border-[#D8BFA0]"
      />
    </div>
  );
}

function DemoFooter() {
  return (
    <footer className="bg-[#1F1A14] text-[#F4EFE6]/60 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
        <div className="font-serif text-base text-[#F4EFE6]">
          atölye <span className="italic">norra</span>
        </div>
        <div>© {new Date().getFullYear()} Atölye Norra. Tüm hakları saklıdır.</div>
        <div className="flex items-center gap-5">
          <a href="#" className="hover:text-[#F4EFE6]">Instagram</a>
          <a href="#" className="hover:text-[#F4EFE6]">Pinterest</a>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   3) Floating WhatsApp on demo site (mimic of small biz site)
   ───────────────────────────────────────────────────────────── */
function DemoFloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/902120000000"
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3.5 shadow-[0_15px_40px_-10px_rgba(37,211,102,0.7)] hover:scale-105 transition-all"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline font-medium text-sm">WhatsApp</span>
    </a>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */

export default function DemoBaslangic() {
  return (
    <>
      <PreviewBar />
      {/* Demo customer site — independent styling */}
      <div className="font-sans">
        <DemoHero />
        <DemoAbout />
        <DemoServices />
        <DemoProjects />
        <DemoContact />
        <DemoFooter />
      </div>
      <DemoFloatingWhatsApp />
    </>
  );
}
