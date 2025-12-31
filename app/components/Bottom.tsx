export default function Navbar() {
  return (
   <>
  {/* Start Login Modal */}
  <div
    className="modal fade ed-auth__modal"
    id="loginModal"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog">
      <div className="ed-auth__modal-content modal-content">
        <button
          type="button"
          className="ed-auth__modal-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        >
          <i className="fi-rr-cross" />
        </button>
        {/* Auth Head  */}
        <div className="ed-auth__modal-head">
          <a href="index.html" className="ed-auth__modal-logo">
            <img src="/assets/images/logo.svg" alt="logo" />
          </a>
          <h3 className="ed-auth__modal-title">Sign In Now</h3>
          <p className="ed-auth__modal-text">
            Didn’t Create an account?
            <button
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#registerModal"
            >
              Sign Up
            </button>
          </p>
        </div>
        {/* Auth Body  */}
        <div className="ed-auth__modal-body">
          <form action="#" method="post" className="ed-auth__modal-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Enter user name"
                
              />
            </div>
            <div className="form-group">
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                
              />
            </div>
            <div className="form-check">
              <label className="form-check-label" htmlFor="flexCheckDefault">
                <input
                  className="form-check-input"
                  type="checkbox"
                  defaultValue=""
                  id="flexCheckDefault"
                />
                Remember me
              </label>
            </div>
            <div className="ed-auth__form-btn">
              <button type="submit" className="ed-btn">
                Sign In
                <i className="fi fi-rr-arrow-small-right" />
              </button>
            </div>
          </form>
        </div>
        {/* Auth Footer  */}
        <div className="ed-auth__modal-footer">
          <div className="ed-auth__modal-third-party">
            <p>Or Sign In with</p>
            <ul className="ed-auth__modal-third-party-list">
              <li>
                <a className="google-login" href="https://www.google.com/">
                  <img
                    src="/assets/images/icons/icon-color-google.svg"
                    alt="icon-color-google"
                  />
                </a>
              </li>
              <li>
                <a className="facebook-login" href="https://facebook.com/">
                  <img
                    src="/assets/images/icons/icon-color-facebook.svg"
                    alt="icon-color-facebook"
                  />
                </a>
              </li>
              <li>
                <a className="linkedin-login" href="https://www.linkedin.com/">
                  <img
                    src="/assets/images/icons/icon-color-linkedin.svg"
                    alt="icon-color-linkedin"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Login Modal */}
  {/* Start Register Modal */}
  <div
    className="modal fade ed-auth__modal"
    id="registerModal"
    tabIndex={-1}
    aria-labelledby="exampleModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog">
      <div className="ed-auth__modal-content modal-content">
        <button
          type="button"
          className="ed-auth__modal-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        >
          <i className="fi-rr-cross" />
        </button>
        {/* Auth Head  */}
        <div className="ed-auth__modal-head">
          <a href="index.html" className="ed-auth__modal-logo">
            <img src="/assets/images/logo.webp" alt="logo" />
          </a>
        </div>
        {/* Auth Body  */}
        <div className="ed-auth__modal-body">
          <form action="#" method="post" className="ed-auth__modal-form">
            <div className="form-group">
              <input type="text" name="name" placeholder="Name"  />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="user name"
                placeholder="Email"
                
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Phone NUmber"
                
              />
            </div>
            <div className="ed-auth__form-btn">
              <button type="submit" className="ed-btn">
                Submit
                <i className="fi fi-rr-arrow-small-right" />
              </button>
            </div>
          </form>
        </div>
        {/* Auth Footer  */}
      </div>
    </div>
  </div>
  {/* End Register Modal */}
  {/* Start Sidebar Cart */}
  {/* End Sidebar Cart */}
  {/* Start Sidebar  */}
  <div
    className="offcanvas offcanvas-end ed-sidebar"
    tabIndex={-1}
    id="edSidebar"
    aria-labelledby="offcanvasRightLabel"
  >
    <div className="ed-sidebar-header">
      <a href="index-1.html" className="ed-sidebar-logo">
        <img src="/assets/images/logo.webp" alt="logo" />
      </a>
      <button
        type="button"
        className="text-reset"
        data-bs-dismiss="offcanvas"
        aria-label="Close"
      >
        <i className="fi fi-rr-cross" />
      </button>
    </div>
    <div className="ed-sidebar-body m-0">
      {/* Single Widget  */}
      <div className="ed-sidebar-widget">
        <h3 className="ed-sidebar-widget-title">Contacts Us:</h3>
        {/* Sigle Info  */}
        <div className="ed-contact__info-item">
          <div className="ed-contact__info-icon">
            <img
              src="/assets/images/icons/icon-phone-blue.svg"
              alt="icon-phone-blue"
            />
          </div>
          <div className="ed-contact__info-content">
            <a href="tel:+971525713029">+971 52 5713 029</a>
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
            <a href="mailto:info@easylearnshj.com">info@easylearnshj.com</a>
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
            <a href="#">
              {" "}
              Office 505, 5th Floor, Rolla Mall, Al Arouba Street, Sharjah
            </a>
          </div>
        </div>
      </div>
      {/* Single Widget  */}
      <div className="ed-sidebar-widget">
        <h3 className="ed-sidebar-widget-title">Follow Us:</h3>
        <ul className="ed-sidebar-social">
          <li>
            <a href="https://www.facebook.com/" target="_blank">
              <img
                src="/assets/images/icons/icon-dark-facebook.svg"
                alt="icon-dark-facebook"
              />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/" target="_blank">
              <img
                src="/assets/images/icons/icon-dark-instagram.svg"
                alt="icon-dark-instagram"
              />
            </a>
          </li>
        </ul>
      </div>
      {/* Single Widget  */}
      <div className="ed-sidebar-widget">
        <h3 className="ed-sidebar-widget-title">Subscribe Now:</h3>
        <form action="#" method="post" className="ed-sidebar-subscribe">
          <input
            type="email"
            name="email-address"
            placeholder="Enter email"
            
          />
          <button type="submit" className="ed-btn">
            Subscribe
            <i className="fi fi-rr-arrow-small-right" />
          </button>
        </form>
      </div>
    </div>
  </div>
  {/* End Sidebar  */}
  {/* Start Back To Top  */}
  <div className="progress-wrap">
    <svg
      className="progress-circle svg-content"
      width="100%"
      height="100%"
      viewBox="-1 -1 102 102"
    >
      <path d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
    </svg>
  </div>
  {/* End Back To Top */}
</> 
  );}