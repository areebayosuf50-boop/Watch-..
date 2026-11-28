import React, { useState } from "react";
import "./App.css";

const watches = [
  {
    id: 1,
    name: "Classic Gold",
    price: 299,
    category: "Men",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700"
  },
  {
    id: 2,
    name: "Silver Luxury",
    price: 399,
    category: "Men",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700"
  },
  {
    id: 3,
    name: "Rose Elegance",
    price: 249,
    category: "Women",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700"
  },
  {
    id: 4,
    name: "Black Premium",
    price: 349,
    category: "Men",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"
  },
  {
    id: 5,
    name: "Golden Beauty",
    price: 279,
    category: "Women",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700"
  },
  {
    id: 6,
    name: "Steel Edition",
    price: 499,
    category: "Men",
    image: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=700"
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const addToCart = (watch) => {
    setCart([...cart, watch]);
  };

  const filteredWatches = watches.filter((watch) => {
    return (
      (category === "All" || watch.category === category) &&
      watch.name.toLowerCase().includes(search.toLowerCase())
    );
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="website">

      <header>
        <div className="logo">TIMELESS<span>.</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#shop">Collection</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="cart">
          🛒 Cart ({cart.length})
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="small-title">TIMELESS COLLECTION 2026</p>

          <h1>
            TIME IS <span>PRECIOUS.</span>
          </h1>

          <p>
            Discover luxury watches designed for elegance,
            confidence and timeless style.
          </p>

          <a href="#shop" className="shop-btn">
            SHOP COLLECTION →
          </a>
        </div>
      </section>

      <section className="shop" id="shop">

        <div className="section-heading">
          <p>OUR PREMIUM SELECTION</p>
          <h2>Explore Watches</h2>
        </div>

        <input
          className="search"
          type="text"
          placeholder="Search watches..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          {["All", "Men", "Women"].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="products">
          {filteredWatches.map((watch) => (
            <div className="product-card" key={watch.id}>
              <img src={watch.image} alt={watch.name} />

              <div className="product-info">
                <p>{watch.category} Collection</p>
                <h3>{watch.name}</h3>
                <h4>${watch.price}</h4>

                <button onClick={() => addToCart(watch)}>
                  ADD TO CART
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredWatches.length === 0 && (
          <p className="empty">No watches found.</p>
        )}

      </section>

      <section className="cart-section">
        <h2>Your Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item, index) => (
              <div className="cart-item" key={index}>
                <span>{item.name}</span>
                <span>${item.price}</span>
              </div>
            ))}

            <h3>Total: ${total}</h3>

            <button
              className="clear-btn"
              onClick={() => setCart([])}
            >
              Clear Cart
            </button>
          </>
        )}
      </section>

      <section className="about" id="about">
        <p>OUR STORY</p>
        <h2>Elegance Never Goes Out Of Style.</h2>
        <p>
          TIMELESS brings you carefully selected watches
          combining exceptional design and modern craftsmanship.
        </p>
      </section>

      <footer id="contact">
        <h2>TIMELESS.</h2>
        <p>Luxury Watches | Timeless Design</p>
        <p>© 2026 TIMELESS. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;



