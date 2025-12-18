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
  { name: "Kids Fruit Box – Weekly", price: "₹499 / week", tag: "Fruits", img: "/bowll.PNG" },
  { name: "Kids Fruit Box – Monthly", price: "₹1299 / month", tag: "Fruits", img: "/bowll.PNG", popular: true },

  { name: "Medium Fruit Box – Weekly", price: "₹579 / week", tag: "Fruits", img: "/bowl2.PNG" },
  { name: "Medium Fruit Box – Monthly", price: "₹1899 / month", tag: "Fruits", img: "/bowl2.PNG" },

  { name: "Large Fruit Box – Weekly", price: "₹600 / week", tag: "Fruits", img: "/bowl2.PNG" },
  { name: "Large Fruit Box – Monthly", price: "₹2199 / month", tag: "Fruits", img: "/bowl2.PNG"  },

  // JUICES
  { name: "Cold-Pressed Juices – Weekly", price: "₹579 / week", tag: "Juices", img: "/juice1.JPG" },
  { name: "Cold-Pressed Juices – Monthly", price: "₹1899 / month", tag: "Juices", img: "/juice2.JPG", popular: true },

  { name: "ABC Juice – Weekly", price: "₹649 / week", tag: "Juices", img: "/abc1.PNG" },
  { name: "ABC Juice – Monthly", price: "₹2199 / month", tag: "Juices", img: "/abc2.png" },
];

const PREBOOK = "https://wa.me/7416475983";

/* ===================== APP ===================== */

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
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
        <h2 className="section-title fruit-title">🍎 Fruit Box Plans</h2>
        <div className="product-grid">
          {fruitProducts.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </section>

      {/* JUICES */}
      <section className="section">
        <h2 className="section-title juice-title">🥤 Juice Subscriptions</h2>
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

    <div className="product-image-wrap">
      <img src={img} alt={name} />
    </div>

    <div className="product-info">
      <br></br>
      <h3>{name}</h3>
      <h3>{price}</h3>
      <br></br>
      <a
  href={PREBOOK}
  target="_blank"
  style={{
    padding: ".9rem 2.4rem",
    borderRadius: "999px",
    background: "#10B981",
    color: "#fff",
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-block",
    marginTop: "0.6rem"
  }}
>
  Book Now
</a>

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

/* HEADER */
.header{
  height:64px;
  background:#fff;
  display:flex;
  justify-content:center;
  align-items:center;
  position:sticky;
  top:0;
  z-index:100;
  box-shadow:0 2px 6px rgba(0,0,0,.08);
}
.logo-circle{
  width:70px;height:70px;
  border-radius:50%;
  border:2px solid #10B981;
  display:flex;
  justify-content:center;
  align-items:center;
  overflow:hidden;
}
.logo-circle img{
  width:70px;height:70px;
  object-fit:contain;
}

/* HERO */
.hero{
  padding:3.5rem 1.2rem;
  text-align:center;
  background:linear-gradient(135deg,#ECFDF5,#F0FDF4);
}
.hero h1{font-size:clamp(2rem,5vw,3.2rem)}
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
.section h2{font-size:2rem;margin-bottom:1.5rem}

/* SECTION TITLES */
.section-title{
  display:inline-block;
  padding:.4rem 1.4rem;
  border-radius:999px;
}
.fruit-title{
  background:#ECFDF5;
  border:2px solid #10B981;
  color:#10B981;
}
.juice-title{
  background:#FEF2F2;
  border:2px solid #EF4444;
  color:#EF4444;
}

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
.product-image-wrap{
  height:180px;
  background:#F9FAFB;
  display:flex;
  justify-content:center;
  align-items:center;
}
.product-image-wrap img{
  max-width:100%;
  max-height:100%;
  object-fit:contain;
}
.product-info{
  padding:1.2rem;
  text-align:left;
}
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
  .product-image-wrap{height:200px}
}
`;
