import ProductCard from "./ProductCard";
import CartPanel from "./CartPanel";
import AboutSection from "./AboutSection";
import FaqSection from "./FaqSection";
import Footer from "./Footer";
import products from "./data/products";
import { useEffect, useState } from "react";
import "./App.css";
const CART_STORAGE_KEY = "tableTreatsCart";

function loadCart() {
  try {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);
    return savedCart ? JSON.parse(savedCart) : [];
  } catch {
    return [];
  }
}


function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [cartItems, setCartItems] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const cartTotal = cartItems.reduce((total, item) => total + item.price, 0);
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  }, [cartItems]);


  function addToCart(product) {
    setCartItems([...cartItems, product]);
  }

  function removeFromCart(productId) {
    const index = cartItems.findIndex((item) => item.id === productId);
    setCartItems(cartItems.filter((item, itemIndex) => itemIndex !== index));
  }

  function clearCart() {
    setCartItems([]);
  }
  function toggleFavorite(productId) {
    if (favoriteIds.includes(productId)) {
      setFavoriteIds(favoriteIds.filter((id) => id !== productId));
    } else {
      setFavoriteIds([...favoriteIds, productId]);
    }
  }

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory ||
      (selectedCategory === "Favorites" && favoriteIds.includes(product.id));
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "low") return a.price - b.price;
    if (sortOrder === "high") return b.price - a.price;
    return 0;
  });
  return (
    <main className="app" id="top">
      <header className="navbar">
        <a className="brand" href="/">
          Table Treats
        </a>

        <nav className="nav-links">
          <a href="#menu">Menu</a>
          <a href="#about">About us</a>
          <a href="#faq">FAQ</a>
        </nav>

        <button
          className="cart-button"
          type="button"
          onClick={() => setIsCartOpen(true)}
        >
          Cart ({cartItems.length}) · ₺{cartTotal}
        </button>
      </header>

      <section className="hero-section">
        <p className="eyebrow">HOMEMADE FOR EVERY GATHERING</p>

        <h1>Beautiful bites for memorable moments.</h1>

        <p className="hero-text">
          Order homemade savory and sweet treats for your next celebration.
        </p>

        <a className="primary-button" href="#menu">
          Explore the menu
        </a>
      </section>
      <section className="menu-section" id="menu">
        <p className="eyebrow">OUR MENU</p>

        <h2>Made to share, made with care.</h2>
        <div className="category-filters">
          {["All", "Savory", "Sweet", "Favorites"].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "active" : ""}
            >
              {category}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          type="search"
          placeholder="Search treats..."
          aria-label="Search products"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          className="sort-select"
          aria-label="Sort products"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value)}
        >
          <option value="default">Sort: Featured</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

        {filteredProducts.length === 0 && (
          <p className="no-results">No treats found. Try another search.</p>
        )}

        <div className="product-grid">
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </section>

      <AboutSection />

      <FaqSection />

      <Footer />

      {isCartOpen && (
        <CartPanel
          items={cartItems}
          total={cartTotal}
          onAdd={addToCart}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={toggleFavorite}
          onRemove={removeFromCart}
          onClear={clearCart}
          onClose={() => setIsCartOpen(false)}
        />
      )}
    </main>
  );
}

export default App;