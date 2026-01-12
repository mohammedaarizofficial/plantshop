import Hero from "../components/Hero";

function Home() {
  return (
    <>

      <div
        id="myCarousel"
        className="carousel slide mb-5"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
          ></button>
          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>

        <div className="carousel-inner">

          {/* Slide 1 */}
          <div className="carousel-item active">
            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
              className="carousel-img"
              alt="Indoor plants"
            />
            <div className="carousel-caption custom-caption text-start">
              <h1 className="carousel-title">Bring Nature Indoors 🌿</h1>
              <p className="carousel-text">
                Premium indoor plants that refresh your living space.
              </p>
              <div className="carousel-btn-wrapper">
                <button className="carousel-btn">Shop Indoor Plants</button>
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/5699666/pexels-photo-5699666.jpeg"
              className="carousel-img"
              alt="Outdoor plants"
            />
            <div className="carousel-caption custom-caption">
              <h1 className="carousel-title">Grow Your Garden 🪴</h1>
              <p className="carousel-text">
                Outdoor plants curated for every season.
              </p>
              <div className="carousel-btn-wrapper">
                <button className="carousel-btn">Explore Outdoor Plants</button>
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg"
              className="carousel-img"
              alt="Succulents"
            />
            <div className="carousel-caption custom-caption text-end">
              <h1 className="carousel-title">Succulents & Pots 🌵</h1>
              <p className="carousel-text">
                Minimal care, maximum beauty — perfect for modern homes.
              </p>
              <div className="carousel-btn-wrapper">
                <button className="carousel-btn">Browse Collection</button>
              </div>
            </div>
          </div>

        </div>

        {/* Controls */}
        <button
            className="carousel-control-prev custom-carousel-control"
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide="prev"
            >
            <span className="carousel-control-prev-icon"></span>
        </button>

        <button
            className="carousel-control-next custom-carousel-control"
            type="button"
            data-bs-target="#myCarousel"
            data-bs-slide="next"
            >
            <span className="carousel-control-next-icon"></span>
        </button>
      </div>
      <Hero />
    </>
  );
}

export default Home;
