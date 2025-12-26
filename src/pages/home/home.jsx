import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="overlay"></div>

        <div className="hero-content">
          <img
            src="/ShopDoor.png"
            alt="ShopDoor Logo"
            className="hero-logo"
          />

          <h1 className="hero-title">
            Welcome to <span>ShopDoor</span>
          </h1>

          <p className="hero-tagline">
            Your Fashion. Your Style. One Door Away.
          </p>

          <div className="hero-actions">
            <button className="btn primary">Shop Now</button>
            <button className="btn secondary">Explore Collections</button>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="categories">
        <div className="card men">
          <h2>Men</h2>
        </div>
        <div className="card women">
          <h2>Women</h2>
        </div>
        <div className="card kids">
          <h2>Kids</h2>
        </div>
      </section>
    </div>
  );
};

export default Home;
