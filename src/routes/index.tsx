import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { useEffect, useState } from "react";
import heroBottle from "@/assets/hero-bottle-v2.png";
import story from "@/assets/story.jpg";
import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import g1 from "@/assets/g1.jpg";
import g2 from "@/assets/g2.jpg";
import g3 from "@/assets/g3.jpg";
import g4 from "@/assets/g4.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AURY — Small Bottle. Lasting Presence." },
      {
        name: "description",
        content:
          "AURY crafts luxury mini perfumes and travel-size fragrances for those who carry presence wherever they go.",
      },
      { property: "og:title", content: "AURY — Luxury Mini Perfumes" },
      { property: "og:description", content: "Luxury fragrances designed to travel with you." },
      { property: "og:image", content: "/og.jpg" },
    ],
  }),
  component: Index,
});

const products = [
  { name: "Velvet Rose", notes: "Damask Rose · Oud · Musk", price: "$48", img: p1 },
  { name: "Midnight Amber", notes: "Amber · Tonka · Vanilla", price: "$52", img: p2 },
  { name: "Oud Royale", notes: "Oud · Saffron · Leather", price: "$64", img: p3 },
  { name: "Vanilla Smoke", notes: "Vanilla · Cedar · Smoke", price: "$48", img: p4 },
  { name: "Citrus Blanc", notes: "Bergamot · Neroli · Vetiver", price: "$44", img: p5 },
  { name: "Noir Essence", notes: "Black Iris · Patchouli · Amber", price: "$58", img: p6 },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] as const } },
};

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-cream/95 backdrop-blur-md border-b border-border/60 text-ink" : "bg-transparent text-cream"
      }`}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="font-display text-2xl tracking-[0.4em]">
          AURY
        </a>
        <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.28em] opacity-80">
          <a href="#collection" className="link-underline">Shop</a>
          <a href="#collection" className="link-underline">Collection</a>
          <a href="#story" className="link-underline">About</a>
          <a href="#newsletter" className="link-underline">Contact</a>
        </nav>
        <div className="hidden md:block text-[11px] uppercase tracking-[0.28em] opacity-70">
          Bag (0)
        </div>
        <button className="md:hidden text-[11px] uppercase tracking-[0.28em]">Menu</button>
      </div>
    </motion.header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const bottleY = useTransform(scrollY, [0, 800], [0, 140]);
  const wordmarkY = useTransform(scrollY, [0, 800], [0, -60]);
  const fadeOut = useTransform(scrollY, [0, 600], [1, 0]);

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden pt-20"
      style={{
        background:
          "radial-gradient(120% 80% at 50% 110%, #1a1a1a 0%, #111111 40%, #0a0a0a 70%, #000000 100%)",
      }}
    >
      {/* Soft moving sunlight — large warm beam */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none animate-sun-drift"
        style={{
          background:
            "radial-gradient(45% 60% at 22% 18%, rgba(255, 224, 168, 0.55), transparent 65%)",
          mixBlendMode: "screen",
        }}
      />
      {/* Window-blind soft shadows */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none animate-caustic"
        style={{
          background:
            "repeating-linear-gradient(105deg, rgba(60,40,15,0.08) 0px, rgba(60,40,15,0.08) 1px, transparent 2px, transparent 90px)",
          maskImage:
            "radial-gradient(70% 80% at 30% 20%, black 0%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(70% 80% at 30% 20%, black 0%, transparent 75%)",
        }}
      />
      {/* Warm vignette */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(80% 60% at 50% 50%, transparent 55%, rgba(120,80,30,0.18) 100%)",
        }}
      />

      {/* Top meta */}
      <div className="relative z-20 mx-auto max-w-[1500px] px-6 md:px-10 flex justify-between text-[10px] uppercase tracking-[0.32em] text-cream/70 pt-6">
        <span>Maison AURY · Est. MMXXV</span>
        <span>N° 01 — The Mini Edit</span>
      </div>

      {/* Stage */}
      <motion.div
        style={{ opacity: fadeOut }}
        className="relative mx-auto max-w-[1500px] px-6 md:px-10 mt-6 md:mt-10 h-[78vh] md:h-[80vh] flex items-center justify-center"
      >
        {/* AURY Logo — behind bottle */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none"
          style={{ y: wordmarkY }}
        >
          <img 
            src="/logo.jpg" 
            alt="AURY Logo" 
            className="w-[85vw] md:w-[65vw] max-w-[1200px] h-auto object-contain opacity-90"
            style={{ 
              mixBlendMode: "screen",
              filter: "drop-shadow(0 0 40px rgba(200,169,107,0.15))"
            }}
          />
        </motion.div>

        {/* Photoreal bottle — center, ~45% viewport height */}
        <motion.div
          style={{ y: bottleY }}
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col items-center"
        >
          <img
            src={heroBottle}
            alt="AURY signature luxury mini perfume bottle"
            width={1024}
            height={1536}
            className="animate-float object-contain h-[42vh] md:h-[50vh] w-auto"
            style={{
              filter:
                "drop-shadow(0 30px 30px rgba(80,55,20,0.25)) drop-shadow(0 60px 80px rgba(80,55,20,0.18))",
            }}
          />
          {/* ground reflection */}
          <div
            aria-hidden
            className="mt-[-2vh] h-[8vh] w-[34vh] md:w-[42vh] rounded-[50%] blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side, rgba(60,40,15,0.35), transparent 70%)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Headline + sub */}
      <div className="relative z-20 mx-auto max-w-[1500px] px-6 md:px-10 pb-16 md:pb-24 grid md:grid-cols-12 gap-8 items-end">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 0.9 }}
          className="md:col-span-6"
        >
          <h2
            className="font-display text-cream leading-[0.95]"
            style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}
          >
            Small Bottle.<br />
            <em className="not-italic text-gold">Lasting Presence.</em>
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ delay: 1.1 }}
          className="md:col-span-5 md:col-start-8 text-sm md:text-base text-cream/70 leading-relaxed"
        >
          <p className="max-w-md">
            Luxury fragrances designed to travel with you — composed in France,
            poured into pocket-sized vessels for a life always in motion.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#collection"
              className="group inline-flex items-center gap-3 bg-cream text-ink px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:bg-cream/85 transition-colors"
            >
              Shop Collection
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-3 border border-cream/30 text-cream px-7 py-4 text-[11px] uppercase tracking-[0.28em] hover:border-cream transition-colors"
            >
              Discover AURY
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 inset-x-0 flex justify-center text-[10px] uppercase tracking-[0.32em] text-cream/45">
        Scroll ↓
      </div>
    </section>
  );
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Collection() {
  return (
    <section id="collection" className="bg-cream py-40 md:py-56">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal>
          <div className="grid md:grid-cols-12 gap-10 items-end mb-24 md:mb-36">
            <div className="md:col-span-7">
              <p className="eyebrow text-olive">N° 02 — The Edit</p>
              <h2
                className="font-display text-ink mt-6 leading-[0.92]"
                style={{ fontSize: "clamp(3.5rem, 9vw, 10rem)", letterSpacing: "-0.02em" }}
              >
                The<br />Collection
              </h2>
            </div>
            <p className="md:col-span-4 md:col-start-9 max-w-sm text-base text-ink/65 leading-relaxed">
              Six fragrances, each composed for a different mood and moment.
              Each bottle: 10ml — enough to carry, enough to last.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 md:gap-x-12 gap-y-24 md:gap-y-32">
          {products.map((p, i) => {
            const layouts = [
              "md:col-span-5", 
              "md:col-span-4 md:col-start-8 md:mt-40", 
              "md:col-span-6 md:col-start-4", 
              "md:col-span-4", 
              "md:col-span-5 md:col-start-7 md:-mt-24", 
              "md:col-span-4 md:col-start-5", 
            ];
            const cls = layouts[i % 6];
            return (
              <motion.a
                key={p.name}
                href="#"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group block ${cls}`}
              >
                <div className="relative overflow-hidden bg-sand aspect-[3/4] shadow-[0_20px_40px_-20px_rgba(27,27,27,0.1)] group-hover:shadow-[0_40px_60px_-20px_rgba(27,27,27,0.2)] transition-shadow duration-700">
                  <img
                    src={p.img}
                    alt={`${p.name} luxury mini perfume`}
                    width={900}
                    height={1200}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1.8s] ease-[0.22,1,0.36,1] group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-700" />
                  
                  {/* Hover Reveal Add to Cart */}
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.22,1,0.36,1] flex justify-between items-end">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-cream">Add to Bag</span>
                    <span className="font-display text-2xl text-cream">{p.price}</span>
                  </div>
                  
                  <div className="absolute top-6 left-6 text-[10px] uppercase tracking-[0.3em] text-ink/70 bg-cream/80 backdrop-blur-sm px-4 py-2 rounded-full">
                    N° 0{i + 1}
                  </div>
                </div>
                <div className="mt-8 flex flex-col items-center text-center">
                  <h3 className="font-display text-3xl md:text-4xl text-ink transition-colors duration-500 group-hover:text-gold">{p.name}</h3>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-olive">{p.notes}</p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section id="story" className="bg-sand py-40 md:py-56">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12 grid md:grid-cols-12 gap-14 md:gap-24 items-center">
        <Reveal>
          <div className="md:col-span-7">
            <div className="overflow-hidden">
              <motion.img
                src={story}
                alt="A hand holding an AURY mini perfume bottle"
                width={1400}
                height={1750}
                loading="lazy"
                initial={{ scale: 1.18 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-auto"
              />
            </div>
          </div>
        </Reveal>
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow text-olive">Our Philosophy</p>
            <h2
              className="font-display text-ink mt-6 leading-[0.98]"
              style={{ fontSize: "clamp(3rem, 7vw, 7rem)", letterSpacing: "-0.015em" }}
            >
              Luxury<br />that<br /><em className="not-italic text-gold">travels.</em>
            </h2>
            <p className="mt-12 text-lg text-ink/70 leading-relaxed max-w-md">
              AURY composes premium fragrances in elegant, pocket-sized formats —
              allowing the rituals of luxury to move with you, from a morning room
              in Paris to a quiet hotel in Kyoto.
            </p>
            <a href="#" className="inline-flex items-center gap-3 mt-14 link-underline text-[11px] uppercase tracking-[0.3em] text-ink">
              Read More <span>→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    { n: "01", t: "Portable Elegance", d: "10ml vessels engineered from heavy-set glass, sealed in brushed-gold caps." },
    { n: "02", t: "Travel-Friendly", d: "Cabin-approved and crafted for life in motion — never compromised by scale." },
    { n: "03", t: "Long Lasting", d: "Extrait concentrations developed with French perfumers for all-day presence." },
  ];
  return (
    <section className="bg-cream py-40 md:py-52 border-t border-border/60">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal>
          <div className="max-w-2xl mb-28">
            <p className="eyebrow text-olive">Why AURY</p>
            <h2
              className="font-display text-ink mt-6 leading-[0.98]"
              style={{ fontSize: "clamp(2.8rem, 6.5vw, 6.5rem)", letterSpacing: "-0.015em" }}
            >
              Considered in<br />every detail.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-16 md:gap-24">
          {items.map((it, i) => (
            <Reveal key={it.n} delay={i * 0.12}>
              <div className="border-t border-ink/20 pt-10">
                <span className="font-display text-gold text-4xl">{it.n}</span>
                <h3 className="font-display text-3xl md:text-4xl text-ink mt-6">{it.t}</h3>
                <p className="mt-6 text-base text-ink/65 leading-relaxed max-w-xs">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellers() {
  const picks = products.slice(0, 3);
  return (
    <section className="bg-sand py-40 md:py-52">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal>
          <div className="grid md:grid-cols-12 items-end mb-24 md:mb-32 gap-8">
            <div className="md:col-span-8">
              <p className="eyebrow text-olive">N° 04</p>
              <h2
                className="font-display text-ink mt-6 leading-[0.92]"
                style={{ fontSize: "clamp(3rem, 7.5vw, 8rem)", letterSpacing: "-0.02em" }}
              >
                Best <em className="not-italic text-gold">Sellers.</em>
              </h2>
            </div>
            <a href="#collection" className="md:col-span-4 md:justify-self-end hidden md:inline-flex link-underline text-[11px] uppercase tracking-[0.3em]">
              View All →
            </a>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {picks.map((p, i) => (
            <motion.a
              key={p.name}
              href="#"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`group block ${i === 1 ? 'md:mt-16' : ''} ${i === 2 ? 'md:mt-32' : ''}`}
            >
              <div className="relative overflow-hidden bg-cream aspect-[3/4] shadow-[0_30px_60px_-40px_rgba(27,27,27,0.25)] group-hover:shadow-[0_50px_80px_-30px_rgba(27,27,27,0.4)] transition-shadow duration-700">
                <img
                  src={p.img}
                  alt={p.name}
                  width={1000}
                  height={1333}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1.8s] ease-[0.22,1,0.36,1] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/10 transition-colors duration-700" />
                <div className="absolute inset-x-0 bottom-0 p-8 translate-y-8 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-700 ease-[0.22,1,0.36,1] bg-gradient-to-t from-ink/80 to-transparent flex justify-between items-end">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-cream">Add to Bag</span>
                  <span className="font-display text-2xl text-cream">{p.price}</span>
                </div>
              </div>
              <div className="mt-8 flex flex-col items-center text-center">
                <h3 className="font-display text-3xl md:text-4xl text-ink transition-colors duration-500 group-hover:text-gold">{p.name}</h3>
                <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-olive">{p.notes}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="bg-ink text-cream py-44 md:py-60">
      <div className="mx-auto max-w-6xl px-6 md:px-12 text-center">
        <Reveal>
          <p className="eyebrow text-gold">Reverie</p>
          <blockquote
            className="font-display leading-[1.12] mt-14"
            style={{ fontSize: "clamp(2.2rem, 5.5vw, 5rem)", letterSpacing: "-0.01em" }}
          >
            <span className="text-gold">“</span>Wearing AURY feels like carrying a private
            chapter of a perfume house in my coat pocket — quiet, considered,
            completely mine.<span className="text-gold">”</span>
          </blockquote>
          <p className="eyebrow mt-16 text-cream/60">
            Camille L. — Paris · Verified Customer
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const imgs = [g1, g2, g3, g4];
  return (
    <section className="bg-cream py-40 md:py-52">
      <div className="mx-auto max-w-[1500px] px-6 md:px-12">
        <Reveal>
          <div className="grid md:grid-cols-12 items-end mb-20 md:mb-28 gap-8">
            <div className="md:col-span-8">
              <p className="eyebrow text-olive">@aury.maison</p>
              <h2
                className="font-display text-ink mt-6 leading-[0.95]"
                style={{ fontSize: "clamp(2.8rem, 7vw, 7.5rem)", letterSpacing: "-0.015em" }}
              >
                In The <em className="not-italic text-gold">World.</em>
              </h2>
            </div>
            <a href="#" className="md:col-span-4 md:justify-self-end hidden md:inline-flex link-underline text-[11px] uppercase tracking-[0.3em]">
              Follow on Instagram →
            </a>
          </div>
        </Reveal>
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {imgs.map((src, i) => {
            const layouts = [
              "col-span-7 aspect-[4/5]",
              "col-span-5 aspect-[3/4] md:mt-20",
              "col-span-5 aspect-[3/4]",
              "col-span-7 aspect-[4/5] md:-mt-12",
            ];
            return (
              <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`group block overflow-hidden ${layouts[i]}`}
              >
                <img
                  src={src}
                  alt={`AURY editorial ${i + 1}`}
                  width={1100}
                  height={1400}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section id="newsletter" className="bg-sand py-44 md:py-60">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <p className="eyebrow text-olive">Private Letters</p>
          <h2
            className="font-display text-ink mt-8 leading-[1.02]"
            style={{ fontSize: "clamp(2.8rem, 6.5vw, 6.5rem)", letterSpacing: "-0.015em" }}
          >
            Join The <em className="not-italic text-gold">AURY</em><br />Circle.
          </h2>
          <p className="mt-6 text-base text-ink/70 leading-relaxed">
            Receive fragrance launches and exclusive offers, written quietly and
            sent rarely.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-12 flex flex-col sm:flex-row gap-3 sm:gap-0 border-b border-ink/30 sm:items-center pb-3"
          >
            <input
              type="email"
              required
              placeholder="your@email.com"
              className="flex-1 bg-transparent text-ink placeholder:text-ink/40 outline-none py-3 text-base"
            />
            <button
              type="submit"
              className="text-[11px] uppercase tracking-[0.28em] text-ink hover:text-gold transition-colors py-3"
            >
              Subscribe →
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-cream border-t border-border/60 pt-20 pb-10">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <p className="font-display text-5xl tracking-[0.3em] text-ink">AURY</p>
            <p className="mt-6 max-w-xs text-sm text-ink/65 leading-relaxed">
              A maison of mini perfumes — composed in Grasse, dispatched from Paris.
            </p>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-ink/50 mb-5">Shop</p>
            <ul className="space-y-3 text-sm text-ink/75">
              <li><a href="#collection" className="hover:text-gold transition-colors">Collection</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Gift Sets</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Discovery</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="eyebrow text-ink/50 mb-5">Maison</p>
            <ul className="space-y-3 text-sm text-ink/75">
              <li><a href="#story" className="hover:text-gold transition-colors">About</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Journal</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Stores</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow text-ink/50 mb-5">Elsewhere</p>
            <ul className="space-y-3 text-sm text-ink/75">
              <li><a href="#" className="hover:text-gold transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Newsletter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between gap-4 text-[11px] uppercase tracking-[0.26em] text-ink/50">
          <p>© {new Date().getFullYear()} AURY Maison. All rights reserved.</p>
          <p>Paris · Grasse · Worldwide Shipping</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-cream text-ink">
      <Nav />
      <Hero />
      <Collection />
      <Story />
      <Why />
      <BestSellers />
      <Testimonial />
      <Gallery />
      <Newsletter />
      <Footer />
    </main>
  );
}
