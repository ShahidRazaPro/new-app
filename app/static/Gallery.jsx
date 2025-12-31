import Breadcrumb from "../components/Breadcrumb";

export default function Gallery() {
  return (
    <>
      <Breadcrumb title="Gallery" current="Gallery" />
      <section className="ed-product section-gap">
  <div className="container ed-container">
    <h2 style={{ textAlign: "center" }}>Our Gallery </h2>
    <p style={{ textAlign: "center" }}>
      Check Our Latest Gallery Of Our Training And Institute{" "}
    </p>
    <div className="row">
      {/* Single Product  */}
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g1.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g2.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g3.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g4.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g5.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 col-12">
        <div
          className="ed-product__card wow fadeInUp"
          data-wow-delay=".3s"
          data-wow-duration="1s"
        >
          <div className="ed-product__cover">
            <div className="ed-product__img">
              <img src="assets/images/g6.jpg" alt="product-img" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
    </>
  );
}
