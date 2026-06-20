import { useState, useEffect } from "react";

export const WHATSAPP_URL =
  "https://wa.me/905550000000?text=Merhaba%2C%20web%20sitesi%20i%C3%A7in%20fiyat%20bilgisi%20almak%20istiyorum.";

export const WHATSAPP_URL_BASLANGIC =
  "https://wa.me/905550000000?text=Merhaba%2C%20Ba%C5%9Flang%C4%B1%C3%A7%20Paketi%20(9.900%E2%82%BA)%20i%C3%A7in%20sipari%C5%9F%20vermek%20istiyorum.";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.821 11.821 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="#/"
      onClick={onClick}
      className="flex items-center gap-2.5 group"
    >
      {/* Stylised mini icon — terracotta orbit */}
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
  );
}

type NavLink = { href: string; label: string };

export function Nav({
  links,
  variant = "home",
}: {
  links?: NavLink[];
  variant?: "home" | "detail";
}) {
  const [open, setOpen] = useState(false);
  const navLinks: NavLink[] =
    links ??
    (variant === "detail"
      ? [
          { href: "#/", label: "Anasayfa" },
          { href: "#/#paketler", label: "Tüm Paketler" },
          { href: "#/#nasil", label: "Nasıl Çalışıyoruz" },
          { href: "#/#iletisim", label: "İletişim" },
        ]
      : [
          { href: "#neden", label: "Neden Biz?" },
          { href: "#paketler", label: "Paketler" },
          { href: "#nasil", label: "Nasıl Çalışıyoruz" },
          { href: "#iletisim", label: "İletişim" },
        ]);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-cream/80 border-b border-cream-200/70">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-ink-soft">
          {navLinks.map((l) => (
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
          {navLinks.map((l) => (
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
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <a href="#/" className="flex items-center gap-2.5">
            <span
              aria-hidden
              className="relative inline-flex h-6 w-6 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full border border-terracotta/60" />
              <span className="absolute h-2.5 w-2.5 rounded-full bg-terracotta shadow-[0_0_12px_rgba(199,106,69,0.55)]" />
            </span>
            <span className="font-sans font-semibold text-[1.35rem] tracking-[0.18em] text-cream leading-none">
              OZLY
            </span>
          </a>
          <p className="mt-5 max-w-sm text-cream/70 leading-relaxed">
            İşletmelerin dijital vitrinini anahtar teslim kuran butik bir
            atölye. Tasarımı önce gösterir, içinize sindiğinde yayına alırız.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-2.5 text-sm font-medium hover:bg-cream hover:text-ink transition-colors"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp ile yazın
          </a>
        </div>

        <div>
          <div className="text-cream font-serif text-lg">Menü</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href="#/" className="hover:text-terracotta-light">Anasayfa</a></li>
            <li><a href="#/#paketler" className="hover:text-terracotta-light">Paketler</a></li>
            <li><a href="#/paket/baslangic" className="hover:text-terracotta-light">Başlangıç Paketi</a></li>
            <li><a href="#/#nasil" className="hover:text-terracotta-light">Nasıl Çalışıyoruz</a></li>
          </ul>
        </div>

        <div>
          <div className="text-cream font-serif text-lg">İletişim</div>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>merhaba@ozly.com</li>
            <li>+90 555 000 00 00</li>
            <li>Kadıköy / İstanbul</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/50">
          <div>© {new Date().getFullYear()} OZLY. Tüm hakları saklıdır.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-cream">Gizlilik</a>
            <a href="#" className="hover:text-cream">KVKK</a>
            <span>Yapımı 🤎 ile.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-5 py-3.5 shadow-[0_15px_40px_-10px_rgba(37,211,102,0.7)] hover:scale-105 hover:bg-ink transition-all"
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline font-medium text-sm">WhatsApp</span>
    </a>
  );
}

/* Hash-based router hook */
export function useHashRoute() {
  const [route, setRoute] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.hash || "#/" : "#/"
  );
  useEffect(() => {
    const onChange = () => {
      setRoute(window.location.hash || "#/");
      // If hash contains an anchor like #/#paketler, scroll
      const m = window.location.hash.match(/^#\/#(.+)$/);
      if (m) {
        setTimeout(() => {
          const el = document.getElementById(m[1]);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      }
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}
