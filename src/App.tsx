import { useState } from "react";
import {
  Sparkles, Crown, Heart, Brush, Scissors, Eye, Gem, Layers,
  MapPin, Phone, MessageCircle, Mail, Calendar, Clock,
  CheckCircle2, Star,
  HeartIcon,
  User,
} from "lucide-react";
import logo from "./assets/logo.png";
import hero1 from "./assets/hero1.jpeg";
import p1 from "./assets/p1.jpeg";
import p2 from "./assets/p2.jpeg";
import p3 from "./assets/p3.jpeg";
import p4 from "./assets/p4.jpeg";
import p5 from "./assets/p5.jpeg";
import p6 from "./assets/p6.jpeg";
import p7 from "./assets/p7.jpeg";
import p8 from "./assets/p8.jpeg";

const bridalPackages = [
  { name: "HD Bridal Makeup", price: "5,000", tag: "Signature", desc: "High-definition flawless finish for full-day brilliance." },
  { name: "Nawabi / Pakistani Bridal", price: "5,500", tag: "Royal", desc: "Traditional Nawabi artistry with intricate detailing." },
  { name: "Royal Bridal Makeup", price: "6,000", tag: "Premium", desc: "Our most luxurious bridal experience, head to dupatta." },
  { name: "Engagement Makeup", price: "3,000", tag: "Romantic", desc: "Soft, dewy glam to celebrate your forever moment." },
  { name: "Haldi / Mehendi Soft Glam", price: "2,500", tag: "Festive", desc: "Lightweight, photo-ready glow for pre-wedding rituals." },
];

const siderPackages = [
  { name: "Simple Sider Look", price: "1,500", desc: "Simple makeup with a simple hairstyle." },
  { name: "HD Sider Look", price: "2,000", desc: "HD makeup paired with a simple hairstyle." },
  { name: "Pakistani Sider Look", price: "2,250", desc: "Advanced hairstyle with a glam finish." },
];

const services = [
  { icon: Sparkles, title: "HD Makeup", desc: "Skin-true high-definition base" },
  { icon: Scissors, title: "Hairstyling", desc: "Signature updos & blowouts" },
  { icon: Eye, title: "Custom Lashes", desc: "Hand-applied wispy lashes" },
  { icon: Heart, title: "Lenses", desc: "Curated colour lenses" },
  { icon: Layers, title: "Draping", desc: "Pleat-perfect saree & dupatta" },
  { icon: Gem, title: "Jewellery Setting", desc: "Precise, secure styling" },
];

const gallery = [
  { src: p2, alt: "Royal red bridal portrait", h: "row-span-2" },
  { src: p1, alt: "Rose gold smokey eye close-up", h: "" },
  { src: p6, alt: "Bridal floral updo back view", h: "" },
  { src: p5, alt: "Nawabi Pakistani bridal look", h: "row-span-2" },
  { src: p4, alt: "Engagement soft glam pastel", h: "" },
  { src: p7, alt: "Bridal lips and jewellery close-up", h: "" },
  { src: p3, alt: "Mehendi soft glam bride smiling", h: "" },
  { src: p8, alt: "Bride applying mascara in mirror", h: "row-span-2" },
];

