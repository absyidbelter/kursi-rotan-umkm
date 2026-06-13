import { useState, useEffect } from "react";
import logoSrc from "../imports/f577b32c-e14d-4d0b-864c-a0adc068e973-Photoroom.png";
import imgDome from "../imports/WhatsApp_Image_2026-06-12_at_11.18.26.jpeg";
import imgDaybed from "../imports/WhatsApp_Image_2026-06-12_at_11.18.21.jpeg";
import imgOutdoorSet from "../imports/WhatsApp_Image_2026-06-12_at_11.18.18__1_.jpeg";
import imgWeaveClose from "../imports/WhatsApp_Image_2026-06-12_at_11.18.18.jpeg";
import imgWhitePod from "../imports/WhatsApp_Image_2026-06-12_at_11.18.16.jpeg";
import imgGreySet from "../imports/WhatsApp_Image_2026-06-12_at_11.18.14.jpeg";
import imgHangingChair from "../imports/WhatsApp_Image_2026-06-12_at_11.18.10.jpeg";
import imgRestaurant from "../imports/WhatsApp_Image_2026-06-12_at_11.18.06.jpeg";
import imgBarStool from "../imports/WhatsApp_Image_2026-06-12_at_11.17.58.jpeg";

/* MARKER-MAKE-KIT-INVOKED */

const WA_NUMBER = "6285282885888";
const WA_LINK = `https://wa.me/${WA_NUMBER}`;

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Produk", href: "#produk" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "Kontak", href: "#kontak" },
];

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Kokoh & Awet",
    desc: "Menggunakan bahan rotan pilihan berkualitas tinggi yang tahan lama dan kuat.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 12l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Finishing Rapi",
    desc: "Pengerjaan detail dan presisi oleh pengrajin berpengalaman dengan hasil sempurna.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Desain Elegan",
    desc: "Cocok untuk rumah, hotel, villa, restoran, dan cafe dengan estetika alami.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-7 h-7">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Custom Sesuai Kebutuhan",
    desc: "Melayani desain dan ukuran sesuai permintaan untuk kebutuhan spesifik Anda.",
  },
];

const PRODUCTS = [
  {
    title: "Kursi Gantung Sintetis",
    category: "Hanging Chair",
    img: imgHangingChair,
  },
  {
    title: "Daybed Rotan Sintetis",
    category: "Lounge / Daybed",
    img: imgDaybed,
  },
  {
    title: "Kursi Cafe Sintetis",
    category: "Cafe Chair",
    img: imgRestaurant,
  },
  {
    title: "Set Sofa Outdoor",
    category: "Outdoor Sofa Set",
    img: imgOutdoorSet,
  },
  {
    title: "Sofa Pod Sintetis",
    category: "Pod Sofa",
    img: imgWhitePod,
  },
  {
    title: "Set Sofa Teras",
    category: "Patio Set",
    img: imgGreySet,
  },
];

