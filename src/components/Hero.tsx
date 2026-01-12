function Hero() {
  return (
    <div className="container col-xl-10 col-xxl-8 px-4 py-5">
      <div className="row align-items-center g-lg-5 py-5">

        {/* Left Content */}
        <div className="col-lg-7 text-center text-lg-start">
          <h1 className="display-4 fw-bold lh-1 text-success mb-3">
            Grow Your Space with Green Life 🌱
          </h1>

          <p className="col-lg-10 fs-4 text-muted">
            Discover handpicked indoor and outdoor plants that bring freshness,
            calm, and beauty to your home. From beginners to plant lovers —
            we’ve got something for everyone.
          </p>

          <div className="d-flex gap-3 justify-content-center justify-content-lg-start mt-4">
            <button className="btn btn-success btn-lg rounded-pill">
              Shop Plants
            </button>
            <button className="btn btn-outline-success btn-lg rounded-pill">
              Learn Plant Care
            </button>
          </div>
        </div>

        {/* Right Form */}
        <div className="col-md-10 mx-auto col-lg-5">
          <form className="p-4 p-md-5 border rounded-4 bg-light shadow-sm">
            <h4 className="mb-3 fw-semibold text-center text-success">
              Join the Green Community 🌿
            </h4>

            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                id="floatingEmail"
                placeholder="name@example.com"
              />
              <label htmlFor="floatingEmail">Email address</label>
            </div>

            <div className="form-floating mb-3">
              <input
                type="password"
                className="form-control"
                id="floatingPassword"
                placeholder="Password"
              />
              <label htmlFor="floatingPassword">Password</label>
            </div>

            <button
              className="w-100 btn btn-success btn-lg rounded-pill"
              type="submit"
            >
              Get Started
            </button>

            <hr className="my-4" />

            <small className="text-muted">
              By signing up, you agree to our terms and privacy policy.
            </small>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Hero;
