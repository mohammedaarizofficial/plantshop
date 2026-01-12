import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-light border-top mt-5">
      <div className="container py-5">

        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-4">

          {/* Brand */}
          <div className="col">
            <h4 className="fw-bold text-success">🌱 PlantShop</h4>
            <p className="text-muted mt-2">
              Bringing nature closer to your home with healthy, handpicked plants.
            </p>
            <p className="text-muted">© 2026 PlantShop</p>
          </div>

          {/* Navigation */}
          <div className="col">
            <h6 className="fw-semibold">Explore</h6>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <Link to="/" className="nav-link p-0 text-muted">Home</Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/feature" className="nav-link p-0 text-muted">Features</Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/pricing" className="nav-link p-0 text-muted">Pricing</Link>
              </li>
              <li className="nav-item mb-2">
                <Link to="/about" className="nav-link p-0 text-muted">About</Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col">
            <h6 className="fw-semibold">Support</h6>
            <ul className="nav flex-column">
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-muted">FAQs</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-muted">Plant Care Tips</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-muted">Delivery Info</a>
              </li>
              <li className="nav-item mb-2">
                <a href="#" className="nav-link p-0 text-muted">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Social / Mission */}
          <div className="col">
            <h6 className="fw-semibold">Our Promise</h6>
            <p className="text-muted">
              🌿 Sustainable sourcing  
              <br />🚚 Safe delivery  
              <br />💚 Plant-loving support
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
