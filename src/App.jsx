import "./App.css";

function App() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>🛒 ShopZen</h2>
        <button className="nav-btn">Get Started</button>
      </nav>

      {/* 🏠 HERO (BIG AGAIN) */}
      <section className="hero big-section">
        <h1>Shop Smart. Save More.</h1>
        <p>
          Manage your shopping lists, track expenses, and stay within budget
          with India's smartest shopping companion.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Start Shopping</button>
          <button className="secondary-btn">Watch Demo</button>
        </div>
      </section>

      {/* ⭐ FEATURES (BIG AGAIN) */}
      <section className="features big-section">
        <h2>Why Choose ShopZen?</h2>

        <div className="cards">
          <div className="card">
            <h3>📝 Smart Lists</h3>
            <p>Create and manage shopping lists easily.</p>
          </div>

          <div className="card">
            <h3>💰 Budget Tracking</h3>
            <p>Control your spending with smart budgets.</p>
          </div>

          <div className="card">
            <h3>📊 Analytics</h3>
            <p>Understand your expenses clearly.</p>
          </div>
        </div>
      </section>

      {/* 💰 BUDGET (NEW BIG SECTION) */}
      <section className="new-section">
        <h2>💰 Budget Tracking</h2>

        <div className="big-card">
          <h1>₹5,000</h1>
          <p>Monthly Budget</p>

          <div className="bar-bg">
            <div className="bar-fill"></div>
          </div>

          <span>70% Used</span>
        </div>
      </section>

      {/* 📊 ANALYTICS (NEW BIG SECTION) */}
      <section className="new-section">
        <h2>📊 Spending Analytics</h2>

        <div className="graph-box">
          <div style={{ height: "40%" }}></div>
          <div style={{ height: "70%" }}></div>
          <div style={{ height: "55%" }}></div>
          <div style={{ height: "90%" }}></div>
          <div style={{ height: "60%" }}></div>
        </div>

        <p>Groceries • Food • Travel • Shopping</p>
      </section>

      {/* 🔔 REMINDERS (NEW BIG SECTION) */}
      <section className="new-section">
        <h2>🔔 Smart Reminders</h2>

        <div className="reminder-box">
          <div>✔ Milk added</div>
          <div>⚠ Budget 70% used</div>
          <div>⏰ Reset in 2 days</div>
          <div>🛒 Eggs missing</div>
        </div>
      </section>

      {/* 📊 DASHBOARD (BIG AGAIN) */}
      <section className="dashboard big-section">
        <h2>Your Dashboard</h2>

        <div className="stats">
          <div className="stat-card">
            <h3>₹5,000</h3>
            <p>Total Budget</p>
          </div>

          <div className="stat-card">
            <h3>₹3,200</h3>
            <p>Spent</p>
          </div>

          <div className="stat-card">
            <h3>₹1,800</h3>
            <p>Saved</p>
          </div>

          <div className="stat-card">
            <h3>18</h3>
            <p>Items Purchased</p>
          </div>
        </div>
      </section>

      {/* 🛒 SHOPPING (BIG AGAIN) */}
      <section className="shopping big-section">
        <h2>Today's Shopping List</h2>

        <div className="shopping-card">
          <div className="item">🥛 Milk <span>₹60</span></div>
          <div className="item">🍞 Bread <span>₹40</span></div>
          <div className="item">🍚 Rice <span>₹500</span></div>
          <div className="item">🍎 Fruits <span>₹250</span></div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>ShopZen</h2>
        <p>Smart shopping made simple.</p>
      </footer>

    </div>
  );
}

export default App;