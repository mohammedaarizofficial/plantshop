function Features() {
  return (
    <div className="container px-4 py-5">

      {/* Section Title */}
      <h2 className="pb-2 border-bottom text-success fw-bold">
        Why Choose PlantShop 🌱
      </h2>

      <div className="row row-cols-1 row-cols-md-2 align-items-md-center g-5 py-5">

        {/* Left Content */}
        <div className="col d-flex flex-column align-items-start gap-3">
          <h2 className="fw-bold">
            Everything you need to grow greener, healthier spaces
          </h2>

          <p className="text-muted">
            At PlantShop, we don’t just sell plants — we help you build a
            long-lasting relationship with nature. From handpicked plants to
            expert guidance, everything is designed to make plant care simple
            and joyful.
          </p>

          <button className="btn btn-success btn-lg rounded-pill">
            Explore Our Collection
          </button>
        </div>

        {/* Feature Grid */}
        <div className="col">
          <div className="row row-cols-1 row-cols-sm-2 g-4">

            {/* Feature 1 */}
            <div className="col d-flex flex-column gap-2">
              <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-success text-white fs-4 rounded-3">
                🌿
              </div>
              <h4 className="fw-semibold mb-0">Healthy Plants</h4>
              <p className="text-muted">
                Each plant is carefully grown and inspected to ensure top
                quality and long life.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="col d-flex flex-column gap-2">
              <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-success text-white fs-4 rounded-3">
                🚚
              </div>
              <h4 className="fw-semibold mb-0">Safe Delivery</h4>
              <p className="text-muted">
                Secure packaging ensures your plants arrive fresh and damage-free.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="col d-flex flex-column gap-2">
              <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-success text-white fs-4 rounded-3">
                🪴
              </div>
              <h4 className="fw-semibold mb-0">Beginner Friendly</h4>
              <p className="text-muted">
                Easy-care plants and guidance perfect for first-time plant parents.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="col d-flex flex-column gap-2">
              <div className="feature-icon-small d-inline-flex align-items-center justify-content-center bg-success text-white fs-4 rounded-3">
                💚
              </div>
              <h4 className="fw-semibold mb-0">Expert Support</h4>
              <p className="text-muted">
                Our plant experts are always here to help you grow with confidence.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Features;
