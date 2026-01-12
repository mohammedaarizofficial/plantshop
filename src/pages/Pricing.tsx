export default function Pricing() {
  return (
    <div className="container px-4 py-5">

      {/* Header */}
      <header className="text-center mb-5">
        <h1 className="display-5 fw-bold text-success">
          Plant Care Plans 🌱
        </h1>
        <p className="text-muted mt-3">
          Choose a plan that helps your plants grow healthier and happier.
        </p>
      </header>

      {/* Pricing Cards */}
      <main>
        <div className="row row-cols-1 row-cols-md-3 mb-5 text-center">

          {/* Starter Plan */}
          <div className="col">
            <div className="card mb-4 rounded-4 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Starter 🌿</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  ₹0
                  <small className="text-muted fw-light"> / month</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4 text-muted">
                  <li>Beginner plant guides</li>
                  <li>Basic care tips</li>
                  <li>Email support</li>
                  <li>Community access</li>
                </ul>
                <button
                  type="button"
                  className="w-100 btn btn-lg btn-outline-success rounded-pill"
                >
                  Start for Free
                </button>
              </div>
            </div>
          </div>

          {/* Growth Plan */}
          <div className="col">
            <div className="card mb-4 rounded-4 shadow-sm border-success">
              <div className="card-header py-3 text-bg-success border-success">
                <h4 className="my-0 fw-normal">Growth 🪴</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  ₹499
                  <small className="text-muted fw-light"> / month</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4 text-muted">
                  <li>Personalized plant care plans</li>
                  <li>Monthly plant recommendations</li>
                  <li>Priority email support</li>
                  <li>Seasonal reminders</li>
                </ul>
                <button
                  type="button"
                  className="w-100 btn btn-lg btn-success rounded-pill"
                >
                  Get Growing
                </button>
              </div>
            </div>
          </div>

          {/* Pro Garden Plan */}
          <div className="col">
            <div className="card mb-4 rounded-4 shadow-sm">
              <div className="card-header py-3">
                <h4 className="my-0 fw-normal">Pro Garden 🌳</h4>
              </div>
              <div className="card-body">
                <h1 className="card-title pricing-card-title">
                  ₹999
                  <small className="text-muted fw-light"> / month</small>
                </h1>
                <ul className="list-unstyled mt-3 mb-4 text-muted">
                  <li>1-on-1 expert consultation</li>
                  <li>Custom garden planning</li>
                  <li>Phone & email support</li>
                  <li>Exclusive plant discounts</li>
                </ul>
                <button
                  type="button"
                  className="w-100 btn btn-lg btn-outline-success rounded-pill"
                >
                  Contact Experts
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Comparison Table */}
        <h2 className="display-6 text-center mb-4">
          Compare Plans 🌿
        </h2>

        <div className="table-responsive">
          <table className="table text-center align-middle">
            <thead>
              <tr>
                <th style={{ width: "34%" }}></th>
                <th style={{ width: "22%" }}>Starter</th>
                <th style={{ width: "22%" }}>Growth</th>
                <th style={{ width: "22%" }}>Pro Garden</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <th scope="row" className="text-start">
                  Care Guides
                </th>
                <td>✔</td>
                <td>✔</td>
                <td>✔</td>
              </tr>

              <tr>
                <th scope="row" className="text-start">
                  Personalized Plans
                </th>
                <td></td>
                <td>✔</td>
                <td>✔</td>
              </tr>

              <tr>
                <th scope="row" className="text-start">
                  Expert Support
                </th>
                <td></td>
                <td>✔</td>
                <td>✔</td>
              </tr>

              <tr>
                <th scope="row" className="text-start">
                  Seasonal Alerts
                </th>
                <td></td>
                <td>✔</td>
                <td>✔</td>
              </tr>

              <tr>
                <th scope="row" className="text-start">
                  Garden Design Help
                </th>
                <td></td>
                <td></td>
                <td>✔</td>
              </tr>

              <tr>
                <th scope="row" className="text-start">
                  Exclusive Discounts
                </th>
                <td></td>
                <td></td>
                <td>✔</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

    </div>
  );
}
