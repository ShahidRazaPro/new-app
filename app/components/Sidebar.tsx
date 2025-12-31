export default function Sidebar() {
  return (
     <>
  {/* Course Details Sidebar */}
  <div className="ed-course__sidebar">
    <div
      className="ed-course__sidebar-widget"
      style={{ background: "#006cb8" }}
    >
      <h4 className="ed-course__sidebar-title" style={{ color: "#fff" }}>
        Course Information:
      </h4>
      <ul>
        <li style={{ color: "#fff" }}>
          Duration :<span style={{ color: "#fff" }}>HOURS</span>
        </li>
        <li style={{ color: "#fff" }}>
          Schedule :<span style={{ color: "#fff" }}>Week days/Weekend</span>
        </li>
        <li style={{ color: "#fff" }}>
          Weekdays / Weekends :
          <span style={{ color: "#fff" }}>6 Days a Week</span>
        </li>
      </ul>
    </div>
    <div className="ed-contact__form">
      <div className="ed-contact__form-head">
        <h3 className="ed-contact__form-big-title ed-split-text right">
          Enquire
        </h3>
      </div>
      <form action="#" method="post" className="ed-contact__form-main">
        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Full name"
            
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Phone"
            
          />
        </div>
        <div className="form-group">
          <textarea
            id="message"
            name="message"
            placeholder="How can we help you? Feel free to get in touch!"
            
            defaultValue={""}
          />
        </div>
        <div className="ed-contact__form-btn">
          <button type="submit" className="ed-btn">
            Send Message
            <i className="fi fi-rr-arrow-small-right" />
          </button>
        </div>
      </form>
    </div>
    <div className="ed-course__sidebar-widget">
      <h4 className="ed-course__sidebar-title">Contact Us</h4>
      {/* Sigle Info  */}
      <div className="ed-contact__info-item">
        <div className="ed-contact__info-icon">
          <img
            src="/assets/images/icons/icon-phone-blue.svg"
            alt="icon-phone-blue"
          />
        </div>
        <div className="ed-contact__info-content">
          <span>24/7 Support</span>
          <a href="tel:   +971525713029"> +971525713029</a>
        </div>
      </div>
      {/* Sigle Info  */}
      <div className="ed-contact__info-item">
        <div className="ed-contact__info-icon">
          <img
            src="/assets/images/icons/icon-envelope-blue.svg"
            alt="icon-envelope-blue"
          />
        </div>
        <div className="ed-contact__info-content">
          <span>Send Message</span>
          <a href="mailto:    info@easylearnshj.com"> info@easylearnshj.com</a>
        </div>
      </div>
      {/* Sigle Info  */}
      <div className="ed-contact__info-item">
        <div className="ed-contact__info-icon">
          <img
            src="/assets/images/icons/icon-location-blue.svg"
            alt="icon-location-blue"
          />
        </div>
        <div className="ed-contact__info-content">
          <span>Our Locati0n</span>
          <a href="#">
            {" "}
            Office 505, 5th Floor, Rolla Mall, Al Arouba Street, Sharjah
          </a>
        </div>
      </div>
    </div>
  </div>

     </>
  );
}