"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const heroImages = [
  { src: "/images/panjer.webp", alt: "Area latihan Hawa Gym Panjer" },
  { src: "/images/marlboro-detail.webp", alt: "Peralatan kardio Hawa Gym Marlboro" },
  { src: "/images/lombok.webp", alt: "Area fitness Hawa Gym Lombok" },
];

const classes = [
  { name: "Fitness", image: "fitness", description: "Latihan dengan alat yang didesain khusus wanita, didampingi coach trainer berpengalaman." },
  { name: "Aerobic", image: "aerobic", description: "Kelas senam energik untuk bergerak bersama member dan instruktur Hawa Gym." },
  { name: "Zumba", image: "zumba", description: "Gerakan dansa yang seru untuk membuat latihan terasa lebih menyenangkan." },
  { name: "Pilates", image: "pilates", description: "Latihan low-impact dengan fokus pada gerakan terkontrol, keselarasan tubuh, dan core." },
  { name: "Body Language", image: "body-language", description: "Kelas senam dengan rangkaian gerak ekspresif bersama instruktur Hawa Gym." },
  { name: "Salsation", image: "salsation", description: "Kelas dansa penuh energi untuk melatih kebugaran dengan suasana yang seru." },
  { name: "Kegel", image: "kegel", description: "Kelas khusus wanita dengan gerakan yang berfokus pada otot dasar panggul." },
];

const plans = [
  {
    name: "Basic",
    duration: "3 bulan",
    days: 90,
    price: 8835,
    access: "Khusus cabang Denpasar",
    features: ["Free fitness 90 hari", "Free aerobik 90 hari", "Bebas latihan setiap hari", "Bebas durasi latihan"],
  },
  {
    name: "Regular",
    duration: "6 bulan",
    days: 180,
    price: 7195,
    access: "Cabang Bali & Lombok",
    features: ["Free fitness 180 hari", "Free aerobik 180 hari", "Bebas latihan setiap hari", "Bebas durasi latihan"],
  },
  {
    name: "Premium",
    duration: "1 tahun",
    days: 365,
    price: 6288,
    access: "Cabang Bali & Lombok",
    features: ["Free fitness 365 hari", "Free aerobik 365 hari", "Fasilitas alat premium", "Bebas latihan setiap hari"],
  },
];

const branches = [
  { name: "Panjer", city: "Denpasar, Bali", image: "panjer" },
  { name: "Nangka", city: "Tonja, Denpasar", image: "nangka" },
  { name: "Gatsu", city: "Dalung, Denpasar", image: "gatsu" },
  { name: "Marlboro", city: "Teuku Umar Barat, Denpasar", image: "marlboro" },
  { name: "Lombok", city: "Mataram, NTB", image: "lombok" },
];

const gallery = [
  { image: "panjer", alt: "Peralatan latihan Hawa Gym Panjer" },
  { image: "marlboro-detail", alt: "Peralatan kardio Hawa Gym Marlboro" },
  { image: "lombok", alt: "Ruang fitness Hawa Gym Lombok" },
  { image: "gatsu", alt: "Interior Hawa Gym Gatsu" },
  { image: "nangka", alt: "Resepsionis Hawa Gym Nangka" },
  { image: "marlboro", alt: "Resepsionis Hawa Gym Marlboro" },
];

function MenuIcon({ open }) {
  return <span className={`menu-icon ${open ? "is-open" : ""}`} aria-hidden="true"><i /><i /></span>;
}