function Nav() {
  const [openLogo, setOpenLogo] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
          <div className="glass shadow-luxe rounded-full flex items-center justify-between pl-3 pr-2 py-2">

            {/* Logo */}
            <button
              onClick={() => setOpenLogo(true)}
              className="flex items-center gap-3"
            >
              <img
                src={logo}
                alt="Maryam Makeover"
                className="h-10 w-10 rounded-full object-cover ring-1 ring-rose/30"
              />

              <span className="font-display text-base sm:text-lg tracking-wide text-foreground hidden sm:block">
                Maryam Makeover
              </span>
            </button>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-7 text-sm text-foreground/80">
              <a href="#about" className="hover:text-rose-deep transition">
                About
              </a>

              <a href="#packages" className="hover:text-rose-deep transition">
                Packages
              </a>

              <a href="#services" className="hover:text-rose-deep transition">
                Services
              </a>

              <a href="#gallery" className="hover:text-rose-deep transition">
                Gallery
              </a>

              <a href="#contact" className="hover:text-rose-deep transition">
                Contact
              </a>
            </nav>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/918291244097"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-green-500 text-white px-5 py-2.5 text-sm font-medium hover:bg-green-600 transition shadow-md inline-flex items-center gap-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                viewBox="0 0 48 48"
              >
                <path fill="#fff" d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z" />
                <path fill="#40c351" d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z" />
                <path
                  fill="#fff"
                  d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968z"
                />
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Logo Modal */}
      {openLogo && (
        <div
          className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setOpenLogo(false)}
        >
          <div
            className="relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpenLogo(false)}
              className="absolute -top-4 -right-4 w-10 h-10 rounded-full bg-white text-black text-2xl flex items-center justify-center shadow-lg"
            >
              ×
            </button>

            <img
              src={logo}
              alt="Maryam Makeover Logo"
              className="w-72 h-72 sm:w-96 sm:h-96 object-cover rounded-full shadow-2xl border-4 border-white"
            />
          </div>
        </div>
      )}
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 gradient-rose opacity-80" />
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-rose/20 blur-3xl float-slow" />
      <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-gold/20 blur-3xl float-slow" />
      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div className="fade-up">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-[0.2em] uppercase text-rose-deep">
            <Sparkles className="h-3.5 w-3.5" /> The Essence of Beauty
          </div>
          <h1 className="mt-6 font-display flex items-center gap-2 text-5xl md:text-7xl leading-[1.05] text-foreground">
            Hii <em className="text-gradient-rose not-italic flex gap-2 items-center">{" "} Love  {" "}<Heart size={50} fill="currentColor" className="text-red-500" /></em>

          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl leading-relaxed">
            Thank you so much for reaching out! I’d absolutely love to be a part of your special day and glam you up beautifully.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#contact" className="rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-medium hover:bg-rose-deep/90 transition shadow-luxe">
              Book Appointment
            </a>
            <a href="#packages" className="rounded-full glass px-7 py-3.5 text-sm font-medium text-foreground hover:bg-white/70 transition">
              View Packages
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5 text-gold">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <span>Trusted by 200+ brides</span>
          </div>
        </div>
        <div className="relative fade-up">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-rose/30 via-blush to-gold/20 blur-2xl" />
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-luxe ring-1 ring-white/40">
            <img src={hero1} alt="Luxury bridal makeup look" className="h-full w-full object-cover" width={1536} height={1792} />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl px-5 py-4 shadow-luxe">
            <div className="flex items-center gap-3">
              <Crown className="h-6 w-6 text-rose-deep" />
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Signature</p>
                <p className="font-display text-lg text-foreground">Royal Bridal Glam</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, sub }: { kicker: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <p className="text-xs uppercase tracking-[0.3em] text-rose-deep">{kicker}</p>
      <h2 className="mt-3 font-display text-4xl md:text-5xl text-foreground">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground leading-relaxed">{sub}</p>}
      <div className="hairline mt-6 w-32 mx-auto" />
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* Logo Section */}
        <div className="relative flex justify-center order-1">

          {/* Glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-[220px] w-[220px] sm:h-[320px] sm:w-[320px] rounded-full bg-gradient-to-tr from-rose/30 via-blush to-gold/20 blur-3xl" />
          </div>

          {/* Circular Logo */}
          <div className="relative h-[220px] w-[220px] sm:h-[320px] sm:w-[320px] md:h-[380px] md:w-[380px] rounded-full overflow-hidden shadow-luxe ring-4 ring-white/60 border border-rose/20 bg-white">
            <img
              src={logo}
              alt="Maryam Makeover Logo"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Experience Badge */}
          <div className="absolute bottom-0 right-2 sm:right-6 glass rounded-2xl px-4 py-3 shadow-luxe">
            <p className="font-display text-2xl sm:text-3xl text-rose-deep">
              2+
            </p>

            <p className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
              Years Experience
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="order-2 text-center lg:text-left">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-deep">
            About the Artist
          </p>

          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl text-foreground leading-tight">
            Where Bridal Artistry Meets{" "}
            <em className="text-gradient-rose not-italic">
              Luxury
            </em>
          </h2>

          <div className="hairline my-6 w-24 mx-auto lg:mx-0" />

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            At Maryam Makeover, every bride is honoured with bespoke artistry.
            From the first consultation to the final touch of highlighter,
            we craft a look that is unmistakably yours — refined,
            radiant and timeless.
          </p>

          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Specialising in HD bridal makeup, Nawabi & Pakistani glam,
            engagement looks and editorial hairstyling, our studio blends
            premium products with a meticulous, photo-ready finish.
          </p>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { k: "20+", v: "Happy Brides" },
              { k: "HD", v: "Premium Products" },
              { k: "100%", v: "Personalised Looks" },
            ].map((s) => (
              <div
                key={s.v}
                className="glass rounded-2xl px-5 py-5 text-center shadow-md"
              >
                <p className="font-display text-2xl text-rose-deep">
                  {s.k}
                </p>

                <p className="text-xs text-muted-foreground mt-1">
                  {s.v}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function PackageCard({ name, price, desc, tag, featured }: { name: string; price: string; desc: string; tag?: string; featured?: boolean }) {
  return (
    <div className={`group relative rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 ${featured ? "bg-gradient-to-br from-rose-deep to-rose text-primary-foreground shadow-md" : "glass shadow-md hover:bg-white/80"}`}>
      {tag && (
        <span className={`absolute top-5 right-5 text-[10px] tracking-[0.2em] uppercase px-3 py-1 rounded-full ${featured ? "bg-white/20 text-white " : "bg-rose/15 shadow-sm text-rose-deep"}`}>
          {tag}
        </span>
      )}
      <h3 className={`font-display text-2xl ${featured ? "text-white" : "text-foreground"}`}>{name}</h3>
      <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-white/85" : "text-muted-foreground"}`}>{desc}</p>
      <div className={`hairline my-6 ${featured ? "opacity-50" : ""}`} />
      <div className="flex items-baseline gap-1">
        <span className={`text-xs ${featured ? "text-white/80" : "text-muted-foreground"}`}>₹</span>
        <span className={`font-display text-4xl ${featured ? "text-white" : "text-rose-deep"}`}>{price}</span>
      </div>
      <a href="#contact" className={`mt-6 inline-flex items-center gap-2 text-sm font-medium ${featured ? "text-white hover:text-blush" : "text-rose-deep hover:text-foreground"} transition`}>
        Reserve this look <span aria-hidden>→</span>
      </a>
    </div>
  );
}

function Packages() {
  return (
    <section id="packages" className="py-24 relative bg-gradient-to-b from-transparent via-blush/30 to-transparent">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          kicker="Bridal Packages"
          title={<>Curated <em className="text-gradient-rose not-italic">Bridal</em> Experiences</>}
          sub="Each package is thoughtfully composed for the modern bride — luxurious, lasting and lovingly personalised."
        />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bridalPackages.map((p, i) => (
            <PackageCard key={p.name} {...p} featured={i === 2} />
          ))}
        </div>

        <div className="mt-24">
          <SectionTitle
            kicker="Sider Looks"
            title={<>For the Bride's <em className="text-gradient-rose not-italic">Closest</em> Circle</>}
            sub="Beautifully crafted looks for sisters, bridesmaids and close family — to glow alongside the bride."
          />
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {siderPackages.map((p) => (
              <PackageCard key={p.name} {...p} tag="Sider" />
            ))}
            <div className="md:col-span-3 flex justify-center mt-6">
              <p className="text-sm text-muted-foreground italic text-center">
                *Lenses are not included in the Simple Sider Look.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          kicker="Included Services"
          title={<>Every Detail, <em className="text-gradient-rose not-italic">Perfected</em></>}
          sub="A complete bridal experience under one roof — from base to finishing touch."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group relative rounded-3xl p-7 glass shadow-md transition-all duration-500 hover:-translate-y-1 hover:bg-white/80">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-rose to-gold flex items-center justify-center text-white shadow-md group-hover:scale-110 transition">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl text-foreground">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

function Gallery() {
  const [selectedImage, setSelectedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <SectionTitle
          kicker="Portfolio"
          title={
            <>
              A{" "}
              <em className="text-gradient-rose not-italic">
                Gallery
              </em>{" "}
              of Bridal Moments
            </>
          }
          sub="Real brides, real glam — a curated edit of our favourite looks."
        />

        {/* Masonry Gallery */}
        <div className="mt-14 columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
          {gallery.map((g, i) => (
            <figure
              key={i}
              onClick={() => setSelectedImage(g)}
              className="relative overflow-hidden rounded-3xl shadow-luxe break-inside-avoid group cursor-pointer"
            >
              <img
                src={g.src}
                alt={g.alt}
                loading="lazy"
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500" />
            </figure>
          ))}
        </div>

        {/* Premium Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[999] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-6xl w-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-50 bg-black/50 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center text-white text-3xl hover:bg-black/70 transition"
              >
                ×
              </button>

              {/* Image */}
              <img
                src={selectedImage.src}
                alt="image"
                className="max-h-[90vh] w-auto rounded-3xl object-contain shadow-2xl"
              />

            </div>
          </div>
        )}
      </div>
    </section>
  );
}
function Policies() {
  return (
    <section className="py-24 bg-gradient-to-b from-transparent via-blush/40 to-transparent">
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          kicker="Important Information"
          title={
            <>
              Travel &{" "}
              <em className="text-gradient-rose not-italic">
                Booking
              </em>{" "}
              Policies
            </>
          }
          sub="Everything you need to know before reserving your bridal date with us."
        />

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">

            <div className="glass shadow-md rounded-3xl p-7">
              <MapPin className="h-7 w-7 text-rose-deep" />

              <h3 className="mt-4 font-display text-xl">
                Travel Charges
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                Travel charges are applicable as per the venue location.
              </p>
            </div>

            <div className="glass shadow-md rounded-3xl p-7">
              <Crown className="h-7 w-7 text-rose-deep" />

              <h3 className="mt-4 font-display text-xl">
                Outstation Bookings
              </h3>

              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                For outstation bookings, travel & stay arrangements are to be managed by the client.
              </p>
            </div>
          </div>

          <div className="rounded-3xl p-7 bg-gradient-to-br from-rose-deep to-rose text-white shadow-luxe">
            <CheckCircle2 className="h-7 w-7" />

            <h3 className="mt-4 font-display text-xl">
              Booking Policy
            </h3>

            <p className="mt-2 text-sm text-white/90 leading-relaxed">
              Your booking will be confirmed only after the advance payment is received.
              We recommend booking at least 2–3 weeks in advance to secure your preferred date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="mx-auto max-w-7xl px-6">

        <SectionTitle
          kicker="Get In Touch"
          title={
            <>
              Reserve Your{" "}
              <em className="text-gradient-rose not-italic">
                Bridal
              </em>{" "}
              Date
            </>
          }
          sub="We’d love to be a part of your special day and create a timeless look crafted just for you."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">

          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=makeover.bymaryam14@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group glass rounded-3xl p-8 shadow-md hover:bg-white/80 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-rose to-gold flex items-center justify-center text-white shadow-md group-hover:scale-110 transition">
              <Mail className="h-7 w-7" />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Email
            </p>

            <h3 className="mt-2 font-display text-xl text-foreground break-all">
              makeover.bymaryam14@gmail.com
            </h3>

            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Send us your bridal details and we’ll get back to you with availability and booking information.
            </p>
          </a>

          {/* Call */}
          <a
            href="tel:+918291244097"
            className="group rounded-3xl p-8 bg-gradient-to-br from-rose-deep via-rose to-pink-400 text-white shadow-luxe transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02]"
          >
            <div className="h-14 w-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-md group-hover:scale-110 transition">
              <Phone className="h-7 w-7" />
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-white/70">
              Contact
            </p>

            <h3 className="mt-2 font-display text-3xl text-white tracking-wide">
              +91 82912 44097
            </h3>

            <p className="mt-3 text-sm text-white/80 leading-relaxed">
              Speak with us directly regarding bridal consultations, availability and bookings.
            </p>
          </a>

          {/* Instagram */}
          <a
            href="https://instagram.com/glowwith.maryam"
            target="_blank"
            rel="noopener noreferrer"
            className="group glass rounded-3xl p-8 shadow-md hover:bg-white/80 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-110 transition">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="45"
                height="45"
                viewBox="0 0 48 48"
              >
                <radialGradient
                  id="yOrnnhliCrdS2gy~4tD8ma_Xy10Jcu1L2Su_gr1"
                  cx="19.38"
                  cy="42.035"
                  r="44.899"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#fd5"></stop>
                  <stop offset=".328" stopColor="#ff543f"></stop>
                  <stop offset=".348" stopColor="#fc5245"></stop>
                  <stop offset=".504" stopColor="#e64771"></stop>
                  <stop offset=".643" stopColor="#d53e91"></stop>
                  <stop offset=".761" stopColor="#cc39a4"></stop>
                  <stop offset=".841" stopColor="#c837ab"></stop>
                </radialGradient>
                <path
                  fill="url(#yOrnnhliCrdS2gy~4tD8ma_Xy10Jcu1L2Su_gr1)"
                  d="M34.017,41.99l-20,0.019c-4.4,0.004-8.003-3.592-8.008-7.992l-0.019-20	c-0.004-4.4,3.592-8.003,7.992-8.008l20-0.019c4.4-0.004,8.003,3.592,8.008,7.992l0.019,20	C42.014,38.383,38.417,41.986,34.017,41.99z"
                ></path>
                <radialGradient
                  id="yOrnnhliCrdS2gy~4tD8mb_Xy10Jcu1L2Su_gr2"
                  cx="11.786"
                  cy="5.54"
                  r="29.813"
                  gradientTransform="matrix(1 0 0 .6663 0 1.849)"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#4168c9"></stop>
                  <stop
                    offset=".999"
                    stopColor="#4168c9"
                    stopOpacity="0"
                  ></stop>
                </radialGradient>
                <path
                  fill="url(#yOrnnhliCrdS2gy~4tD8mb_Xy10Jcu1L2Su_gr2)"
                  d="M34.017,41.99l-20,0.019c-4.4,0.004-8.003-3.592-8.008-7.992l-0.019-20	c-0.004-4.4,3.592-8.003,7.992-8.008l20-0.019c4.4-0.004,8.003,3.592,8.008,7.992l0.019,20	C42.014,38.383,38.417,41.986,34.017,41.99z"
                ></path>
                <path
                  fill="#fff"
                  d="M24,31c-3.859,0-7-3.14-7-7s3.141-7,7-7s7,3.14,7,7S27.859,31,24,31z M24,19c-2.757,0-5,2.243-5,5	s2.243,5,5,5s5-2.243,5-5S26.757,19,24,19z"
                ></path>
                <circle cx="31.5" cy="16.5" r="1.5" fill="#fff"></circle>
                <path
                  fill="#fff"
                  d="M30,37H18c-3.859,0-7-3.14-7-7V18c0-3.86,3.141-7,7-7h12c3.859,0,7,3.14,7,7v12	C37,33.86,33.859,37,30,37z M18,13c-2.757,0-5,2.243-5,5v12c0,2.757,2.243,5,5,5h12c2.757,0,5-2.243,5-5V18c0-2.757-2.243-5-5-5H18z"
                ></path>
              </svg>
            </div>

            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Instagram
            </p>

            <h3 className="mt-2 font-display text-2xl text-foreground">
              @glowwith.maryam
            </h3>

            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Explore bridal transformations, reels and our latest makeup artistry.
            </p>
          </a>
        </div>

        {/* Bottom Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground italic">
            Booking confirmation is completed after advance payment.
          </p>
        </div>

      </div>
    </section>
  );
}





function Footer() {
  return (
    <footer className="border-t border-border/60 mt-8">
      <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left"
        >
          <img
            src={logo}
            alt="Maryam Makeover"
            className="h-14 w-14 rounded-full object-cover ring-1 ring-rose/30"
          />

          <div>
            <p className="font-display text-2xl text-foreground">
              Maryam Makeover
            </p>

            <p className="text-xs text-muted-foreground tracking-[0.25em] uppercase mt-1">
              The Essence of Beauty
            </p>
          </div>
        </button>

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
          <a href="#about" className="hover:text-rose-deep transition">
            About
          </a>

          <a href="#packages" className="hover:text-rose-deep transition">
            Packages
          </a>

          <a href="#services" className="hover:text-rose-deep transition">
            Services
          </a>

          <a href="#gallery" className="hover:text-rose-deep transition">
            Gallery
          </a>

          <a href="#contact" className="hover:text-rose-deep transition">
            Contact
          </a>
        </nav>

        {/* Copyright */}
        <div className="text-center md:text-right">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Maryam Makeover
          </p>

          <p className="text-xs text-muted-foreground mt-1">
            Crafted with love ✨
          </p>
        </div>

      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased overflow-hidden">
      <Nav />
      <Hero />
      <About />
      <Packages />
      <Services />
      <Gallery />
      <Policies />
      <Contact />
      <Footer />
    </main>
  );
}
