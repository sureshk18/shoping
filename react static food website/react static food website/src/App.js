import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header id="website-header">
        <h1>Delicious Food</h1>
      </header>

      <section>
        <h2>Featured Dish</h2>
        <div className="dish-card">
          <img
            src="https://shorturl.at/qBDG2"
            id="dish-image"
            alt="Featured Dish"
          ></img>

          <div className="dish-details">
            <h3 className="dish-name">Spaghetti Bolognese</h3>
            <p className="dish-description">A popular dish you want to try</p>
            <button>Order Now</button>
          </div>
        </div>
      </section>

      <section>
        <h2>Rajasthani Dish</h2>
        <div className="dish-card">
          <img
            src="https://1.bp.blogspot.com/-2y_6vwynk6M/YN0t1B4pJSI/AAAAAAAAF_4/Q81xT2CMIyIi4K33rJTp0VcL-A-lVzQRQCLcBGAsYHQ/w532-h532/3FF4ED84-82A2-4C0E-8A60-24A32F8A1ADC.jpeg"
            id="dish-image"
            alt="Rajasthani Dish"
          ></img>

          <div className="dish-details">
            <h3 className="dish-name">Dal bati churma</h3>
            <p className="dish-description">A popular dish you want to try</p>
            <button>Order Now</button>
          </div>
        </div>
      </section>

      <footer id="footer"> &copy; 2024 Delicious Food</footer>
    </div>
  );
}

export default App;