export default function HawaGym() {
  const root = useRef(null);
  const bookingDialog = useRef(null);
  const galleryDialog = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeClass, setActiveClass] = useState(0);
  const [activePlan, setActivePlan] = useState(1);
  const [activeBranch, setActiveBranch] = useState(0);
  const [bookingFor, setBookingFor] = useState("Kelas Fitness");
  const [lightbox, setLightbox] = useState(null);

  const openBooking = (subject) => {
    setBookingFor(subject);
    setMenuOpen(false);
    bookingDialog.current?.showModal();
  };

  const openLightbox = (item) => {
    setLightbox(item);
    galleryDialog.current?.showModal();
  };

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useGSAP(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slides = gsap.utils.toArray(".hero-slide");
    gsap.set(slides, { opacity: 0 });
    gsap.set(slides[0], { opacity: 1 });

    if (!reduce) {
      gsap.fromTo(".hero-zoom", { scale: 1 }, { scale: 1.025, duration: 10, ease: "sine.inOut", repeat: -1, yoyo: true, force3D: true });
      gsap.from(".hero-title-line > span", { yPercent: 110, duration: 0.9, stagger: 0.11, ease: "power4.out" });
      gsap.from(".hero-copy, .hero-actions, .hero-fact", { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, delay: 0.4, ease: "power3.out" });

      let current = 0;
      const timer = window.setInterval(() => {
        const next = (current + 1) % slides.length;
        gsap.to(slides[current], { opacity: 0, duration: 1.2, ease: "sine.inOut" });
        gsap.to(slides[next], { opacity: 1, duration: 1.2, ease: "sine.inOut" });
        current = next;
      }, 6000);

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { opacity: 0, y: 24 }, {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });

      ScrollTrigger.create({
        trigger: ".contact-section",
        start: "top 15%",
        end: "bottom top",
        onEnter: () => root.current?.classList.add("at-footer"),
        onLeaveBack: () => root.current?.classList.remove("at-footer"),
      });

      return () => window.clearInterval(timer);
    }

    gsap.set("[data-reveal], .hero-copy, .hero-actions, .hero-fact", { opacity: 1, y: 0 });
  }, { scope: root });

  const submitBooking = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Halo Admin Hawa Gym, saya ${data.get("name")}. Saya ingin booking ${bookingFor}. Nomor saya: ${data.get("phone")}.`;
    window.open(`https://wa.me/6282144609030?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const plan = plans[activePlan];
  const branch = branches[activeBranch];

  return (
    <div ref={root} className="site-shell">
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Hawa Gym, kembali ke atas" onClick={() => setMenuOpen(false)}>
          <img src="/images/logo.png" alt="Hawa Gym" />
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navigasi utama">
          <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
          <a href="#kelas" onClick={() => setMenuOpen(false)}>Kelas</a>
          <a href="#paket" onClick={() => setMenuOpen(false)}>Paket</a>
          <a href="#cabang" onClick={() => setMenuOpen(false)}>Cabang</a>
          <button className="button button-pink nav-book" onClick={() => openBooking("kelas atau membership")}>Booking</button>
        </nav>
        <button className="menu-button" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <MenuIcon open={menuOpen} />
        </button>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-zoom">
            {heroImages.map((image, index) => (
              <div className="hero-slide" key={image.src}>
                <img src={image.src} alt={index === 0 ? image.alt : ""} fetchPriority={index === 0 ? "high" : "auto"} />
              </div>
            ))}
          </div>
          <div className="hero-scrim" />
          <div className="hero-content">
            <h1 id="hero-title">
              <span className="hero-title-line"><span>Ruang aman.</span></span>
              <span className="hero-title-line"><span>Badan kuat.</span></span>
            </h1>
            <p className="hero-copy">Sanggar senam dan fitness khusus wanita. Latihan lebih nyaman dengan peralatan premium dan coach trainer berpengalaman.</p>
            <div className="hero-actions">
              <button className="button button-pink" onClick={() => openBooking("kelas atau membership")}>Mulai latihan</button>
              <a className="button button-outline" href="#kelas">Lihat kelas</a>
            </div>
          </div>
          <div className="hero-fact"><strong>Khusus wanita sejak 2001</strong></div>
        </section>

        <section className="about-section chapter" id="tentang" aria-labelledby="about-title">
          <div className="about-copy" data-reveal>
            <h2 id="about-title">Bukan sekadar gym. Ini ruang untukmu.</h2>
            <p>Hawa Gym adalah sanggar senam dan fitness khusus wanita yang pertama hadir di Indonesia. Sejak 2001, kami terus belajar dan memperbaiki layanan.</p>
            <p>Alat fitness yang didesain khusus wanita, alat kardio berkualitas premium, dan ruangan stylish membuat latihan terasa maksimal.</p>
            <a href="#paket" className="text-link">Temukan paketmu <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-collage" data-reveal>
            <img className="about-image about-image-main" src="/images/marlboro-detail.webp" alt="Peralatan kardio premium Hawa Gym" loading="lazy" />
            <img className="about-image about-image-small" src="/images/panjer.webp" alt="Area latihan khusus wanita" loading="lazy" />
            <div className="about-note"><strong>Bebas latihan.</strong><span>Setiap hari, tanpa batas durasi.</span></div>
          </div>
        </section>

        <section className="classes-section chapter" id="kelas" aria-labelledby="classes-title">
          <div className="section-heading" data-reveal>
            <h2 id="classes-title">Pilih gerakmu hari ini</h2>
            <p>Dari latihan beban sampai dansa, selalu ada cara baru untuk bergerak bersama.</p>
          </div>
          <div className="class-explorer" data-reveal>
            <div className="class-list" role="tablist" aria-label="Pilihan kelas">
              {classes.map((item, index) => (
                <button key={item.name} role="tab" aria-selected={activeClass === index} aria-controls="class-panel" className={activeClass === index ? "class-tab active" : "class-tab"} onClick={() => setActiveClass(index)}>
                  <img src={`/images/${item.image}.webp`} alt="" loading="lazy" />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>
            <div className="class-panel" id="class-panel" role="tabpanel" key={classes[activeClass].name}>
              <img className="class-panel-bg" src="/images/panjer.webp" alt="" loading="lazy" />
              <div className="class-panel-content">
                <img className="class-art" src={`/images/${classes[activeClass].image}.webp`} alt={`Ilustrasi kelas ${classes[activeClass].name}`} />
                <div>
                  <h3>{classes[activeClass].name}</h3>
                  <p>{classes[activeClass].description}</p>
                  <button className="button button-blue" onClick={() => openBooking(`kelas ${classes[activeClass].name}`)}>Booking kelas</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing-section chapter" id="paket" aria-labelledby="pricing-title">
          <div className="section-heading pricing-heading" data-reveal>
            <h2 id="pricing-title">Satu tiket menuju tubuh ideal</h2>
            <p>Semua paket termasuk konsultasi gratis seputar program latihan bersama coach trainer profesional.</p>
          </div>
          <div className="plan-tabs" role="tablist" aria-label="Pilih paket membership" data-reveal>
            {plans.map((item, index) => (
              <button key={item.name} role="tab" aria-selected={activePlan === index} className={activePlan === index ? "active" : ""} onClick={() => setActivePlan(index)}>{item.name}<span>{item.duration}</span></button>
            ))}
          </div>
          <div className="ticket" data-reveal key={plan.name}>
            <div className="ticket-main">
              <h3>{plan.name}</h3>
              <p className="ticket-duration">Membership {plan.duration} untuk {plan.access.toLowerCase()}</p>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <div className="ticket-stub">
              <p className="ticket-price"><span>IDR</span>{plan.price.toLocaleString("id-ID")}</p>
              <small>per hari</small>
              <button className="button button-pink" onClick={() => openBooking(`paket ${plan.name} ${plan.duration}`)}>Pilih {plan.name}</button>
            </div>
          </div>
          <p className="pricing-note">Harga dan periode promo mengikuti informasi Hawa Gym. Konfirmasi ketersediaan promo dengan admin.</p>
        </section>

        <section className="branches-section chapter" id="cabang" aria-labelledby="branches-title">
          <div className="branch-photo" data-reveal>
            {branches.map((item, index) => <img key={item.name} className={activeBranch === index ? "active" : ""} src={`/images/${item.image}.webp`} alt={activeBranch === index ? `Hawa Gym ${item.name}` : ""} loading="lazy" />)}
            <div className="branch-label"><strong>Hawa Gym {branch.name}</strong></div>
          </div>
          <div className="branch-content" data-reveal>
            <h2 id="branches-title">Temukan Hawa Gym terdekat</h2>
            <p>Lima cabang di Bali dan Lombok, dengan suasana yang dibuat untuk kenyamanan perempuan.</p>
            <div className="branch-list" role="tablist" aria-label="Pilih cabang">
              {branches.map((item, index) => (
                <button role="tab" aria-selected={activeBranch === index} className={activeBranch === index ? "active" : ""} key={item.name} onClick={() => setActiveBranch(index)}>
                  <span>{item.name}</span><span>{item.city}</span>
                </button>
              ))}
            </div>
            <button className="button button-pink" onClick={() => openBooking(`kunjungan Hawa Gym ${branch.name}`)}>Tanya cabang ini</button>
          </div>
        </section>

        <section className="gallery-section" id="galeri" aria-labelledby="gallery-title">
          <div className="gallery-heading"><h2 id="gallery-title">Lihat ruang latihanmu</h2><p>Tekan foto untuk melihat lebih dekat.</p></div>
          <div className="gallery-grid">
            {gallery.map((item) => (
              <button key={item.image} onClick={() => openLightbox(item)} aria-label={`Perbesar: ${item.alt}`}>
                <img src={`/images/${item.image}.webp`} alt={item.alt} loading="lazy" />
              </button>
            ))}
          </div>
        </section>

        <section className="contact-section" id="kontak" aria-labelledby="contact-title">
          <div className="contact-intro">
            <img src="/images/logo.png" alt="Hawa Gym" />
            <h2 id="contact-title">Siap sehat hari ini?</h2>
            <p>Ceritakan kelas atau paket yang kamu inginkan. Admin Hawa Gym akan membantu melalui WhatsApp.</p>
            <div className="contact-details">
              <span>Jl. Tukad Pakerisan No. 77A Panjer, Denpasar</span>
              <span>Senin–Jumat, 08:00–17:00 WITA</span>
              <span>0821 4460 9030</span>
              <span>info@hawagym.com</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const message = `Halo Admin Hawa Gym, saya ${data.get("name")}. Saya ingin bertanya tentang ${data.get("interest")}. Nomor saya: ${data.get("phone")}.`;
            window.open(`https://wa.me/6282144609030?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
          }}>
            <label>Nama<input name="name" type="text" autoComplete="name" placeholder="Nama kamu" required /></label>
            <label>Nomor WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" required /></label>
            <label>Yang kamu cari<select name="interest" defaultValue="membership"><option value="membership">Membership</option>{classes.map((item) => <option key={item.name} value={`kelas ${item.name}`}>Kelas {item.name}</option>)}<option value="kunjungan cabang">Kunjungan cabang</option></select></label>
            <button className="button button-pink" type="submit">Lanjut ke WhatsApp <span aria-hidden="true">→</span></button>
            <p>WhatsApp akan terbuka dengan pesan yang sudah disiapkan.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">Hawa Gym</a>
        <nav aria-label="Navigasi footer"><a href="#kelas">Kelas</a><a href="#paket">Paket</a><a href="#cabang">Cabang</a><a href="#kontak">Kontak</a></nav>
        <span>© 2026 Hawa Gym Indonesia</span>
      </footer>

      <dialog ref={bookingDialog} className="booking-dialog" onClick={(event) => { if (event.target === bookingDialog.current) bookingDialog.current.close(); }}>
        <button className="dialog-close" onClick={() => bookingDialog.current?.close()} aria-label="Tutup booking">×</button>
        <h2>Booking {bookingFor}</h2>
        <p>Isi data singkat, lalu lanjutkan percakapan dengan admin di WhatsApp.</p>
        <form onSubmit={submitBooking}>
          <label>Nama<input name="name" type="text" autoComplete="name" required placeholder="Nama kamu" /></label>
          <label>Nomor WhatsApp<input name="phone" type="tel" autoComplete="tel" required placeholder="08xxxxxxxxxx" /></label>
          <button className="button button-pink" type="submit">Kirim via WhatsApp</button>
        </form>
      </dialog>

      <dialog ref={galleryDialog} className="lightbox" onClick={(event) => { if (event.target === galleryDialog.current) galleryDialog.current.close(); }}>
        <button className="dialog-close" onClick={() => galleryDialog.current?.close()} aria-label="Tutup foto">×</button>
        {lightbox && <><img src={`/images/${lightbox.image}.webp`} alt={lightbox.alt} /><p>{lightbox.alt}</p></>}
      </dialog>
    </div>
  );
}