const TESTIMONIALS = [
  {
    name: "Bulgari Hotel Bali",
    role: "Hotel Mewah",
    text: "Furnitur rotan sintetis Nasikh yang kami pesan memiliki kualitas premium, kuat, nyaman, dan sangat cocok dengan konsep hotel mewah kami. Pelayanan sangat memuaskan.",
    avatar: "BH",
  },
  {
    name: "RM Mang Kabayan",
    role: "Restoran",
    text: "Desain furnitur rotan sintetis Nasikh sangat elegan dan kokoh. Menambah kenyamanan pengunjung serta mempercantik area restoran kami.",
    avatar: "MK",
  },
  {
    name: "Villa Puncak Bogor",
    role: "Villa Premium",
    text: "Produk berkualitas tinggi dengan hasil finishing yang rapi. Pengiriman tepat waktu dan sesuai harapan kami.",
    avatar: "VP",
  },
  {
    name: "Restoran Puncak Bogor",
    role: "Restoran",
    text: "Furnitur rotan sintetis Nasikh sangat nyaman digunakan, awet, dan memberikan kesan alami yang disukai pelanggan kami.",
    avatar: "RP",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="#F59E0B" className="w-4 h-4">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function WAIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.554 4.117 1.528 5.845L0 24l6.335-1.507A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.005-1.37l-.357-.212-3.757.894.926-3.656-.234-.376A9.781 9.781 0 012.182 12C2.182 6.573 6.573 2.182 12 2.182S21.818 6.573 21.818 12 17.427 21.818 12 21.818z" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ fontFamily: "'Poppins', sans-serif", backgroundColor: "#FAFAF8", color: "#222222" }}>

      {/* ── HEADER ── */}
      <header
        style={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.97)" : "transparent",
          boxShadow: scrolled ? "0 2px 20px rgba(166,106,44,0.10)" : "none",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          transition: "all 0.35s ease",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10" style={{ height: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button onClick={() => scrollTo("#beranda")} style={{ display: "flex", alignItems: "center", gap: 12, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
            <img src={logoSrc} alt="Logo Rotan Sintetis Nasikh" style={{ height: 56, width: "auto", objectFit: "contain" }} />
            <div className="hidden sm:block" style={{ lineHeight: 1.3 }}>
              <div style={{ color: "#A66A2C", fontSize: "1.05rem", fontWeight: 700, letterSpacing: "-0.01em" }}>Rotan Sintetis Nasikh</div>
              <div style={{ color: "#7A6045", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em" }}>SINTETIS KARANGANYAR</div>
            </div>
          </button>

          <nav className="hidden lg:flex" style={{ gap: 36, alignItems: "center" }}>
            {NAV_LINKS.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                style={{ color: "#5A4030", fontSize: "0.88rem", fontWeight: 500, background: "none", border: "none", cursor: "pointer", padding: "4px 0", letterSpacing: "0.01em", position: "relative" }}
                className="group"
              >
                {link.label}
                <span style={{ position: "absolute", bottom: -2, left: 0, height: 2, backgroundColor: "#A66A2C", borderRadius: 9999, width: 0, transition: "width 0.3s" }} className="group-hover:w-full" />
              </button>
            ))}
          </nav>

          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex"
            style={{ alignItems: "center", gap: 8, backgroundColor: "#A66A2C", color: "#fff", fontWeight: 600, fontSize: "0.85rem", padding: "10px 22px", borderRadius: 9999, boxShadow: "0 4px 14px rgba(166,106,44,0.35)", textDecoration: "none", transition: "all 0.2s" }}
          >
            <WAIcon className="w-4 h-4" />
            Pesan Sekarang
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
            aria-label="Toggle menu"
          >
            {[0, 1, 2].map((bar) => (
              <div
                key={bar}
                style={{
                  width: 24,
                  height: 2,
                  backgroundColor: "#A66A2C",
                  marginBottom: bar < 2 ? 5 : 0,
                  transition: "all 0.2s",
                  transform: menuOpen && bar === 0 ? "rotate(45deg) translate(5px, 5px)" : menuOpen && bar === 2 ? "rotate(-45deg) translate(5px, -5px)" : "none",
                  opacity: menuOpen && bar === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>

        {menuOpen && (
          <div style={{ backgroundColor: "rgba(255,255,255,0.98)", borderTop: "1px solid rgba(166,106,44,0.15)", padding: "12px 24px 24px" }} className="lg:hidden flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button key={link.label} onClick={() => scrollTo(link.href)} style={{ color: "#5A4030", fontWeight: 500, textAlign: "left", background: "none", border: "none", cursor: "pointer", padding: "8px 0", fontSize: "0.95rem" }}>
                {link.label}
              </button>
            ))}
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#A66A2C", color: "#fff", fontWeight: 600, textAlign: "center", padding: "12px 0", borderRadius: 9999, textDecoration: "none", fontSize: "0.95rem" }}>
              Pesan Sekarang
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section id="beranda" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 80, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <img
            src={imgDome}
            alt="Produk rotan sintetis premium Nasikh"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(20,10,3,0.85) 0%, rgba(20,10,3,0.55) 60%, rgba(20,10,3,0.15) 100%)" }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full" style={{ position: "relative", zIndex: 10, paddingTop: 80, paddingBottom: 80 }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "rgba(166,106,44,0.22)", border: "1px solid rgba(166,106,44,0.5)", color: "#F5E9D3", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", padding: "6px 16px", borderRadius: 9999, marginBottom: 28 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#F5C842", display: "inline-block" }} />
              ROTAN SINTETIS PREMIUM — KARANGANYAR
            </div>

            <h1 style={{ color: "#fff", fontSize: "clamp(2.4rem, 5.5vw, 4rem)", fontWeight: 800, lineHeight: 1.12, letterSpacing: "-0.025em", marginBottom: 20 }}>
              Rotan Sintetis Nasikh,{" "}
              <span style={{ color: "#F5C842" }}>Kokoh, Rapi</span>{" "}
              & Berkualitas Tinggi
            </h1>

            <p style={{ color: "rgba(245,233,211,0.85)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: 36, maxWidth: 540 }}>
              Kami memproduksi furnitur rotan sintetis premium dengan kualitas terbaik, desain elegan, serta finishing yang rapi untuk rumah, hotel, villa, restoran, dan cafe.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <button
                onClick={() => scrollTo("#produk")}
                style={{ backgroundColor: "#A66A2C", color: "#fff", fontWeight: 600, fontSize: "0.95rem", padding: "14px 32px", borderRadius: 9999, border: "none", cursor: "pointer", boxShadow: "0 6px 20px rgba(166,106,44,0.45)", transition: "all 0.2s" }}
              >
                Lihat Produk
              </button>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: 8, backgroundColor: "rgba(255,255,255,0.10)", border: "1.5px solid rgba(255,255,255,0.45)", color: "#fff", fontWeight: 600, fontSize: "0.95rem", padding: "14px 28px", borderRadius: 9999, textDecoration: "none", backdropFilter: "blur(8px)", transition: "all 0.2s" }}
              >
                <WAIcon className="w-5 h-5" />
                Hubungi WhatsApp
              </a>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 36, marginTop: 56 }}>
              {[{ val: "500+", label: "Produk Terjual" }, { val: "10+", label: "Tahun Pengalaman" }, { val: "100%", label: "Handmade" }].map((s) => (
                <div key={s.label}>
                  <div style={{ color: "#F5C842", fontSize: "1.9rem", fontWeight: 800, lineHeight: 1 }}>{s.val}</div>
                  <div style={{ color: "rgba(245,233,211,0.65)", fontSize: "0.82rem", fontWeight: 500, marginTop: 5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, transparent, rgba(245,233,211,0.45))" }} />
          <div style={{ color: "rgba(245,233,211,0.45)", fontSize: "0.65rem", letterSpacing: "0.18em", fontWeight: 600 }}>SCROLL</div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ backgroundColor: "#FAFAF8", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#A66A2C", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", marginBottom: 10 }}>KEUNGGULAN KAMI</div>
            <h2 style={{ color: "#222222", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, margin: 0 }}>
              Kenapa Memilih Kami?
            </h2>
            <p style={{ color: "#7A6045", fontSize: "1rem", lineHeight: 1.8, maxWidth: 460, margin: "12px auto 0" }}>
              Setiap produk rotan sintetis kami dirancang dan dibuat dengan standar kualitas tertinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                style={{ backgroundColor: "#fff", border: "1px solid rgba(166,106,44,0.11)", borderRadius: "1.25rem", boxShadow: "0 4px 24px rgba(166,106,44,0.05)", padding: "2rem 1.75rem", transition: "all 0.3s ease" }}
                className="group hover:-translate-y-1 hover:shadow-xl"
              >
                <div style={{ width: 56, height: 56, backgroundColor: "#F5E9D3", borderRadius: "1rem", color: "#A66A2C", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20, transition: "background-color 0.2s" }} className="group-hover:bg-amber-100">
                  {f.icon}
                </div>
                <h3 style={{ color: "#222222", fontSize: "1rem", fontWeight: 700, lineHeight: 1.3, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: "#7A6045", fontSize: "0.875rem", lineHeight: 1.75, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section id="produk" style={{ backgroundColor: "#F5E9D3", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#A66A2C", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", marginBottom: 10 }}>KOLEKSI PRODUK</div>
            <h2 style={{ color: "#222222", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, margin: 0 }}>
              Galeri Produk Premium
            </h2>
            <p style={{ color: "#7A6045", fontSize: "1rem", lineHeight: 1.8, maxWidth: 480, margin: "12px auto 0" }}>
              Temukan koleksi furnitur rotan sintetis Nasikh yang elegan dan berkualitas tinggi untuk berbagai kebutuhan Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((p, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredProduct(i)}
                onMouseLeave={() => setHoveredProduct(null)}
                style={{ borderRadius: "1.5rem", overflow: "hidden", boxShadow: hoveredProduct === i ? "0 20px 50px rgba(166,106,44,0.28)" : "0 4px 20px rgba(166,106,44,0.09)", transform: hoveredProduct === i ? "translateY(-6px)" : "translateY(0)", transition: "all 0.35s ease", backgroundColor: "#fff", cursor: "pointer" }}
              >
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3", backgroundColor: "#F5E9D3" }}>
                  <img
                    src={p.img}
                    alt={p.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", transform: hoveredProduct === i ? "scale(1.07)" : "scale(1)", transition: "transform 0.5s ease" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(20,10,3,0.55) 0%, transparent 55%)", opacity: hoveredProduct === i ? 1 : 0, transition: "opacity 0.3s" }} />
                  <div style={{ position: "absolute", bottom: 14, left: 14, right: 14, opacity: hoveredProduct === i ? 1 : 0, transform: hoveredProduct === i ? "translateY(0)" : "translateY(10px)", transition: "all 0.3s" }}>
                    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "block", backgroundColor: "#A66A2C", color: "#fff", textAlign: "center", fontWeight: 600, fontSize: "0.85rem", padding: "9px 0", borderRadius: "0.75rem", textDecoration: "none" }}>
                      Tanya Harga
                    </a>
                  </div>
                </div>
                <div style={{ padding: "1.2rem 1.5rem" }}>
                  <div style={{ color: "#A66A2C", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", marginBottom: 4 }}>{p.category}</div>
                  <div style={{ color: "#222222", fontSize: "1.05rem", fontWeight: 700 }}>{p.title}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "#A66A2C", color: "#fff", fontWeight: 600, fontSize: "0.95rem", padding: "13px 36px", borderRadius: 9999, boxShadow: "0 6px 24px rgba(166,106,44,0.38)", textDecoration: "none", transition: "all 0.2s" }}
            >
              Lihat Semua Produk
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="tentang" style={{ backgroundColor: "#FAFAF8", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-4">
              <div style={{ borderRadius: "1.25rem", overflow: "hidden", backgroundColor: "#F5E9D3" }}>
                <img src={imgWeaveClose} alt="Detail anyaman rotan sintetis Nasikh" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, paddingTop: 32 }}>
                <div style={{ borderRadius: "1.25rem", overflow: "hidden", backgroundColor: "#F5E9D3", aspectRatio: "1" }}>
                  <img src={imgBarStool} alt="Kursi bar rotan sintetis Nasikh" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                </div>
                <div style={{ borderRadius: "1.25rem", backgroundColor: "#A66A2C", padding: "1.5rem" }}>
                  <div style={{ color: "#F5C842", fontSize: "2.2rem", fontWeight: 800, lineHeight: 1 }}>10+</div>
                  <div style={{ color: "#F5E9D3", fontSize: "0.875rem", fontWeight: 500, lineHeight: 1.55, marginTop: 6 }}>Tahun pengalaman mengrajin rotan berkualitas</div>
                </div>
              </div>
            </div>

            <div>
              <div style={{ color: "#A66A2C", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", marginBottom: 14 }}>TENTANG KAMI</div>
              <h2 style={{ color: "#222222", fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 20 }}>
                Rotan Sintetis Nasikh, Produsen Furnitur Premium dari Karanganyar
              </h2>
              <p style={{ color: "#7A6045", fontSize: "1rem", lineHeight: 1.85, marginBottom: 14 }}>
                Kami adalah produsen furnitur rotan sintetis yang berfokus pada kualitas, kekuatan, dan estetika. Setiap produk dibuat dengan ketelitian tinggi sehingga menghasilkan furnitur yang nyaman, awet, dan bernilai seni tinggi.
              </p>
              <p style={{ color: "#7A6045", fontSize: "1rem", lineHeight: 1.85, marginBottom: 36 }}>
                Berlokasi di Karanganyar, Jawa Tengah, kami telah melayani berbagai pelanggan mulai dari pemilik rumah, pengelola hotel berbintang, villa eksklusif, hingga restoran dan cafe di seluruh Indonesia.
              </p>

              <div className="grid grid-cols-2 gap-3" style={{ marginBottom: 36 }}>
                {["Bahan Rotan Pilihan", "Pengrajin Berpengalaman", "Custom Desain", "Garansi Kualitas"].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: "#F5E9D3", color: "#A66A2C", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.72rem", fontWeight: 700, flexShrink: 0 }}>✓</div>
                    <span style={{ color: "#5A4030", fontSize: "0.875rem", fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>

              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "#A66A2C", color: "#fff", fontWeight: 600, fontSize: "0.95rem", padding: "13px 32px", borderRadius: 9999, textDecoration: "none", transition: "all 0.2s", boxShadow: "0 4px 16px rgba(166,106,44,0.32)" }}
              >
                Hubungi Kami
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimoni" style={{ backgroundColor: "#F5E9D3", padding: "96px 0" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: "#A66A2C", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.16em", marginBottom: 10 }}>TESTIMONI</div>
            <h2 style={{ color: "#222222", fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.2, margin: 0 }}>
              Dipercaya Pelanggan Premium
            </h2>
            <p style={{ color: "#7A6045", fontSize: "1rem", lineHeight: 1.8, maxWidth: 480, margin: "12px auto 0" }}>
              Apa kata mereka yang telah mempercayakan kebutuhan furnitur rotan mereka kepada kami.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                style={{ backgroundColor: "#fff", borderRadius: "1.5rem", padding: "1.75rem", boxShadow: "0 4px 24px rgba(166,106,44,0.08)", border: "1px solid rgba(166,106,44,0.10)", display: "flex", flexDirection: "column", gap: 14, transition: "box-shadow 0.3s" }}
                className="hover:shadow-xl"
              >
                <StarRating />
                <p style={{ color: "#5A4030", fontSize: "0.875rem", lineHeight: 1.8, flex: 1, margin: 0 }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 14, borderTop: "1px solid rgba(166,106,44,0.12)" }}>
                  <div style={{ width: 42, height: 42, borderRadius: "50%", backgroundColor: "#A66A2C", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.72rem", fontWeight: 700, flexShrink: 0 }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div style={{ color: "#222222", fontSize: "0.875rem", fontWeight: 700 }}>{t.name}</div>
                    <div style={{ color: "#A66A2C", fontSize: "0.75rem", fontWeight: 500 }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="kontak" style={{ background: "linear-gradient(135deg, #6B3A14 0%, #A66A2C 50%, #7A4A1A 100%)", padding: "96px 0", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, right: -100, width: 350, height: 350, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -70, width: 250, height: 250, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.07)" }} />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 600, height: 600, borderRadius: "50%", border: "1px solid rgba(255,255,255,0.04)" }} />

        <div className="max-w-3xl mx-auto px-6 lg:px-10" style={{ textAlign: "center", position: "relative", zIndex: 10 }}>
          <div style={{ display: "inline-block", backgroundColor: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.22)", color: "#F5E9D3", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", padding: "6px 18px", borderRadius: 9999, marginBottom: 24 }}>
            HUBUNGI KAMI SEKARANG
          </div>
          <h2 style={{ color: "#fff", fontSize: "clamp(2rem, 4.5vw, 3rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.025em", marginBottom: 16 }}>
            Siap Memesan Rotan Sintetis Nasikh Berkualitas?
          </h2>
          <p style={{ color: "rgba(245,233,211,0.82)", fontSize: "1.05rem", lineHeight: 1.8, marginBottom: 40 }}>
            Hubungi kami sekarang dan dapatkan penawaran terbaik untuk kebutuhan rumah, hotel, villa, restoran, maupun cafe Anda.
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 14, backgroundColor: "#fff", color: "#A66A2C", fontWeight: 700, fontSize: "1.05rem", padding: "15px 40px", borderRadius: 9999, boxShadow: "0 10px 36px rgba(0,0,0,0.22)", textDecoration: "none", transition: "all 0.2s" }}
            className="hover:scale-[1.03] hover:shadow-2xl"
          >
            <WAIcon className="w-6 h-6" />
            Chat WhatsApp Sekarang
          </a>
          <div style={{ color: "rgba(245,233,211,0.5)", fontSize: "0.85rem", marginTop: 18, fontWeight: 500 }}>
            +62 852-8288-5888
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ backgroundColor: "#130A04", padding: "56px 0 28px" }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10" style={{ marginBottom: 48 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <img src={logoSrc} alt="Logo Rotan Sintetis Nasikh" style={{ height: 52, width: "auto", objectFit: "contain" }} />
                <div>
                  <div style={{ color: "#F5C842", fontSize: "1rem", fontWeight: 700 }}>Rotan Sintetis Nasikh</div>
                  <div style={{ color: "rgba(245,233,211,0.4)", fontSize: "0.7rem", letterSpacing: "0.1em", fontWeight: 500 }}>KARANGANYAR</div>
                </div>
              </div>
              <p style={{ color: "rgba(245,233,211,0.55)", fontSize: "0.875rem", lineHeight: 1.8, margin: 0 }}>
                Produsen furnitur rotan sintetis premium dengan kualitas terbaik dan finishing rapi sejak lebih dari 10 tahun.
              </p>
            </div>

            <div>
              <div style={{ color: "#F5E9D3", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 20 }}>NAVIGASI</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {NAV_LINKS.map((link) => (
                  <button key={link.label} onClick={() => scrollTo(link.href)} style={{ color: "rgba(245,233,211,0.55)", fontSize: "0.875rem", background: "none", border: "none", cursor: "pointer", textAlign: "left", padding: 0, transition: "color 0.2s" }} className="hover:text-amber-300">
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ color: "#F5E9D3", fontSize: "0.8rem", fontWeight: 700, letterSpacing: "0.1em", marginBottom: 20 }}>KONTAK</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "flex-start", gap: 12, textDecoration: "none" }}>
                  <span style={{ fontSize: "1.1rem", marginTop: 1 }}>📞</span>
                  <div>
                    <div style={{ color: "rgba(245,233,211,0.4)", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em" }}>WHATSAPP</div>
                    <div style={{ color: "#F5C842", fontSize: "0.9rem", fontWeight: 600 }}>+62 852-8288-5888</div>
                  </div>
                </a>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <span style={{ fontSize: "1.1rem", marginTop: 1 }}>📍</span>
                  <div>
                    <div style={{ color: "rgba(245,233,211,0.4)", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", marginBottom: 4 }}>ALAMAT</div>
                    <div style={{ color: "rgba(245,233,211,0.65)", fontSize: "0.84rem", lineHeight: 1.7 }}>
                      9394+R74, RT.01/RW.03, Tilos, Pablengan,<br />
                      Matesih, Karanganyar, Jawa Tengah 57791<br />
                      <span style={{ color: "rgba(245,233,211,0.38)", fontSize: "0.77rem" }}>(Ndalem Weryo Dikromo)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(245,233,211,0.07)", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <p style={{ color: "rgba(245,233,211,0.3)", fontSize: "0.8rem", margin: 0 }}>
              © 2026 Rotan Sintetis Nasikh. All Rights Reserved.
            </p>
            <p style={{ color: "rgba(245,233,211,0.2)", fontSize: "0.76rem", margin: 0 }}>
              Made with ❤ in Karanganyar, Jawa Tengah
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat WhatsApp"
        style={{ position: "fixed", bottom: 28, right: 28, zIndex: 999, width: 56, height: 56, borderRadius: "50%", backgroundColor: "#25D366", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 24px rgba(37,211,102,0.5)", transition: "all 0.2s", textDecoration: "none" }}
        className="hover:scale-110"
      >
        <WAIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
