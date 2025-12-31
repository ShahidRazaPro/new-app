import Breadcrumb from "../components/Breadcrumb";

export default function Contact() {
  return (
    <>
      <Breadcrumb title="Contact Us" current="Contact Us" />
      <div className="ed-contact__card section-gap">
  <div className="container ed-container">
    <div className="row">
      {/* Single Card  */}
      <div className="col-lg-4 col-md-6 col-12">
        <div className="ed-contact__card-item">
          <div className="ed-contact__card-icon">
            <img
              src="assets/images/icons/icon-white-phone.svg"
              alt="icon-white-phone"
            />
          </div>
          <div className="ed-contact__card-info">
            <a href="tel:+971525713029">+971525713029</a>
            <br />
          </div>
        </div>
      </div>
      {/* Single Card  */}
      <div className="col-lg-4 col-md-6 col-12">
        <div className="ed-contact__card-item">
          <div className="ed-contact__card-icon">
            <img
              src="assets/images/icons/icon-white-message.svg"
              alt="icon-white-phone"
            />
          </div>
          <div className="ed-contact__card-info">
            <a href="mailto:info@easylearnshj.com">info@easylearnshj.com</a>
            <a href="https://www.easylearnshj.com">www.easylearnshj.com</a>
          </div>
        </div>
      </div>
      {/* Single Card  */}
      <div className="col-lg-4 col-md-6 col-12">
        <div className="ed-contact__card-item">
          <div className="ed-contact__card-icon">
            <img
              src="assets/images/icons/icon-white-map.svg"
              alt="icon-white-phone"
            />
          </div>
          <div className="ed-contact__card-info">
            <a href="#" target="_blank">
              Office 505, 5th Floor, Rolla Mall, Al Arouba Street, Sharjah
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<section className="ed-contact ed-contact--style2 section-gap pt-0 position-relative">
  <div className="container ed-container">
    <div className="row">
      <div className="col-12">
        <div className="ed-contact__inner">
          {/* Contact Image  */}
          <div className="ed-contact__img">
            <img
              src="assets/images/contact/contact-img.png"
              alt="contact-img"
            />
          </div>
          {/* Contact Form  */}
          <div className="ed-contact__form">
            <div className="ed-contact__form-head">
              <span className="ed-contact__form-sm-title">CONTACT US</span>
              <h3 className="ed-contact__form-big-title ed-split-text right">
                Have questions? Contact <br />
                with us today
              </h3>
            </div>
            <form action="#" method="post" className="ed-contact__form-main">
              <div className="form-group">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Full name"
                  required=""
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email"
                  required=""
                />
              </div>
              <div className="form-group">
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you? Feel free to get in touch!"
                  required=""
                  defaultValue={""}
                />
              </div>
              <div className="form-check">
                <label className="form-check-label" htmlFor="flexCheckDefault">
                  {" "}
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultValue=""
                    id="flexCheckDefault"
                  />
                  I agree to the Privacy Policy.{" "}
                </label>
              </div>
              <div className="ed-contact__form-btn">
                <button type="submit" className="ed-btn">
                  Send Message
                  <i className="fi fi-rr-arrow-small-right" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </>
  );
}
