import React, { useEffect, useState } from "react";
import { Leaf, Truck, CheckCircle, Droplet } from "lucide-react";

/* ===================== DATA ===================== */

const FEATURES = [
  {
    icon: Leaf,
    title: "Fresh & Seasonal",
    text: "Carefully selected fruits & cold-pressed juices.",
  },
  {
    icon: CheckCircle,
    title: "Health Focused",
    text: "Kids, adults & diabetic-friendly plans.",
  },
  {
    icon: Truck,
    title: "Morning Delivery",
    text: "Delivered daily between 7–9 AM.",
  },
];

const PRODUCTS = [
  // FRUITS
  { name: "Kids Fruit Box – Weekly", price: "₹489 / week", tag: "Fruits", img: "/images.jpeg" },
  { name: "Kids Fruit Box – Monthly", price: "₹1699 / month", tag: "Fruits", img: "/images.jpeg", popular: true },

  { name: "Adults Fruit Box – Weekly", price: "₹489 / week", tag: "Fruits", img: "/images.jpeg" },
  { name: "Adults Fruit Box – Monthly", price: "₹1699 / month", tag: "Fruits", img: "/images.jpeg" },

  { name: "Diabetic Fruit Box – Weekly", price: "₹489 / week", tag: "Fruits", img: "/images.jpeg" },
  { name: "Diabetic Fruit Box – Monthly", price: "₹1699 / month", tag: "Fruits", img: "/images.jpeg" },

  // JUICES
  { name: "Cold-Pressed Juices – Weekly", price: "₹499 / week", tag: "Juices", img: "/image copy.png" },
  { name: "Cold-Pressed Juices – Monthly", price: "₹1799 / month", tag: "Juices", img: "/image copy.png", popular: true },

  { name: "ABC Juice – Weekly", price: "₹499 / week", tag: "Juices", img: "/image copy.png" },
  { name: "ABC Juice – Monthly", price: "₹1799 / month", tag: "Juices", img: "/image copy.png" },
];

const PREBOOK = "https://wa.me/7416475983";

/* ===================== APP ===================== */

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1000);
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <Leaf size={44} />
        <p>Preparing freshness…</p>
        <style>{CSS}</style>
      </div>
    );
  }

  const fruitProducts = PRODUCTS.filter(p => p.tag === "Fruits");
  const juiceProducts = PRODUCTS.filter(p => p.tag === "Juices");

  return (
    <>
      <style>{CSS}</style>

      {/* HEADER */}
      <header className="header">
       <div className="logo-circle">
  <img src="/logo.png" alt="Swasthfruit Logo" />
</div>

      </header>

      {/* HERO */}
      <section className="hero">
        <h1>
          Fruits & Juices.<br />
          <span className="green">Healthy.</span>{" "}
          <span className="yellow">Prepaid.</span>
        </h1>
        <p>Daily nutrition delivered to your doorstep.</p>

        <a href={PREBOOK} className="cta" target="_blank">Pre-Book Now</a>

        <div className="hero-badges">
          <span><Leaf size={14} /> Fruits</span>
          <span><Droplet size={14} /> Juices</span>
          <span><Truck size={14} /> Morning</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <h2>Why Swasthfruit?</h2>
        <div className="feature-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feature-card">
              <f.icon size={32} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FRUITS */}
      <section className="section light">
        <h2>Fruit Box Plans</h2>
        <div className="product-grid">
          {fruitProducts.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </section>

      {/* JUICES */}
      <section className="section">
        <h2>Juice Subscriptions</h2>
        <div className="product-grid">
          {juiceProducts.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>Fresh fruits & juices delivered with care.</p>
        <p>Email: swasthfruit@gmail.com</p>
        <small>© {new Date().getFullYear()} Swasthfruit</small>
      </footer>
    </>
  );
};

/* ===================== PRODUCT CARD ===================== */

const ProductCard = ({ name, price, img, tag, popular }: any) => (
  <div className="product-card">
    {popular && <span className="badge">Most Popular</span>}
    <span className={`tag ${tag === "Juices" ? "juice" : "fruit"}`}>{tag}</span>

    <img src={img} alt={name} />
    <div className="product-info">
      <h3>{name}</h3>
      <strong>{price}</strong>
      <a href={PREBOOK} target="_blank">Book Now</a>
    </div>
  </div>
);

