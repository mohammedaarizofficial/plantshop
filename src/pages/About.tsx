function About() {
  return (
    <div className="container py-5">

      {/* Page Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-success">About PlantShop 🌱</h1>
        <p className="text-muted mt-3">
          Bringing nature closer to your home, one plant at a time.
        </p>
      </div>

      {/* About Content */}
      <div className="row align-items-center">
        
        {/* Text Section */}
        <div className="col-md-6 mb-4">
          <h3 className="fw-semibold">Who We Are</h3>
          <p className="text-muted">
            PlantShop was born out of a simple love for greenery and a passion
            for making homes healthier and more beautiful. We believe plants
            are more than decor — they bring life, calm, and balance.
          </p>

          <p className="text-muted">
            From easy-care indoor plants to garden-ready outdoor varieties,
            every plant we offer is carefully selected and nurtured with love.
          </p>

          <h5 className="mt-4 fw-semibold">Why Choose Us?</h5>
          <ul className="list-unstyled text-muted">
            <li>🌿 Healthy, handpicked plants</li>
            <li>🚚 Safe and eco-friendly delivery</li>
            <li>🪴 Perfect for beginners and experts</li>
            <li>💚 Support from plant lovers, not just sellers</li>
          </ul>
        </div>

        {/* Visual / Highlight Section */}
        <div className="col-md-6">
          <div className="p-4 bg-light rounded shadow-sm">
            <div className="border border-primary p-5 my-3">
            <h4 className="fw-semibold text-success">Our Mission</h4>
            <p className="text-muted">
              To inspire people to reconnect with nature by making plant care
              simple, joyful, and accessible to everyone.
            </p>
            </div>

            <div className="border border-primary p-5">
            <h4 className="fw-semibold text-success mt-3">Our Vision</h4>
            <p className="text-muted">
              A greener world where every home has a touch of nature.
            </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default About;
