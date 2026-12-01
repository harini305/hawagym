"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const heroImages = [
  { src: "/images/panjer.webp", alt: "Hawa Gym Panjer training area" },
  { src: "/images/marlboro-detail.webp", alt: "Cardio equipment at Hawa Gym Marlboro" },
  { src: "/images/lombok.webp", alt: "Hawa Gym Lombok fitness area" },
];

const classes = [
  { name: "Fitness", image: "fitness", description: "Train with equipment designed especially for women, supported by experienced coaches." },
  { name: "Aerobic", image: "aerobic", description: "An energetic exercise class for moving together with Hawa Gym members and instructors." },
  { name: "Zumba", image: "zumba", description: "Fun dance movements that make every workout feel more enjoyable." },
  { name: "Pilates", image: "pilates", description: "Low-impact training focused on controlled movement, body alignment, and core stability." },
  { name: "Body Language", image: "body-language", description: "An exercise class with expressive movement sequences led by Hawa Gym instructors." },
  { name: "Salsation", image: "salsation", description: "An energetic dance class for building fitness in a fun atmosphere." },
  { name: "Kegel", image: "kegel", description: "A women-only class with movements focused on the pelvic floor muscles." },
];

const plans = [
  {
    name: "Basic",
    duration: "3 months",
    days: 90,
    price: 8835,
    access: "Denpasar branches only",
    features: ["Fitness access for 90 days", "Aerobic access for 90 days", "Train every day", "Unlimited session duration"],
  },
  {
    name: "Regular",
    duration: "6 months",
    days: 180,
    price: 7195,
    access: "Bali & Lombok branches",
    features: ["Fitness access for 180 days", "Aerobic access for 180 days", "Train every day", "Unlimited session duration"],
  },
  {
    name: "Premium",
    duration: "1 year",
    days: 365,
    price: 6288,
    access: "Bali & Lombok branches",
    features: ["Fitness access for 365 days", "Aerobic access for 365 days", "Premium equipment", "Train every day"],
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
  { image: "panjer", alt: "Training equipment at Hawa Gym Panjer" },
  { image: "marlboro-detail", alt: "Cardio equipment at Hawa Gym Marlboro" },
  { image: "lombok", alt: "Hawa Gym Lombok fitness room" },
  { image: "gatsu", alt: "Hawa Gym Gatsu interior" },
  { image: "nangka", alt: "Hawa Gym Nangka reception" },
  { image: "marlboro", alt: "Hawa Gym Marlboro reception" },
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
  const [bookingFor, setBookingFor] = useState("a Fitness class");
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

      gsap.timeline({
        scrollTrigger: { trigger: "#tentang", start: "top 90%", end: "top 20%", scrub: 0.6 },
      })
        .fromTo(".about-media-left img:first-child", { clipPath: "inset(0 100% 0 0)", scale: 1.08 }, { clipPath: "inset(0 0% 0 0)", scale: 1, ease: "none" }, 0)
        .fromTo(".about-media-left img:last-child", { clipPath: "inset(0 0 100% 0)", scale: 1.08 }, { clipPath: "inset(0 0 0% 0)", scale: 1, ease: "none" }, 0.12)
        .fromTo(".about-media-right > img", { clipPath: "inset(100% 0 0 0)", scale: 1.08 }, { clipPath: "inset(0% 0 0 0)", scale: 1, ease: "none" }, 0.05);

      const motion = gsap.matchMedia();
      motion.add("(min-width: 900px)", () => {
        const track = document.querySelector(".gallery-grid");
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: ".gallery-section",
            start: "top top",
            end: () => `+=${Math.min(distance(), window.innerWidth * 1.5)}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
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

    gsap.set("[data-reveal], .hero-copy, .hero-actions, .hero-fact, .gallery-heading h2, .gallery-heading p, .gallery-grid button", { opacity: 1, y: 0 });
    gsap.set(".about-media-left img, .about-media-right > img", { clipPath: "inset(0%)", scale: 1 });
  }, { scope: root });

  const submitBooking = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hello Hawa Gym Admin, my name is ${data.get("name")}. I would like to book ${bookingFor}. My phone number is ${data.get("phone")}.`;
    window.open(`https://wa.me/6282144609030?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  const plan = plans[activePlan];
  const branch = branches[activeBranch];

  return (
    <div ref={root} className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Hawa Gym, back to top" onClick={() => setMenuOpen(false)}>
          <img src="/images/logo.png" alt="Hawa Gym" />
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          <a href="#tentang" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#kelas" onClick={() => setMenuOpen(false)}>Classes</a>
          <a href="#paket" onClick={() => setMenuOpen(false)}>Membership</a>
          <a href="#cabang" onClick={() => setMenuOpen(false)}>Locations</a>
          <button className="button button-pink nav-book" onClick={() => openBooking("a class or membership")}>Book now</button>
        </nav>
        <button className="menu-button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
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
              <span className="hero-title-line"><span>Move well.</span></span>
              <span className="hero-title-line"><span>Feel strong.</span></span>
            </h1>
            <p className="hero-copy">A women-only exercise and fitness studio. Train comfortably with premium equipment and experienced coaches.</p>
            <div className="hero-actions">
              <button className="button button-pink" onClick={() => openBooking("a class or membership")}>Start training</button>
              <a className="button button-outline" href="#kelas">Explore classes</a>
            </div>
          </div>
          <div className="hero-fact"><strong>Women-only since 2001</strong></div>
        </section>

        <section className="about-section chapter" id="tentang" aria-labelledby="about-title">
          <div className="about-media-left" data-reveal>
            <img src="/images/panjer.webp" alt="Women-only training area at Hawa Gym Panjer" loading="lazy" />
            <img src="/images/gatsu.webp" alt="Training equipment at Hawa Gym Gatsu" loading="lazy" />
          </div>
          <div className="about-copy" data-reveal>
            <h2 id="about-title">Designed for women.</h2>
            <p>Hawa Gym is Indonesia’s first women-only exercise and fitness studio. Since 2001, we have continued to learn and improve our service.</p>
            <p>Equipment designed for women, premium cardio machines, and stylish rooms help you get the most from every workout.</p>
            <a href="#paket" className="text-link">Find your membership <span aria-hidden="true">→</span></a>
          </div>
          <div className="about-media-right" data-reveal>
            <img src="/images/marlboro-detail.webp" alt="Premium cardio equipment at Hawa Gym" loading="lazy" />
            <div className="about-note"><strong>Train freely.</strong><span>Every day, with unlimited session duration.</span></div>
          </div>
        </section>

        <section className="classes-section chapter" id="kelas" aria-labelledby="classes-title">
          <div className="section-heading" data-reveal>
            <h2 id="classes-title">Choose your move today</h2>
            <p>From weight training to dance, there is always a new way for us to move together.</p>
          </div>
          <div className="class-explorer" data-reveal>
            <div className="class-list" role="tablist" aria-label="Class options">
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
                <img className="class-art" src={`/images/${classes[activeClass].image}.webp`} alt={`${classes[activeClass].name} class illustration`} />
                <div>
                  <h3>{classes[activeClass].name}</h3>
                  <p>{classes[activeClass].description}</p>
                  <button className="button button-blue" onClick={() => openBooking(`${classes[activeClass].name} class`)}>Book a class</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing-section chapter" id="paket" aria-labelledby="pricing-title">
          <div className="section-heading pricing-heading" data-reveal>
            <h2 id="pricing-title">One ticket to your ideal body</h2>
            <p>Every plan includes a free training consultation with our professional coaches.</p>
          </div>
          <div className="plan-tabs" role="tablist" aria-label="Choose a membership plan" data-reveal>
            {plans.map((item, index) => (
              <button key={item.name} role="tab" aria-selected={activePlan === index} className={activePlan === index ? "active" : ""} onClick={() => setActivePlan(index)}>{item.name}<span>{item.duration}</span></button>
            ))}
          </div>
          <div className="ticket" data-reveal key={plan.name}>
            <div className="ticket-main">
              <h3>{plan.name}</h3>
              <p className="ticket-duration">{plan.duration} membership for {plan.access.toLowerCase()}</p>
              <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </div>
            <div className="ticket-stub">
              <p className="ticket-price"><span>IDR</span>{plan.price.toLocaleString("id-ID")}</p>
              <small>per day</small>
              <button className="button button-pink" onClick={() => openBooking(`the ${plan.name} ${plan.duration} membership`)}>Choose {plan.name}</button>
            </div>
          </div>
          <p className="pricing-note">Prices and promotion periods follow Hawa Gym’s latest information. Please confirm promotion availability with our admin.</p>
        </section>

        <section className="branches-section chapter" id="cabang" aria-labelledby="branches-title">
          <div className="branch-photo" data-reveal>
            {branches.map((item, index) => <img key={item.name} className={activeBranch === index ? "active" : ""} src={`/images/${item.image}.webp`} alt={activeBranch === index ? `Hawa Gym ${item.name}` : ""} loading="lazy" />)}
            <div className="branch-label"><strong>Hawa Gym {branch.name}</strong></div>
          </div>
          <div className="branch-content" data-reveal>
            <h2 id="branches-title">Find your Hawa Gym</h2>
            <p>Five locations across Bali and Lombok, each designed for women’s comfort.</p>
            <div className="branch-list" role="tablist" aria-label="Choose a location">
              {branches.map((item, index) => (
                <button role="tab" aria-selected={activeBranch === index} className={activeBranch === index ? "active" : ""} key={item.name} onClick={() => setActiveBranch(index)}>
                  <span>{item.name}</span><span>{item.city}</span>
                </button>
              ))}
            </div>
            <button className="button button-pink" onClick={() => openBooking(`a visit to Hawa Gym ${branch.name}`)}>Ask about this location</button>
          </div>
        </section>

        <section className="gallery-section" id="galeri" aria-labelledby="gallery-title">
          <div className="gallery-stage">
            <div className="gallery-heading"><h2 id="gallery-title">View your practice room</h2><p>Scroll to explore. Select a photo for a closer look.</p></div>
            <div className="gallery-grid">
              {gallery.map((item) => (
                <button key={item.image} onClick={() => openLightbox(item)} aria-label={`Enlarge: ${item.alt}`}>
                  <img src={`/images/${item.image}.webp`} alt={item.alt} loading="lazy" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="kontak" aria-labelledby="contact-title">
          <div className="contact-intro">
            <img src="/images/logo.png" alt="Hawa Gym" />
            <h2 id="contact-title">Ready to get healthy today?</h2>
            <p>Tell us which class or membership you want. A Hawa Gym admin will help you through WhatsApp.</p>
            <div className="contact-photos">
              <img src="/images/panjer.webp" alt="Hawa Gym Panjer training room" loading="lazy" />
              <img src="/images/marlboro-detail.webp" alt="Hawa Gym cardio area" loading="lazy" />
              <img src="/images/lombok.webp" alt="Hawa Gym Lombok training room" loading="lazy" />
            </div>
            <div className="contact-details">
              <span>Jl. Tukad Pakerisan No. 77A Panjer, Denpasar</span>
              <span>Monday–Friday, 08:00–17:00 WITA</span>
              <span>0821 4460 9030</span>
              <span>info@hawagym.com</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const message = `Hello Hawa Gym Admin, my name is ${data.get("name")}. I would like to ask about ${data.get("interest")}. My phone number is ${data.get("phone")}.`;
            window.open(`https://wa.me/6282144609030?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
          }}>
            <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
            <label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" required /></label>
            <label>What are you looking for?<select name="interest" defaultValue="membership"><option value="membership">Membership</option>{classes.map((item) => <option key={item.name} value={`${item.name} class`}>{item.name} class</option>)}<option value="a location visit">Location visit</option></select></label>
            <button className="button button-pink" type="submit">Continue to WhatsApp <span aria-hidden="true">→</span></button>
            <p>WhatsApp will open with your message ready to send.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">Hawa Gym</a>
        <nav aria-label="Footer navigation"><a href="#kelas">Classes</a><a href="#paket">Membership</a><a href="#cabang">Locations</a><a href="#kontak">Contact</a></nav>
        <span>© 2026 Hawa Gym Indonesia</span>
      </footer>

      <dialog ref={bookingDialog} className="booking-dialog" onClick={(event) => { if (event.target === bookingDialog.current) bookingDialog.current.close(); }}>
        <button className="dialog-close" onClick={() => bookingDialog.current?.close()} aria-label="Close booking">×</button>
        <h2>Book {bookingFor}</h2>
        <p>Enter your details, then continue the conversation with our admin on WhatsApp.</p>
        <form onSubmit={submitBooking}>
          <label>Name<input name="name" type="text" autoComplete="name" required placeholder="Your name" /></label>
          <label>WhatsApp number<input name="phone" type="tel" autoComplete="tel" required placeholder="08xxxxxxxxxx" /></label>
          <button className="button button-pink" type="submit">Send via WhatsApp</button>
        </form>
      </dialog>

      <dialog ref={galleryDialog} className="lightbox" onClick={(event) => { if (event.target === galleryDialog.current) galleryDialog.current.close(); }}>
        <button className="dialog-close" onClick={() => galleryDialog.current?.close()} aria-label="Close photo">×</button>
        {lightbox && <><img src={`/images/${lightbox.image}.webp`} alt={lightbox.alt} /><p>{lightbox.alt}</p></>}
      </dialog>
    </div>
  );
}