export default App;

/* ===================== CSS ===================== */

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:system-ui;background:#fff;color:#111}

/* LOADER */
.loader{
  height:100vh;
  display:flex;
  flex-direction:column;
  gap:.8rem;
  justify-content:center;
  align-items:center;
  background:#ECFDF5;
}

/* ================= HEADER ================= */
/* ================= HEADER ================= */
/* ================= HEADER ================= */
.header {
  height: 64px;
  background: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
}

/* ================= LOGO CIRCLE ================= */
.logo-circle {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 2px solid #10B981;
  background: #ffffff;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow: hidden;   /* 🔑 prevents bleed */
}

/* ================= LOGO IMAGE ================= */
.logo-circle img {
  width: 28px;
  height: 28px;
  object-fit: contain;
  display: block;
}



/* HERO */
.hero{
  padding:3.5rem 1.2rem;
  text-align:center;
  background:linear-gradient(135deg,#ECFDF5,#F0FDF4);
}
.hero h1{
  font-size:clamp(2rem,5vw,3.2rem);
  line-height:1.1;
}
.green{color:#10B981}
.yellow{color:#D97706}
.hero p{margin:1rem 0 1.5rem;font-size:1.1rem}
.cta{
  padding:.9rem 2.4rem;
  border-radius:999px;
  background:#10B981;
  color:#fff;
  font-weight:700;
  text-decoration:none;
}
.hero-badges{
  display:flex;
  gap:.6rem;
  justify-content:center;
  flex-wrap:wrap;
  margin-top:1.4rem;
}
.hero-badges span{
  background:#fff;
  padding:.4rem .7rem;
  border-radius:999px;
  font-size:.8rem;
  display:flex;
  align-items:center;
  gap:.3rem;
}

/* SECTIONS */
.section{
  padding:3.5rem 1rem;
  text-align:center;
  max-width:1200px;
  margin:auto;
}
.section.light{background:#F9FAFB}
.section h2{font-size:2rem}

/* FEATURES */
.feature-grid{
  margin-top:2rem;
  display:grid;
  gap:1.5rem;
}
.feature-card{
  padding:1.6rem;
  background:#fff;
  border-radius:1.2rem;
  box-shadow:0 12px 24px rgba(0,0,0,.08);
}
.feature-card h3{margin:.6rem 0}

/* PRODUCTS */
.product-grid{
  margin-top:2rem;
  display:grid;
  gap:2rem;
}

.product-card{
  background:#fff;
  border-radius:1.2rem;
  box-shadow:0 14px 28px rgba(0,0,0,.08);
  overflow:hidden;
  position:relative;
}

.product-card img{
  width:100%;
  height:170px;
  object-fit:cover;
}

.product-info{
  padding:1.2rem;
  text-align:left;
}

.product-info h3{font-size:1.05rem}
.product-info strong{display:block;margin:.4rem 0}
.product-info a{
  color:#10B981;
  font-weight:600;
  text-decoration:none;
}

/* TAGS */
.tag{
  position:absolute;
  top:12px;
  left:12px;
  font-size:.7rem;
  padding:.3rem .6rem;
  border-radius:999px;
  color:#fff;
}
.tag.fruit{background:#10B981}
.tag.juice{background:#EF4444}

.badge{
  position:absolute;
  top:12px;
  right:12px;
  background:#F59E0B;
  color:#fff;
  font-size:.7rem;
  padding:.3rem .6rem;
  border-radius:999px;
}

/* FOOTER */
.footer{
  background:#1F2937;
  color:#D1D5DB;
  text-align:center;
  padding:2.2rem 1rem;
}

/* DESKTOP */
@media(min-width:1024px){
  .feature-grid{grid-template-columns:repeat(3,1fr)}
  .product-grid{grid-template-columns:repeat(2,1fr)}
  .product-card{
    display:grid;
    grid-template-columns:1.2fr 1fr;
    align-items:center;
  }
  .product-card img{height:200px}
}
`;
