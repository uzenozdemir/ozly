import { useState, useEffect } from "react";
import { WhatsAppIcon } from "./shared";

const WHATSAPP_PROF =
  "https://wa.me/905550000000?text=Merhaba%2C%20Profesyonel%20Paket%20(14.900%E2%82%BA)%20i%C3%A7in%20sipari%C5%9F%20vermek%20istiyorum.";

/* ─────────────────────────────────────────────────────────────
   1) AGENCY STICKY BAR (OZLY)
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
              Profesyonel Paket (14.900 ₺) ile yapılmış örnek bir kurumsal
              site izliyorsunuz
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
              href={WHATSAPP_PROF}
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
              href={WHATSAPP_PROF}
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
   2) DEMO CUSTOMER SITE — "MERAM Mimarlık & İç Mimarlık"
      Palette: bone, warm beige, brown, anthracite + copper accent
   ───────────────────────────────────────────────────────────── */

const M = {
  hero: "https://images.pexels.com/photos/6832199/pexels-photo-6832199.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2400",
  about: "https://images.pexels.com/photos/9618107/pexels-photo-9618107.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=900",
  architectPortrait1: "https://images.pexels.com/photos/38139772/pexels-photo-38139772.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  architectPortrait2: "https://images.pexels.com/photos/9064781/pexels-photo-9064781.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  architectPortrait3: "https://images.pexels.com/photos/6568669/pexels-photo-6568669.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  // Projects
  p_cukurcuma: "https://images.pexels.com/photos/7722168/pexels-photo-7722168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_etiler: "https://images.pexels.com/photos/14545173/pexels-photo-14545173.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_beyoglu: "https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_kitchen: "https://images.pexels.com/photos/7031879/pexels-photo-7031879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_villa: "https://images.pexels.com/photos/7031594/pexels-photo-7031594.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_dining: "https://images.pexels.com/photos/29071945/pexels-photo-29071945.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_living: "https://images.pexels.com/photos/6970061/pexels-photo-6970061.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_villa2: "https://images.pexels.com/photos/7031600/pexels-photo-7031600.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
  p_kitchen2: "https://images.pexels.com/photos/6587896/pexels-photo-6587896.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1600",
};

/* Custom monogram logo for MERAM */
function MeramLogo({ light = false }: { light?: boolean }) {
  const color = light ? "#F0EAE0" : "#1C1B19";
  return (
    <a href="#m-top" className="flex items-center gap-3">
      <span
        className="inline-flex h-10 w-10 items-center justify-center border"
        style={{ borderColor: color }}
      >
        <span
          className="font-serif text-lg"
          style={{ color, lineHeight: 1 }}
        >
          M
        </span>
      </span>
      <span className="font-serif tracking-[0.3em] text-sm" style={{ color }}>
        MERAM
        <span className="block text-[9px] tracking-[0.5em] mt-0.5 opacity-70">
          MİMARLIK STÜDYOSU
        </span>
      </span>
    </a>
  );
}

function MeramNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { href: "#m-top", label: "Anasayfa" },
    { href: "#m-kurumsal", label: "Kurumsal" },
    { href: "#m-projeler", label: "Projelerimiz" },
    { href: "#m-hizmetler", label: "Hizmetler" },
    { href: "#m-iletisim", label: "İletişim" },
  ];

  return (
    <nav
      className={
        "absolute top-0 left-0 right-0 z-30 transition-colors " +
        (scrolled ? "bg-[#1C1B19]" : "bg-transparent")
      }
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex items-center justify-between">
        <MeramLogo light />
        <ul className="hidden lg:flex items-center gap-9 text-[12px] uppercase tracking-[0.25em] text-[#F0EAE0]/85">
          {items.map((i) => (
            <li key={i.href}>
              <a href={i.href} className="hover:text-[#D4B58C] transition-colors">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#m-iletisim"
          className="hidden lg:inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] border border-[#F0EAE0]/40 text-[#F0EAE0] px-5 py-2.5 hover:bg-[#F0EAE0] hover:text-[#1C1B19] transition-colors"
        >
          Teklif Alın
        </a>
      </div>
    </nav>
  );
}

function MeramHero() {
  return (
    <section
      id="m-top"
      className="relative h-screen min-h-[680px] overflow-hidden bg-[#1C1B19]"
    >
      <img
        src={M.hero}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1C1B19]/80 via-[#1C1B19]/20 to-[#1C1B19]/85" />

      <MeramNav />

      {/* Side label */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 origin-left text-[10px] uppercase tracking-[0.5em] text-[#F0EAE0]/50">
        EST. 2009 — İSTANBUL · ANKARA · İZMİR
      </div>

      <div className="relative z-10 h-full flex flex-col justify-center">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.4em] text-[#D4B58C]">
              <span className="h-px w-10 bg-[#D4B58C]" />
              Mimarlık · İç Mimarlık · Anahtar Teslim Uygulama
            </div>

            <h1 className="mt-8 font-serif text-[3.2rem] sm:text-7xl lg:text-[7.5rem] text-[#F0EAE0] leading-[0.98] tracking-tight">
              Mekanlarınıza
              <br />
              <em className="italic text-[#D4B58C]">ruh</em> katıyoruz.
            </h1>

            <p className="mt-10 text-lg sm:text-xl text-[#F0EAE0]/75 max-w-2xl leading-relaxed font-light">
              MERAM Mimarlık, 15 yılı aşkın süredir konut, ticari ve otel
              projelerinde fark yaratan tasarımlar üretiyor. Sade çizgi, doğru
              malzeme ve insan ölçeği — üç ilkemiz.
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-5">
              <a
                href="#m-projeler"
                className="inline-flex items-center gap-3 bg-[#F0EAE0] text-[#1C1B19] px-9 py-5 text-sm uppercase tracking-[0.25em] hover:bg-[#D4B58C] transition-colors"
              >
                Projelerimizi İnceleyin
                <span>→</span>
              </a>
              <a
                href="#m-iletisim"
                className="inline-flex items-center gap-2 text-[#F0EAE0] text-sm uppercase tracking-[0.25em] border-b border-[#F0EAE0]/30 pb-1 hover:text-[#D4B58C] hover:border-[#D4B58C] transition-colors"
              >
                Teklif almak için iletişime geçin
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row: stats */}
        <div className="absolute bottom-0 left-0 right-0 border-t border-[#F0EAE0]/15">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-[#F0EAE0]">
            {[
              ["15+", "Yıl tecrübe"],
              ["240+", "Tamamlanan proje"],
              ["3", "Şehir, 1 vizyon"],
              ["12", "Uluslararası ödül"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-serif text-3xl sm:text-4xl">{n}</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-[#F0EAE0]/60 mt-1">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MeramAbout() {
  return (
    <section
      id="m-kurumsal"
      className="relative py-28 lg:py-36 bg-[#EDE6D9]"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid lg:grid-cols-12 gap-14 lg:gap-20 items-start">
        {/* Left: Images */}
        <div className="lg:col-span-6 relative">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-7 relative">
              <img
                src={M.about}
                alt="Mimar çalışırken"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
            <div className="col-span-5 flex flex-col gap-4 pt-12">
              <img
                src={M.architectPortrait3}
                alt="Stüdyo içi"
                className="w-full aspect-[3/4] object-cover"
              />
              <div className="bg-[#1C1B19] text-[#F0EAE0] p-5">
                <div className="font-serif text-3xl text-[#D4B58C] leading-none">
                  "
                </div>
                <p className="mt-1 text-[13px] leading-relaxed">
                  İyi mimarlık, görüldüğünde değil; içinde yaşandığında
                  anlaşılır.
                </p>
                <div className="mt-3 text-[9px] uppercase tracking-[0.25em] opacity-60">
                  Selim Meram, Kurucu
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-6 lg:pl-6 lg:pt-8">
          <div className="text-[10px] uppercase tracking-[0.4em] text-[#7B5E3F]">
            — Kurumsal · 01
          </div>
          <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1B19] leading-[1.05]">
            On beş yıl, iki yüz proje,
            <br />
            <em className="italic text-[#7B5E3F]">tek bir disiplin</em>.
          </h2>

          <p className="mt-8 text-lg text-[#3D352B] leading-relaxed">
            MERAM Mimarlık, 2009 yılında Selim Meram tarafından İstanbul'da
            kuruldu. Bugün İstanbul, Ankara ve İzmir'de toplam 28 kişilik
            ekibimizle hizmet veriyoruz.
          </p>
          <p className="mt-5 text-base text-[#3D352B]/85 leading-relaxed">
            Lüks konuttan otel projelerine, ofis tasarımından restoran
            mekânlarına kadar geniş bir yelpazede çalışıyoruz. Her projeye
            yaklaşımımız aynı: önce dinlemek, sonra çizmek. Sonuç olarak
            ortaya çıkan mekân, sahibinin hayatına dokunan, fonksiyonel ve
            zamansız bir eser olur.
          </p>

          {/* Principles */}
          <div className="mt-12 grid sm:grid-cols-3 gap-6">
            {[
              { n: "01", t: "Sadelik", d: "Az ama doğru." },
              { n: "02", t: "Doğru Malzeme", d: "Zamansız dokular." },
              { n: "03", t: "İnsan Ölçeği", d: "Yaşanabilir mekân." },
            ].map((p) => (
              <div key={p.n} className="border-t border-[#7B5E3F]/30 pt-4">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#7B5E3F]">
                  {p.n}
                </div>
                <div className="mt-2 font-serif text-xl text-[#1C1B19]">
                  {p.t}
                </div>
                <div className="mt-1 text-sm text-[#3D352B]/80">{p.d}</div>
              </div>
            ))}
          </div>

          <a
            href="#m-iletisim"
            className="mt-10 inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] text-[#1C1B19] border-b border-[#1C1B19]/40 pb-1 hover:text-[#7B5E3F] hover:border-[#7B5E3F] transition-colors"
          >
            Stüdyoyu yakından tanıyın →
          </a>
        </div>
      </div>
    </section>
  );
}

function MeramServices() {
  const services = [
    {
      n: "01",
      title: "Mimari Tasarım",
      desc:
        "Konsept geliştirme, vaziyet planı, mimari projeler ve 3D modelleme süreçlerinde uçtan uca hizmet.",
      items: ["Konsept Tasarım", "Mimari Proje", "3D Görselleştirme"],
    },
    {
      n: "02",
      title: "İç Mimarlık",
      desc:
        "Mekânın ışığını, dokusunu ve atmosferini yaşam tarzınıza uygun olarak baştan kurguluyoruz.",
      items: ["İç Mekan Tasarımı", "Malzeme Seçimi", "Mobilya & Aydınlatma"],
    },
    {
      n: "03",
      title: "Anahtar Teslim",
      desc:
        "Tasarımdan sahaya, son rötuşa kadar tüm süreci tek elden yönetir, projeyi tamamlanmış teslim ederiz.",
      items: ["Saha Yönetimi", "Tedarik & Lojistik", "Final Teslim"],
    },
    {
      n: "04",
      title: "Danışmanlık",
      desc:
        "Yatırım kararı öncesinde fizibilite analizi, kiralama ve satış öncesi mekân iyileştirme hizmetleri.",
      items: ["Fizibilite", "Yatırım Danışmanlığı", "Mekân Optimizasyonu"],
    },
  ];

  return (
    <section
      id="m-hizmetler"
      className="relative py-28 lg:py-36 bg-[#1C1B19] text-[#F0EAE0]"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4B58C]">
              — Hizmetler · 02
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Tasarımdan teslimata,
              <br />
              <em className="italic text-[#D4B58C]">tek elden</em>.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg text-[#F0EAE0]/75 leading-relaxed">
              Stüdyomuz dört temel hizmet alanı etrafında organize olmuştur.
              Bir projeye yalnızca konsept aşamasında dahil olabileceğimiz
              gibi, ilk eskizden son rötuşa kadar tüm süreci tek elden
              yönetebiliyoruz.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-[#F0EAE0]/10">
          {services.map((s) => (
            <div
              key={s.n}
              className="group bg-[#1C1B19] p-10 lg:p-14 hover:bg-[#252320] transition-colors"
            >
              <div className="flex items-start gap-6">
                <div className="font-serif text-2xl text-[#D4B58C] tracking-wider shrink-0">
                  {s.n}
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-3xl lg:text-4xl">{s.title}</h3>
                  <p className="mt-4 text-[#F0EAE0]/70 leading-relaxed">
                    {s.desc}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li
                        key={it}
                        className="text-[11px] uppercase tracking-[0.2em] border border-[#F0EAE0]/20 px-3 py-1.5 text-[#F0EAE0]/80"
                      >
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeramProjects() {
  const projects = [
    {
      img: M.p_etiler,
      title: "Etiler Penthouse",
      tag: "Konut · 320 m²",
      year: "2025",
      span: "md:col-span-8 md:row-span-2",
    },
    {
      img: M.p_cukurcuma,
      title: "Çukurcuma Loft",
      tag: "Konut · 110 m²",
      year: "2025",
      span: "md:col-span-4",
    },
    {
      img: M.p_kitchen,
      title: "Nişantaşı Mutfak",
      tag: "Konut · 48 m²",
      year: "2024",
      span: "md:col-span-4",
    },
    {
      img: M.p_beyoglu,
      title: "Beyoğlu Apartman Dairesi",
      tag: "Konut · 165 m²",
      year: "2024",
      span: "md:col-span-5",
    },
    {
      img: M.p_dining,
      title: "Galata Yemek Salonu",
      tag: "Ticari · 90 m²",
      year: "2024",
      span: "md:col-span-3",
    },
    {
      img: M.p_villa,
      title: "Zekeriyaköy Villa",
      tag: "Konut · 540 m²",
      year: "2024",
      span: "md:col-span-4",
    },
    {
      img: M.p_living,
      title: "Karaköy Ofis",
      tag: "Ticari · 220 m²",
      year: "2023",
      span: "md:col-span-4",
    },
    {
      img: M.p_villa2,
      title: "Bebek Yalı Restorasyonu",
      tag: "Restorasyon · 480 m²",
      year: "2023",
      span: "md:col-span-4",
    },
    {
      img: M.p_kitchen2,
      title: "Levent Rezidans Mutfağı",
      tag: "Konut · 60 m²",
      year: "2023",
      span: "md:col-span-4",
    },
  ];

  return (
    <section
      id="m-projeler"
      className="relative py-28 lg:py-36 bg-[#EDE6D9]"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-3xl">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#7B5E3F]">
              — Portfolyo · 03
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1C1B19] leading-[1.05]">
              Tamamladığımız{" "}
              <em className="italic text-[#7B5E3F]">son işler</em>.
            </h2>
          </div>
          <div className="flex items-center gap-4 self-start">
            <a
              href="#m-iletisim"
              className="text-sm uppercase tracking-[0.25em] text-[#1C1B19] border-b border-[#1C1B19]/40 pb-1 hover:text-[#7B5E3F] hover:border-[#7B5E3F] transition-colors"
            >
              Tüm portfolyo →
            </a>
          </div>
        </div>

        {/* Filter chips */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          {["Tümü", "Konut", "Ticari", "Restorasyon", "Otel"].map((c, i) => (
            <button
              key={c}
              className={
                "text-[11px] uppercase tracking-[0.25em] px-4 py-2 border transition-colors " +
                (i === 0
                  ? "bg-[#1C1B19] text-[#F0EAE0] border-[#1C1B19]"
                  : "border-[#1C1B19]/20 text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#F0EAE0]")
              }
            >
              {c}
            </button>
          ))}
        </div>

        {/* Asymmetric grid */}
        <div className="grid grid-cols-2 md:grid-cols-12 auto-rows-[180px] md:auto-rows-[200px] gap-3">
          {projects.map((p, i) => (
            <a
              key={i}
              href="#m-iletisim"
              className={"group relative overflow-hidden " + (p.span || "")}
            >
              <img
                src={p.img}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/90 via-[#1C1B19]/15 to-transparent" />
              <div className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.25em] bg-[#F0EAE0]/90 text-[#1C1B19] px-2.5 py-1">
                {p.year}
              </div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-[#F0EAE0]">
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                  {p.tag}
                </div>
                <h3 className="font-serif text-xl md:text-2xl lg:text-3xl leading-tight mt-1.5">
                  {p.title}
                </h3>
                <div className="mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  Projeyi gör <span>→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeramProcess() {
  const steps = [
    {
      n: "01",
      title: "Tanışma & Brief",
      desc:
        "Stüdyomuzda kahve eşliğinde projenizi dinler, beklentilerinizi ve yaşam tarzınızı kayıt altına alırız.",
    },
    {
      n: "02",
      title: "Konsept & Tasarım",
      desc:
        "Moodboard, 3D görseller ve teknik çizimlerle projenizin görsel dilini birlikte oluştururuz.",
    },
    {
      n: "03",
      title: "Uygulama Yönetimi",
      desc:
        "Şantiye yönetimi, tedarik ve kalite kontrol — tüm süreci tek elden, sizin yerinize takip ederiz.",
    },
    {
      n: "04",
      title: "Teslim & Bakım",
      desc:
        "Anahtarınızı teslim ettikten sonra 2 yıl boyunca teknik destek hizmeti veriyoruz.",
    },
  ];

  return (
    <section className="relative py-28 lg:py-36 bg-[#F0EAE0]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#7B5E3F]">
              — Çalışma Sürecimiz · 04
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl text-[#1C1B19] leading-[1.05]">
              Dört aşamada,{" "}
              <em className="italic text-[#7B5E3F]">tam kontrol</em>.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[#3D352B]/85 leading-relaxed">
              Her projemiz aynı disiplinli süreçten geçer. Süreç boyunca atanan
              proje yöneticiniz tek temas noktanız olur ve haftalık olarak
              gelişim raporları paylaşır.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#7B5E3F]/20">
          {steps.map((s) => (
            <div
              key={s.n}
              className="group bg-[#F0EAE0] p-8 lg:p-10 hover:bg-[#EDE6D9] transition-colors"
            >
              <div className="font-serif text-5xl text-[#D4B58C]/80">{s.n}</div>
              <div className="mt-5 h-px w-10 bg-[#7B5E3F]/60" />
              <h3 className="mt-5 font-serif text-2xl text-[#1C1B19]">
                {s.title}
              </h3>
              <p className="mt-3 text-sm text-[#3D352B]/85 leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeramTeam() {
  const team = [
    { img: M.architectPortrait2, name: "Selim Meram", role: "Kurucu · Baş Mimar" },
    { img: M.architectPortrait1, name: "Elif Karaca", role: "İç Mimarlık Direktörü" },
    { img: M.architectPortrait3, name: "Mert Aydın", role: "Saha & Uygulama Şefi" },
    { img: M.about, name: "Naz Toprak", role: "Proje Yöneticisi" },
  ];

  return (
    <section className="relative py-28 lg:py-36 bg-[#1C1B19] text-[#F0EAE0]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4B58C]">
              — Stüdyo · 05
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl leading-[1.05]">
              Tasarımı yaşatan{" "}
              <em className="italic text-[#D4B58C]">ekip</em>.
            </h2>
          </div>
          <p className="text-[#F0EAE0]/65 max-w-md">
            Mimar, iç mimar, saha şefi ve proje yöneticilerinden oluşan 28
            kişilik bir aileyiz.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <div key={i} className="group">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#252320]">
                <img
                  src={m.img}
                  alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1B19]/40 to-transparent" />
              </div>
              <div className="mt-5">
                <div className="font-serif text-xl text-[#F0EAE0]">{m.name}</div>
                <div className="text-[11px] uppercase tracking-[0.25em] text-[#D4B58C]/80 mt-1">
                  {m.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeramPress() {
  const press = [
    "ARKİTERA",
    "MIMARLIK DERGİSİ",
    "YAPI ENDÜSTRİSİ",
    "MAISON FRANÇAISE",
    "ELLE DECOR",
    "AD MAGAZINE",
  ];
  return (
    <section className="relative py-16 bg-[#EDE6D9] border-y border-[#7B5E3F]/15">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="text-[10px] uppercase tracking-[0.4em] text-[#7B5E3F] text-center">
          — Hakkımızda yazılanlar
        </div>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {press.map((p) => (
            <div
              key={p}
              className="text-center text-[11px] tracking-[0.3em] text-[#1C1B19]/55 font-serif"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeramContact() {
  const [sent, setSent] = useState(false);

  return (
    <section
      id="m-iletisim"
      className="relative bg-[#1C1B19] text-[#F0EAE0]"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-28 lg:py-36">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Left: Headline + details */}
          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-[0.4em] text-[#D4B58C]">
              — İletişim · 06
            </div>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Projeniz için{" "}
              <em className="italic text-[#D4B58C]">teklif alın</em>.
            </h2>
            <p className="mt-7 text-[#F0EAE0]/70 leading-relaxed max-w-md">
              Yandaki formu doldurun ya da doğrudan bizi arayın. Talebinize 24
              saat içinde, atanan proje yöneticimiz tarafından kişisel olarak
              dönüş yapılır.
            </p>

            <div className="mt-12 space-y-7">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                  İstanbul Stüdyo (Merkez)
                </div>
                <div className="mt-2 font-serif text-lg leading-relaxed">
                  Maçka Cad. No: 28 Kat: 4<br />
                  Şişli / İstanbul
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                  Ankara Ofis
                </div>
                <div className="mt-2 font-serif text-lg leading-relaxed">
                  Tunalı Hilmi Cad. No: 114<br />
                  Çankaya / Ankara
                </div>
              </div>
              <div className="pt-4 border-t border-[#F0EAE0]/15 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                    Telefon
                  </div>
                  <div className="mt-1 font-serif text-base">
                    +90 212 000 00 00
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                    E-posta
                  </div>
                  <div className="mt-1 font-serif text-base">
                    studio@meram.co
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-12 flex items-center gap-3">
              {["Instagram", "LinkedIn", "Behance", "Pinterest"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[11px] uppercase tracking-[0.25em] border border-[#F0EAE0]/20 px-4 py-2 hover:bg-[#F0EAE0] hover:text-[#1C1B19] transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="bg-[#252320] border border-[#F0EAE0]/10 p-8 sm:p-12"
            >
              {sent ? (
                <div className="text-center py-12">
                  <div className="mx-auto h-16 w-16 border border-[#D4B58C] text-[#D4B58C] flex items-center justify-center text-2xl">
                    ✓
                  </div>
                  <h3 className="mt-6 font-serif text-3xl">
                    Talebiniz alındı.
                  </h3>
                  <p className="mt-3 text-[#F0EAE0]/70 max-w-md mx-auto">
                    Atanan proje yöneticimiz 24 saat içinde sizinle iletişime
                    geçecektir.
                  </p>
                </div>
              ) : (
                <>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
                    Teklif formu
                  </div>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl">
                    Projenizden bahsedin
                  </h3>
                  <p className="mt-2 text-sm text-[#F0EAE0]/60">
                    Detaylı bilgi, daha hızlı ve doğru bir teklif demektir.
                  </p>

                  <div className="mt-8 grid sm:grid-cols-2 gap-5">
                    <MField label="Ad Soyad" placeholder="İsminizi yazın" />
                    <MField label="Firma (opsiyonel)" placeholder="—" />
                    <MField label="E-posta" placeholder="ornek@mail.com" type="email" />
                    <MField label="Telefon" placeholder="0555 000 00 00" type="tel" />
                  </div>

                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    <MSelect
                      label="Proje Tipi"
                      options={["Konut", "Ticari", "Otel", "Restorasyon", "Diğer"]}
                    />
                    <MSelect
                      label="Yaklaşık Metrekare"
                      options={[
                        "< 100 m²",
                        "100 – 250 m²",
                        "250 – 500 m²",
                        "500 m² üzeri",
                      ]}
                    />
                  </div>

                  <div className="mt-5 grid sm:grid-cols-2 gap-5">
                    <MSelect
                      label="Bütçe Aralığı"
                      options={[
                        "Henüz belirsiz",
                        "1M – 3M ₺",
                        "3M – 8M ₺",
                        "8M ₺ üzeri",
                      ]}
                    />
                    <MSelect
                      label="Tahmini Başlangıç"
                      options={["Bu ay", "1–3 ay içinde", "3–6 ay", "Bilinmiyor"]}
                    />
                  </div>

                  <div className="mt-5">
                    <label className="block text-[10px] uppercase tracking-[0.3em] text-[#D4B58C] mb-2">
                      Projeniz hakkında
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Mekânın konumu, mevcut durumu, beklentileriniz…"
                      className="w-full bg-[#1C1B19] border border-[#F0EAE0]/15 px-4 py-3 text-[#F0EAE0] placeholder:text-[#F0EAE0]/30 focus:outline-none focus:border-[#D4B58C] resize-none"
                    />
                  </div>

                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#F0EAE0]/10">
                    <label className="flex items-start gap-3 text-xs text-[#F0EAE0]/65 leading-relaxed cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="mt-0.5 accent-[#D4B58C]"
                      />
                      <span>
                        Kişisel verilerimin işlenmesini ve KVKK aydınlatma
                        metnini kabul ediyorum.
                      </span>
                    </label>
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 bg-[#F0EAE0] text-[#1C1B19] px-8 py-4 text-sm uppercase tracking-[0.25em] hover:bg-[#D4B58C] transition-colors whitespace-nowrap"
                    >
                      Teklif Gönder →
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Map */}
      <MeramMap />
    </section>
  );
}

function MField({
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
      <label className="block text-[10px] uppercase tracking-[0.3em] text-[#D4B58C] mb-2">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-[#1C1B19] border border-[#F0EAE0]/15 px-4 py-3 text-[#F0EAE0] placeholder:text-[#F0EAE0]/30 focus:outline-none focus:border-[#D4B58C]"
      />
    </div>
  );
}

function MSelect({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="block text-[10px] uppercase tracking-[0.3em] text-[#D4B58C] mb-2">
        {label}
      </label>
      <select
        className="w-full bg-[#1C1B19] border border-[#F0EAE0]/15 px-4 py-3 text-[#F0EAE0] focus:outline-none focus:border-[#D4B58C] appearance-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23D4B58C'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E\")",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "right 1rem center",
          backgroundSize: "1rem",
        }}
      >
        <option value="">Seçiniz</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#1C1B19]">
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

/* "Google Maps" alanı — özel SVG ile çizilmiş şık harita */
function MeramMap() {
  return (
    <div className="relative h-[420px] lg:h-[480px] bg-[#252320] overflow-hidden border-t border-[#F0EAE0]/10">
      <svg
        viewBox="0 0 1600 480"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="mgrid"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke="#F0EAE0"
              strokeOpacity="0.05"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id="bos" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1C1B19" />
            <stop offset="100%" stopColor="#252320" />
          </linearGradient>
        </defs>
        <rect width="1600" height="480" fill="url(#bos)" />
        <rect width="1600" height="480" fill="url(#mgrid)" />

        {/* Bosphorus shape */}
        <path
          d="M 300 0 Q 350 120, 280 220 T 320 480"
          stroke="#D4B58C"
          strokeOpacity="0.15"
          strokeWidth="60"
          fill="none"
          strokeLinecap="round"
        />

        {/* Roads */}
        <path d="M0 180 Q 400 160, 800 200 T 1600 170" stroke="#D4B58C" strokeOpacity="0.22" strokeWidth="3" fill="none" />
        <path d="M0 290 Q 500 270, 900 310 T 1600 285" stroke="#D4B58C" strokeOpacity="0.16" strokeWidth="2" fill="none" />
        <path d="M0 380 Q 600 360, 1200 400 T 1600 380" stroke="#D4B58C" strokeOpacity="0.12" strokeWidth="2" fill="none" />
        <path d="M420 0 Q 460 200, 440 480" stroke="#D4B58C" strokeOpacity="0.18" strokeWidth="2" fill="none" />
        <path d="M780 0 Q 810 200, 790 480" stroke="#D4B58C" strokeOpacity="0.16" strokeWidth="2" fill="none" />
        <path d="M1120 0 Q 1150 200, 1130 480" stroke="#D4B58C" strokeOpacity="0.18" strokeWidth="2" fill="none" />

        {/* Building blocks */}
        {[
          [120, 220, 80, 50],
          [220, 230, 50, 35],
          [500, 210, 90, 55],
          [600, 235, 60, 40],
          [880, 220, 100, 60],
          [1000, 235, 70, 45],
          [1220, 215, 90, 55],
          [120, 320, 60, 40],
          [220, 330, 80, 50],
          [500, 310, 70, 45],
          [600, 335, 50, 35],
          [880, 320, 80, 50],
          [1000, 335, 60, 40],
          [1220, 315, 70, 45],
        ].map(([x, y, w, h], i) => (
          <rect
            key={i}
            x={x as number}
            y={y as number}
            width={w as number}
            height={h as number}
            fill="#F0EAE0"
            fillOpacity="0.04"
            stroke="#F0EAE0"
            strokeOpacity="0.06"
          />
        ))}
      </svg>

      {/* Pin */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
        <div className="relative">
          <span className="absolute -inset-4 rounded-full bg-[#D4B58C]/40 animate-ping" />
          <span className="relative h-12 w-12 rounded-full bg-[#D4B58C] text-[#1C1B19] flex items-center justify-center font-serif text-lg shadow-2xl ring-4 ring-[#1C1B19]">
            M
          </span>
        </div>
        <div className="mt-3 bg-[#1C1B19] border border-[#F0EAE0]/15 px-4 py-2.5 text-[#F0EAE0] whitespace-nowrap">
          <div className="font-serif text-sm">MERAM Mimarlık Stüdyosu</div>
          <div className="text-[10px] uppercase tracking-[0.25em] text-[#D4B58C] mt-0.5">
            Maçka Cad. No: 28 · Şişli
          </div>
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute top-6 right-6 flex flex-col gap-1.5 pointer-events-none">
        <button className="h-9 w-9 bg-[#F0EAE0] text-[#1C1B19] font-serif text-lg flex items-center justify-center">
          +
        </button>
        <button className="h-9 w-9 bg-[#F0EAE0] text-[#1C1B19] font-serif text-lg flex items-center justify-center">
          –
        </button>
      </div>

      {/* Top label */}
      <div className="absolute top-6 left-6 bg-[#1C1B19]/85 backdrop-blur px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
        Şişli, İstanbul
      </div>
    </div>
  );
}

function MeramFooter() {
  const cols = [
    {
      title: "Stüdyo",
      links: ["Hakkımızda", "Ekibimiz", "Manifesto", "Basında Biz", "Kariyer"],
    },
    {
      title: "Hizmetler",
      links: [
        "Mimari Tasarım",
        "İç Mimarlık",
        "Anahtar Teslim",
        "Danışmanlık",
        "Restorasyon",
      ],
    },
    {
      title: "Bağlantılar",
      links: ["Portfolyo", "Blog", "Yayınlar", "Ödüller", "Müşteri Yorumları"],
    },
  ];

  return (
    <footer className="bg-[#0F0E0D] text-[#F0EAE0]/70">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 grid lg:grid-cols-12 gap-14">
        {/* Brand */}
        <div className="lg:col-span-4">
          <MeramLogo light />
          <p className="mt-7 text-[#F0EAE0]/55 leading-relaxed max-w-sm text-sm">
            2009'dan bu yana İstanbul merkezli, üç şehirde aktif çalışan bir
            mimarlık ve iç mimarlık stüdyosu. Sade, fonksiyonel ve zamansız
            tasarımlar üretiyoruz.
          </p>

          {/* Newsletter */}
          <div className="mt-9">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C] mb-3">
              Bültenimize katılın
            </div>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="flex-1 bg-[#1C1B19] border border-[#F0EAE0]/15 px-4 py-3 text-sm text-[#F0EAE0] placeholder:text-[#F0EAE0]/30 focus:outline-none focus:border-[#D4B58C]"
              />
              <button
                type="submit"
                className="bg-[#D4B58C] text-[#1C1B19] px-5 text-sm uppercase tracking-[0.2em] hover:bg-[#F0EAE0] transition-colors"
              >
                →
              </button>
            </form>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title} className="lg:col-span-2">
            <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
              {c.title}
            </div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-[#F0EAE0] transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="lg:col-span-2">
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#D4B58C]">
            İletişim
          </div>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>studio@meram.co</li>
            <li>+90 212 000 00 00</li>
            <li>Şişli / İstanbul</li>
            <li>Çankaya / Ankara</li>
            <li>Karşıyaka / İzmir</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#F0EAE0]/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F0EAE0]/50">
          <div>
            © {new Date().getFullYear()} MERAM Mimarlık. Tüm hakları saklıdır.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#F0EAE0]">Gizlilik</a>
            <a href="#" className="hover:text-[#F0EAE0]">KVKK</a>
            <a href="#" className="hover:text-[#F0EAE0]">Çerez Politikası</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────────────────────
   Page
   ───────────────────────────────────────────────────────────── */

export default function DemoProfesyonel() {
  return (
    <>
      <PreviewBar />
      <div className="font-sans">
        <MeramHero />
        <MeramAbout />
        <MeramServices />
        <MeramProjects />
        <MeramProcess />
        <MeramTeam />
        <MeramPress />
        <MeramContact />
        <MeramFooter />
      </div>
    </>
  );
}
